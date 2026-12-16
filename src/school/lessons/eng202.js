// ENG 202 — Writing for Work. Professor Iris Vale, the Rose Room (upstairs).
// After ENG 101: the writing of a working day. The professional email
// (subject lines, the ask up front, brevity, tone); memos and short reports
// (the bottom line up front); the proposal; the résumé and cover letter
// (bullets with results and numbers); and persuasive copy — a property
// listing and a short pitch, honest and within fair housing rules.
//
// The people, companies, buildings and figures in the examples are made up
// (phone numbers use 555-01xx, which is set aside for fiction); the methods
// are real and meant to be used the same day.
//
// Writing exercises are `code` steps of kind 'write': judged on the text he
// writes (words, sentences, paragraphs, uses, lacks, count), with a `review`
// for the AI professor's reading. Shape: see ./index.js.

const lines = (...rows) => rows.join('\n');
const para = (...rows) => rows.join('\n\n');

const PAUSE = 'Questions so far? Ask me anything — hold V to talk, or type it.';

// A day or a deadline: by / before / until / on / this / next + a day, a
// week, a month, a date or a time (by Friday, before the 15th, this week).
const WHEN = '\\b(by|before|until|on|this|next)\\s+(the\\s+)?(mon|tue|wed|thu|fri|sat|sun|today|tonight|tomorrow|end of|week|month|noon|[0-9]|jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)';
// A Subject: line with something on it (on that one line).
const SUBJECT = '^\\s*Subject:[ \\t]*\\S[^\\n]{9,}';
// Warm-up lines and apologies that cost the reader time.
const WARMUP = '(hope this (email|message|note) finds you|sorry to bother|just wanted to|I was wondering if maybe|I am writing to inform)';

export const ENG202 = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'eng202-1',
    title: 'The Professional Email',
    minutes: 14,
    goals: [
      'Write a subject line that says what the email is and what you need',
      'Put the ask up front, with a deadline',
      'Keep it short, and the tone warm and direct',
    ],
    steps: [
      {
        say: "Welcome to the Rose Room, and to ENG 202. I'm Professor Vale. I wrote for magazines, then for businesses — and businesses paid better.",
        board: {
          title: 'ENG 202 · Lesson 1: The Professional Email',
          lines: [
            'Readers are busy: write for a skim',
            'A subject line that says what you need',
            'The ask up front, with a deadline',
            'Short, warm, direct',
          ],
        },
      },
      { say: "This class is the writing you'll do every working day: emails, memos, proposals, résumés, and words that sell." },
      { say: "We start with email, because you'll write thousands. Get it right and people answer faster — and think better of you." },
      {
        say: 'Start with the reader. They get dozens of emails a day, and they skim most of them, often on a phone, between other things.',
        board: {
          title: 'Write for the skim',
          lines: [
            'Many emails are read on a phone, in seconds',
            'The subject line decides if it gets opened',
            'The first two lines decide if it gets answered',
            'Everything after is for the reader who wants details',
          ],
        },
      },
      { say: 'So the subject line and the first two lines do almost all the work. Write them as if nothing else will be read.' },
      {
        say: 'Subject lines first. Vague ones get ignored, or buried under the ones that say something.',
        board: {
          title: 'Subject lines',
          lines: [
            'Say the topic AND what you need',
            'Vague: Question',
            'Better: Lease renewal for Unit 4B — need terms by Friday',
            'Labels help: Request:, FYI:, Action needed:',
            'Write the subject last, once you know what you are asking',
          ],
        },
      },
      { say: 'A good subject line gives the topic and the ask. If they read only that, they should know whether to open it now.' },
      {
        check: {
          ask: 'Which subject line is best?',
          replies: [
            'Hi!',
            'Quick question',
            "Request: Can we move Tuesday's site visit to Thursday?",
            'Following up',
          ],
          right: 2,
          why: 'It names the topic and the ask, so she can answer from the inbox. "Hi", "Quick question" and "Following up" could be anything, so they wait.',
        },
      },
      {
        say: 'Next, the ask goes first. School taught you to build up to your point. Work wants the point first.',
        board: {
          title: 'Ask first, then explain',
          lines: [
            '1. Greeting: Hi Ms. Park,',
            '2. The ask, with a deadline, in the first line or two',
            '3. Only the context they need, briefly',
            '4. A clear close: thanks, and the next step',
            '5. Sign-off and your name',
          ],
        },
      },
      {
        say: "Here's a typical email that buries its ask.",
        board: {
          title: 'The buried ask',
          code: lines(
            'Hi Ms. Park,',
            '',
            'I hope this email finds you well! I wanted',
            'to reach out because I have been thinking',
            'about my lease, which ends in June, and I',
            'was wondering, if it is not too much',
            'trouble, whether there might be a chance',
            'to talk about renewing it at some point?',
          ),
        },
      },
      {
        say: "Six lines in, and she still doesn't know what to do, or by when. Now the same email, ask first.",
        board: {
          title: 'The ask first',
          code: lines(
            'Subject: Lease renewal, Unit 4B: terms?',
            '',
            'Hi Ms. Park,',
            '',
            'Could you send me the renewal terms for',
            'Unit 4B by May 16? My lease ends June 30,',
            'and I would like to stay another year.',
            '',
            'Thanks so much,',
            'Jordan Lee',
          ),
        },
      },
      { say: "One request, one date, one reason. She can answer it in a minute. That's what gets replies." },
      { say: 'One email, one topic. Two unrelated asks? Send two emails, each with its own subject. They get answered and filed separately.' },
      {
        check: {
          ask: 'Where should the ask go in a work email?',
          replies: [
            'In the first line or two',
            'At the end, after all the context',
            'In the subject line only',
            'In a P.S.',
          ],
          right: 0,
          why: 'Put it first, with a deadline, so a reader who skims still sees it. Context comes after, for anyone who needs it.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Now, length. Short emails get read. Long ones get saved for later, and later never comes.',
        board: {
          title: 'Keep it short',
          lines: [
            'Aim for five sentences or fewer when you can',
            'Short paragraphs: one to three lines each',
            'Many details? Use a short numbered list',
            'Cut the warm-up: "I hope this email finds you well"',
            'Cut hedges: "just", "I was wondering if maybe"',
          ],
        },
      },
      { say: "Cut the warm-up line, and cut 'just' and 'I was wondering if maybe'. They make you sound unsure, and they cost the reader time." },
      {
        say: 'Tone. Warm and direct is the goal. Not cold, and not begging.',
        board: {
          title: 'Tone',
          lines: [
            'Polite: please, thank you, their name spelled right',
            'Direct: say what you need, plainly',
            'No apology for asking: drop "sorry to bother you"',
            'Careful with jokes, sarcasm and ALL CAPS',
            'Read it as the reader, on a bad day. Still fine?',
          ],
        },
      },
      { say: "Say please and thank you. Spell their name right. But don't apologize for asking. Asking is your job, and answering is theirs." },
      { say: "Sarcasm and anger don't survive email. If you're upset, write it, save it as a draft, and read it again in an hour." },
      {
        check: {
          ask: 'Which line sounds warm and direct?',
          replies: [
            'Sorry to bother you, but I was just wondering if maybe you had the file?',
            'Could you send me the March rent roll by Thursday? Thank you!',
            'SEND THE FILE.',
            'Per my last email, I still need the file.',
          ],
          right: 1,
          why: 'A clear ask, a date and a thank-you. The first hedges and apologizes, the third shouts, and the fourth reads like a scolding.',
        },
      },
      { say: "Last, the close. End with what happens next: what you'll do, or what you need. Then a simple sign-off: Thanks, or Best, and your name." },
      { say: "Before you send, check four things: their name, the dates, the attachment you promised, and who's on reply-all. They cause most email trouble." },
      {
        note: {
          prompt: 'In your own words: what makes a work email get a fast answer?',
          example: 'A subject line with the topic and the ask. The ask in the first line or two, with a date. Short. Polite, but no apologizing. A clear next step.',
        },
      },
      {
        code: {
          title: 'Fix the Buried Ask',
          kind: 'write',
          prompt: para(
            'Rewrite this email so it gets a fast answer. Keep the first line as `Subject:` and make it name the topic and the ask. Then a greeting, the ask with a deadline in the first sentence or two, one or two sentences of context, and a thank-you with your name.',
            'Cut the warm-up and the apology.',
          ),
          starter: lines(
            'Subject: Question',
            '',
            'Hi Mr. Diaz,',
            '',
            'I hope this email finds you well! I just wanted to reach out because I have been noticing that the parking lot lights by Building C have not been working for a while, and I was wondering if maybe, when you have a moment, someone might be able to take a look at them at some point? Sorry to bother you with this.',
            '',
            'Thanks,',
            'Sam',
          ),
          tests: [
            { name: 'starts with a Subject: line that says something', uses: SUBJECT },
            { name: 'the subject is not vague (not just "Question")', lacks: '^\\s*Subject:\\s*(question|quick question|hi|hello|following up|checking in)\\W*$', flags: 'im' },
            { name: 'gives a deadline (by Friday, before the 15th...)', uses: WHEN, flags: 'i' },
            { name: 'makes a clear ask', uses: '\\?|\\bplease\\b|\\bcould you\\b|\\bcan you\\b|\\bwould you\\b', flags: 'i' },
            { name: 'no warm-up lines or apologies', lacks: WARMUP, flags: 'i' },
            { name: 'between 25 and 110 words', words: [25, 110] },
          ],
          hints: [
            'Start with the subject: Subject: Request: fix the lot lights by Building C',
            'Make the first sentence the ask, with a day: Could someone repair ... by Friday?',
            'Then one sentence of why it matters — how long they have been out, who is affected — and Thank you, Sam.',
          ],
          solution: lines(
            'Subject: Request: Fix the parking lot lights by Building C',
            '',
            'Hi Mr. Diaz,',
            '',
            'Could someone repair the parking lot lights by Building C by Friday? They have been out for about two weeks, and the lot is very dark when tenants leave in the evening.',
            '',
            'Thank you,',
            'Sam',
          ),
          review: 'A strong rewrite has a specific subject line naming the problem and the request, opens the body with a polite, direct ask that includes a deadline, gives one or two sentences of useful context (how long, why it matters), drops the warm-up and the apology, and closes with thanks and a name.',
          after: 'Half the length, and he can answer it in ten seconds. That one habit will change how people respond to you.',
        },
      },
      {
        code: {
          title: 'An Email You Really Need to Send',
          kind: 'write',
          prompt: para(
            'Now write a real email you need to send this week — to a professor, a boss, a landlord, a client. A subject line that names the topic and the ask, then the ask with a deadline up front, short context, and a clear next step.',
            'When it passes, copy it into your own email and send it.',
          ),
          starter: lines('Subject: ', '', 'Hi ,', '', ''),
          tests: [
            { name: 'starts with a Subject: line that says something', uses: SUBJECT },
            { name: 'gives a day or a deadline', uses: WHEN, flags: 'i' },
            { name: 'makes a clear ask', uses: '\\?|\\bplease\\b|\\bcould you\\b|\\bcan you\\b|\\bwould you\\b|\\bcould I\\b|\\bcan I\\b|\\bmay I\\b', flags: 'i' },
            { name: 'no warm-up lines or apologies', lacks: WARMUP, flags: 'i' },
            { name: 'between 25 and 150 words', words: [25, 150] },
          ],
          hints: [
            'Who do you owe an email, or need something from? Start there.',
            'Subject: the topic plus the ask. Office hours request: help with my research question.',
            'First sentence: Could I ... by Thursday? Then why, in a sentence. Then what you will do or bring, and thanks.',
          ],
          solution: lines(
            'Subject: Office hours request: help narrowing my research question',
            '',
            'Hi Professor Chen,',
            '',
            'Could I meet with you during office hours on Wednesday or Thursday? I would like help narrowing my research question before the proposal is due on Friday.',
            '',
            'I will bring my draft question and two sources. Thank you!',
            '',
            'Best,',
            'Alex',
          ),
          review: 'A strong email has a subject line naming the topic and the request, puts the ask and a deadline in the first sentence or two, gives only the context the reader needs, says what happens next, and sounds polite and confident — no warm-up, no apology for asking.',
          after: 'Now send it, in real life. Watch how fast it comes back.',
        },
      },
      {
        explain: {
          ask: 'Explain to a new coworker why the ask belongs at the top of an email, not the bottom.',
          look: ['busy', 'skim', 'first', 'deadline', 'reply'],
          model: 'People are busy and skim, often on a phone, reading only the first lines. If the ask and the deadline are at the top, they know right away what you need and can answer fast. The context can follow for anyone who wants it.',
        },
      },
      { say: 'Good. Next time: the memo and the short report. Same rule, bigger documents — the bottom line goes up front.' },
    ],
    recap: [
      'Write for a skim: the subject line and the first two lines do most of the work.',
      'A good subject line names the topic and the ask.',
      'Put the ask first, with a deadline. One email, one topic.',
      'Keep it short: cut warm-ups, hedges and apologies.',
      'Warm and direct. Check names, dates, attachments and reply-all before you send.',
    ],
    words: [
      { term: 'subject line', means: 'The line an email is filed and judged by. It should name the topic and what you need.' },
      { term: 'the ask', means: 'The one thing you want the reader to do, said plainly — with a deadline.' },
      { term: 'hedge', means: 'A word that weakens a request: just, maybe, I was wondering if.' },
      { term: 'tone', means: 'How your writing sounds to the reader: warm, cold, unsure, pushy.' },
      { term: 'sign-off', means: 'The closing word before your name: Thanks, Best, Thank you.' },
      { term: 'reply-all', means: 'Answering everyone on an email. Check who is on it before you do.' },
    ],
    homework: {
      deed: 'Rewrite three of my sent emails with the ask up front',
      how: lines(
        '1. Open your Sent folder. Pick three emails that took a long time to get answered — or never were.',
        '2. For each, rewrite the subject line: the topic plus what you needed.',
        '3. Move the ask to the first sentence, and add a date.',
        "4. Cut every warm-up line, every 'just', every 'sorry to bother you'.",
        '5. Count the words before and after.',
        '6. Use the new pattern on the next real email you send, and notice how fast the answer comes.',
      ),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'eng202-2',
    title: 'Memos and Short Reports',
    minutes: 14,
    goals: [
      'Put the bottom line up front (BLUF)',
      'Lay out a memo: header, bottom line, background, details, next steps',
      'Write a short report a busy reader can skim',
    ],
    steps: [
      {
        say: 'Welcome back. Last time, emails. Today, their bigger cousins: the memo and the short report.',
        board: {
          title: 'ENG 202 · Lesson 2: Memos and Short Reports',
          lines: [
            'BLUF: the bottom line up front',
            'The shape of a memo',
            'Headings and bullets for skimmers',
            'The executive summary',
            'Plain words, active verbs',
          ],
        },
      },
      { say: 'One rule runs both. The military calls it BLUF: bottom line up front. In business, the same idea puts an executive summary at the top of every report.' },
      {
        say: 'Your reader wants the answer first. Then, if they need it, the reasons. Then the details.',
        board: {
          title: 'BLUF',
          lines: [
            '1. The bottom line: your conclusion, or the decision needed',
            '2. The key reasons or facts behind it',
            '3. The details and data, for those who want them',
            'Like a news story: most important first',
            'If they stop reading early, they still got the point',
          ],
        },
      },
      { say: 'Newspapers write this way too. They call it the inverted pyramid: most important first, so a reader can stop anywhere and still have the main thing.' },
      { say: "School essays build up to a conclusion. Work reports start with it. That flip is the biggest change you'll make." },
      {
        check: {
          ask: 'Your manager asked whether to renew a cleaning contract. What goes in your first sentence?',
          replies: [
            'The history of the contract since 2019',
            "Your recommendation — renew it or don't — and the main reason",
            'A list of every cleaning company in town',
            'Thanks for the chance to look into it',
          ],
          right: 1,
          why: 'BLUF: the decision first, with its main reason. The history and the options come after, for anyone who wants them.',
        },
      },
      {
        say: "Now the memo's shape. A memo is internal — to your team, your boss, your company.",
        board: {
          title: 'A memo',
          code: lines(
            'TO:      Leasing team',
            'FROM:    Jordan Lee',
            'DATE:    December 2, 2026',
            'SUBJECT: Renew Acme Cleaning for one year',
            '',
            'Bottom line: ...',
            'Background: ...',
            'Details: ...',
            'Next steps: ...',
          ),
        },
      },
      { say: "The header: to, from, date, subject. The subject works like an email's. Say the point, not just the topic." },
      { say: 'Today most memos travel as emails, or as a short document attached to one. Same shape: the email’s To and Subject lines do the header’s job.' },
      { say: 'Then the bottom line, in a sentence or two. Background, only what they need. The details. Then next steps: who does what, by when.' },
      {
        say: 'Headings and bullets help skimmers find what they need. Use them in anything longer than a few paragraphs.',
        board: {
          title: 'Write for skimmers',
          lines: [
            'Headings that tell: "Costs rise 8% in July", not "Costs"',
            'Bullets for three or more items of the same kind',
            'Short paragraphs: one idea each',
            'Numbers as figures: 8%, $12,400, 3 buildings',
            'Bold the one thing they must not miss',
          ],
        },
      },
      { say: "A heading like 'Costs' makes them read on to find out. A heading like 'Costs rise 8% in July' tells them. Make headings tell." },
      { say: 'Start each bullet the same way — all verbs, or all nouns — so the list reads in step. Writers call that parallel structure.' },
      {
        check: {
          ask: 'Which list of bullets is parallel?',
          replies: [
            'Renew the contract / Cutting costs / The vendor is good',
            'Renew the contract / Cut the hours / Review it in six months',
            'Renew / We should probably cut hours / Review',
          ],
          right: 1,
          why: 'Each bullet starts with a verb and has the same shape. Parallel lists read faster and look more professional.',
        },
      },
      { pause: PAUSE },
      {
        say: 'A short report is a memo with more evidence. Same shape, more proof.',
        board: {
          title: 'A short report',
          lines: [
            'Executive summary: findings and recommendation in 3–5 sentences',
            'Background: why this report exists',
            'Findings: what you found, with numbers and sources',
            'Recommendation: what to do, and what it costs',
            'Next steps: who, what, by when',
          ],
        },
      },
      { say: 'The executive summary is the whole report in miniature. Many readers read only that. Write it last, and put it first.' },
      { say: 'Use a chart or a small table when numbers compare — this year against last, three quotes side by side. Label it, and say in words what it shows.' },
      { say: 'Keep findings and recommendations apart. Findings are what you found, with numbers and sources. Recommendations are what to do about it.' },
      {
        say: "Plain words win. Utilize means use. Going forward means from now on — or nothing at all.",
        board: {
          title: 'Plain and active',
          lines: [
            'utilize → use · in order to → to · at this point in time → now',
            'Passive: Mistakes were made. (By whom?)',
            'Active: Our team missed the deadline.',
            "Passive is fine when the doer doesn't matter",
            "Read it aloud: if you wouldn't say it, rewrite it",
          ],
        },
      },
      { say: "And use the active voice. 'The tenant signed the lease' beats 'The lease was signed by the tenant'. It's shorter, and it says who did it." },
      {
        check: {
          ask: 'Which sentence is plain and active?',
          replies: [
            'It has been determined that utilization of the space is suboptimal.',
            'We found that the space is underused.',
            'A determination of underuse was made.',
          ],
          right: 1,
          why: 'Short words, a clear doer (we) and an active verb (found). The others hide who did what behind long nouns.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what is BLUF, and what goes in a memo, in order?',
          example: 'BLUF = bottom line up front: the answer or decision first. A memo: the header (to, from, date, a subject that says the point), the bottom line, background, details, next steps.',
        },
      },
      {
        code: {
          title: 'BLUF It',
          kind: 'write',
          prompt: para(
            'This memo buries its point. Rewrite it: make the subject say the point, make the first sentence of the body your recommendation, then give the reasons (bullets are fine), and end with a line that starts `Next steps:`.',
            'Keep the key number, $21,000, and keep it under 140 words.',
          ),
          starter: lines(
            'TO: Ms. Rivera',
            'FROM: Sam Ortiz',
            'DATE: December 2, 2026',
            'SUBJECT: Lobby',
            '',
            'As you know, the lobby at 400 Oak Ave was last updated in 2009. Over the past year, several tenants have mentioned that it looks dated, and two prospects said so on tours. I got three quotes for new lighting and paint, ranging from $18,000 to $26,000. The middle quote, from Bright Co., is $21,000 and can be done in three weeks. Given all this, I think we might want to consider moving forward with an update.',
          ),
          tests: [
            { name: 'the subject says the point, not just "Lobby"', lacks: '^\\s*SUBJECT:\\s*Lobby\\s*$', flags: 'im' },
            { name: 'the subject line has some substance', uses: '^\\s*SUBJECT:.{12,}', flags: 'im' },
            { name: 'the first sentence of the body is the recommendation', uses: 'SUBJECT:[^\\n]*\\n\\s*\\n(?:[^.!?]|[.!?](?!\\s))*\\b(recommend\\w*|should|approv\\w*|propos\\w*|let\'s|let us|go ahead|move forward|bottom line)\\b', flags: 'i' },
            { name: 'keeps the key number: $21,000', uses: '\\$21,000' },
            { name: 'ends with a Next steps: line', uses: '^\\s*Next steps?:', flags: 'im' },
            { name: 'no hedging — say what you recommend', lacks: '\\b(might want to consider|I think we might|maybe we could)\\b', flags: 'i' },
            { name: 'between 40 and 140 words', words: [40, 140] },
          ],
          hints: [
            'Change the subject to the point: SUBJECT: Recommend a $21,000 lobby update at 400 Oak Ave',
            'First sentence of the body: I recommend we approve Bright Co.’s $21,000 quote to ...',
            'Then the reasons as bullets (2009, tenants, prospects, the three quotes), and finally: Next steps: with your approval by Friday, I will ...',
          ],
          solution: lines(
            'TO: Ms. Rivera',
            'FROM: Sam Ortiz',
            'DATE: December 2, 2026',
            'SUBJECT: Recommend a $21,000 lobby update at 400 Oak Ave',
            '',
            "I recommend we approve Bright Co.'s $21,000 quote to repaint and relight the lobby at 400 Oak Ave.",
            '',
            'Why:',
            '- The lobby has not been updated since 2009.',
            '- Tenants have called it dated, and two prospects said so on tours.',
            '- Bright Co. is the middle of three quotes ($18,000 to $26,000) and can finish in three weeks.',
            '',
            'Next steps: With your approval by Friday, I will sign the contract and schedule the work for January.',
          ),
          review: 'A strong rewrite has a subject that states the recommendation, opens the body with one clear sentence recommending the $21,000 Bright Co. quote, lists the reasons briefly (the 2009 lobby, tenant and prospect comments, the middle of three quotes, three weeks), and ends with next steps: who does what, by when. No hedging.',
          after: 'She can say yes after one sentence. That is what BLUF buys you.',
        },
      },
      {
        explain: {
          ask: 'Explain to an intern why a work report starts with its conclusion, when a school essay builds up to it.',
          look: ['busy', 'first', 'decision', 'skim', 'bottom line'],
          model: 'At work, readers are busy and need to decide or act. Putting the bottom line first means they get the point even if they stop after one sentence. The reasons and details are there for anyone who wants them.',
        },
      },
      { say: 'Next time: the proposal — a memo that asks for something big. Money, time, or a yes.' },
    ],
    recap: [
      'BLUF: the conclusion or decision first, then the reasons, then the details.',
      'A memo: to, from, date, a subject that says the point; then bottom line, background, details, next steps.',
      'Headings that tell, parallel bullets, short paragraphs, numbers as figures.',
      'The executive summary is written last and read first.',
      'Plain words and the active voice: say who did what.',
    ],
    words: [
      { term: 'BLUF', means: 'Bottom line up front: the conclusion or the decision needed comes first.' },
      { term: 'memo', means: 'A short internal document: a header (to, from, date, subject), then the point and the details.' },
      { term: 'executive summary', means: 'The whole report in a few sentences, placed first. Written last.' },
      { term: 'inverted pyramid', means: "A news writer's structure: the most important information first, details after." },
      { term: 'parallel structure', means: 'Items in a list built the same way — all starting with verbs, for example.' },
      { term: 'active voice', means: 'The doer comes first: "The tenant signed the lease."' },
      { term: 'passive voice', means: 'The doer is hidden or last: "The lease was signed (by the tenant)."' },
      { term: 'findings', means: 'What you found, with the numbers and sources. Kept apart from what you recommend.' },
    ],
    homework: {
      deed: 'Write a one-page BLUF memo about a real decision',
      how: lines(
        '1. Pick a real decision: at work, in a club, at home — a lease, a purchase, a schedule.',
        '2. Header: To, From, Date, and a subject that states your recommendation.',
        '3. First sentence: what you recommend.',
        '4. Three bullets: the reasons. Put a number in at least one.',
        '5. Next steps: who does what, by when.',
        '6. Read only the first sentence. Does it stand alone? If it does, send the memo — or keep it as your template.',
      ),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'eng202-3',
    title: 'The Proposal',
    minutes: 14,
    goals: [
      'Build a proposal: problem, solution, benefits, cost and timeline, the ask',
      "Write from the reader's side: turn features into benefits",
      'Answer doubts before they are raised, and make an exact ask',
    ],
    steps: [
      {
        say: 'Welcome back. Today: the proposal, the document that asks for a yes.',
        board: {
          title: 'ENG 202 · Lesson 3: The Proposal',
          lines: [
            'A proposal asks for a yes: money, time, a contract',
            'Problem, solution, benefits, cost, the ask',
            'Write about what THEY want',
            'Answer the doubts before they ask',
          ],
        },
      },
      { say: "You'll write them for clients, for your boss, for investors, for grants. Even asking a professor for an extension is a tiny proposal." },
      {
        say: "Every proposal answers the reader's questions, in this order.",
        board: {
          title: 'The shape of a proposal',
          lines: [
            '1. The problem: what is wrong, and what it costs them',
            '2. The solution: what you propose, in one sentence',
            '3. The benefits: what they gain — in numbers, if you can',
            '4. Cost, timeline and risks',
            '5. The ask: exactly what you want them to say yes to',
          ],
        },
      },
      { say: "Start with the problem, from the reader's side. If they don't feel the problem, they won't pay for a solution." },
      { say: 'Then the solution in one plain sentence. Then the benefits, the cost and the timeline. Then the ask: the exact yes you need.' },
      {
        check: {
          ask: 'Why start with the problem, not your solution?',
          replies: [
            'The reader has to care about the problem before a fix is worth paying for',
            'It makes the proposal longer',
            'Proposals must start that way by law',
            'So you can hide the cost',
          ],
          right: 0,
          why: 'A solution only has value against a problem the reader feels. Show what doing nothing costs, and your idea becomes the relief.',
        },
      },
      {
        say: 'Now the most important idea in all business writing: write about what the reader wants, not what you want.',
        board: {
          title: 'Their side, not yours',
          lines: [
            'You-focused: I need this project for my portfolio.',
            'Reader-focused: This lowers your power bill every month.',
            'Feature: what it is. Benefit: what it does for them.',
            'Ask "so what?" until the answer is something they want',
          ],
        },
      },
      { say: 'Feature: LED fixtures. Benefit: a smaller power bill, and fewer ladder trips to change bulbs. Owners buy benefits.' },
      { say: "A trick: after every sentence about your idea, ask 'so what?' Keep asking until the answer is something the reader cares about." },
      {
        check: {
          ask: "Which sentence is written from the reader's side?",
          replies: [
            'I have always wanted to manage a project like this.',
            'Our team is very excited about LEDs.',
            'You would spend about $5,600 less on electricity each year.',
            'LEDs are a modern technology.',
          ],
          right: 2,
          why: 'It names a benefit the owner gets, with a number. The others are about the writer, or a feature with no "so what".',
        },
      },
      {
        say: "Numbers make benefits real. Here's a sample with made-up figures: new LED lighting for a parking garage.",
        board: {
          title: 'Show the math (sample numbers)',
          lines: [
            'Cost: $14,000 to replace 120 garage fixtures',
            'Savings: about $5,600 a year in electricity',
            'Payback: $14,000 ÷ $5,600 = 2.5 years',
            'The fixtures last far longer: fewer repair calls',
            'Say where every number came from',
          ],
        },
      },
      { say: 'Payback period: the cost divided by the yearly savings. Owners and investors think this way, so do the math for them.' },
      { say: "And say where each number came from: a vendor's quote, last year's bills. A number with no source invites doubt." },
      { pause: PAUSE },
      {
        say: "Next: answer the doubts before they're raised. It's the counterargument, wearing a suit: say what they'll worry about, and answer it.",
        board: {
          title: 'Answer the doubts',
          lines: [
            'What could go wrong? Say it, and your plan for it',
            'What will it disrupt? Say how you will keep that small',
            'Why now? Say what waiting costs',
            'Why you? Say what you have done before',
          ],
        },
      },
      { say: "If the owner will think, 'Won't the garage be dark during the work?', say it first: the work is done at night, one level at a time." },
      {
        say: 'Then the ask. Be exact: what decision, by when, and what happens next if they say yes.',
        board: {
          title: 'The ask',
          lines: [
            'Vague: Let me know what you think!',
            'Exact: Could you approve the $14,000 by January 15?',
            'Then: If so, work starts February 1 and ends in two weeks.',
          ],
        },
      },
      {
        check: {
          ask: 'Which ask is best?',
          replies: [
            'Let me know your thoughts!',
            'Could you approve the $14,000 by January 15, so work can start February 1?',
            'I hope you will consider this.',
          ],
          right: 1,
          why: 'It names the decision, the amount, the deadline and what happens next. The others leave the reader to guess.',
        },
      },
      { say: 'Short is stronger. Many internal proposals fit on one page. Big ones get an executive summary on top, like a report.' },
      { say: "And send it to the person who can actually say yes. A perfect proposal on the wrong desk goes nowhere." },
      {
        note: {
          prompt: 'In your own words: the five parts of a proposal, and the difference between a feature and a benefit.',
          example: 'Problem, solution, benefits, cost and timeline, the ask. A feature is what it is (LED lights). A benefit is what it does for them (a lower power bill).',
        },
      },
      {
        code: {
          title: 'Features into Benefits',
          kind: 'write',
          prompt: para(
            'Turn these three features into benefits for a building owner. One line each, each starting with a dash. Each line should say what the owner gains.',
            'The features: LED fixtures · motion sensors in the stairwells · a 10-year warranty',
          ),
          starter: lines('- LED fixtures', '- Motion sensors in the stairwells', '- A 10-year warranty'),
          tests: [
            { name: 'three lines, each starting with a dash', count: '^\\s*[-–—•*]\\s*\\S', min: 3, flags: 'm' },
            { name: "speaks to the owner's side (you, your, the owner)", uses: '\\b(you|your|owner|owners)\\b', flags: 'i' },
            { name: 'names gains: savings, fewer costs, safety', count: '\\b(save|saves|saving|savings|lower|less|fewer|cut|cuts|reduce|reduces|nothing|no|safer|safety|longer|protects?|free)\\b', min: 2, flags: 'i' },
            { name: 'between 15 and 90 words', words: [15, 90] },
          ],
          hints: [
            'For each feature, ask: so what? What does the owner get from it?',
            'LEDs: a smaller power bill, fewer bulbs to change. Sensors: no paying to light empty stairs.',
            'The warranty: no repair bills for ten years. Say "you" or "your" to speak to the owner.',
          ],
          solution: lines(
            '- LED fixtures cut your garage lighting bill and need changing far less often.',
            '- Motion sensors keep the stairwells lit only when someone is there, so you stop paying to light empty stairs.',
            '- The 10-year warranty means you pay nothing for repairs for a decade.',
          ),
          review: 'A strong answer turns each feature into what the owner gets: lower power bills and fewer bulb changes (LEDs), not paying to light empty stairwells (sensors), no repair costs for ten years (warranty). Each line speaks to the owner — you, your — and answers "so what?".',
          after: 'Same three things, but now an owner can see the money in each one.',
        },
      },
      {
        code: {
          title: 'A One-Paragraph Proposal',
          kind: 'write',
          prompt: para(
            'Using the sample numbers on the board, write a short proposal to the owner of 400 Oak Ave, Ms. Rivera: the problem, the solution, the benefit with the payback period, one doubt answered, and an exact ask with a date.',
            'Sample numbers: $14,000 to replace 120 old garage fixtures with LEDs; about $5,600 a year saved on electricity; a quote from Bright Co. 90 to 200 words.',
          ),
          starter: lines('Subject: LED proposal', '', 'I think LEDs are good and we should get them.'),
          tests: [
            { name: 'between 90 and 200 words', words: [90, 200] },
            { name: 'gives the cost: $14,000', uses: '\\$14,000' },
            { name: 'gives the payback period', uses: '2\\.5 years|two and a half years|30 months', flags: 'i' },
            { name: 'makes an exact ask for approval', uses: '\\b(could you|would you|please|can you|may we|can we|will you|I ask|I\'m asking|I am asking|I request|I\'d like you to|I would like you to)\\b[^.?!]*\\b(approv\\w*|sign|agree|decide|confirm|green.?light)', flags: 'i' },
            { name: 'gives a deadline', uses: WHEN, flags: 'i' },
            { name: 'speaks to the reader (you, your)', uses: '\\b(you|your)\\b', flags: 'i' },
          ],
          hints: [
            'Start with her problem: what the old fixtures cost her now, and what tenants have noticed.',
            'Then: I propose replacing all 120 with LEDs for $14,000 (Bright Co.’s quote). The savings pay it back in about 2.5 years.',
            'Answer one doubt (the garage during the work), then ask: Could you approve the $14,000 by January 15? If so, work starts February 1.',
          ],
          solution: lines(
            'Subject: Proposal: LED lighting for the 400 Oak Ave garage',
            '',
            'Ms. Rivera,',
            '',
            "The garage at 400 Oak Ave still runs 120 old fluorescent fixtures. They cost you about $5,600 a year more to power than LEDs would, and tenants have reported dark corners. I propose replacing all 120 with LED fixtures for $14,000, based on a quote from Bright Co. The savings would pay back the cost in about 2.5 years, and the new fixtures need far fewer repairs. To keep the garage open, the work would be done at night, one level at a time. Could you approve the $14,000 by January 15? If so, work starts February 1 and ends within two weeks.",
            '',
            'Thank you,',
            'Sam',
          ),
          review: "A strong proposal opens with the owner's problem (what the old fixtures cost, the dark corners), names the solution in one sentence, gives the $14,000 cost and the 2.5-year payback and says where the numbers came from, answers one likely doubt (disruption during the work), and ends with an exact ask: approve $14,000 by a date, and what happens next.",
          after: 'Problem, solution, payback, a doubt answered, an exact ask. That is a proposal an owner can say yes to.',
        },
      },
      {
        explain: {
          ask: 'Explain to a friend starting a business why a proposal should be written about the reader instead of about you.',
          look: ['benefit', 'reader', 'problem', 'so what', 'yes'],
          model: "The reader says yes to what helps them, not to what you want. So frame the problem as theirs, turn every feature into a benefit for them, and show the numbers. Your excitement doesn't sell it — their gain does.",
        },
      },
      { say: 'Next time, the proposal you make for yourself: the résumé and the cover letter.' },
    ],
    recap: [
      'A proposal: the problem, the solution, the benefits, the cost and timeline, the ask.',
      "Write from the reader's side: turn features into benefits by asking \"so what?\"",
      'Show the math and where every number came from. Payback = cost ÷ yearly savings.',
      'Answer the doubts before they are raised.',
      'Make the ask exact: the decision, the amount, the date, and what happens next.',
    ],
    words: [
      { term: 'proposal', means: 'A document that asks for a yes — money, time, a contract — by showing a problem and a solution.' },
      { term: 'feature', means: 'A fact about what you offer: LED fixtures, a 10-year warranty.' },
      { term: 'benefit', means: 'What a feature does for the reader: a lower bill, no repair costs.' },
      { term: 'payback period', means: 'How long savings take to cover a cost: the cost divided by the yearly savings.' },
      { term: 'the ask', means: 'The exact decision you want, by when, and what happens next.' },
    ],
    homework: {
      deed: 'Write a one-page proposal for a change I want at work or school',
      how: lines(
        '1. Pick something real you would like changed: a process at work, a club budget, a schedule, an idea for a family business.',
        "2. Write the problem from the reader's side: what it costs them now.",
        '3. One sentence for your solution.',
        '4. Three benefits: turn each feature into a "so what". Add a number if you can, and where it came from.',
        '5. Name the biggest doubt they will have, and answer it.',
        '6. End with an exact ask and a date. Then decide whether to send it. (Most good ideas die unsent.)',
      ),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'eng202-4',
    title: 'The Résumé and Cover Letter',
    minutes: 15,
    goals: [
      'Write résumé bullets that show results, with true numbers',
      'Tailor a résumé to a job posting',
      'Write a cover letter that tells one story and asks for the interview',
    ],
    steps: [
      {
        say: "Welcome back. Today you're the product. The résumé and the cover letter are your proposal for a job.",
        board: {
          title: 'ENG 202 · Lesson 4: The Résumé and Cover Letter',
          lines: [
            'A résumé is evidence, not a diary',
            'Bullets with results and numbers',
            'Tailor it to each job',
            'A cover letter that tells one story',
          ],
        },
      },
      { say: 'A recruiter may give your résumé only a few seconds at first. So it has to make its case at a glance.' },
      {
        say: 'The shape, for a student or a recent graduate.',
        board: {
          title: 'The shape of a résumé',
          lines: [
            'Name and contact: phone, email, city, LinkedIn',
            'Education: school, degree, expected date; GPA if strong',
            'Experience: jobs and internships — newest first',
            'Projects, leadership, skills',
            "One page while you're early in your career",
          ],
        },
      },
      { say: "One page, newest first, and a simple, clean layout. Many companies read résumés through software before a person ever does." },
      { say: 'That software is called an applicant tracking system. Plain headings, no tables or text boxes, and a standard file help it read you right.' },
      {
        say: 'Now the heart of it: the bullet. Most students list duties. Strong résumés show results.',
        board: {
          title: 'Duty or result?',
          lines: [
            'Duty: Responsible for social media.',
            "Result: Grew the club's Instagram from 300 to 1,200 followers",
            'Formula: action verb + what you did + the result',
            'Add a number wherever it is true',
          ],
        },
      },
      { say: 'A duty says what you were supposed to do. A result says what happened because you did it. Employers hire results.' },
      { say: "Start with a strong verb: led, built, cut, grew, launched, negotiated. Not 'helped with' or 'responsible for'." },
      { say: 'Then a number wherever it is true: how many, how much, how fast, what percent. Numbers stand out in a wall of words.' },
      {
        check: {
          ask: 'Which bullet is strongest?',
          replies: [
            'Responsible for answering phones.',
            'Helped with leasing.',
            'Cut tenant reply time from 2 days to 4 hours across a 40-unit building.',
            'Hard worker and team player.',
          ],
          right: 2,
          why: 'An action, a scope (40 units) and a result with numbers. The others are duties, or claims anyone could make.',
        },
      },
      { say: "No numbers? Show scope or outcome instead: who it served, what changed. And never invent a number. It can be checked, and it should be." },
      {
        code: {
          title: 'Duties into Results',
          kind: 'write',
          prompt: para(
            'Rewrite these three duty bullets as result bullets. Start each with a strong verb, and put a number in at least two of them.',
            'For practice you may invent reasonable details. On your real résumé, only true ones.',
          ),
          starter: lines(
            '- Responsible for social media for the business club',
            '- Helped with an open house for a property',
            '- Worked the register at a coffee shop',
          ),
          tests: [
            { name: 'three bullets', count: '^\\s*[-–—•*]\\s*\\S', min: 3, flags: 'm' },
            { name: 'no duty words: responsible for, helped with, worked the', lacks: '\\b(responsible for|helped with|helped out|worked the|duties included|in charge of)\\b', flags: 'i' },
            { name: 'a number in at least two bullets', count: '^\\s*[-–—•*][^\\n]*\\d', min: 2, flags: 'm' },
            { name: 'between 20 and 100 words', words: [20, 100] },
          ],
          hints: [
            'Begin each with a verb in the past tense: Grew, Planned, Served, Trained, Organized.',
            'Ask of each: what happened because I did it? More followers? Visitors? Leases? Customers served?',
            '- Planned an open house for a 12-unit building that drew 45 visitors and led to 3 signed leases',
          ],
          solution: lines(
            "- Grew the business club's Instagram from 300 to 1,100 followers in one semester with a weekly posting plan",
            '- Planned an open house for a 12-unit building that drew 45 visitors and led to 3 signed leases',
            '- Served about 200 customers a shift at a busy campus coffee shop and trained 4 new baristas',
          ),
          review: 'Each bullet should start with a strong past-tense action verb, say what was done and for whom, and end in a result — with a number in at least two (followers, visitors, leases, customers, people trained). No "responsible for" or "helped with". On a real résumé, every number must be true.',
          after: 'Same three jobs. Now a recruiter can see what you got done.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Next: tailor it. One résumé sent to every job is a résumé for no job.',
        board: {
          title: 'Tailor it',
          lines: [
            'Read the posting; underline the skills it repeats',
            'Use its words where they are true of you: "financial modeling"',
            'Move your most relevant bullets to the top',
            'Screening software looks for those words — so do people',
            'Ten minutes a job. Worth it.',
          ],
        },
      },
      { say: "Underline the skills the posting repeats. Where they're honestly true of you, use its exact words. The software and the person both look for them." },
      {
        check: {
          ask: "A posting asks for 'Excel' and 'market research'. You did both in a class project. What do you do?",
          replies: [
            'Leave it off — it was only a class',
            'Add a project bullet that uses those words, with a result',
            'Copy the whole posting into your résumé',
            'Write "skilled in everything"',
          ],
          right: 1,
          why: 'Class projects count. Name the skills in their words, truthfully, and show what you produced.',
        },
      },
      {
        say: "Now the cover letter. Not every job asks for one. When one does, it's your chance to be a person, not a list.",
        board: {
          title: 'The cover letter',
          lines: [
            'To a person by name, if you can find one',
            'Open: the role, and a hook — why you, why them',
            'Middle: one or two stories that match what they need',
            'Close: the ask — a conversation — and thanks',
            'Under one page: about 250 to 400 words',
          ],
        },
      },
      { say: "Don't open with 'My name is' or 'I am writing to apply'. They know. Open with why you and this company fit." },
      { say: 'Then one story that proves it: the situation, what you did, the result. Not your whole résumé again. One strong example.' },
      { say: "Close with the ask: you'd welcome a conversation about the role. Thank them. Then proofread twice. A typo in the company's name ends it." },
      {
        check: {
          ask: 'Which cover letter opening is strongest?',
          replies: [
            'My name is Alex and I am writing to apply for the job.',
            'I grew up around commercial real estate, and your analyst role is where I want to start.',
            'To whom it may concern, I want a job.',
            'I am a hard-working, passionate team player.',
          ],
          right: 1,
          why: 'It says why this person fits this role, in a way only they could write. The others are generic, or say nothing at all.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what turns a résumé bullet from a duty into a result?',
          example: 'Start with an action verb, say what I did and for whom, and end with what happened — with a true number. "Cut reply time from 2 days to 4 hours", not "responsible for phones".',
        },
      },
      {
        code: {
          title: "The Cover Letter's Opening",
          kind: 'write',
          prompt: para(
            "Write the opening of a cover letter for a job you would really want: a greeting, then a paragraph of two to four sentences. Name the role and the company, and give a hook about why you fit.",
            'Don\'t start with "My name is" or "I am writing to", and skip "To whom it may concern".',
          ),
          starter: lines('To whom it may concern,', '', 'My name is ___ and I am writing to apply for the job.'),
          tests: [
            { name: 'two to five sentences, greeting included', sentences: [2, 5] },
            { name: 'does not open with "My name is" or "I am writing to"', lacks: '(^|\\n)\\s*(My name is|I am writing to|I\'m writing to)', flags: 'i' },
            { name: 'no "To whom it may concern"', lacks: 'to whom it may concern', flags: 'i' },
            { name: 'names the role', uses: '\\b(role|position|internship|job|analyst|assistant|associate|intern|opening)\\b', flags: 'i' },
            { name: 'between 30 and 130 words', words: [30, 130] },
          ],
          hints: [
            'Find a name: the hiring manager, or the team lead. Dear Ms. Grant,',
            'Your hook: what true thing about you makes this job a natural fit? A family business, a project, a reason you care.',
            'Then one sentence of proof: something you did that matches what they need.',
          ],
          solution: lines(
            'Dear Ms. Grant,',
            '',
            "I grew up hearing my family talk about cap rates at dinner, so when I saw Harbor Point Realty's opening for a summer analyst intern, I knew where I wanted to spend my summer. This semester I built a comps spreadsheet of 30 local retail sales for my finance class, and I would love to do that work on your team.",
          ),
          review: 'A strong opening names the role and the company and gives a specific, true hook — why this person fits this company — in a voice only they could write, then a quick piece of proof. It avoids "My name is", "I am writing to apply", "To whom it may concern" and generic claims like "hard-working team player".',
          after: 'They will read the next paragraph. That is the whole job of an opening.',
        },
      },
      {
        explain: {
          ask: 'Explain to a friend why tailoring a résumé to each job is worth ten minutes.',
          look: ['posting', 'words', 'software', 'relevant', 'top'],
          model: "Recruiters, and the software that screens résumés, both look for the skills the posting names. Using its words where they're true of you, and moving your most relevant bullets to the top, shows you're a match in the few seconds they spend.",
        },
      },
      { say: 'Next time is the last lesson: words that sell. A property listing, and a pitch.' },
    ],
    recap: [
      'A résumé is evidence: one page, newest first, clean and simple.',
      'Bullets: action verb + what you did + the result, with a true number.',
      'Tailor each résumé to the posting, in its own words — truthfully.',
      'A cover letter: a hook, one story that fits their needs, and the ask.',
      'Proofread every name and number. Twice.',
    ],
    words: [
      { term: 'résumé', means: 'A one-page summary of your education, experience and skills — evidence that you can do the job.' },
      { term: 'action verb', means: 'A strong verb that starts a bullet: led, built, cut, grew, launched.' },
      { term: 'result bullet', means: 'A bullet that says what happened because of your work, ideally with a number.' },
      { term: 'applicant tracking system', means: 'Software many employers use to collect and screen résumés (often called an ATS).' },
      { term: 'tailoring', means: 'Adjusting a résumé to one posting: its words, its priorities — always truthfully.' },
      { term: 'cover letter', means: 'A one-page letter that connects you to one job: a hook, a story, and an ask.' },
      { term: 'hook', means: 'An opening line that gives the reader a reason to keep reading.' },
    ],
    homework: {
      deed: 'Rewrite my résumé bullets as results, tailored to one real job',
      how: lines(
        '1. Open your résumé, or start one: a blank document is fine.',
        "2. Find one real posting you'd want — an internship or a job. Underline the skills it repeats.",
        '3. Rewrite every bullet: action verb + what you did + the result. Add true numbers wherever you can.',
        "4. Use the posting's words where they are true of you. Move the bullets that match best to the top.",
        '5. Fit it on one page.',
        "6. Ask your school's career center to look it over. It's free, and they see hundreds.",
      ),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'eng202-5',
    title: 'Words That Sell',
    minutes: 15,
    goals: [
      'Write for one specific buyer, and turn features into benefits',
      'Write a property listing that is specific, honest and fair',
      'Give a short pitch: problem, solution, proof, the ask',
    ],
    steps: [
      {
        say: 'Welcome to the last lesson of ENG 202. Today: words that sell. A listing, a pitch, a line on a website.',
        board: {
          title: 'ENG 202 · Lesson 5: Words That Sell',
          lines: [
            'Know exactly who you are selling to',
            'Specific beats impressive',
            'Features into benefits',
            'A listing that sells — honestly',
            'A pitch in under a minute',
          ],
        },
      },
      { say: "Selling with words isn't tricking people. It's helping the right buyer see, fast, why this is right for them." },
      {
        say: 'First question, always: who exactly is reading? A warehouse listing speaks to a logistics manager, not a poet.',
        board: {
          title: 'Who is buying?',
          lines: [
            'A small manufacturer: power, loading docks, clear height',
            'A restaurant: foot traffic, parking, a kitchen hood',
            'An investor: the numbers — rent, occupancy, cap rate',
            'Write for one reader. The right ones will see themselves.',
          ],
        },
      },
      { say: 'Each buyer checks different things first. Lead with what your reader checks first.' },
      {
        say: "Second: specific beats impressive. 'Great location' means nothing, because everyone says it.",
        board: {
          title: 'Specific beats impressive',
          lines: [
            'Vague: Great location, lots of space, must see!',
            'Specific: Two blocks from the I-35 on-ramp.',
            'Specific: 24-foot clear height, 3 dock-high doors.',
            'Specific: About 9,000 cars a day pass the front door.',
            'One true detail beats three adjectives',
          ],
        },
      },
      { say: "'Two blocks from the highway' tells a trucking company something real. Adjectives like amazing and stunning, readers skip." },
      {
        check: {
          ask: 'Which line sells a retail space best?',
          replies: [
            'Amazing opportunity in a fantastic location!',
            "Corner unit with 40 feet of windows facing Main Street's busiest block.",
            'You have to see it to believe it.',
            'Perfect for any business!',
          ],
          right: 1,
          why: 'It is specific and visual, and it names what a shop cares about most: being seen. The others are words every listing uses.',
        },
      },
      { say: "Third, features into benefits — the 'so what?' from the proposal lesson. 24-foot ceilings? Room to stack pallets higher: more stock, same rent." },
      {
        say: 'A classic plan for persuasive copy has four steps, known as AIDA.',
        board: {
          title: 'AIDA',
          lines: [
            "Attention: a headline that names the reader's want",
            'Interest: the key facts they check first',
            'Desire: the benefits, so they picture themselves there',
            'Action: exactly what to do next, and how',
          ],
        },
      },
      { say: 'Attention, the headline. Interest, the facts. Desire, the benefits. Action: call, tour, apply — and how to reach you.' },
      {
        say: 'Now honesty, which is also the law. Every fact in a listing must be true and checkable. Overstating can mean legal trouble.',
        board: {
          title: 'Honest and fair',
          lines: [
            'Every number true: square feet from the records, not a guess',
            'Homes and apartments: describe the property, not the people',
            'Avoid: "perfect for young couples", "no kids", "Christian area"',
            'Instead: "two bedrooms", "near a park", "fenced yard"',
            'When unsure, ask your broker or a lawyer',
          ],
        },
      },
      { say: 'For homes and apartments, the federal Fair Housing Act bans ads that prefer or exclude people by race, religion, family status and more.' },
      { say: "So describe the property, never who should live there. 'Two bedrooms near a park' tells the same family what they need, and breaks no rule." },
      {
        check: {
          ask: 'Which apartment listing line is fair and still useful?',
          replies: [
            'Perfect for a young professional couple',
            'No children, please',
            'Two bedrooms, a fenced yard, a block from Lincoln Park',
          ],
          right: 2,
          why: "It describes the property and what is near it. The other two say who should — or shouldn't — live there, which fair housing rules forbid.",
        },
      },
      { pause: PAUSE },
      {
        say: "Here's a commercial listing built with all of it. The property is made up.",
        board: {
          title: 'A listing',
          code: lines(
            'FLEX INDUSTRIAL — 12,000 SF NEAR I-35',
            '',
            '12,000 SF warehouse with 1,500 SF of office.',
            '24-ft clear height, 3 dock-high doors and 1',
            'drive-in door. Zoned light industrial.',
            'Two blocks from the I-35 on-ramp: trucks reach',
            'downtown in 15 minutes.',
            '',
            'Call Jordan Lee at 555-0142 to tour.',
          ),
        },
      },
      { say: 'The headline gives the type, the size and the big selling point. Then the facts the buyer checks first. Then a benefit. Then how to act.' },
      {
        code: {
          title: 'Write a Listing',
          kind: 'write',
          prompt: para(
            'Write a listing for this made-up retail space, aimed at a café or small shop owner. Put a headline on the first line, then the facts, at least one benefit, and a call to action that says how to reach you. 60 to 150 words.',
            'The space: a 1,800 SF corner unit · 40 feet of windows on Main Street · about 9,000 cars a day pass it · 12 parking spaces · a former bakery, with its grease trap still in place · $28 per SF per year',
          ),
          starter: 'Amazing retail space! Must see! Perfect for young couples starting a business. Great location!',
          tests: [
            { name: 'a headline on its own first line', uses: '^[^\\n]{5,80}\\n' },
            { name: 'gives the size: 1,800 SF', uses: '1,800|1800' },
            { name: 'no empty adjectives (amazing, stunning, must see)', lacks: "\\b(amazing|stunning|must see|won't last|fantastic|incredible|great location)\\b", flags: 'i' },
            { name: 'describes the space, not the people', lacks: '\\b(perfect for (young|couples?|families|singles|professionals)|no (kids|children))\\b', flags: 'i' },
            { name: 'ends with a call to action', uses: '\\b(call|email|text|contact|tour|schedule|visit)\\b', flags: 'i' },
            { name: 'between 60 and 150 words', words: [60, 150] },
          ],
          hints: [
            'Headline first, on its own line: the type, the size, the best feature. CORNER CAFÉ SPACE ON MAIN STREET — 1,800 SF',
            'Then the facts a café owner checks: windows, traffic, parking, the grease trap, the rent.',
            'Turn one feature into a benefit (the grease trap saves build-out costs; the windows mean being seen), and end with: Call ... to schedule a tour.',
          ],
          solution: lines(
            'CORNER CAFÉ SPACE ON MAIN STREET — 1,800 SF',
            '',
            'A former bakery on a busy corner, with 40 feet of windows facing Main Street, where about 9,000 cars pass each day. The grease trap is already in place, which can save a café or bakery a large part of its build-out cost, and 12 parking spaces make quick stops easy for customers. Offered at $28 per SF per year.',
            '',
            'Call Jordan Lee at 555-0142 to schedule a tour.',
          ),
          review: 'A strong listing leads with a headline naming the type, the size and the best feature; gives the facts a café owner checks (size, windows, traffic count, parking, the existing grease trap, the rent); turns at least one feature into a benefit (being seen, a lower build-out cost, easy parking); uses no empty adjectives and no words about who should rent it; and ends with exactly how to tour.',
          after: 'A café owner would call on that. Every word in it is either true or useful — usually both.',
        },
      },
      {
        say: 'Last: the pitch. Thirty to sixty seconds, out loud — to an investor, a client, a recruiter at a career fair.',
        board: {
          title: 'The short pitch',
          lines: [
            '1. The problem, in one sentence they feel',
            '2. Your solution, in one plain sentence',
            '3. One proof: a test, a number, a customer',
            '4. The ask: what you want from them',
            'About 75 to 150 words: 30 to 60 seconds aloud',
          ],
        },
      },
      { say: 'Most people speak at about 150 words a minute. So a one-minute pitch is about 150 words. Write it, then say it until it sounds like you.' },
      {
        check: {
          ask: 'What should the last line of a pitch be?',
          replies: [
            'A specific ask: a meeting, an introduction, an investment',
            'A list of every feature',
            'Thank you for listening, I guess',
            'A joke',
          ],
          right: 0,
          why: 'End with the exact next step you want. A pitch with no ask leaves them nothing to do.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how do you make a listing or a pitch persuasive without hype?',
          example: 'Write for one buyer. Lead with what they check first. Use specific, true details instead of adjectives. Turn features into benefits. End with exactly what to do next.',
        },
      },
      {
        code: {
          title: 'Your Pitch',
          kind: 'write',
          prompt: para(
            'Write a 30-to-60-second pitch, 75 to 150 words, for a business idea of yours or a service you could sell: the problem, your solution, one proof, and an ask.',
            'Then read it aloud and time it.',
          ),
          starter: 'My idea is revolutionary.',
          tests: [
            { name: 'between 75 and 150 words', words: [75, 150] },
            { name: 'four sentences or more', sentences: [4, null] },
            { name: 'makes an ask', uses: "\\b(would you|could you|can we|can I|could we|I'd like|I would like|I'd love|I would love|let's|are you open|I'm looking for|I am looking for|I'm asking|I am asking|will you|join me|sign up)\\b", flags: 'i' },
            { name: 'no buzzwords (revolutionary, game-changer, synergy)', lacks: '\\b(revolutionary|game.?changer|disrupt\\w*|synerg\\w*|next.?level)\\b', flags: 'i' },
          ],
          hints: [
            'Open with the problem in one sentence your listener feels: who loses what, today?',
            'Then your solution in one plain sentence, and one proof: a test you ran, a number, a first customer.',
            'End with the ask: I am looking for ... Would you ...?',
          ],
          solution: "Small landlords lose hours every month chasing late rent and lost repair requests by text. RentDesk is a simple app that collects rent online, sends reminders, and keeps every repair request in one place. Last summer I tested it with a landlord who owns 14 units: late payments fell from six a month to one, and no request got lost. Landlords with fewer than 50 units are poorly served by the big property-management systems, which cost too much and do too much for them. I'm looking for ten small landlords to try it free for three months. Would you be one of them, or introduce me to someone who might?",
          review: 'A strong pitch opens with a problem the listener feels, states the solution in one plain sentence, gives one concrete proof (a test, a number, a customer), explains briefly why it wins, and ends with a specific ask. It runs 75 to 150 words and avoids buzzwords.',
          after: 'Say it out loud tonight, then say it to someone real. A pitch only gets good by being said.',
        },
      },
      {
        explain: {
          ask: 'Explain to a friend the difference between a feature and a benefit, using a building as your example.',
          look: ['feature', 'benefit', 'buyer', 'so what', 'specific'],
          model: 'A feature is a fact about the building, like 24-foot ceilings. A benefit is what that fact does for the buyer: room to stack pallets higher, so more stock fits in the same space. Buyers decide on benefits, so turn each feature into one.',
        },
      },
      { say: "That's ENG 202: emails that get answers, memos that lead with the point, proposals that win a yes, a résumé that shows results, and words that sell." },
      { say: "You'll use every one of these this year. Use them well, and people will notice. Good work." },
    ],
    recap: [
      'Write for one specific reader, and lead with what they check first.',
      'Specific, true details beat adjectives. Turn features into benefits.',
      'AIDA: attention, interest, desire, action.',
      'Listings must be accurate — and for homes, describe the property, never the people.',
      'A pitch: problem, solution, one proof, the ask, in 30 to 60 seconds.',
    ],
    words: [
      { term: 'copy', means: 'Writing meant to sell or persuade: listings, ads, web pages, pitches.' },
      { term: 'AIDA', means: 'Attention, Interest, Desire, Action — a classic plan for persuasive copy.' },
      { term: 'call to action', means: 'The line that tells the reader exactly what to do next: call, tour, apply.' },
      { term: 'Fair Housing Act', means: 'A U.S. law that, among other things, bans housing ads that prefer or exclude people by race, color, religion, sex, disability, family status or national origin.' },
      { term: 'clear height', means: 'In a warehouse, the usable height from the floor to the lowest thing hanging from the ceiling.' },
      { term: 'pitch', means: 'A short spoken case for an idea: the problem, the solution, a proof, and an ask.' },
    ],
    homework: {
      deed: 'Write a real listing or a 60-second pitch, and say it out loud',
      how: lines(
        '1. Choose: a listing for a real property you know (a family building, an apartment — even your dorm room, for fun), or a pitch for a business idea.',
        "2. Name the one reader you're writing for.",
        '3. Write it: headline or problem first; specific facts; a benefit for each feature; a clear ask.',
        '4. Cut every adjective a competitor could also use.',
        '5. Read it aloud and time it.',
        '6. Show it to one person in that world, and ask what they would change.',
      ),
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'eng202-6',
    title: 'Hard Emails: Bad News, Follow-Ups, a Polite No',
    minutes: 13,
    goals: [
      'Deliver bad news in the first line, with a new plan',
      'Follow up on an email that went unanswered without nagging',
      'Say no and keep the relationship',
    ],
    steps: [
      {
        say: 'Welcome to unit two: practice. Unit one gave you the shapes. Now we use them on the emails people dread writing.',
        board: {
          title: 'ENG 202 · Lesson 6: Hard Emails',
          lines: [
            'Bad news: the news first, then the plan',
            'The follow-up that does not nag',
            'The polite no',
            'Ask first still rules, even when the news is bad',
          ],
        },
      },
      { say: 'Easy emails write themselves. The hard ones get put off, and a late bad-news email is worse than the news. Write them early and plainly.' },
      {
        say: 'Start with bad news. Say Jordan manages a building and the painters have pushed the lobby job back three weeks. Tenants will be annoyed.',
        board: {
          title: 'Bad news: the plan',
          lines: [
            '1. The news, plainly, in the first sentence',
            '2. One short reason, only if it helps them',
            '3. What happens now: the new date, the fix, the choice',
            '4. One apology, short, not a paragraph',
            '5. A way to reach you',
          ],
        },
      },
      { say: 'Resist the cushion. Three sentences of "unfortunately" before the news make readers anxious, and they skim past the part they need.' },
      {
        say: 'Here is what the lobby email looks like when it follows the plan.',
        board: {
          title: 'The lobby delay',
          code: lines(
            'Subject: Lobby painting moved to Dec 28',
            '',
            'Hi all,',
            '',
            'The lobby painting has moved from Dec 7 to',
            'Dec 28. The paint supplier is out of stock.',
            'We are sorry for the delay.',
            '',
            'The lobby stays open and the work will be',
            'done in two days. Questions: call 555-0142.',
          ),
        },
      },
      { say: 'The news is in the subject and the first line. There is one reason, one apology, a new date, and a phone number. It took nine lines and no excuses.' },
      {
        check: {
          ask: 'A delivery will be late. Which opening line follows the plan?',
          replies: [
            'We regret to inform you that, unfortunately, circumstances have arisen.',
            'Your order will arrive Dec 12, five days later than promised.',
            'I hope you are having a great week! I wanted to touch base.',
            'Please do not be upset, but there may be a small issue.',
          ],
          right: 1,
          why: 'It states the fact and the new date at once. The others delay the news or hint at it, which makes the reader worry and read on to find out.',
        },
      },
      { say: 'Do not blame people in writing, either. "The painters keep dropping the ball" will get forwarded. Say what happened to the job, not who failed.' },
      {
        say: 'Next, the follow-up. Many emails get no answer. That is normal, not an insult. Inboxes are crowded, and a follow-up is simply part of the work.',
        board: {
          title: 'The follow-up',
          lines: [
            'Reply on the same thread, so the first email rides along',
            'Restate the ask in one line, with the date',
            'Make the answer easy: yes or no, or pick A or B',
            'No sarcasm: skip "per my last email" and "again"',
            'Wait two or three business days, sooner if urgent',
          ],
        },
      },
      { say: 'The easy-answer trick is the most useful part. "Reply 1 or 2" takes ten seconds. "Let me know your thoughts" takes ten minutes, so it waits.' },
      {
        check: {
          ask: 'You asked a vendor for a quote and heard nothing for three days. Which follow-up is best?',
          replies: [
            'Hello?? Per my last email, I am still waiting.',
            'Just checking in!',
            'Could you send the quote by Friday? If Thursday is better, tell me.',
            'I will assume you are not interested.',
          ],
          right: 2,
          why: 'It restates the ask with a date and makes a yes easy. The others nag, say nothing, or sound like a threat, so none gives the reader a simple thing to do.',
        },
      },
      { say: 'If two follow-ups bring nothing, change the channel. Call, stop by, or politely copy the person who assigned the work. Email is not the only tool.' },
      {
        say: 'Last, the polite no. A no with a reason and an alternative keeps people on your side. A bare no ends the talk, and a long apology invites an argument.',
        board: {
          title: 'The polite no',
          lines: [
            '1. Thank them, in a clause, not a paragraph',
            '2. Say no plainly: "I cannot take this on."',
            '3. Give one honest reason, or none. Never invent one',
            '4. Offer what you can do, or who might help',
            '5. Leave the door open',
          ],
        },
      },
      {
        check: {
          ask: 'A coworker asks you to cover a shift you cannot work. Which no is best?',
          replies: [
            'Maybe. Let me see.',
            'I am so, so sorry, I feel terrible, I wish I could, but I really cannot, sorry again.',
            'No.',
            'Thanks for asking. I cannot cover Friday, but I can take Saturday morning if that helps.',
          ],
          right: 3,
          why: 'A thank-you, a plain no and an alternative. A vague maybe leaves them hanging, a pile of apologies invites pressure, and a bare no sounds cold.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'The Delayed Repair',
          kind: 'write',
          prompt: para(
            'Tenants were told the hallway carpet would be replaced Dec 7. The carpet supplier is backordered, so it moves to Dec 28. Write the email to the tenants.',
            'Put the news in the subject and the first line, give the new date, apologize once at most, and say how to reach you. No "unfortunately" or "we regret to inform you".',
          ),
          starter: lines(
            'Subject: Update',
            '',
            'Dear tenants,',
            '',
            'We regret to inform you that, unfortunately, there have been some circumstances that have come up with the carpet, and we are very sorry and apologize and hope you will understand.',
          ),
          tests: [
            { name: 'a Subject: line with substance', uses: SUBJECT },
            { name: 'says what happened: delayed, moved, pushed back', uses: 'delay|postpone|pushed back|moved to|rescheduled', flags: 'i' },
            { name: 'gives the new date, Dec 28', uses: 'Dec(ember|\\.)?\\s*28', flags: 'i' },
            { name: 'apologizes once at most', count: 'sorry|apolog', max: 1, flags: 'i' },
            { name: 'no "unfortunately" or "we regret to inform you"', lacks: 'unfortunately|regret to inform', flags: 'i' },
            { name: 'says how to reach you', uses: 'call|email|reach|contact|555-01', flags: 'i' },
            { name: 'between 35 and 110 words', words: [35, 110] },
          ],
          hints: [
            'Subject: Hallway carpet moved from Dec 7 to Dec 28',
            'First sentence: The hallway carpet replacement has moved from Dec 7 to Dec 28 because the supplier is backordered.',
            'Then one short apology, what tenants should expect, and a contact: Questions? Call 555-0142.',
          ],
          solution: lines(
            'Subject: Hallway carpet moved from Dec 7 to Dec 28',
            '',
            'Hi all,',
            '',
            'The hallway carpet replacement has moved from Dec 7 to Dec 28. The supplier has the carpet on backorder, and it is not due before then.',
            '',
            'Sorry for the delay. The hallway stays open until the work starts, and the crew will finish in one day.',
            '',
            'Questions? Call the office at 555-0142.',
            '',
            'Jordan Lee',
          ),
          review: 'A strong email puts the news (the move from Dec 7 to Dec 28) in the subject and first line, gives one short reason, apologizes once, says what tenants should expect, and gives a way to reach the writer. No cushioning phrases, no blame.',
          after: 'Short, honest and early. Tenants will remember how you told them more than what you told them.',
        },
      },
      {
        code: {
          title: 'The Follow-Up',
          kind: 'write',
          prompt: para(
            'On Monday you emailed Mr. Diaz asking him to repair the lot lights by Friday, Dec 4. It is now Thursday and he has not answered.',
            'Write the follow-up as a reply: a subject starting `Re:`, the ask restated with the date, and an easy way to answer. No "per my last email", no "again", no "still waiting".',
          ),
          starter: lines('Subject: Lights', '', 'Hello?? Per my last email, I am still waiting. Again, the lights.'),
          tests: [
            { name: 'the subject starts with Re:', uses: '^\\s*Subject:\\s*Re:', flags: 'im' },
            { name: 'restates the ask with a day', uses: WHEN, flags: 'i' },
            { name: 'mentions the lights', uses: 'light', flags: 'i' },
            { name: 'makes the answer easy: a choice, a yes or no, or a one-line reply', uses: '\\byes\\b|\\bor\\b.*\\?|reply with|just reply|one-word|one word|either', flags: 'i' },
            { name: 'no nagging phrases', lacks: 'per my last|as I (already )?(said|mentioned)|\\bagain\\b|still waiting|\\bhello\\?', flags: 'i' },
            { name: 'between 25 and 80 words', words: [25, 80] },
          ],
          hints: [
            'Start: Subject: Re: Request: fix the lot lights by Building C',
            'Restate: Could you let me know by Friday whether the lot lights can be fixed this week?',
            'Make it easy: A one-word reply is fine: yes, or tell me a better day.',
          ],
          solution: lines(
            'Subject: Re: Request: fix the lot lights by Building C',
            '',
            'Hi Mr. Diaz,',
            '',
            'Could you let me know by Friday whether the lot lights by Building C can be repaired this week? A one-line reply is plenty: yes, or the day that works better for your crew.',
            '',
            'Thank you,',
            'Jordan Lee',
          ),
          review: 'A strong follow-up is a reply on the same thread, restates the original ask in one line with a date, offers a simple way to answer (yes, or a different day), and has no sarcasm or scolding.',
          after: 'Polite, short and easy to answer. That is how a follow-up gets an answer instead of a sigh.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how do you write bad news, and how do you follow up without nagging?',
          example: 'Bad news: the news in the first line, one reason, the new plan, one apology. Follow-up: reply on the thread, restate the ask with a date, make it easy to answer.',
        },
      },
      { say: 'Next time, editing. Most good writing is a second draft, and cutting is where it happens.' },
    ],
    recap: [
      'Bad news goes in the subject and first line, with the new plan. No cushion, no blame.',
      'Apologize once, briefly. A long apology makes the reader do the comforting.',
      'A follow-up goes on the same thread, restates the ask with a date, and makes the answer easy. After two, change channel.',
      'A polite no is a thank-you, a plain no, an honest reason and an alternative.',
    ],
    words: [
      { term: 'follow-up', means: 'A second message about an unanswered request, sent on the same thread.' },
      { term: 'thread', means: 'A chain of emails on one subject, kept together so the history travels along.' },
      { term: 'cushion', means: 'Soft opening words that delay bad news. They make readers more worried, not less.' },
      { term: 'escalate', means: 'Bring in a manager or another channel after polite requests have failed.' },
      { term: 'alternative', means: 'What you can offer instead when you must say no.' },
    ],
    homework: {
      deed: 'Write and send one real hard email: a follow-up, a delay or a no',
      how: lines(
        '1. Find a real message you have been putting off: an unanswered request, a deadline you will miss, a favor you must turn down.',
        '2. Write it with the plan: news or ask in the first line, one reason, what happens now.',
        '3. For a follow-up, reply on the old thread and restate the ask with a date and an easy answer.',
        '4. Cut every hedge and keep at most one apology.',
        '5. Send it. Save the draft and the reply you get in one folder.',
      ),
      link: 'https://www.plainlanguage.gov/guidelines/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'eng202-7',
    title: 'Editing: Cutting a Draft to Its Point',
    minutes: 13,
    goals: [
      'Edit in three passes: the point, the cuts, the polish',
      'Cut a wordy paragraph by a third without losing a fact',
      'Check your own work by reading aloud and by the cold-reader test',
    ],
    steps: [
      {
        say: 'Good writers do not write well on the first try. They write a draft, then edit. Today you learn how editing actually works.',
        board: {
          title: 'ENG 202 · Lesson 7: Editing',
          lines: [
            'Three passes: point, cuts, polish',
            'Wordy phrases and their short forms',
            'Reading aloud and the cold reader',
            'Measure what you cut',
          ],
        },
      },
      { say: 'Most people edit by reading from the top and fixing whatever catches their eye. That fixes commas and misses the big problems. Use passes instead.' },
      {
        say: 'Pass one is the point. Pass two is the cuts. Pass three is the polish. Keep that order: never polish a sentence you will cut.',
        board: {
          title: 'Three passes',
          lines: [
            '1. Point: what is the ask or the answer? Is it first?',
            '2. Cuts: what can go without losing a fact?',
            '3. Polish: word choice, parallel lists, typos, names',
            'One pass, one job. Do not mix them',
            'Wait before pass three, even ten minutes',
          ],
        },
      },
      { say: 'In pass one, write the point in one sentence on a scrap. Then check: is that sentence in your draft, and is it near the top? If not, move or write it.' },
      {
        say: 'Pass two is where you cut. Wordy writing comes in a few familiar patterns, and once you know them you will spot them everywhere.',
        board: {
          title: 'Wordy patterns',
          lines: [
            'due to the fact that → because',
            'in order to → to · at the present time → now',
            'make a decision → decide · give consideration to → consider',
            'utilize → use · it is recommended that we → we should',
            'There are/It is openers: cut or rewrite',
          ],
        },
      },
      { say: 'The biggest one hides in nouns. "Make a decision" is a noun and a weak verb. "Decide" is one strong verb. Hunt for them: make a, give a, take a.' },
      {
        check: {
          ask: 'Which sentence is the tightest version of "We are in the process of conducting a review of the lease"?',
          replies: [
            'We are currently engaged in reviewing the lease.',
            'A lease review is currently in progress.',
            'We are reviewing the lease.',
            'The lease is being reviewed by us at this time.',
          ],
          right: 2,
          why: 'It says the same thing in four words and keeps the doer. The others keep the fog: in the process of, engaged in, in progress, at this time.',
        },
      },
      { say: 'But do not cut facts. A number, a date, a name and a reason stay. Cut the words around them. A good cut loses words, never information.' },
      {
        say: 'Let us measure a cut. A draft is 240 words and you trim it to 168. How much did you cut? Subtract, divide by the original, and write it as a percent.',
        board: {
          title: 'Measuring a cut',
          code: lines(
            'Before: 240 words',
            'After:  168 words',
            '',
            'Cut = 240 − 168 = 72 words',
            '72 ÷ 240 = 0.30 = 30%',
            '',
            'A third is a good first target.',
          ),
        },
      },
      {
        solve: {
          title: 'How much did you cut?',
          prompt: 'A memo draft is 320 words. After editing it is 240 words. By what percent did you cut it?',
          answer: 25,
          tolerance: 0.2,
          unit: 'percent',
          accept: ['25%', '25 percent'],
          hints: ['Subtract first to find how many words you cut.', 'Then divide that by the original, 320, and turn it into a percent.'],
          solution: '320 − 240 = 80 words cut. 80 ÷ 320 = 0.25, so you cut 25%.',
          after: 'Right: 25%. Divide by the original, not the new length. That is the usual slip.',
        },
      },
      {
        say: 'Pass three, the polish, is where you read it aloud. Your ear catches what your eye skips: a sentence that runs long, a repeated word.',
        board: {
          title: 'Check your own work',
          lines: [
            'Read it aloud, at normal speed. Fix every stumble',
            'Cold reader: give it to someone for 60 seconds',
            'Ask: what is this asking me to do?',
            'If they cannot say it, the point is buried',
            'Check names, dates, numbers and attachments last',
          ],
        },
      },
      { say: 'The cold-reader test is the best check there is. Hand it to someone who has not seen it, and after a minute ask what it wants from them.' },
      { say: 'You cannot see your own draft fresh, because you know what you meant. A short break, a printout or a different reader fixes that.' },
      {
        check: {
          ask: 'Your cold reader says, "I think it is about the budget?" What does that tell you?',
          replies: [
            'The reader is not paying attention.',
            'The point is not clear enough, so move the ask to the top.',
            'The draft is perfect, since she got the topic.',
            'You should add more detail.',
          ],
          right: 1,
          why: 'A reader who has to guess your point is telling you it is buried. Fix it by moving the ask up front, not by adding more.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Cut This Paragraph',
          kind: 'write',
          prompt: para(
            'Edit this paragraph down to under 55 words. Keep three facts: the online form, March 3, and the 24-hour reply. Cut the wordy phrases and the nouns that hide their verbs.',
            'Write your edited version.',
          ),
          starter: lines(
            'Due to the fact that the maintenance request process at the present time is not working as well as it could be, it has been determined by our team that, in order to utilize our staff time more efficiently, a decision should be made to make a change to the way requests are submitted, and it is recommended that tenants submit every request through the online form starting March 3 so that a reply can be given within 24 hours.',
          ),
          tests: [
            { name: 'under 55 words, and not a stub (at least 25)', words: [25, 54] },
            { name: 'keeps the online form', uses: 'online form', flags: 'i' },
            { name: 'keeps the date, March 3', uses: 'March 3' },
            { name: 'keeps the 24-hour reply', uses: '24 hours|24-hour', flags: 'i' },
            { name: 'cuts the wordy phrases', lacks: 'due to the fact|in order to|at the present time|utilize|it has been determined|make a decision|make a change|it is recommended', flags: 'i' },
          ],
          hints: [
            'Start with the change: Starting March 3, please submit every maintenance request through the online form.',
            'Then the reason in one clause: ...so our team can reply within 24 hours.',
            'You can add one short sentence about what is wrong now, such as that the current process is slow.',
          ],
          solution: 'Starting March 3, please submit every maintenance request through the online form. One channel lets our team reply within 24 hours. The current process is slow, and requests sent any other way may take longer.',
          review: 'A strong edit leads with the change and the date, keeps the online form and the 24-hour reply, drops the wordy phrases (due to the fact that, in order to, utilize), uses active verbs, and comes in under 55 words.',
          after: 'Less than half the words, every fact still there. That is editing.',
        },
      },
      {
        explain: {
          ask: 'Explain to a friend why you edit in three passes instead of fixing things as you read.',
          look: ['point', 'cuts', 'polish', 'order', 'waste'],
          model: 'Each pass has one job: first the point, then the cuts, then the polish. In that order you never polish a sentence you will cut. Fixing as you read catches commas and misses big problems, like a buried ask.',
        },
      },
      { say: 'Next time: numbers. A sentence with the right number beats a paragraph of adjectives, and a wrong number costs more than none.' },
    ],
    recap: [
      'Edit in three passes: the point, the cuts, the polish, in that order. Never cut a fact.',
      'Cut wordy patterns and nouns that hide verbs.',
      'Measure a cut as a percent of the original: (before − after) ÷ before.',
      'Read it aloud, and give it to a cold reader. If they cannot say what you want, the point is buried.',
    ],
    words: [
      { term: 'pass', means: 'One trip through a draft with one job: the point, the cuts or the polish.' },
      { term: 'cold reader', means: 'Someone who has not seen the draft and tells you what they think it asks.' },
      { term: 'nominalization', means: 'A verb turned into a noun: "make a decision" for "decide". Usually wordier.' },
      { term: 'proofread', means: 'The last check for typos, names, dates and numbers, once the writing is done.' },
      { term: 'tighten', means: 'Cut words without cutting facts.' },
    ],
    homework: {
      deed: 'Edit a real page you wrote: three passes, and cut a third',
      how: lines(
        '1. Pick something you wrote recently, a long email, a paper section or a post. Copy it to a new file and count the words.',
        '2. Pass one: write its point in one sentence. Is it near the top? Move it if not.',
        '3. Pass two: cut the wordy phrases and the sentences that repeat. Keep every number, date and name.',
        '4. Pass three: read it aloud. Fix every stumble.',
        '5. Count again and work out the percent cut. Show it to one person for 60 seconds and ask what it wants from them.',
      ),
      link: 'https://www.plainlanguage.gov/guidelines/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'eng202-8',
    title: 'Numbers in Writing: Percents, Tables, Comparisons',
    minutes: 14,
    goals: [
      'State a number with something to compare it to',
      'Choose between a sentence, a list and a small table',
      'Check percents and totals before you send them',
    ],
    steps: [
      {
        say: 'Business writing runs on numbers: rents, costs, counts, rates. A number done well persuades. A number done badly confuses, or misleads.',
        board: {
          title: 'ENG 202 · Lesson 8: Numbers in Writing',
          lines: [
            'A number needs a comparison',
            'Percent change, and percent versus points',
            'Sentence, list or table?',
            'Check the math, and be honest about it',
          ],
        },
      },
      { say: 'The first rule: a bare number says little. "Occupancy is 92%." Is that good? Compared with what? Give the reader something to measure against.' },
      {
        say: 'Compare to last year, to a target, to a neighbor, or to what it was before you acted. Pick the comparison the reader cares about.',
        board: {
          title: 'Give the number a comparison',
          lines: [
            'Bare: Occupancy is 92%.',
            'Better: Occupancy is 92%, up from 88% in March.',
            'Or: Occupancy is 92%, above our 90% target.',
            'Say what changed, how much, and over what time',
          ],
        },
      },
      { say: 'Then say what it means. "Four more of every hundred units are filled than in March, and the target is met." The reader should not do arithmetic.' },
      {
        say: 'Percent change is the most common calculation at work. You will use it all the time, and it has one rule that people get wrong.',
        board: {
          title: 'Percent change',
          code: lines(
            'Rent: $1,850 → $1,961',
            '',
            'Change = 1,961 − 1,850 = 111',
            '111 ÷ 1,850 = 0.06',
            '= 6% increase',
            '',
            'Always divide by the starting number.',
          ),
        },
      },
      {
        solve: {
          title: 'The rent increase',
          prompt: 'A unit rents for $1,600 a month. The renewal is $1,696. What is the percent increase?',
          answer: 6,
          tolerance: 0.1,
          unit: 'percent',
          accept: ['6%', '6 percent'],
          hints: ['Find the dollar change first: new minus old.', 'Divide the change by the OLD rent, 1,600, then turn it into a percent.'],
          solution: '1,696 − 1,600 = 96. 96 ÷ 1,600 = 0.06, so the increase is 6%.',
          after: 'Yes, 6%. If you had divided by 1,696 you would get 5.7%, and the reader would catch it.',
        },
      },
      {
        say: 'A second trap: percent versus percentage points. Occupancy from 88% to 92% rose four points. Calling it a four percent rise is a different claim.',
        board: {
          title: 'Percent vs. percentage points',
          lines: [
            'Occupancy 88% → 92%',
            'Up 4 percentage points (92 − 88)',
            'Up about 4.5% in relative terms (4 ÷ 88)',
            'Say which one you mean. Points are clearest for rates',
          ],
        },
      },
      {
        check: {
          ask: 'A late-payment rate fell from 10% to 8%. Which statement is clearest?',
          replies: [
            'Late payments fell 2 percent.',
            'Late payments fell 8 percent.',
            'Late payments fell 2 percentage points, from 10% to 8%.',
            'Late payments are down by a lot.',
          ],
          right: 2,
          why: 'It names the unit (points) and gives both ends. "2 percent" is ambiguous, since the relative drop is 20%, and "a lot" gives no number at all.',
        },
      },
      {
        say: 'Now format. Up to three numbers go in a sentence. A list suits items of one kind. Things compared across several measures belong in a small table.',
        board: {
          title: 'Sentence, list or table?',
          lines: [
            'One to three numbers: put them in a sentence',
            'Four or more of one kind: a bulleted list',
            'Several items, several measures: a small table',
            'Label every column. Include units. Round alike',
            'Under the table, say in one line what it shows',
          ],
        },
      },
      {
        say: 'Here is a table done right: three quotes side by side, each with the same measures.',
        board: {
          title: 'A small table',
          code: lines(
            'Vendor      Price     Weeks   Warranty',
            'Bright Co.  $21,000   3       2 years',
            'Prime Paint $18,000   6       1 year',
            'Luma        $26,000   2       5 years',
            '',
            'Bright is the middle quote on price and time.',
          ),
        },
      },
      { say: 'Notice the line below the table. A table shows the numbers, but your sentence says what to conclude from them. Never leave the reader to work it out.' },
      {
        check: {
          ask: 'You are comparing four properties by price, size and age. What fits best?',
          replies: [
            'One long paragraph with every number',
            'A small table with a labeled column for each measure',
            'A single average of everything',
            'A bulleted list of adjectives',
          ],
          right: 1,
          why: 'Several items across several measures is exactly what a table is for. A paragraph buries the numbers and an average hides the differences.',
        },
      },
      {
        say: 'Honesty matters most with numbers. Compare the same period with the same period, and say which. Name the source: "our rent roll, March 31".',
      },
      { say: 'Say how small a sample is: "3 of 5 tenants", not "most". Round the same way throughout. Never invent a number or round up to win.' },
      { say: 'Check the math before you send. Add the column twice. Recompute every percent. One wrong number costs the trust the whole report earned.' },
      { pause: PAUSE },
      {
        solve: {
          title: 'Is the total right?',
          prompt: 'A report says: 46 of 50 units are leased, so occupancy is 92%. Check it: what is 46 ÷ 50 as a percent?',
          answer: 92,
          tolerance: 0,
          unit: 'percent',
          accept: ['92%'],
          hints: ['Divide the leased units by the total units.', '46 ÷ 50 = 0.92'],
          solution: '46 ÷ 50 = 0.92, which is 92%. The report is right. Checking takes ten seconds.',
          after: 'Correct. Ten seconds of checking protects the whole report.',
        },
      },
      {
        code: {
          title: 'Put Numbers In',
          kind: 'write',
          prompt: para(
            'Rewrite this vague update using the facts below: occupancy was 88% in March and is 92% now; repair costs were $3,100 in March and $2,480 now. Use at least three of those numbers with a comparison, and say what they mean.',
            'Cut "pretty good" and "a lot". Keep it between 25 and 70 words.',
          ),
          starter: 'Occupancy is pretty good and repair costs came down a lot, which is great for the budget.',
          tests: [
            { name: 'uses at least three numbers', count: '\\$?\\d[\\d,.]*%?', min: 3 },
            { name: 'uses a percent sign or the word percent', uses: '%|percent', flags: 'i' },
            { name: 'has a comparison word (up, down, from, than, versus)', uses: '\\b(up|down|from|than|versus|vs\\.?|compared|above|below|fell|rose|dropped)\\b', flags: 'i' },
            { name: 'no vague amounts', lacks: 'pretty good|a lot|a bit|very much|significantly', flags: 'i' },
            { name: 'between 25 and 70 words', words: [25, 70] },
          ],
          hints: [
            'Start with occupancy: Occupancy is 92%, up from 88% in March.',
            'Then costs: Repair costs fell from $3,100 to $2,480.',
            'Finish with what it means: that is $620 less, so the repair budget is on track.',
          ],
          solution: 'Occupancy is 92%, up from 88% in March, which is four more percentage points. Repair costs fell from $3,100 to $2,480, a savings of $620. Both changes help the budget.',
          review: 'A strong update gives each number a comparison (92% up from 88%; $2,480 down from $3,100), can name the size of the change correctly (4 percentage points; $620), says what it means, and drops vague words like "pretty good" and "a lot".',
          after: 'Now each claim comes with a number you can check. That is what a manager can use.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what do you check before you send a report with numbers in it?',
          example: 'A comparison for every number; percent change divided by the old number; points vs percent; the same period; totals added twice; the source named.',
        },
      },
      { say: 'Next time we turn these skills on your résumé. Each bullet should carry a number that proves it.' },
    ],
    recap: [
      'A number needs a comparison: last year, a target, or before and after.',
      'Percent change = (new − old) ÷ old. Percentage points are the plain difference of two percents. Say which you mean.',
      'One to three numbers go in a sentence, several measures in a small table, and a line says what it shows.',
      'Same period, honest rounding, a named source, and recompute before you send.',
    ],
    words: [
      { term: 'percent change', means: 'The change from old to new, divided by the old number, as a percent.' },
      { term: 'percentage points', means: 'The plain difference between two percents: 92% − 88% = 4 points.' },
      { term: 'baseline', means: 'The starting number a change is measured against.' },
      { term: 'sample size', means: 'How many things a number is based on. Small samples deserve a warning.' },
      { term: 'source', means: 'Where a number came from, named so the reader can check it.' },
    ],
    homework: {
      deed: 'Write a one-paragraph money or time report with checked numbers',
      how: lines(
        '1. Pick something you can measure for two periods: your spending by category, hours at work, steps, study time, a grade average.',
        '2. Write down the numbers for last month and this month.',
        '3. Compute each change, in dollars or hours and as a percent. Divide by last month.',
        '4. Write one paragraph of 3 to 4 sentences with at least three numbers, each with its comparison.',
        '5. Recompute each number once more, then add a one-line table below it if you have more than three.',
      ),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'eng202-9',
    title: 'Résumé Bullets That Prove It',
    minutes: 13,
    goals: [
      'Write a bullet as a strong verb, the task and a result with a number',
      'Match your bullets to a job posting honestly, using its own words',
      'Check each bullet with the so-what test, and never inflate it',
    ],
    steps: [
      {
        say: 'You wrote résumé bullets in unit one. Now we practice until each one proves something. A résumé gets a quick skim, so every line must earn its place.',
        board: {
          title: 'ENG 202 · Lesson 9: Résumé Bullets',
          lines: [
            'Verb + task + result with a number',
            'Where numbers come from when you think you have none',
            'Match the posting, honestly',
            'The so-what test',
          ],
        },
      },
      {
        say: 'The formula: a strong past-tense verb, what you did, and what changed because of it. Duties say what you were assigned. Results say what you did.',
        board: {
          title: 'The bullet formula',
          lines: [
            'Duty: Responsible for answering tenant calls',
            'Result: Cut tenant callback time from 2 days to same day',
            'Add the number that shows how big: 40+ calls a week',
            'Strong verb first: led, cut, built, trained, saved',
            'Past tense for old jobs, present for current ones',
          ],
        },
      },
      { say: 'The verb carries the bullet. "Responsible for" and "helped with" hide what you did. "Cut", "built" and "trained" show it in one word.' },
      { say: 'Start with the verb and never the pronoun. Write "Built a checklist", not "I built a checklist". Every word on a résumé is paid for in space.' },
      { say: '"But I have no numbers." You do. Count people, calls, hours, dollars, days, events. Compare before and after. A rough, honest count will do.' },
      {
        say: 'Where to look for numbers: how many, how often, how fast, how much money, how big a group, and how much better than before.',
        board: {
          title: 'Finding your numbers',
          lines: [
            'How many: customers, units, orders, students',
            'How often: per week, per shift, per semester',
            'How fast: days to finish, minutes saved',
            'How much: dollars saved, raised or handled',
            'Before and after: a change in any of them',
          ],
        },
      },
      {
        check: {
          ask: 'Which bullet is strongest?',
          replies: [
            'Worked at the front desk and helped customers.',
            'Responsible for check-in and customer service.',
            'Checked in 60+ guests a day and resolved 90% of complaints on the spot.',
            'Hard-working team player with great communication.',
          ],
          right: 2,
          why: 'It has a strong verb and two numbers that prove the work. The others state a duty or a trait, which any applicant can claim.',
        },
      },
      {
        say: 'If you did the work with a result you can prove, you can say it. If you only guess, say "about" or leave the number out. Never make one up.',
        board: {
          title: 'Honest results',
          lines: [
            'Use numbers you can defend in an interview',
            'Rough but true is fine: "about 40", "over 100"',
            'Shared the credit? Say "with a team of 4"',
            'Never claim a result you did not do',
            'A boss may call your reference and check',
          ],
        },
      },
      { say: 'Most of your bullets should be about the work, not about you. Leave out "hard-working" and "team player". A number proves it better than an adjective.' },
      { say: 'Next, match the job. Read the posting and note the words it repeats. If you really did that work, use its words. Screening software looks for them.' },
      {
        solve: {
          title: 'How much faster?',
          prompt: 'At your job, preparing an apartment between tenants took 21 days. After you made a checklist it took 14 days. By what percent did the time fall?',
          answer: 33.3,
          tolerance: 0.5,
          unit: 'percent',
          accept: ['33%', '33.3%', '1/3'],
          hints: ['Subtract: 21 − 14 gives the days saved.', 'Divide by the original, 21, and convert to a percent.'],
          solution: '21 − 14 = 7 days. 7 ÷ 21 = 0.333, so the time fell by about 33%.',
          after: 'About a third. "Cut turnover time 33%, from 21 days to 14" is a bullet a manager reads twice.',
        },
      },
      {
        check: {
          ask: 'A posting asks for "customer service" and "scheduling". You did both at a gym. What should you do?',
          replies: [
            'Copy the posting into your résumé word for word.',
            'Use those words where they truthfully describe what you did.',
            'Add "customer service" even though you never did it.',
            'Ignore the posting and send the same résumé everywhere.',
          ],
          right: 1,
          why: 'Echo the posting where it is true. Copying wholesale looks lazy and inventing skills can cost you the job when someone checks.',
        },
      },
      {
        say: 'Finally, the so-what test. Read each bullet and ask "so what?" If the answer is not on the line, the bullet is not finished.',
        board: {
          title: 'The so-what test',
          lines: [
            '"Ran the weekend shift." So what?',
            '"Ran the weekend shift of 6 staff; no missed',
            'orders in 12 weeks." Now it proves something',
            'Keep three to five bullets a job, strongest first',
            'Cut any bullet that fails the test',
          ],
        },
      },
      { say: 'Keep the format plain: simple bullets, a standard font, no tables or pictures. Software reads résumés first at many firms, and fancy layouts scramble.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Duties Into Results',
          kind: 'write',
          prompt: para(
            'Rewrite these three duty bullets using the facts: you answered about 40 calls a week; you trained 3 new hires; you built a checklist that cut prep time from 21 days to 14.',
            'Write exactly three bullets, each starting with `- ` and a strong past-tense verb, each with a number. No "responsible for" or "helped with".',
          ),
          starter: lines(
            '- Responsible for answering tenant calls',
            '- Helped with training new hires',
            '- Worked on a move-out checklist',
          ),
          tests: [
            { name: 'three bullets that start with "- "', count: '^\\s*-\\s+\\S', min: 3, max: 3, flags: 'm' },
            { name: 'a number in at least three places', count: '\\d+', min: 3 },
            { name: 'no "responsible for" or "helped with" or "worked on"', lacks: 'responsible for|helped with|worked on|duties included', flags: 'i' },
            { name: 'uses the 40 calls, 3 hires or 21 to 14 days', uses: '\\b40\\b|\\b3\\b|\\b21\\b|\\b14\\b' },
            { name: 'between 15 and 75 words', words: [15, 75] },
          ],
          hints: [
            'Start each bullet with a verb: Answered, Trained, Built.',
            'Answered about 40 tenant calls a week, ... and say what changed or how many.',
            'Built a move-out checklist that cut unit prep time from 21 days to 14.',
          ],
          solution: lines(
            '- Answered about 40 tenant calls a week',
            '- Trained 3 new hires',
            '- Built a move-out checklist that cut unit prep time from 21 days to 14',
          ),
          review: 'Strong bullets begin with a strong past-tense verb, say what was done, and carry a true number or result (about 40 calls a week, 3 hires trained, 21 days to 14). Duty phrases are gone and nothing is invented beyond the facts given.',
          after: 'Three lines that prove their claims. Now do the same with the jobs and projects of your own.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how do you turn a duty into a résumé bullet, and what must it never do?',
          example: 'Verb + task + a number that shows the result. Use true numbers, rough is fine. Never invent or inflate a result.',
        },
      },
      { say: 'Unit two is done. Next, unit three: how people do this work for pay. Starting with a day in an inbox.' },
    ],
    recap: [
      'A bullet is a strong verb, what you did, and a result with a number. Find numbers by counting, and by comparing before and after.',
      'Use the posting\'s own words only where they truthfully describe your work.',
      'The so-what test: if the result is not on the line, the bullet is unfinished.',
      'Rough numbers are fine if true. Never invent, and keep the format plain.',
    ],
    words: [
      { term: 'action verb', means: 'A strong verb that opens a bullet: led, built, cut, trained.' },
      { term: 'quantify', means: 'Put a number on a result so it can be checked.' },
      { term: 'keyword', means: 'A word a posting repeats. Use yours where it is true.' },
      { term: 'applicant tracking system', means: 'Software many employers use to store and screen applications. It reads plain layouts best.' },
      { term: 'so-what test', means: 'Asking of each bullet "so what?" until the result is on the line.' },
    ],
    homework: {
      deed: 'Rewrite five résumé bullets with a verb and a real number each',
      how: lines(
        '1. Open your résumé, or start a list of the last jobs, clubs, projects and classes you have done.',
        '2. Pick five bullets, or five things you did that are not yet written down.',
        '3. For each, find a true number: how many, how often, how fast, how much, before and after.',
        '4. Rewrite each as a strong past-tense verb, the task, and the result. Cut "responsible for".',
        '5. Run the so-what test on each, and keep only the ones that pass. Save the new version.',
      ),
      link: 'https://www.careeronestop.org/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'eng202-10',
    title: 'On the Job: A Day in the Inbox',
    minutes: 13,
    goals: [
      'Triage a full inbox: answer, schedule, hand off or delete',
      'Use To, Cc, Bcc and reply-all the way offices expect',
      'Write an out-of-office message that hands the work to someone',
    ],
    steps: [
      {
        say: 'Welcome to unit three: on the job. Each lesson is one real case from a working day. Today it is Monday, 8:30, and Jordan has 43 unread emails.',
        board: {
          title: 'ENG 202 · Lesson 10: A Day in the Inbox',
          lines: [
            'Triage: answer, schedule, hand off or delete',
            'To, Cc, Bcc, and reply-all',
            'Private information and the permanent record',
            'The out-of-office handoff',
          ],
        },
      },
      { say: 'Jordan manages a few buildings for a property company. Many office jobs look like this: the inbox is a to-do list other people write.' },
      {
        say: 'First skill is triage, as in a hospital. You do not treat every message the same. You sort, then act.',
        board: {
          title: 'Triage',
          lines: [
            'Two minutes or less: answer it now',
            'Needs real work: put it on your calendar',
            'Not yours: hand it off, and say to whom and why',
            'Just information: file it, or delete it',
            'Check the inbox at set times, not all day',
          ],
        },
      },
      { say: 'Answer the quick ones first. A one-line reply costs you a minute and saves someone else an hour of waiting. Then do the slow ones in a block.' },
      {
        say: 'Your email program helps. Gmail and Outlook both offer labels or folders, flags, and rules or filters that sort routine messages for you.',
      },
      { say: 'Templates help too. If you send the same answer weekly, save it. Gmail has Templates, and Outlook has templates and Quick Parts.' },
      {
        check: {
          ask: 'A tenant asks which day trash goes out. You know. What is the best move?',
          replies: [
            'Put it on your list for Friday afternoon.',
            'Answer in one line now.',
            'Forward it to your manager.',
            'Wait to see if someone else answers.',
          ],
          right: 1,
          why: 'Under two minutes, and you know the answer, so answer now. Putting it off makes the tenant wait and adds the same message to your list twice.',
        },
      },
      {
        say: 'Now the address lines. They tell people what you expect of them. Used well, they cut the number of messages the office sends.',
        board: {
          title: 'To, Cc, Bcc',
          lines: [
            'To: people who must act or answer',
            'Cc: people who should know. No action needed',
            'Bcc: hidden recipients. Use it for a list of outsiders',
            'Emailing 60 tenants? Bcc, so no one sees the others',
            'Reply-all only if everyone needs your answer',
          ],
        },
      },
      { say: 'Reply-all is the classic trouble. If a hundred people get one "Thanks!", a hundred people lose a minute. Check who is on the line first.' },
      {
        check: {
          ask: 'You email a notice to 60 tenants. How should you address it?',
          replies: [
            'Put all 60 addresses in the To line.',
            'Put all 60 addresses in Cc.',
            'Send it to yourself and put the tenants in Bcc.',
            'Send 60 identical copies by hand.',
          ],
          right: 2,
          why: 'Bcc keeps each tenant\'s address private. To and Cc show everyone to everyone, which is a privacy problem, and 60 copies by hand is just slow.',
        },
      },
      {
        say: 'Think about privacy and the record. Email is not a private conversation. It can be forwarded, kept for years, and read by lawyers, auditors or a boss.',
        board: {
          title: 'Private and permanent',
          lines: [
            'Write as if it will be forwarded. It might be',
            'Never email a password, full card number or SSN',
            'Use the company portal for sensitive documents',
            'Check the recipient before you send. Names look alike',
            'Keep facts in email. Keep anger out of it',
          ],
        },
      },
      { say: 'Companies often keep email for years and may have to hand it over in a dispute. Keep it factual, polite and short, as if a stranger will read it.' },
      { say: 'If you forward a long thread, add a line on top saying why and what you want. A bare forward makes the reader dig, and many just delete it.' },
      {
        say: 'When you go away, write an out-of-office reply. It is a handoff: when you are back, who to reach meanwhile, and what to expect.',
        board: {
          title: 'Out-of-office',
          code: lines(
            'Subject: Out of office until Jan 5',
            '',
            'I am away from Dec 22 to Jan 4 and will',
            'reply on Jan 5. For urgent repairs, call',
            'Maria Chen at 555-0142. For leases, email',
            'leasing@oakavenue.example.',
          ),
        },
      },
      { pause: PAUSE },
      {
        check: {
          ask: 'Which out-of-office line is most useful?',
          replies: [
            'I am out of the office.',
            'I am away until Jan 5. For urgent repairs, call Maria Chen at 555-0142.',
            'Sorry! I am so sorry I cannot answer right now.',
            'I will answer when I can.',
          ],
          right: 1,
          why: 'It gives a return date and a named person for urgent matters. The others leave the sender with nothing to do and nowhere to go.',
        },
      },
      {
        code: {
          title: 'Your Out-of-Office Reply',
          kind: 'write',
          prompt: para(
            'You are away Dec 22 to Jan 4 and back at work Jan 5. Maria Chen covers urgent repairs at 555-0142. Write the auto-reply.',
            'Include a `Subject:` line, the dates, who to contact for what, and a phone number or email. No apology paragraph.',
          ),
          starter: 'I am away.',
          tests: [
            { name: 'a Subject: line with substance', uses: SUBJECT },
            { name: 'says when you are back, with a date', uses: '\\b(back|return|reply|respond)\\b[^\\n]*\\b(Jan(uary|\\.)?\\s*5)', flags: 'i' },
            { name: 'names the person who covers', uses: 'Maria', },
            { name: 'gives a phone number or email', uses: '555-01\\d\\d|@' },
            { name: 'says what to do for something urgent', uses: 'urgent|emergency|repair', flags: 'i' },
            { name: 'between 25 and 80 words', words: [25, 80] },
          ],
          hints: [
            'Subject: Out of office until Jan 5',
            'Say the dates and when you will reply: I am away Dec 22 to Jan 4 and will reply on Jan 5.',
            'Then the handoff: For urgent repairs, call Maria Chen at 555-0142.',
          ],
          solution: lines(
            'Subject: Out of office until Jan 5',
            '',
            'Thank you for your message. I am away Dec 22 to Jan 4 and will reply when I am back on Jan 5.',
            '',
            'For urgent repairs while I am out, please call Maria Chen at 555-0142.',
            '',
            'Jordan Lee',
          ),
          review: 'A strong auto-reply has a subject with the return date, says when the writer is away and when they will reply, names a specific person and a phone number or email for urgent matters, and is short with no long apology.',
          after: 'A tenant with a burst pipe now knows exactly whom to call. That is the whole point.',
        },
      },
      {
        explain: {
          ask: 'Explain to a new hire when to use To, Cc and Bcc, and why reply-all needs care.',
          look: ['act', 'know', 'hidden', 'privacy', 'everyone'],
          model: 'To is for people who must act. Cc is for people who should know but need not act. Bcc hides recipients, so use it for a list of outsiders to keep their addresses private. Reply-all sends to everyone, so use it only when everyone needs the answer.',
        },
      },
      { say: 'Next time, another case from a real week: the meeting, and the notes that make it count.' },
    ],
    recap: [
      'Triage an inbox: answer in two minutes, schedule real work, hand off, file or delete.',
      'To is for action, Cc for information, Bcc for a list of outsiders. Reply-all only when everyone needs it.',
      'Email is a permanent record: keep it factual, send no passwords or SSNs, and check the recipient.',
      'An out-of-office reply is a handoff: the return date, a named person, and a way to reach them.',
    ],
    words: [
      { term: 'triage', means: 'Sorting a pile of tasks by urgency so you handle each one the right way.' },
      { term: 'Cc', means: 'Carbon copy: people who get a copy to stay informed. No action needed.' },
      { term: 'Bcc', means: 'Blind copy: recipients no one else on the email can see.' },
      { term: 'template', means: 'A saved message you reuse for answers you send often.' },
      { term: 'out-of-office reply', means: 'An automatic answer saying you are away, when you are back and who covers.' },
      { term: 'paper trail', means: 'The written record of what was said and decided, which email creates.' },
    ],
    homework: {
      deed: 'Triage your inbox for 20 minutes and set up one template',
      how: lines(
        '1. Open your email and set a 20-minute timer.',
        '2. Go through the newest 30 messages. Answer anything that takes under two minutes. Delete or file what needs no action.',
        '3. For the rest, write one next action and a day on a list or your calendar.',
        '4. Pick an answer you give often and save it as a template (in Gmail: Settings, See all settings, Advanced, Templates, then turn it on).',
        '5. Write an out-of-office reply in your own words, even if you are not going away. Save it as a draft.',
      ),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'eng202-11',
    title: 'On the Job: Meeting Notes and Action Items',
    minutes: 13,
    goals: [
      'Run a meeting from a short agenda with a clear purpose',
      'Record decisions and action items instead of everything said',
      'Send a follow-up within a day that people actually act on',
    ],
    steps: [
      {
        say: 'Every office job has meetings. Most waste time, and the cure is writing. Today the case is the Wednesday maintenance meeting at Oak Avenue.',
        board: {
          title: 'ENG 202 · Lesson 11: Meeting Notes',
          lines: [
            'The agenda: purpose and questions',
            'Notes: decisions and actions, not a transcript',
            'Action items: owner, task, date',
            'The follow-up email within 24 hours',
          ],
        },
      },
      { say: 'Jordan leads a 30-minute meeting each week with the crew and the leasing team. Without notes, by Thursday no one recalls who promised what.' },
      {
        say: 'The writing starts before the meeting, with the agenda. It goes in the calendar invite so people see it when they accept.',
        board: {
          title: 'A useful agenda',
          lines: [
            'Purpose: what must be decided or shared',
            'Three to five items, each a question or decision',
            'A time for each, and who leads it',
            'Anything to read or bring beforehand',
            'No agenda, no meeting: send an email instead',
          ],
        },
      },
      { say: 'Write agenda items as questions: "Who covers weekend on-call?" beats "Scheduling". A question can be answered. A topic can be talked about forever.' },
      {
        check: {
          ask: 'Which agenda item will get the meeting to a decision?',
          replies: [
            'Parking',
            'Parking lot lights: repair now or wait for the winter budget?',
            'Miscellaneous',
            'General discussion of facilities',
          ],
          right: 1,
          why: 'It is a question with two possible answers, so the group can settle it. The others are topics that invite talk without a result.',
        },
      },
      {
        say: 'During the meeting, someone takes notes. Do not write everything down. Write what people who attend, and people who miss it, will need later.',
        board: {
          title: 'What notes record',
          lines: [
            'Date, who attended, who sent regrets',
            'Decisions: what was settled, in one line each',
            'Action items: who does what, by when',
            'Open questions and who will find the answer',
            'Not a transcript. Not who said what in a quarrel',
          ],
        },
      },
      { say: 'Notes are not a record of every sentence. Keep decisions and tasks. A decision that is not written down gets reopened next week.' },
      {
        say: 'The most important line in a set of notes is the action item. A good one has three parts and nothing vague.',
        board: {
          title: 'An action item',
          lines: [
            'Owner: one named person, not "the team"',
            'Task: a verb and an object: "Call the lighting vendor"',
            'Date: a real day: "by Friday, Dec 4"',
            'Weak: "Look into lights"',
            'Strong: "Dev: get 2 lighting quotes by Fri, Dec 4"',
          ],
        },
      },
      {
        check: {
          ask: 'Which action item is written correctly?',
          replies: [
            'The team will look into the lights.',
            'Someone should get quotes soon.',
            'Dev: get two lighting quotes by Friday, Dec 4.',
            'Lights: follow up.',
          ],
          right: 2,
          why: 'It has a single owner, a clear task and a real date. "The team", "someone", "soon" and a bare label all leave room for nobody to do it.',
        },
      },
      {
        say: 'Then comes the follow-up email, which is the real product of the meeting. Send it the same day or the next morning, while people remember.',
        board: {
          title: 'The follow-up email',
          code: lines(
            'Subject: Notes: Maintenance meeting, Dec 2',
            '',
            'Decisions:',
            '- Repair the lot lights now.',
            '',
            'Action items:',
            '- Dev: get 2 lighting quotes by Fri, Dec 4',
            '- Maria: tell tenants by Thu, Dec 3',
          ),
        },
      },
      { say: 'Put it in the body of the email, not an attachment. People read the email, and few open the attachment. Keep it to one screen when you can.' },
      { say: 'The tools are simple: a shared document in Google Docs or Word online, and the calendar invite. Some teams add a task board, but plain email works.' },
      { say: 'Neutral wording matters. Notes can be read by the whole team and by the boss. Write "The group decided", not "Dev finally gave in".' },
      { pause: PAUSE },
      {
        code: {
          title: 'The Follow-Up Email',
          kind: 'write',
          prompt: para(
            'Here are messy meeting notes. Turn them into the follow-up email: a `Subject:` line, a `Decisions:` section, an `Action items:` section with an owner and a date on each item.',
            'Notes: Dec 2 meeting. Lot lights: Dev says they are dead, Maria thinks wait for budget, group decided to repair now. Dev will get two quotes by Friday, Dec 4. Maria will tell tenants by Thursday, Dec 3. Also somebody should look into the gate code.',
          ),
          starter: 'Dec 2 meeting. Lot lights: Dev says they are dead, Maria thinks wait for budget, group decided to repair now. Dev will get two quotes by Friday, Dec 4. Maria will tell tenants by Thursday, Dec 3. Also somebody should look into the gate code.',
          tests: [
            { name: 'a Subject: line with substance', uses: SUBJECT },
            { name: 'a Decisions: section', uses: 'Decisions?:', flags: 'i' },
            { name: 'an Action items: section', uses: 'Action items?:', flags: 'i' },
            { name: 'names Dev and Maria as owners', uses: '(Dev[^\\n]*Maria|Maria[^\\n]*Dev)|(Dev[\\s\\S]*Maria|Maria[\\s\\S]*Dev)', flags: 'i' },
            { name: 'gives at least two dates (by Friday, by Wed...)', count: WHEN, min: 2, flags: 'i' },
            { name: 'does not leave the gate code with "somebody"', lacks: 'somebody|someone should', flags: 'i' },
            { name: 'between 40 and 130 words', words: [40, 130] },
          ],
          hints: [
            'Subject: Notes: Maintenance meeting, Dec 2',
            'Decisions: - Repair the lot lights now. Then Action items: with Dev: ... by Friday, Dec 4 and Maria: ... by Thursday, Dec 3.',
            'The gate code has no owner. Either assign one (Jordan: check the gate code by Dec 9) or list it under Open questions with who will find out.',
          ],
          solution: lines(
            'Subject: Notes: Maintenance meeting, Dec 2',
            '',
            'Decisions:',
            '- Repair the lot lights now, not after the budget.',
            '',
            'Action items:',
            '- Dev: get two lighting quotes by Friday, Dec 4',
            '- Maria: tell tenants about the repair by Thursday, Dec 3',
            '- Jordan: check the gate code and report back by Wednesday, Dec 9',
          ),
          review: 'A strong follow-up has a clear subject, a short Decisions section, and an Action items section where each item has one named owner, a verb-led task and a real date. The vague "somebody should look into the gate code" is given an owner or listed as an open question. No transcript, no blame.',
          after: 'Everyone now knows what was decided and who owes what. That email is the meeting.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what makes an action item work, and when should the notes go out?',
          example: 'One named owner, a task that starts with a verb, a real date. Send the notes within a day, in the body of an email, with decisions first.',
        },
      },
      { say: 'Next, a harder case. Something went wrong at the building, and you have to write about it carefully.' },
    ],
    recap: [
      'A good meeting starts with an agenda of questions and a purpose, put in the invite.',
      'Notes record decisions, action items and open questions, not a transcript.',
      'An action item has one owner, a verb-led task and a real date.',
      'Send the follow-up within a day, in the body of the email, in neutral words.',
    ],
    words: [
      { term: 'agenda', means: 'The plan for a meeting: its purpose and the items to settle.' },
      { term: 'minutes', means: 'The short written record of a meeting: attendance, decisions and tasks.' },
      { term: 'action item', means: 'A task from a meeting with an owner, a verb and a date.' },
      { term: 'owner', means: 'The one named person responsible for getting a task done.' },
      { term: 'open question', means: 'A matter the meeting could not settle, with who will find the answer.' },
    ],
    homework: {
      deed: 'Write real notes and a follow-up for a meeting you attend or hold',
      how: lines(
        '1. Pick a real meeting this week: a class group, a club, a shift huddle, or a call with a family member about plans. If you have none, hold a 10-minute one.',
        '2. Before it, write a three-item agenda, each item as a question, and share it.',
        '3. During it, take notes with only decisions, action items and open questions.',
        '4. Write each action item with an owner, a verb and a date.',
        '5. Send the follow-up email the same day. Keep a copy.',
      ),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'eng202-12',
    title: 'On the Job: Incident Reports and Client Updates',
    minutes: 14,
    goals: [
      'Write an incident report with facts, times and actions, and no blame',
      'Separate what you saw from what you think happened',
      'Send the person affected an update that says what is next',
    ],
    steps: [
      {
        say: 'Today is the case nobody wants. At 6:40 this morning a pipe burst in the third-floor hallway at Oak Avenue. You must now write it up.',
        board: {
          title: 'ENG 202 · Lesson 12: Incident Reports',
          lines: [
            'Facts first: who, what, where, when',
            'What you saw vs. what you think',
            'No blame, no guesses',
            'The update to the people affected',
          ],
        },
      },
      { say: 'Many jobs write incident reports: a fall, a burst pipe, a data error. It may go to a manager, an insurer, a lawyer, or a file.' },
      {
        say: 'That last case is why it must be careful. Years from now someone may read your report to decide what really happened, and they were not there.',
        board: {
          title: 'The incident report',
          lines: [
            'Date, time, place, and who wrote the report',
            'Who was involved or affected, by name and role',
            'Timeline: each event with its time, in order',
            'What was done: actions taken and by whom',
            'What happens next: repairs, follow-ups, open items',
          ],
        },
      },
      { say: 'Many employers have a form for this, or a template in a shared drive. Use it when there is one. If there is not, these five headings are a good start.' },
      {
        say: 'The key skill is separating fact from opinion. A fact is what you saw, heard or measured. An opinion or guess is what you think it means.',
        board: {
          title: 'Fact or guess?',
          lines: [
            'Fact: At 6:40 water was running from the ceiling.',
            'Guess: The pipe was probably old and neglected.',
            'Fact: Maintenance shut off the valve at 7:05.',
            'Opinion: Maintenance was too slow.',
            'Write facts. Label anything else "possible cause"',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence belongs in the report as written?',
          replies: [
            'The pipe was obviously old and the owner never fixed it.',
            'The night crew was careless and missed the leak.',
            'At 7:05 Dev Patel shut off the water at the main valve.',
            'Everyone panicked and nothing worked.',
          ],
          right: 2,
          why: 'It states who did what and when, and anyone could verify it. The others assign blame or describe feelings, which a reader cannot check.',
        },
      },
      { say: 'Use times and names. "A while later" becomes "7:05". "Somebody" becomes "Dev Patel, maintenance". A specific record is hard to dispute.' },
      { say: 'Never change a report later to look better, and never leave out a fact that hurts. If you learn more, add a dated note below. Honesty protects you.' },
      {
        say: 'Photos help. Take them before cleanup: the ceiling, the floor, the valve, the damaged items. Note the date, time and who took each one.',
      },
      {
        check: {
          ask: 'You find that you wrote the wrong time in your report. What do you do?',
          replies: [
            'Quietly change the time in the file.',
            'Add a dated correction below the report.',
            'Delete the whole report and rewrite it.',
            'Say nothing, since nobody will notice.',
          ],
          right: 1,
          why: 'A dated correction keeps the record honest and shows the original. Quiet edits look like a cover-up if anyone ever notices.',
        },
      },
      {
        say: 'Now the people affected. A second-floor tenant has water in the ceiling. Tell them what happened, what you are doing, and when they will hear next.',
        board: {
          title: 'The client update',
          lines: [
            'What happened: one or two plain sentences',
            'The effect on them, in terms of their own life',
            'What you have done, and what comes next',
            'When you will update them again',
            'A person and number to call',
          ],
        },
      },
      { say: 'Be warm but exact. "The leak has stopped; drying will take about three days" beats "Everything will be back to normal soon".' },
      { say: 'On fault and cost, check with your manager first. Who pays is for the company or its lawyers to say. Never hide facts, and never guess at blame.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the Incident Report',
          kind: 'write',
          prompt: para(
            'From these notes, write the facts of the incident: a pipe burst at 6:40 AM Dec 2 in the third-floor hallway. The night guard called Jordan at 6:42. Jordan arrived at 7:00. Dev Patel (maintenance) shut off the main valve at 7:05. Water reached two apartments on the second floor. Dev found the failed fitting at 7:30.',
            'Write a timeline with times, then a short Actions taken section. Facts only: no blame, no guessing.',
          ),
          starter: 'The old pipe burst because the owner was careless, and it took forever to shut the water off. Probably the fitting was bad.',
          tests: [
            { name: 'at least four times in the report', count: '\\b\\d{1,2}:\\d{2}', min: 4 },
            { name: 'names Dev Patel', uses: 'Dev Patel' },
            { name: 'mentions the valve being shut off', uses: 'valve', flags: 'i' },
            { name: 'an Actions taken section', uses: 'Actions? taken', flags: 'i' },
            { name: 'no blame or guesses', lacks: 'careless|obviously|probably|forever|negligen|old and|fault of', flags: 'i' },
            { name: 'between 60 and 170 words', words: [60, 170] },
          ],
          hints: [
            'Start with a line like: Incident: Pipe burst, third-floor hallway, Dec 2.',
            'Timeline: 6:40 AM pipe burst; 6:42 guard called Jordan; 7:00 Jordan arrived; 7:05 Dev Patel shut the main valve; 7:30 failed fitting found.',
            'Then Actions taken: valve shut off, water stopped, two second-floor apartments affected, fitting replaced or repair scheduled.',
          ],
          solution: lines(
            'Incident: Pipe burst, third-floor hallway, Oak Avenue, Dec 2.',
            '',
            'Timeline:',
            '6:40 AM: Pipe burst in the third-floor hallway.',
            '6:42 AM: The night guard called Jordan Lee.',
            '7:00 AM: Jordan arrived on site.',
            '7:05 AM: Dev Patel (maintenance) shut off the main valve.',
            '7:30 AM: Dev found the failed fitting.',
            '',
            'Actions taken: Water shut off at 7:05. Failed fitting found at 7:30. Water reached two apartments on the second floor.',
            '',
            'Next: the fitting needs repair. A date is not set yet.',
          ),
          review: 'A strong report lists events in time order with exact times and names, keeps to what happened, has an Actions taken section, and contains no blame, guesses or loaded words. It records that water reached two apartments and that the fitting failed, without saying why it failed.',
          after: 'Every line there can be checked. That is what makes a report hold up months later.',
        },
      },
      {
        code: {
          title: 'The Update to a Tenant',
          kind: 'write',
          prompt: para(
            'Write the email to the second-floor tenant whose ceiling got wet. Say what happened, what has been done, what comes next with a day, when you will update again, and a number to call (555-0142).',
            'Be warm and exact. Do not guess about blame or cost.',
          ),
          starter: 'Subject: Water\n\nHi, there was a problem.',
          tests: [
            { name: 'a Subject: line with substance', uses: SUBJECT },
            { name: 'says what happened', uses: 'pipe|leak|water', flags: 'i' },
            { name: 'says what comes next, with a day', uses: WHEN, flags: 'i' },
            { name: 'says when the next update comes', uses: 'update|next|let you know|follow up', flags: 'i' },
            { name: 'gives the number 555-0142', uses: '555-0142' },
            { name: 'no blame or promises of cost', lacks: 'careless|negligen|we will pay|your fault|free of charge', flags: 'i' },
            { name: 'between 50 and 140 words', words: [50, 140] },
          ],
          hints: [
            'Subject: Water in your ceiling: what happened and what is next',
            'Say it plainly: A pipe in the third-floor hallway burst at 6:40 this morning, and water reached your ceiling. The water is shut off.',
            'Then next steps with a day, when you will update them, and Questions? Call 555-0142.',
          ],
          solution: lines(
            'Subject: Water in your ceiling: what happened and what is next',
            '',
            'Hi Ms. Alvarez,',
            '',
            'A pipe in the third-floor hallway burst at 6:40 this morning, and water reached your ceiling. The water has been shut off, and the leak has stopped.',
            '',
            'Next, a crew will inspect and dry your ceiling by Thursday. I will update you by Wednesday evening.',
            '',
            'If you see new water or have questions, call 555-0142 any time.',
            '',
            'Jordan Lee',
          ),
          review: 'A strong update says in plain words what happened and that it has stopped, explains what will be done next with a day, promises a next update, and gives a phone number. It does not blame anyone or promise payment.',
          after: 'Plain, exact and kind. Tenants forgive an accident, and a silence is what they do not forgive.',
        },
      },
      {
        explain: {
          ask: 'Explain why an incident report sticks to facts, times and names and leaves out guesses.',
          look: ['facts', 'times', 'later', 'check', 'blame'],
          model: 'Someone may read the report months later to learn what happened, and they cannot check a guess or a feeling. Times, names and what was done can be checked. Blame and guesses can be wrong, unfair, or used against you.',
        },
      },
      { say: 'Next time, the case every one of you will face: applying for the job, and the writing around it.' },
    ],
    recap: [
      'An incident report has the date, place and people, a timed timeline, actions taken, and next steps.',
      'Write facts: what you saw, heard or measured. Label guesses, or leave them out.',
      'Never edit a report quietly. Add a dated correction, and never hide a fact.',
      'A client update says what happened, what is done, what is next with a day, and when they will hear again.',
    ],
    words: [
      { term: 'incident report', means: 'A written record of an event: who, what, where, when, and what was done.' },
      { term: 'timeline', means: 'Events listed in order, each with its time.' },
      { term: 'fact', means: 'Something you saw, heard or measured, which others can check.' },
      { term: 'liability', means: 'Legal responsibility for harm or cost. Wording on it is for a manager or lawyer.' },
      { term: 'update', means: 'A message saying where things stand now and what happens next.' },
    ],
    homework: {
      deed: 'Write a fact-only report of a small real incident from your own life',
      how: lines(
        '1. Pick a small real event: a late bus, a spilled drink at work, a package that never came, a computer crash.',
        '2. Write a timeline with the real times, in order.',
        '3. Write what was done, by whom. Use names or roles.',
        '4. Go through it and cross out every guess, opinion or blame. Keep only what someone else could check.',
        '5. Write a three-sentence update to the person affected: what happened, what is done, what is next.',
      ),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'eng202-13',
    title: 'On the Job: The Application Packet and Follow-Up',
    minutes: 14,
    goals: [
      'Read a job posting and assemble a packet that answers it honestly',
      'Prepare for an application portal and for the software that screens it',
      'Write the thank-you note that follows an interview',
    ],
    steps: [
      {
        say: 'Last case of unit three. Jordan wants a new job: assistant property manager at Pine Ridge Properties. Today you build the packet.',
        board: {
          title: 'ENG 202 · Lesson 13: The Application Packet',
          lines: [
            'Read the posting like a customer',
            'Résumé, cover letter, portal and references',
            'Honesty, and the questions about pay',
            'The thank-you note after the interview',
          ],
        },
      },
      {
        say: 'Start with the posting. Treat it as a list of what the employer needs. Underline duties, skills and anything marked "required".',
        board: {
          title: 'Read the posting',
          lines: [
            'Duties: what you will do all day',
            'Required vs. preferred: both matter, not equally',
            'Repeated words show what they care about most',
            'Note the deadline and how to apply',
            'Apply even if you meet most, not all, of it',
          ],
        },
      },
      { say: 'A cover letter is half a page. Open with the job and your best match, give two proofs from your work, and close by asking for an interview.' },
      { say: 'Then list the three things they want most, and your true evidence for each. That list guides your résumé, your letter and your interview answers.' },
      {
        say: 'The packet is usually a résumé, a cover letter and sometimes a list of references. Tailor each to this job. A letter that fits any job fits none.',
        board: {
          title: 'The packet',
          lines: [
            'Résumé: one page, bullets with numbers',
            'Cover letter: half a page, the three things they want',
            'References: three people, who agreed first',
            'File names: Lee_Jordan_Resume.pdf, not final2.docx',
            'PDF unless the posting asks for another type',
          ],
        },
      },
      { say: 'Ask people before you list them as references, and tell them about the job. A reference who is surprised by a call is a weak reference.' },
      {
        check: {
          ask: 'Which file name will an employer like to see?',
          replies: [
            'resume final FINAL v3.docx',
            'Lee_Jordan_Resume.pdf',
            'document1.pdf',
            'new resume (2).pdf',
          ],
          right: 1,
          why: 'It names the person and the document, so a recruiter with fifty files can find it. The others say nothing, and "final v3" looks careless.',
        },
      },
      {
        say: 'Larger employers use an application portal feeding an applicant tracking system, where software and people search for keywords from the posting.',
        board: {
          title: 'Portals and screening software',
          lines: [
            'Use plain formatting: no tables, columns or text boxes',
            'Use the words of the posting where they are true',
            'Paste a plain-text copy of your letter if asked',
            'Save your answers to long questions in a document first',
            'Keep a log: date, job, link, what you sent',
          ],
        },
      },
      { say: 'Keep a simple log in a spreadsheet: date, company, title, link, what you sent, when to follow up. Interviews come weeks after you apply.' },
      {
        say: 'Honesty is the rule. Do not claim a degree, a title or a skill you do not have. Employers check, and a found lie can lose the job even years later.',
      },
      { say: 'Some forms ask for desired pay. Look up the usual range for the job in your area on a government or job-board source, and give a range.' },
      {
        check: {
          ask: 'The portal asks which software you know. You have used Excel for two years but never Yardi. What do you write?',
          replies: [
            'List both, since you can learn Yardi fast.',
            'List Excel, and say you are ready to learn Yardi.',
            'Leave the question blank.',
            'List Excel, Yardi and everything else on the posting.',
          ],
          right: 1,
          why: 'It is true and shows willingness. Claiming a tool you never used gets exposed in the first week, and a blank answer can drop you from the pile.',
        },
      },
      {
        say: 'After the interview, send a thank-you note within 24 hours. It takes five minutes and many candidates skip it, so yours is remembered.',
        board: {
          title: 'The thank-you note',
          lines: [
            'Send it within 24 hours, by email',
            'Thank them for the time, in a clause',
            'Name one specific thing from the conversation',
            'Say why you are a fit, in one sentence',
            'Close with the next step. Keep it under 120 words',
          ],
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'The Thank-You Note',
          kind: 'write',
          prompt: para(
            'Jordan interviewed with Ms. Grant at Pine Ridge Properties this morning. She said the team is moving to a new maintenance request system next month. Jordan has set up a request form before. Write the thank-you email.',
            'Include a `Subject:` line, a thank-you, that specific thing from the conversation, one sentence on why you are a fit, and the next step. No "just".',
          ),
          starter: 'Subject: Thanks\n\nThanks for your time. I really want this job.',
          tests: [
            { name: 'a Subject: line with substance', uses: SUBJECT },
            { name: 'thanks the interviewer', uses: 'thank', flags: 'i' },
            { name: 'names the maintenance request system from the talk', uses: 'maintenance request|request system|new system', flags: 'i' },
            { name: 'says why you are a fit', uses: 'experience|set up|built|fit|ready|strong', flags: 'i' },
            { name: 'states a next step', uses: 'next step|look forward|happy to|send|follow', flags: 'i' },
            { name: 'no "just" and no begging', lacks: '\\bjust\\b|really want|please hire|pick me', flags: 'i' },
            { name: 'between 50 and 120 words', words: [50, 120] },
          ],
          hints: [
            'Subject: Thank you: Assistant Property Manager interview',
            'Say it: Thank you for meeting with me this morning. I was glad to hear about the move to a new maintenance request system next month.',
            'Then one sentence of fit (you have set up a request form before) and a next step: I am happy to send examples of that work.',
          ],
          solution: lines(
            'Subject: Thank you: Assistant Property Manager interview',
            '',
            'Dear Ms. Grant,',
            '',
            'Thank you for meeting with me this morning. I was glad to hear that your team is moving to a new maintenance request system next month.',
            '',
            'I have set up a request form before, and I would enjoy helping tenants and the crew through the change. I am happy to send examples of that work.',
            '',
            'I look forward to hearing about the next step.',
            '',
            'Sincerely,',
            'Jordan Lee',
          ),
          review: 'A strong note has a clear subject, thanks her for her time, refers to a specific thing from the interview (the new maintenance request system), connects it to the writer\'s own experience in one sentence, and ends with a next step. It is brief and confident, with no begging and no filler.',
          after: 'Specific, short and sent the same day. Many candidates stop at the interview. You will not.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how do you build an honest, tailored application packet?',
          example: 'Read the posting, list the three things they want and my true evidence, tailor the résumé and letter, plain formatting for the software, ask my references, and thank them after.',
        },
      },
      { say: 'Unit three is done. Next, unit four: your own project, a one-page proposal you will really send. First, the plan.' },
    ],
    recap: [
      'Read a posting for duties, required skills and repeated words, then list the three things they want most.',
      'The packet is a tailored résumé and letter, references who agreed, and plain, clearly named files.',
      'Portals and screening software reward plain formatting and the posting\'s own true words. Keep a log.',
      'Never claim what you have not done. Thank the interviewer within a day, with one specific point.',
    ],
    words: [
      { term: 'posting', means: 'The employer\'s written description of the job and what they want.' },
      { term: 'tailor', means: 'Adjust a résumé and letter to fit one particular job truthfully.' },
      { term: 'reference', means: 'A person who agrees to tell an employer about your work.' },
      { term: 'portal', means: 'The employer\'s website where you submit an application.' },
      { term: 'thank-you note', means: 'A short email after an interview, with one specific point from it.' },
    ],
    homework: {
      deed: 'Build a tailored application packet for one real job posting',
      how: lines(
        '1. Find one real posting you would like: an internship, a part-time job or a full-time job.',
        '2. Underline the duties and the repeated words. List the three things they want most and your true evidence for each.',
        '3. Tailor your résumé bullets and write a half-page cover letter that speaks to those three things.',
        '4. Save both as PDFs with clear names, and start a log: date, company, title, link, what you sent.',
        '5. Write the thank-you note you would send after an interview there, and keep it as a template.',
      ),
      link: 'https://www.careeronestop.org/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'eng202-14',
    title: 'Your Project: Plan the One-Page Proposal',
    minutes: 13,
    goals: [
      'Choose a real proposal you can send to a real person',
      'Name the reader, the ask, the evidence and the cost',
      'Plan the answer to the doubt the reader will have',
    ],
    steps: [
      {
        say: 'Welcome to unit four: your project. Over four lessons you will write one real proposal, send it to a real person, and keep it. Today we plan it.',
        board: {
          title: 'ENG 202 · Lesson 14: Plan the Proposal',
          lines: [
            'The project: a one-page proposal you really send',
            'Lesson 14 plan · 15 draft · 16 test and revise · 17 send',
            'Today: the reader, the ask, the evidence, the cost',
            'Each lesson\'s homework is that step, done in real life',
          ],
        },
      },
      { say: 'A proposal asks someone with the power to say yes to approve a plan. You learned its shape in unit one. Now you will write one yourself.' },
      {
        say: 'Pick something a person can say yes to, and that you actually want. The best projects are small, specific and honest.',
        board: {
          title: 'Choose a real proposal',
          lines: [
            'A club adviser: $240 for supplies for a spring event',
            'A boss: a changed shift, a task, or a small training course',
            'A landlord: a repair, a paint job, or a pet addition',
            'A professor or dean: a project that fits an assignment',
            'Test: someone can say yes, and you would send it',
          ],
        },
      },
      { say: 'Do not pick something huge, like a raise you have not prepared for, or a favor that is not yours to ask. One clear yes is the goal.' },
      {
        say: 'Next, the reader. Proposals fail when the writer thinks about what they want and forgets what the reader needs. Ask four questions.',
        board: {
          title: 'Know the reader',
          lines: [
            'Who decides, by name? Not "the school"',
            'What do they care about: money, time, risk, reputation?',
            'What have they said no or yes to before?',
            'How do they like to be asked: email, a page, a meeting?',
            'What will they do with the page when they finish?',
          ],
        },
      },
      {
        check: {
          ask: 'You want a club budget. Who is the right reader for your proposal?',
          replies: [
            'The school in general',
            'Anyone who will listen',
            'The adviser or office that approves club spending, by name',
            'Your friends in the club',
          ],
          right: 2,
          why: 'Only a named person with authority can say yes. Writing to "the school" or to friends gets sympathy and no decision.',
        },
      },
      {
        say: 'The ask comes next. State the smallest yes that gets you what you need. "Please approve $240 by March 1" beats "I hope you can help us out."',
        board: {
          title: 'A strong ask',
          lines: [
            'One request, in one sentence',
            'A number: dollars, hours, a date, a quantity',
            'A deadline the reader can meet',
            'Smaller is easier to approve than vague',
            'Weak: "support for our event"',
          ],
        },
      },
      { say: 'Evidence makes the ask believable. Pick three facts, each with a source: a quote, a price list, a survey of ten people, or an official number.' },
      {
        say: 'A cost is the number readers look for first. Work it out carefully, because a wrong total ends the proposal and your credibility with it.',
      },
      {
        solve: {
          title: 'Check the cost',
          prompt: 'A club wants 12 shirts at $14.50 each, plus $18 shipping. What is the total cost?',
          answer: 192,
          tolerance: 0,
          unit: 'dollars',
          accept: ['$192', '192.00'],
          hints: ['Multiply first: 12 shirts times the price of one.', '12 × 14.50 = 174. Then add the shipping.'],
          solution: '12 × $14.50 = $174. Add $18 shipping: $174 + $18 = $192.',
          after: 'Right: $192. Show the line items in your proposal as well as the total, so a reader can check.',
        },
      },
      {
        check: {
          ask: 'Which piece of evidence is the strongest in a request for $240?',
          replies: [
            'Everyone agrees it is a great idea.',
            'Two printed quotes: $215 and $240, attached.',
            'It will be fun and good for the school.',
            'We really need it.',
          ],
          right: 1,
          why: 'Quotes are checkable facts that justify the amount. Opinions and need-statements give the reader nothing to verify.',
        },
      },
      {
        say: 'Last piece of the plan: the doubt. Every reader has an objection, even when they like the idea. Guess it now, and plan a fact that answers it.',
        board: {
          title: 'The doubt',
          lines: [
            'Cost: "We do not have the budget."',
            'Time: "I do not have time to run this."',
            'Risk: "What if it goes wrong?"',
            'Fairness: "Others will ask for the same."',
            'Answer the biggest one, early and briefly',
          ],
        },
      },
      { say: 'Write each fact so a stranger could check it. "Print Shop quoted $192 on Nov 20" can be checked. "It is cheap" cannot.' },
      { say: 'Ask someone who knows the reader, if you can. A teammate, a friend of the adviser, someone who worked there. Their guess about the doubt beats yours.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Your Proposal Plan',
          kind: 'write',
          prompt: para(
            'Write the plan for your real proposal as six labeled lines: `Reader:`, `Ask:`, `Evidence:`, `Cost:`, `Objection:` and `Deadline:`. Be specific: a name, a number, a date.',
            'If you have not chosen yet, plan the club shirts: $192 from the activities adviser, Ms. Roy.',
          ),
          starter: lines('Reader:', 'Ask:', 'Evidence:', 'Cost:', 'Objection:', 'Deadline:'),
          tests: [
            { name: 'a Reader: line', uses: 'Reader:\\s*\\S', flags: 'i' },
            { name: 'an Ask: line', uses: 'Ask:\\s*\\S', flags: 'i' },
            { name: 'an Evidence: line', uses: 'Evidence:\\s*\\S', flags: 'i' },
            { name: 'a Cost: line with a dollar amount', uses: 'Cost:[^\\n]*\\$\\s?\\d', flags: 'i' },
            { name: 'an Objection: line', uses: 'Objection:\\s*\\S', flags: 'i' },
            { name: 'a Deadline: line with a day or date', uses: 'Deadline:[^\\n]*(\\d|mon|tue|wed|thu|fri|sat|sun|jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)', flags: 'i' },
            { name: 'no vague words', lacks: '\\b(something|stuff|things|somehow)\\b', flags: 'i' },
            { name: 'between 40 and 150 words', words: [40, 150] },
          ],
          hints: [
            'Reader: a named person who can say yes, such as Ms. Roy, the activities adviser.',
            'Ask: Please approve $192 for 12 club shirts by March 1. Cost: 12 shirts at $14.50 plus $18 shipping = $192.',
            'Evidence: two quotes and how many members are going. Objection: the budget, so say what is left in the account. Deadline: March 1.',
          ],
          solution: lines(
            'Reader: Ms. Roy, the activities adviser, who approves club spending.',
            'Ask: Please approve $192 for 12 club shirts for the spring volunteer day.',
            'Evidence: Two quotes (Print Shop $192, Quick Tees $221); 12 members signed up; the club has $60 of its own set aside.',
            'Cost: 12 shirts at $14.50 each, plus $18 shipping, is $192.',
            'Objection: The activities budget is tight, so show that the club has $60 of its own set aside and offer 8 shirts for $134 as a smaller order.',
            'Deadline: March 1, so the shirts arrive before the event on March 22.',
          ),
          review: 'A strong plan names a specific reader with authority, states a single ask with a dollar figure, lists checkable evidence, shows the cost arithmetic, names the reader\'s likely objection and how the writer will answer it, and gives a real deadline. No vague words.',
          after: 'That plan is half your proposal. Next time you will turn it into a page.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what do you need to know before you write a proposal?',
          example: 'Who decides, what they care about, my one specific ask with a number and a date, three checkable facts, the real cost, and the doubt they will have.',
        },
      },
      { say: 'Homework is the plan, done in real life. Next time we draft the page.' },
    ],
    recap: [
      'Choose a proposal a named person can say yes to, small, specific and honest.',
      'Know the reader: who decides, what they care about, and how they like to be asked.',
      'Make one ask with a number and a deadline, and back it with three checkable facts and a cost.',
      'Guess the reader\'s doubt now, and plan the fact that answers it.',
    ],
    words: [
      { term: 'proposal', means: 'A written request asking someone with authority to approve a plan.' },
      { term: 'decision-maker', means: 'The person who can actually say yes to your request.' },
      { term: 'evidence', means: 'Checkable facts, quotes and numbers that make an ask believable.' },
      { term: 'objection', means: 'The doubt or reason a reader might give for saying no.' },
      { term: 'line item', means: 'One cost on its own line, such as 12 shirts at $14.50.' },
    ],
    homework: {
      deed: 'Choose your real proposal and write its six-line plan',
      how: lines(
        '1. Choose one real proposal: a club budget, a shift change, a repair, a project for a class. Make sure a named person can say yes.',
        '2. Find out who decides, and what they care about. Ask someone who knows them if you can.',
        '3. Write the six lines: Reader, Ask (with a number), Evidence (three facts with sources), Cost (with the arithmetic), Objection, Deadline.',
        '4. Get one real quote or price, and write down where it came from.',
        '5. Save the plan in a file called Proposal_Plan. It is the base for lesson 15.',
      ),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'eng202-15',
    title: 'Your Project: Draft the Page',
    minutes: 14,
    goals: [
      'Turn the plan into a one-page proposal in five labeled parts',
      'Open with the ask, the cost and the date',
      'Answer the reader\'s doubt before they raise it',
    ],
    steps: [
      {
        say: 'Today you draft. Last time you made a plan; the draft is just the plan in sentences. Do not aim for perfect. Aim for done, then improve.',
        board: {
          title: 'ENG 202 · Lesson 15: Draft the Page',
          lines: [
            'Five parts: bottom line, why, plan, cost, next step',
            'The first two sentences carry the proposal',
            'The doubt answered, briefly',
            'One page: about 250 words',
          ],
        },
      },
      { say: 'Write the first draft fast, and ugly if you must. A page you can fix beats a blank one. Editing comes in lesson 16, and it is a separate job.' },
      {
        say: 'Here is the shape, from unit one, with each part\'s job.',
        board: {
          title: 'The one-page proposal',
          lines: [
            'Bottom line: the ask, the cost, the date, in two sentences',
            'Why: the reader\'s problem or goal, with one fact',
            'Plan: what you will do, in three short bullets',
            'Cost: the line items and the total',
            'Next step: what you need, and by when',
          ],
        },
      },
      { say: 'The bottom line goes first and stands alone. If the reader stops there, they know what you want, how much it costs, and when you need an answer.' },
      {
        say: 'Here is a bottom line done well, from the shirt request.',
        board: {
          title: 'A bottom line',
          code: lines(
            'Subject: Request: $192 for club shirts by Mar 1',
            '',
            'Ms. Roy,',
            '',
            'I am asking you to approve $192 for 12',
            'shirts for the Spring Volunteer Day. I need',
            'your answer by March 1 so they arrive in time.',
          ),
        },
      },
      {
        check: {
          ask: 'Which opening sentence is the strongest?',
          replies: [
            'I wanted to reach out about a little idea we had.',
            'Our club has been thinking about the spring and many members care.',
            'Please approve $192 for 12 shirts for Volunteer Day by March 1.',
            'Budget season is stressful, and I know you are busy.',
          ],
          right: 2,
          why: 'It has the ask, the amount and the date in one line. The others start with warm-up or feelings, and the reader has to hunt for the request.',
        },
      },
      {
        code: {
          title: 'Your Opening Lines',
          kind: 'write',
          prompt: para(
            'Write the opening of your proposal: two or three sentences that state the ask, the cost and the date. Start with the ask. Use your own project, or the shirts ($192, March 1).',
            'No warm-up and no "I was wondering".',
          ),
          starter: 'I was wondering if maybe we could talk about something.',
          tests: [
            { name: 'has a dollar amount', uses: '\\$\\s?\\d' },
            { name: 'has a deadline', uses: WHEN, flags: 'i' },
            { name: 'makes the ask plainly', uses: 'please|asking|request|approve|need', flags: 'i' },
            { name: 'no warm-up or hedging', lacks: WARMUP + '|\\bmaybe\\b|\\bsomething\\b', flags: 'i' },
            { name: 'between 20 and 60 words', words: [20, 60] },
          ],
          hints: [
            'Start with: Please approve ... for ... by ...',
            'Include the cost: Please approve $192 for 12 shirts for the Spring Volunteer Day.',
            'Add why the date matters: I need your answer by March 1 so they arrive before the event.',
          ],
          solution: 'Please approve $192 for 12 club shirts for the Spring Volunteer Day on March 22. I need your answer by March 1 so the order arrives in time.',
          review: 'A strong opening states the ask first, includes the dollar amount and a real deadline, gives a reason for the date, and has no warm-up or hedging.',
          after: 'Two sentences, and the reader already knows what you want.',
        },
      },
      {
        say: 'The why section is one short paragraph, written in the reader\'s terms. Start with what they care about, not with what you want.',
        board: {
          title: 'The why',
          lines: [
            'Start with their goal: visible service, pride, safety',
            'One fact from your evidence list',
            'Then, in one line, how your plan serves the goal',
            'Not: "We really want this."',
            'Yes: "Volunteers wearing shirts are easy to find."',
          ],
        },
      },
      { say: 'The plan comes in three bullets, each starting with a verb: order, collect, deliver. Short and parallel, as unit one taught.' },
      { say: 'The cost is a line per item and a total, as in lesson 14. Put it where the eye finds it: a short list or a small table.' },
      {
        say: 'Now answer the doubt, in one or two sentences, inside the page. Start with the doubt in the reader\'s terms, then give a fact.',
        board: {
          title: 'Answer the doubt',
          lines: [
            'Name it fairly: "You may worry about the budget."',
            'Answer with a fact: "We raised $60 ourselves."',
            'Offer a safeguard: a smaller version, a trial, a report back',
            'Do not argue, and do not claim there is no risk',
          ],
        },
      },
      { say: 'Offering a smaller version helps a lot. "If $192 is too much, we can do 8 shirts for $134" gives the reader a way to say yes instead of no.' },
      {
        check: {
          ask: 'Where should the answer to the reader\'s doubt go in the proposal?',
          replies: [
            'Nowhere. Raising a doubt only plants it.',
            'In a footnote at the end.',
            'Inside the page, in a sentence or two, with a fact.',
            'In a separate email after they say no.',
          ],
          right: 2,
          why: 'A doubt you do not answer still sits in the reader\'s mind. A fair, brief answer with a fact shows you thought it through.',
        },
      },
      { say: 'Close with the next step. What do you need, from whom, by when? "Reply by March 1 to approve, or tell me what to change." Then thank them and sign.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Draft Your Proposal',
          kind: 'write',
          prompt: para(
            'Write the whole one-page proposal about 150 to 330 words. Use these labels: `Bottom line:`, `Why:`, `Plan:`, `Cost:` and `Next step:`.',
            'Start with a `Subject:` line. Put the ask, a dollar amount and a date in the bottom line. Use your own project, or the shirts.',
          ),
          starter: lines(
            'Subject: ',
            '',
            'Bottom line:',
            '',
            'Why:',
            '',
            'Plan:',
            '',
            'Cost:',
            '',
            'Next step:',
          ),
          tests: [
            { name: 'a Subject: line with substance', uses: SUBJECT },
            { name: 'a Bottom line: part', uses: 'Bottom line:\\s*\\S', flags: 'i' },
            { name: 'a Why: part', uses: 'Why:\\s*\\S', flags: 'i' },
            { name: 'a Plan: part', uses: 'Plan:\\s*\\S', flags: 'i' },
            { name: 'a Cost: part with a dollar amount', uses: 'Cost:[\\s\\S]*\\$\\s?\\d', flags: 'i' },
            { name: 'a Next step: part with a day', uses: 'Next step:[\\s\\S]*' + WHEN.slice(0), flags: 'i' },
            { name: 'no warm-up lines', lacks: WARMUP, flags: 'i' },
            { name: 'between 150 and 330 words', words: [150, 330] },
          ],
          hints: [
            'Fill the bottom line first: Please approve $192 for 12 shirts for the Spring Volunteer Day by March 1.',
            'Why: one reader-centered fact. Plan: three bullets starting with verbs. Cost: line items and a total.',
            'Next step: Please reply by March 1 to approve, or tell me what to change. Then thank them and sign.',
          ],
          solution: lines(
            'Subject: Request: $192 for club shirts by March 1',
            '',
            'Ms. Roy,',
            '',
            'Bottom line: Please approve $192 for 12 shirts for the Spring Volunteer Day on March 22. I need your answer by March 1 so the order arrives in time.',
            '',
            'Why: Volunteers in matching shirts are easy for visitors to find, and 12 members have signed up. The shirts can be worn at the fall food drive as well, so they get use all year.',
            '',
            'Plan:',
            '- Order 12 shirts from Print Shop by March 2',
            '- Hand them out at the club meeting on March 15',
            '- Report the turnout to you after the event',
            '',
            'Cost: 12 shirts at $14.50 = $174, plus $18 shipping = $192. Quick Tees quoted $221.',
            '',
            'Next step: Please reply by March 1 to approve, or tell me what to change. If $192 is too much, I can do 8 shirts for $134.',
            '',
            'Thank you,',
            'Alex Kim',
          ),
          review: 'A strong draft has a subject naming the ask, a bottom line with the ask, cost and date, a short reader-centered why with a fact, a plan of three parallel bullets, a cost with line items and a total, and a next step with a deadline. It answers the likely doubt (a smaller option) and has no warm-up.',
          after: 'That is a complete proposal. It will not be perfect. Lesson 16 is where it becomes good.',
        },
      },
      {
        explain: {
          ask: 'Explain why the first two sentences of a proposal carry the whole request.',
          look: ['ask', 'cost', 'date', 'stop', 'busy'],
          model: 'Readers are busy and may stop early. If the first two sentences hold the ask, the cost and the date, the reader knows what is wanted and can decide, even if they read nothing else.',
        },
      },
      { say: 'Homework is your own draft. Next time you will test it on a real reader, then revise.' },
    ],
    recap: [
      'A one-page proposal has five parts: bottom line, why, plan, cost and next step.',
      'The first two sentences hold the ask, the cost and the date.',
      'The why starts with the reader\'s goal and one fact. The plan is three parallel bullets.',
      'Answer the doubt inside the page, and offer a smaller version.',
    ],
    words: [
      { term: 'first draft', means: 'The first full version, written fast, to be improved later.' },
      { term: 'bottom line', means: 'The ask, cost and date, stated first so the reader can decide quickly.' },
      { term: 'safeguard', means: 'A smaller version, trial or report back that lowers the reader\'s risk.' },
      { term: 'next step', means: 'What you need from the reader, and by when.' },
      { term: 'plan', means: 'The short list of actions you will take if the proposal is approved.' },
    ],
    homework: {
      deed: 'Write the full first draft of your real one-page proposal',
      how: lines(
        '1. Open your Proposal_Plan file from lesson 14.',
        '2. Start with the Subject line and a bottom line: ask, cost, date.',
        '3. Write the Why: the reader\'s goal and one fact.',
        '4. Write the Plan as three bullets, each starting with a verb, and the Cost with line items and a total.',
        '5. Answer the doubt in one or two sentences, and close with the next step and date.',
        '6. Count the words. Aim for about 250, and save it as Proposal_Draft1.',
      ),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'eng202-16',
    title: 'Your Project: Test It on a Reader and Revise',
    minutes: 13,
    goals: [
      'Run the 60-second cold-reader test and ask for useful feedback',
      'Revise in three passes using what the reader told you',
      'Check numbers, names and tone before it goes out',
    ],
    steps: [
      {
        say: 'You have a draft. You cannot judge it, because you know what you meant. Today you get a real reader, learn what they see, and revise.',
        board: {
          title: 'ENG 202 · Lesson 16: Test and Revise',
          lines: [
            'The 60-second cold-reader test',
            'Questions that get useful feedback',
            'Revise: point, cuts, polish',
            'Final checks: numbers, names, tone',
          ],
        },
      },
      {
        say: 'Find someone who has not seen the proposal. Ideally someone like the real reader, but a friend or family member will do. Give them one minute.',
        board: {
          title: 'The 60-second test',
          lines: [
            'Hand it over. Say nothing. Start a timer',
            'After 60 seconds, take it back',
            'Ask: "What is this asking for?"',
            'Ask: "What did you decide or want to ask me?"',
            'Their answers are the result. Do not defend',
          ],
        },
      },
      { say: 'If they say "$192 for shirts, answer by March 1", the opening works. If they guess or get the amount wrong, the point is buried. That is the finding.' },
      {
        say: 'Then ask three more things, and write the answers down without arguing. Arguing teaches people to stop telling you.',
        board: {
          title: 'Ask for what you can use',
          lines: [
            'Where did you get lost or bored?',
            'What would you want to know that is not here?',
            'What would worry you if you were the decider?',
            'Not: "Is it good?" Everyone says yes',
            'Thank them, and change only what helps',
          ],
        },
      },
      {
        check: {
          ask: 'Your tester says, "It was fine." What should you do next?',
          replies: [
            'Send it, since it is approved.',
            'Ask, "What is it asking for, and what would worry you?"',
            'Argue that it is better than fine.',
            'Find a different tester who will be nicer.',
          ],
          right: 1,
          why: 'Politeness hides problems. Asking what it is asking for, and what would worry them, gets facts you can fix, not praise.',
        },
      },
      {
        say: 'Now revise in the three passes from lesson 7. Pass one, the point: is the ask in the first two sentences, and did the test confirm it?',
        board: {
          title: 'Revise in three passes',
          lines: [
            'Point: ask, cost and date first. Fix what they missed',
            'Cuts: a third of the words where you can. Keep the facts',
            'Polish: parallel bullets, plain verbs, names, dates',
            'Add only what answers a real worry from the tester',
            'Read it aloud one last time',
          ],
        },
      },
      {
        solve: {
          title: 'How much did you cut?',
          prompt: 'Your draft was 340 words. After cutting, it is 272 words. By what percent did you cut it?',
          answer: 20,
          tolerance: 0.2,
          unit: 'percent',
          accept: ['20%', '20 percent'],
          hints: ['Subtract the new length from the old to find the words cut.', 'Divide by the old length, 340, and convert to a percent.'],
          solution: '340 − 272 = 68 words cut. 68 ÷ 340 = 0.20, so you cut 20%.',
          after: 'A fifth shorter and nothing lost. Most first drafts can take that.',
        },
      },
      { say: 'Choose your tester with care. Pick someone close to the real reader: a club officer for an adviser, a coworker for a manager. Not a fan.' },
      { say: 'Test with two people if you can. One reader may miss a point by accident. Two who miss the same point have found a real problem.' },
      { say: 'Before you revise, sort what the tester said. Fix anything that two readers would hit, such as a missed ask. A single odd taste is only an opinion.' },
      { say: 'Be strict about additions. A tester\'s worry becomes a sentence or a number, not a new paragraph. A proposal past one page loses readers.' },
      {
        say: 'Final checks come last, because every edit can add an error. Do them in order, slowly, and out loud.',
        board: {
          title: 'The last checks',
          lines: [
            'Numbers: redo the arithmetic. Total = sum of lines',
            'Dates: day of the week and date match the calendar',
            'Names: spell the reader\'s name as they do',
            'Tone: polite, direct, no pleading and no pressure',
            'Attachments: the quote is attached and opens',
          ],
        },
      },
      { say: 'To proofread, read it backward, last sentence first, so you see words, not meaning. Or have your phone read it aloud. Names slip most.' },
      {
        check: {
          ask: 'The proposal says "Friday, March 1" and your calendar says March 1 is a Sunday. What do you do?',
          replies: [
            'Leave it, since the reader will know what you mean.',
            'Correct the day or the date, since a mismatch looks careless.',
            'Delete the date entirely.',
            'Add "approximately" before it.',
          ],
          right: 1,
          why: 'A mismatched day and date confuses the reader and costs credibility. Check the calendar and fix whichever is wrong.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Ask Your Tester',
          kind: 'write',
          prompt: para(
            'Write the message you will send to the person who will read your draft. Include a `Subject:` line, a request for one minute, and the two questions to answer, "What is this asking for?" and "What would worry you?".',
            'Give a day you need the answer by.',
          ),
          starter: 'Subject: Read this\n\nCan you tell me if it is good?',
          tests: [
            { name: 'a Subject: line with substance', uses: SUBJECT },
            { name: 'asks for about a minute', uses: 'minute|60 seconds|sixty seconds', flags: 'i' },
            { name: 'asks what it is asking for', uses: 'asking for|asks for|asking me', flags: 'i' },
            { name: 'asks what would worry them', uses: 'worry|concern|doubt|unclear|confus', flags: 'i' },
            { name: 'gives a day', uses: WHEN, flags: 'i' },
            { name: 'does not ask "is it good"', lacks: 'is it good|do you like it|tell me if it is good', flags: 'i' },
            { name: 'between 40 and 110 words', words: [40, 110] },
          ],
          hints: [
            'Subject: One-minute read: my proposal to Ms. Roy',
            'Ask for the minute: Could you read the attached page for one minute and then tell me what it is asking for?',
            'Then the worry question and a day: What would worry you if you were deciding? A reply by Thursday is perfect.',
          ],
          solution: lines(
            'Subject: One-minute read: my club proposal for Ms. Roy',
            '',
            'Hi Sam,',
            '',
            'Could you read the attached one-page proposal for about a minute and tell me two things? First, what is it asking for? Second, what would worry you if you were the one deciding?',
            '',
            'I am not asking whether you like it. I want to know where it is unclear. A reply by Thursday would let me fix it before I send it Friday.',
            '',
            'Thank you,',
            'Alex',
          ),
          review: 'A strong request names a short time, asks the two specific questions (what is it asking for, what would worry you), says explicitly it is not asking for praise, and gives a day for the reply.',
          after: 'Specific questions get specific answers. That feedback is worth more than any praise.',
        },
      },
      {
        code: {
          title: 'Answer the Doubt',
          kind: 'write',
          prompt: para(
            'Your tester says: "I would worry the budget is already spent." Write one to three sentences for your proposal that answer that doubt with a fact and a safeguard.',
            'Use a number, and offer a smaller version. No "obviously" or "everyone knows".',
          ),
          starter: 'Some may object.',
          tests: [
            { name: 'names the worry fairly', uses: 'budget|spent|funds|money', flags: 'i' },
            { name: 'answers with a number', uses: '\\$\\s?\\d|\\d+\\s?%|\\d+ (members|shirts|dollars)', flags: 'i' },
            { name: 'offers a smaller version or safeguard', uses: 'smaller|instead|if .*too|report|trial|fewer', flags: 'i' },
            { name: 'no bluster', lacks: 'obviously|everyone knows|no risk|of course', flags: 'i' },
            { name: 'between 25 and 75 words', words: [25, 75] },
          ],
          hints: [
            'Name the worry: You may worry the activities budget is already spent.',
            'Answer with a fact: The club raised $60 on its own, so we ask for only $132 of the cost.',
            'Offer a smaller version: If that is still too much, we can order 8 shirts for $134.',
          ],
          solution: 'You may worry the activities budget is already spent. The club raised $60 on its own, so we are asking for $132 of the $192 cost. If that is still too much, we can order 8 shirts for $134 instead.',
          review: 'A strong answer names the budget worry fairly, responds with a concrete fact and number, and offers a smaller version that gives the reader an easier yes. No bluster, and no claim that there is no risk.',
          after: 'The reader can say yes to the smaller version, even if the big one worries them.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how do you test and revise your own writing?',
          example: 'A cold reader for 60 seconds, asking what it is asking for and what would worry them. Then revise: point, cuts, polish. Then check numbers, dates, names and tone.',
        },
      },
      { say: 'Next time, the last step: sending it, following up, and turning it into something you can show.' },
    ],
    recap: [
      'Give a cold reader 60 seconds, then ask what it is asking for and what would worry them.',
      'Do not argue with feedback. Fix the point first, then cut, then polish.',
      'Answer a real worry with a sentence and a number, not a new paragraph.',
      'Final checks: redo the math, match days and dates, spell names, check tone and the attachment.',
    ],
    words: [
      { term: 'cold reader', means: 'A person who has not seen the draft and reads it fresh.' },
      { term: 'feedback', means: 'What a reader tells you about where the writing works and where it does not.' },
      { term: 'revise', means: 'Change a draft to fix its point, cut its length and polish its words.' },
      { term: 'proofread', means: 'Check for errors in names, numbers and spelling, last of all.' },
      { term: 'attachment', means: 'A file sent with an email, such as a quote. Check that it opens.' },
    ],
    homework: {
      deed: 'Test your draft on a real reader and revise it into draft 2',
      how: lines(
        '1. Send or hand your draft to one person who has not seen it. Ask for one minute.',
        '2. Afterward ask: What is this asking for? Where did you get lost? What would worry you if you were deciding?',
        '3. Write down their answers without arguing.',
        '4. Revise in three passes: the point first, then cuts, then polish. Add only what answers a real worry.',
        '5. Redo the math, check the dates against a calendar, and read it backward for names. Save it as Proposal_Draft2.',
      ),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 17
  {
    id: 'eng202-17',
    title: 'Your Project: Send It, Follow Up, Show It',
    minutes: 14,
    goals: [
      'Send the proposal with a cover note, and follow up well',
      'Turn the result into an honest résumé bullet and portfolio entry',
      'Tell the story of the project in a minute at an interview',
    ],
    steps: [
      {
        say: 'This is the last lesson of the class. Your proposal is ready. Today you send it, follow up, and make it into something you can show for years.',
        board: {
          title: 'ENG 202 · Lesson 17: Send It, Follow Up, Show It',
          lines: [
            'Send it: the cover note',
            'Follow up and handle yes, no or not yet',
            'Résumé bullet and portfolio entry',
            'Your 60-second story, and what to learn next',
          ],
        },
      },
      { say: 'Send it. Waiting for the perfect version is the usual way a good proposal dies. If you did the checks in lesson 16, it is ready.' },
      {
        say: 'Use a short cover note in the body of the email. It is an email like any other: the ask first, and the page attached or pasted below.',
        board: {
          title: 'The cover note',
          lines: [
            'Subject: the ask and the date, as in the proposal',
            'First line: what you are asking for, and by when',
            'One line: the proposal is attached (or below)',
            'Offer a short talk if they want one',
            'Thank them and sign. Send it early in the week',
          ],
        },
      },
      {
        code: {
          title: 'The Cover Note',
          kind: 'write',
          prompt: para(
            'Write the cover note for your proposal: a `Subject:` line, the ask and a date in the first sentence, a line saying the proposal is attached, and an offer to talk.',
            'Use your own project, or the shirts ($192, March 1). No warm-up.',
          ),
          starter: 'Subject: Hi\n\nI hope this finds you well! I just wanted to send something.',
          tests: [
            { name: 'a Subject: line with substance', uses: SUBJECT },
            { name: 'gives a day for the answer', uses: WHEN, flags: 'i' },
            { name: 'says the proposal is attached or below', uses: 'attach|below|enclosed', flags: 'i' },
            { name: 'offers to talk or answer questions', uses: 'talk|meet|questions|call', flags: 'i' },
            { name: 'no warm-up or hedging', lacks: WARMUP, flags: 'i' },
            { name: 'between 35 and 90 words', words: [35, 90] },
          ],
          hints: [
            'Subject: Request: $192 for club shirts by March 1',
            'Open with the ask: Please approve $192 for 12 shirts for Volunteer Day. I need your answer by March 1.',
            'Then: The one-page proposal is attached. I am glad to talk it through or answer questions.',
          ],
          solution: lines(
            'Subject: Request: $192 for club shirts by March 1',
            '',
            'Hi Ms. Roy,',
            '',
            'Please approve $192 for 12 shirts for the Spring Volunteer Day. I need your answer by March 1 so they arrive in time.',
            '',
            'The one-page proposal is attached. I am glad to talk it through or answer any questions.',
            '',
            'Thank you,',
            'Alex Kim',
          ),
          review: 'A strong note repeats the ask and the date in the subject and first line, says the proposal is attached, offers to talk, and is brief with no warm-up.',
          after: 'Now send it. A proposal that is never sent has a hundred percent chance of getting no.',
        },
      },
      {
        say: 'Then follow up, as in lesson 6. If nothing comes in three business days, reply on the thread, restate the ask, and make the answer easy.',
      },
      {
        say: 'The answer will be yes, no, or not yet. All three are useful. Reply to each the same day, and keep a short record.',
        board: {
          title: 'Yes, no, or not yet',
          lines: [
            'Yes: thank them, confirm the next step, and do it',
            'No: thank them, ask what would change the answer',
            'Not yet: ask when to check back, and note it',
            'Never argue a no, or nag a not-yet',
            'Record: date sent, reply, what you learned',
          ],
        },
      },
      {
        check: {
          ask: 'The adviser replies, "No, the budget is closed." What is the best reply?',
          replies: [
            'That is unfair. Other clubs got money.',
            'Thank you. What would make a request work next term?',
            'Fine. We will not bother you again.',
            'No reply is needed.',
          ],
          right: 1,
          why: 'It keeps the relationship and gets information for the next request. Arguing or sulking closes the door, and silence wastes a free lesson.',
        },
      },
      {
        say: 'Now make the work show. A result is whatever happened: a yes, a smaller yes, or a no that taught you something. Be accurate about which.',
        board: {
          title: 'Show it, honestly',
          lines: [
            'Yes: "Won approval for $192 for 12 club shirts"',
            'Smaller yes: say the amount you did get',
            'Not decided: "Submitted a one-page proposal for ..."',
            'No: a lesson is real, so use it in an interview',
            'Never write a result that has not happened',
          ],
        },
      },
      { say: 'Keep a results log: a note in a file or spreadsheet with the date, the ask, the answer and what you learned. In a year, you will use it.' },
      { say: 'Your résumé bullet is a verb, the task and the number, as in lesson 9: "Wrote and presented a one-page proposal that secured $192 for 12 club shirts."' },
      { say: 'A portfolio entry is a short page: the problem, what you did, the result and the proposal. Remove private details, and ask before sharing words.' },
      {
        check: {
          ask: 'You sent the proposal but have not heard back. Which résumé line is honest?',
          replies: [
            'Secured $192 in club funding.',
            'Wrote and submitted a one-page proposal requesting $192 for 12 club shirts.',
            'Won the budget fight with the adviser.',
            'Managed the club\'s finances.',
          ],
          right: 1,
          why: 'It says only what has happened: written and submitted. The others claim a result or a role that you do not have yet.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Your Portfolio Entry',
          kind: 'write',
          prompt: para(
            'Write a portfolio entry for your project. First paragraph: the problem, what you did and the result in three or four sentences. Then a blank line and one résumé bullet starting with `- `, a strong verb and a number.',
            'Say only what is true. If you have no answer yet, say "submitted".',
          ),
          starter: 'I did a proposal and it was good.',
          tests: [
            { name: 'two parts: a paragraph, then a bullet (a blank line between)', paragraphs: [2, 3] },
            { name: 'a bullet that starts with "- "', uses: '^\\s*-\\s+\\S', flags: 'm' },
            { name: 'a number in the bullet', uses: '^\\s*-[^\\n]*\\d', flags: 'm' },
            { name: 'says what you did (wrote, asked, proposed, submitted)', uses: '\\b(wrote|asked|proposed|requested|submitted|presented)\\b', flags: 'i' },
            { name: 'no duty phrases', lacks: 'responsible for|helped with|worked on|duties included', flags: 'i' },
            { name: 'between 50 and 140 words', words: [50, 140] },
          ],
          hints: [
            'Paragraph: The club needed shirts for a volunteer day but had no budget. I wrote a one-page proposal and sent it to the adviser by March 1.',
            'Add the result, or say it is submitted: She approved $192, or: I am waiting for her answer.',
            'Then a blank line and a bullet: - Wrote and submitted a one-page proposal requesting $192 for 12 club shirts',
          ],
          solution: lines(
            'The club needed matching shirts for its spring volunteer day but had no budget line for them. I interviewed two print shops, wrote a one-page proposal with line-item costs, tested it on a cold reader, and sent it to the activities adviser. The proposal asked for $192 and offered a smaller order as a fallback.',
            '',
            '- Wrote and submitted a one-page proposal requesting $192 for 12 club shirts, with two vendor quotes and a smaller fallback offer',
          ),
          review: 'A strong entry states the problem, what the writer did (interviewed, wrote, tested, sent) and the result, or honestly says it was submitted. The bullet starts with a strong verb and has a true number. Nothing claims a result that has not happened.',
          after: 'That is a real piece of work, honestly told. Keep it, and update it when the answer comes.',
        },
      },
      {
        say: 'In an interview you will be asked about solving a problem. Use this project. Tell it in four beats, about a minute: situation, task, action, result.',
        board: {
          title: 'Your 60-second story',
          lines: [
            'Situation: the club had no money for shirts',
            'Task: get approval from the adviser by March 1',
            'Action: got quotes, wrote one page, tested it, sent it',
            'Result: the yes, the smaller yes, or what you learned',
            'Practice it out loud, twice, with a timer',
          ],
        },
      },
      { say: 'And that is ENG 202: emails that get answers, memos that lead, proposals that win a yes, a résumé that proves, and now a real project you can show.' },
      { say: 'To keep going, take ENG 301, Rhetoric and Persuasion, for why these tools work, and ENG 303, your portfolio. Write something real every week.' },
      {
        explain: {
          ask: 'Explain how you would honestly describe a proposal you sent but have not heard back on.',
          look: ['submitted', 'wrote', 'true', 'result', 'claim'],
          model: 'I would say what has happened: I wrote and submitted a one-page proposal requesting a specific amount. I would not claim an approval I do not have. If asked, I would say the result is pending and explain what I did and learned.',
        },
      },
    ],
    recap: [
      'Send it with a short cover note: the ask and date first, the proposal attached, an offer to talk.',
      'Follow up on the thread after three business days, and reply to a yes, a no or a not yet the same day.',
      'Write a résumé bullet and portfolio entry that say only what happened: submitted, secured, or learned.',
      'Tell the project in a minute: situation, task, action, result.',
    ],
    words: [
      { term: 'cover note', means: 'The short email that carries an attachment: the ask first, then a line about the file.' },
      { term: 'portfolio', means: 'A collection of your best work to show employers or schools.' },
      { term: 'pending', means: 'Waiting for an answer. Say so honestly.' },
      { term: 'STAR', means: 'A way to tell a story: situation, task, action, result.' },
      { term: 'fallback', means: 'A smaller option offered if the first ask is too much.' },
    ],
    homework: {
      deed: 'Send your proposal, then write your résumé bullet and 60-second story',
      how: lines(
        '1. Open Proposal_Draft2. Fix any last mistakes, and save it as a PDF with a clear file name.',
        '2. Write the cover note and send it to the real reader early in the week. Keep a copy.',
        '3. Put a reminder in your calendar to follow up in three business days, and do it if there is no answer.',
        '4. Write your portfolio entry and one honest résumé bullet. Add them to your résumé file.',
        '5. Say the 60-second story aloud twice with a timer: situation, task, action, result.',
        '6. When the answer comes, record it in one line: date, answer, what you learned.',
      ),
    },
  },
];

export const EXAM = [
  {
    ask: 'An email to your manager opens with two lines about the weekend. The ask, a signature on a form by Friday, sits in the fourth paragraph. What is the main problem?',
    replies: [
      'It is too warm and friendly for a work email.',
      'The ask is buried; it belongs in the first line or two.',
      'It should be sent as a formal memo instead.',
      'The subject line should be longer to explain it all.',
    ],
    right: 1,
    why: 'Busy readers skim. The subject line and the first two lines do most of the work, so the ask and its deadline go up front.',
  },
  {
    ask: 'You need a budget approved, and you also want to ask about the holiday schedule. By the lessons, how do you send these?',
    replies: [
      'One email, with the budget first and the holidays at the end',
      'One email, with both topics named in the subject line',
      'Two emails, one topic each, each with its own clear subject',
      'A memo that covers both, sent to the whole team',
    ],
    right: 2,
    why: 'One email, one topic. Separate emails let each subject line say exactly what it is, and neither ask gets lost behind the other.',
  },
  {
    ask: 'A memo recommends switching cleaning vendors. Which order follows BLUF, bottom line up front?',
    replies: [
      'Background first, then the details, then the recommendation',
      'The details first, so the reader trusts the numbers',
      'A question for the reader first, then the answer at the end',
      'The recommendation and its main reason, then background and details',
    ],
    right: 3,
    why: 'BLUF puts the conclusion or decision first. The reasons and details follow for the reader who wants them.',
  },
  {
    ask: 'When does a writer draft the executive summary of a short report, and why?',
    replies: [
      'Last, because you can only sum up what is already written',
      'First, because it plans out the rest of the report',
      'Last, and it goes on the final page as a conclusion',
      'Never; a manager writes it after reading the report',
    ],
    right: 0,
    why: 'The executive summary is written last and read first: it sums up a finished report and sits at the top for the busy reader.',
  },
  {
    ask: 'A proposal says, "The new lights are LED." Asked "so what?" from the reader\'s side, which revision does the most work?',
    replies: [
      'The new lights are modern, high-quality LED fixtures.',
      'The new lights would cut the hall\'s power bill by about $90 a month.',
      'LED lighting is a very popular choice these days.',
      'We strongly believe LED is the best option for the hall.',
    ],
    right: 1,
    why: 'Asking "so what?" turns a feature into a benefit the reader cares about, here money saved, with a number.',
  },
  {
    ask: 'A new boiler costs $12,000 and would save $3,000 a year in fuel. What is its payback period?',
    replies: ['3 years', '9 years', '4 years', '36 years'],
    right: 2,
    why: 'Payback = cost ÷ yearly savings. $12,000 ÷ $3,000 = 4 years.',
  },
  {
    ask: 'Your reader will probably worry that the repair work will disturb tenants. How should your proposal handle that worry?',
    replies: [
      'Leave it out, so you do not plant the worry',
      'Wait until the reader raises it, then reply',
      'Mention it only in a separate follow-up email',
      'Answer it in the proposal, before it is raised, with a fact',
    ],
    right: 3,
    why: 'A good proposal answers the doubts before they are raised. A doubt left unanswered is often a reason to say no.',
  },
  {
    ask: 'A résumé bullet reads, "Responsible for answering phones at the front desk." What would improve it most?',
    replies: [
      'Start with an action verb and add a result with a true number',
      'Add adjectives such as "hard-working" and "dedicated"',
      'Make it two sentences long so it stands out',
      'Move it to the cover letter, where there is more room',
    ],
    right: 0,
    why: 'A résumé is evidence. A strong bullet is an action verb, what you did, and the result, with a true number.',
  },
  {
    ask: 'What does the lesson say a cover letter is built from?',
    replies: [
      'A list of every job you have held, newest first',
      'A hook, one story that fits their needs, and the ask',
      'A summary of the résumé, line by line',
      'Your salary needs, your schedule and your references',
    ],
    right: 1,
    why: 'A cover letter is not a second résumé: it hooks the reader, tells one story that matches what they need, and asks for the next step.',
  },
  {
    ask: 'Which line in an apartment listing breaks the rule to describe the property, never the people?',
    replies: [
      'Sunny kitchen with a new gas stove',
      'A ten-minute walk to the train station',
      'Perfect for a young couple without kids',
      'Laundry machines in the building basement',
    ],
    right: 2,
    why: 'Housing ads must describe the home, not who should live there. Naming the "right" tenants by age or family is unfair and can be illegal.',
  },
  {
    ask: 'How should a bad-news email handle the apology?',
    replies: [
      'Apologize once, briefly, and move to the new plan',
      'Open with several lines of apology before the news',
      'Apologize again in every paragraph to show you care',
      'Never apologize, since it admits fault',
    ],
    right: 0,
    why: 'Apologize once, briefly. A long apology makes the reader do the comforting, and the news and the new plan should lead.',
  },
  {
    ask: 'You have sent a request and two follow-ups on the same thread, and still no reply. What does the lesson suggest next?',
    replies: [
      'Send a third email in all capital letters',
      'Give up; no reply means the answer is no',
      'Reply-all to everyone on the original thread',
      'Change the channel: call, or stop by in person',
    ],
    right: 3,
    why: 'After two follow-ups, change channel. A call or a quick visit often gets the answer that a third email will not.',
  },
  {
    ask: 'A reply says only: "Thanks for asking. I can\'t join the committee this term." By the lesson, what is it missing?',
    replies: [
      'A longer thank-you at the start',
      'An honest reason and an alternative',
      'An apology in every sentence',
      'A clearer, more direct no',
    ],
    right: 1,
    why: 'A polite no has four parts: a thank-you, a plain no, an honest reason and an alternative. This one has only the first two.',
  },
  {
    ask: 'An editor cuts a 400-word draft down to 300 words. By what percent was the draft cut?',
    replies: ['33%', '75%', '100%', '25%'],
    right: 3,
    why: 'A cut is measured against the original: (before − after) ÷ before = (400 − 300) ÷ 400 = 25%.',
  },
  {
    ask: 'Occupancy rose from 80% to 90%. Which statement is correct?',
    replies: [
      'It rose 10 percentage points, a 12.5% increase.',
      'It rose 10%, which is the same as 10 points.',
      'It rose 12.5 percentage points.',
      'It rose 11 percentage points, a 10% increase.',
    ],
    right: 0,
    why: 'Points are the plain difference: 90 − 80 = 10 points. Percent change is (new − old) ÷ old = 10 ÷ 80 = 12.5%.',
  },
  {
    ask: 'You send a client an update. Your manager should see it but has nothing to do. Where does the manager\'s address go?',
    replies: ['In the To line', 'In the Bcc line', 'In the Cc line', 'In a separate email later'],
    right: 2,
    why: 'To is for the people who must act; Cc is for those who only need the information. Bcc is for a list of outsiders.',
  },
  {
    ask: 'What three things does every action item in meeting notes need?',
    replies: [
      'A topic, a discussion summary and a vote count',
      'One owner, a task that starts with a verb, and a real date',
      'The whole team as owner, a goal and "as soon as possible"',
      'A quote from the meeting, a reason and a priority level',
    ],
    right: 1,
    why: 'An action item has one owner, a verb-led task and a real date. "The team, ASAP" means no one, never.',
  },
  {
    ask: 'Which line should NOT go into an incident report as written?',
    replies: [
      'At 7:40 the tenant in 2B reported water on the floor.',
      'The leak was coming from the pipe under the sink.',
      'Maria Chen placed buckets and called the plumber at 7:50.',
      'The tenant was probably careless and caused the leak.',
    ],
    right: 3,
    why: 'An incident report records facts: what you saw, heard or measured. A guess about blame is left out or clearly labeled.',
  },
  {
    ask: 'For your one-page proposal, which ask could a named person actually say yes to?',
    replies: [
      'Ask the club adviser to approve $150 for posters by May 2',
      'Ask the school to make student life better',
      'Ask the city to fix every park in town',
      'Ask "whoever is in charge" for more help',
    ],
    right: 0,
    why: 'A good project proposal is small, specific and honest: one named reader, one ask, a number and a deadline.',
  },
  {
    ask: 'After an interview, what thank-you note do the lessons recommend?',
    replies: [
      'A long letter that repeats your whole résumé',
      'Nothing, if the interview seemed to go well',
      'A note within a day, with one specific point from the talk',
      'A short note sent a week or two later',
    ],
    right: 2,
    why: 'Thank the interviewer within a day, and mention one specific point you discussed, so the note is clearly about them.',
  },
];
