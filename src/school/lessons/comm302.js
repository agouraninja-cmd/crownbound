// COMM 302 — Public Relations & Strategic Communication. Professor Naledi Mthembu, the
// Media Studio (the Herald House). Audiences, goals and a message plan; the news
// release and the pitch; social media and brand voice; measuring a campaign. Its
// stations: 0 the demonstration table (the press kits: two releases; one news
// item in three voices), 1 the microphone booth (not used here), 2 the data wall
// (Elise: a neighborhood survey; a campaign's numbers). One running case, the
// Maple Street Pantry and the Brightwater library sale, both made up for class.
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'comm302-1',
    title: 'Audiences, goals and a message plan',
    minutes: 14,
    goals: [
      'Separate a goal, an objective, a strategy and a tactic',
      'Name an audience closely and say what it knows and does',
      'Write a measurable objective for a campaign',
    ],
    steps: [
      {
        say: 'Welcome back to the Media Studio. This class is about getting a true message to the right people, for a cause or a company, on purpose.',
        board: {
          title: 'COMM 302 · Lesson 1: Audiences, goals, a plan',
          lines: [
            'Public relations and strategic communication',
            'Goal, objective, strategy, tactic',
            'Who exactly is the audience?',
            'A message plan, and a measurable objective',
          ],
        },
      },
      { say: 'Public relations means managing the relationship between an organization and the people it depends on. "Strategic" means every message serves a goal.' },
      { say: 'When I ran communications for a nonprofit, my first rule was simple: no message goes out until I can say who it is for and what I want them to do.' },
      {
        say: 'Good campaigns follow a loop. A common version is called RACE: research, action plan, communication, evaluation. You start by listening, not talking.',
        board: {
          title: 'The planning loop (RACE)',
          lines: [
            'Research: who are they, what do they know?',
            'Action plan: goal, objectives, strategy',
            'Communication: carry out the tactics',
            'Evaluation: did it work? Then research again',
          ],
        },
      },
      {
        say: 'Four words get mixed up. Learn them apart, because a plan built from tactics alone is just a busy week.',
        board: {
          title: 'Goal to tactic',
          lines: [
            'Goal: the big direction (more neighbors use the pantry)',
            'Objective: measurable, with a number and a date',
            'Strategy: the approach (reach people through trusted places)',
            'Tactic: one specific task (a flyer at the laundromat)',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these is a tactic, not an objective or a strategy?',
          replies: [
            'Hang 20 flyers at the laundromat and library on Friday',
            'Get 60 new families to visit by December 1',
            'Build trust through places neighbors already visit',
            'Help more families eat well this winter',
          ],
          right: 0,
          why: 'A tactic is a single task you can do and tick off. The others are an objective (a number and date), a strategy (an approach) and a goal (a direction).',
        },
      },
      { say: '"The public" is never an audience. Name the people: parents of kids at one school, renters on one street, first-year students. Narrow is better.' },
      {
        say: 'For each audience, ask a few questions. The answers decide your message more than your own wishes do.',
        board: {
          title: 'Questions about an audience',
          lines: [
            'Who exactly are they? (age, place, role)',
            'What do they already know and believe?',
            'What do they do now, and what should they do?',
            'What gets in the way?',
            'Where do they already get their information?',
          ],
        },
      },
      { say: 'Also sort them. Your primary audience is the one who must act. A secondary audience, like a church or a school nurse, can help carry the word.' },
      { say: 'Research can be small. Ask ten neighbors, read what the community already posts, look at past numbers. Then call the people behind the numbers.' },
      {
        lab: {
          title: 'Read a neighborhood survey',
          at: 2,
          intro: 'Come to the data wall. Elise has the results of a short survey of 120 neighbors, for the Maple Street Pantry. It is a made-up case for class.',
          steps: [
            {
              do: 'Read the three bars',
              see: 'Of 120 neighbors: 70 know the pantry exists. 30 know it is open Saturday mornings. 12 have ever given food or time to it.',
            },
            {
              do: 'Work out the share who know the hours',
              ask: 'What share of the 120 know the Saturday hours?',
              replies: ['58%', '25%', '10%'],
              right: 1,
              why: '30 ÷ 120 = 0.25, or 25%. The 58% figure is the share who know the pantry exists, and 10% is the share who have given.',
            },
            {
              do: 'Pick the plan’s first objective',
              ask: 'Which objective does this data point to?',
              replies: [
                'Raise awareness of the pantry',
                'Raise the share who know the Saturday hours from 25% to 50% by December 1',
                'Double the number of donors',
              ],
              right: 1,
              why: 'The data shows 40 neighbors know the pantry but not when it opens. This objective targets that gap and has a number and a date. "Raise awareness" has neither.',
            },
            {
              do: 'Hear what Elise adds',
              see: 'Elise says: "The survey tells me where the gap is. Next I call five people who did not know the hours and ask where they usually learn things. That decides the channel."',
            },
          ],
          record: 'In your own words: why is "raise awareness" a weak objective, and how would you fix it?',
          after: 'Research gives you the number to start from. Without it, you cannot say you moved anything.',
        },
      },
      {
        say: 'Next, the message plan. For each audience, write one core message, two or three proof points, and one thing you want them to do.',
        board: {
          title: 'A message map',
          lines: [
            'Audience: renters on Maple Street',
            'Core message: Free groceries, no questions, every Saturday',
            'Proof: open 9–noon · no sign-up · walk-ups welcome',
            'Ask: stop by this Saturday at 9',
          ],
        },
      },
      { say: 'Say it in terms of the audience’s gain, not yours. "We need donors" is about you. "A free Saturday stop for groceries" is about them.' },
      {
        check: {
          ask: 'A college wants more first-generation students to apply for aid. Which core message is strongest for them?',
          replies: [
            'Our office is committed to excellence in financial aid',
            'No one at home has done the aid form? A counselor will sit down and go through it with you',
            'Applications are open',
            'We are proud of our record on access',
          ],
          right: 1,
          why: 'First-generation students often have no one at home who has done the form. It names that barrier and says what to do and how. The others are about the college or too general to act on.',
        },
      },
      { say: 'Now objectives. Make them measurable: a number, a measure, a date. SMART is the memory aid: specific, measurable, achievable, relevant, time-bound.' },
      {
        code: {
          title: 'Write a measurable objective',
          kind: 'write',
          prompt: 'The survey says only 25% of Maple Street neighbors know the pantry’s Saturday hours. Write one or two sentences giving an objective with a number, a deadline and how you will measure it.',
          starter: 'Raise awareness of the pantry.',
          tests: [
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Between 12 and 45 words', words: [12, 45] },
            { name: 'Gives a number', uses: '\\d', flags: 'i' },
            { name: 'Gives a deadline (by, before, within)', uses: '\\b(by|before|within|until)\\b', flags: 'i' },
            { name: 'Says how it will be measured (survey, count, poll)', uses: '\\b(survey|count|poll|measured|tracked)\\b', flags: 'i' },
            { name: 'Avoids the vague word "awareness"', lacks: 'awareness', flags: 'i' },
          ],
          hints: [
            'Start from the data: 25% know the hours now. Choose a higher number you could reach.',
            'Add a deadline and say how you will check, such as a short survey of neighbors.',
          ],
          solution: 'Raise the share of Maple Street neighbors who know the pantry’s Saturday hours from 25% to 50% by December 1, measured by a short door-to-door survey.',
          review: 'Does the objective give a starting point or target number, a date, and a way to measure, and avoid vague words such as awareness?',
          after: 'Now someone could check next month whether you moved it. That is what an objective is for.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is it better to name a narrow audience, like renters on one street, than to say "the public"?',
          look: ['specific', 'message', 'know', 'reach'],
          model: 'Different people know different things and get their news in different places. A narrow audience lets you write a message that fits their barrier and pick a channel they already use. "The public" fits no one.',
        },
      },
      { pause: PAUSE },
      { say: 'The plan on one line: know the people, state a number and a date, and give them one thing to do.' },
    ],
    recap: [
      'Public relations manages the relationship between an organization and the people it depends on; strategic means every message serves a goal.',
      'Goal is the direction, objective is measurable with a date, strategy is the approach, tactic is one task.',
      'Name audiences narrowly, split primary from secondary, and research what they know, do and trust.',
      'A message map gives each audience one core message, a few proof points and a single ask, phrased as their gain.',
    ],
    words: [
      { term: 'public relations', means: 'managing the relationship between an organization and the people it depends on' },
      { term: 'objective', means: 'a measurable aim with a number and a deadline' },
      { term: 'strategy', means: 'the overall approach to reach an objective' },
      { term: 'tactic', means: 'one specific task carried out as part of a strategy' },
      { term: 'primary audience', means: 'the group whose action the campaign needs most' },
      { term: 'message map', means: 'a one-page plan: core message, proof points and ask for each audience' },
    ],
    homework: {
      deed: 'Draft a one-page message plan for a real cause you care about',
      how: 'Choose a real event or cause (a club, a fundraiser, a campus program). Write one narrow audience, what they know now, one measurable objective with a date, a core message, three proof points and a single ask. Then show it to one person in that audience and ask what is unclear.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'comm302-2',
    title: 'Writing a news release and a pitch',
    minutes: 14,
    goals: [
      'Judge whether a story has news value for a reporter',
      'Write the lead of a news release with the news in the first two lines',
      'Write a short, personal pitch email to one reporter',
    ],
    steps: [
      {
        say: 'Two documents anchor most media work: the news release and the pitch. Today you write both, and you learn what reporters want from each.',
        board: {
          title: 'COMM 302 · Lesson 2: The release and the pitch',
          lines: [
            'Is it news?',
            'The parts of a release',
            'The lead and the quote',
            'The pitch: one email, one reporter',
          ],
        },
      },
      { say: 'Reporters get far more email than they can read. They decide in seconds. Your first two lines are the whole audition.' },
      {
        say: 'First question: is it news? A reporter asks why this matters to readers today. These are the usual reasons a story qualifies.',
        board: {
          title: 'What makes news',
          lines: [
            'Timely: it is happening now or soon',
            'Close: it is local to the readers',
            'Impact: it affects many people, or deeply',
            'Prominent or unusual: a known name, a first, a surprise',
            'Human: a person’s story the reader can feel',
          ],
        },
      },
      {
        check: {
          ask: 'Which item is most likely to interest a local newspaper?',
          replies: [
            'Our director has a new job title',
            'We redesigned our logo',
            'The county’s only free clinic adds Saturday hours starting June 1',
            'We are committed to quality service',
          ],
          right: 2,
          why: 'It is local, timely and affects people who need care. A title change and a logo matter inside the organization. A slogan is not an event.',
        },
      },
      {
        say: 'A news release has a standard shape, so a busy reporter finds what they need. The About paragraph at the end is called boilerplate.',
        board: {
          title: 'Parts of a news release',
          lines: [
            'FOR IMMEDIATE RELEASE · date · contact name, email, phone',
            'Headline: a verb and the news, in about ten words',
            'Dateline and lead: CITY — who, what, when, where',
            'A quote, then the details, in order of importance',
            'About us (two sentences), then ### at the end',
          ],
        },
      },
      { say: 'Put the news first. The press kit on the table says it plainly: the news belongs in the first two lines, because reporters skim.' },
      { say: 'A headline holds a verb and one fact. "Library Friends to Hold Book Sale Oct. 18" tells a reader what happens. "Exciting Event Coming" tells nothing.' },
      { say: 'Quotes carry a person’s voice and reason, not a repeat of the facts. And they must be real: said or approved by that person. Never invent one.' },
      {
        lab: {
          title: 'Two releases, one event',
          at: 0,
          intro: 'Come to the press kits on the table. Two releases announce the same book sale. Read the top of each as a busy reporter would.',
          steps: [
            {
              do: 'Read release A',
              see: 'It begins: "Founded in 1974, the Friends of the Brightwater Public Library have long believed in the power of reading to change lives." The date of the sale does not appear until the fourth paragraph.',
            },
            {
              do: 'Read release B',
              see: 'It begins: "BRIGHTWATER — The Friends of the Brightwater Public Library will hold their annual book sale Saturday, Oct. 18, from 9 to 3 at the library, 220 Elm Street. Paperbacks cost $1."',
            },
            {
              do: 'Pick the one a reporter would use',
              ask: 'Which release can a reporter run with after two lines, and why?',
              replies: [
                'A, because the history shows credibility',
                'B, because it answers who, what, when and where at once',
                'Neither, because both are too short',
              ],
              right: 1,
              why: 'B gives the reporter the whole story at the top, so they can use it or ask a good follow-up. A makes them hunt for the date.',
            },
          ],
          record: 'In your own words: what is the single fact a reporter must find in your first two lines?',
          after: 'Who, what, when, where, and then why it matters. That is the lead.',
        },
      },
      {
        code: {
          title: 'Write the lead of a release',
          kind: 'write',
          prompt: 'The Friends of the Brightwater Public Library hold their book sale Saturday, October 18, 9 AM to 3 PM, at the library, 220 Elm Street. Paperbacks cost $1. Write a two or three sentence lead with the news first. Avoid "thrilled" and "pleased to announce".',
          starter: 'The Friends of the Library are thrilled to announce that they have been busy all year and want to share an exciting event.',
          tests: [
            { name: 'Two or three sentences', sentences: [2, 3] },
            { name: 'Between 30 and 70 words', words: [30, 70] },
            { name: 'Gives the date (October 18 or Saturday)', uses: '\\b(october 18|oct\\.? 18|saturday)\\b', flags: 'i' },
            { name: 'Gives the place (the library)', uses: '\\blibrary\\b', flags: 'i' },
            { name: 'Says what it is (book sale)', uses: 'book sale', flags: 'i' },
            { name: 'No hype openers', lacks: 'thrilled|excited|pleased to announce|proud to', flags: 'i' },
          ],
          hints: [
            'Lead with the event: who will hold what, when and where, all in the first sentence.',
            'Use the second sentence for one detail that helps a reader decide: the price or where the money goes.',
          ],
          solution: 'BRIGHTWATER — The Friends of the Brightwater Public Library will hold their annual book sale on Saturday, October 18, from 9 AM to 3 PM at the library, 220 Elm Street. Paperbacks cost $1, and every sale supports the children’s story hour.',
          review: 'Does the lead put who, what, when and where in the first sentence, add one useful detail, and avoid hype and throat-clearing?',
          after: 'A reporter could print that almost as written. Remember it next time you want to open with the history.',
        },
      },
      { say: 'Both documents must be true. The profession’s own code of ethics, from PRSA, names honesty as a core value, and a reporter will check what you claim.' },
      { say: 'Now the pitch. A release goes to many outlets. A pitch is a short personal email to one reporter, saying why this story suits their readers.' },
      {
        say: 'A pitch is shorter than a release. Think of it as the email you would write to a busy friend who happens to be a reporter.',
        board: {
          title: 'Anatomy of a pitch',
          lines: [
            'Subject line: the story, not "Press release"',
            'Name the reporter; one line on why them',
            'The news in two sentences, with why now',
            'What you can offer: a person, photos, a time',
            'Your contact. No big attachments.',
          ],
        },
      },
      { say: 'Do your homework. Read their last few stories. Use their name. Follow up once, politely, after a few days. If the answer is no, say thanks.' },
      {
        check: {
          ask: 'Which pitch opening is strongest?',
          replies: [
            'To whom it may concern: please see our attached release.',
            'Hi Dana, I liked your lunch-costs story. A library sale funds kids’ reading. Interview?',
            'Dear Editor, we are the best library friends group in the region.',
            'Breaking: you will not believe this event!',
          ],
          right: 1,
          why: 'It uses her name, ties to her own work, states the news briefly and offers something. The others are generic, boastful or hype.',
        },
      },
      {
        code: {
          title: 'Write a pitch email',
          kind: 'write',
          prompt: 'Pitch the book sale to Dana Ortiz, who covers community news at the Brightwater Ledger. Write a subject line, then 3 to 6 sentences: why her, the news, why now, and what you can offer.',
          starter: 'Dear Editor, please find attached our press release about an event we are holding.',
          tests: [
            { name: 'Has a subject line', uses: 'subject:', flags: 'i' },
            { name: 'Names the reporter', uses: '\\bdana\\b', flags: 'i' },
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'States the news (book sale, date)', uses: '\\bbook sale\\b', flags: 'i' },
            { name: 'Offers something (interview, photos, a person)', uses: '\\b(interview|photos?|picture|available|volunteer|speak)\\b', flags: 'i' },
            { name: 'No generic greeting or hype', lacks: 'dear editor|to whom|breaking|you will not believe', flags: 'i' },
          ],
          hints: [
            'Begin with "Subject:" and a line that says the story, such as "Library Friends book sale Oct. 18 funds kids’ story hour".',
            'Open with Dana’s name and one reason she would care. Then give the news in two sentences and offer an interview or photos.',
          ],
          solution: 'Subject: Library book sale Oct. 18 funds kids’ story hour\n\nHi Dana, I read your piece on school supply costs and thought of this. The Friends of the Brightwater Public Library hold their annual book sale on Saturday, October 18, from 9 AM to 3 PM, and every dollar supports the children’s story hour. Our volunteer coordinator is available for an interview this week, and I can send photos of last year’s sale. Thank you for your time. Maria Lopez, 555-0142',
          review: 'Does the pitch name the reporter, give a clear subject line, state the news with why now in a few sentences, offer something useful and avoid generic greetings and hype?',
          after: 'Short, personal, useful. A reporter can say yes in thirty seconds.',
        },
      },
      {
        note: {
          prompt: 'List three reporters or outlets that could cover something at your school or job, and one reason each would care.',
          example: 'The campus paper (students), the city weekly (local impact), the radio show on community news (human story).',
        },
      },
      { pause: PAUSE },
      { say: 'Remember: the news in two lines, a real quote, and a pitch that is written for one person.' },
    ],
    recap: [
      'A story has news value when it is timely, close, affects people, is prominent or unusual, or is human.',
      'A release has a headline, a dateline and a lead with who, what, when and where, a real quote, details and an About section.',
      'Never invent a quote or stretch a fact. A release must be true and checkable.',
      'A pitch is a short personal email to one reporter: a subject line, why them, the news, why now and what you offer.',
    ],
    words: [
      { term: 'news release', means: 'a short document that announces news to the press in a standard form' },
      { term: 'lead', means: 'the opening sentence or two that gives the main facts' },
      { term: 'dateline', means: 'the place line that starts a release, such as BRIGHTWATER —' },
      { term: 'boilerplate', means: 'the standard short paragraph about an organization at the end of a release' },
      { term: 'pitch', means: 'a short personal message offering a story idea to one reporter' },
      { term: 'news value', means: 'the qualities, such as timeliness or impact, that make a story worth covering' },
    ],
    homework: {
      deed: 'Write a real release lead and a pitch for a real event',
      how: 'Pick a real upcoming event at your school, club or workplace. Write the headline and a two-sentence lead with who, what, when and where. Then write a five-sentence pitch to a real reporter or editor at your campus paper or a local outlet, using their name. Send it if the event is real and you have permission.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'comm302-3',
    title: 'Social media and brand voice',
    minutes: 14,
    goals: [
      'Describe a brand voice in three traits and tell voice from tone',
      'Write a short social post that fits a given voice',
      'Compute an engagement rate and follow basic posting rules',
    ],
    steps: [
      {
        say: 'Today: social media. It is where your audience already is, and it is where a brand most easily sounds like nobody.',
        board: {
          title: 'COMM 302 · Lesson 3: Social media and brand voice',
          lines: [
            'What a brand voice is',
            'Voice stays, tone flexes',
            'Planning and replying',
            'Basic rules, and one number: engagement rate',
          ],
        },
      },
      { say: 'A brand is what people say about you when you are not in the room. Your voice is the part you control: how you sound in every post and reply.' },
      {
        say: 'Voice and tone are different. Voice is your personality and stays the same. Tone is the mood you adjust to the moment, as a person would.',
        board: {
          title: 'Voice and tone',
          lines: [
            'Voice: who you are (steady, in every post)',
            'Tone: how it feels right now (changes)',
            'Celebration: lighter, warmer',
            'Bad news or an apology: calm and serious',
            'Same person, different moment',
          ],
        },
      },
      {
        say: 'To pin down a voice, choose three traits, and for each add "but not". That second half prevents the voice from going too far.',
        board: {
          title: 'A voice sheet (the pantry)',
          lines: [
            'Warm, but not gushing',
            'Plain, but not curt',
            'Hopeful, but not pushy',
            'We say "neighbors," not "clients" or "recipients"',
            'No all caps, at most one exclamation point',
          ],
        },
      },
      {
        check: {
          ask: 'The pantry’s voice is warm, plain and never pushy. Which post breaks it?',
          replies: [
            'Fresh produce is in this Saturday. Come by 9 if you can. Thank you for the cans.',
            'Our door is open Saturday 9 to noon. Bring a bag and a friend.',
            'LAST CHANCE!!! DONATE NOW OR FAMILIES WILL GO HUNGRY!!!',
            'Thank you for filling the shelves this week.',
          ],
          right: 2,
          why: 'All caps, panic and pressure break all three traits. The other posts are warm, plain and invite instead of push.',
        },
      },
      {
        lab: {
          title: 'One news item, three voices',
          at: 0,
          intro: 'Come to the table. Three cards each announce the same news: the library sale is Saturday. Read them and judge the voices.',
          steps: [
            {
              do: 'Read the corporate card',
              see: 'It says: "The Friends are pleased to announce an upcoming opportunity for community engagement in the form of a literary fundraising event." It sounds like a memo.',
            },
            {
              do: 'Read the hype card',
              see: 'It says: "BOOK SALE!!! DON’T MISS IT!!! BEST DEALS EVER!!!" It shouts, and it claims something no one can check.',
            },
            {
              do: 'Read the card in the library’s voice',
              see: 'It says: "Books for a dollar this Saturday, 9 to 3, at the library on Elm Street. Come find your next favorite. The money keeps story hour going."',
            },
            {
              do: 'Choose the voice to keep',
              ask: 'Which card would you want on the library’s page?',
              replies: [
                'The corporate card, which looks professional',
                'The hype card, which gets attention',
                'The third card, which is warm, plain and gives the facts',
              ],
              right: 2,
              why: 'The third reads like a person, says what, when and where, and gives a reason to come. The hype card also makes a claim ("best deals ever") that no one can check.',
            },
          ],
          record: 'In your own words: how would you describe the voice of the third card in three words?',
          after: 'Write the voice down, so the next person who posts for the group sounds like the same group.',
        },
      },
      { say: 'Each platform has its own habits and audience. Do not paste one post everywhere. Be where your audience already is, and do a few places well.' },
      { say: 'A rule of thumb: mostly give, sometimes ask. Share what people value: hours, thanks, stories, tips. Keep the ask a small part of the mix.' },
      { say: 'Name one person who owns the account and have a second pair of eyes check before it posts. Many social disasters are typos and wrong-account slips.' },
      { say: 'Plan with a simple calendar: what goes out, where and when. Also check it. A cheerful scheduled post on a day of bad news looks careless, so pause it.' },
      { say: 'Reply like a person. Answer questions quickly, in your voice. Move a problem to a private message. Correct mistakes openly. Keep fair criticism up.' },
      {
        say: 'A few basics keep you honest and inclusive. In the U.S., the FTC expects a clear disclosure of a paid or free-product relationship in an endorsement.',
        board: {
          title: 'Posting basics',
          lines: [
            'Disclose paid posts and gifts clearly (FTC, U.S.)',
            'Ask before showing a person’s face or story',
            'Add alt text to images; caption videos',
            'Capitalize each word of a hashtag: #BookSale',
            'Correct errors in public, with a date',
          ],
        },
      },
      {
        check: {
          ask: 'A volunteer receives a free item from a company and posts happily about it. What is the right move?',
          replies: [
            'Say nothing, since the post is honest',
            'Post a thank-you without mentioning how she got it',
            'Delete the post after it gets likes',
            'Say clearly in the post that the item was a gift',
          ],
          right: 3,
          why: 'The FTC’s endorsement rules expect a clear disclosure when a relationship might affect how readers view the post, honest opinion or not.',
        },
      },
      {
        code: {
          title: 'Write a post in the voice',
          kind: 'write',
          prompt: 'Write a social post for the library, 2 to 4 sentences, in a warm, plain, never pushy voice: books are $1, Saturday Oct. 18, 9 to 3. Include one thing to do. No all caps. At most two hashtags.',
          starter: 'DON’T MISS OUT!!! HUGE BOOK SALE!!! #books #sale #library #reading',
          tests: [
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: 'Between 20 and 60 words', words: [20, 60] },
            { name: 'Gives the date or day', uses: '\\b(saturday|oct\\.? 18|october 18)\\b', flags: 'i' },
            { name: 'Gives something to do (come, join, bring)', uses: '\\b(come|join|stop by|bring|visit)\\b', flags: 'i' },
            { name: 'No shouting (all caps words, !!)', lacks: '\\b[A-Z]{5,}\\b|!!', flags: '' },
            { name: 'At most two hashtags', count: '#\\w+', max: 2 },
          ],
          hints: [
            'Write the way you would tell a neighbor: the day, the time, the place, the price.',
            'End with a small invitation, such as "Come find your next favorite" and a reason, like the story hour.',
          ],
          solution: 'Books are $1 this Saturday, October 18, from 9 to 3 at the library on Elm Street. Come find your next favorite, and bring a bag. Every sale keeps story hour going. #BookSale',
          review: 'Does the post fit a warm, plain, never pushy voice, give the day, time and price, offer one invitation, and avoid all caps, multiple exclamation points and hashtag clutter?',
          after: 'Plain facts and a warm invitation. That is a voice a neighbor would trust.',
        },
      },
      {
        say: 'One number to know: engagement rate. It tells you how much of the audience that saw a post did something with it.',
        board: {
          title: 'Engagement rate',
          lines: [
            'engagements = likes + comments + shares + clicks',
            'rate = engagements ÷ reach × 100',
            '30 engagements ÷ 600 reached = 5%',
            '36 engagements ÷ 1,200 reached = 3%',
            'Reach = how many people saw the post',
          ],
        },
      },
      {
        solve: {
          title: 'Engagement rate of a post',
          prompt: 'A post reached 2,500 people. It got 40 likes, 12 comments, 18 shares and 30 clicks. Using engagements ÷ reach × 100, what is its engagement rate?',
          answer: 4,
          tolerance: 0.05,
          unit: 'percent',
          hints: [
            'Add all the engagements first: 40 + 12 + 18 + 30.',
            'That is 100. Now compute 100 ÷ 2,500 and multiply by 100.',
          ],
          solution: 'Engagements = 40 + 12 + 18 + 30 = 100. Rate = 100 ÷ 2,500 × 100 = 4 percent. By itself the number means little. Compare it with your own past posts. Platforms define engagement rate in different ways, so pick one and keep to it.',
          after: 'Use it to compare one post with another, not to brag. A small group that acts is worth more than a large one that scrolls.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is the difference between voice and tone, and why does a brand need both?',
          look: ['voice', 'tone', 'same', 'moment'],
          model: 'Voice is the steady personality of a brand, so people recognize it everywhere. Tone is how that voice adjusts to the moment, lighter for a celebration and calmer for bad news, as a person would. Without voice you are inconsistent; without tone you are tone-deaf.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: write the voice down, adjust the tone, give more than you ask and be honest about who pays for what.' },
    ],
    recap: [
      'A brand voice is steady personality, described in three traits with a "but not" for each. Tone is the mood that adjusts to the moment.',
      'Different platforms suit different audiences. Do a few well, mostly give and sometimes ask, and pause scheduled posts on a hard day.',
      'Disclose paid or gifted posts clearly, ask before using someone’s image, add alt text and capitalize hashtag words.',
      'Engagement rate = (likes + comments + shares + clicks) ÷ reach × 100. Compare it with your own past posts.',
    ],
    words: [
      { term: 'brand voice', means: 'the steady personality an organization shows in everything it writes' },
      { term: 'tone', means: 'the mood of a message, adjusted to the moment while the voice stays the same' },
      { term: 'content calendar', means: 'a plan of what will be posted, where and when' },
      { term: 'reach', means: 'the number of people who saw a post' },
      { term: 'engagement rate', means: 'engagements divided by reach, times 100' },
      { term: 'disclosure', means: 'a clear statement that a post is paid for or that the writer received a gift' },
    ],
    homework: {
      deed: 'Write a three-trait voice sheet and three posts for a real group',
      how: 'Pick a real group you are in. Write three voice traits, each with a "but not," and three words the group uses or avoids. Then write three short posts in that voice: one that gives information, one that thanks someone, one that asks for something small. Read them aloud to a friend and ask if they sound like the same group.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'comm302-4',
    title: 'Measuring a campaign',
    minutes: 14,
    goals: [
      'Tell outputs from outtakes and outcomes',
      'Compute a conversion rate and a cost per result',
      'Report results honestly against the objective',
    ],
    steps: [
      {
        say: 'We close the loop. A campaign you cannot measure is a hope. Today you learn how to tell, in numbers and with people, whether it worked.',
        board: {
          title: 'COMM 302 · Lesson 4: Measuring a campaign',
          lines: [
            'Outputs, outtakes, outcomes',
            'Baseline and tracking',
            'Rates and cost per result',
            'An honest report',
          ],
        },
      },
      { say: 'You already did the hard part. If your objective has a number and a date, then measuring is just checking the number.' },
      {
        say: 'Measure at three levels, then look for the larger impact. Each answers a different question, and outcomes are the ones that count.',
        board: {
          title: 'Levels of results',
          lines: [
            'Outputs: what we did (3 releases, 12 posts)',
            'Outtakes: what people took in (read it, understood it)',
            'Outcomes: what people did or changed (signed up)',
            'Impact: the larger change in the community',
          ],
        },
      },
      {
        check: {
          ask: 'The pantry sent 5 emails, 80 people clicked, and 30 signed up to volunteer. Which number is an outcome?',
          replies: ['Five emails sent', '80 clicks', '30 volunteers signed up', 'The total word count'],
          right: 2,
          why: 'An outcome is a change in what people do. Emails sent is an output, and clicks show attention but not yet action.',
        },
      },
      { say: 'Beware vanity numbers: followers, impressions and likes are easy to count and easy to be proud of. They matter only if they move the objective.' },
      { say: 'Choose the measure that matches the objective. If it is the share who know the hours, then re-run the survey. If it is sign-ups, count sign-ups.' },
      { say: 'You need a baseline: the number before you started. Without "25% before," a later "40%" tells you nothing about what you caused.' },
      {
        say: 'Three formulas cover most small campaigns. You will use them for the rest of your career.',
        board: {
          title: 'Rates and costs',
          lines: [
            'click rate = clicks ÷ messages sent × 100',
            'conversion rate = sign-ups ÷ clicks × 100',
            'cost per result = total cost ÷ results',
            'Example: $200 ÷ 40 sign-ups = $5 each',
            'Example: $300 ÷ 25 sign-ups = $12 each',
          ],
        },
      },
      { say: 'To know where results came from, track them. Put a tag on each link (UTM tags are the usual way), or ask "How did you hear about us?" at the door.' },
      {
        lab: {
          title: 'Reading a campaign dashboard',
          at: 2,
          intro: 'Come to the data wall. Elise has the numbers from the pantry’s volunteer drive: two channels, one goal of 40 sign-ups by December 1.',
          steps: [
            {
              do: 'Read the numbers',
              see: 'Email: 2,000 sent, 120 clicks, 30 sign-ups, $60 cost. Social posts: reach 5,000, 100 clicks, 5 sign-ups, $90 in ads. The goal was 40 sign-ups by December 1.',
            },
            {
              do: 'Compare the conversion rates',
              ask: 'Which channel turned clicks into sign-ups better?',
              replies: [
                'Social, because it reached more people',
                'They are equal, since each had about 100 clicks',
                'Email: 25% of clickers signed up, against 5% for social',
              ],
              right: 2,
              why: 'Email: 30 ÷ 120 = 25%. Social: 5 ÷ 100 = 5%. Reach is not the same as action, and the rate shows what happened after the click.',
            },
            {
              do: 'Check the goal',
              ask: 'Total sign-ups were 35. How did the campaign do against its goal?',
              replies: [
                'It met the goal',
                'It reached 87.5% of the goal and missed it by 5',
                'It reached 35% of the goal',
              ],
              right: 1,
              why: '35 ÷ 40 = 0.875, or 87.5%. The honest report says the goal was missed by five sign-ups.',
            },
            {
              do: 'Hear what Elise says about causes',
              see: 'Elise says: "Do not claim credit you cannot prove. A holiday weekend may have helped. I compare with last year and I ask a few volunteers what made them sign up."',
            },
          ],
          record: 'In your own words: what would you change in the next drive, based on these numbers?',
          after: 'Numbers say what happened. People tell you why. Use both.',
        },
      },
      {
        solve: {
          title: 'Cost per sign-up',
          prompt: 'Together the email ($60) and the social ads ($90) brought in 35 sign-ups. What was the cost per sign-up, in dollars, to the nearest cent?',
          answer: 4.29,
          tolerance: 0.05,
          unit: 'dollars',
          hints: [
            'First add the two costs to get the total cost.',
            'The total is $150. Divide by 35.',
          ],
          solution: 'Total cost = $60 + $90 = $150. Cost per sign-up = $150 ÷ 35 = $4.2857, which is about $4.29. Cost per result lets you compare this drive with the next one, even if the size changes.',
          after: 'Compare cost per sign-up across channels, too: email cost $2 each, the ads $18 each.',
        },
      },
      { say: 'For press coverage, count more than clippings. Did the story carry your key message? Was it accurate and fair? Those beat size as a measure.' },
      { say: 'The profession has rejected one old shortcut: advertising value equivalency, the idea that a story is "worth" what an ad that size would cost.' },
      {
        say: 'Finally, report honestly. A target missed with a clear lesson earns more trust than a miss hidden behind big numbers.',
        board: {
          title: 'An honest results report',
          lines: [
            'The goal, with its number and date',
            'The result, in the same measure',
            'What drove it, and what did not work',
            'What we will change next time',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence is the most honest summary of the drive?',
          replies: [
            'The drive was a huge success, with thousands of views',
            'We got 35 of 40 volunteers, mostly by email, so next time we will lean on email',
            'Social media did not work, so we will stop',
            'We reached everyone',
          ],
          right: 1,
          why: 'It states the result against the goal, says what drove it and names a next step. The others hide the miss behind vanity numbers or draw too big a conclusion.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a baseline needed before you can say a campaign worked?',
          look: ['before', 'compare', 'change', 'number'],
          model: 'Without a number from before the campaign, you cannot tell whether a later number is a change at all. A baseline lets you compare before and after, and then ask what else could have caused the change.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the loop: research, plan, do and measure, and then use what you learned to plan the next one.' },
    ],
    recap: [
      'Measure outputs (what you did), outtakes (what people took in) and outcomes (what people did). Outcomes matter most.',
      'Take a baseline before you start, and pick the measure that matches your objective rather than a vanity number.',
      'Conversion rate = sign-ups ÷ clicks × 100. Cost per result = total cost ÷ results.',
      'Report honestly: goal, result, what drove it, what did not work and what you will change.',
    ],
    words: [
      { term: 'output', means: 'what an organization produces in a campaign, such as releases sent or posts made' },
      { term: 'outcome', means: 'a change in what people do or think because of the campaign' },
      { term: 'baseline', means: 'the measurement taken before a campaign begins, used for comparison' },
      { term: 'conversion rate', means: 'the share of people who took the next step, such as sign-ups divided by clicks' },
      { term: 'cost per result', means: 'total cost divided by the number of results' },
      { term: 'vanity metric', means: 'a number that looks good, like likes, but does not show real change' },
    ],
    homework: {
      deed: 'Measure one real thing you posted or sent',
      how: 'Take something real you shared in the last month, such as a post, a flyer or an email to a club. Write the goal, a baseline if you have one, and the numbers you can find (reach, clicks, responses). Compute one rate and one cost if any. Then write three honest sentences: goal, result, and what you would change.',
    },
  },
];

export const EXAM = [
  {
    ask: "A library wants more teens to join its summer reading program. Which statement is an objective, not a goal or a tactic?",
    replies: [
      "Increase teen sign-ups from 40 to 100 by June 15",
      "Make the library a place where teens feel welcome",
      "Post three videos on the library’s account",
      "Reach teens through the places they already go",
    ],
    right: 0,
    why: "An objective is measurable and has a date. The second option is a goal, the third a tactic and the fourth a strategy.",
  },
  {
    ask: "A campaign for a bike-share program says its audience is \"the public.\" What is the most useful next step?",
    replies: [
      "Post in as many places as possible",
      "Choose a narrow audience, such as students living off campus, and learn what they know and do",
      "Lower the price of the service",
      "Write a longer slogan",
    ],
    right: 1,
    why: "A narrow audience lets you write a message for a real barrier and use channels they already use. \"The public\" fits nobody in particular.",
  },
  {
    ask: "A survey found that most residents know the clinic exists but only 20% know it takes walk-ins. What should the plan target first?",
    replies: [
      "General awareness that the clinic exists",
      "More followers for the clinic’s page",
      "The share who know it takes walk-ins",
      "A larger logo on the building",
    ],
    right: 2,
    why: "The data shows the gap is the walk-in policy, not the clinic’s existence. A plan should aim at the largest gap the research found.",
  },
  {
    ask: "Which opening of a news release is best?",
    replies: [
      "Over the years, our organization has grown through hard work and dedication.",
      "Readers have long asked what we do.",
      "A new era is dawning.",
      "RIVERTON — Riverton Youth Soccer League opens spring sign-ups March 1 at the community center on Mill Road.",
    ],
    right: 3,
    why: "It gives who, what, when and where in the first line, with a dateline. The others are history, vague or empty.",
  },
  {
    ask: "A reporter on a local paper has not heard of your event. What makes a pitch most likely to get a reply?",
    replies: [
      "Sending the same email to every outlet at once",
      "A short email using her name, tied to a recent story of hers, with the news and an offer of an interview",
      "A subject line in all caps",
      "A long attached history of your group",
    ],
    right: 1,
    why: "Personal, brief and useful beats mass and loud. Reporters respond to emails that show you know their work and make the story easy to do.",
  },
  {
    ask: "Your director is too busy to give a quote for the release, so a colleague offers to write one in her name. What should you do?",
    replies: [
      "Run it, since she would probably agree",
      "Attribute it to \"a spokesperson\" without asking",
      "Get her approval or her own words before it is used",
      "Skip the quote and add a fake statistic",
    ],
    right: 2,
    why: "A quote must come from the person who said it or approved it. Inventing one is dishonest and breaks the profession’s code of ethics.",
  },
  {
    ask: "A brand voice is \"friendly but not silly.\" Which tone change is right when the brand must announce a product recall?",
    replies: [
      "Keep every joke so people know nothing has changed",
      "Use all caps to show urgency",
      "Post nothing until the recall is over",
      "Stay friendly in voice but make the tone calm and serious",
    ],
    right: 3,
    why: "Voice is steady and tone adjusts to the moment. A recall calls for a serious tone, delivered by the same recognizable voice.",
  },
  {
    ask: "A post reached 800 people. It got 20 likes, 8 comments, 6 shares and 6 clicks. What is its engagement rate (engagements ÷ reach × 100)?",
    replies: [
      "5%",
      "40%",
      "0.5%",
      "50%",
    ],
    right: 0,
    why: "Engagements are 20 + 8 + 6 + 6 = 40. Then 40 ÷ 800 × 100 = 5 percent.",
  },
  {
    ask: "A campaign cost $240 and brought 60 donors. What is the cost per donor?",
    replies: [
      "$0.25",
      "$14,400",
      "$4",
      "$300",
    ],
    right: 2,
    why: "Cost per result = total cost ÷ results = $240 ÷ 60 = $4. Dividing the other way gives $0.25, which is donors per dollar.",
  },
  {
    ask: "A campaign aimed at 1,000 new volunteers got 700 and a flood of likes. What is the most honest report line?",
    replies: [
      "We exceeded expectations because posts got many likes",
      "The campaign was a clear success",
      "Likes prove people care, so we are done",
      "We signed up 700 of 1,000 volunteers (70%) and will study why the rest did not sign up",
    ],
    right: 3,
    why: "It reports the result against the goal and names a next step. Likes are a vanity number and do not replace the outcome that was the objective.",
  },
];
