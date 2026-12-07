// JOUR 203 — Editing & Copy Desk. Professor Walter Szymanski, the Newsroom (the Herald House).
// Editing for clarity and tightness, style and grammar and numbers (AP style), headlines,
// captions and layout, and fact-checking and the final read. Its stations: 0 the demonstration
// table, 1 the copy desk, 2 the hand press. The people: Jun, the cub reporter, and Rosalind, the
// copy editor. Style rules are the Associated Press Stylebook's as widely taught; the lessons say
// "check your newsroom’s style" where houses differ. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'jour203-1',
    title: 'Editing for clarity and tightness',
    minutes: 13,
    goals: [
      'Say what an editor does at each level, from big structure to the single word',
      'Cut filler, redundancy and weak verbs without changing the meaning',
      'Trim a story to fit a space by cutting from the bottom',
    ],
    steps: [
      {
        say: 'Welcome back. You have learned to write a story. Now you learn to fix one. A good editor makes a writer look better and the reader’s job easier.',
        board: {
          title: 'JOUR 203 · Lesson 1: Editing',
          lines: [
            'Editing serves the reader, then the writer',
            'Work in layers: big first, small last',
            'Every word has to earn its place',
            'Cut without changing the meaning',
          ],
        },
      },
      {
        say: 'Editors work in layers. You do not fix a comma in a paragraph that should be cut. Start with the story, then the sentence, then the word.',
        board: {
          title: 'The layers of editing',
          lines: [
            'Big picture: Is the news first? Is anything missing?',
            'Line edit: Is each sentence clear and tight?',
            'Copy edit: Style, grammar, spelling, numbers',
            'Proofread: One last look for slips',
          ],
        },
      },
      { say: 'The hand press in the corner teaches this. Every letter is a block of metal you set by hand. You stop adding words that do no work.' },
      {
        say: 'Start with filler. Writers pad sentences with phrases that sound formal and say nothing. You can cut or shorten most of them.',
        board: {
          title: 'Wordy to tight',
          lines: [
            'in order to  →  to',
            'at this point in time  →  now',
            'due to the fact that  →  because',
            'a total of 12  →  12',
            'made a decision to  →  decided to',
          ],
        },
      },
      { say: 'Next, redundancy: saying a thing twice. “Past history,” “free gift,” “completely destroyed,” “advance planning.” History is past. A gift is free.' },
      {
        check: {
          ask: 'Which sentence is tightest and keeps every fact? Facts: the council will meet next Tuesday and will vote on a new budget.',
          replies: [
            'The council will meet next Tuesday in order to take a vote on a new budget.',
            'The council will meet next Tuesday and vote on a new budget.',
            'The council will meet next Tuesday for the future.',
          ],
          right: 1,
          why: 'The second drops the filler and keeps both facts, the meeting day and the vote. The first keeps the padding. The third loses the vote.',
        },
      },
      { say: 'Then verbs. Weak writing hides its verb in a noun: “make a decision” for “decide.” Unpack the noun and the sentence shrinks.' },
      { say: 'More of the same: “conduct an investigation of” is “investigate,” and “give consideration to” is “consider.” Same meaning, fewer words.' },
      {
        say: 'Voice matters too. Active voice names who acts. Passive voice can hide that. Use the active unless the actor is unknown or does not matter.',
        board: {
          title: 'Active and passive',
          lines: [
            'Passive: Mistakes were made.  (by whom?)',
            'Active: The mayor made mistakes.',
            'Passive is fine when the actor does not matter:',
            '  The bridge was built in 1952.',
          ],
        },
      },
      {
        check: {
          ask: 'Which rewrite makes “A new bus route was approved by the board” active and keeps the facts?',
          replies: ['The board approved a new bus route.', 'A new bus route is approved.', 'The board, and a new bus route.'],
          right: 0,
          why: 'The active version names the board as the actor and keeps the route and the approval. The second drops the board. The third is not a sentence.',
        },
      },
      { say: 'When a story must be cut for space, cut the way the pyramid is built: from the bottom. The least important facts are there, so nothing vital goes.' },
      { say: 'Do the small cuts first. Trim filler everywhere, then drop whole paragraphs only if you still need space. Tight sentences save lines.' },
      { say: 'One rule above the rest. Never change the meaning, and never add a fact you did not check. If you cannot cut without risk, ask the writer.' },
      { say: 'Mark your edits so the writer can see them: a line through a word, a caret to insert, and “stet,” Latin for let it stand, to undo a mark.' },
      {
        lab: {
          title: 'Rosalind’s red pencil',
          at: 1,
          intro: 'Come over to the copy desk. Rosalind has one of Jun’s sentences and a red pencil. Watch her tighten it without losing a fact.',
          steps: [
            {
              do: 'Read Jun’s original sentence',
              see: '“In order to ensure the safety of students, the school board, at this point in time, has made a decision to conduct an investigation of the bus routes that are currently in use.” You count 33 words.',
            },
            {
              do: 'Choose Rosalind’s edit',
              ask: 'Which edit keeps the facts and cuts the filler?',
              replies: [
                'The board investigated bus routes.',
                'In order to ensure safety, the board is investigating.',
                'The school board decided to investigate current bus routes for student safety.',
              ],
              right: 2,
              why: 'The third keeps the board, the decision, the bus routes and the safety reason. The first drops the safety reason and the decision. The second drops what is being investigated.',
            },
            {
              do: 'Count the words after the cut',
              see: 'Rosalind’s version is 12 words. She cut 21 and lost no fact. She writes “tight” in the margin and moves on. A minute of work, and every reader saves a breath.',
            },
            {
              do: 'Decide what to do with a risky cut',
              ask: 'A cut might change what Jun meant by “investigate.” What does Rosalind do?',
              replies: [
                'Make the cut and hope Jun agrees',
                'Ask Jun what he meant, then cut',
                'Leave the sentence as it was',
              ],
              right: 1,
              why: 'An editor never guesses at meaning. A short query to the writer fixes the doubt, keeps the facts safe and keeps the writer’s trust.',
            },
          ],
          record: 'In your own words: how do you know a cut has not changed the meaning?',
          after: 'Good. Cut the padding, keep the facts, and ask when you cannot tell.',
        },
      },
      {
        solve: {
          title: 'How many paragraphs must go?',
          prompt: 'A story runs 540 words. The page has room for 420. Paragraphs average 45 words. Cutting whole paragraphs from the bottom, how many must go to fit?',
          answer: 3,
          unit: 'paragraphs',
          hints: [
            'Find the words to cut: 540 − 420.',
            'That is 120 words. Divide by 45 and round up, since you cannot cut part of a paragraph and still be sure you fit.',
          ],
          solution: '540 − 420 = 120 words to cut. 120 ÷ 45 = 2.67. Two paragraphs cut only 90 words, so you need three. Tighten filler first and you might save one.',
          after: 'Three. Better still: trim filler and you may keep one of them.',
        },
      },
      {
        note: {
          prompt: 'Write your own checklist for a first edit: what do you look for in a sentence before you touch the commas?',
          example: 'Filler phrases, a hidden verb, a passive that hides who acted, and repeated ideas.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Tighten the library vote',
          kind: 'write',
          prompt: 'Keep every fact and cut the padding. Write ONE sentence of 10 to 18 words: the city council voted Tuesday to cut public library hours by 10 a week.',
          starter: 'At the meeting that took place on Tuesday evening, the city council made the decision to vote in favor of cutting back the hours of the public library by a total of ten hours per week.',
          tests: [
            { name: 'One sentence', sentences: [1, 1] },
            { name: '10 to 18 words', words: [10, 18] },
            { name: 'Says Tuesday', uses: '\\bTuesday\\b' },
            { name: 'Says the council voted', uses: '\\bvoted\\b' },
            { name: 'Gives the 10 hours', uses: '\\b(10|ten)\\b' },
            { name: 'No filler phrases', lacks: 'made the decision|a total of|in order to|at this point', flags: 'i' },
          ],
          hints: [
            'Lead with the council and a strong verb: “The city council voted Tuesday to…”',
            'Then the action and the number: cut library hours by 10 a week. Drop “a total of” and “per.”',
          ],
          solution: 'The city council voted Tuesday to cut public library hours by 10 a week.',
          review: 'The sentence should keep who, what, when and the number, in a dozen or so words. No decision-making, no total-of, no in-order-to.',
          after: 'Look at that. Thirty-six words became fourteen and every fact came through.',
        },
      },
    ],
    recap: [
      'Edit in layers: the big picture first, then sentences, then style and spelling, then a last proofread.',
      'Cut filler (in order to, at this point in time), redundancy (past history) and hidden verbs (make a decision).',
      'Prefer active voice; use passive only when the actor does not matter or is unknown.',
      'To fit a space, tighten sentences first, then cut paragraphs from the bottom. Never change meaning; ask the writer when unsure.',
    ],
    words: [
      { term: 'line edit', means: 'an edit that makes each sentence clear and tight' },
      { term: 'copy edit', means: 'an edit that corrects style, grammar, spelling and numbers' },
      { term: 'redundancy', means: 'saying the same thing twice, as in “free gift”' },
      { term: 'active voice', means: 'a sentence in which the subject does the action' },
      { term: 'passive voice', means: 'a sentence in which the subject receives the action' },
      { term: 'query', means: 'a question an editor sends a writer about something unclear or doubtful' },
    ],
    homework: {
      deed: 'Edit one page of your own writing down by 15 percent',
      how: 'Choose something you wrote: an email, an essay page or a post. Count its words. Cut filler, redundancy and hidden verbs without losing a fact. Count again, aiming for 15% fewer. Note three cuts. 20 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'jour203-2',
    title: 'Style, grammar and numbers',
    minutes: 14,
    goals: [
      'Say why a newsroom keeps a style book, and use the AP rules for numbers, dates and titles',
      'Fix the common grammar slips that editors catch daily',
      'Work out a percent change and tell it from a change in percentage points',
    ],
    steps: [
      {
        say: 'Next, style. Not taste, but rules, so the paper looks the same from page to page. Today you use the book on every desk.',
        board: {
          title: 'JOUR 203 · Lesson 2: Style',
          lines: [
            'A style book makes choices once, for everyone',
            'AP style rules numbers, dates, titles, names',
            'Grammar errors cost readers’ trust',
            'Check numbers by doing the math',
          ],
        },
      },
      { say: 'The Associated Press Stylebook is the standard in American news. Some papers keep a house style that differs. Follow your newsroom’s book.' },
      {
        say: 'Numbers first. They look trivial and they cause the most arguments. Here are the usual AP rules.',
        board: {
          title: 'Numbers',
          lines: [
            'Spell out one through nine; use figures for 10 and up',
            'Always figures: ages, dates, times, money, scores',
            'Spell out a number that starts a sentence',
            '  (a year is the exception: 2026 began…)',
            'Large numbers: $2.4 million, 412 students',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence follows AP number style?',
          replies: [
            'The club has 9 members and 12 officers.',
            'The club has nine members and 12 officers.',
            'The club has nine members and twelve officers.',
          ],
          right: 1,
          why: 'Spell out one through nine and use figures from 10 up. Nine is spelled out, 12 is a figure. Mixing is fine when the rule says so, because the rule goes number by number.',
        },
      },
      {
        say: 'Now dates and times. AP abbreviates some months when a date follows, and never otherwise. Times drop the zeros.',
        board: {
          title: 'Dates and times',
          lines: [
            'Dec. 3 (not December 3rd). Never add st, nd, rd, th',
            'Abbreviate Jan. Feb. Aug. Sept. Oct. Nov. Dec. with a date',
            'Spell out March, April, May, June, July always',
            'Alone or with a year only: spell out (December 2026)',
            '7 p.m., 3:30 p.m., noon, midnight',
          ],
        },
      },
      {
        say: 'Titles next. Capitalize a formal title when it comes right before a name. Lowercase it after the name or on its own.',
        board: {
          title: 'Names and titles',
          lines: [
            'Mayor Dana Ortiz said the budget is tight.',
            'Dana Ortiz, the mayor, said the budget is tight.',
            'The mayor said it again on Monday.',
            'Second reference: Ortiz  (no Mr., Ms. or Mrs.)',
          ],
        },
      },
      { say: 'Notice the second reference: just the last name, with no courtesy title. News readers see “Ortiz said” all day and it never reads as rude.' },
      { say: 'States: AP spells one out when it stands alone and abbreviates it after a city: “Springfield, Ill.” but “in Illinois.”' },
      { say: 'Style questions come up daily. Rosalind’s rule: look it up, never guess, and write down how the desk decided.' },
      {
        say: 'Now grammar. A few slips show up in nearly every draft. Learn them and you will catch a handful in each story you read.',
        board: {
          title: 'Slips editors catch daily',
          lines: [
            'its = belongs to it;  it’s = it is',
            'affect = to influence;  effect = a result',
            'fewer = things you count;  less = an amount',
            'A group acts as one: “The board voted,” “its plan”',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence is correct?',
          replies: [
            'The school board announced their plan on Friday.',
            'The school board announced its plan Friday.',
            'The school board have announced it’s plan Friday.',
          ],
          right: 1,
          why: 'A board is one group acting as one, so it takes a singular verb and “its.” “It’s” means “it is,” and the “have” does not agree with a single board.',
        },
      },
      { say: 'One comma habit. AP leaves out the comma before the final “and” in a simple list: red, white and blue. Add it only when the list would be confusing.' },
      { say: 'Last on style: percent. AP now uses the % sign with figures, 12%, though some houses still spell out percent. Use your newsroom’s way.' },
      {
        say: 'And one trap that catches careful writers. A rate from 4% to 6% rose two percentage points. It also rose 50%. Those are different claims.',
        board: {
          title: 'Percent change',
          lines: [
            'Change = (new − old) ÷ old × 100',
            '$8M → $10M: (10 − 8) ÷ 8 = 0.25, so up 25%',
            '4% → 6%: up 2 percentage points',
            '4% → 6%: also up 50% (2 ÷ 4 = 0.5)',
          ],
        },
      },
      {
        check: {
          ask: 'The local unemployment rate fell from 8% to 6%. Which headline is accurate?',
          replies: [
            'Jobless rate falls 2%',
            'Jobless rate falls 2 percentage points',
            'Jobless rate falls 6%',
          ],
          right: 1,
          why: 'The rate itself dropped 2 points. “Falls 2%” would claim 2% of the 8%, a different and much smaller change. When rates change, say points, or show the change as a percent of the old rate.',
        },
      },
      {
        solve: {
          title: 'The library budget',
          prompt: 'The city’s library budget rose from $8 million to $10 million. By what percent did it rise? Use (new − old) ÷ old × 100.',
          answer: 25,
          unit: 'percent',
          hints: [
            'Change = new − old = 10 − 8 million.',
            'The change is 2 million. Divide by the OLD figure, 8 million: 0.25. Times 100 is the percent.',
          ],
          solution: 'Change = 10 − 8 = $2 million. 2 ÷ 8 = 0.25, and 0.25 × 100 = 25%. Always divide by the old number, not the new one.',
          after: 'Twenty-five. Dividing by the new figure gives 20%, a mistake editors catch all the time.',
        },
      },
      {
        lab: {
          title: 'The style pass',
          at: 1,
          intro: 'Come over to the copy desk. Jun’s draft is on the slate, and the AP Stylebook is open beside it. Let’s mark it line by line.',
          steps: [
            {
              do: 'Read Jun’s first line',
              see: '“The board met on December 3rd at 7:00 PM, and mayor Dana Ortiz, 42 years old, said four hundred and twelve students ride.” Rosalind sets down her coffee.',
            },
            {
              do: 'Fix the date and time',
              ask: 'Which version of the date and time follows AP style?',
              replies: [
                'on December 3rd at 7:00 PM',
                'Dec. 3 at 7 p.m.',
                'on Dec 3rd at 7 PM',
              ],
              right: 1,
              why: 'AP abbreviates December with a date, drops the “rd,” and writes 7 p.m. with lowercase letters and periods and no :00.',
            },
            {
              do: 'Fix the title and the number',
              ask: 'How should “mayor Dana Ortiz” and “four hundred and twelve students” read?',
              replies: [
                'Mayor Dana Ortiz … 412 students',
                'Mayor Dana Ortiz … four hundred and twelve students',
                'Mayor Dana Ortiz … four hundred twelve students',
              ],
              right: 0,
              why: 'A formal title before a name is capitalized, and 412 is a figure since it is 10 or more. Ages are always figures too, so Jun’s “42 years old” becomes “Dana Ortiz, 42.”',
            },
            {
              do: 'Start a sentence with a number',
              ask: 'Jun’s next sentence starts: “12 students were late.” What does Rosalind do?',
              replies: [
                'Leaves it, because 12 is a figure',
                'Spells it out: “Twelve students were late.”',
                'Moves the figure to the end and writes “Late were 12.”',
              ],
              right: 1,
              why: 'AP spells out a number that begins a sentence, except for years. You can also rework the sentence so the number comes later.',
            },
          ],
          record: 'In your own words: which style rule do you most often forget, and how will you remember it?',
          after: 'Good. Style is not taste. It is a short list of choices, made once, so readers never trip.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a newsroom keep a style book, and what is the one rule when your book differs from AP?',
          look: ['consistent', 'same', 'readers', 'trust', 'house'],
          model: 'A style book makes each choice once so names, numbers and abbreviations look the same everywhere, which keeps readers from tripping. When a newsroom’s house style differs from AP, you follow the newsroom’s book.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A style book makes each choice once so a publication looks consistent. Follow your newsroom’s book; AP is the usual standard.',
      'Numbers: spell out one through nine, figures for 10 and up, figures for ages, dates, times and money; spell out a number that starts a sentence.',
      'Dates and times: Dec. 3, March 5, 7 p.m., noon. Capitalize a title before a name and lowercase it after.',
      'Percent change is (new − old) ÷ old × 100. A rate changing from 4% to 6% rose 2 percentage points, or 50% of the old rate.',
    ],
    words: [
      { term: 'style book', means: 'a newsroom’s rule book for abbreviations, numbers, titles and punctuation' },
      { term: 'house style', means: 'the rules a particular publication adds to or changes from the standard book' },
      { term: 'serial comma', means: 'the comma before the last item in a list; AP leaves it out in simple lists' },
      { term: 'percentage point', means: 'the unit for a change between two percentages, such as 4% to 6%' },
      { term: 'first reference', means: 'the first time a person is named, with full name and title' },
      { term: 'second reference', means: 'later mentions of the person, with the last name only' },
    ],
    homework: {
      deed: 'Find five style errors in a news story',
      how: 'Open a local news story or a class paper. Check five items: one number, one date or time, one title, one list and one rate or percent. Mark each with the rule you used. If you can, redo one calculation by hand. 20 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'jour203-3',
    title: 'Headlines, captions and layout',
    minutes: 13,
    goals: [
      'Write a headline that is accurate, active and fits its space',
      'Write a caption that names people and adds what the photo cannot say',
      'Explain how layout steers a reader through a page',
    ],
    steps: [
      {
        say: 'Readers decide in a heartbeat whether to read. The headline, photo and caption do that work, and they go out under the paper’s name.',
        board: {
          title: 'JOUR 203 · Lesson 3: Headlines and layout',
          lines: [
            'A headline tells the story in one glance',
            'Active verb, present tense, specific, accurate',
            'A caption names the people and adds context',
            'Layout tells the eye where to go first',
          ],
        },
      },
      {
        say: 'A headline is a small sentence with a verb. Not a label, a sentence. “Council cuts library hours” has a verb. “Library hours” does not.',
        board: {
          title: 'Headline basics',
          lines: [
            'Use a strong verb, in the present tense for past news',
            'Future: use “to”  (Board to vote Tuesday)',
            'Capitalize only the first word and proper nouns',
            'No period at the end; single quotes inside a headline',
          ],
        },
      },
      { say: 'Why present tense for news that already happened? It feels live. The council voted Tuesday; the headline says “Council cuts hours.”' },
      { say: 'Be specific and accurate. “Board makes changes” says nothing. “Board ends Friday buses” says exactly what. And never claim more than the story proves.' },
      { say: 'Watch for double meanings. A headline like “Police help dog bite victim” can be read two ways. Read yours as a stranger would, in half a second.' },
      { say: 'On the web a headline often travels alone, in a search list or a social post. It has to make sense without the story beside it.' },
      { say: 'And never let a headline promise more than the story delivers. An overstated headline is an error, even if every word is spelled right.' },
      {
        check: {
          ask: 'Which is the best headline? Story: the city council voted to cut library hours.',
          replies: [
            'Library Hours Were Cut by the City Council on Tuesday.',
            'Council cuts library hours',
            'Library hours',
          ],
          right: 1,
          why: 'The second has a verb, uses present tense and capitalizes only the first word. The first is passive, long and in title case, and ends with a period. The third is a label.',
        },
      },
      { say: 'Headlines must fit. Each slot has a width, and you count characters. On the hand press it is physical: the type fills the line or it does not.' },
      {
        lab: {
          title: 'Setting a headline to fit',
          at: 2,
          intro: 'Come over to the hand press. The front page has one headline slot, about 28 characters wide, spaces counted. Let’s fit the bus story into it.',
          steps: [
            {
              do: 'Count the first draft headline',
              see: 'Jun’s draft: “School board votes 5-2 to end Friday bus service for high schoolers.” It runs 68 characters. You set a few letters and the line is already full.',
            },
            {
              do: 'Choose a headline that fits',
              ask: 'Which headline fits about 28 characters and still tells the news?',
              replies: [
                'School board votes 5-2 to end Friday bus service for high schoolers',
                'Board ends Friday buses',
                'Buses end',
              ],
              right: 1,
              why: '“Board ends Friday buses” is 23 characters, with a verb, the actor, the day and the thing cut. The first is far too long. The third is too vague to tell readers anything.',
            },
            {
              do: 'Test it for a double meaning',
              ask: 'Jun offers “Police help dog bite victim” for another story. What is wrong with it?',
              replies: [
                'It is too long',
                'It reads two ways: police helping a victim, or helping a dog bite a victim',
                'It uses present tense',
              ],
              right: 1,
              why: 'The words can be grouped two ways. Present tense is fine. Rosalind rewrites to remove the ambiguity, then rereads it as a stranger would.',
            },
            {
              do: 'Lock the line in the tray',
              see: 'You tighten the chase and ink the type. A hand-set headline cannot be fixed after printing, so Rosalind reads it backward one more time. The tray has no undo.',
            },
          ],
          record: 'In your own words: how do you check that a headline is accurate?',
          after: 'Good. A headline is the paper’s promise, so it has to fit its slot and keep its word.',
        },
      },
      {
        say: 'Now captions, or cutlines. A reader looks at the photo, then the caption, then maybe the story. So the caption has to stand on its own.',
        board: {
          title: 'A good caption',
          lines: [
            'Sentence 1: what the photo shows, in present tense',
            '  name people, “from left,” with first reference names',
            'Sentence 2: why it matters, in the past tense',
            'Add the photographer’s credit and never say “pictured”',
          ],
        },
      },
      { say: 'Two cautions. Never guess a name: ask people for their spelling and title at the shoot. And do not state the obvious; add what the picture cannot say.' },
      {
        check: {
          ask: 'Which caption is better for a photo of two board members studying a map?',
          replies: [
            'Dana Ortiz, left, and Sam Reyes study a map. The board voted 5-2 to end Friday service.',
            'Two people are pictured looking at a map.',
            'Photo of the board meeting.',
          ],
          right: 0,
          why: 'It names both people and says where each is, says what they are doing, and adds the vote the picture cannot show. The others name no one or add nothing.',
        },
      },
      {
        say: 'Last, layout. A page is read in a path, usually from the top left. The editor places things so the eye lands on the most important story first.',
        board: {
          title: 'Layout: steering the eye',
          lines: [
            'Biggest headline and photo go where the eye lands first',
            'Importance sets size: bigger means more important',
            'Group related items; keep headline near its story',
            'White space is a tool. Do not fill every gap.',
          ],
        },
      },
      { say: 'A cluttered page tells readers nothing matters more than anything else. A good page makes the call, and it should match your news judgment.' },
      {
        code: {
          title: 'Write the bus-story headline',
          kind: 'write',
          prompt: 'Story: the school board voted 5-2 Tuesday to end Friday bus service for high schoolers. Write ONE headline of 4 to 9 words, in the present tense, with no period, that fits a slot of 32 characters, spaces counted.',
          starter: 'There was a vote by the school board on Tuesday about bus service on Fridays.',
          tests: [
            { name: '4 to 9 words', words: [4, 9] },
            { name: 'Fits 32 characters, spaces counted', lacks: '[^\\n]{33}' },
            { name: 'Mentions the buses', uses: '\\bbus(es)?\\b', flags: 'i' },
            { name: 'Mentions Friday', uses: '\\bFridays?\\b', flags: 'i' },
            { name: 'No period at the end', lacks: '[.]\\s*$' },
            { name: 'Not past, passive or future', lacks: '\\b(voted|was|were|will|there)\\b', flags: 'i' },
          ],
          hints: [
            'Start with who: “School board” or just “Board.” Then a strong present-tense verb such as “ends” or “cuts.”',
            'Then the thing and the day: Friday bus service. Skip the vote count, “Tuesday” and “for high schoolers” to fit 32 characters.',
          ],
          solution: 'Board ends Friday bus service',
          review: 'A good headline has an actor, a present-tense active verb, and the key thing: Friday bus service. Within 32 characters, no period, no voted or was.',
          after: 'Twenty-nine characters: the actor, the verb, the news, and it fits.',
        },
      },
      {
        code: {
          title: 'Write the caption',
          kind: 'write',
          prompt: 'Photo: from the left, board members Dana Ortiz and Sam Reyes study a bus route map Tuesday night. Write a TWO-sentence caption: what the photo shows, then the vote (5-2 to end Friday service). Do not use “pictured.”',
          starter: 'Photo of two people at a meeting.',
          tests: [
            { name: 'Two sentences', sentences: [2, 2] },
            { name: 'Names Ortiz', uses: '\\bOrtiz\\b' },
            { name: 'Names Reyes', uses: '\\bReyes\\b' },
            { name: 'Says which one is on the left', uses: 'left', flags: 'i' },
            { name: 'Gives the vote, 5-2', uses: '5\\s*[-–]\\s*2' },
            { name: 'Does not use pictured or shown', lacks: 'pictured|\\bshown\\b', flags: 'i' },
          ],
          hints: [
            'Sentence one: “Board members Dana Ortiz, left, and Sam Reyes study a bus route map Tuesday night.”',
            'Sentence two adds what the photo cannot show: the board voted 5-2 to end Friday service.',
          ],
          solution: 'Board members Dana Ortiz, left, and Sam Reyes study a bus route map Tuesday night. The board voted 5-2 to end Friday bus service for high school students.',
          review: 'It should name both people with their position, describe the action in present tense and add context in the second sentence, without “pictured.”',
          after: 'A reader who sees only the photo and the caption now knows who, what and why.',
        },
      },
      {
        note: {
          prompt: 'Find a page of a paper or news site. In your own words, how does its layout tell you what is most important?',
          example: 'The biggest photo and headline sit at the top left, related stories are grouped under it, and smaller items have more white space.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A headline is a sentence with an active verb, in the present tense for past news, specific, accurate and set in sentence case with no final period.',
      'Headlines must fit a count. Read each as a stranger would, so it cannot be taken two ways.',
      'A caption names people (“from left”), describes the photo in the present tense and adds the context in the past tense. Never guess a name.',
      'Layout steers the eye: size sets importance, related items group together, and white space is a tool.',
    ],
    words: [
      { term: 'headline', means: 'the large type above a story that sums up its news' },
      { term: 'caption', means: 'the words under a photo that say who and what it shows; also called a cutline' },
      { term: 'headline count', means: 'the number of characters that fit a headline’s slot' },
      { term: 'sentence case', means: 'capitalizing only the first word and proper nouns' },
      { term: 'layout', means: 'how stories, photos and headlines are arranged on a page' },
      { term: 'white space', means: 'empty space on a page that gives the eye room to rest' },
    ],
    homework: {
      deed: 'Rewrite three headlines and one caption',
      how: 'Take three headlines from a news site and rewrite each tighter with a strong present-tense verb. Then choose one photo and write a two-sentence caption that names people from left and adds context. 20 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'jour203-4',
    title: 'Fact-checking and the final read',
    minutes: 14,
    goals: [
      'List what a copy editor checks in every story and how to check it',
      'Choose the strongest source for a fact and write a polite query',
      'Run a final read that catches the errors edits create',
    ],
    steps: [
      {
        say: 'You are the last person to read a story before the public. If you do not catch an error, no one will. That is the job in a sentence.',
        board: {
          title: 'JOUR 203 · Lesson 4: Fact-check',
          lines: [
            'Every fact is a claim until it is checked',
            'Names, numbers, dates, places, quotes, claims',
            'Use the strongest source you can reach',
            'Cut what you cannot verify',
          ],
        },
      },
      {
        say: 'Think of a story as a list of small claims. Each one gets checked. Here is what Rosalind checks on every story, in the order she meets them.',
        board: {
          title: 'What to check',
          lines: [
            'Names: spelling, titles, jobs',
            'Numbers: redo the math, check totals and ages',
            'Dates, days and times: does Tuesday fall on that date?',
            'Places and quotes: against notes or recordings',
            'Big claims: who says so, and how do they know?',
          ],
        },
      },
      { say: 'Names are the classic trap. Smith, Smyth, Smythe. Check spelling against a second source, such as a business card, an official site or the person.' },
      { say: 'Numbers need a pencil. Re-add every total. Redo every percent. Check an age against a birth date. A wrong number looks true, so it slips by.' },
      {
        say: 'Not all sources are equal. The closer you get to the origin of a fact, the better. Here is a ladder from strongest to weakest.',
        board: {
          title: 'The source ladder',
          lines: [
            'Best: the document, the record, the person directly',
            'Good: an official site or two independent sources',
            'Lead only: a news clip, a post, a chatbot’s answer',
            'Worst: memory, including your own',
          ],
        },
      },
      { say: 'A clip, a social post or an answer from an AI chatbot is a lead, not a source. It points you to where to look. Then go to the document itself.' },
      {
        check: {
          ask: 'A story says the county has 1,840 students. The draft cites a news article. What is the strongest way to check?',
          replies: [
            'Search for the same number in another news article',
            'Ask a reporter to confirm it from memory',
            'Look at the county’s own enrollment report or call its office',
          ],
          right: 2,
          why: 'The enrollment report or the office is the origin. Another article may have copied the same mistake. Memory is the weakest source of all.',
        },
      },
      { say: 'Quotes need the same care. Check each against notes or the recording. A half-remembered paraphrase should not wear quotation marks.' },
      { say: 'When you cannot confirm something, you have two choices: ask the writer, or cut it. You never leave an unchecked claim in a story and hope.' },
      { say: 'If two sources disagree, you do not print the average. You have a question to settle. Go back to the document, or to the person who knows firsthand.' },
      {
        check: {
          ask: 'A reporter says, “I’m sure, I was there,” about a number that conflicts with the official report. What does the editor do?',
          replies: ['Trusts the reporter, who was there', 'Asks where the number came from and checks it against the report', 'Prints both numbers'],
          right: 1,
          why: 'Being there is evidence, not proof. The editor asks the source of the figure and checks the report. If they still disagree, the reporter goes back to settle it.',
        },
      },
      {
        say: 'A query is the editor’s tool. It is a short, polite question that says what you found and what you need. It should make the writer’s work easier.',
        board: {
          title: 'A good query',
          lines: [
            'Say what you found: “The roster lists Sara Park.”',
            'Say what the draft has: “The draft says Parks.”',
            'Ask a clear question the writer can answer',
            'Be polite. The writer owns the facts.',
          ],
        },
      },
      {
        lab: {
          title: 'Rosalind’s fact sheet',
          at: 1,
          intro: 'Come over to the copy desk. Rosalind has a fact sheet beside Jun’s story. Check each claim and see what turns up.',
          steps: [
            {
              do: 'Check the name',
              see: 'Jun’s story calls a speaker “Councilman Tom Parks.” The council’s web page lists “Councilwoman Sara Park.” The roster is dated this month.',
            },
            {
              do: 'Decide what to do',
              ask: 'The draft and the roster disagree. What does Rosalind do?',
              replies: [
                'Change it to match the roster and say nothing',
                'Send Jun a query with what she found, and hold the line until it is settled',
                'Leave the name, since Jun was at the meeting',
              ],
              right: 1,
              why: 'Jun may have heard a different speaker. A query keeps both facts on the table and fixes the error where it started. The line waits until the answer comes.',
            },
            {
              do: 'Check the math',
              see: 'The story says 300 of 1,200 students ride the bus, “about 40%.” You divide 300 by 1,200 on the slate: 0.25.',
            },
            {
              do: 'Choose the fix',
              ask: 'What is the right percentage?',
              replies: ['About 25%', 'About 40%', 'About 33%'],
              right: 0,
              why: '300 ÷ 1,200 = 0.25, or 25%. “About 40%” was a slip. The error came from a number that looked plausible, which is why every percent gets redone.',
            },
            {
              do: 'Check the day and date',
              see: 'The story says the vote was Tuesday, Dec. 5. Rosalind opens a calendar. In 2025, Dec. 5 is a Friday. Jun checks his notes: the vote was Tuesday, Dec. 2.',
            },
          ],
          record: 'In your own words: what do you do with a fact you cannot confirm before deadline?',
          after: 'Good. Three checks, three catches. This is the work that keeps a paper trusted.',
        },
      },
      {
        solve: {
          title: 'The age check',
          prompt: 'A story published Nov. 20, 2025, says a man “born Oct. 14, 1990” is “35.” How old is he on Nov. 20, 2025? Then you will know whether the story is right.',
          answer: 35,
          unit: 'years',
          hints: [
            'Count the years from 1990 to 2025: 35. Has the birthday in 2025 passed by Nov. 20?',
            'His birthday, Oct. 14, is before Nov. 20, so he has already had it this year. He is 35, and the story is right.',
          ],
          solution: '2025 − 1990 = 35. His birthday, Oct. 14, came before Nov. 20, so he has had it this year and is 35. The story is right. Always check the birthday, not just the years.',
          after: 'Thirty-five, and the story was right. Had his birthday been Dec. 1, he would still be 34.',
        },
      },
      {
        say: 'Last, the final read, after all the fixing. Edits create errors: a cut can strand a “he” with no one before it, or a number with nothing to count.',
        board: {
          title: 'The final read',
          lines: [
            'Read the whole story again, start to finish',
            'Read aloud, or on paper: eyes skip, ears do not',
            'Check pronouns and numbers that edits may have broken',
            'Last of all: headline, captions, jump lines',
          ],
        },
      },
      { say: 'Read the headline and caption last, against the finished story. A headline written for the first draft may no longer match the facts.' },
      {
        explain: {
          ask: 'In your own words: why should you cut a claim you cannot verify, even if you think it is true?',
          look: ['verify', 'trust', 'readers', 'wrong', 'cut'],
          model: 'A claim that is not checked might be wrong, and a wrong fact in print hurts readers and the paper’s trust. If you cannot verify it before deadline, cut it or hold it until it is confirmed.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write a query to the reporter',
          kind: 'write',
          prompt: 'The draft calls a speaker “Councilman Tom Parks.” The council roster lists “Councilwoman Sara Park.” Write a polite 2- or 3-sentence query to Jun. Include a question mark.',
          starter: 'Jun, you got the name wrong.',
          tests: [
            { name: 'Two or three sentences', sentences: [2, 3] },
            { name: 'Mentions the roster', uses: '\\broster\\b', flags: 'i' },
            { name: 'Gives the roster’s name, Park', uses: '\\bSara Park\\b' },
            { name: 'Asks a question', uses: '[?]' },
            { name: 'No accusations', lacks: '\\bwrong\\b|\\bstupid\\b|\\bobviously\\b|\\bcareless\\b', flags: 'i' },
          ],
          hints: [
            'Say what you found: the council roster lists Councilwoman Sara Park.',
            'Say what the draft has, then ask Jun to confirm the name and title. Keep it friendly.',
          ],
          solution: 'Jun, the draft calls him Councilman Tom Parks, but the council roster lists Councilwoman Sara Park. Can you confirm the name and title from your notes? I will hold the line until we hear back.',
          review: 'The query should state what the roster says and what the draft says, ask a clear question, and stay polite. No blame.',
          after: 'That is the kind of query a reporter thanks you for. Short, specific and kind.',
        },
      },
    ],
    recap: [
      'Treat a story as a list of claims. Check names, numbers, dates, places, quotes and big claims, and redo every piece of math.',
      'Use the strongest source: the document, the record or the person. A clip, a post or a chatbot answer is a lead, not a source.',
      'When you cannot confirm a fact, send the writer a short, polite query or cut it. Never leave an unchecked claim in.',
      'Finish with a full read, aloud or on paper, checking what edits may have broken, and read the headline and captions last.',
    ],
    words: [
      { term: 'fact-check', means: 'to verify each claim in a story against a reliable source' },
      { term: 'primary source', means: 'the original document, record or person a fact comes from' },
      { term: 'query', means: 'a short question from an editor to a writer about something in the draft' },
      { term: 'verify', means: 'to confirm that something is true before it is published' },
      { term: 'jump line', means: 'a line telling readers where a story continues on another page' },
      { term: 'final read', means: 'the last full read of a finished story before it is published' },
    ],
    homework: {
      deed: 'Fact-check a news story and write a query',
      how: 'Choose a short local news story. List ten checkable facts, such as names, numbers, dates and places. Check each against a stronger source and mark it. Write one polite query for the biggest doubt. 25 minutes.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'jour203-5',
    title: 'Cutting a story to length',
    minutes: 13,
    goals: [
      'Fit a story to a hole by trimming first and cutting whole paragraphs second',
      'Check that a story is in pyramid order before you cut from the bottom',
      'Read the joints after a cut and fix what the cut broke',
    ],
    steps: [
      {
        say: 'Welcome to Unit 2. Unit 1 taught the skills. Now you use them on harder material until they are sure. First: cutting a whole story to fit a hole.',
        board: {
          title: 'JOUR 203 · Lesson 5: Cutting to length',
          lines: [
            'The space is fixed. The story is not.',
            'Check the order before you cut anything',
            'Trim first, cut paragraphs second',
            'Read every joint after a cut',
          ],
        },
      },
      { say: 'This is a night editor’s daily problem. The page is built, the story is long, and the press starts at ten. You cannot ask the page to grow.' },
      {
        say: 'Start with arithmetic. Count the words, subtract what the hole holds, and you know exactly how much has to go. Then recount after each step.',
        board: {
          title: 'The hole is fixed',
          lines: [
            'Words now − words the hole holds = words to cut',
            'Filler trims save a little from every paragraph',
            'Whole paragraphs save a lot, but cost facts',
            'Recount after every step',
          ],
        },
      },
      { say: 'Here is a story you will cut today. It is short, so you can hold all of it in your head. Rosalind calls it the fair story.' },
      {
        say: 'Five paragraphs, in what looks like pyramid order. Read down the board and ask yourself which paragraph you would cut first.',
        board: {
          title: 'The fair story, in order',
          lines: [
            '1  The fair moves parking to the old rail yard, the board said',
            '2  400 new spaces; no more parking on Mill Road',
            '3  Shuttles run every 10 minutes, 9 a.m. to 11 p.m.',
            '4  Mill Road neighbors had asked after last year’s jams',
            '5  The fair began in 1921. It runs Aug. 8-11.',
          ],
        },
      },
      { say: 'Look at paragraph 5. The dates sit at the bottom, beside the history. Cut the bottom without looking, and no reader learns when the fair is.' },
      {
        check: {
          ask: 'Before cutting the fair story from the bottom, what should the editor do first?',
          replies: [
            'Cut paragraph 5 whole, since it is last',
            'Move the dates up, then cut the history',
            'Cut paragraph 1, since it is longest',
          ],
          right: 1,
          why: 'Cutting from the bottom is safe only when the bottom holds the least important facts. The dates matter, so lift them first and then cut the history.',
        },
      },
      { say: 'So the first step is never a cut. It is a look. Is the news at the top? Is anything essential down low? Fix the order, and then the cutting is safe.' },
      {
        say: 'Here is the whole routine, in the order a good editor works. Memorize it. You will use it on every story that does not fit.',
        board: {
          title: 'The cutting order',
          lines: [
            '1  Check the order; move anything vital up',
            '2  Trim filler through the whole story',
            '3  Recount against the hole',
            '4  Still over? Cut whole paragraphs from the bottom',
            '5  Recount, then read the joints',
          ],
        },
      },
      {
        check: {
          ask: 'A story runs 700 words and the hole holds 650. What is the best first move?',
          replies: [
            'Cut the last two paragraphs',
            'Ask the page designer for a bigger hole',
            'Trim filler through the story and recount',
          ],
          right: 2,
          why: 'Fifty words is only a handful of trims. Small cuts keep every fact. Cut whole paragraphs only if the recount is still over, and ask for space only when real news needs it.',
        },
      },
      { say: 'Now the joints. A joint is the place where two paragraphs meet. When you cut one, the paragraph after it has to still make sense.' },
      { say: 'The classic break: paragraph 4 says “The mayor said…” and paragraph 5 says “She added…” Cut paragraph 4, and “she” has no one to point to.' },
      { say: 'Other breaks: a quote left without its speaker, a number without its unit, or a headline that names something you cut. Read the headline last.' },
      { say: 'And one more rule. If a cut might change what the writer meant, do not guess. Mark a query, as you learned, and ask.' },
      {
        lab: {
          title: 'Cutting the fair story',
          at: 1,
          intro: 'Come to the copy desk. Rosalind has the fair story, a hole to fit, and a red pencil. Cut it with her, one step at a time.',
          steps: [
            {
              do: 'Count the story and the hole',
              see: 'The fair story runs 260 words. The hole holds 220, so Rosalind must lose 40 words. Paragraph 5 is 40 words: 32 of history and an 8-word sentence with the dates.',
            },
            {
              do: 'Trim the filler first',
              see: 'She trims “in order to” and “a total of” and a few doubled phrases, line by line. It saves 15 words. The story is now 245 words, and 25 still have to go.',
            },
            {
              do: 'Lift the dates, cut the history',
              ask: 'She moves the 8-word dates sentence up and cuts the 32 words of history. How long is the story now?',
              replies: ['213 words', '205 words', '253 words'],
              right: 0,
              why: '245 − 32 = 213, which fits the 220 hole. Cutting all of paragraph 5 would give 205, but it would lose the dates.',
            },
            {
              do: 'Read every joint, then the headline',
              see: 'She reads from the top, aloud, at each spot she cut. The shuttles still follow the parking. The headline still fits the story. She writes “cut 47” in the margin.',
            },
          ],
          record: 'In your own words: what do you check before cutting from the bottom, and what after?',
          after: 'Good. Look before you cut, and read the joints after.',
        },
      },
      {
        solve: {
          title: 'How many paragraphs go?',
          prompt: 'A story runs 700 words. The hole holds 600. Trimming filler first saves 8% of the story. Paragraphs average 40 words. How many whole paragraphs must still be cut?',
          answer: 2,
          unit: 'paragraphs',
          hints: [
            'The trim saves 8% of 700 words. How many words is that, and what is the story now?',
            '8% of 700 is 56, so the story is 644 words. That is 44 over. Divide by 40 and round up.',
          ],
          solution: '700 × 0.08 = 56 words saved, leaving 644. 644 − 600 = 44 still to cut. One paragraph saves 40, which is not enough. Two do it.',
          after: 'Two. And you would have to read the joints after each one.',
        },
      },
      {
        note: {
          prompt: 'Write the order you will cut in on deadline, in your own words, and why the order matters.',
          example: 'Look at the order first, then trim, then recount, then cut paragraphs. If I cut first I might lose the date.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Trim the diner fire',
          kind: 'write',
          prompt: 'Keep every fact and cut the padding. Write the fire as one or two sentences of 18 to 32 words in all.',
          starter: 'Fire officials said that on Thursday afternoon a fire broke out in the kitchen of the Corner Diner on Main Street, and at this point in time the cause of the fire is currently under investigation. No one was injured in the blaze, although the diner was completely destroyed.',
          tests: [
            { name: '18 to 32 words', words: [18, 32] },
            { name: 'One to three sentences', sentences: [1, 3] },
            { name: 'Names the Corner Diner', uses: 'Corner Diner' },
            { name: 'Says Thursday', uses: '\\bThursday\\b' },
            { name: 'Says the kitchen', uses: '\\bkitchen\\b' },
            { name: 'Says no one was hurt', uses: 'injur|hurt' },
            { name: 'Says the cause is being investigated', uses: 'cause|investigat' },
            { name: 'No filler phrases', lacks: 'at this point in time|currently|completely', flags: 'i' },
          ],
          hints: [
            'Lead with what happened: “A kitchen fire destroyed the Corner Diner…”',
            'Then the day, “no one was injured,” and “The cause is under investigation.” Drop “currently” and “completely.”',
          ],
          solution: 'A kitchen fire destroyed the Corner Diner on Main Street on Thursday afternoon, and no one was injured. The cause is under investigation.',
          review: 'Every fact stays: the kitchen, the diner and its street, Thursday, no injuries, the cause under investigation. The filler goes, and so does the doubled “fire.”',
          after: 'Look at that. Forty-nine words became twenty-three, and no fact was lost.',
        },
      },
    ],
    recap: [
      'Before you cut, check the order. Move anything vital that sits low, then cut from the bottom.',
      'Work in order: trim filler, recount, cut whole paragraphs only if you are still over, and recount again.',
      'Read every joint after a cut. A pronoun, a quote or a number can lose what it pointed to.',
      'If a cut might change the writer’s meaning, query. Never guess.',
    ],
    words: [
      { term: 'hole', means: 'the space on a page set aside for a story' },
      { term: 'trim', means: 'a small cut of filler inside a sentence' },
      { term: 'joint', means: 'the place where two paragraphs meet after a cut' },
      { term: 'word count', means: 'the number of words in a story, taken before and after every step' },
    ],
    homework: {
      deed: 'Cut a real news story to fit a hole 25% shorter',
      how: '1. Pick a local news story of 400 to 600 words and paste it into a document. 2. Count the words. Set your hole at 75% of that. 3. Check the order, then trim filler and recount. 4. Cut whole paragraphs only if you are still over. 5. Read the joints aloud and save the before and after. Write down three cuts. About 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'jour203-6',
    title: 'A style pass on a messy draft',
    minutes: 14,
    goals: [
      'Run a style pass in order: numbers, dates and times, titles, then grammar',
      'Fix a messy paragraph with AP style and say why for each change',
      'Keep a style sheet of the decisions the style book leaves to you',
    ],
    steps: [
      {
        say: 'You know the AP rules from Lesson 2. Today is about doing them fast and in order. A style pass is a routine, like a pilot’s checklist.',
        board: {
          title: 'JOUR 203 · Lesson 6: A style pass',
          lines: [
            'One job per pass; do not hunt for everything at once',
            'Numbers, then dates and times, then titles and names',
            'Then grammar slips, then a last read for meaning',
            'Write every decision on the style sheet',
          ],
        },
      },
      { say: 'Why one job per pass? Your eye sees what it hunts for. Hunt for everything at once and you miss half. Hunt for numbers alone and you catch nearly all.' },
      {
        say: 'Here is a messy draft with eight slips in it. Read it once, slowly. Then we fix it pass by pass.',
        board: {
          title: 'The draft: find eight slips',
          lines: [
            'The city council approved it’s 3,000,000 dollar budget on',
            'December 3rd at 7:00 PM. Mayor dana ortiz told 9 reporters',
            'that less than 6 people spoke against it.',
          ],
        },
      },
      { say: 'Pass one is numbers. “3,000,000 dollar” becomes “$3 million.” Nine is under 10, so it is “nine reporters.” And “6 people” is “six people.”' },
      { say: 'Pass two is dates and times. “December 3rd” becomes “Dec. 3,” with no “rd.” And “7:00 PM” becomes “7 p.m.” The zeros go, and so do the capitals.' },
      { say: 'Pass three is names and titles. “Mayor Dana Ortiz,” with capitals, because the title comes right before the name. On second reference, just “Ortiz.”' },
      { say: 'Notice what we did not touch: the amount, the date and the head counts. A style pass fixes how facts are written. It never changes the facts.' },
      { say: 'Pass four is grammar. “It’s” means “it is,” so the council’s budget is “its.” And you count people, so it is “fewer than six,” not “less than.”' },
      {
        say: 'Count them: its, $3 million, nine, six, Dec. 3, 7 p.m., Mayor Dana Ortiz, fewer. Eight slips. Here is the clean version.',
        board: {
          title: 'The clean version',
          lines: [
            'The city council approved its $3 million budget on Dec. 3',
            'at 7 p.m. Mayor Dana Ortiz told nine reporters that fewer',
            'than six people spoke against it.',
          ],
        },
      },
      {
        check: {
          ask: 'Which uses AP style for an age?',
          replies: [
            'The girl, six, won the prize.',
            'The girl, 6, won the prize.',
            'The girl, age six years, won the prize.',
          ],
          right: 1,
          why: 'AP always uses figures for ages, even under 10: “The girl, 6.” Before a noun, hyphens join the age: “a 6-year-old girl.”',
        },
      },
      { say: 'Now the style sheet. The book cannot decide everything. When it is silent, you decide once, and write the decision down so the whole desk follows it.' },
      {
        say: 'An entry is short: the term, your decision, why, and who decided it. Rosalind’s desk keeps hundreds, one line each.',
        board: {
          title: 'A style sheet entry',
          lines: [
            'Term: Lincoln High School',
            'Decision: first reference in full, then “Lincoln”',
            'Why: the district’s own site says so',
            'Decided: Nov. 12, by Rosalind',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence is correct?',
          replies: [
            'The new route has less stops than the old one.',
            'The new route has fewer stops then the old one.',
            'The new route has fewer stops than the old one.',
          ],
          right: 2,
          why: 'Stops can be counted, so “fewer.” And “than” compares; “then” is about time. The first uses “less” for a countable thing, the second mixes up “then.”',
        },
      },
      { say: 'When rules seem to clash, here is the order: the editor’s query beats a guess, the house style beats the book, and the book beats habit.' },
      {
        lab: {
          title: 'Rosalind’s style pass',
          at: 1,
          intro: 'Come to the copy desk. Rosalind has a short school story from Jun. Run the passes with her.',
          steps: [
            {
              do: 'Read it once for meaning',
              see: 'She reads straight through: “The district will add 8 buses on october 4th, superintendent Lee Park said.” She counts three slips and marks each in the margin.',
            },
            {
              do: 'Fix the date',
              ask: 'How does AP write “october 4th”?',
              replies: ['Oct. 4', 'October 4th', 'oct. 4th'],
              right: 0,
              why: 'With a date, AP abbreviates October as Oct. and drops “th.” Months are always capitalized.',
            },
            {
              do: 'Fix the title and the number',
              ask: 'What else changes in the sentence?',
              replies: [
                'Superintendent Lee Park, and eight buses',
                'superintendent Lee Park, and 8 buses',
                'Nothing: the title and number were right',
              ],
              right: 0,
              why: 'A formal title right before a name is capitalized, and a number under 10 is spelled out.',
            },
            {
              do: 'Decide what goes on the sheet',
              see: 'The book covered all three, so nothing is logged. Rosalind logs only what the book does not say: the school’s name, “Lincoln High,” and its second reference, “Lincoln.”',
            },
          ],
          record: 'In your own words: what goes on a style sheet, and what does not?',
          after: 'Good. The sheet holds your decisions, not the book’s.',
        },
      },
      {
        solve: {
          title: 'Enrollment drop',
          prompt: 'A school’s enrollment fell from 1,250 students to 1,100. By what percent did it fall? Use (old − new) ÷ old × 100.',
          answer: 12,
          unit: 'percent',
          hints: [
            'Find the change: 1,250 − 1,100.',
            'The change is 150. Divide by the OLD figure, 1,250, then multiply by 100.',
          ],
          solution: '1,250 − 1,100 = 150. 150 ÷ 1,250 = 0.12, so the enrollment fell 12%.',
          after: 'Twelve percent. Always divide by the old figure.',
        },
      },
      {
        note: {
          prompt: 'Write your own order for a style pass, and one rule you keep forgetting.',
          example: 'Numbers, dates, titles, grammar. I forget that ages always use figures.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'The fire truck story',
          kind: 'write',
          prompt: 'Fix every style slip in the draft. Keep every fact, and follow AP style for money, titles, dates, times and numbers.',
          starter: 'On Monday the city council voted 5-2 to spend 4 million dollars on two new fire trucks. Mayor dana ortiz said the 2 trucks will replace ones bought in 1998. The vote came at 7:30 PM on December 2nd.',
          tests: [
            { name: 'Money as $4 million', uses: '\\$4 million' },
            { name: 'Mayor capitalized before the name', uses: 'Mayor Dana Ortiz' },
            { name: 'Date as Dec. 2', uses: 'Dec\\. 2\\b' },
            { name: 'Time as 7:30 p.m.', uses: '7:30 p\\.m\\.' },
            { name: 'No “2 trucks” as a figure', lacks: '\\b2 trucks\\b' },
            { name: 'No “2nd,” “PM” or “dollars”', lacks: '2nd|\\bPM\\b|dollars' },
          ],
          hints: [
            'Money is “$4 million.” Dates drop “nd”: “Dec. 2.” Times are lowercase with periods: “7:30 p.m.”',
            'Capitalize “Mayor Dana Ortiz,” and spell out the “2” in “two trucks,” since it is under 10.',
          ],
          solution: 'On Monday the city council voted 5-2 to spend $4 million on two new fire trucks. Mayor Dana Ortiz said the two trucks will replace ones bought in 1998. The vote came at 7:30 p.m. on Dec. 2.',
          review: 'Look for $4 million, Mayor Dana Ortiz, two (spelled out), 7:30 p.m. and Dec. 2. The score 5-2 and the year 1998 stay as figures.',
          after: 'Clean. Six slips caught, no fact changed.',
        },
      },
    ],
    recap: [
      'A style pass is a routine: numbers, dates and times, titles and names, then grammar, with one job per pass.',
      'AP basics in action: $3 million, Dec. 3, 7 p.m., ages as figures, spell out one through nine, capitalize a title before a name.',
      'A percent change divides by the OLD figure. Use fewer for things you count and less for amounts.',
      'A style sheet records your decisions where the book is silent, so the whole desk follows them.',
    ],
    words: [
      { term: 'style pass', means: 'one read of a story for one kind of style rule' },
      { term: 'style sheet', means: 'a list of the decisions a desk has made where the style book is silent' },
      { term: 'second reference', means: 'a later mention of a person or group, usually by last name or a short form' },
      { term: 'house style', means: 'the rules a newsroom has chosen for itself, which beat the book' },
    ],
    homework: {
      deed: 'Run a four-pass style edit on a real page and start a style sheet',
      how: '1. Take a page of writing: a school paper, a club post or an old email of yours. 2. Make four passes with the rules from Lesson 2: numbers, then dates and times, then titles and names, then grammar slips. 3. List every fix with its rule. 4. Start a style sheet with at least five decisions of your own. About 30 minutes.',
      link: 'https://www.apstylebook.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'jour203-7',
    title: 'Headlines and captions on deadline',
    minutes: 13,
    goals: [
      'Run the five tests on every headline and count it to fit a slot',
      'Spot a headline that claims more than the story proves or reads two ways',
      'Write a caption that names the people and adds what the photo cannot show',
    ],
    steps: [
      {
        say: 'You wrote one headline last time. On a real desk you write ten before lunch, each for a slot, with a clock running. A routine keeps you safe.',
        board: {
          title: 'JOUR 203 · Lesson 7: On deadline',
          lines: [
            'A headline: verb, fit, proof and a stranger’s read',
            'A caption: who, what, where and why it matters',
            'Count characters: spaces and punctuation count too',
            'Test every headline against the story',
          ],
        },
      },
      {
        say: 'Here are the five tests, in order. A headline that fails any one goes back to the desk.',
        board: {
          title: 'The headline tests',
          lines: [
            '1  Does it have a verb? Who did what?',
            '2  Does it fit the slot? Count it.',
            '3  Does the story prove every word?',
            '4  Can a stranger read it two ways?',
            '5  Does it make sense alone, in a search list?',
          ],
        },
      },
      { say: 'Test three does the most good. If the council will only consider cutting hours, “Council cuts library hours” claims a decision not yet made.' },
      {
        check: {
          ask: 'The story says the council will vote next week on cutting library hours. Which headline is accurate?',
          replies: [
            'Council cuts library hours',
            'Council to vote on library hours',
            'Council kills library plan',
          ],
          right: 1,
          why: 'The vote has not happened, so “to vote” is true. The first claims a decision that is not made, and the third claims a plan that is not killed.',
        },
      },
      { say: 'Test two is counting. Count every letter, every space and every punctuation mark. “Council to vote” is 15: seven letters, a space, two, a space, four.' },
      { say: 'Papers often count wide letters as more than narrow ones, but a plain count is close enough to plan with. Your layout tool shows the real fit.' },
      {
        say: 'When a headline is too long, shorten it with short, strong words, not by dropping the meaning.',
        board: {
          title: 'Ways to shorten',
          lines: [
            'Drop “the” and “a”: Board ends Friday buses',
            'Use short words: ends, cuts, backs, sets, bars',
            'Use figures: 5-2 and $2M, never spelled out',
            'A comma can stand for “and”: Fire hits shop, injures 2',
            'Never abbreviate so far that readers must guess',
          ],
        },
      },
      { say: 'Test four, the double meaning. Read the headline as a stranger, in half a second. Words that can be a noun or a verb cause the most trouble.' },
      {
        check: {
          ask: 'What is the problem with “Cyclist hit by car with broken light”?',
          replies: [
            'It is too long',
            'It is in the past tense',
            'The broken light can seem to belong to the cyclist or the car',
          ],
          right: 2,
          why: 'Readers can attach “with broken light” to either one. Rewrite it so the light can belong only to the car.',
        },
      },
      { say: 'Now captions. Remember: a reader looks at the photo, then the caption, then maybe the story. The caption has to stand alone.' },
      {
        say: 'Name the people and what they are doing. “A woman holds a sign” says nothing. “Maria Lopez, 62, holds a sign” is a caption a reader can use.',
        board: {
          title: 'The caption routine',
          lines: [
            'Who: full name, spelled right, with age if your style says so',
            'What: what they are doing, in the present tense',
            'Where and when: only what the photo does not show',
            'Why: one line of context from the story',
          ],
        },
      },
      { say: 'Use the present tense for the moment in the photo, and the past tense for what came before. “Lopez holds a sign. About 40 people came.”' },
      { say: 'Names in captions are your riskiest facts. The photographer wrote them in a hurry. Check every spelling against the story or the person.' },
      { say: 'And never say more than the photo and the story support. “Angry protesters” is a judgment. “Protesters” is a fact.' },
      {
        lab: {
          title: 'Fitting the roof headline',
          at: 2,
          intro: 'Come over to the hand press. The slot holds 30 characters, spaces counted. The story is a roof contract at Lincoln High. Let’s set it.',
          steps: [
            {
              do: 'Read the slot and the story',
              see: 'The story: the school board approved a $2.1 million contract to replace the roof at Lincoln High. The slot holds 30 characters. Rosalind picks her strongest verb first.',
            },
            {
              do: 'Choose the headline',
              ask: 'Which headline fits 30 characters and says the news?',
              replies: [
                'Board approves roof contract for Lincoln High',
                'Board approves $2.1M roof deal',
                'Roof deal',
              ],
              right: 1,
              why: 'The second is 30 characters. The first runs 45, too long for the slot, and the third is too vague to say what happened.',
            },
            {
              do: 'Test it against the story',
              ask: 'Jun suggests “Board gives Lincoln High new roof.” What is wrong with it?',
              replies: [
                'It claims the roof is done; the story says a contract was approved',
                'It is too short',
                'It is in the present tense',
              ],
              right: 0,
              why: 'A contract is a plan. The roof is not built. The headline claims more than the story proves, which is a failure of test three.',
            },
            {
              do: 'Set the type',
              see: 'Rosalind sets “Board approves $2.1M roof deal,” counts it once more and inks the line. On a press there is no undo, so she reads it backward a last time.',
            },
          ],
          record: 'In your own words: which of the five headline tests do you think catches the most errors?',
          after: 'Good. Fit it, prove it and read it as a stranger would.',
        },
      },
      {
        solve: {
          title: 'How far over the slot?',
          prompt: 'The slot holds 30 characters. “Council cuts library hours by 10 a week” has 7 + 4 + 7 + 5 + 2 + 2 + 1 + 4 letters and figures. Count the spaces too. How many characters is it over?',
          answer: 9,
          unit: 'characters',
          hints: [
            'Add the letters: 7 + 4 + 7 + 5 + 2 + 2 + 1 + 4. Then count the gaps between eight words.',
            'The letters total 32 and there are 7 spaces, so the headline is 39. The slot holds 30.',
          ],
          solution: 'Letters and figures: 7 + 4 + 7 + 5 + 2 + 2 + 1 + 4 = 32. Eight words have 7 spaces. 32 + 7 = 39. 39 − 30 = 9 over.',
          after: 'Nine over. “Council cuts library hours” would fit better, though it loses the number.',
        },
      },
      {
        note: {
          prompt: 'Take a headline from today’s news and run the five tests on it. Which one did it fail, if any?',
          example: 'The headline had no verb, so it failed test one. I rewrote it with “cuts.”',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the protest caption',
          kind: 'write',
          prompt: 'The photo shows Maria Lopez, 62, a retired teacher, holding a sign outside the library on Tuesday. About 40 people came to protest the council’s vote to cut library hours. Write the caption in two or three sentences.',
          starter: 'Pictured: a protester at the library.',
          tests: [
            { name: 'Two or three sentences', sentences: [2, 3] },
            { name: '20 to 45 words', words: [20, 45] },
            { name: 'Names Maria Lopez', uses: 'Maria Lopez' },
            { name: 'Gives her age, 62', uses: '\\b62\\b' },
            { name: 'Says Tuesday', uses: '\\bTuesday\\b' },
            { name: 'Says about 40 people', uses: '\\b(40|forty)\\b' },
            { name: 'Does not begin with “pictured” or say “shown”', lacks: '\\b(pictured|shown)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the person: “Maria Lopez, 62, a retired teacher, holds a sign outside the library Tuesday.”',
            'Add what the photo cannot show: how many people came and what they were protesting.',
          ],
          solution: 'Maria Lopez, 62, a retired teacher, holds a sign outside the library Tuesday. About 40 people protested the council’s vote to cut library hours.',
          review: 'The caption should name Lopez with her age, say what she is doing, and add context the photo cannot show: the crowd and the reason.',
          after: 'That stands alone. A reader who sees only the photo and these words knows the story.',
        },
      },
    ],
    recap: [
      'Run the five tests on every headline: a verb, the fit, proof in the story, a stranger’s read and a search-list read.',
      'Count characters with spaces and punctuation. Shorten with strong short words, never by dropping the meaning.',
      'A headline that claims more than the story proves is an error, even if every word is spelled right.',
      'A caption names the people, says what they are doing and adds context the photo cannot show.',
    ],
    words: [
      { term: 'slot', means: 'the space on a page where a headline must fit' },
      { term: 'character count', means: 'the number of letters, spaces and marks in a line' },
      { term: 'double meaning', means: 'a headline that can be read two ways' },
      { term: 'cutline', means: 'another word for a photo caption' },
    ],
    homework: {
      deed: 'Write five headlines to fit slots, then a caption, and test each',
      how: '1. Pick five stories from a local news site. 2. Write your own headline for each, with a limit of 35 characters (count spaces). 3. Run the five tests on each and fix any failure. 4. Write a caption of two or three sentences for one photo from the site. Save the page with your counts. About 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'jour203-8',
    title: 'Fact-checking by the numbers',
    minutes: 14,
    goals: [
      'Keep a fact-check log that shows what is confirmed, fixed, queried or cut',
      'Test totals, percents, units and weekdays with a pencil and a calendar',
      'Treat superlatives, firsts and names as claims that need a second source',
    ],
    steps: [
      {
        say: 'Lesson 4 taught what to check and the source ladder. Today you practice, because checking is a skill of the hands, like typing.',
        board: {
          title: 'JOUR 203 · Lesson 8: Checking by the numbers',
          lines: [
            'Redo every number; “it looks right” is not a check',
            'Check each name against a second source',
            'Check each quote against the notes or the recording',
            'Log every claim: what, source, status',
          ],
        },
      },
      {
        say: 'Start with the log. It is the proof that you checked. Without one, you remember checking things you only meant to check.',
        board: {
          title: 'A fact-check log',
          lines: [
            'Claim: “The county has 1,840 students”',
            'Source: the county’s enrollment report, page 3',
            'Status: confirmed, fixed, queried or cut',
            'Checked: date and your initials',
          ],
        },
      },
      { say: 'The log shows what is done and what is open. When the deadline comes and a line says “queried,” you know the story is not ready. That is the point.' },
      {
        say: 'Numbers first. Three quick tests catch most errors, and none needs more than a pencil.',
        board: {
          title: 'Three quick tests for numbers',
          lines: [
            'Do the parts add up to the total?',
            'Do percents add to 100 when they should?',
            'Is the unit right: thousand, million or billion?',
            'Does the ratio make sense? (5 of 20 is 25%)',
          ],
        },
      },
      {
        check: {
          ask: 'A story says three buses cost $120,000 each, “$460,000 in all.” What does the editor do?',
          replies: [
            'Leaves it; it is close enough',
            'Redoes it: 3 × 120,000 is 360,000, so the total is wrong and goes back as a query',
            'Changes it to $460,000 each',
          ],
          right: 1,
          why: 'Three times $120,000 is $360,000. The total is off by $100,000, and the editor does not guess which number is the wrong one. A query settles it.',
        },
      },
      {
        say: 'Dates and days next. Never trust that “Tuesday, Dec. 9” are the same day. Check a calendar. A wrong weekday sends readers to a closed door.',
        board: {
          title: 'Counting weekdays',
          lines: [
            'Same date a week apart: the same weekday',
            'Know one anchor date, then count forward by sevens',
            'Dec. 1, 2026 is a Tuesday: so Dec. 8 and 15 are Tuesdays',
            'Years cross a leap day: check the calendar',
          ],
        },
      },
      { say: 'Why do writers get weekdays wrong? They copy a date from a press release and a day from memory. Neither was checked, and one of them is off.' },
      { say: 'Superlatives and firsts are claims too: “the largest,” “the first,” “the only.” One counterexample makes them false. Ask who says so, and how.' },
      {
        check: {
          ask: 'A draft says “the city’s first female mayor.” You find no list of mayors. What is the safest edit?',
          replies: [
            'Change “first” to “only”',
            'Leave it; it sounds right',
            'Confirm it in the city’s records, or cut “first”',
          ],
          right: 2,
          why: 'A “first” is a claim about all of history, so it needs a record. If you cannot confirm it, cut it. “Only” is another unchecked claim.',
        },
      },
      { say: 'Percents deserve the same suspicion. “Up 300%” is four times as large, not three. A writer who says “tripled” means up 200%. Redo the arithmetic.' },
      { say: 'Names: check each spelling against two sources, and watch for “Jr.” and “III.” Two people with the same name is a classic error, and a costly one.' },
      { say: 'Quotes: play the recording or read the notes. If the words are in the story but not in the notes, they do not run in quotation marks.' },
      { say: 'Keep your tools plain: a calendar, a calculator, the official source and a phone. The best checkers are patient, not clever.' },
      { say: 'When you find an error, fix what you can prove and query what you cannot. Tell the writer what changed, so the same slip does not come back.' },
      {
        lab: {
          title: 'Rosalind’s check of the bus story',
          at: 1,
          intro: 'Come to the copy desk. Rosalind has the bus story and a fresh log. Check each claim with her.',
          steps: [
            {
              do: 'List the claims',
              see: 'The story says: three buses at $120,000 each, “$360,000 in all,” starting “Tuesday, Dec. 8,” and a quote from the superintendent. Rosalind writes each claim on its own line.',
            },
            {
              do: 'Check the total',
              ask: 'What is 3 × $120,000?',
              replies: ['$360,000', '$460,000', '$240,000'],
              right: 0,
              why: 'Three times 120,000 is 360,000. The story’s total is right, so the log says “confirmed.”',
            },
            {
              do: 'Check the weekday',
              ask: 'Dec. 1, 2026, is a Tuesday. What day is Dec. 8?',
              replies: ['Monday', 'Tuesday', 'Wednesday'],
              right: 1,
              why: 'Dec. 8 is exactly one week after Dec. 1, so it is also a Tuesday. The story is right. Counting forward by sevens is quicker than a calendar.',
            },
            {
              do: 'Check the quote',
              see: 'She plays the recording. The superintendent’s words match the story, except that “soon” was added. She marks it “fixed,” takes out “soon” and logs the time stamp.',
            },
          ],
          record: 'In your own words: why is a log better than remembering what you checked?',
          after: 'Good. Two confirmed, one fixed, and you can prove it.',
        },
      },
      {
        solve: {
          title: 'The survey that adds up too high',
          prompt: 'A draft reports a survey in which each person gave one answer: 42% yes, 38% no and 25% unsure. By how many points do the three answers pass 100?',
          answer: 5,
          unit: 'points',
          hints: [
            'Add the three percents.',
            '42 + 38 + 25 = 105. Compare that with 100.',
          ],
          solution: '42 + 38 + 25 = 105. If each person gave only one answer, the total should be 100, so it is 5 points too high. One figure is wrong and the writer must say which.',
          after: 'Five over. A query goes to the writer with the three numbers.',
        },
      },
      {
        solve: {
          title: 'What day is it?',
          prompt: 'Jan. 1, 2027, is a Friday. A draft says the vote is on “Thursday, Jan. 20.” What day of the week is Jan. 20, 2027?',
          answer: 'Wednesday',
          hints: [
            'Jan. 1, Jan. 8 and Jan. 15 are all Fridays, one week apart.',
            'Jan. 15 is a Friday. Count five more days to Jan. 20.',
          ],
          solution: 'Jan. 1, 8 and 15 are Fridays. Jan. 16 is Saturday, 17 Sunday, 18 Monday, 19 Tuesday, 20 Wednesday. The draft says Thursday, so the day or the date is wrong.',
          after: 'Wednesday. The day and date do not match, so the story waits for a query.',
        },
      },
      {
        note: {
          prompt: 'Start your own log: write the three claims you would check first in the next story you read, and the source for each.',
          example: 'The vote count (the council’s minutes), the budget total (the budget report), the date (a calendar).',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A fact-check log lists each claim with its source and status: confirmed, fixed, queried or cut.',
      'Test numbers with a pencil: parts against total, percents against 100, the unit, the ratio.',
      'Check weekdays against a calendar. Superlatives and “firsts” are claims that need a record or a cut.',
      'Check names against two sources and quotes against the recording. When in doubt, query the writer or cut.',
    ],
    words: [
      { term: 'fact-check log', means: 'a list of every claim in a story, its source and its status' },
      { term: 'confirmed', means: 'checked against a source and found right' },
      { term: 'superlative', means: 'a claim like “largest,” “first” or “only” that needs proof of everything else' },
      { term: 'time stamp', means: 'the minute in a recording where a quote is heard' },
    ],
    homework: {
      deed: 'Build a fact-check log of ten claims from a real news story',
      how: '1. Pick a local news story with numbers, names and dates. 2. List ten claims, each on its own line. 3. For each, find a source that is nearer the origin than the story itself: a report, an official site, a calendar. 4. Redo every number and weekday. 5. Mark each claim confirmed, fixed, queried or cut. Save the log. About 40 minutes.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'jour203-9',
    title: 'From press release to news brief',
    minutes: 13,
    goals: [
      'Find the news in a press release and drop the praise',
      'Attribute claims you cannot check to the organization that made them',
      'Write a short, plain news brief from a release and a call to its contact',
    ],
    steps: [
      {
        say: 'Welcome to Unit 3, the job itself. Monday morning: forty press releases in the tip box and room for one brief. Your task is to decide what is news.',
        board: {
          title: 'JOUR 203 · Lesson 9: The press release',
          lines: [
            'A release is advertising dressed as news',
            'Find the news; drop the praise',
            'Attribute every claim to the organization',
            'Ask what the release leaves out',
          ],
        },
      },
      { say: 'A press release is written by someone paid to make an organization look good. It holds facts and it holds spin. Your job is to separate the two.' },
      {
        say: 'Know the parts. It helps to see where the facts usually sit and where the spin lives.',
        board: {
          title: 'The parts of a release',
          lines: [
            'Headline, and “For immediate release”',
            'A lead with the claim, then a quote from the boss',
            'Boilerplate: the “About us” paragraph at the end',
            'A contact name, phone and email for questions',
          ],
        },
      },
      { say: 'The quote in a release is written by staff and approved by an executive. It is a statement, not an interview. Say “said in a news release.”' },
      {
        say: 'Spot the spin. Praise has no number, no name and no date. A fact has at least one of the three.',
        board: {
          title: 'Words to cut or to prove',
          lines: [
            'groundbreaking, world-class, state-of-the-art, exciting',
            'leading, innovative, unique, award-winning',
            'A fact has a number, a name or a date',
            'Praise has none of the three',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence from a release is a fact an editor can keep?',
          replies: [
            'The wing is world-class.',
            'The wing adds 60 beds and costs $48 million.',
            'The wing is a groundbreaking addition.',
          ],
          right: 1,
          why: 'Beds and cost are numbers a reader can use and an editor can check. “World-class” and “groundbreaking” are praise with nothing to check.',
        },
      },
      { say: 'Then attribution. A claim you cannot check goes to its source: “the hospital said.” A fact you checked yourself needs no attribution.' },
      { say: 'Match the claim to the data. The release says the wing will “serve 40% more patients.” Beds are not patients. Say what the numbers prove: 60 new beds.' },
      {
        check: {
          ask: 'A release says its product is “the fastest in the region.” What does the editor do?',
          replies: [
            'Keeps it; the company knows its own product',
            'Cuts it, or attributes it and asks for the test that shows it',
            'Changes it to “the best in the region”',
          ],
          right: 1,
          why: 'A “fastest” is a claim about everyone else’s product. Without evidence, it is cut or attributed. “Best” is an even bigger claim.',
        },
      },
      {
        say: 'A clean lead goes first: who, what, when, with the facts a reader can use. The praise from the release does not appear anywhere in it.',
        board: {
          title: 'From release to brief',
          lines: [
            'Release: “groundbreaking new wing” → drop it',
            'Fact: 60 beds, $48 million, opening March 3',
            'Quote: keep only if it adds a fact, as from the release',
            'Last: the question the release did not answer',
          ],
        },
      },
      { say: 'Always ask what the release leaves out: the cost to patients, who pays, any complaints, the other side. Know which side you are hearing.' },
      { say: 'Call the contact. Ask for a number the release lacks and for a person who can speak. A contact has an agenda, so check what they give you.' },
      { say: 'Ethics: no free advertising. If a brief reads like an ad, readers stop trusting the paper. Tell your editor of any tie you have to the organization.' },
      { say: 'Do not paste the release in. Pasted text is their voice, not the paper’s, and readers can tell. Write it fresh, in plain words, in your own order.' },
      {
        lab: {
          title: 'Rosalind’s release',
          at: 1,
          intro: 'Come to the copy desk. Rosalind has the Lakeside Medical Center release and a pencil. Turn it into a brief with her.',
          steps: [
            {
              do: 'Read the release',
              see: 'The headline says Lakeside Medical Center “unveils groundbreaking, world-class new wing.” Under it: 60 beds, $48 million, opening March 3, and a quote from the chief executive.',
            },
            {
              do: 'Choose the lead',
              ask: 'Which lead keeps the news and drops the spin?',
              replies: [
                'Lakeside Medical Center will open a 60-bed wing on March 3.',
                'Lakeside unveils a world-class wing that will transform care.',
                'A groundbreaking wing is coming to Lakeside.',
              ],
              right: 0,
              why: 'The first has who, what, how big and when, all checkable. The other two carry praise and no facts.',
            },
            {
              do: 'Handle the quote',
              ask: 'The chief executive says the wing “sets a new standard of care.” What does Rosalind do?',
              replies: [
                'Runs it as if said in an interview',
                'Drops the praise and keeps a quote only if it adds a fact, as from the release',
                'Runs it unchanged with no attribution',
              ],
              right: 1,
              why: 'A quote that only praises adds nothing. If one carries a fact, it can run, credited to the release so readers know where it came from.',
            },
            {
              do: 'Make the call list',
              see: 'Rosalind writes three questions: what will it cost patients, how will it be staffed, is there any opposition? She dials the contact, Priya, and asks for the numbers.',
            },
          ],
          record: 'In your own words: what makes a release different from a news story?',
          after: 'Good. Keep the facts, drop the praise and ask for what is missing.',
        },
      },
      {
        solve: {
          title: 'How big is the growth?',
          prompt: 'The hospital has 150 beds now, and the new wing adds 60. By what percent does the number of beds rise? Use new ÷ old × 100.',
          answer: 40,
          unit: 'percent',
          hints: [
            'The change is the 60 new beds. Divide by the OLD number, 150.',
            '60 ÷ 150 = 0.4. Multiply by 100.',
          ],
          solution: '60 ÷ 150 = 0.40, so the bed count rises 40%. That is a fact about beds. The release’s “40% more patients” is a different claim the numbers do not prove.',
          after: 'Forty percent more beds. Say that, and let the hospital prove the patients.',
        },
      },
      {
        note: {
          prompt: 'Write three questions you would ask after reading any press release, in your own words.',
          example: 'Who pays? What is missing? Who disagrees?',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the wing brief',
          kind: 'write',
          prompt: 'Write a brief of two to four sentences from the release. Facts: Lakeside Medical Center opens a new wing March 3 with 60 beds, adding to 150 now; it costs $48 million; the release calls it “groundbreaking”; chief executive Dana Reyes says it should shorten emergency room waits.',
          starter: 'Lakeside Medical Center is thrilled to unveil its groundbreaking, world-class new wing.',
          tests: [
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: '30 to 70 words', words: [30, 70] },
            { name: 'Names Lakeside Medical Center', uses: 'Lakeside Medical Center' },
            { name: 'Gives the 60 beds', uses: '\\b60\\b' },
            { name: 'Gives the $48 million cost', uses: '48 million' },
            { name: 'Gives the date, March 3', uses: 'March 3' },
            { name: 'Attributes a claim with “said”', uses: '\\bsaid\\b' },
            { name: 'No praise words', lacks: 'groundbreaking|world-class|state-of-the-art|thrilled|exciting', flags: 'i' },
          ],
          hints: [
            'Lead with the facts: who, what, how big and when. “Lakeside Medical Center will open a new wing with 60 beds on March 3.”',
            'Add the cost. Then give Reyes’s claim as hers: “Dana Reyes, the hospital’s chief executive, said it should shorten emergency room waits.”',
          ],
          solution: 'Lakeside Medical Center will open a new wing with 60 beds on March 3, adding to the 150 it has now. The wing costs $48 million. Dana Reyes, the hospital’s chief executive, said it should shorten emergency room waits.',
          review: 'The brief should lead with the checkable facts, give the cost, credit the chief executive’s claim to her with “said,” and carry none of the release’s praise.',
          after: 'That is a brief. No ad copy, every claim credited, every number checkable.',
        },
      },
    ],
    recap: [
      'A press release is advertising. Keep what has a number, a name or a date; drop the praise.',
      'Attribute a claim you cannot check to the organization, and match each claim to the data that really backs it.',
      'Ask what the release leaves out, and call its contact for a number and a person.',
      'Write the brief fresh, in plain words. Never paste a release in, and never run free advertising.',
    ],
    words: [
      { term: 'press release', means: 'a statement an organization sends to news outlets to promote something' },
      { term: 'spin', means: 'praise or framing meant to make an organization look good' },
      { term: 'boilerplate', means: 'the standard “About us” paragraph at the end of a release' },
      { term: 'brief', means: 'a short news item, usually a few sentences' },
    ],
    homework: {
      deed: 'Turn one real press release into a news brief of up to 100 words',
      how: '1. Find a press release from a local organization, such as a city, school, hospital or business newsroom page. 2. Underline every fact (a number, name or date) and cross out the praise. 3. List two things the release leaves out. 4. Write a brief of 60 to 100 words with each claim credited. 5. Save the release and your brief together. About 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'jour203-10',
    title: 'Editing for the web',
    minutes: 13,
    goals: [
      'Name the parts of a web story and edit each one',
      'Write a headline for search and alt text for a photo',
      'Handle updates to a published story honestly',
    ],
    steps: [
      {
        say: 'Most readers meet your work on a phone. Today you edit in a CMS, a content management system like WordPress. The edit is the same; the box is bigger.',
        board: {
          title: 'JOUR 203 · Lesson 10: The web desk',
          lines: [
            'Most readers meet a story on a screen',
            'The CMS holds the story and every extra part',
            'Headline, alt text, links and tags are your edit',
            'Update a published story; never rewrite it quietly',
          ],
        },
      },
      { say: 'A CMS stores a story as parts: headline, body, byline, photo, caption, tags and links. Each part can be wrong, so each part gets edited.' },
      {
        say: 'Here are the parts a web editor checks. A print story needs fewer, but a web story is only as good as the worst one.',
        board: {
          title: 'The parts of a web story',
          lines: [
            'Headline: clear alone, about 60 characters or fewer',
            'Summary: one sentence under the headline',
            'Slug and tags: how the story is filed and found',
            'Alt text: describes the photo for those who cannot see it',
            'Links: say where they go',
          ],
        },
      },
      { say: 'Search results and social posts often cut a headline off near 60 characters. The CMS shows a preview. Put the key words first, and never use a trick.' },
      { say: 'No clickbait. A teaser like “You won’t believe what the council did” gets clicks and costs trust. Say what happened, and the right readers will come.' },
      {
        check: {
          ask: 'Which web headline is best for readers who see only the headline?',
          replies: [
            'You won’t believe what the council voted on',
            'Council votes to cut library hours by 10 a week',
            'Big changes coming to the library',
          ],
          right: 1,
          why: 'It has a verb, names who acted and says what happened. The other two tease and tell a reader nothing, which is exactly what a search list punishes.',
        },
      },
      {
        say: 'Alt text is a short description of an image for readers who use a screen reader. It also shows when a picture fails to load. It is part of the edit.',
        board: {
          title: 'Good alt text',
          lines: [
            'Say what is in the image and why it is in the story',
            'Skip “image of” and “photo of”: the reader knows',
            'One or two short sentences',
            'A chart? Say what it shows, not just that it exists',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best alt text for a photo of Maria Lopez outside the library with a sign?',
          replies: [
            'Image',
            'Photo of a woman',
            'Maria Lopez holds a “Keep us open” sign outside the library doors.',
          ],
          right: 2,
          why: 'It names her, says what she is doing and where, and repeats the sign’s words. “Image” and “photo of a woman” tell a blind reader nothing.',
        },
      },
      { say: 'Links need clear words. “Read the county’s budget report” tells a reader where they are going. “Click here” tells a screen-reader user nothing at all.' },
      { say: 'Edit in suggesting mode when you can: Google Docs says Suggesting, Word says Track Changes. The writer sees every change and can accept or reject it.' },
      { say: 'Words on a screen can be fixed in a minute, and that makes it easy to fix them carelessly. Slow down: a typo online is as public as one in print.' },
      { say: 'In the CMS you edit the text directly, so keep an earlier version. Most systems keep a history. Know where yours is before you press save.' },
      {
        say: 'A story changes after it posts. Do not rewrite it quietly. Add a note with the time, so the record stays honest, and keep what readers already saw.',
        board: {
          title: 'Update or correction?',
          lines: [
            'Update: new facts that were not known before',
            '“Updated 4:15 p.m.: The board will vote Friday.”',
            'Correction: something that was wrong, fixed and noted',
            'Label each; never change a story with no mark',
          ],
        },
      },
      { say: 'Last, the publish checklist. Read the headline and the preview as a stranger. Click every link. Check the photo credit. Then, and only then, publish.' },
      {
        lab: {
          title: 'The publish checklist',
          at: 0,
          intro: 'Come to the demonstration table. The bus story is open in the CMS. Run the checklist with Rosalind before it goes live.',
          steps: [
            {
              do: 'Open the story preview',
              see: 'The headline is 67 characters. The photo has no alt text. One link reads “click here.” Three problems stand out before Rosalind reads a word of the story.',
            },
            {
              do: 'Fix the headline',
              ask: 'Search results cut headlines near 60 characters. Which headline survives?',
              replies: [
                'School board votes 5-2 to end Friday bus service for high schoolers',
                'School board ends Friday buses for high schoolers',
                'Buses',
              ],
              right: 1,
              why: 'The second is 49 characters and keeps the actor, the verb and the news. The first is 67 and gets cut off. “Buses” tells nobody anything.',
            },
            {
              do: 'Write the alt text',
              ask: 'The photo shows a school bus parked at an empty stop. Which alt text is best?',
              replies: [
                'A yellow school bus waits at an empty stop with no students in sight.',
                'Photo of bus',
                'Bus',
              ],
              right: 0,
              why: 'It says what is in the picture and why it matters to a story about cut service. The others describe nothing a reader could use.',
            },
            {
              do: 'Fix the link',
              ask: 'Which link text is best for the board’s bus plan?',
              replies: ['Click here', 'More', 'Read the board’s bus plan'],
              right: 2,
              why: 'It says where the link goes. “Click here” and “More” mean nothing to a screen-reader user, who often hears a list of links alone.',
            },
            {
              do: 'Click through and publish',
              see: 'Every link opens. The photo credit is in. Rosalind publishes at 4:02 p.m. and writes the time in the log, in case an update is needed.',
            },
          ],
          record: 'In your own words: why does alt text belong to the editor and not only to the photographer?',
          after: 'Good. A web story is finished when every part works for every reader.',
        },
      },
      {
        solve: {
          title: 'How far over the search limit?',
          prompt: 'A search result shows about 60 characters of a headline. “School board votes 5-2 to end Friday bus service for high schoolers” is 67 characters. How many characters must come off to fit?',
          answer: 7,
          unit: 'characters',
          hints: [
            'Subtract the limit from the headline’s length.',
            '67 − 60 = 7.',
          ],
          solution: '67 − 60 = 7 characters over. “School board ends Friday buses for high schoolers” loses far more than 7, so you could also drop just “service” and some small words.',
          after: 'Seven. A small trim, but it is the difference between a full headline and a cut-off one.',
        },
      },
      {
        note: {
          prompt: 'Write your own pre-publish checklist for a web story, in your own words.',
          example: 'Headline in the preview, photo credit, alt text, every link opened, the time of publishing noted.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the alt text',
          kind: 'write',
          prompt: 'The photo shows Maria Lopez standing outside the library’s glass doors, holding a hand-lettered sign that reads “Keep us open.” Write the alt text in one or two sentences.',
          starter: 'Photo of a woman.',
          tests: [
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: '10 to 30 words', words: [10, 30] },
            { name: 'Names Maria Lopez', uses: 'Lopez' },
            { name: 'Mentions the sign', uses: 'sign' },
            { name: 'Gives the sign’s words', uses: 'Keep us open', flags: 'i' },
            { name: 'Does not begin “image of” or “photo of”', lacks: '\\b(image|photo|picture|photograph) of\\b', flags: 'i' },
          ],
          hints: [
            'Say who, what she is doing and where: “Maria Lopez stands outside the library’s glass doors…”',
            'Add what the sign says, in quotes, and skip “photo of.”',
          ],
          solution: 'Maria Lopez stands outside the library’s glass doors holding a hand-lettered sign that reads “Keep us open.”',
          review: 'The alt text should name her, say what she is doing and where, and give the sign’s words, without “photo of.”',
          after: 'A screen reader will give that reader the whole picture.',
        },
      },
    ],
    recap: [
      'A web story is parts: headline, summary, tags, alt text and links. Each part gets edited.',
      'Put the key words of a web headline first and keep it near 60 characters or fewer. Never tease with clickbait.',
      'Alt text says what is in the picture and why it matters. Link text says where the link goes.',
      'Do not rewrite a posted story quietly. Mark an update with the time, and label a correction as one.',
    ],
    words: [
      { term: 'CMS', means: 'a content management system: the tool that stores and publishes a site’s stories' },
      { term: 'alt text', means: 'a short description of an image for screen readers and failed loads' },
      { term: 'slug', means: 'the short name a story is filed under, which often appears in its web address' },
      { term: 'update', means: 'a note that adds new facts to a story after it posts' },
    ],
    homework: {
      deed: 'Write alt text for six images and fix three link phrases on a real page',
      how: '1. Pick a news or club web page with at least six images. 2. Write alt text for each in one or two sentences, with no “image of.” 3. Find three links that say “click here” or “more” and rewrite them. 4. Put your work in a document next to the page’s address. About 25 minutes.',
      link: 'https://www.w3.org/WAI/tutorials/images/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'jour203-11',
    title: 'Corrections and hard calls',
    minutes: 13,
    goals: [
      'Check a complaint, then write a plain correction',
      'Tell a correction from an update and label each',
      'Flag the stories that need a legal read before they run',
    ],
    steps: [
      {
        say: 'Every paper runs errors. What makes a paper trusted is how fast and how plainly it fixes them. That is an editor’s job too.',
        board: {
          title: 'JOUR 203 · Lesson 11: When it goes wrong',
          lines: [
            'Every paper runs errors; trust comes from fixing them',
            'Correct fast, plainly and in the same place',
            'Say what was wrong and what is right',
            'Some stories need a legal read before they run',
          ],
        },
      },
      { say: 'It is Wednesday. A reader emails: the vote you printed Monday was wrong. Your stomach drops. That is normal. What you do next is the work.' },
      { say: 'First, check the complaint. Go to the record, the recording or the notes. Do not apologize yet, and do not argue. Find out who is right.' },
      { say: 'If the paper was wrong, tell your editor and fix it quickly. Then find out how it happened. Blame is not the point; the process is.' },
      {
        say: 'A good correction is short and plain. It does not explain, excuse or apologize at length. Readers want the right fact.',
        board: {
          title: 'A good correction',
          lines: [
            'Say which story and when it ran',
            'State what was wrong, plainly',
            'State what is right',
            'No excuses and no drama',
            'Online: fix the text and add the note',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best correction?',
          replies: [
            'A Monday story gave the wrong vote. The council voted 4-3, not 5-2.',
            'We regret any confusion caused by the vote count.',
            'Oops, we blew the vote. Sorry!',
          ],
          right: 0,
          why: 'It says which story, what was wrong and what is right. The second hides the error behind “confusion,” and the third is a joke about a mistake readers relied on.',
        },
      },
      { say: 'Do not quietly change a published story and say nothing. Readers who saw the old one deserve to know. A visible note is part of the record.' },
      { say: 'Policies differ by paper, so check yours. Many keep a corrections box, and many add a note at the top or bottom of the web story, with the date.' },
      {
        say: 'A correction fixes something that was wrong. An update adds a fact that was not known. Label each, and never let an update stand in for a correction.',
        board: {
          title: 'Correction or update?',
          lines: [
            'Correction: the paper was wrong; say so and fix it',
            'Update: the news moved on; say what is new',
            'Never write “update” when the truth is “correction”',
            'Always add the date or time of the note',
          ],
        },
      },
      { say: 'Some errors are serious: a wrong name in a crime story, a wrong accusation. Those go to a senior editor at once, and sometimes to the paper’s lawyer.' },
      {
        say: 'Better still, stop them before they run. Here are the stories that need a second look and sometimes a legal read.',
        board: {
          title: 'Flags for a legal read',
          lines: [
            'Accuses a named person of a crime or wrongdoing',
            'Calls someone guilty who is only charged',
            'Reports an arrest, a charge or a lawsuit',
            'Depends on a source who cannot be named',
            'Names a minor or a crime victim: check your policy',
          ],
        },
      },
      { say: 'Words matter. “Arrested” is not “charged,” and “charged” is not “convicted.” Say only what the record shows, and credit it: “police said.”' },
      {
        check: {
          ask: 'Police arrested a man Tuesday for a store robbery. A draft says “the robber fled.” What is the best edit?',
          replies: [
            'Keep it; police arrested him',
            'Add “alleged” before robber and keep it',
            'Credit police and call him a suspect: “police said the suspect fled”',
          ],
          right: 2,
          why: 'An arrest is not a conviction. “Alleged” alone does not fix a statement of guilt. Credit the police and call him a suspect until a court says otherwise.',
        },
      },
      { say: 'JOUR 202 taught you the law behind this. At the desk it becomes a habit: when you see an accusation, you stop and ask for the source and the record.' },
      { say: 'When you are not sure, ask. A senior editor would much rather answer a question at nine at night than read about a lawsuit the next morning.' },
      {
        lab: {
          title: 'The complaint on Rosalind’s desk',
          at: 1,
          intro: 'Come to the copy desk. A reader has written in, and Rosalind has the story and the council minutes. Handle it with her.',
          steps: [
            {
              do: 'Read the complaint',
              see: 'A reader writes: Monday’s story said Mayor Ortiz “voted no,” but she did not vote at all. Rosalind pulls up the council minutes before she answers anyone.',
            },
            {
              do: 'Check the record',
              ask: 'The minutes show Ortiz did not vote and the council voted 4-3. What does Rosalind do first?',
              replies: [
                'Tells the reader the paper stands by the story',
                'Takes the story off the site',
                'Confirms the facts, tells her editor and drafts a correction',
              ],
              right: 2,
              why: 'The record settles it: the paper was wrong. She tells her editor and drafts a correction. She does not defend a mistake or pull the story without a decision.',
            },
            {
              do: 'Choose the note',
              ask: 'Which note runs under the online story?',
              replies: [
                'Correction: A Monday story said Mayor Dana Ortiz voted no. She did not vote.',
                'Update: Ortiz now says she did not vote.',
                'Note: some readers disagree with this story.',
              ],
              right: 0,
              why: 'The first says what was wrong and what is right. The second makes the error sound like new news, and the third hides it.',
            },
            {
              do: 'Find how it happened',
              see: 'Jun’s notes put Ortiz on the list of “no” votes by mistake. Rosalind adds a desk rule: check every name in a vote against the minutes. The process gets fixed, not just Jun.',
            },
          ],
          record: 'In your own words: why does a paper fix its process as well as its error?',
          after: 'Good. Check first, correct plainly and fix the cause.',
        },
      },
      {
        note: {
          prompt: 'Think of an error you once made in a message, a paper or a post. How could you have fixed it in public? What would the note say?',
          example: 'I gave the wrong time for a meeting. I could have sent: “Correction: the meeting is at 3, not 2.”',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the correction',
          kind: 'write',
          prompt: 'A Monday story about the city council’s library vote gave the tally as 5-2. The right tally was 4-3. Write the correction in one to three sentences.',
          starter: 'We regret any confusion about the vote.',
          tests: [
            { name: 'One to three sentences', sentences: [1, 3] },
            { name: '15 to 45 words', words: [15, 45] },
            { name: 'Says which story: Monday', uses: '\\bMonday\\b' },
            { name: 'Says the council', uses: '\\bcouncil\\b', flags: 'i' },
            { name: 'Gives the right vote, 4-3', uses: '4-3' },
            { name: 'Gives the wrong vote, 5-2', uses: '5-2' },
            { name: 'Says it was wrong', uses: 'wrong|incorrect|error|erred|mistak', flags: 'i' },
          ],
          hints: [
            'Say which story and what was wrong: “A Monday story about the council’s library vote gave the wrong tally.”',
            'Then the right fact: “The council voted 4-3, not 5-2.”',
          ],
          solution: 'A Monday story about the city council’s library vote gave the wrong tally. The council voted 4-3 to cut library hours, not 5-2.',
          review: 'The correction should name the story by day and topic, say what was wrong and what is right, and add no excuse or apology.',
          after: 'Short and plain. A reader gets the right number and the paper keeps its word.',
        },
      },
    ],
    recap: [
      'Check the complaint against the record first, tell your editor and correct a real error quickly and plainly.',
      'A correction says which story, what was wrong and what is right. No excuses, no drama, no quiet changes.',
      'A correction fixes an error; an update adds new facts. Label each one.',
      'Flag accusations, arrests, charges and unnamed sources for a second look. Say only what the record shows, and credit it.',
    ],
    words: [
      { term: 'correction', means: 'a published note that fixes something that was wrong' },
      { term: 'update', means: 'a published note that adds new facts to a story' },
      { term: 'suspect', means: 'a person police suspect but a court has not found guilty' },
      { term: 'legal read', means: 'a second look, sometimes by a lawyer, at a story that could be libelous' },
    ],
    homework: {
      deed: 'Write three corrections for imagined errors, each under 40 words',
      how: '1. Invent or find three plausible errors in a real news story: a wrong number, a wrong name and a wrong day. 2. For each, write a plain correction that says which story, what was wrong and what is right. 3. Cut any excuse or apology. 4. Have one other person read them and tell you if the fix is clear. About 25 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'jour203-12',
    title: 'Editing for an employer',
    minutes: 14,
    goals: [
      'Ask the first questions of a client or boss before you edit',
      'Build a one-page style sheet where there is no style book',
      'Hand back an edit with a note that says what changed and what you need',
    ],
    steps: [
      {
        say: 'Most editors are not at newspapers now. They work for hospitals, schools and charities, fixing newsletters and web pages. Your skills carry over.',
        board: {
          title: 'JOUR 203 · Lesson 12: Editing for an employer',
          lines: [
            'Most editors work in offices, not newsrooms',
            'The skill is the same: clear, consistent, correct',
            'A style sheet keeps a team’s writing alike',
            'A handoff note says what you changed and why',
          ],
        },
      },
      { say: 'Take a case. The director of Brightwater Food Bank sends an 800-word newsletter. She writes: “Make it shorter, make it consistent, ready by Friday.”' },
      { say: 'Before you touch a word, ask what she wants. An editor who knows the goal cuts and keeps the right things. One who does not guesses.' },
      {
        say: 'Four questions come first. A good one gets you the answer in a single email.',
        board: {
          title: 'The first questions',
          lines: [
            'Who is the reader, and what should they do next?',
            'How long must it be, and when is it due?',
            'Is there a style guide or older issues to follow?',
            'Who approves it, and who checks the facts?',
          ],
        },
      },
      {
        check: {
          ask: 'Where should an editor of a newsletter start?',
          replies: [
            'Cutting 12% from every article',
            'Asking who reads it and what it should make them do',
            'Fixing the commas',
          ],
          right: 1,
          why: 'The goal decides what to keep and what to cut. Without it, a 12% cut may remove the one line that asks readers to give.',
        },
      },
      { say: 'Many organizations have no style book. You make a style sheet. Read the old issues and write down how they treat names, numbers, titles and tone.' },
      {
        say: 'A style sheet can fit on one page. It saves hours later, and it is the first thing a new editor will thank you for.',
        board: {
          title: 'A one-page style sheet',
          lines: [
            'Names: spellings and second references',
            'Numbers, dates, times, money: AP or the group’s rule',
            'Words: “email,” “website,” “food bank” (two words)',
            'Tone: warm, plain, no jargon',
            'Who confirms dates, amounts and contacts',
          ],
        },
      },
      { say: 'Use the AP Stylebook for what you did not decide, or the Chicago Manual of Style for books and reports. Pick one, say which, and stay consistent.' },
      { say: 'Plain language helps everyone: short sentences, common words, one idea each. Many editors aim for an average near 15 to 20 words. A guide, not a law.' },
      {
        check: {
          ask: 'A paragraph has sentences of 12, 31, 14, 29 and 9 words. What does an editor notice?',
          replies: [
            'The two long ones are the first to split',
            'All five are too short',
            'Nothing; the average is perfect',
          ],
          right: 0,
          why: 'The average is 19, but the 31- and 29-word sentences carry the load. Splitting the longest ones helps the reader most.',
        },
      },
      { say: 'Track your changes: Suggesting mode in Google Docs, Track Changes in Word. The boss sees each edit and can accept or reject it. Never rewrite quietly.' },
      {
        say: 'Then the handoff. A good note is short. It says what you did, how much, what questions remain and what you need from her.',
        board: {
          title: 'The handoff note',
          lines: [
            'What you did: edited for length, style and facts',
            'How much: 800 to 704 words, nine style fixes',
            'What you need: answers to your numbered questions',
            'When: the date you need them to meet her deadline',
          ],
        },
      },
      { say: 'Keep your tone kind. A note that says “I fixed your mistakes” is a quarrel. A note that says “here is what I changed and why” is help.' },
      { say: 'Her words are hers. If she rejects a change, do not argue. Your job is to advise, with reasons, and then to finish the job her way.' },
      {
        lab: {
          title: 'The style sheet at work',
          at: 1,
          intro: 'Come to the copy desk. Rosalind has three old Brightwater newsletters and an empty style sheet. Build it with her.',
          steps: [
            {
              do: 'Read the old issues',
              see: 'The group is “Brightwater Food Bank” everywhere but once, when it is “the Brightwater foodbank.” Dates appear as “5/3” in one issue and “May 3rd” in another.',
            },
            {
              do: 'Choose the style decision',
              ask: 'Which rule goes on the style sheet?',
              replies: [
                'Use whichever the writer prefers each time',
                'Write “Brightwater Food Bank”; second reference, “the food bank”',
                'Write “foodbank,” since it is shorter',
              ],
              right: 1,
              why: 'The group’s own name and the common spelling win, and a second reference keeps it short. Letting every writer choose is how the mix began.',
            },
            {
              do: 'Fix the dates',
              ask: 'Following AP style, how should “May 3rd” read?',
              replies: ['May 3', 'May 3rd', '5/3'],
              right: 0,
              why: 'AP spells out May and drops “rd.” Whatever the rule you choose, apply it everywhere and write it on the sheet.',
            },
            {
              do: 'Write the handoff note',
              see: 'Rosalind’s note says: edited, 800 to 704 words, nine fixes added to the style sheet, and two questions about the amount raised and the gala date. It is five lines long.',
            },
          ],
          record: 'In your own words: why is a style sheet worth writing even for a small newsletter?',
          after: 'Good. One page of decisions beats a hundred arguments.',
        },
      },
      {
        solve: {
          title: 'Average sentence length',
          prompt: 'A paragraph has five sentences of 12, 31, 14, 29 and 9 words. What is the average sentence length, in words?',
          answer: 19,
          unit: 'words',
          hints: [
            'Add the five lengths, then divide by five.',
            '12 + 31 + 14 + 29 + 9 = 95. Then 95 ÷ 5.',
          ],
          solution: '12 + 31 + 14 + 29 + 9 = 95 words in 5 sentences. 95 ÷ 5 = 19. The average is fine, but the two long sentences are the ones to split.',
          after: 'Nineteen. An average can hide the two sentences that make readers stumble.',
        },
      },
      {
        note: {
          prompt: 'List three decisions you would put on a style sheet for a group you belong to, in your own words.',
          example: 'How the group’s name is written, how dates look and whether we write “email” or “e-mail.”',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the handoff note',
          kind: 'write',
          prompt: 'Write a short email to Dana, the director. Facts: the newsletter is edited and attached; it went from 800 to 704 words, about 12%; nine inconsistencies were fixed and added to the style sheet; two questions remain: the amount raised ($12,400 or $12,000) and which gala date is right.',
          starter: 'Here is the newsletter.',
          tests: [
            { name: 'Three to nine sentences', sentences: [3, 9] },
            { name: '45 to 110 words', words: [45, 110] },
            { name: 'Says how much was cut', uses: '12%|12 percent|704' },
            { name: 'Mentions the style sheet', uses: 'style sheet', flags: 'i' },
            { name: 'Asks about the $12,400 figure', uses: '12,400' },
            { name: 'Asks about the gala date', uses: 'gala', flags: 'i' },
            { name: 'Asks her to confirm', uses: 'confirm|please|let me know', flags: 'i' },
          ],
          hints: [
            'Start with what you did and how much: the edit is attached, cut from 800 to 704 words.',
            'Then list the two questions with the numbers in them, and ask her to confirm before it goes out.',
          ],
          solution: 'Hi Dana, the edited newsletter is attached. I cut it from 800 words to 704, about 12%, without dropping a fact. I also fixed nine inconsistencies and added them to the style sheet. I have two questions. Was the amount raised $12,400 or $12,000? And which gala date is right? Please confirm both before we print.',
          review: 'The note should say what changed and by how much, mention the style sheet, ask the two numbered questions with the figures in them, and ask for confirmation.',
          after: 'That is a note a busy director can answer in a minute.',
        },
      },
    ],
    recap: [
      'Ask first: who reads it, what they should do next, how long, by when and who approves.',
      'Where there is no style book, build a one-page style sheet from old issues and keep it in one place.',
      'Edit in Suggesting mode or Track Changes so the boss sees every change and decides.',
      'Hand back with a short note: what changed, how much, what questions remain and when you need answers.',
    ],
    words: [
      { term: 'style sheet', means: 'a short list of the spellings and rules a team follows' },
      { term: 'suggesting mode', means: 'an editing setting where changes show as proposals the owner accepts or rejects' },
      { term: 'plain language', means: 'short sentences and common words that readers understand at once' },
      { term: 'handoff note', means: 'a short message that says what you changed and what you still need' },
    ],
    homework: {
      deed: 'Edit a real newsletter or web page and send its owner a handoff note',
      how: '1. Choose a short real text from a club, a school or a small group you belong to, and ask permission to practice on it. 2. Write its style sheet from what you find: names, dates, numbers and tone. 3. Edit in Suggesting mode and keep a numbered list of questions. 4. Send the owner a handoff note of 50 to 100 words with the questions. Save your copy. About 45 minutes.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'jour203-13',
    title: 'Your project: plan the edit',
    minutes: 12,
    goals: [
      'Choose a real piece of writing of 400 to 800 words to edit, with permission',
      'Set a goal you can measure and a date for each of four sittings',
      'Save the original and start a style sheet',
    ],
    steps: [
      {
        say: 'Welcome to Unit 4. For four lessons you build one thing: an edited piece you can show an employer. Not a worksheet: a real piece, for a real person.',
        board: {
          title: 'JOUR 203 · Lesson 13: Plan your project',
          lines: [
            'Project: edit a real piece from start to finish',
            'You deliver the edit, a style sheet and a fact-check log',
            'Plus a query list and a before-and-after page',
            'Today: choose the piece and plan four sittings',
          ],
        },
      },
      {
        say: 'Choose a text of 400 to 800 words. It can be your own essay, a club newsletter article, a friend’s blog post or a small group’s web page.',
        board: {
          title: 'What you will hand in',
          lines: [
            '1  The edited piece, clean, with a headline',
            '2  A one-page style sheet',
            '3  A fact-check log and a numbered query list',
            '4  A before-and-after page with your numbers',
          ],
        },
      },
      { say: 'Why that size? Shorter pieces do not show enough, and longer ones eat your four sittings. Pick something a reader finishes in a few minutes.' },
      {
        say: 'Here is how to choose well. A good piece has facts in it, because facts are what make an editor’s work visible.',
        board: {
          title: 'Choosing the piece',
          lines: [
            'Real, with a real reader and a purpose',
            '400 to 800 words, with names, numbers and dates in it',
            'Yours, or used with the writer’s permission',
            'By someone who wants it improved',
            'Nothing private about anyone',
          ],
        },
      },
      {
        check: {
          ask: 'Which piece is a good choice for the project?',
          replies: [
            'A coworker’s private email about a dispute',
            'A 600-word club newsletter article, with the writer’s okay',
            'A copyrighted magazine article you cannot share',
            'A 5,000-word report',
          ],
          right: 1,
          why: 'It is the right size, it has a real reader and the writer has agreed. The email is private, the magazine piece is not yours to share and 5,000 words is too long for four sittings.',
        },
      },
      { say: 'Ask the writer first. Say you are practicing, that you will send questions, that the facts stay theirs and that they may reject any change.' },
      { say: 'Then save the original and name it “original.” Never touch it again. You need it for the before-and-after, and it protects the writer.' },
      {
        say: 'Here is the plan for the four sittings. Each lesson from here is one step, and each homework is that step, done in real life.',
        board: {
          title: 'The four sittings',
          lines: [
            'Lesson 13: plan, save the original, start the style sheet',
            'Lesson 14: edit in layers; number every query',
            'Lesson 15: fact-check, send queries, test on a reader',
            'Lesson 16: finish, write the headline, show it',
          ],
        },
      },
      { say: 'Set a goal you can measure. Not “make it better.” Something like: cut about 12 percent, fix every style slip and check every name, number and date.' },
      {
        check: {
          ask: 'Which goal is measurable?',
          replies: [
            'Make it better',
            'Edit until it feels right',
            'Cut about 12% and check every name, number and date',
          ],
          right: 2,
          why: 'It has a number and a list a person can check off. “Better” and “feels right” can never be finished or proved.',
        },
      },
      { say: 'Put a date for each sitting on your calendar. A project with no date is a wish. Four sittings of 30 to 45 minutes each is enough.' },
      { say: 'Start your style sheet today with five lines: the main names spelled right, how you will write numbers and dates, and which book you follow.' },
      { say: 'One safety rule. Share your edit only with the writer’s okay. This project lives on your desk and in your portfolio, not on the open web.' },
      { say: 'By Lesson 16 you will hold something an employer can read in two minutes and understand: what you changed, how much and why. That is the aim.' },
      {
        solve: {
          title: 'Set the goal in words',
          prompt: 'Your piece is 640 words. Your goal is to cut 12%. At most how many words should the finished edit have?',
          answer: 563.2,
          tolerance: 0.5,
          accept: ['563'],
          unit: 'words',
          hints: [
            'Find 12% of 640 first.',
            '12% of 640 is 76.8. Subtract it from 640.',
          ],
          solution: '640 × 0.12 = 76.8 words to cut. 640 − 76.8 = 563.2, so aim for about 563 words or fewer.',
          after: 'About 563. A goal with a number can be checked on the last day.',
        },
      },
      {
        note: {
          prompt: 'Write why you chose this piece and what you hope an employer sees in it, in your own words.',
          example: 'It is my club’s newsletter, so it has real names and dates. I want an employer to see I can cut, check and explain.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write your plan',
          kind: 'write',
          prompt: 'Write your project plan in three to six sentences: the piece and its writer, that you have permission, your measurable goal, and the day of each sitting.',
          starter: 'My piece: \nMy goal: \nMy dates: ',
          tests: [
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: '40 to 130 words', words: [40, 130] },
            { name: 'Mentions permission', uses: 'permission|okay|agreed|approval', flags: 'i' },
            { name: 'Gives a goal with a number', uses: '\\b\\d+\\s*(%|percent|words)' },
            { name: 'Mentions the style sheet', uses: 'style sheet', flags: 'i' },
            { name: 'Mentions keeping the original', uses: 'original', flags: 'i' },
            { name: 'Gives days or dates', uses: '(Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day|tomorrow|next week' },
          ],
          hints: [
            'Say what the piece is and who wrote it, and that the writer gave permission.',
            'Give a goal with a number, say you will keep the original untouched and start a style sheet, and name the days.',
          ],
          solution: 'I will edit a 600-word newsletter article by my club’s president, Sam, with Sam’s permission. I will keep the original untouched and start a style sheet today. My goal is to cut 12%, fix every style slip and check every name, number and date. I will edit on Saturday, fact-check on Sunday and finish on Tuesday.',
          review: 'The plan should name the piece and writer, say permission was given, set a goal with a number, say the original is saved and give a day for each sitting.',
          after: 'That is a plan someone else could check you against.',
        },
      },
    ],
    recap: [
      'Choose a real piece of 400 to 800 words with facts in it, used with the writer’s permission.',
      'Save the original untouched. It is your proof and the writer’s protection.',
      'Set a goal with a number and a date for each of four sittings. A project with no date is a wish.',
      'Start the style sheet on day one, and share the work only with the writer’s okay.',
    ],
    words: [
      { term: 'portfolio', means: 'a small collection of your work that you show to an employer' },
      { term: 'measurable goal', means: 'a goal with a number or a list that can be checked off' },
      { term: 'original', means: 'the untouched first version of a piece, saved before any edit' },
      { term: 'permission', means: 'the writer’s okay to edit and to show the work' },
    ],
    homework: {
      deed: 'Choose your piece, save the original and write your project plan',
      how: '1. Choose a real piece of 400 to 800 words, yours or someone’s who agrees. 2. Ask the writer in a short message and keep the reply. 3. Save a copy named “original.” 4. Write your plan in 3 to 6 sentences with a goal in numbers and a day for each sitting. 5. Start a style sheet with five lines. About 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'jour203-14',
    title: 'Your project: do the edit',
    minutes: 14,
    goals: [
      'Edit your piece in four ordered passes, with every change shown',
      'Number your queries and log your style decisions as you go',
      'Count words before and after and record the change',
    ],
    steps: [
      {
        say: 'Today you edit. Open your piece, turn on Suggesting mode in Google Docs or Track Changes in Word, and keep the original saved apart.',
        board: {
          title: 'JOUR 203 · Lesson 14: Do the edit',
          lines: [
            'Four passes, in order',
            'Suggest changes; never overwrite',
            'Number every query; log every style decision',
            'Count words before and after',
          ],
        },
      },
      {
        say: 'Pass one is the big picture. Read the whole piece once without touching it. Ask what it is about and whether anything vital is missing.',
        board: {
          title: 'Pass 1: the big picture',
          lines: [
            'Read it all once without changing anything',
            'Is the point or the news first?',
            'Is anything missing, or off the subject?',
            'Write one sentence: what is this piece about?',
          ],
        },
      },
      { say: 'If you cannot say in one sentence what the piece is about, the writer may not have either. That is a note to the writer, not a silent rewrite.' },
      {
        say: 'Pass two is the line edit, which you practiced in Lessons 1 and 5. Keep the meaning and the writer’s voice, and cut only what does no work.',
        board: {
          title: 'Pass 2: the line edit',
          lines: [
            'Cut filler, redundancy and hidden verbs',
            'Prefer active voice',
            'Split sentences that run past about 30 words',
            'Write down the word count before and after',
          ],
        },
      },
      {
        check: {
          ask: 'A sentence runs 42 words and holds two separate ideas. What is the best edit?',
          replies: [
            'Leave it; it is the writer’s style',
            'Delete the second idea',
            'Split it in two, keeping every fact',
          ],
          right: 2,
          why: 'Two ideas in one long sentence is a common trap for readers. Splitting keeps every fact and costs nothing. Deleting an idea changes what the writer said.',
        },
      },
      {
        say: 'Pass three is the copy edit: the style pass from Lesson 6. Run it in order and write each decision on the style sheet as you make it.',
        board: {
          title: 'Pass 3: the copy edit',
          lines: [
            'Numbers, then dates and times, then titles and names',
            'Spelling, grammar and punctuation',
            'One spelling for each name, all through',
            'Add each choice to your style sheet',
          ],
        },
      },
      { say: 'Pass four is the queries. Anything you are unsure of is a query, not an edit. Keep each short and kind: what you found, what it says, what you need.' },
      { say: 'Number your queries. “Q1: The draft says 40 volunteers; the sign-up sheet lists 36. Which is right?” The writer answers by number.' },
      { say: 'Do not change the writer’s voice. If something is only different from how you would write it, leave it. Edit for clear and correct, not taste.' },
      {
        check: {
          ask: 'A paragraph is clear and correct, but you would have written it differently. What do you do?',
          replies: [
            'Rewrite it your way',
            'Leave it as it is',
            'Query the writer about it',
          ],
          right: 1,
          why: 'An editor’s job is clear and correct, not a copy of the editor’s own style. Rewriting it takes the piece from its writer, and a query would waste the writer’s time.',
        },
      },
      { say: 'Keep a running tally as you work: fixes made, queries sent, words cut. By the end you will have the numbers for your résumé without any guessing.' },
      { say: 'When a sentence sounds odd, read it aloud. The ear finds what the eye skips. Then choose the smallest fix that works.' },
      { say: 'Save a new version after each pass: “edit-pass1,” “edit-pass2,” and so on. If something goes wrong you can go back to the last good one.' },
      { say: 'Count the words in the original and in your edit, and write both numbers down. They go on your before-and-after page in Lesson 16.' },
      {
        lab: {
          title: 'The four passes at the copy desk',
          at: 1,
          intro: 'Come to the copy desk. Rosalind is editing Jun’s chess club article. Follow her passes and see where each fix belongs.',
          steps: [
            {
              do: 'Do pass one on Jun’s article',
              see: 'Rosalind reads it through once. She writes one sentence: “The chess club moves to Thursdays and needs six new volunteers.” Nothing on the page contradicts it.',
            },
            {
              do: 'Choose the right pass',
              ask: 'She sees “irregardless” and “a total of 14 members.” Which passes fix these?',
              replies: [
                'Pass 1, the big picture',
                'Pass 4, the queries',
                'Passes 2 and 3, line and copy',
              ],
              right: 2,
              why: '“A total of” is filler, a line edit. “Irregardless” is nonstandard, a copy edit: write “regardless.” Pass 4 is for what she cannot settle herself.',
            },
            {
              do: 'Decide: edit or query',
              ask: 'The article says the club meets in “the old gym,” but the school has two. What is it?',
              replies: [
                'An edit: she picks one',
                'A query: she asks Jun which gym',
                'A cut: she drops the place',
              ],
              right: 1,
              why: 'She cannot know which gym Jun meant. Choosing would risk a wrong fact, and cutting the place leaves readers lost. A query settles it.',
            },
            {
              do: 'Log it and count',
              see: 'Q1 goes on the query list: “Which gym, east or west?” Rosalind saves pass-3, counts 412 words down from 468, and writes “about 12%” in her log.',
            },
          ],
          record: 'In your own words: how will you tell an edit from a query in your own piece?',
          after: 'Good. If you can prove it, edit it. If you must guess, query it.',
        },
      },
      {
        solve: {
          title: 'How much did the edit cut?',
          prompt: 'The original runs 468 words. Your edit runs 412. By what percent did you cut, to the nearest whole percent?',
          answer: 12,
          tolerance: 0.5,
          unit: 'percent',
          hints: [
            'Words cut = 468 − 412.',
            'The cut is 56 words. Divide by the ORIGINAL, 468, then multiply by 100.',
          ],
          solution: '468 − 412 = 56 words cut. 56 ÷ 468 = 0.1197, which is 12% to the nearest whole percent.',
          after: 'About twelve percent. Always divide by the original.',
        },
      },
      {
        note: {
          prompt: 'Write the order of the four passes and one thing that goes wrong if you do them out of order.',
          example: 'Big picture, line edit, copy edit, queries. If I fix commas first, I may polish a sentence I cut later.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Tighten the chess club paragraph',
          kind: 'write',
          prompt: 'Line-edit the paragraph. Keep every fact and cut the padding. Write it in 20 to 38 words.',
          starter: 'In order to make sure that all of our members are able to attend, the chess club has made a decision to move its weekly meeting from Tuesday to Thursday at 4 p.m. in the east gym, beginning on the first of next month, due to the fact that the Tuesday room is no longer available.',
          tests: [
            { name: '20 to 38 words', words: [20, 38] },
            { name: 'Says Thursday', uses: '\\bThursday' },
            { name: 'Says Tuesday', uses: '\\bTuesday' },
            { name: 'Says the east gym', uses: 'east gym' },
            { name: 'Gives the time, 4 p.m.', uses: '4 p\\.m\\.' },
            { name: 'Gives the start, next month', uses: 'next month' },
            { name: 'No filler phrases', lacks: 'in order to|made a decision|due to the fact|a total of', flags: 'i' },
          ],
          hints: [
            'Lead with who and what: “The chess club will meet Thursdays at 4 p.m. in the east gym…”',
            'Then when it starts and why: “starting the first of next month, because the Tuesday room is no longer available.”',
          ],
          solution: 'The chess club will meet Thursdays at 4 p.m. in the east gym starting the first of next month, because the Tuesday room is no longer available.',
          review: 'Every fact must stay: Thursday, 4 p.m., the east gym, the first of next month and the reason, the Tuesday room. The filler goes.',
          after: 'Fifty-six words became twenty-seven, and the meeting is still all there.',
        },
      },
    ],
    recap: [
      'Edit in four passes, in order: the big picture, the line edit, the copy edit and the queries.',
      'Show every change with Suggesting mode or Track Changes, and save a new version after each pass.',
      'If you can prove a fix, make it. If you must guess, number a query instead.',
      'Edit for clear and correct, not for your own taste, and count the words before and after.',
    ],
    words: [
      { term: 'pass', means: 'one read of a piece for one kind of problem' },
      { term: 'query list', means: 'your numbered questions to the writer' },
      { term: 'version', means: 'a saved copy of the work at one stage' },
      { term: 'voice', means: 'the way a writer sounds, which an editor leaves alone' },
    ],
    homework: {
      deed: 'Edit your project piece in four passes and number your queries',
      how: '1. Open your piece in Suggesting mode (Google Docs) or Track Changes (Word). 2. Do the four passes in order, saving a new version after each. 3. Number every query. 4. Add every style decision to your style sheet. 5. Write down the word count before and after, and the percent. About 45 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'jour203-15',
    title: 'Your project: check and improve',
    minutes: 13,
    goals: [
      'Build a fact-check log for every checkable claim in your piece',
      'Send your queries and handle the answers without arguing',
      'Check your own edit for the errors an edit creates, and test it on a reader',
    ],
    steps: [
      {
        say: 'You have edited. Now you check, then you test. The first version of your edit is never final, because edits themselves create errors.',
        board: {
          title: 'JOUR 203 · Lesson 15: Check and improve',
          lines: [
            'Check every name, number, date and quote',
            'Log each claim with its source and status',
            'Send the queries and handle the answers',
            'Test the edit on a fresh reader',
          ],
        },
      },
      { say: 'Start your log. List every checkable claim in the piece: each name, number, date, place, quote and big claim, one line each.' },
      {
        say: 'You built a log in Lesson 8. Use the same four columns, and fill them as you go, not at the end.',
        board: {
          title: 'The log, again',
          lines: [
            'Claim: “36 volunteers signed up”',
            'Source: the sign-up sheet, row 36',
            'Status: confirmed, fixed, queried or cut',
            'Checked: date and your initials',
          ],
        },
      },
      { say: 'Use the source ladder from Lesson 4: the document or the person first. For a friend’s piece, you may need to ask the writer for the document.' },
      {
        check: {
          ask: 'The piece says the library opens at 9 a.m. You find 10 a.m. on its official site and 9 a.m. on an old flyer. What do you trust?',
          replies: [
            'The flyer, since the writer used it',
            'The official site, and call to confirm if unsure',
            'The average of the two',
          ],
          right: 1,
          why: 'The library’s own site is nearer the source than a flyer. If the doubt remains, a call settles it. Averaging two times invents a third.',
        },
      },
      { say: 'Send your queries now, in one short message. The writer can answer in one sitting, and you keep a record of what was decided.' },
      {
        say: 'A good query message is easy to answer. Here is its shape.',
        board: {
          title: 'The query message',
          lines: [
            'One message, numbered questions',
            'For each: what you found, then one clear question',
            'A date to reply by, and thanks',
            'Remind the writer that the facts are theirs',
          ],
        },
      },
      { say: 'Handle answers calmly. If the writer says your cut changed the meaning, restore it. You are not there to win. You are there to be right.' },
      { say: 'Now check the edits themselves. Edits create errors: a cut that leaves a pronoun with no name, a number moved to the wrong sentence, a changed date.' },
      {
        say: 'Here is your own final check. It takes ten minutes and catches what the editing eye misses.',
        board: {
          title: 'Check your own edit',
          lines: [
            'Read it aloud, start to end',
            'Read it backward, sentence by sentence, for typos',
            'Compare every number with the original',
            'Compare every name with the original and the log',
            'Wait an hour, then read it once more',
          ],
        },
      },
      {
        check: {
          ask: 'After a cut, “She said it opens Friday” has no earlier mention of who “she” is. What happened?',
          replies: [
            'Nothing; readers will guess',
            'The cut removed the sentence naming her, so restore or fix it',
            'The writer made the error',
          ],
          right: 1,
          why: 'A pronoun needs a name before it. Your cut broke the joint, so the fix is yours: name her again or restore the sentence.',
        },
      },
      { say: 'Last, test it on a fresh reader. Ask someone who has not seen it to read both versions and say which is clearer and what they would ask.' },
      { say: 'Take what they say as data. If three people stumble in the same place, the problem is real. If one person has a taste, it is only taste.' },
      { say: 'Then make a second pass: fix only what the checks and the reader found. Do not start rewriting. You are done when the list is empty.' },
      {
        lab: {
          title: 'Rosalind’s second read',
          at: 1,
          intro: 'Come to the copy desk. Rosalind has finished her edit of the chess club article. Now she checks it the way you will check yours.',
          steps: [
            {
              do: 'Read it aloud',
              see: 'She reads the article aloud and stumbles at: “It will open Friday. She said so.” The “she” has no name, because pass three deleted the sentence that named the club’s president.',
            },
            {
              do: 'Find the fix',
              ask: 'What is the best fix for the stranded “she”?',
              replies: [
                'Name her again: “President Ana Cruz said so.”',
                'Cut “She said so” and let the claim stand alone',
                'Leave it; readers will work it out',
              ],
              right: 0,
              why: 'A claim needs its source. Cutting “She said so” would leave an unattributed claim, and leaving it leaves readers guessing.',
            },
            {
              do: 'Compare the numbers',
              ask: 'The original says 36 volunteers. Her edited copy says 63. What happened?',
              replies: [
                'An editing slip; check the original and fix it',
                'The writer changed it',
                'Nothing; it is rounded',
              ],
              right: 0,
              why: 'Two digits turned over in editing. Only a comparison with the original catches it. This is why she checks every number twice.',
            },
            {
              do: 'Log and send it back',
              see: 'She fixes both, logs “confirmed from the sign-up sheet” and checks each number against the original once more. Only then does she send the piece back.',
            },
          ],
          record: 'In your own words: which error would you be most likely to create while editing?',
          after: 'Good. Edits make errors too, so an editor checks her own work last.',
        },
      },
      {
        solve: {
          title: 'How many claims needed work?',
          prompt: 'Your log lists 25 claims: 18 confirmed, 3 fixed, 3 queried and 1 cut. What percent of the claims needed a fix or a query?',
          answer: 24,
          unit: 'percent',
          hints: [
            'Add the fixed and the queried claims.',
            '3 + 3 = 6. Divide by 25 and multiply by 100.',
          ],
          solution: '3 fixed + 3 queried = 6 claims. 6 ÷ 25 = 0.24, so 24% needed a fix or a query. That is why you check everything: nearly a quarter were not right as written.',
          after: 'Twenty-four percent. A quarter of the claims. That is the case for checking.',
        },
      },
      {
        note: {
          prompt: 'Write what you want your fresh reader to tell you, and what you will do with their answer.',
          example: 'I want to know where they stumbled. If two people stumble in the same place, I will fix it.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Log every checkable claim with its source and status, and use the strongest source you can reach.',
      'Send your queries in one short, numbered message. Restore a cut if the writer says it changed the meaning.',
      'Edits create errors: check pronouns, numbers and names against the original. Read aloud and backward.',
      'Test the edit on a fresh reader. If several people stumble at the same place, the problem is real.',
    ],
    words: [
      { term: 'fact-check log', means: 'a list of every claim in a piece, its source and its status' },
      { term: 'fresh reader', means: 'someone who has not seen the piece, used to test it' },
      { term: 'stranded pronoun', means: 'a “she” or “it” left with no name before it after a cut' },
      { term: 'query message', means: 'one short note carrying all of your numbered questions' },
    ],
    homework: {
      deed: 'Fact-check your piece, send your queries and test it on one reader',
      how: '1. List every checkable claim from your piece in a log, and check each against the best source you can reach. 2. Send your numbered queries to the writer in one message and record their answers. 3. Read your edit aloud and backward, and compare every number and name with the original. 4. Ask one person to read both versions and tell you where they stumbled. About 45 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'jour203-16',
    title: 'Your project: finish and show it',
    minutes: 13,
    goals: [
      'Finish the piece with a headline and a caption and make a clean copy',
      'Make a one-page before-and-after that shows your work with numbers',
      'Describe the project on a résumé and in a one-minute interview answer',
    ],
    steps: [
      {
        say: 'You have an edited piece, a style sheet, a log and a query list. Today you finish it and turn it into something you can hand to an employer.',
        board: {
          title: 'JOUR 203 · Lesson 16: Finish and show it',
          lines: [
            'Finish: clean copy, headline, caption, final read',
            'Show: a before-and-after page with numbers',
            'Name it on a résumé; say it in an interview',
            'Then keep learning',
          ],
        },
      },
      { say: 'First the clean copy. Accept the changes the writer agreed to, reject the rest and read the whole clean version once more, top to bottom.' },
      { say: 'Add what the piece needs to run: a headline that fits its slot and a caption if there is a photo. Use the tests from Lessons 3 and 7.' },
      {
        say: 'Here is what a finished package holds. Everything in it is something you did, and everything can be checked.',
        board: {
          title: 'The finished package',
          lines: [
            'Clean edited copy, with a headline and caption',
            'The style sheet: one page',
            'The fact-check log and the query list',
            'The before-and-after page: numbers and three examples',
          ],
        },
      },
      {
        check: {
          ask: 'Which belongs on the before-and-after page?',
          replies: [
            'The writer’s private notes',
            'Word counts, and three edits each with its reason',
            'Only the final version',
          ],
          right: 1,
          why: 'An employer wants proof of what you changed and why. Private notes are not yours to show, and the final version alone shows no work.',
        },
      },
      { say: 'The best before-and-after shows three edits and why. Not “I fixed grammar.” Show “a total of 14 members” becoming “14 members,” and what it saves.' },
      {
        say: 'Put it on one page, so a busy hiring manager takes it in at once.',
        board: {
          title: 'The before-and-after page',
          lines: [
            'Words: 468 before, 412 after (a 12% cut)',
            'Three edits: before, after, and why',
            'Facts checked: 25 claims; 3 fixed, 3 queried, 1 cut',
            'One line from the writer, with permission',
          ],
        },
      },
      { say: 'Ask the writer for a sentence of feedback and for permission to show the work. A real person saying “this was clearer” beats any claim of your own.' },
      { say: 'Now the résumé. A good line starts with a verb, adds a number and ends with the result: what you did, how much, and what came of it.' },
      {
        say: 'Here are the parts of a strong bullet, with a model line to copy.',
        board: {
          title: 'A résumé line',
          lines: [
            'Start with a verb: Edited, Fact-checked, Wrote',
            'Add a number: words, claims, fixes',
            'Add the result: clearer, accurate, approved',
            'Keep it to one or two lines',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé bullet is strongest?',
          replies: [
            'Worked on a club newsletter',
            'Good at editing and grammar',
            'Edited a 468-word club article, cutting 12% and verifying 25 facts',
          ],
          right: 2,
          why: 'It starts with a verb and carries numbers a reader can picture. The other two are claims with nothing behind them.',
        },
      },
      { say: 'In an interview, tell it as a short story in four beats: the piece, what you did, one hard call and the result. Practice it aloud, under a minute.' },
      { say: 'Your hard call might be a query you sent instead of a guess, or a cut you restored. Interviewers listen for that judgment more than for rules.' },
      { say: 'Next steps. Many editing jobs give an editing test, so practice on real pieces. Learn the AP Stylebook, and look up ACES, the Society for Editing.' },
      { say: 'And keep editing, every week, on anything. Every email, paper and application you send gets better when you read it like an editor.' },
      {
        lab: {
          title: 'Setting the final package',
          at: 2,
          intro: 'Come over to the hand press. Rosalind is setting the chess club story. The headline slot holds 30 characters.',
          steps: [
            {
              do: 'Lay out the package',
              see: 'On the tray: the clean article, a one-page style sheet, the log and a photo of 12 students at a chess board. Rosalind sets the headline and caption last.',
            },
            {
              do: 'Choose the headline',
              ask: 'Which headline fits the 30-character slot and says the news?',
              replies: [
                'Chess club moves meetings to Thursday afternoons next month',
                'Chess club moves to Thursdays',
                'Club moves',
              ],
              right: 1,
              why: 'It has a verb, names the club and says what changed, in 29 characters. The first is about twice the slot and the third says nothing.',
            },
            {
              do: 'Choose the caption',
              ask: 'Which caption is best?',
              replies: [
                'Chess club members play.',
                'Pictured: students.',
                'Ana Cruz, 16, club president, studies a move. The club meets Thursdays from next month.',
              ],
              right: 2,
              why: 'It names a person, says what she is doing and adds news the photo cannot show. The others name no one and add nothing.',
            },
            {
              do: 'Final read, then hand it in',
              see: 'Rosalind reads from the headline down, aloud. No slips. She initials the log and slides the page into the out tray. It is done.',
            },
          ],
          record: 'In your own words: what does a finished editing project give an employer that a grade does not?',
          after: 'Good. A package that shows the work is worth more than a claim.',
        },
      },
      {
        solve: {
          title: 'Plan the checking time',
          prompt: 'You checked 25 claims in 40 minutes. At that pace, how many minutes will 60 claims take?',
          answer: 96,
          unit: 'minutes',
          hints: [
            'Find the minutes per claim: 40 ÷ 25.',
            'That is 1.6 minutes a claim. Multiply by 60.',
          ],
          solution: '40 ÷ 25 = 1.6 minutes a claim. 1.6 × 60 = 96 minutes. Knowing your own pace lets you quote a deadline an employer can trust.',
          after: 'Ninety-six minutes. Your own pace is a number worth knowing.',
        },
      },
      {
        note: {
          prompt: 'Write your one-minute interview story in four beats: the piece, what you did, one hard call, the result.',
          example: 'A club article. I cut 12% and checked 25 claims. I sent a query instead of guessing which gym. The writer approved it.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write two résumé bullets',
          kind: 'write',
          prompt: 'Write two résumé bullets, each in one line, separated by a blank line. Facts: edited a 468-word club article down to 412 (12%), wrote its headline and caption; fact-checked 25 claims and sent three queries to the writer.',
          starter: '',
          tests: [
            { name: 'Two or three bullets', paragraphs: [2, 3] },
            { name: '18 to 60 words', words: [18, 60] },
            { name: 'Starts a bullet with an action verb', uses: '\\b(Edited|Cut|Fact-checked|Verified|Wrote|Checked)\\b' },
            { name: 'Gives the 12% cut', uses: '\\b12\\s*(%|percent)' },
            { name: 'Gives the 25 claims', uses: '\\b25\\b' },
            { name: 'No “I” or “my”', lacks: '\\b(I|my)\\b' },
          ],
          hints: [
            'Start each bullet with a verb, such as “Edited” or “Fact-checked.”',
            'Put the numbers in: the 468-word article cut 12%, and the 25 claims checked.',
          ],
          solution: 'Edited a 468-word club newsletter article, cutting 12%, and wrote its headline and caption\n\nFact-checked 25 claims and sent three queries to the writer',
          review: 'Each bullet should open with a verb, carry numbers and end with a result. Neither should use “I” or “my.”',
          after: 'Those two lines are ready to go on a résumé.',
        },
      },
    ],
    recap: [
      'Finish with a clean copy, a headline that fits and a caption, then read it all once more.',
      'Make a one-page before-and-after: word counts, three edits with reasons, the facts checked and one line from the writer.',
      'A résumé bullet opens with a verb, carries a number and ends with the result. Tell the project in four beats.',
      'Keep going: practice editing tests, learn the style book and edit something every week.',
    ],
    words: [
      { term: 'before-and-after', means: 'a page that shows a piece’s first and final versions and what changed' },
      { term: 'résumé bullet', means: 'one line of a résumé that tells what you did and what came of it' },
      { term: 'editing test', means: 'a timed exercise many employers give to applicants to see how they edit' },
      { term: 'ACES', means: 'a society for editors, with training and tests' },
    ],
    homework: {
      deed: 'Finish your edit and make a one-page before-and-after',
      how: '1. Make a clean copy with the changes the writer approved, plus a headline and, if there is a photo, a caption. 2. Make one page showing the word counts before and after, three edits each with its reason, and your fact-check numbers. 3. Ask the writer for one sentence of feedback. 4. Write two résumé bullets and practice your one-minute story aloud. Save everything in one folder. About 45 minutes.',
      link: 'https://www.aceseditors.org/',
    },
  },
];

export const EXAM = [
  {
    ask: 'An editor has 30 minutes with a long, messy story. Which order of work is best?',
    replies: [
      'Fix commas first, then look at the structure',
      'Big picture first, then sentences, then style and spelling, then a last proofread',
      'Proofread first, since errors matter most',
      'Rewrite the whole story in your own voice',
    ],
    right: 1,
    why: 'Work from large to small. There is no use polishing a comma in a paragraph that may be cut, and rewriting in your own voice is not editing.',
  },
  {
    ask: 'Which version of this sentence keeps every fact and cuts the padding? “The mayor made a decision to hold a meeting in order to discuss the budget.”',
    replies: [
      'The mayor held a meeting.',
      'The mayor made a decision about the budget.',
      'The mayor decided to hold a meeting to discuss the budget.',
      'In order to discuss the budget, a decision was made.',
    ],
    right: 2,
    why: 'It turns “made a decision” into “decided” and drops “in order,” keeping the mayor, the meeting and the budget. The others lose facts or keep the padding.',
  },
  {
    ask: 'Which is a sentence where the passive voice is a good choice?',
    replies: [
      'The proposal was rejected by the council on Tuesday.',
      'The ball was thrown by the pitcher.',
      'A decision was made by the board to cut the budget.',
      'The old mill was built in 1890.',
    ],
    right: 3,
    why: 'Who built the mill hardly matters, so the passive works. In the others, naming the actor makes the sentence clearer or shorter.',
  },
  {
    ask: 'A story is 600 words, the space holds 480 words, and paragraphs average 40 words. If you cut whole paragraphs from the bottom, how many must go?',
    replies: ['2 paragraphs', '4 paragraphs', '3 paragraphs', '5 paragraphs'],
    right: 2,
    why: '600 − 480 = 120 words, and 120 ÷ 40 = 3 paragraphs. Tighten filler first and you may need fewer.',
  },
  {
    ask: 'Which sentence follows AP style?',
    replies: [
      'The council met Dec. 3 at 7 p.m. and heard from 14 residents.',
      'The council met on December 3rd at 7:00 PM and heard from fourteen residents.',
      'The council met Dec 3rd at 7 PM and heard from 14 residents.',
      'The council met December 3rd at 7 p.m. and heard from fourteen residents.',
    ],
    right: 0,
    why: 'AP abbreviates December with a date, drops “rd,” writes 7 p.m. and uses a figure for 14, since it is 10 or more.',
  },
  {
    ask: 'The unemployment rate rose from 5% to 7%. Which statement is accurate?',
    replies: [
      'The rate rose 2%',
      'The rate rose 7%',
      'The rate rose 2 percentage points, which is a 40% increase over the old rate',
      'The rate rose 5%',
    ],
    right: 2,
    why: 'The rate went up 2 points. As a share of the old rate, 2 ÷ 5 = 0.4, so 40%. Saying “rose 2%” would be a different claim.',
  },
  {
    ask: 'Which headline is best for the news that a council voted Tuesday to cut library hours?',
    replies: [
      'Library Hours Have Been Cut',
      'Council Votes to Cut Library Hours on Tuesday Night.',
      'Library hours were reduced',
      'Council cuts library hours',
    ],
    right: 3,
    why: 'It has an actor, a present-tense verb and sentence case, and it does not end with a period. The others are passive, in title case, vague or too long.',
  },
  {
    ask: 'What should a good news caption do?',
    replies: [
      'Name people, say where they stand, and add context the photo cannot show',
      'Describe only what is plainly visible in the photo',
      'Begin with “pictured” and list everyone',
      'Repeat the headline',
    ],
    right: 0,
    why: 'A caption stands alone: who, what is happening, and why it matters. “Pictured” and repeating the headline add nothing.',
  },
  {
    ask: 'A draft says a man born March 9, 1980, “is 45” in a story published Feb. 2, 2026. What is his age on that date?',
    replies: [
      '46, since 2026 minus 1980',
      '45, because his birthday has not yet come in 2026',
      '44, because he has not turned 45',
      '46, because he is in his 46th year',
    ],
    right: 1,
    why: '2026 − 1980 = 46, but his birthday is March 9, after Feb. 2. He turns 46 later, so he is 45 now. The draft is right.',
  },
  {
    ask: 'You cannot reach a source to confirm a damaging claim, and the deadline is in ten minutes. What is the right move?',
    replies: [
      'Run it, since the reporter probably checked',
      'Run it and plan a correction for tomorrow',
      'Soften the words and keep the claim',
      'Cut or hold the claim until it is confirmed',
    ],
    right: 3,
    why: 'An unverified claim can wrong a person and hurt the paper. Softening the words does not make it true. Cut or hold it.',
  },
  {
    ask: 'A story runs 520 words and the hole holds 460. Trimming filler saves 30 words, and paragraphs average 30 words. How many whole paragraphs must still go?',
    replies: ['None; the trim is enough', 'One', 'Two', 'Three'],
    right: 1,
    why: '520 − 30 = 490, which is 30 over the hole. One 30-word paragraph covers it exactly, so one more cut is all it takes.',
  },
  {
    ask: 'A small charity asks you to edit its newsletter. It has no style book. What do you do first?',
    replies: [
      'Ask who reads it and what it should do, then start a style sheet from old issues',
      'Cut every article by 20%',
      'Choose the style rules you like best and apply them',
      'Fix the commas, then ask questions',
    ],
    right: 0,
    why: 'The goal decides what to keep, and the old issues show what the group already does. Cutting or imposing rules first guesses at both.',
  },
  {
    ask: 'Monthly rent rose from $800 to $900. By what percent did it rise?',
    replies: ['10%', '11.1%', '12.5%', '100%'],
    right: 2,
    why: 'The change is $100. Divide by the OLD figure, $800, to get 0.125, or 12.5%. Dividing by the new figure gives 11.1%, the common slip.',
  },
  {
    ask: 'The slot holds 25 characters. The council will vote next week to cut library hours. Which headline fits and is accurate?',
    replies: [
      'Council cuts library hours',
      'Council to vote on library hours',
      'Library hours cut',
      'Council to vote on cuts',
    ],
    right: 3,
    why: '“Council to vote on cuts” is 23 characters and does not claim a decision. The first and third claim a vote that has not happened, and the second runs 32.',
  },
  {
    ask: 'Jan. 1, 2027, is a Friday. A draft says the meeting is on “Sunday, Jan. 12.” What should the editor do?',
    replies: [
      'Leave it; the writer was there',
      'Query: Jan. 12 is a Tuesday, so the day or the date is wrong',
      'Change the date to Jan. 10 without asking',
      'Change the day to Tuesday without asking',
    ],
    right: 1,
    why: 'Jan. 8 is a Friday, so Jan. 12 is a Tuesday. Either the day or the date is wrong, and the editor cannot tell which, so the writer is asked.',
  },
  {
    ask: 'A press release calls a new gym “the region’s best.” What is the right edit?',
    replies: [
      'Keep it in quotes with no attribution',
      'Change it to “the nation’s best”',
      'Cut it, or credit it to the owner as an opinion, and report the checkable facts',
      'Add “reportedly” and keep it',
    ],
    right: 2,
    why: '“Best” is praise no one can check. The paper does not say it in its own voice. It reports facts such as size and price, and credits the claim to its owner if it runs.',
  },
  {
    ask: 'Which is the best alt text for a photo of two students holding a small wheeled robot at a science fair?',
    replies: [
      'Image of students',
      'Robot',
      'Photo: science fair',
      'Two students hold their small wheeled robot at a table at the science fair.',
    ],
    right: 3,
    why: 'It says who, what and where, so a reader who cannot see the photo gets the picture. The others tell that reader almost nothing.',
  },
  {
    ask: 'A reader proves a Monday story gave the wrong vote. Which belongs in the correction?',
    replies: [
      'What was wrong and what is right',
      'An apology for any confusion',
      'The name of the reporter responsible',
      'A long explanation of how it happened',
    ],
    right: 0,
    why: 'A correction states the error and the right fact, plainly. Apologies, blame and long explanations belong in the newsroom’s review, not in the note.',
  },
  {
    ask: 'You are planning a four-sitting editing project. Which step comes before you edit a single word?',
    replies: [
      'Fact-check every claim',
      'Save an untouched copy named “original” and get the writer’s permission',
      'Write the headline',
      'Make the before-and-after page',
    ],
    right: 1,
    why: 'The original is your proof and the writer’s protection, and permission comes before you work on someone’s writing. The other steps come after the edit.',
  },
  {
    ask: 'Which résumé bullet describes an editing project best?',
    replies: [
      'Worked on a newsletter',
      'Good at editing and grammar',
      'Helped with a club article',
      'Edited a 468-word article, cutting 12% and verifying 25 facts',
    ],
    right: 3,
    why: 'It opens with a verb and carries numbers an employer can picture. The others make claims with nothing behind them.',
  },
];
