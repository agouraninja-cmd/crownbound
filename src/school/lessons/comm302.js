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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'comm302-5',
    title: 'From a vague request to a tight plan',
    minutes: 13,
    goals: [
      'Turn a vague request into a goal, an objective and an audience',
      'Fix the four most common mistakes in a plan',
      'Write a message map entry and test it with four questions',
    ],
    steps: [
      {
        say: 'Welcome to the practice unit. In lesson 1 you learned the parts of a plan. Now you use them on the messy requests real clients bring.',
        board: {
          title: 'COMM 302 · Lesson 5: A vague request to a tight plan',
          lines: [
            'Ask the three questions first',
            'Find the gap in the numbers',
            'Fix the four common mistakes',
            'Test your plan before you send it',
          ],
        },
      },
      { say: 'Real requests sound like this: "We need to get the word out." Nobody can act on that sentence. Your first job is to make it smaller.' },
      {
        say: 'Before you plan anything, ask the person who asked three questions. Their answers become your objective.',
        board: {
          title: 'Three questions for a client',
          lines: [
            'What do you want people to DO?',
            'By when?',
            'How will we know it happened?',
          ],
        },
      },
      { say: 'Today’s case is made up. The Eastside Community Garden has 14 plots and 5 are empty. The manager says, "We need more people to know about us."' },
      { say: 'Ask the three questions. She wants those 5 plots rented by March 1, and she can count sign-ups at the gate. Now you can plan.' },
      { say: 'Next, find the gap. You ask 80 neighbors. 56 know there is a garden. Only 20 know beginners may rent a plot. Eight have visited.' },
      {
        say: 'The gap is not "people have never heard of us." Most have. The gap is that few know beginners are welcome. That is where the message should aim.',
        board: {
          title: 'Reading the gap (80 neighbors)',
          lines: [
            'Know the garden exists: 56 of 80 (70%)',
            'Know beginners may rent: 20 of 80 (25%)',
            'Have visited: 8 of 80 (10%)',
            'Biggest barrier: "I would not know what to do"',
          ],
        },
      },
      {
        check: {
          ask: 'Which objective fits the garden’s data and the manager’s answers best?',
          replies: [
            'Make the garden more visible in the neighborhood',
            'Post about the garden every day this winter',
            'Raise the share who know beginners may rent from 25% to 50% by February 15',
            'Tell everyone the garden is great',
          ],
          right: 2,
          why: 'It aims at the real gap, gives a starting number, a target and a date, and can be re-measured. The others are vague, a tactic, or a message about us.',
        },
      },
      {
        solve: {
          title: 'How big is the gap?',
          prompt: 'Of 80 neighbors surveyed, 20 know beginners may rent a plot. The objective is for half of them to know. How many more of the 80 must know to reach half?',
          answer: 20,
          unit: 'neighbors',
          hints: [
            'Half of 80 is how many people?',
            'Half of 80 is 40. You start with 20 who know.',
          ],
          solution: 'Half of 80 is 40. 40 − 20 = 20 more neighbors out of the 80 must learn it. Turning a percent into a head count makes the objective feel real.',
          after: 'Twenty people is a small, reachable crowd. A flyer at the right door can do that.',
        },
      },
      { say: 'Now the audience. "Neighbors" is still too wide. The empty plots suit people who live near the garden, have no yard and have never grown food.' },
      {
        check: {
          ask: 'Which primary audience is narrowest and most useful for renting the five plots?',
          replies: [
            'Everyone in the city',
            'Residents of the two apartment buildings beside the garden, who have no yard',
            'Anyone who likes vegetables',
            'People on social media',
          ],
          right: 1,
          why: 'It names a place and a reason they might want a plot. The others are too wide to write one message for, or describe a channel rather than people.',
        },
      },
      {
        say: 'Plans go wrong in four familiar ways. Learn to spot them in your own draft and in a colleague’s.',
        board: {
          title: 'Four common mistakes',
          lines: [
            'A tactic written as an objective ("post more")',
            'An audience so wide it is nobody',
            'A message about us, not about their gain',
            'No baseline, so no way to show a change',
          ],
        },
      },
      {
        code: {
          title: 'Write a message map entry',
          kind: 'write',
          prompt: 'Write a message map entry for the apartment-building audience. Give the audience, a core message about their gain, two proof points with numbers, and one ask. Use the labels Audience, Message, Proof and Ask.',
          starter: 'Message: The garden is great and everyone should know about it!',
          tests: [
            { name: 'Between 35 and 90 words', words: [35, 90] },
            { name: 'Has the Audience label', uses: 'audience\\s*:', flags: 'i' },
            { name: 'Has the Message label', uses: 'message\\s*:', flags: 'i' },
            { name: 'Has the Proof label', uses: 'proof\\s*:', flags: 'i' },
            { name: 'Has the Ask label', uses: 'ask\\s*:', flags: 'i' },
            { name: 'Gives a number in the proof', uses: '\\d', flags: 'i' },
            { name: 'Avoids the vague word "awareness"', lacks: 'awareness', flags: 'i' },
          ],
          hints: [
            'Write four short lines, one for each label. Put the audience first: who exactly lives beside the garden?',
            'Make the message their gain, for example a free place to learn to grow food. Proof can be 5 plots left, open Saturdays 10 to 1. The ask is one action.',
          ],
          solution: 'Audience: Residents of the two apartment buildings beside the garden, who have no yard.\nMessage: Grow your own food a few steps from your door, and no experience is needed.\nProof: 5 plots are open. Volunteers teach beginners every Saturday from 10 to 1.\nAsk: Come to the gate this Saturday at 10 and pick a plot.',
          review: 'Does the entry name a narrow audience, state a message as the audience’s gain, give proof with numbers, and end with one clear action?',
          after: 'That fits on a flyer. A message map is short on purpose.',
        },
      },
      { say: 'Test your plan before you send it. Read it as a stranger would, and ask four questions. If you cannot answer one, the plan is not finished.' },
      {
        say: 'Here are the four. Keep them on a sticky note beside your computer. They take two minutes and have saved me from many embarrassing plans.',
        board: {
          title: 'The two-minute test',
          lines: [
            'Who exactly is this for?',
            'What should they do, and by when?',
            'What number am I starting from?',
            'How will I check it, and who will do it?',
          ],
        },
      },
      {
        note: {
          prompt: 'Think of something in your own life you would like people to know about. Write the three questions you would ask the person in charge.',
          example: 'What do you want people to do? By when? How will we know it happened?',
        },
      },
      { pause: PAUSE },
      { say: 'In short: make the request small, find the gap in the numbers, aim at one narrow audience, and test the plan before you send it.' },
    ],
    recap: [
      'Turn a vague request into three answers: what people should do, by when, and how you will know.',
      'Use research to find the real gap. Aim the message at the gap, not at a general wish to be known.',
      'The common mistakes are a tactic as an objective, a wide audience, a message about us and no baseline.',
      'Before sending a plan, ask who it is for, what they do by when, what the starting number is, and how you will check.',
    ],
    words: [
      { term: 'gap', means: 'the difference between what the audience knows or does now and what you need' },
      { term: 'baseline', means: 'the number you measure before a campaign, so you can show a change' },
      { term: 'primary audience', means: 'the group whose action the plan needs most' },
      { term: 'message map entry', means: 'one audience’s core message, proof points and ask on a few lines' },
    ],
    homework: {
      deed: 'Turn one vague request into a tight plan with a real person',
      how: '1. Choose a real group you belong to (a club, team, class or workplace) and ask one person in charge what they wish more people did. 2. Ask them the three questions: what should people do, by when, and how would you know? 3. Write one objective with a number and a date. 4. Write one message map entry (Audience, Message, Proof, Ask) of 40 to 80 words. 5. Run the two-minute test on it and fix anything you cannot answer. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'comm302-6',
    title: 'Editing a release and a pitch',
    minutes: 14,
    goals: [
      'Find and fix the usual flaws in a draft news release',
      'Rewrite a weak lead from a list of facts',
      'Choose a real quote, and follow up on a pitch politely',
    ],
    steps: [
      {
        say: 'Writing a release is half the job. Editing it is the other half, and it is the half beginners skip. Today you edit, the way a newsroom does.',
        board: {
          title: 'COMM 302 · Lesson 6: Editing a release and a pitch',
          lines: [
            'Lead first: news in the opening line',
            'Facts: dates, names, numbers, checked',
            'Quotes that say something',
            'Following up on a pitch',
          ],
        },
      },
      { say: 'When I ran communications for a hospital, every release was read by two people who did not write it. They found mistakes I could no longer see.' },
      { say: 'Read every draft aloud. Your ear catches clumsy phrases and missing words that your eye slides past.' },
      { say: 'Edit in passes. One pass for the lead, one for facts, one for quotes, one for style. Reading for everything at once means you catch nothing.' },
      {
        say: 'The lead pass first. Does the opening line carry who, what, when and where? Could a reporter stop after it and still know the news?',
        board: {
          title: 'Pass 1: the lead',
          lines: [
            'Who, what, when, where in line one or two',
            'No history, no "excited to announce"',
            'The most useful fact comes first',
            'Under about 35 words',
          ],
        },
      },
      {
        lab: {
          title: 'Edit a release at the press table',
          at: 0,
          intro: 'Come to the demonstration table. A draft release for the Eastside Community Garden is waiting, full of flaws. We will mark it up together.',
          steps: [
            {
              do: 'Read the draft',
              see: 'The headline says "Garden Group Excited to Announce Exciting News." Paragraph one is about the garden’s history. The date appears in paragraph three as "next Saturday." There is no phone number.',
            },
            {
              do: 'Choose the first fix',
              ask: 'Which should you fix first?',
              replies: [
                'Move the event, the date and the place into the first line',
                'Add three exclamation marks to the headline',
                'Make the garden’s history longer',
              ],
              right: 0,
              why: 'A reporter skims the opening. If the news is in paragraph three, many will never reach it. Fix the lead, then everything below it.',
            },
            {
              do: 'Fix the date',
              ask: 'What is wrong with "next Saturday"?',
              replies: [
                'Nothing, since everyone knows what it means',
                'It is too long',
                'It goes stale, so write the weekday and date: Saturday, February 7',
              ],
              right: 2,
              why: 'A release may be read days later, or filed. "Next Saturday" then points at the wrong day. A weekday plus a date cannot be misread.',
            },
            {
              do: 'Compare two quotes',
              ask: 'Which quote from the manager is better?',
              replies: [
                '"We are thrilled and honored to be part of this wonderful community."',
                '"Half our plots went to people who had never gardened. We teach you on day one."',
                '"This is a great opportunity for everyone."',
              ],
              right: 1,
              why: 'It is specific, it says something a reporter can use, and it sounds like a person. The others could be said by anyone about anything.',
            },
            {
              do: 'Add the contact',
              see: 'You add a name, a phone number and an email at the bottom, so a reporter can reach a person who will answer on a deadline.',
            },
          ],
          record: 'In your own words: which flaw in the draft would have cost the garden the most coverage, and why?',
          after: 'Four small fixes turned a draft nobody would read into one a reporter could use.',
        },
      },
      { say: 'Notice that none of those fixes needed new facts. They needed a better order and exact words. That is most of editing.' },
      { say: 'The facts pass is the one that protects your name. Check every date, spelling, number and title against the source, not against your memory.' },
      {
        say: 'Keep a short list beside you. A wrong date or a misspelled name in print is hard to take back, and it teaches reporters not to trust you.',
        board: {
          title: 'Pass 2: facts',
          lines: [
            'Dates and weekdays match the calendar',
            'Names spelled as the person spells them',
            'Titles and organizations exact',
            'Every number traced to a source',
            'Phone and email tested',
          ],
        },
      },
      {
        check: {
          ask: 'Your release says the sale runs "Saturday, October 19." You check a calendar and the 19th is a Sunday. What do you do?',
          replies: [
            'Leave it, since readers will understand',
            'Check with the organizer which day is right, then fix the release everywhere',
            'Change the date to the 18th without asking',
            'Delete the weekday only',
          ],
          right: 1,
          why: 'You do not know whether the weekday or the date is wrong. Only the organizer can say. Then fix every copy, including the pitch and any posts.',
        },
      },
      {
        code: {
          title: 'Rewrite the lead',
          kind: 'write',
          prompt: 'Rewrite this lead from the facts: Eastside Community Garden opens plot sign-ups Saturday, February 7, from 10 AM to 1 PM at the garden on Alder Lane. Beginners are welcome. Five plots are left.',
          starter: 'Eastside Community Garden is excited to announce an exciting opportunity for the community.',
          tests: [
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Between 20 and 45 words', words: [20, 45] },
            { name: 'Gives the date: Saturday, February 7', uses: 'saturday,? february 7', flags: 'i' },
            { name: 'Gives the place: Alder Lane', uses: 'alder lane', flags: 'i' },
            { name: 'Says beginners are welcome', uses: 'beginners', flags: 'i' },
            { name: 'Avoids "excited", "thrilled" and "proud"', lacks: 'excited|thrilled|proud', flags: 'i' },
          ],
          hints: [
            'Start with the garden’s name and what it is doing: opening plot sign-ups.',
            'Put the weekday, the date, the hours and Alder Lane in the same sentence, then add that beginners are welcome and five plots are left.',
          ],
          solution: 'Eastside Community Garden opens plot sign-ups Saturday, February 7, from 10 AM to 1 PM at the garden on Alder Lane. Beginners are welcome, and five plots are left.',
          review: 'Does the lead give who, what, when and where in the first sentence, name the weekday and date, say beginners are welcome, and avoid empty words such as excited or thrilled?',
          after: 'A reporter could stop reading there and still have the story.',
        },
      },
      { say: 'Notice what the new lead leaves out: the garden’s history and any praise of itself. If a reporter wants history, it goes lower, in the About section.' },
      { say: 'The quotes pass is simple. A real quote comes from a real person, who has seen it and agreed. Never write one and put someone’s name on it unasked.' },
      { say: 'The style pass comes last: short sentences, plain words, no jargon an outsider would not know, and the outlet’s style for dates if you know it.' },
      {
        say: 'Now the pitch. You send it once, and then you may follow up once. Most pitches are not answered the first time, so a polite second note is normal.',
        board: {
          title: 'Following up on a pitch',
          lines: [
            'Wait two or three working days',
            'Reply on the same thread, so the story is below',
            'One new reason to care (a date, a person, a photo)',
            'Two lines. No guilt, no "just checking in again."',
            'If the answer is no, say thank you',
          ],
        },
      },
      {
        check: {
          ask: 'Three days after your pitch, there is no reply. Which follow-up is best?',
          replies: [
            'Hi Dana, sign-ups are this Saturday. A first-year gardener can talk with you. Interested?',
            'Did you get my email? Why have you not answered?',
            'Calling every reporter at the paper until one picks up',
            'A second copy of the whole release, in capital letters',
          ],
          right: 0,
          why: 'It is short and polite, adds one new reason, and makes the story easy to do. The others nag, or spread the message so wide that it looks like spam.',
        },
      },
      {
        note: {
          prompt: 'Write your own fact-check list for a release: five things you would check every time before sending.',
          example: 'Weekday matches the date, names spelled right, numbers from a source, phone number works, quote approved.',
        },
      },
      { pause: PAUSE },
      { say: 'Remember the order: lead, facts, quotes, style. And never send a release that you have not had someone else read.' },
    ],
    recap: [
      'Edit in passes: the lead first, then facts, then quotes, then style. Reading for everything at once catches little.',
      'Put the weekday and date, not "next Saturday." Check every name, number and title against the source.',
      'A quote must be real, approved and specific. An empty quote like "we are thrilled" gives a reporter nothing.',
      'Follow up on a pitch once, after two or three working days, with one new reason and a thank you.',
    ],
    words: [
      { term: 'lead', means: 'the first sentence or two of a release, with the main facts' },
      { term: 'fact-check', means: 'to compare every claim against its source before publishing' },
      { term: 'follow-up', means: 'one short, polite second message after a pitch gets no answer' },
      { term: 'stale date', means: 'a relative date like next Saturday that will be wrong once it is read later' },
    ],
    homework: {
      deed: 'Edit a real release or announcement you wrote, in four passes',
      how: '1. Take a real announcement you wrote or that your club sent (or write a 100-word one for a real event). 2. Pass 1: rewrite the lead so it has who, what, when and where in the first sentence. 3. Pass 2: check every date, name and number against a source. 4. Pass 3: replace any empty quote with a real one, or take it out. 5. Ask one other person to read it cold and tell you what the news is. Keep the before and after.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'comm302-7',
    title: 'Posts, calendars and voice in practice',
    minutes: 13,
    goals: [
      'Plan a month of posts with a balance of giving and asking',
      'Write a post in a set voice, with alt text',
      'Compare two posts by engagement rate',
    ],
    steps: [
      {
        say: 'Voice is easy to describe and hard to keep up. This lesson is practice: you plan a month, write in a voice, and compare what you posted.',
        board: {
          title: 'COMM 302 · Lesson 7: Posts, calendars, voice',
          lines: [
            'A month at a glance',
            'Writing in the voice sheet',
            'Alt text and hashtags',
            'Comparing two posts fairly',
          ],
        },
      },
      { say: 'Our case is the Brightwater Library Friends. Their voice sheet says: warm, plain, a little playful, never silly. The sale is October 18.' },
      { say: 'Start with a calendar: a plain table of what goes out, where and when. A spreadsheet is enough. The point is to stop improvising.' },
      {
        say: 'A rule of thumb that works: give three times for every time you ask. People follow a group that is useful, and tolerate a request when it is rare.',
        board: {
          title: 'One month, 12 posts (the sale is on day 28)',
          lines: [
            'Week 1: a story about the story hour; a book tip; a thank-you',
            'Week 2: a volunteer spotlight; sale preview; ask for books',
            'Week 3: what the sale pays for; a photo; the schedule',
            'Week 4: a reminder; a "see you Saturday"; a thank-you after',
          ],
        },
      },
      {
        check: {
          ask: 'A month plan has 12 posts, and 7 of them ask people to give or come. What is the problem?',
          replies: [
            'There are too few hashtags',
            'It asks far more than it gives, so people may tune out',
            'The posts are too short',
            'Nothing is wrong, since asking works best',
          ],
          right: 1,
          why: 'About 3 of 12 asking is a healthier balance. If most posts ask, followers feel used. Give them stories, tips and thanks between the requests.',
        },
      },
      {
        say: 'Now write in voice. Warm means you say "we" and "you." Plain means short words. A little playful means one light touch, not a joke in every line.',
        board: {
          title: 'Voice sheet: the library',
          lines: [
            'Warm, but not gushing',
            'Plain, but not dull',
            'A little playful, but never silly',
            'Says "we" and "you"; avoids jargon',
          ],
        },
      },
      { say: 'A voice sheet works because it says what to avoid. "Never silly" is what stops a light touch from turning into a joke in every line.' },
      {
        say: 'Two habits make a post usable by more people. Describe the picture in alt text, and capitalize each word in a hashtag so screen readers can say it.',
        board: {
          title: 'Access in two habits',
          lines: [
            'Alt text: one sentence saying what the photo shows',
            'Not "image of," not a list of keywords',
            '#BookSale reads clearly; #booksale does not',
            'Two or three hashtags is plenty',
          ],
        },
      },
      {
        code: {
          title: 'Write a post in the voice, with alt text',
          kind: 'write',
          prompt: 'Write a post for the October 18 book sale in the library’s voice: warm, plain, a little playful, never silly. Then add a line that starts "Alt text:" describing a photo of a table of paperbacks with a handwritten sign.',
          starter: 'BIG SALE!!! Don’t miss it!!! #books #sale #library #deals #fun',
          tests: [
            { name: 'Between 35 and 90 words', words: [35, 90] },
            { name: 'Gives the date (October 18 or Saturday)', uses: 'october 18|saturday', flags: 'i' },
            { name: 'Mentions the sale', uses: '\\bsale\\b', flags: 'i' },
            { name: 'Has an Alt text line', uses: 'alt text\\s*:', flags: 'i' },
            { name: 'No more than three hashtags', count: '#\\w+', max: 3 },
            { name: 'No stacked exclamation marks', lacks: '!!', flags: 'i' },
            { name: 'Speaks to the reader with "you" or "your"', uses: '\\byou(r)?\\b', flags: 'i' },
          ],
          hints: [
            'Say what is happening and when in your first line, then why it matters: the sale pays for the children’s story hour.',
            'End the post with one ask or invitation, add up to three hashtags with capital letters, then start a new line with "Alt text:" and describe the photo.',
          ],
          solution: 'Hello, book lovers. Our annual sale is Saturday, October 18, 9 to 3 at the library. Every paperback you take home helps pay for children’s story hour, so you get a good read and the kids get a good morning. Bring a bag and a friend. #BookSale #BrightwaterLibrary\nAlt text: A table of paperback books with a handwritten sign that reads "Fill a bag for $5."',
          review: 'Does the post sound warm, plain and lightly playful, give the date and the reason, make one gentle ask, use few hashtags and include a useful alt text?',
          after: 'It sounds like a person who likes books. That is the voice sheet doing its work.',
        },
      },
      { say: 'Timing matters too. Post when your audience is awake and free, often evenings and weekends for a community group, and then check your own numbers.' },
      { say: 'Reread each draft as a stranger. If a line only makes sense to people already in your group, rewrite it so that anyone could follow.' },
      { say: 'Now compare two posts. Raw counts mislead, since a post seen by more people gets more likes. Use the rate, so both are on one scale.' },
      {
        solve: {
          title: 'Which post did better?',
          prompt: 'Post A reached 1,800 people and got 72 engagements. Post B reached 600 people and got 42 engagements. What is Post B’s engagement rate, in percent?',
          answer: 7,
          tolerance: 0.05,
          unit: 'percent',
          hints: [
            'Engagement rate is engagements divided by reach, times 100.',
            '42 divided by 600 is 0.07.',
          ],
          solution: 'Post B: 42 ÷ 600 × 100 = 7 percent. Post A: 72 ÷ 1,800 × 100 = 4 percent. Post B had fewer engagements but reached a smaller crowd and held it better.',
          after: 'Post B did better per viewer. Ask why: topic, picture, time of day?',
        },
      },
      {
        solve: {
          title: 'The gap to a goal',
          prompt: 'Post A reached 1,800 people and got 72 engagements, a 4 percent rate. How many engagements would it have needed at the same reach to hit a 5 percent rate?',
          answer: 90,
          hints: [
            'Find 5 percent of 1,800.',
            '1,800 × 0.05 = 90. You start with 72.',
          ],
          solution: '5 percent of 1,800 is 90 engagements. The post got 72, so it needed 90 − 72 = 18 more to reach the target, and 90 is the total needed.',
          after: 'Read the question twice: the total needed is 90, and the gap is 18 more.',
        },
      },
      {
        check: {
          ask: 'Post B did better per viewer, but it was one post. What is the sensible next step?',
          replies: [
            'Copy it exactly forever',
            'Delete Post A',
            'Look for what was different, try a similar post, and see whether the rate holds',
            'Decide that Post B’s topic is all that matters',
          ],
          right: 2,
          why: 'One result is a clue, not proof. Change one thing, post again, and compare. That is how you learn what your own audience likes.',
        },
      },
      { say: 'Two cautions. Pause scheduled posts when sad news breaks, and never post a child’s photo or name without a parent’s permission.' },
      {
        note: {
          prompt: 'Make a mini calendar for one week for a group you know: three posts, their days, and which one is the ask.',
          example: 'Mon: a story. Wed: a tip. Fri: ask people to bring one item to Saturday’s sale.',
        },
      },
      { pause: PAUSE },
      { say: 'Plan the month, write in the voice, make it usable, and compare posts by rate. Then do it again next month and look at what changed.' },
    ],
    recap: [
      'A content calendar is a simple table of what, where and when. Give about three times for every ask.',
      'Write in the voice sheet: short words, "you" and "we," and one light touch rather than a joke in every line.',
      'Write alt text that says what the picture shows, capitalize each word of a hashtag and use only two or three.',
      'Compare posts by engagement rate, not raw counts, and treat one result as a clue to test.',
    ],
    words: [
      { term: 'content calendar', means: 'a plan listing what will be posted, on which platform, on which day' },
      { term: 'alt text', means: 'a short written description of an image for people who cannot see it' },
      { term: 'engagement rate', means: 'engagements divided by reach, times 100' },
      { term: 'ask post', means: 'a post that requests an action, such as coming or donating' },
    ],
    homework: {
      deed: 'Plan one week of posts for a real group and write them',
      how: '1. Choose a real group, club or cause you belong to (you do not need to post anything yet). 2. Write three voice traits for it, each with a "but not." 3. In a spreadsheet or on paper, plan one week of 3 posts, with only one of them an ask. 4. Write all three in the voice, with alt text for any picture. 5. Read them to a friend and ask if they sound like the same group. Keep the page.',
      link: 'https://webaim.org/techniques/alttext/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'comm302-8',
    title: 'Measuring with real numbers',
    minutes: 14,
    goals: [
      'Tell a change in percentage points from a percent change',
      'Compute cost per result across channels',
      'Write an honest one-line result that does not claim too much',
    ],
    steps: [
      {
        say: 'Last time you compared posts. Today you measure a whole campaign, with the arithmetic and judgment of a fair report.',
        board: {
          title: 'COMM 302 · Lesson 8: Measuring with real numbers',
          lines: [
            'Points versus percent change',
            'Cost per result, by channel',
            'What the numbers cannot prove',
            'One honest line',
          ],
        },
      },
      { say: 'Back to the Eastside Community Garden. The goal: 5 empty plots rented by March 1. The campaign ran four weeks, with flyers, email and posts.' },
      { say: 'Before: 20 of 80 neighbors knew beginners could rent a plot, which is 25 percent. After four weeks, a new group of 80 was asked. 36 knew.' },
      {
        say: 'Watch the words. 25 percent became 45 percent. That is a rise of 20 percentage points, and also an 80 percent increase. They are not the same.',
        board: {
          title: 'Points and percent change',
          lines: [
            '25% → 45% = +20 percentage points',
            'Percent change = (new − old) ÷ old × 100',
            '(45 − 25) ÷ 25 × 100 = 80% increase',
            'Say which one you mean, every time',
          ],
        },
      },
      { say: 'Round honestly. $4.29 is fine and $4.2857 looks fussy. Say "about" when you round, and keep the exact figures in your sheet.' },
      {
        check: {
          ask: 'A rate goes from 10% to 15%. Which statement is correct?',
          replies: [
            'It rose 15 percentage points',
            'It rose 5 percentage points, a 50 percent increase',
            'It rose 5 percent, and 5 percentage points is the same',
            'It rose 150 percent',
          ],
          right: 1,
          why: 'The gap is 5 points. Relative to the old 10, that is a 50 percent increase. Writing "rose 50%" alone would make it sound far bigger than 5 points.',
        },
      },
      {
        solve: {
          title: 'Percentage points',
          prompt: 'Before the campaign 25% of surveyed neighbors knew beginners could rent a plot. After, 36 of 80 knew. By how many percentage points did the share rise?',
          answer: 20,
          unit: 'points',
          hints: [
            'Turn 36 of 80 into a percent first: 36 ÷ 80.',
            '36 ÷ 80 = 0.45, or 45%. Then subtract 25.',
          ],
          solution: '36 ÷ 80 = 0.45, so 45%. 45 − 25 = 20 percentage points. As a percent change, that is 20 ÷ 25 = 80 percent, but the plain way to say it is "up 20 points."',
          after: 'Use points for a plain report. Reserve percent change for when it helps.',
        },
      },
      {
        lab: {
          title: 'Read the garden’s results',
          at: 2,
          intro: 'Come to the data wall. Elise has the garden’s sheet: three channels, five empty plots, and a goal of all five rented by March 1.',
          steps: [
            {
              do: 'Read the sheet',
              see: 'Flyers: cost $40, 3 plots rented. Email to 300 neighbors: cost $0, 24 clicks, 2 rentals. Social posts: cost $0, 40 clicks, 0 rentals. Five plots rented in all by March 1.',
            },
            {
              do: 'Find the cost per rental',
              ask: 'The only spending was $40 on flyers. What was the cost per plot rented, overall?',
              replies: ['$13.33', '$8', '$40'],
              right: 1,
              why: 'Total cost $40 ÷ 5 plots rented = $8 each. Dividing by only the 3 flyer rentals would give $13.33, but the money bought the flyers, and the email and posts were free.',
            },
            {
              do: 'Compare the conversion',
              ask: 'Email brought 24 clicks and 2 rentals. What share of clickers rented?',
              replies: ['8.3%', '12%', '2%'],
              right: 0,
              why: '2 ÷ 24 = 0.0833, or 8.3%. The social posts had 40 clicks and no rentals: clicks alone did not make rentals.',
            },
            {
              do: 'Judge the claim',
              ask: 'The manager wants to say "the flyers rented all five plots." What is the honest wording?',
              replies: [
                'All five plots were rented, three of them through flyers and two through email',
                'The flyers worked and the rest did not',
                'Social media is a waste',
              ],
              right: 0,
              why: 'The sheet supports that and nothing more. Naming how each channel did is accurate. Saying the other channels failed claims more than five plots can prove.',
            },
          ],
          record: 'In your own words: what could have helped rent the plots besides your campaign?',
          after: 'A report that names its limits is easy to trust.',
        },
      },
      { say: 'Notice the order on Elise’s sheet: the goal, then the result, then the money. Report in that same order.' },
      { say: 'Keep your raw numbers in a sheet with dates. In six months nobody, including you, will remember where a figure came from.' },
      { say: 'Be careful about cause. Five plots were rented during your campaign. Was it the campaign? A warm week or a friend’s word of mouth may have helped.' },
      { say: 'A small campaign cannot prove cause, but you can strengthen your claim. Ask each new renter how they heard about the garden. It costs nothing.' },
      {
        say: 'Keep the comparison fair. The garden asked two different groups of 80. That is acceptable, but say so, and know the sample was small.',
        board: {
          title: 'Fair-report habits',
          lines: [
            'Say what you measured and how many people',
            'Say before and after were different groups, if so',
            'Show the number you aimed for',
            'Name other things that may have helped',
          ],
        },
      },
      {
        solve: {
          title: 'Cost per result',
          prompt: 'A drive spent $90 on printing flyers and $60 on a boosted post, and brought 30 sign-ups. What was the cost per sign-up, in dollars?',
          answer: 5,
          unit: 'dollars',
          hints: [
            'Add the two costs for the total.',
            'The total is $150. Divide by 30.',
          ],
          solution: 'Total cost = $90 + $60 = $150. $150 ÷ 30 sign-ups = $5 each. To compare channels, divide each channel’s own cost by its own results.',
          after: 'Cost per result lets you compare this drive with the next, even if it is a different size.',
        },
      },
      {
        check: {
          ask: 'A flyer drive and a rise in sign-ups happened in the same month. Which claim is fair?',
          replies: [
            'The flyers caused the whole rise',
            'Sign-ups rose during the drive, and 3 of 5 new renters said they saw a flyer',
            'Flyers always work',
            'Sign-ups would have risen anyway, so the drive was useless',
          ],
          right: 1,
          why: 'It reports what you saw and what people told you, and claims nothing more. Cause is hard to prove; the others claim too much in one direction or the other.',
        },
      },
      {
        say: 'Before you claim a result in public, run it through a short test. If it fails any line, soften the claim.',
        board: {
          title: 'Before you claim a result',
          lines: [
            'Is the number the same measure as the goal?',
            'Do I say how many people it comes from?',
            'Is a plainer reading just as true?',
            'Would I say it to the person who gave the money?',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: why is "up 20 percentage points" clearer than "up 80 percent" for the garden’s survey?',
          look: ['points', 'percent', 'starting', 'sound', 'bigger'],
          model: 'The share rose from 25% to 45%, which is 20 points. Saying "up 80 percent" is true but sounds far bigger and hides the starting size. Points show the real distance between the two numbers, so the reader is not misled.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: use points, divide each channel’s cost by its own results, and claim only what the numbers support.' },
    ],
    recap: [
      'A rise from 25% to 45% is 20 percentage points, and an 80 percent increase. Say which you mean.',
      'Cost per result is cost divided by results. Compare channels by their own cost and their own results.',
      'A small campaign cannot prove cause. Name the other things that may have helped and ask people how they heard.',
      'An honest line states the goal, the result in the same measure, what drove it and what you cannot prove.',
    ],
    words: [
      { term: 'percentage points', means: 'the plain difference between two percentages, such as 45% minus 25%' },
      { term: 'percent change', means: 'the change divided by the starting number, times 100' },
      { term: 'conversion rate', means: 'the share of people who took the next step, such as rentals divided by clicks' },
      { term: 'sample', means: 'the small group of people asked, standing in for everyone' },
    ],
    homework: {
      deed: 'Measure a real message with before and after numbers',
      how: '1. Choose one real thing you shared recently with a purpose, such as a flyer, a post or a message to a club. 2. Write its goal in one sentence with a number. 3. Count what you can: people reached, clicks, replies, sign-ups or visits. 4. Compute one rate and, if there was any cost, one cost per result. 5. Write three sentences: the goal and the result, what drove it, and one thing you cannot prove. Keep the page.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'comm302-9',
    title: 'The brief, the plan and the approvals',
    minutes: 14,
    goals: [
      'Run a kickoff conversation and get the facts a plan needs',
      'Lay out a one-page plan, a calendar and an approvals path',
      'Write a recap email that protects everyone',
    ],
    steps: [
      {
        say: 'This is the on-the-job unit: how people who are paid to do this work actually do it. Today is the very first step, before anything is written.',
        board: {
          title: 'COMM 302 · Lesson 9: The brief and the plan',
          lines: [
            'A request arrives',
            'The kickoff conversation',
            'The one-page plan and the calendar',
            'Approvals, scope and the recap email',
          ],
        },
      },
      { say: 'Maria Lopez directs the Brightwater Library Friends. On Monday she emails: "Can you handle publicity for the October 18 book sale? We have $400."' },
      { say: 'Your first job is not to write. It is to agree. Most trouble at work comes from two people leaving a meeting with different pictures.' },
      {
        say: 'So you ask for thirty minutes. Come with questions, written down, and write the answers down as she gives them.',
        board: {
          title: 'The kickoff questions',
          lines: [
            'Goal: what number would make this a success?',
            'Audience: who should come, and who comes now?',
            'Budget: how much, and who holds it?',
            'Approvals: who must say yes, and how fast?',
            'Limits: what is off the table?',
          ],
        },
      },
      { say: 'She says: goal 300 visitors, up from 220, counted at the door. She holds the $400, approves everything, and allows no child photos without consent.' },
      {
        check: {
          ask: 'Maria says, "I will look at the draft when I get to it." What is the best reply?',
          replies: [
            'Great, I will wait to hear from you',
            'Could you get me your answer by September 30? The release has to go out October 1.',
            'I will just send it out if I do not hear back',
            'Please approve everything right now',
          ],
          right: 1,
          why: 'A request with a date and a reason gets answered. Waiting open-ended stalls the plan, and sending without approval breaks trust.',
        },
      },
      {
        say: 'Then you write the plan. In most jobs it is one page, in a shared document such as Google Docs or Word, so that anyone can read it in two minutes.',
        board: {
          title: 'The one-page plan',
          lines: [
            'Goal and objective (300 visitors by count, October 18)',
            'Audience and key message, and the single ask',
            'Tactics with dates and a name on each',
            'Budget, and how results will be measured',
            'Who approves what',
          ],
        },
      },
      {
        say: 'A calendar goes beside it, usually in a spreadsheet such as Google Sheets or Excel. Everyone can see what is late, without a meeting.',
        board: {
          title: 'A working calendar (one row a task)',
          lines: [
            'Date due · Channel · Piece',
            'Owner · Status (draft, approved, sent)',
            'Approved by, and when',
            'Cost, and a link to the file',
          ],
        },
      },
      {
        solve: {
          title: 'What is left in the budget?',
          prompt: 'The budget is $400. You plan 150 flyers at $0.18 each, one boosted post at $60, and a street banner at $95. How many dollars are left?',
          answer: 218,
          unit: 'dollars',
          hints: [
            'Find the flyers’ cost: 150 times $0.18.',
            'Flyers cost $27. Then subtract $27, $60 and $95 from $400.',
          ],
          solution: 'Flyers: 150 × $0.18 = $27. Spending: $27 + $60 + $95 = $182. Left: $400 − $182 = $218. Keep a little back for surprises, and write every cost in the calendar.',
          after: 'Keep a small reserve. A reprint or a late fee is always more than you think.',
        },
      },
      { say: 'Share the calendar with everyone who has a task. A deadline only the planner can see is a deadline people miss.' },
      { say: 'Approvals are where schedules slip. Decide up front who must see each piece, and add their review days to your own schedule.' },
      {
        check: {
          ask: 'A board member wants to see the release before it goes out, and she reviews in three days. When do you send her the draft?',
          replies: [
            'The day it is due to go out',
            'At least three working days before, with a clear deadline for her reply',
            'After it has been sent to the paper',
            'Never, because too many people slows things down',
          ],
          right: 1,
          why: 'Her review time is part of the schedule, so you build it in and say when you need her answer. Sending late rushes her, and skipping her breaks the agreement.',
        },
      },
      {
        say: 'Then comes scope. Two weeks in, Maria asks, "Could you also make a video?" Do not say flat yes or no. Say yes, and here is what it costs.',
        board: {
          title: 'Scope: say yes with a trade',
          lines: [
            'Name what it will take: hours, money, days',
            'Say what it would replace',
            'Let the person choose',
            'Write the change in the plan',
          ],
        },
      },
      {
        code: {
          title: 'Write the recap email',
          kind: 'write',
          prompt: 'Write the recap email to Maria after the kickoff. Include a subject line, the goal (300 visitors, up from 220), the $400 budget, the October 18 sale date, your draft release due September 26 and her approval due September 30, and ask her to confirm or correct.',
          starter: 'Hi Maria, thanks for the chat. Let me know if you have any thoughts.',
          tests: [
            { name: 'Between 60 and 140 words', words: [60, 140] },
            { name: 'Has a subject line', uses: 'subject\\s*:', flags: 'i' },
            { name: 'States the goal of 300 visitors', uses: '\\b300\\b', flags: 'i' },
            { name: 'States the $400 budget', uses: '\\$\\s?400', flags: 'i' },
            { name: 'Gives the draft date, September 26', uses: 'september 26', flags: 'i' },
            { name: 'Gives her approval date, September 30', uses: 'september 30', flags: 'i' },
            { name: 'Asks her to confirm or correct', uses: 'confirm|correct', flags: 'i' },
          ],
          hints: [
            'Start with a subject line, then one sentence thanking her and one saying "here is what I heard."',
            'List the goal, budget, the sale date and the two deadlines in plain sentences. End by asking her to confirm or correct anything.',
          ],
          solution: 'Subject: Fall sale publicity: what we agreed on Monday\n\nHi Maria, thank you for talking today. Here is what I heard. The goal is 300 visitors at the October 18 sale, up from 220 last year, counted at the door. The budget is $400, and you hold it. I will send you the draft release by September 26, and I need your approval by September 30. No photos of children without a parent’s permission. Please confirm or correct anything above. Thank you, Sam',
          review: 'Does the email have a subject, restate the goal, budget, sale date and both deadlines accurately, and invite her to confirm or correct?',
          after: 'If she did not correct it, you now have a shared record. If she did, you caught a problem on day one.',
        },
      },
      { say: 'Keep the plan where everyone can find it, and update it when something changes. A plan nobody can find is not a plan.' },
      { say: 'Send it the same day. It is not paperwork. It is how you and the client remember the same meeting, and it is polite.' },
      {
        explain: {
          ask: 'In your own words: why send a recap email after a kickoff meeting, even when everything seemed clear?',
          look: ['remember', 'agree', 'record', 'correct'],
          model: 'People remember meetings differently. A recap puts the goal, the money and the dates in writing, so the client can correct a mistake early, and later nobody argues about what was agreed.',
        },
      },
      { pause: PAUSE },
      { say: 'In short: ask the kickoff questions, write a one-page plan and a calendar, build in approvals, trade for new work, and send the recap.' },
    ],
    recap: [
      'Before writing anything, hold a kickoff and get the goal, audience, budget, approvals and limits, in numbers and dates.',
      'A one-page plan and a shared calendar let everyone see who owes what and what is late.',
      'Build the approvers’ review time into the schedule, and answer new requests with "yes, and here is the trade."',
      'Send a recap email the same day so the client can confirm or correct what you both heard.',
    ],
    words: [
      { term: 'kickoff', means: 'the first meeting about a project, where the goal, budget and dates are agreed' },
      { term: 'one-page plan', means: 'a short shared document with goal, audience, message, tasks, budget and measures' },
      { term: 'approval path', means: 'the list of people who must say yes to a piece before it goes out' },
      { term: 'scope', means: 'everything a project is agreed to include' },
      { term: 'recap email', means: 'a short email after a meeting stating what was agreed' },
    ],
    homework: {
      deed: 'Run a real kickoff and send the recap email',
      how: '1. Find a real small task for someone, such as a club officer who needs an event announced or a family member’s small business that wants a flyer. 2. Ask for 20 minutes and use the five kickoff questions (goal, audience, budget, approvals, limits). Write down the answers. 3. Write a one-page plan with an objective, a message and three dated tasks. 4. Send a recap email with a subject line and ask them to confirm or correct it. Keep the plan and the email.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'comm302-10',
    title: 'Working with reporters on the job',
    minutes: 14,
    goals: [
      'Keep a media list and a press kit and know when a reporter’s deadline is',
      'Handle a reporter’s call: answer, promise, follow up and decline',
      'Ask for a correction politely when a story has a real error',
    ],
    steps: [
      {
        say: 'Today the phone rings, or an email arrives, and a reporter wants something by four o’clock. How you handle that call decides whether they call again.',
        board: {
          title: 'COMM 302 · Lesson 10: Working with reporters',
          lines: [
            'The media list and the press kit',
            'The reporter’s deadline',
            'The call: answer, promise, decline',
            'Corrections and the code of ethics',
          ],
        },
      },
      { say: 'A reporter is neither your enemy nor your friend. They have a job: an accurate story by a deadline. Yours is to be useful and truthful.' },
      {
        say: 'Two tools keep you ready. A media list is a sheet of reporters who cover your kind of story. A press kit is what you send when they say yes.',
        board: {
          title: 'The media list and the press kit',
          lines: [
            'List: outlet · reporter · beat · email · last contact',
            'Add a note on what they covered and what they liked',
            'Kit: release · fact sheet · a quote · photos',
            'And a name and phone for a person who will answer',
          ],
        },
      },
      { say: 'Update the list after every contact: what they covered, what they liked, whether they replied. In a year it is your most valuable file.' },
      { say: 'Always ask a reporter for their deadline. A daily paper may need an answer in hours; a magazine may give weeks. It sets how fast you move.' },
      {
        check: {
          ask: 'A reporter calls at 2 PM, deadline 5 PM, and asks for last year’s sale total. You do not have it handy. What do you say?',
          replies: [
            'About $4,000, I think',
            'I do not have the exact figure in front of me. I will email it by 3:30.',
            'No comment',
            'Call back next week',
          ],
          right: 1,
          why: 'Never guess a number that will be printed. Promise a time you can keep and keep it. A wrong figure is hard to take back; a fast, exact answer builds trust.',
        },
      },
      { say: 'Know your one main message and one fact before you speak. Use short, whole sentences. Reporters record, and a clean sentence is quoted right.' },
      {
        say: 'Next, terms. With no agreement, assume anything you say may be printed with your name. "Off the record" means different things to different people.',
        board: {
          title: 'On the record, and the rest',
          lines: [
            'On the record: may be printed with your name',
            'Other terms vary, so agree them BEFORE you speak',
            'The reporter must say yes to the terms',
            'Safest rule: do not say what you would not want printed',
          ],
        },
      },
      {
        check: {
          ask: 'Mid-chat, your director says, "Off the record, we nearly cancelled the sale." What is wise?',
          replies: [
            'Nothing, because "off the record" always protects it',
            'Agree the terms before saying anything, or leave it out',
            'Say it quickly, then say it again later',
            'Ask the reporter to delete her notes',
          ],
          right: 1,
          why: 'Terms must be agreed before the information is said, and they differ by person. The safest step is not to say it unless you would be fine seeing it printed.',
        },
      },
      {
        lab: {
          title: 'The reporter’s call, in the booth',
          at: 1,
          intro: 'Step into the microphone booth. Kofi will play Dana Ortiz of the Ledger, calling on a four o’clock deadline. Answer the way you would at work.',
          steps: [
            {
              do: 'Hear her first question',
              see: 'Dana says: "Hi, I am on deadline for tomorrow’s paper. In a sentence or two, what does the book sale pay for?"',
            },
            {
              do: 'Choose your answer',
              ask: 'Which answer works best?',
              replies: [
                'It supports many wonderful community programs',
                'It pays for the children’s story hour, about 40 sessions a year',
                'Let me get back to you after a meeting next week',
              ],
              right: 1,
              why: 'It is specific, short and quotable, with a real number. The first says nothing and the third misses her deadline.',
            },
            {
              do: 'Meet a hard question',
              ask: 'Dana asks about a rumor of a board dispute. What do you say?',
              replies: [
                'There is no dispute, I promise',
                'I cannot speak to board matters; the chair can. About the sale, I can say…',
                'Nobody said that, and I would be careful',
              ],
              right: 1,
              why: 'You do not know all the facts, so you do not deny or confirm. You point to the right person and steer back to what you can say.',
            },
            {
              do: 'Hear Kofi’s note',
              see: 'Kofi says: "Speak in whole sentences. A clip that stands on its own gets used the way you meant it. A sentence that needs the one before it gets cut."',
            },
            {
              do: 'Plan the next hour',
              ask: 'The call is over. What do you do within the hour?',
              replies: [
                'Wait for the story to appear',
                'Email the figures you promised, with a contact, and say thank you',
                'Ask her to send you the story first',
              ],
              right: 1,
              why: 'Doing what you promised, quickly, is how reporters learn they can rely on you. A thank-you takes ten seconds.',
            },
          ],
          record: 'In your own words: what is your one main message for a group you know, in a sentence a reporter could quote?',
          after: 'Short, honest and on time. That is most of media relations.',
        },
      },
      { say: 'Notice that no good answer in the booth was clever. Each was short, true and on time. Cleverness gets you quoted for the wrong reasons.' },
      { say: 'Do not ask to read a story before it runs. Most reporters say no, and asking can sour things. You may offer to check names and numbers.' },
      {
        say: 'Mistakes happen. If a story has a real factual error, such as a wrong date, ask for a correction, politely, with proof and without insults.',
        board: {
          title: 'Asking for a correction',
          lines: [
            'Only for errors of fact: a date, a name, a number',
            'Never for tone or for something you dislike',
            'Say what was printed, what is right, and how you know',
            'Be polite, and thank them for their time',
          ],
        },
      },
      {
        code: {
          title: 'Ask for a correction',
          kind: 'write',
          prompt: 'The Ledger printed the sale as Saturday, October 11. It is Saturday, October 18. Write a polite email to Dana asking for a correction. Name both dates, say how she can check, and thank her.',
          starter: 'Your article got our date wrong and you owe us a retraction. This is unacceptable.',
          tests: [
            { name: 'Between 40 and 100 words', words: [40, 100] },
            { name: 'Asks for a correction', uses: 'correct', flags: 'i' },
            { name: 'Names the wrong date, October 11', uses: 'october 11', flags: 'i' },
            { name: 'Gives the right date, October 18', uses: 'october 18', flags: 'i' },
            { name: 'Says how she can check (flyer, website, release)', uses: 'flyer|website|release|page|attached|link', flags: 'i' },
            { name: 'Thanks her', uses: 'thank', flags: 'i' },
            { name: 'No insults or demands', lacks: 'idiot|incompetent|sloppy|lazy|outrag|demand|unacceptable|\\bowe\\b', flags: 'i' },
          ],
          hints: [
            'Say what was printed and what is right, in one calm sentence.',
            'Add where she can confirm it, such as the flyer or the library’s website, then ask whether the online story can be corrected and thank her.',
          ],
          solution: 'Subject: Correction request: book sale date\n\nHi Dana, thank you for covering the Library Friends sale. One correction: the story gives the date as Saturday, October 11, but the sale is Saturday, October 18, from 9 AM to 3 PM. The date is on the flyer I have attached and on the library’s website. Could the online story be corrected, and a note run in print? I know deadlines are tight, and I appreciate your help. Maria Lopez, 555-0142',
          review: 'Is the tone calm and polite, does it say what was printed and what is right, give a way to check, and thank the reporter without insults or demands?',
          after: 'That email gets read and acted on. An angry one gets forwarded around the office.',
        },
      },
      { say: 'Last, ethics. The PR profession’s code, from PRSA, stresses honesty, independence and fairness. You work for your client, but you never lie for them.' },
      {
        check: {
          ask: 'A story about the sale is accurate but, in your view, a little dull. Which step is right?',
          replies: [
            'Ask for a correction, since the tone is wrong',
            'Say nothing, but thank the reporter and share the story with your followers',
            'Ask the editor to reprint it with a better opening',
            'Tell the reporter she should have done better',
          ],
          right: 1,
          why: 'A correction is for errors of fact, not taste. Thanking the reporter and sharing the story keeps the relationship good for the next time you call.',
        },
      },
      {
        note: {
          prompt: 'Write the first four columns of your own media list and one real outlet that would cover something in your life, with the reporter or editor’s role.',
          example: 'Outlet: campus paper. Reporter: community editor. Beat: student events. Email: on the paper’s website.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: keep a list and a kit, ask for the deadline, be quotable, never guess, keep your promises, and correct only what is wrong.' },
    ],
    recap: [
      'Keep a media list of reporters and what they cover, and a press kit ready: release, fact sheet, quote, photos and a contact.',
      'Ask for the deadline, answer briefly with real numbers, never guess, and send what you promised on time.',
      'Agree the terms before you speak, and assume anything you say may be printed with your name.',
      'Ask for a correction only for a factual error, politely, with proof, and thank the reporter.',
    ],
    words: [
      { term: 'media list', means: 'a spreadsheet of reporters and outlets that cover your kind of story' },
      { term: 'press kit', means: 'a package with a release, facts, a quote, photos and a contact for a reporter' },
      { term: 'deadline', means: 'the time by which a reporter needs your answer to meet their story’s schedule' },
      { term: 'on the record', means: 'said so that it may be printed with your name' },
      { term: 'correction', means: 'a published fix for an error of fact in a story' },
    ],
    homework: {
      deed: 'Build a small media list and rehearse one reporter call',
      how: '1. Pick a real event or group in your life. 2. Make a spreadsheet with columns for outlet, reporter or editor, beat, email and notes, and add three real outlets from their websites (campus paper, local news site, radio). 3. Write your one main message and one fact with a number. 4. Ask a friend to play a reporter and ask you three questions by phone while you record yourself. 5. Listen back, and note one sentence that stands on its own. Keep the sheet and the recording.',
      link: 'https://www.prsa.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'comm302-11',
    title: 'Running social media for an organization',
    minutes: 13,
    goals: [
      'Set up roles, a moderation policy and a response routine',
      'Answer a public criticism in a calm, useful reply',
      'Follow the rules on disclosure and on photos of people',
    ],
    steps: [
      {
        say: 'Posting is the easy part. The harder part is everything around it: who has the password, what you allow and what you say when someone is angry.',
        board: {
          title: 'COMM 302 · Lesson 11: Social media on the job',
          lines: [
            'Access, roles and security',
            'A moderation policy',
            'Answering criticism',
            'Disclosure and photos of people',
          ],
        },
      },
      { say: 'Start with access. The account should belong to the organization, not one volunteer’s login. People move on, and accounts get stuck.' },
      {
        say: 'Give each person a role with only the access they need, turn on two-step sign-in, and never text a shared password. A hijacked account is a crisis.',
        board: {
          title: 'Keeping the account safe',
          lines: [
            'Owned by the organization, with two admins',
            'Each person has their own login and a role',
            'Two-step sign-in on every account',
            'Remove access the day someone leaves',
          ],
        },
      },
      { say: 'Next, a written moderation policy: what you remove and what you leave. A policy decided in advance feels fair. One made up mid-argument does not.' },
      {
        say: 'Remove spam, threats, hate and private information. Do not delete criticism just because it stings; hiding honest complaints looks like fear.',
        board: {
          title: 'A short moderation policy',
          lines: [
            'Remove: spam, threats, hate, private details',
            'Keep: honest criticism and hard questions',
            'Reply: within a day, and say who is replying',
            'Escalate: threats and legal matters go to a manager',
          ],
        },
      },
      {
        check: {
          ask: 'Someone posts a harsh but honest complaint about the sale’s prices. What does the policy say to do?',
          replies: [
            'Delete it and block the person',
            'Leave it, and reply calmly with facts',
            'Reply with a joke',
            'Ignore it and hope it fades',
          ],
          right: 1,
          why: 'An honest complaint stays. A calm, factual reply shows everyone watching that the group listens. Deleting it looks like hiding.',
        },
      },
      { say: 'Here is the case. A comment on the library’s page says: "Weren’t these books donated? Why are you charging?" Others are watching. What do you write?' },
      {
        say: 'A good reply has four parts. Do not argue and do not copy-paste. Write like one person to one person, and sign it with your first name.',
        board: {
          title: 'Four parts of a reply',
          lines: [
            'Thank them, and call a fair question fair',
            'Answer with facts, in plain words',
            'Say what the money does',
            'Offer a way to follow up',
          ],
        },
      },
      {
        code: {
          title: 'Reply to the criticism',
          kind: 'write',
          prompt: 'Write the public reply. Facts: yes, the books are donated; the sale money pays for children’s story hour. Thank them, answer plainly and offer a way to follow up, such as a message to the page.',
          starter: 'You are wrong. Obviously we have to charge for books. Read the page.',
          tests: [
            { name: 'Between 30 and 80 words', words: [30, 80] },
            { name: 'Thanks them', uses: 'thank', flags: 'i' },
            { name: 'Treats it as a fair question', uses: 'fair|good question|understand|hear you', flags: 'i' },
            { name: 'Says the books are donated', uses: 'donat', flags: 'i' },
            { name: 'Says what the money pays for (story hour)', uses: 'story hour', flags: 'i' },
            { name: 'Offers a way to follow up', uses: 'message|email|call|reach|contact', flags: 'i' },
            { name: 'No arguing words', lacks: 'you are wrong|obviously|calm down|as we already|read the page', flags: 'i' },
          ],
          hints: [
            'Open by thanking them and calling it a fair question. Then answer yes, in one line.',
            'Say the money pays for the children’s story hour, and offer to answer more if they message the page.',
          ],
          solution: 'Thank you for asking, and it is a fair question. Yes, the books are donated, and we sell them so the money can pay for the children’s story hour. If you would like to know more about how last year’s sale money was spent, message us here and we will send you the summary. Maria',
          review: 'Is the reply calm and personal, does it thank the person, answer plainly with the real reason, and offer a way to follow up without arguing or sounding defensive?',
          after: 'The person may or may not be satisfied. Everyone reading will see a group that answers honestly.',
        },
      },
      { say: 'Now two rules from the law and from good manners. First, if someone is paid or given something to post about you, the post must say so clearly.' },
      {
        say: 'In the U.S., the Federal Trade Commission expects clear disclosure of a material connection, like pay or a free product. A visible #ad is common.',
        board: {
          title: 'Disclosure and people in photos',
          lines: [
            'Paid or gifted posts say so, clearly, up front',
            'Ask before posting a photo of someone',
            'For children, get a parent’s permission first',
            'Follow your organization’s photo policy',
          ],
        },
      },
      {
        check: {
          ask: 'A volunteer sends a lovely photo of a child at story hour. What do you do before posting?',
          replies: [
            'Post it, since the child looks happy',
            'Get a parent’s permission, and check the organization’s photo policy',
            'Post it with the child’s full name',
            'Crop out the parent and post it',
          ],
          right: 1,
          why: 'A child’s photo needs a parent’s consent, and many organizations have a written policy. Naming a child or cropping the parent out does not fix that.',
        },
      },
      {
        solve: {
          title: 'How many need a reply?',
          prompt: 'In one week your page got 18 comments: 12 praise, 4 questions and 2 complaints. Questions and complaints need a reply. What share of the comments is that, in percent, to one decimal place?',
          answer: 33.3,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'Add the comments that need a reply: 4 + 2.',
            'That is 6 out of 18. Divide and multiply by 100.',
          ],
          solution: 'Questions plus complaints = 4 + 2 = 6. 6 ÷ 18 × 100 = 33.3 percent. Praise deserves a thank-you too, but these are the ones that must not wait.',
          after: 'A third of the comments need a person. Plan time for them each day.',
        },
      },
      { say: 'Keep a short list of answers to questions that repeat: hours, parking, prices. Reply personally, but never give a different fact each time.' },
      { say: 'A scheduling tool, such as the ones platforms offer or a separate service, lets you queue posts. Use it, but check the queue each morning.' },
      {
        explain: {
          ask: 'In your own words: why should a group keep honest criticism visible and reply to it instead of deleting it?',
          look: ['trust', 'honest', 'reply', 'hiding', 'watching'],
          model: 'Other people are watching how the group handles a complaint. A calm, factual reply shows it listens and has nothing to hide. Deleting honest criticism looks like fear and often makes people angrier.',
        },
      },
      { pause: PAUSE },
      { say: 'In short: secure the account, write the moderation policy, answer calmly, disclose what is paid, and ask before posting people.' },
    ],
    recap: [
      'The account belongs to the organization, each person has a role and a login, and two-step sign-in is on.',
      'A written moderation policy removes spam, threats and hate, and keeps honest criticism with a calm, factual reply.',
      'In the U.S., paid or gifted posts must clearly disclose it. Ask before posting someone’s photo, and a parent’s permission for a child.',
      'Plan daily time for replies, check scheduled posts each morning, and pause them when the news turns sad.',
    ],
    words: [
      { term: 'moderation policy', means: 'written rules for what comments to remove and what to leave and answer' },
      { term: 'two-step sign-in', means: 'a second proof of identity, such as a code, in addition to a password' },
      { term: 'disclosure', means: 'a clear statement that a post is paid for or a gift was received' },
      { term: 'escalate', means: 'to pass a serious matter, such as a threat, to a manager' },
      { term: 'scheduling tool', means: 'software that holds posts and publishes them at set times' },
    ],
    homework: {
      deed: 'Write a one-page social media policy for a real group',
      how: '1. Pick a real group you belong to. 2. Write who owns the accounts, who has access, and that two-step sign-in is on (check this on an account you are allowed to see). 3. Write five lines of moderation policy: what is removed, what is kept and replied to, and who handles threats. 4. Write one reply to an imagined harsh comment about the group, using the four parts. 5. Show it to the group’s leader and ask what they would change. Keep the page.',
      link: 'https://www.ftc.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'comm302-12',
    title: 'Reporting results to a boss or a board',
    minutes: 14,
    goals: [
      'Tag links so each channel’s results can be told apart',
      'Build a one-page results report from a sheet',
      'Write the short results email a board will actually read',
    ],
    steps: [
      {
        say: 'The campaign is over. Now someone who gave you money or time asks, "How did it go?" You have about a page to answer, and it must be true.',
        board: {
          title: 'COMM 302 · Lesson 12: Reporting results',
          lines: [
            'Tracking links and a sign-up question',
            'A results sheet',
            'Honest charts and the one-page report',
            'The email the board reads',
          ],
        },
      },
      { say: 'You cannot report what you did not collect. Set up tracking before the campaign starts. It takes about ten minutes and makes the report easy.' },
      {
        say: 'A tracking link is your page’s address plus labels called UTM tags. Analytics tools read them to show where each visit came from.',
        board: {
          title: 'A tagged link',
          lines: [
            'example.org/sale?utm_source=newsletter',
            '&utm_medium=email',
            '&utm_campaign=fall_sale',
            'source: where from · medium: kind of channel',
            'campaign: the name you give this effort',
          ],
        },
      },
      { say: 'Test every link yourself before you send it. A typo in a tagged link sends people to an error page, and you will not know until the report.' },
      { say: 'Use one set of names, in lower case, kept in a sheet. If one person writes "Email" and another "email," the tool counts two channels.' },
      {
        say: 'Tags track clicks only. For people who come in person, ask one question: "How did you hear about us?" Keep the answers simple.',
        board: {
          title: 'Two ways to know where they came from',
          lines: [
            'Online: tagged links, read in an analytics tool',
            'In person: "How did you hear about us?"',
            'Same short choices every time',
            'Log it the day it happens',
          ],
        },
      },
      {
        lab: {
          title: 'Read the tags and build the sheet',
          at: 2,
          intro: 'Come to the data wall. Elise has a tagged link and the visit counts for the library’s fall sale page. Let us read them like a working analyst.',
          steps: [
            {
              do: 'Read the link',
              see: 'The link is example.org/sale?utm_source=facebook&utm_medium=social&utm_campaign=fall_sale. Elise says each part tells a tool something different.',
            },
            {
              do: 'Name the parts',
              ask: 'Which tag says the visitor came from Facebook?',
              replies: ['utm_source', 'utm_campaign', 'utm_medium'],
              right: 0,
              why: 'The source names where the visitor came from: facebook, newsletter. The medium names the kind of channel, here social, and the campaign names the effort.',
            },
            {
              do: 'Read the visits',
              see: 'Newsletter: 150 visits, 12 sign-ups for the volunteer shift. Facebook: 400 visits, 8 sign-ups. Elise says the Facebook post got more visits, but let us check what happened next.',
            },
            {
              do: 'Compare the channels',
              ask: 'Which channel turned visits into sign-ups better?',
              replies: [
                'Facebook, because it had more visits',
                'The newsletter: 8% of visits, against 2% for Facebook',
                'They are the same, since both had sign-ups',
              ],
              right: 1,
              why: '12 ÷ 150 = 8%. 8 ÷ 400 = 2%. More visits is not more results, and the rate shows what the visitors did.',
            },
            {
              do: 'Choose the honest chart',
              ask: 'To compare the two rates in a bar chart, where should the bars start?',
              replies: ['At zero', 'Just below the shortest bar', 'Wherever makes the gap look biggest'],
              right: 0,
              why: 'Bars that start at zero show the true size of the difference. Cutting the axis makes a small gap look huge, and readers notice.',
            },
          ],
          record: 'In your own words: what would you track at the start of your next campaign, and how?',
          after: 'Collected ahead of time, the report takes an hour. Collected afterward, it takes a week and a guess.',
        },
      },
      { say: 'Notice what Elise did: she computed rates, not just counts, and she kept the sheet. That is the whole method, and it is not hard.' },
      {
        solve: {
          title: 'Combined rate',
          prompt: 'The two channels together brought 550 visits (150 + 400) and 20 sign-ups (12 + 8). What was the overall visit-to-sign-up rate, in percent, to one decimal place?',
          answer: 3.6,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'Divide the total sign-ups by the total visits.',
            '20 ÷ 550 is about 0.036. Multiply by 100.',
          ],
          solution: '20 ÷ 550 = 0.0364, so about 3.6 percent. Notice it sits between the two channels’ rates, 8 and 2. The overall rate hides that the newsletter did far better than Facebook.',
          after: 'The average hides the difference. Report by channel as well as overall.',
        },
      },
      { say: 'Write the report for the busiest person who will read it, not for the one who knows the most about the campaign.' },
      {
        say: 'Now the report itself. Most boards will read one page, so lead with the answer. Put the detail below for the few who want it.',
        board: {
          title: 'The one-page results report',
          lines: [
            'Top: goal, result, in one sentence',
            'Middle: a small table or one honest chart',
            'What drove it, and what did not work',
            'What we cannot prove, and what we recommend next',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence belongs at the very top of the report?',
          replies: [
            'In September we began planning a campaign for the fall sale…',
            'The sale reached its goal: 342 visitors against a target of 300.',
            'Thank you to everyone who made this possible.',
            'Our social media strategy was multi-channel.',
          ],
          right: 1,
          why: 'The reader’s first question is "did it work?" Answer it in the first line, with the number and the goal. History and thanks can follow.',
        },
      },
      { say: 'Then write the short email that goes with it. It is what the board reads: the goal, the result, why, and what is next.' },
      {
        code: {
          title: 'Write the board email',
          kind: 'write',
          prompt: 'Write the results email. Facts: the goal was 300 visitors; 342 were counted at the door. At the door 60 visitors said how they heard: 24 the Ledger story, 15 flyers, 9 Facebook. Say what the survey cannot prove and what you will do next time.',
          starter: 'The sale was a huge success and everyone loved it. Thanks to all!',
          tests: [
            { name: 'Between 60 and 130 words', words: [60, 130] },
            { name: 'Gives the goal, 300', uses: '\\b300\\b', flags: 'i' },
            { name: 'Gives the result, 342', uses: '\\b342\\b', flags: 'i' },
            { name: 'Gives the Ledger count, 24', uses: '\\b24\\b', flags: 'i' },
            { name: 'Says what the numbers cannot prove', uses: 'only|cannot|not prove|small|limit', flags: 'i' },
            { name: 'Says what happens next', uses: 'next time|next year|will', flags: 'i' },
            { name: 'No hype words', lacks: 'huge success|amazing|incredible|smashing', flags: 'i' },
          ],
          hints: [
            'Open with the result against the goal: 342 against 300.',
            'Then give the sources, say that only 60 of 342 answered, so it shows where word spread but does not prove a cause, and end with one thing you will change.',
          ],
          solution: 'Subject: Fall sale results\n\nThe sale beat its goal: 342 visitors were counted at the door, against a target of 300. At the door 60 visitors told us how they heard of it: 24 named the Ledger story, 15 flyers and 9 Facebook, and the other 12 named something else. That is only 60 of 342 people, so it shows where word spread, not what caused the crowd. Next time we will pitch the radio station earlier and ask every visitor the same question.',
          review: 'Does the email give the result against the goal, the sources with numbers, honestly say what the sample cannot prove, and name one change for next time, without hype?',
          after: 'A board can read that in thirty seconds and trust it.',
        },
      },
      { say: 'Last, trust. If a number is bad, report it. A board that hears a miss from you, with a plan, trusts your next number.' },
      {
        check: {
          ask: 'The goal was 300 visitors and 262 came. Which line is right for the report?',
          replies: [
            'We came close, so it was a success',
            'Visitors totaled 262 against a goal of 300, and we missed it; here is what we will change',
            'We will not report the number',
            'Visitors were many',
          ],
          right: 1,
          why: 'It states the result against the goal, says plainly that it was missed and turns to what to do. Hiding or softening the number costs trust.',
        },
      },
      {
        note: {
          prompt: 'Write the four things your results email always has, in your own words, as a checklist.',
          example: 'Goal. Result. Why it happened, and what we cannot prove. What we will do next.',
        },
      },
      { pause: PAUSE },
      { say: 'In short: tag before you start, report by channel, lead with the answer, chart honestly and say plainly when you missed.' },
    ],
    recap: [
      'Set tracking up before the campaign: tagged links for online channels and one fixed question for people who come in person.',
      'UTM tags name the source, medium and campaign. Keep one lower-case naming list so the tool does not split a channel in two.',
      'Compare channels by rate, not visits, and start bar charts at zero.',
      'A results report leads with goal and result, then drivers, what you cannot prove and what you recommend. A miss is reported plainly.',
    ],
    words: [
      { term: 'UTM tag', means: 'a label added to a link so an analytics tool can tell which campaign and channel sent a visit' },
      { term: 'analytics tool', means: 'software, such as Google Analytics, that counts and sorts visits to a web page' },
      { term: 'source', means: 'the UTM label naming where a visitor came from, such as newsletter' },
      { term: 'results report', means: 'a short document comparing results with the goal, with causes and next steps' },
    ],
    homework: {
      deed: 'Tag a link and write a one-page results report',
      how: '1. Take a real message you will send or have sent (a flyer, an email, a post) with a link. 2. Add three labels to the link (source, medium, campaign) with lower-case names you write in a sheet, and use it. If you have no page with analytics, use a link-shortener’s click count or just count responses by hand. 3. After a few days, put the numbers in a sheet: sent or reached, clicks, responses. 4. Write a one-page report with the goal, the result, one table, what you cannot prove and what you would change. Keep the sheet and the page.',
      link: 'https://support.google.com/analytics',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'comm302-13',
    title: 'Project: choose it, research it, plan it',
    minutes: 14,
    goals: [
      'Choose a real campaign you can actually run in four weeks',
      'Ask a few people five questions and find your baseline',
      'Write an objective and a four-week plan',
    ],
    steps: [
      {
        say: 'For the next four lessons you will run one real campaign, small and true, and keep it as work you can show. This lesson is the plan.',
        board: {
          title: 'COMM 302 · Lesson 13: Project, plan it',
          lines: [
            'Choose a real, small campaign',
            'Get a yes from the person in charge',
            'Ask a few people five questions',
            'Objective, message and a four-week plan',
          ],
        },
      },
      { say: 'The project is a four-week campaign for something real you can influence: a club event, a team fundraiser, a library program, a friend’s small shop.' },
      {
        say: 'Choose with care. The best project is small enough to finish and real enough that the result is true. Check your idea against this list.',
        board: {
          title: 'A good project',
          lines: [
            'A real group or event, not an invented one',
            'A person in charge who says yes',
            'One clear action people can take',
            'A result you can count, in two to four weeks',
            'Free, or nearly',
          ],
        },
      },
      {
        check: {
          ask: 'Which project is best for a first campaign?',
          replies: [
            'Get my whole city to care about recycling',
            'Fill 40 seats at my robotics club’s bake sale, set for three weeks from now',
            'Make a famous brand’s page grow',
            'Plan a made-up festival for no one',
          ],
          right: 1,
          why: 'It is a real group with a date, a number you can count and a size you can handle. The others are too big, not yours, or not real.',
        },
      },
      { say: 'Small beats big. A campaign that ends with a true number is worth more than a grand plan that stalls in week two.' },
      { say: 'Next, get a yes in writing. A text or email will do: "OK to publicize the bake sale and use the club’s name." It protects you and the group.' },
      { say: 'Then do small research. Ask ten to twelve audience members five short questions. Say it is a project, keep answers private and use first names only.' },
      { say: 'Do not lead people. Ask "Do you know when it is?" and not "You know it is on Saturday, right?" Leading questions give flattering, useless numbers.' },
      {
        say: 'Keep the five questions the same for everyone, so the answers can be added up. Write the answers down as they speak.',
        board: {
          title: 'Five questions for a mini survey',
          lines: [
            'Have you heard of the event?',
            'Do you know when and where it is?',
            'What would make you come?',
            'Where do you usually hear about things?',
            'What might get in your way?',
          ],
        },
      },
      {
        check: {
          ask: 'Which answer gives you your baseline number?',
          replies: [
            'How many people said they like bake sales',
            'How many of the ten know the date and place today',
            'What you hope the number will be',
            'How many followers the club has',
          ],
          right: 1,
          why: 'A baseline is where you start, measured before the campaign. "Know the date and place" matches your objective. Liking and followers do not.',
        },
      },
      { say: 'Say the baseline as a count and a share: "3 of 12 know the date, 25 percent." Write it at the top of your plan. It is the number you will beat.' },
      {
        solve: {
          title: 'How big is your aim?',
          prompt: 'In a 12-person survey, 3 know the date and place. You aim for 8 of 12 knowing, in a later survey of the same size. By how many percentage points is that a rise? One decimal place.',
          answer: 41.7,
          tolerance: 0.2,
          unit: 'points',
          hints: [
            'Turn each into a percent: 3 ÷ 12 and 8 ÷ 12.',
            '3 of 12 is 25%. 8 of 12 is 66.7%. Subtract.',
          ],
          solution: '3 ÷ 12 = 25%. 8 ÷ 12 = 66.7%. The rise is 66.7 − 25 = 41.7 percentage points. Check that your aim is hard but possible. A rise of 40 points in four weeks is big, so make sure your tactics are too.',
          after: 'Test your aim against your tactics: could three flyers and six posts really do that?',
        },
      },
      {
        say: 'Now the plan. Use the one-page form from unit 3: objective, audience, message, three tactics with dates, how you will measure, and who approves.',
        board: {
          title: 'Your plan page',
          lines: [
            'Objective: a number, a measure and a date',
            'Audience (narrow) and the single ask',
            'Core message and two proof points',
            'Three tactics, each with a date',
            'Tracking: links, a count, and one question to ask',
          ],
        },
      },
      {
        code: {
          title: 'Write your objective and audience',
          kind: 'write',
          prompt: 'Write your own project’s objective and audience in one to three sentences: a number, a deadline and how you will measure it, and who exactly the audience is. Do not use the word "awareness."',
          starter: 'Get the word out about my event.',
          tests: [
            { name: 'Between 25 and 70 words', words: [25, 70] },
            { name: 'Gives a number', uses: '\\d', flags: 'i' },
            { name: 'Gives a deadline (by, before, within)', uses: '\\b(by|before|within|until)\\b', flags: 'i' },
            { name: 'Says how it will be measured', uses: '\\b(survey|count|counted|poll|measured|tracked|sign-?ups?|clicks?)\\b', flags: 'i' },
            { name: 'Names the audience', uses: '\\b(audience|students|neighbors|members|residents|families|parents|classmates|teammates)\\b', flags: 'i' },
            { name: 'Avoids vague phrases', lacks: 'awareness|get the word out', flags: 'i' },
          ],
          hints: [
            'Write who the audience is first, such as students in your grade who do not yet know the date.',
            'Then give the number and the date, and say how you will count: a short survey, a door count or sign-ups.',
          ],
          solution: 'Objective: Raise the share of robotics club members’ classmates who know the bake sale’s date and place from 25% to 65% by Friday, March 6, measured by the same five-question survey of 12 students. Audience: students in grades 9 and 10 who do not yet know about it.',
          review: 'Does it name a narrow audience, give a number and a deadline, say how it will be measured and avoid vague words?',
          after: 'Put that at the top of your plan page. Everything else must serve it.',
        },
      },
      {
        say: 'Last, lay four weeks on a sheet. Week one is this plan and survey. Week two you make and send. Week three you push and check. Week four is the event.',
        board: {
          title: 'Four weeks',
          lines: [
            'Week 1: yes, survey, baseline, plan, approval',
            'Week 2: make the pieces, send the first ones',
            'Week 3: keep going, check the numbers, change one thing',
            'Week 4: the event, the count, the report',
          ],
        },
      },
      {
        note: {
          prompt: 'Write your project in one sentence and the name of the person who said yes.',
          example: 'A four-week campaign to fill 40 seats at the robotics club bake sale on March 7. Ms. Rivera, the club adviser, said yes.',
        },
      },
      { pause: PAUSE },
      { say: 'In short: a small real project, a yes in writing, five questions, a baseline, an objective, and four weeks on a sheet.' },
    ],
    recap: [
      'Choose a real, small project with a person in charge who says yes, a clear action and a result you can count.',
      'Ask ten to twelve audience members the same five questions and write down a baseline count and share.',
      'Write an objective with a number, a measure and a date, and check that your tactics are strong enough to reach it.',
      'Lay four weeks on a sheet: plan and survey, make and send, push and check, event and report.',
    ],
    words: [
      { term: 'project scope', means: 'what the campaign will and will not include, small enough to finish' },
      { term: 'mini survey', means: 'a few questions asked of a handful of people to learn where you start' },
      { term: 'baseline', means: 'your starting number, measured before the campaign' },
      { term: 'tactic', means: 'one specific task, such as a flyer, post or pitch, with a date' },
    ],
    homework: {
      deed: 'Project step 1: choose it, get a yes and write the plan',
      how: '1. Choose a real project from the good-project list and write it in one sentence. 2. Get a yes in writing from the person in charge (save the text or email). 3. Ask ten to twelve people from your audience the five questions, write down their answers and compute your baseline. 4. Write the objective, audience, message, three dated tactics and your tracking plan on one page. 5. Lay your four weeks on a sheet. Keep the page, the yes and the survey answers.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'comm302-14',
    title: 'Project: make it, approve it, send it',
    minutes: 14,
    goals: [
      'Make a fact sheet and the pieces your plan calls for',
      'Get approval in writing before anything goes out',
      'Send, post and log each piece with tracking',
    ],
    steps: [
      {
        say: 'This is the doing lesson. You make the pieces from your plan, get them approved, send them, and log what happens. Keep each step small.',
        board: {
          title: 'COMM 302 · Lesson 14: Project, do it',
          lines: [
            'The fact sheet comes first',
            'Make the pieces',
            'Approval in writing',
            'Send, post and log',
          ],
        },
      },
      {
        say: 'You need a small set of pieces, no more. Make fewer and make them good. Everything in the set is made from the same facts.',
        board: {
          title: 'The minimum set',
          lines: [
            'A fact sheet: every true detail in one place',
            'A release or one pitch to a real outlet',
            'Six posts in the group’s voice, with alt text',
            'A flyer or message with a short, tagged link',
          ],
        },
      },
      { say: 'Write the fact sheet first: date, time, place, cost, contact, who it is for and why. Every other piece copies from it, so a mistake cannot spread.' },
      {
        check: {
          ask: 'Why make the fact sheet before the release and the posts?',
          replies: [
            'It looks more professional',
            'Every piece copies from one checked source, so errors do not multiply',
            'It is the longest piece',
            'Reporters only read fact sheets',
          ],
          right: 1,
          why: 'If each piece is written from memory, the date can differ between them. One checked source keeps them all the same.',
        },
      },
      { say: 'Write posts in batches, then read each one aloud. Check every date against the fact sheet once more before it goes into the calendar.' },
      { say: 'Keep the group’s voice. If the group is playful, you are playful. The project is shared, and the name on it is theirs as well as yours.' },
      { say: 'Next the release and the pitch. Write the release with the lead and quote rules from unit 2. Pitch one real outlet by name, and follow up once.' },
      { say: 'If no outlet fits a small event, use what the group already has: its newsletter, a school announcement, a notice board. It is still real publicity.' },
      {
        say: 'Now approval, before anything goes out. Send the pieces to the person in charge in one message, with a deadline and a single question.',
        board: {
          title: 'The approval message',
          lines: [
            'Subject says what you need: "Please approve…"',
            'List what is attached, in one line each',
            'Give the date you need the answer, and why',
            'Ask a single question: any changes?',
          ],
        },
      },
      {
        code: {
          title: 'Write the approval request',
          kind: 'write',
          prompt: 'Write the approval email to the person in charge of your project. Use a subject line, list the fact sheet, the release and the posts as attached, give a date you need an answer by and ask whether they want any changes.',
          starter: 'Hi, here is everything. Hope it is okay.',
          tests: [
            { name: 'Between 50 and 120 words', words: [50, 120] },
            { name: 'Has a subject line', uses: 'subject\\s*:', flags: 'i' },
            { name: 'Asks for approval', uses: 'approv', flags: 'i' },
            { name: 'Lists the fact sheet', uses: 'fact sheet', flags: 'i' },
            { name: 'Lists the release or the posts', uses: 'release|posts?', flags: 'i' },
            { name: 'Gives a date to reply by', uses: '\\bby\\s+(monday|tuesday|wednesday|thursday|friday|saturday|sunday|\\w+ \\d+)', flags: 'i' },
            { name: 'Asks about changes', uses: 'change', flags: 'i' },
            { name: 'No vague timing', lacks: 'no rush|whenever you get|when you can', flags: 'i' },
          ],
          hints: [
            'Start with the subject line, then say what is attached in one line each.',
            'Say the date you need an answer by and why, such as the first post going out, and ask whether they want any changes.',
          ],
          solution: 'Subject: Please approve: publicity for the bake sale\n\nHi Ms. Rivera, I have attached three pieces for your approval: the fact sheet, the news release and six posts for the club’s page. I would like your answer by Friday, because the first post goes out on Monday. Please check the date, the time and the quote from you. Would you like any changes? Thank you, Mia',
          review: 'Is the subject clear, are the attached pieces listed, is the reply date stated with a reason, and does it ask directly for approval and changes?',
          after: 'A clear request with a date gets a clear answer.',
        },
      },
      { say: 'Only real things go out. Every quote is from a real person who agreed, and every number is true. A made-up testimonial can end a career early.' },
      {
        check: {
          ask: 'A friend offers to write a glowing quote from "a happy customer" you can use. What do you do?',
          replies: [
            'Use it, since it sounds nice',
            'Ask a real attendee for a quote, with permission, or leave it out',
            'Sign it with an invented name',
            'Use it, but make it shorter',
          ],
          right: 1,
          why: 'A quote must come from a real person who agreed to it. An invented quote is dishonest, and it breaks the ethics of the profession.',
        },
      },
      {
        say: 'Once approved, send and post on the calendar. Tag every link, post at the planned times and log each piece the day it goes out.',
        board: {
          title: 'The sending log',
          lines: [
            'Date and time sent or posted',
            'Channel, piece, and link used',
            'Reach and responses, when you can see them',
            'Replies and any problem',
          ],
        },
      },
      {
        solve: {
          title: 'The cost of your flyers',
          prompt: 'You print 40 flyers at $0.10 each and buy tape for $3. What is the total cost, in dollars?',
          answer: 7,
          unit: 'dollars',
          hints: [
            'Multiply 40 by $0.10 for the flyers.',
            'The flyers cost $4. Add the $3 tape.',
          ],
          solution: '40 × $0.10 = $4. $4 + $3 = $7. Write every cost in your log, even small ones, so you can say a cost per result at the end.',
          after: 'Keep the receipt. A cost per result needs it.',
        },
      },
      { say: 'Spread the posts across the weeks as planned. Six posts in one day is noise. Check each post after it goes out for typos and for a working link.' },
      {
        explain: {
          ask: 'In your own words: why do you get approval in writing before sending, even for a small group?',
          look: ['approval', 'writing', 'mistake', 'trust', 'record'],
          model: 'The person in charge may know a detail you do not, and they own the group’s name. Approval in writing catches errors before they are public and protects both of you if someone remembers the plan differently.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: fact sheet first, make the minimum set, get approval in writing, send on the plan and log it all.' },
    ],
    recap: [
      'Make the fact sheet first and write every other piece from it so the details cannot drift.',
      'Make a small set: a release or pitch, six posts with alt text, and a flyer or message with a tagged link.',
      'Send the pieces for approval in writing, with a date and a single question, before anything goes out.',
      'Use only real quotes and true numbers, tag your links and log each piece the day it is sent.',
    ],
    words: [
      { term: 'fact sheet', means: 'a one-page list of every true detail of an event, used as the source for all other pieces' },
      { term: 'approval', means: 'the person in charge saying yes to a piece, ideally in writing' },
      { term: 'sending log', means: 'a record of what was sent or posted, when, where, and what came back' },
      { term: 'testimonial', means: 'a real person’s statement about their experience, used only with their permission' },
    ],
    homework: {
      deed: 'Project step 2: make the pieces, get approval, send them',
      how: '1. Write your fact sheet and have the person in charge check it. 2. Write a release (or one pitch to a real outlet or newsletter) and six posts in the group’s voice, with alt text. 3. Make a flyer or message with a short link, tagged with a source, medium and campaign (post flyers only where the school, shop or owner allows it). 4. Email everything to the person in charge with a subject line, a reply date and one question, and wait for a yes in writing. 5. Send or post the first pieces and start your sending log. Keep every piece and the yes.',
      link: 'https://www.plainlanguage.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'comm302-15',
    title: 'Project: check it and improve it',
    minutes: 14,
    goals: [
      'Gather counts, a second survey and stories about your campaign',
      'Compare your numbers with your baseline and your objective',
      'Change one thing, and say why, using evidence',
    ],
    steps: [
      {
        say: 'It is week three. You have posted, sent and handed things out, so you have data. Today you read it and decide what to change.',
        board: {
          title: 'COMM 302 · Lesson 15: Project, check it',
          lines: [
            'Three kinds of evidence',
            'Compare with the baseline and goal',
            'Change one thing at a time',
            'Say what you cannot prove',
          ],
        },
      },
      {
        say: 'You need three kinds of evidence. Counts tell you how much. A second survey tells you what changed. Short talks tell you why.',
        board: {
          title: 'Three kinds of evidence',
          lines: [
            'Counts: reach, clicks, replies, sign-ups, from your log',
            'A second survey: the same five questions, same size',
            'Stories: three short talks, "How did you hear?"',
          ],
        },
      },
      { say: 'Do the second survey a few days before the event, not on the day. People need time to act, and you need time to change something.' },
      { say: 'Use the same five questions in the second survey, with a similar number of people. Different questions cannot be compared with your baseline.' },
      {
        lab: {
          title: 'Read a student project’s numbers',
          at: 2,
          intro: 'Come to the data wall. Elise has the numbers for a made-up student project, a robotics club bake sale. Let us read them as you will read yours.',
          steps: [
            {
              do: 'Read the numbers',
              see: 'Baseline: 3 of 12 knew the date. Second survey: 8 of 12. Attendance goal 60; so far 47 have signed up. Posts: 600 reached, 18 clicks. 40 flyers posted. Cost: $7.',
            },
            {
              do: 'Compare with the baseline',
              ask: 'By how many percentage points did the share who know the date rise?',
              replies: ['5 points', '41.7 points', '66.7 points'],
              right: 1,
              why: '3 of 12 is 25%. 8 of 12 is 66.7%. The rise is 41.7 points. The 66.7 is the new share, not the change.',
            },
            {
              do: 'Compare with the goal',
              ask: '47 have signed up against a goal of 60. What share of the goal is that?',
              replies: ['About 78%', 'About 47%', 'About 128%'],
              right: 0,
              why: '47 ÷ 60 = 0.783, or 78%. With one week left they are 13 short, so the report should say that plainly.',
            },
            {
              do: 'Hear what the stories say',
              see: 'Of three students asked how they heard, two said they saw the flyer outside the cafeteria, and one heard from a friend. None mentioned the posts.',
            },
            {
              do: 'Choose one change',
              ask: 'For the last week, which single change is best supported by the evidence?',
              replies: [
                'Stop all posting',
                'Put more flyers where the cafeteria one worked, and add a reminder on Monday',
                'Change the flyer, the posts and the date at once',
              ],
              right: 1,
              why: 'The evidence points to the flyers, and a small sample is a hint, not proof. Do more of what seems to work and change one thing, so you can see its effect.',
            },
          ],
          record: 'In your own words: what in your own numbers surprised you, or would, and what would you change?',
          after: 'Elise’s point stands: three students is a hint, not a proof. Use it, and say it is small.',
        },
      },
      { say: 'Change one thing at a time. If you change the flyer, the post and the day at once, you will never know which one helped, or hurt.' },
      {
        solve: {
          title: 'The click rate of the posts',
          prompt: 'The posts reached 600 people and brought 18 clicks. What was the click rate, in percent?',
          answer: 3,
          tolerance: 0.05,
          unit: 'percent',
          hints: [
            'Click rate is clicks divided by reach, times 100.',
            '18 ÷ 600 = 0.03.',
          ],
          solution: '18 ÷ 600 × 100 = 3 percent. A click rate by itself means little. Compare it with your next batch of posts, and with how many of the clickers actually signed up.',
          after: 'Next, find how many of those 18 became sign-ups. The click is only the first step.',
        },
      },
      { say: 'Notice that a click is a step, not the goal. Your goal is the sign-up or the visit. Follow every number to the end of its road.' },
      {
        check: {
          ask: 'Your posts have a low click rate but your flyers brought sign-ups. What is the sound decision?',
          replies: [
            'Say posts are useless and delete them',
            'Lean on the flyers, keep posts light, and note the sample is small',
            'Pretend the posts worked',
            'Quit the project',
          ],
          right: 1,
          why: 'You follow the evidence without overreading it. The posts may still help in ways you cannot see, and a sample of three is small.',
        },
      },
      { say: 'Ask people why. Keep it kind: "How did you hear about it?" and "What almost stopped you?" Use first names only and ask before you quote anyone.' },
      { say: 'Write down the surprising answers. The thing you did not expect is usually the most useful thing you will hear.' },
      {
        say: 'Then make the decision on paper. Four lines, written in order, keep you honest and give you something to show later.',
        board: {
          title: 'A fair decision, in four lines',
          lines: [
            'Evidence: what the numbers and people said',
            'My reading, and how sure I am',
            'The one change I will make',
            'How I will check it next week',
          ],
        },
      },
      {
        say: 'Say how sure you are. With samples this small, words like "suggests" and "may" are honest. Words like "proves" are not.',
        board: {
          title: 'Words that fit small samples',
          lines: [
            'Use: suggests, points to, may, seems',
            'Avoid: proves, shows for sure, always',
            'Say how many people the number comes from',
            'Name one other thing that could explain it',
          ],
        },
      },
      {
        code: {
          title: 'Write your mid-course note',
          kind: 'write',
          prompt: 'Write your own mid-course note in 50 to 120 words: what the numbers say against your goal, the one change you will make and why, and how sure you are. Use a real number from your project.',
          starter: 'Everything is going great and the numbers prove it.',
          tests: [
            { name: 'Between 50 and 120 words', words: [50, 120] },
            { name: 'Uses a real number', uses: '\\d', flags: 'i' },
            { name: 'Refers to the goal or objective', uses: 'goal|objective|target|baseline', flags: 'i' },
            { name: 'Names a change you will make', uses: '\\b(change|try|switch|move|add|shift|will)\\b', flags: 'i' },
            { name: 'Gives a reason', uses: 'because|since|so that|as the', flags: 'i' },
            { name: 'Is honest about certainty', uses: 'suggest|may|might|seem|small|not sure|cannot|point', flags: 'i' },
            { name: 'Avoids claiming proof ("proves", "for sure")', lacks: '\\bproves\\b|\\bproven\\b|for sure', flags: 'i' },
          ],
          hints: [
            'Start with the result against your goal, with the numbers.',
            'Then say the one change and the reason, and say how small your evidence is.',
          ],
          solution: 'Our goal is 60 sign-ups and we have 47, so we are at 78% with one week left. The second survey shows 8 of 12 students now know the date, up from 3 of 12. Two of three students I asked saw the flyer by the cafeteria. That suggests flyers are working, though three people is a small sample. This week I will put more flyers by the cafeteria, because that is what seems to work, and add one reminder post on Monday.',
          review: 'Does the note compare a real number with the goal, name one change with a reason, and speak honestly about how sure the evidence is?',
          after: 'That note is part of what you will show an employer. It shows you can read results, not only report them.',
        },
      },
      {
        check: {
          ask: 'Your second survey used different questions from the first. Can you compare the two?',
          replies: [
            'Yes, any two surveys can be compared',
            'Not fairly. Use the same questions so the answers line up with your baseline',
            'Yes, if the second has more people',
            'Only if the second shows a bigger number',
          ],
          right: 1,
          why: 'A change can only be measured if the same thing was asked both times. Different questions measure different things, so the gap means nothing.',
        },
      },
      { say: 'If the numbers are weak, do not hide them. A weak week with a clear plan to fix it is a better story than a perfect one that is not true.' },
      {
        explain: {
          ask: 'In your own words: why change only one thing at a time, and why use words like "suggests" for a small sample?',
          look: ['one', 'which', 'small', 'sample', 'suggest'],
          model: 'If you change several things, you cannot tell which one made the difference. A small sample can point somewhere without proving it, so careful words like "suggests" say what you know and no more.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: gather counts, a second survey and stories, compare with the baseline, change one thing and speak honestly about your evidence.' },
    ],
    recap: [
      'Gather three kinds of evidence: counts from your log, a second survey with the same questions and a few short stories.',
      'Compare with your baseline and goal in the same measure, in percentage points and as a share of the goal.',
      'Change one thing at a time, so you can tell what helped, and write the decision in four lines.',
      'With small samples, say "suggests" and not "proves," say how many people, and name another possible cause.',
    ],
    words: [
      { term: 'second survey', means: 'the same questions asked again after the campaign, to compare with the baseline' },
      { term: 'click rate', means: 'clicks divided by the number of people reached, times 100' },
      { term: 'sample size', means: 'how many people a number comes from' },
      { term: 'mid-course note', means: 'a short written reading of the results made while a campaign is still running' },
    ],
    homework: {
      deed: 'Project step 3: check your numbers and make one change',
      how: '1. Open your sending log and total the reach, clicks, replies and sign-ups so far. 2. Ask the same five questions of ten to twelve people and compute the new share against your baseline, in percentage points. 3. Ask three people how they heard about it and write their answers (first names only, and ask before quoting). 4. Write the four-line decision: evidence, your reading, the one change, how you will check it. 5. Make the change and note the date. Keep the sheet and the note.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'comm302-16',
    title: 'Project: finish it, show it, use it',
    minutes: 14,
    goals: [
      'Close the campaign with thank-yous and an honest report',
      'Turn the project into a case study, a résumé line and a story',
      'Name your next steps for learning more',
    ],
    steps: [
      {
        say: 'The event is over and the numbers are in. Now you finish the project, and then make it into something that opens doors.',
        board: {
          title: 'COMM 302 · Lesson 16: Project, finish and show it',
          lines: [
            'Thank people, and report honestly',
            'A case study for your portfolio',
            'A résumé line and a 60-second story',
            'What to learn next',
          ],
        },
      },
      { say: 'First, thank people. The person in charge, the reporter or editor, and anyone who helped. A specific two-line thank-you is how people remember you.' },
      { say: 'Next, the group’s report. Use the one-page form from lesson 12: goal and result first, then drivers, what you cannot prove, and what you recommend.' },
      { say: 'Send it to the person in charge within a week, while it is fresh. If you missed your goal, say so in the first line. They will trust you more.' },
      {
        say: 'Now make the project yours to show. A portfolio case study is one page, and it has five parts. A stranger should understand it in two minutes.',
        board: {
          title: 'The five-part case study',
          lines: [
            'The problem: what the group needed',
            'The audience: who, and what you learned',
            'What I did: the pieces and the plan',
            'The result: numbers against the goal',
            'What I would do differently',
          ],
        },
      },
      {
        say: 'Add two or three samples: the fact sheet, the release, a post. Keep a PDF or free page. Hide private details, and get permission to name the group.',
      },
      {
        check: {
          ask: 'Which of these belongs in your public case study?',
          replies: [
            'Attendees’ names and phone numbers from your sign-up sheet',
            'The goal, the numbers, two sample pieces, and the group’s name, used with permission',
            'Screenshots of private messages',
            'A made-up result that sounds better',
          ],
          right: 1,
          why: 'Results and samples show your work. Private details need consent, and an invented result is dishonest and easy to spot in an interview.',
        },
      },
      {
        say: 'A résumé line has a formula: a strong verb, what you did, then a number. It must be true, and you must be able to explain every word.',
        board: {
          title: 'The résumé line',
          lines: [
            'Verb + what you did + a number',
            'Planned a four-week campaign; raised sign-ups to 47',
            'Not "responsible for" or "helped with"',
            'One or two lines, and true',
          ],
        },
      },
      {
        code: {
          title: 'Write your résumé line',
          kind: 'write',
          prompt: 'Write a résumé line for the robotics club bake sale: you planned and ran a four-week campaign, wrote the release and posts, and attendance rose from 31 last year to 47. Start with a strong verb and include the numbers.',
          starter: 'Responsible for helping with publicity for the bake sale.',
          tests: [
            { name: 'Between 15 and 40 words', words: [15, 40] },
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Starts with a strong verb', uses: '^\\s*[-•]?\\s*(Planned|Ran|Led|Wrote|Grew|Raised|Managed|Created|Built|Designed|Organized|Increased|Launched)', flags: 'i' },
            { name: 'Includes the result, 47', uses: '\\b47\\b', flags: 'i' },
            { name: 'Includes the starting number, 31', uses: '\\b31\\b', flags: 'i' },
            { name: 'Avoids weak phrases', lacks: 'responsible for|helped with|duties included|assisted in', flags: 'i' },
          ],
          hints: [
            'Start with "Planned and ran" or "Led," then say what the campaign was.',
            'End with the result: attendance up from 31 to 47. You may add the percent if you compute it.',
          ],
          solution: 'Planned and ran a four-week publicity campaign for a school club bake sale, writing the release and posts, and raised attendance from 31 to 47 guests.',
          review: 'Does it start with a strong verb, say what was done and end with true numbers, without weak phrases?',
          after: 'Now write yours with your own real numbers. If you cannot explain a word, take it out.',
        },
      },
      {
        say: 'In an interview, tell it as a short story of about sixty seconds. A well-known frame is situation, task, action, result. It keeps you from rambling.',
        board: {
          title: 'A 60-second story',
          lines: [
            'Situation: the group and the event',
            'Task: your goal, with the number',
            'Action: two or three things you did',
            'Result: the number, and what you learned',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer says, "Tell me about a time you worked on a project." Which opening is best?',
          replies: [
            'I am a hard worker who is good at everything',
            'My robotics club needed 40 more people at a bake sale, so I planned a four-week campaign…',
            'There was a project once',
            'I would rather not say',
          ],
          right: 1,
          why: 'It begins with a real situation and a number, and invites the rest of the story. Claims about yourself without a story do not persuade.',
        },
      },
      { say: 'Be honest in the story. Say what you did and what others did. If you missed your goal, say so and say what you learned. Interviewers trust that.' },
      {
        say: 'And keep learning. Read your local reporters daily to see which stories they pick, and offer to run a small campaign for a nonprofit that needs help.',
      },
      { say: 'A free analytics course, your local paper’s style guide, and a student chapter of a communications group, if you have one, are all useful.' },
      {
        explain: {
          ask: 'In your own words: what makes a case study from a small project believable to a stranger?',
          look: ['real', 'numbers', 'honest', 'goal', 'permission'],
          model: 'It names a real goal, shows real numbers against it, includes true samples of the work and admits what did not work. Because it is specific and honest, a stranger can believe it and ask good questions about it.',
        },
      },
      { pause: PAUSE },
      { say: 'You planned, made, checked and finished a real campaign. Keep the pages. You will use them more than you expect.' },
    ],
    recap: [
      'Close the project with specific thank-yous and a one-page report within a week, and say it plainly if you missed the goal.',
      'A case study has five parts: the problem, the audience, what you did, the result against the goal, and what you would change.',
      'A résumé line is a strong verb, what you did and a true number. A 60-second story follows situation, task, action, result.',
      'Keep learning: read local reporters, take a free analytics course, and offer to help a real nonprofit.',
    ],
    words: [
      { term: 'case study', means: 'a short account of a project: the problem, what you did and the result' },
      { term: 'portfolio', means: 'a collection of your work samples shown to employers or clients' },
      { term: 'résumé line', means: 'a short bullet that names what you did and the result, usually with a number' },
      { term: 'STAR story', means: 'an interview answer told as situation, task, action and result' },
    ],
    homework: {
      deed: 'Project step 4: finish it, report it and make it showable',
      how: '1. Send two short, specific thank-you messages (to the person in charge and one helper). 2. Write the one-page results report: goal and result first, then drivers, what you cannot prove and what you recommend, and send it to the person in charge. 3. Write the five-part case study on one page and attach two sample pieces (check that no private details show and that the group agrees to be named). 4. Write one résumé line and a 60-second story, and say the story aloud once while you record it. Keep everything in one folder.',
      link: 'https://www.prsa.org/',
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
  {
    ask: "A club president says, \"We need to get the word out about our car wash.\" What should you do first?",
    replies: [
      "Open an account on every social platform",
      "Design a logo",
      "Ask what people should do, by when, and how you will know it happened",
      "Write a long news release",
    ],
    right: 2,
    why: "Those three answers become the objective. Without them, nothing can be planned or measured, and any tactic is a guess.",
  },
  {
    ask: "A survey share rose from 40% to 55% after a campaign. Which statement is correct?",
    replies: [
      "It rose 15 percentage points, which is also about a 38 percent increase",
      "It rose 15 percent, and that is the only correct way to say it",
      "It rose 55 percentage points",
      "It rose 1.5 percentage points",
    ],
    right: 0,
    why: "55 − 40 = 15 points. Relative to the starting 40, that is 15 ÷ 40, about a 37.5 percent increase. Say which one you mean.",
  },
  {
    ask: "Your draft release says the fair is \"next Friday.\" Why fix this before sending?",
    replies: [
      "It is too casual for a reporter",
      "Reporters ignore every day of the week",
      "Only dates with a year are allowed",
      "A relative date goes stale when the release is read later, so give the weekday and date",
    ],
    right: 3,
    why: "\"Next Friday\" points at the wrong day once the release is read or filed later. A weekday plus a date cannot be misread.",
  },
  {
    ask: "You pitched a reporter three working days ago and got no reply. What is the best next step?",
    replies: [
      "Send the full release again in capital letters",
      "Reply on the same thread with one short note and one new reason to care, then stop",
      "Call every reporter at the paper",
      "Post about the reporter’s silence online",
    ],
    right: 1,
    why: "One polite follow-up with something new is normal and effective. Repeated, loud or public pressure damages the relationship.",
  },
  {
    ask: "Email brought 400 visits and 20 sign-ups. Social posts brought 1,000 visits and 25 sign-ups. Which statement is right?",
    replies: [
      "Social did better, since it had more visits",
      "Both did the same, since both had sign-ups",
      "Email converted better: 5% of visits, against 2.5% for social",
      "Email converted 20 and social 25, so social won",
    ],
    right: 2,
    why: "20 ÷ 400 = 5% and 25 ÷ 1,000 = 2.5%. Compare channels by rate, because more visits is not the same as more results.",
  },
  {
    ask: "A reporter on deadline asks, \"Is it true your director is leaving?\" You do not know. What do you say?",
    replies: [
      "No, that is a rumor",
      "Yes, but keep it off the record",
      "Nothing at all, and hang up",
      "I cannot speak to staffing. I can tell you about the event, and the director’s office can answer that",
    ],
    right: 3,
    why: "You do not deny or confirm what you do not know. You point to the right person and steer back to what you can say truthfully.",
  },
  {
    ask: "Your group’s page gets two comments: one is a link to a scam site, the other is an honest complaint about prices. What does a sound policy do?",
    replies: [
      "Removes the scam link, and keeps and answers the honest complaint",
      "Removes both, since both are negative",
      "Keeps both, since all comments are free speech",
      "Replies to the scam and deletes the complaint",
    ],
    right: 0,
    why: "Spam and scams are removed. Honest criticism stays and gets a calm, factual reply, because deleting it looks like fear.",
  },
  {
    ask: "The goal was 300 visitors and 262 came. Which line belongs at the top of the board report?",
    replies: [
      "We came close, so it was a success",
      "Visitors totaled 262 against a goal of 300, so we missed; here is what we will change",
      "Many people visited and they enjoyed it",
      "Social media performed strongly",
    ],
    right: 1,
    why: "It answers \"did it work?\" first, with the number and the goal, and turns to a plan. Softening a miss costs trust later.",
  },
  {
    ask: "Midway through your project, you want to change the flyer, the post times and the date. What is the better approach?",
    replies: [
      "Change one thing, then check the effect before changing the next",
      "Change all three, since more changes mean faster improvement",
      "Change nothing, because every plan is final",
      "Change all three and say the old plan was wrong",
    ],
    right: 0,
    why: "If you change several things at once, you cannot tell which one helped or hurt. One change at a time teaches you something.",
  },
  {
    ask: "Which résumé line best describes a real campaign you ran?",
    replies: [
      "Responsible for helping with publicity",
      "Worked on social media for a club",
      "Participated in various communication efforts",
      "Planned a four-week campaign for a club event and raised attendance from 31 to 47 guests",
    ],
    right: 3,
    why: "It starts with a strong verb, says what was done and ends with true numbers. The others are vague and give an employer nothing to check.",
  },
];
