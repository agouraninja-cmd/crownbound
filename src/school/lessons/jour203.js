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
];
