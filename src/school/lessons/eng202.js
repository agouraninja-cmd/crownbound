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
          after: 'Now send it, for real. Watch how fast it comes back.',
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
            "I grew up hearing my family talk about cap rates at dinner, so when I saw Harbor Point Realty's opening for a summer analyst intern, I knew where I wanted to spend my summer. This semester I built a comps spreadsheet of 30 local retail sales for my finance class, and I would love to do that work for real on your team.",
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
];
