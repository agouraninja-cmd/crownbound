// ENG 102 — The Essay. Professor Desmond Abara, the Hearth Room — a former
// newspaper editor, dry and kind, who loves a strong verb. From a thesis worth
// arguing to an outline, body paragraphs built of point, evidence and
// explanation, a way in and a way out, and revision. Every exercise is a
// 'write' exercise (the shape is in ./index.js).

const PAUSE = 'Questions? Hold V to talk, or type it. In a newsroom, the only bad question was the one nobody asked.';

export const ENG102 = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'eng102-1',
    title: 'The Thesis: One Claim Worth Arguing',
    minutes: 14,
    goals: [
      'Tell a topic from a thesis',
      'Write a thesis that is arguable, specific and answers the question',
      'Test a thesis with "So what?" and "How do you know?"',
    ],
    steps: [
      {
        say: "Welcome to the Hearth Room. I'm Professor Abara. Before I taught, I edited a newspaper — so I'll be blunt, and I'll be kind.",
        board: {
          title: 'ENG 102 · Lesson 1: The Thesis',
          lines: [
            'An essay argues ONE main claim',
            'The thesis states that claim, usually in one sentence',
            'A topic is not a thesis',
            'Arguable · specific · answers the question',
          ],
        },
      },
      { say: "This class is The Essay. By the end you'll write one that holds together — and use the same skills in every report and pitch." },
      { say: "An essay isn't a pile of facts about a subject. It's an argument. It says one thing, then proves it." },
      { say: "That one thing is the thesis: the main claim of the whole essay, usually said in a single sentence." },
      {
        say: 'First, the most common mix-up.',
        board: {
          title: 'Topic vs. thesis',
          lines: [
            'TOPIC: remote work',
            'STILL A TOPIC: Remote work has pros and cons.',
            'THESIS: Small firms should offer two remote days a week,',
            '  because it widens their hiring pool.',
          ],
        },
      },
      { say: "A topic is what you're writing about. A thesis is what you're saying about it. 'Remote work' is a topic." },
      { say: "'Remote work has pros and cons' sounds like a thesis. But everything has pros and cons. Nobody could disagree. That's the problem." },
      {
        say: 'A strong thesis does three things.',
        board: {
          title: 'A strong thesis is...',
          lines: [
            'ARGUABLE: a reasonable person could disagree',
            'SPECIFIC: names who, what, how much',
            'ON TARGET: answers the question the assignment asked',
            'In a college essay, it usually ends the introduction',
          ],
        },
      },
      { say: "Arguable doesn't mean angry. It means someone could disagree with good reasons. 'The sky is blue' isn't arguable. It's a fact." },
      { say: "Specific means concrete. 'Social media is bad' is vague. Bad for whom? How? A specific thesis answers the reader's next question." },
      {
        check: {
          ask: 'Which of these is a thesis?',
          replies: [
            'This essay will discuss the four-day school week.',
            'The four-day school week has advantages and disadvantages.',
            'Rural districts should adopt a four-day week because it saves money.',
            'Many schools have a four-day week.',
          ],
          right: 2,
          why: 'It takes a side, names who, and gives a reason someone could argue with. The first announces, the second hedges, the last is a fact.',
        },
      },
      {
        say: 'Never announce. Argue.',
        board: {
          title: 'Announcing is not arguing',
          lines: [
            'WEAK: In this essay I will talk about tuition.',
            'WEAK: This paper will explore tuition costs.',
            'STRONG: State colleges should freeze tuition for four years,',
            '  because rising costs push out the students who need them most.',
          ],
        },
      },
      { say: "At my old paper, a reporter who wrote 'This story will discuss the budget' got the page handed back. Tell me what you found." },
      { say: "Two tests for any thesis. First: so what? Why would a reader care? If you can't answer, sharpen it." },
      { say: "Second: how do you know? If the honest answer is 'I just feel it', you need a claim you can back with evidence." },
      {
        say: 'Watch one grow.',
        board: {
          title: 'Sharpening, step by step',
          lines: [
            '1. Social media is bad.',
            '2. Social media is bad for students.',
            "3. Heavy social media use hurts students' sleep.",
            '4. Colleges should teach first-years to manage screen time,',
            '   because heavy use cuts into their sleep and grades.',
          ],
        },
      },
      { say: 'Each version answers one more question: for whom, how, and what should we do about it. Version four can carry an essay.' },
      {
        check: {
          ask: "What's wrong with this thesis: 'Real estate is a good investment'?",
          replies: [
            'It is too vague — good for whom, compared with what?',
            'It is too long.',
            'It takes a side, which a thesis should never do.',
            'Nothing — it is a strong thesis.',
          ],
          right: 0,
          why: 'Taking a side is good; being vague is not. Which real estate? For whom? Compared with what? A sharper version names all three.',
        },
      },
      { pause: PAUSE },
      { say: 'One more truth: your first thesis is a working thesis. It is allowed to change as you research and draft.' },
      { say: "Most writers find their real thesis while writing. When you do, go back and fix the introduction. That's normal, not failure." },
      { say: 'Over to your desk. Here is a thesis that announces instead of arguing. Fix it.' },
      {
        code: {
          kind: 'write',
          title: 'From Announcement to Argument',
          prompt: "This thesis announces a topic instead of arguing a claim. Rewrite it as ONE sentence that takes a side and gives the main reason, joined with 'because', 'since' or 'although'.\n\nUse remote work, or swap in a topic of your own. Avoid vague verdicts like 'good', 'bad' and 'interesting'.",
          starter: 'This essay will discuss remote work and whether it is good or bad.',
          tests: [
            { name: 'one sentence', sentences: [1, 1] },
            { name: 'argues instead of announcing: no "This essay will" or "I will discuss"', lacks: 'this (essay|paper) will|I will (discuss|talk|write|explore|explain)|in this (essay|paper)', flags: 'i' },
            { name: 'gives a reason: because, since or although', uses: '\\b(because|since|although)\\b', flags: 'i' },
            { name: 'no vague verdicts: good, bad, interesting', lacks: '\\b(good|bad|interesting)\\b', flags: 'i' },
            { name: 'specific enough: 10 to 45 words', words: [10, 45] },
          ],
          hints: [
            'Take a side. Who should do what? "Small firms should..." or "Colleges should..."',
            'Add the main reason with because: "...because it widens the pool of people they can hire."',
            'Try: "Small firms should let employees work from home two days a week, because it widens their hiring pool without emptying the office."',
          ],
          solution: 'Small firms should let employees work from home two days a week, because it widens the pool of people they can hire without emptying the office.',
          review: 'A strong thesis takes a clear side that someone could reasonably dispute, names who should do what, and gives the main reason with because, since or although — all in one sentence, with no announcing ("This essay will") and no vague verdicts like good or bad.',
          after: 'That is a thesis. Every paragraph you write next will prove some part of it — and you will know exactly which part.',
        },
      },
      { say: 'Read your thesis aloud. Could a smart friend disagree? Good. Now you have something worth writing three pages about.' },
      {
        note: {
          prompt: 'Write a thesis for a paper you have now, or a question you care about. Then test it: arguable? specific? so what?',
          example: 'Our city should let owners turn empty offices into apartments, because it fills buildings and adds housing. Arguable: yes. Specific: yes.',
        },
      },
      {
        explain: {
          ask: 'Explain to a classmate the difference between a topic and a thesis, with an example.',
          look: ['topic', 'claim', 'argu', 'specific', 'disagree'],
          model: "A topic is the subject — say, tuition. A thesis is a specific, arguable claim about it: 'State colleges should freeze tuition, because rising costs push out the students who need them most.' A reasonable person could disagree.",
        },
      },
      { say: "Good. Next time we build the frame around that claim: the essay's structure, and the outline. The skeleton everything hangs on." },
    ],
    recap: [
      'An essay argues one main claim: the thesis.',
      'A topic is what you write about; a thesis is what you say about it.',
      'A strong thesis is arguable, specific, and answers the question.',
      'Never announce ("This essay will"). Argue.',
      'Test it: So what? How do you know? Let it change as you write.',
    ],
    words: [
      { term: 'thesis', means: "An essay's main claim, usually stated in one sentence at the end of the introduction." },
      { term: 'topic', means: 'The subject you are writing about, before you take a position on it.' },
      { term: 'claim', means: 'A statement you argue is true and support with evidence.' },
      { term: 'arguable', means: 'Something a reasonable person could disagree with — not a plain fact.' },
      { term: 'working thesis', means: 'A first-draft thesis you expect to sharpen as you research and write.' },
    ],
    homework: {
      deed: 'Write a working thesis for my next paper or project',
      how: [
        '1. Find the question your next paper or project must answer. Write it at the top of a page.',
        '2. Write your honest answer in one sentence.',
        '3. Test it: could a reasonable person disagree? If not, take a side.',
        '4. Make it specific: who, what, how much.',
        '5. Add your main reason with "because".',
        '6. Ask "So what?" If you can answer, you have a working thesis.',
      ].join('\n'),
      link: 'https://owl.purdue.edu/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'eng102-2',
    title: 'The Shape of an Essay',
    minutes: 14,
    goals: [
      'Name the parts of an essay and what each one does',
      'Order body paragraphs so the argument builds',
      'Outline before drafting, with one claim per point',
    ],
    steps: [
      {
        say: 'Welcome back. You have a thesis. Now we build the frame that holds it up: the structure, and the outline.',
        board: {
          title: 'Lesson 2: The Shape of an Essay',
          lines: [
            'Introduction: where we are, and the claim',
            'Body: one paragraph per reason',
            'Conclusion: why it matters',
            'Outline first, draft second',
          ],
        },
      },
      { say: 'Every newspaper story has a shape. So does every essay. The reader feels the shape even if they never see it.' },
      {
        say: 'The classic shape.',
        board: {
          title: 'Introduction, body, conclusion',
          lines: [
            'INTRO: hook, context, thesis (often last)',
            'BODY: each paragraph proves one reason',
            'CONCLUSION: so what? what now?',
            'Five paragraphs is a training shape, not a law',
          ],
        },
      },
      { say: "You may have learned the five-paragraph essay: an intro, three body paragraphs, a conclusion. It's training wheels. Useful, then outgrown." },
      { say: 'A college paper might have three body paragraphs or twelve. The rule is not five. The rule is one point per paragraph.' },
      { say: 'The body does the heavy lifting. Each paragraph proves one reason your thesis is true. One reason, one paragraph.' },
      {
        check: {
          ask: 'Your thesis gives three reasons. How should the body be built?',
          replies: [
            'One paragraph for each reason',
            'All three reasons in one long paragraph',
            'One paragraph per source you read',
            'All the reasons first, then a paragraph of quotes',
          ],
          right: 0,
          why: 'One reason, one paragraph. The reader always knows which part of your claim they are looking at.',
        },
      },
      { say: "Organizing by source is the classic trap: a paragraph on article one, a paragraph on article two. That's a book report, not an argument." },
      {
        say: 'Now, the order of the body.',
        board: {
          title: 'Choosing the order',
          lines: [
            'Strongest last: build to a peak',
            'Strongest first: when readers may stop early (memos)',
            'Logical: if B depends on A, A goes first',
            'Time order: for events, history, steps',
          ],
        },
      },
      { say: 'In an essay, I like the strongest reason last. The reader leaves the page on your best point.' },
      { say: 'In a memo for a busy boss, flip it. Strongest first, because they may stop after one paragraph.' },
      { say: 'And if one reason only makes sense after another, the order chooses itself. Explain the cost before the savings.' },
      { say: "Don't forget the other side. A strong essay admits the best objection, then answers it. That's called a counterargument." },
      {
        say: 'Here is how to handle one.',
        board: {
          title: 'The counterargument',
          lines: [
            'State the best objection, fairly',
            'Answer it: concede a part, or show why it fails',
            'Readers trust a writer who faces the other side',
            'Often its own paragraph, near the end of the body',
          ],
        },
      },
      {
        check: {
          ask: 'Why include an objection to your own thesis?',
          replies: [
            'It shows you thought it through, and answering it strengthens your case',
            'To fill space when you run out of reasons',
            'You should never mention the other side',
            'So the reader can decide you were wrong',
          ],
          right: 0,
          why: 'Readers already have objections in their heads. Name the strongest one and answer it, and you have earned their trust.',
        },
      },
      { pause: PAUSE },
      { say: "Now the tool: the outline. Ten minutes of outlining saves an hour of rewriting. I'd bet my old desk on it." },
      {
        say: 'Here is a working outline.',
        board: {
          title: 'A working outline',
          lines: [
            'Thesis: Small firms should offer two remote days a week.',
            '1. It widens the hiring pool beyond commuting distance.',
            '2. Flexibility helps keep good staff from leaving.',
            '3. Objection: teams lose touch. Answer: three office days keep it.',
            'Each point is a full sentence that makes a claim.',
          ],
        },
      },
      { say: "Notice each point is a full sentence that makes a claim. Not 'Hiring.' A single word gives you nothing to prove." },
      { say: "Those sentences become your topic sentences. The outline is the essay's skeleton; drafting puts muscle on it." },
      {
        code: {
          kind: 'write',
          title: 'Outline Before You Draft',
          prompt: "Write a working outline. First line: 'Thesis:' and your claim — last lesson's, or this one: 'Colleges should require a writing class for every major, because every job asks for clear writing.'\n\nThen three numbered points, 1 to 3. Make each one a full sentence that makes a claim — at least five words, never a single word. Make point 3 an objection and your answer.",
          starter: 'Thesis: \n1. \n2. \n3. ',
          tests: [
            { name: 'starts with "Thesis:" and a full claim', uses: '^\\s*Thesis:[ \\t]*\\S+([ \\t]+\\S+){5,}', flags: 'im' },
            { name: 'three numbered points: 1, 2, 3', count: '^\\s*[1-3][.)]', min: 3, flags: 'm' },
            { name: 'each point is a sentence of five words or more', count: '^\\s*[1-3][.)][ \\t]*\\S+([ \\t]+\\S+){4,}', min: 3, flags: 'm' },
            { name: 'point 3 names an objection', uses: '^\\s*3[.)].*\\b(object|critic|some (say|argue|think)|opponent|skeptic|but|however|although)', flags: 'im' },
            { name: 'enough to build on: 35 words or more', words: [35, null] },
          ],
          hints: [
            'Line one: "Thesis:" followed by your full claim and its reason.',
            'Each numbered point is one reason your thesis is true, written as a sentence: "1. Nearly every job asks for emails, reports or proposals."',
            'Make point 3 the objection and your answer: "3. Objection: students are already busy. Answer: ..."',
          ],
          solution: `Thesis: Colleges should require a writing class for every major, because every job asks for clear writing.
1. Nearly every job asks for emails, reports or proposals, whatever the major.
2. Learning to write clearly trains clear thinking, which helps in every other class.
3. Objection: students are already busy. Answer: one class is a small cost next to a career of clearer work.`,
          review: 'A strong outline states a clear, arguable thesis, then gives three points that each make a distinct claim supporting it — full sentences, not single words — in a sensible order, with the third raising a fair objection and answering it.',
          after: 'That outline is your essay in miniature. Each numbered line becomes a topic sentence. The hard thinking is already done.',
        },
      },
      { say: "There's a second kind of outline, for after you've drafted. It's called a reverse outline, and it's my favorite." },
      {
        say: 'Here is how it works.',
        board: {
          title: 'The reverse outline',
          lines: [
            'After drafting, read each paragraph',
            'Write its main point in the margin, in a few words',
            'Two points in one paragraph? Split it.',
            'A point that wanders off the thesis? Cut it or move it.',
          ],
        },
      },
      { say: 'It shows you the essay you actually wrote, not the one you meant to write. Those are often different. Ask any editor.' },
      {
        note: {
          prompt: 'In your own words: what does each part of an essay do — introduction, body, conclusion — and why outline first?',
          example: 'Intro: hook, context, thesis. Body: one reason per paragraph. Conclusion: why it matters. Outlining first means the thinking is done before I draft.',
        },
      },
      {
        explain: {
          ask: 'Explain to a friend how to decide the order of the body paragraphs.',
          look: ['strongest', 'last', 'first', 'depend', 'reader'],
          model: 'In an essay, end with your strongest reason so the reader leaves on it; in a memo, lead with it in case they stop early. If one point depends on another, put the one it depends on first.',
        },
      },
      { say: 'Good. Next time we go inside a paragraph: topic sentences, evidence, and the explanation most writers forget.' },
    ],
    recap: [
      'Introduction, body, conclusion — with one point per body paragraph.',
      'Organize by reason, not by source.',
      'Order matters: strongest last in an essay, first in a memo.',
      'Face the best objection, and answer it.',
      'Outline before you draft; reverse-outline after.',
    ],
    words: [
      { term: 'structure', means: 'The order and shape of an essay: introduction, body, conclusion.' },
      { term: 'body paragraph', means: 'A paragraph between the introduction and conclusion that proves one reason for the thesis.' },
      { term: 'outline', means: 'A plan of the essay: the thesis and each point as a full sentence, in order.' },
      { term: 'reverse outline', means: 'An outline made after drafting, one line per paragraph, to check focus and order.' },
      { term: 'counterargument', means: 'The strongest objection to your thesis, stated fairly and then answered.' },
    ],
    homework: {
      deed: 'Outline my next paper before I draft a word of it',
      how: [
        '1. Write your thesis at the top of a page.',
        '2. List every reason or point you might use.',
        '3. Keep the three or four strongest; cross out the rest.',
        '4. Write each as a full sentence that makes a claim.',
        '5. Order them: strongest last for an essay, strongest first for a memo.',
        '6. Add the best objection, and your answer.',
        '7. Draft one paragraph per point.',
      ].join('\n'),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'eng102-3',
    title: 'Topic Sentences and Evidence',
    minutes: 15,
    goals: [
      'Build a body paragraph: point, evidence, explanation',
      'Choose evidence that actually proves the point',
      'Quote, paraphrase and cite a source honestly',
    ],
    steps: [
      {
        say: 'Welcome back. Today we go inside a body paragraph — the place where an essay wins or loses.',
        board: {
          title: 'Lesson 3: Topic Sentences and Evidence',
          lines: [
            'Point: the topic sentence makes a claim',
            'Illustration: the evidence',
            'Explanation: how the evidence proves the point',
            'Credit every source',
          ],
        },
      },
      { say: 'Every body paragraph has three jobs. Many teachers call it PIE: point, illustration, explanation.' },
      {
        say: 'Here is the recipe.',
        board: {
          title: 'PIE',
          lines: [
            'POINT: one claim that supports the thesis',
            'ILLUSTRATION: facts, numbers, examples, quotes',
            'EXPLANATION: "This shows..." — connect them',
            'Most weak paragraphs skip the E',
          ],
        },
      },
      { say: 'The point is the topic sentence. It makes a claim — a small one, in service of the thesis. Not a bare fact, not a quote. A claim.' },
      {
        check: {
          ask: 'Which is the best topic sentence for a body paragraph?',
          replies: [
            'Remote work widens the pool of people a small firm can hire.',
            'In 2020, many offices closed.',
            'According to one report, offices are changing.',
            'Here is some information about hiring.',
          ],
          right: 0,
          why: "It makes a claim the paragraph can prove. A bare fact or a quote has no point of its own, and 'here is some information' promises nothing.",
        },
      },
      { say: 'Then the illustration: your evidence. A claim without evidence is just an opinion with good posture.' },
      {
        say: 'Evidence comes in a few kinds.',
        board: {
          title: 'Kinds of evidence',
          lines: [
            'Facts and numbers: data from a reliable source',
            'Examples: a case, a story, a firm that did it',
            'Quotations: an expert, or the text you are analyzing',
            'Your own data: a survey, an interview, a test',
          ],
        },
      },
      { say: "Good evidence is relevant, reliable and specific. A number from a government study beats 'everybody knows'." },
      { say: 'Check a source like an editor. Who wrote it? How do they know? Who gains if you believe it? When was it written?' },
      { say: 'Wikipedia is a fine place to start and a poor place to cite. Follow its footnotes to the real sources, and cite those.' },
      {
        say: 'Now the part most students skip: the explanation.',
        board: {
          title: 'Explain the evidence',
          lines: [
            'Evidence never speaks for itself',
            'Say what it shows, and why it matters to your point',
            'Starters: This shows... · This means... · In other words...',
            'Aim for at least as much explanation as evidence',
          ],
        },
      },
      { say: "Students drop a quote in and walk away, as if the reader will do the thinking. They won't. That's your job." },
      {
        say: 'Here is a whole paragraph, built.',
        board: {
          title: 'A paragraph, built',
          lines: [
            "P: Parking is our tenants' biggest complaint.",
            'I: In our survey, 31 of 40 tenants named it first.',
            'E: That is over three-quarters of them, so fixing parking',
            'would do more for renewals than any other repair.',
          ],
        },
      },
      { say: 'The point makes a claim. The number proves it. The explanation says what the number means. All three, every time.' },
      {
        check: {
          ask: "A paragraph's evidence is a strong quote. What should come right after it?",
          replies: [
            'An explanation of what the quote shows and how it supports the point',
            'Another quote, to be safe',
            'The next paragraph',
            'A question to the reader',
          ],
          right: 0,
          why: 'Evidence never speaks for itself. Tell the reader what it means and how it proves your point — the part only you can write.',
        },
      },
      { pause: PAUSE },
      {
        say: "Now, using other people's words. You have three ways in.",
        board: {
          title: 'Quote, paraphrase, summarize',
          lines: [
            'QUOTE: their exact words, in quotation marks',
            'PARAPHRASE: one idea, in your own words and shape',
            'SUMMARIZE: the main idea of a whole source, shorter',
            'All three need a citation',
          ],
        },
      },
      { say: 'Quote when the exact words matter — they are striking, or you are analyzing them. Otherwise paraphrase. It shows you understood.' },
      { say: 'Use the quote sandwich: introduce the speaker, give the quote, then explain it. Never let a quote stand alone.' },
      {
        say: 'And cite it. Two styles cover most of college.',
        board: {
          title: 'Citing a source',
          lines: [
            'MLA (English, the humanities): (Smith 42)',
            'APA (psychology, many business classes): (Smith, 2021, p. 42)',
            'Then a full entry in Works Cited (MLA) or References (APA)',
            'Ask which style each class wants',
          ],
        },
      },
      { say: 'Credit every idea you borrowed, not just every quote. A paraphrase without a citation is still plagiarism, even in your own words.' },
      { say: 'Plagiarism is not a small slip in college. It can fail you, or worse. A citation costs you ten seconds. Spend them.' },
      {
        code: {
          kind: 'write',
          title: 'Build the Paragraph',
          prompt: "You surveyed the tenants in your building. Your evidence: 31 of 40 tenants named parking as their top complaint.\n\nWrite one body paragraph of three to five sentences: a topic sentence that makes a claim about parking, then the evidence, then an explanation that begins 'This shows', 'This means' or 'That is'.",
          starter: '31 of 40 tenants said parking was their top complaint.',
          tests: [
            { name: 'opens with your claim, not the number', lacks: '^\\s*(31|thirty-one)\\b', flags: 'i' },
            { name: 'the first sentence is about parking', uses: '^[^.!?]*\\bparking\\b', flags: 'i' },
            { name: 'uses the evidence: 31 of 40', uses: '\\b(31|thirty-one)\\b', flags: 'i' },
            { name: 'explains it: "This shows", "This means" or "That is"', uses: "\\b(This|That)(\\s+(shows|means|is|suggests|tells)\\b|['’]s\\b)|\\bIn other words\\b" },
            { name: 'three to five sentences', sentences: [3, 5] },
          ],
          hints: [
            'Open with the claim, not the number: "Parking is our tenants\' biggest complaint."',
            'Then the evidence: "In our survey, 31 of 40 tenants named it first."',
            'Then explain: "That is over three-quarters of them, so fixing parking would..." What should the owner do with that number?',
          ],
          solution: "Parking is our tenants' biggest complaint. In our survey, 31 of 40 tenants named it first. That is over three-quarters of them, so fixing parking would do more for renewals than any other repair we could make.",
          review: 'A strong paragraph opens with a clear claim about parking, gives the survey evidence (31 of 40 tenants) accurately, and then explains what it means — that it is over three-quarters of them, and what the owner should do about it. The explanation is at least as long as the evidence.',
          after: "Point, illustration, explanation. That paragraph persuades — in class, in a pitch, or in an owner's office.",
        },
      },
      {
        note: {
          prompt: 'In your own words: what are the three parts of a body paragraph, and which one do most writers forget?',
          example: 'Point, illustration, explanation. Most forget the explanation: saying what the evidence shows and how it proves the point.',
        },
      },
      {
        explain: {
          ask: "Explain to a classmate why a quote can't speak for itself, and what to do right after one.",
          look: ['explain', 'shows', 'point', 'evidence', 'mean'],
          model: "A quote is evidence, but the reader doesn't know what you want it to prove. Right after it, explain what it shows and how it supports your point — 'This shows...' — in your own words.",
        },
      },
      { say: 'Good. Next time we write the way in and the way out: introductions and conclusions.' },
    ],
    recap: [
      'A body paragraph is PIE: point, illustration, explanation.',
      'The topic sentence makes a claim, not a bare fact.',
      'Good evidence is relevant, reliable and specific.',
      'Evidence never speaks for itself: explain what it shows.',
      'Quote, paraphrase or summarize — and cite every borrowed idea.',
    ],
    words: [
      { term: 'PIE', means: 'A body paragraph\'s three parts: point, illustration (evidence), explanation.' },
      { term: 'evidence', means: 'Facts, numbers, examples or quotations that support a claim.' },
      { term: 'paraphrase', means: "Someone else's idea in your own words and sentence shape — still cited." },
      { term: 'citation', means: 'A note showing where an idea or quote came from, like (Smith 42) in MLA.' },
      { term: 'plagiarism', means: "Presenting someone else's words or ideas as your own, by quoting or paraphrasing without credit." },
    ],
    homework: {
      deed: 'Write one body paragraph: point, evidence, explanation',
      how: [
        '1. Pick one point from a paper you are writing, or from your outline.',
        '2. Write it as a topic sentence that makes a claim.',
        '3. Add one piece of evidence — a fact, number, example or short quote — with its source.',
        '4. Write two sentences explaining what it shows and how it proves your point.',
        '5. Cite it in the style your class uses (MLA or APA).',
        '6. Check: is the explanation at least as long as the evidence?',
      ].join('\n'),
      link: 'https://owl.purdue.edu/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'eng102-4',
    title: 'Ways In and Ways Out',
    minutes: 15,
    goals: [
      'Open with a hook that earns attention honestly',
      'Move from hook to context to thesis',
      'End by answering "So what?" instead of repeating yourself',
    ],
    steps: [
      {
        say: 'Welcome back. Today: the first paragraph and the last. People tend to remember beginnings and endings best. Use that.',
        board: {
          title: 'Lesson 4: Introductions and Conclusions',
          lines: [
            'Intro: hook → context → thesis',
            'Skip the clichés',
            'Conclusion: so what? what now?',
            'You may write the intro last',
          ],
        },
      },
      { say: 'In a newsroom, the first line decides whether anyone reads the second. Your professor will read on — but you want them leaning in.' },
      {
        say: 'An introduction makes three moves.',
        board: {
          title: 'The introduction, in three moves',
          lines: [
            'HOOK: a fact, a scene, a problem, a surprise',
            'CONTEXT: what the reader needs to follow you',
            'THESIS: your claim, often the last sentence',
            'Like a funnel: wide, then narrow, then the point',
          ],
        },
      },
      { say: 'The hook earns attention. A surprising number, a short scene, a real problem. Something specific.' },
      {
        say: 'Hooks that work.',
        board: {
          title: 'Hooks that work',
          lines: [
            'A fact: a number that surprises',
            'A scene: one person, one moment',
            'A problem: what is going wrong, and for whom',
            'A question — rarely, and only a real one',
          ],
        },
      },
      { say: "Questions are the most overused hook. 'Have you ever wondered about taxes?' No. Nobody has. Use them sparingly." },
      {
        say: 'And some openings should retire.',
        board: {
          title: 'Openings to retire',
          lines: [
            '"Since the dawn of time..."',
            '"Webster\'s dictionary defines..."',
            '"In today\'s society..."',
            '"This essay will..."',
            'They say nothing, and every reader has seen them.',
          ],
        },
      },
      { say: "'Since the dawn of time, people have communicated.' Have they? Since the dawn of time? Start where your subject actually starts." },
      {
        check: {
          ask: 'Which hook is strongest for an essay on why students should learn to budget?',
          replies: [
            'Since the dawn of time, money has been important.',
            "Webster's dictionary defines a budget as a plan for spending.",
            'Plenty of students run out of money weeks before the semester ends.',
            'Have you ever thought about money?',
          ],
          right: 2,
          why: 'It is specific and real — a problem the reader recognizes. The others are clichés: the dawn of time, the dictionary, the empty question.',
        },
      },
      { say: 'After the hook comes context: what the reader needs to follow you. Define a term, sketch the debate, set the scene. Briefly.' },
      { say: 'Then the thesis. In American college essays it usually ends the introduction, so the reader knows exactly what you will prove.' },
      { say: 'A trick: write the introduction last. Once the body is done, you know what you actually argued. Then introduce that.' },
      { say: "Keep it in proportion. In a five-page paper, the introduction is one paragraph. Don't spend a page clearing your throat." },
      { pause: PAUSE },
      {
        code: {
          kind: 'write',
          title: 'The Way In',
          prompt: "Write an introduction of three to five sentences for this thesis:\n\n'Every college student should learn to write a clear email, because it is the first writing most employers ever see.'\n\nOpen with a specific hook, give a line of context, and end with the thesis (you may reword it). No 'Since the dawn of time', no dictionary, no 'In today's society'.",
          starter: 'Since the dawn of time, people have communicated with each other.',
          tests: [
            { name: 'three to five sentences', sentences: [3, 5] },
            { name: 'one paragraph', paragraphs: [1, 1] },
            { name: "no clichés: the dawn of time, the dictionary, today's society", lacks: "dawn of time|beginning of time|dictionary|webster|today['’]s society", flags: 'i' },
            { name: 'no announcing: "This essay will"', lacks: 'this (essay|paper) will', flags: 'i' },
            { name: 'ends with the thesis about email', uses: 'e-?mails?\\b[^.!?]*[.!?]["”’]?\\s*$', flags: 'i' },
          ],
          hints: [
            'Hook with a specific moment: a hiring manager, an inbox, a first impression.',
            'Context in one line: why this matters, or what college usually teaches instead.',
            'End with the thesis: "Every college student should learn to write a clear email, because..."',
          ],
          solution: 'A hiring manager may read your email before she ever reads your resume. If it is vague or full of mistakes, she may never open the resume at all. College teaches us to write long papers, but rarely the short message that opens doors. Every college student should learn to write a clear email, because it is the first writing most employers ever see.',
          review: 'A strong introduction opens with a specific, honest hook (a moment or a fact, not a cliché), gives a sentence of context, and ends on the thesis about email. It funnels from the hook to the claim in three to five sentences, with no announcing.',
          after: 'Hook, context, thesis. Your reader knows where they are, why they should care, and what you will prove.',
        },
      },
      {
        say: 'Now the way out.',
        board: {
          title: 'The conclusion',
          lines: [
            'Restate the thesis in fresh words — briefly',
            'Answer "So what?": why it matters, and to whom',
            'Look ahead: what should happen next?',
            'No new evidence. No apology.',
          ],
        },
      },
      { say: 'A weak conclusion just repeats the introduction. The reader was there. They remember. Give them something more.' },
      { say: "The best conclusions answer 'So what?' You proved your claim. Now say why it matters beyond this essay." },
      { say: "'In conclusion' is a road sign the reader can already see. It isn't wrong, but it's weak. Most good writers skip it." },
      { say: 'And never end with new evidence. If it matters, it belongs in the body. The ending is for meaning, not more facts.' },
      { say: "No apologies either. 'But this is just my opinion' undoes every page you just proved. Stand behind your claim." },
      {
        check: {
          ask: "Which ending answers 'So what?'",
          replies: [
            'In conclusion, students should learn to budget.',
            'A student who budgets at nineteen carries that habit into every lease and loan.',
            'There are many other things to say about money.',
            'That is why I think budgeting is good, I guess.',
          ],
          right: 1,
          why: 'It shows why the claim matters beyond the essay — a habit for life. The others repeat, wander off, or apologize.',
        },
      },
      {
        code: {
          kind: 'write',
          title: 'The Way Out',
          prompt: "Now the conclusion for the same essay, in two to four sentences. Restate the claim in fresh words, then answer 'So what?' — why does it matter beyond college?\n\nDon't start with 'In conclusion', don't copy the thesis word for word, and don't add new evidence.",
          starter: 'In conclusion, every college student should learn to write a clear email, because it is the first writing most employers ever see.',
          tests: [
            { name: 'two to four sentences', sentences: [2, 4] },
            { name: 'skips "In conclusion" and "To sum up"', lacks: 'in conclusion|to sum up|in summary', flags: 'i' },
            { name: 'still about email', uses: 'e-?mail', flags: 'i' },
            { name: 'fresh words, not the thesis copied', lacks: 'the first writing most employers ever see', flags: 'i' },
          ],
          hints: [
            'Restate the claim in new words: "A clear email is a small skill with a long reach."',
            'Answer "So what?": what does a student who can do this get — interviews, answers, trust?',
            'End by looking ahead: what should students or colleges do next?',
          ],
          solution: 'A clear email is a small skill with a long reach. The student who learns it gets interviews, answers and second chances that others never hear about. Teach it early, and every message after college opens a door instead of closing one.',
          review: 'A strong conclusion restates the thesis in fresh words, then answers "So what?" by showing what the skill earns beyond college, and closes with a forward-looking line. It adds no new evidence and does not begin with "In conclusion".',
          after: 'That ending gives the reader something to carry out of the room. That is what a conclusion is for.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what are the three moves of an introduction, and what should a conclusion do instead of repeating?',
          example: 'Hook, context, thesis. A conclusion restates the claim briefly, says why it matters — so what — and what should happen next.',
        },
      },
      {
        explain: {
          ask: "Explain to a classmate why 'Since the dawn of time' is a bad first line, and what to write instead.",
          look: ['cliché', 'specific', 'hook', 'subject', 'vague'],
          model: "It's a cliché — vague, untrue, and every reader has seen it. Start specific instead: a real fact, a scene or a problem tied to your subject, then lead to your thesis.",
        },
      },
      { say: "Good. Next time, our last lesson: revising. It's where good essays are actually made." },
    ],
    recap: [
      'An introduction funnels: hook, context, thesis.',
      'Hooks are specific: a fact, a scene, a problem.',
      'Retire the clichés: the dawn of time, the dictionary, "This essay will".',
      'A conclusion restates in fresh words and answers "So what?"',
      'No new evidence at the end, and no apology.',
    ],
    words: [
      { term: 'hook', means: "An essay's opening line or two, written to earn the reader's attention honestly." },
      { term: 'context', means: 'The background a reader needs to follow your argument.' },
      { term: 'cliché', means: 'A phrase used so often it no longer means much: "since the dawn of time".' },
      { term: 'conclusion', means: "An essay's last paragraph: the claim restated, and why it matters." },
      { term: 'so what?', means: 'The question a conclusion answers: why does this argument matter, and to whom?' },
    ],
    homework: {
      deed: 'Draft a hook, an intro and a "so what" ending for a paper',
      how: [
        '1. Take a paper or project you are working on.',
        '2. Write three different hooks: a fact, a scene and a problem. Keep the best.',
        '3. Add one or two sentences of context.',
        '4. End the introduction with your thesis.',
        '5. For the conclusion, finish this sentence: "This matters because..."',
        '6. Cut "In conclusion" and anything that only repeats.',
      ].join('\n'),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'eng102-5',
    title: 'Revising: Where Essays Are Made',
    minutes: 14,
    goals: [
      'Revise big to small: argument, then paragraphs, then sentences',
      'Use a reverse outline and reading aloud to find problems',
      'Proofread for the errors spell-check misses',
    ],
    steps: [
      {
        say: "Welcome to the last lesson of The Essay. Here's the secret every writer knows: the first draft is supposed to be rough.",
        board: {
          title: 'Lesson 5: Revising',
          lines: [
            'Drafting gets it down; revising makes it good',
            'Big to small: argument → paragraphs → sentences',
            'Then proofread, last',
            'Rest it, read it aloud, get a reader',
          ],
        },
      },
      { say: 'In my newsroom, no story ran the way the reporter first wrote it. Not one. Revision is not failure. It is the job.' },
      {
        say: 'Three different jobs, often mixed up.',
        board: {
          title: 'Three different jobs',
          lines: [
            'REVISING: the big things — thesis, structure, evidence',
            'EDITING: the sentences — clarity, verbs, clutter',
            'PROOFREADING: the surface — typos, commas, names',
            'Do them in that order',
          ],
        },
      },
      { say: "Why that order? Because there's no point polishing a sentence in a paragraph you're about to cut." },
      { say: 'Start big. Does the thesis say what the essay actually argues? Often your real claim showed up on page three. Move it up.' },
      { say: 'Then the reverse outline from lesson two: one line per paragraph. Does each paragraph do one job? Do they build?' },
      {
        check: {
          ask: 'You have two days left on a paper. What should you fix first?',
          replies: [
            'The thesis and the order of the paragraphs',
            'The commas',
            'The font and the margins',
            'The spelling of hard words',
          ],
          right: 0,
          why: 'Big to small. If the argument or the structure changes, the sentences and commas change with it — so fix those last.',
        },
      },
      {
        say: 'Then the middle layer: editing sentences. You already know the tools.',
        board: {
          title: 'The editing pass',
          lines: [
            'Point first in each paragraph?',
            'Doer first: active voice?',
            'Strong verbs, not "there is" and "make a decision"?',
            'Clutter cut: very, really, in order to?',
            'Read it aloud: every stumble is a fix',
          ],
        },
      },
      { say: "Those are Professor Marsh's rules from ENG 101. If you took her class, you already have an editor's eye." },
      { say: 'Reading aloud is the best trick I know. Your mouth trips on sentences your eye glides over. Every trip is a fix.' },
      { say: 'Another: cut ten percent. Nearly every draft has a tenth it does not need. Find it, and the rest gets stronger.' },
      { pause: PAUSE },
      {
        code: {
          kind: 'write',
          title: 'Revise the Paragraph',
          prompt: 'This body paragraph buries its point, hides its doers in the passive, and drowns in clutter. Revise it: put the point first, make the verbs active, and cut the clutter.\n\nKeep the facts: the old roof, the $40,000 repair estimate, and the price. 40 words or fewer.',
          starter: 'It was noticed by the inspector that the roof is very old. A repair was estimated by the roofer at $40,000. Due to the fact that this cost is really high, it is my opinion that, in order to be fair, the price should basically be lowered by the seller.',
          tests: [
            { name: 'the point comes first: the price should come down', uses: '^[^.!?]*\\b(price|lower|reduce|cut|drop)', flags: 'i' },
            { name: 'no passive "was … by" or "be … by"', lacks: '\\b(was|were|be)\\s+\\w+\\s+by\\b', flags: 'i' },
            { name: 'no clutter: very, really, basically, due to the fact, in order to', lacks: '\\b(very|really|basically)\\b|due to the fact|in order to', flags: 'i' },
            { name: 'keeps the facts: the roof and $40,000', uses: 'roof[^]*40,?000|40,?000[^]*roof', flags: 'i' },
            { name: '40 words or fewer', words: [10, 40] },
          ],
          hints: [
            'What is the paragraph arguing? That the price should come down. Say that first: "The seller should lower the price."',
            'Make the doers act: "The inspector found..." and "The roofer estimates a $40,000 repair."',
            'Cut very, really, basically, due to the fact that, in order to and "it is my opinion that". Then count: 40 words or fewer.',
          ],
          solution: 'The seller should lower the price. The inspector found that the roof is old, and the roofer estimates a $40,000 repair. A buyer would pay that cost on day one, so the price should reflect it.',
          review: 'A strong revision opens with the claim (the seller should lower the price), keeps the evidence (an old roof, a $40,000 repair estimate) with active doers (the inspector found, the roofer estimates), explains why it justifies a lower price, and cuts every filler — in 40 words or fewer.',
          after: 'Same facts, fewer words, and now it argues instead of mumbling. That is what an editor does — and now you can.',
        },
      },
      {
        say: 'Last of all, proofreading.',
        board: {
          title: 'Proofreading, last',
          lines: [
            'Spell-check misses real words in the wrong place:',
            "their / there · its / it's · affect / effect",
            'Read slowly, or read it backward, sentence by sentence',
            'Check names, numbers and dates twice',
          ],
        },
      },
      { say: "Spell-check knows 'there' is a word. It does not know you meant 'their'. That one is on you." },
      { say: 'Reading backward, sentence by sentence, breaks the flow. You stop reading the meaning and start seeing the words.' },
      { say: "And check names and numbers twice. Misspell a client's name or a price, and nothing else in the email matters." },
      {
        check: {
          ask: 'Spell-check found nothing. What could still be wrong?',
          replies: [
            'Right words in the wrong place, like their for there',
            'Nothing — spell-check catches every mistake',
            'Only the font',
            'Only the title',
          ],
          right: 0,
          why: "Spell-check only knows whether a word exists. 'Their' and 'there' both exist. Proofread with your own eyes.",
        },
      },
      {
        say: 'And whenever you can, get fresh eyes.',
        board: {
          title: 'Fresh eyes',
          lines: [
            'Let it rest: a day if you can, an hour if not',
            'Print it, or change the font: it will look new',
            'Ask one reader: "What is my main point?"',
            "Use your college's writing center — it is free",
          ],
        },
      },
      { say: "Ask a friend one question: what's my main point? If their answer isn't your thesis, you've found your next revision." },
      { say: 'Most colleges have a writing center with free tutors. Good writers use it. The best writers use it most.' },
      {
        note: {
          prompt: 'Write your own revision checklist for your next paper: five lines, big to small.',
          example: '1. Does my thesis match my essay? 2. Reverse outline: one point per paragraph? 3. Active voice, strong verbs? 4. Cut 10%. 5. Read aloud, then proofread.',
        },
      },
      {
        explain: {
          ask: 'Explain to a friend the difference between revising, editing and proofreading, and why the order matters.',
          look: ['big', 'argument', 'sentence', 'typo', 'order'],
          model: "Revising fixes the big things — the thesis, the structure, the evidence. Editing fixes sentences. Proofreading catches typos. Do them in that order, because there's no point polishing a sentence you're about to cut.",
        },
      },
      { say: "That's ENG 102. A thesis worth arguing, a shape to hold it, evidence explained, a way in and a way out — and the patience to revise." },
      { say: 'Use it in every paper, every report, every pitch. And come by the Hearth Room anytime. I still like reading a good draft.' },
    ],
    recap: [
      'The first draft is supposed to be rough; revision is the job.',
      'Revise big to small: thesis and structure, then sentences, then typos.',
      'Reverse-outline, read aloud, and cut ten percent.',
      'Proofread last: spell-check misses real words in the wrong place.',
      'Get fresh eyes: rest it, ask a reader, use the writing center.',
    ],
    words: [
      { term: 'revising', means: 'Changing the big things: the thesis, the structure, the evidence.' },
      { term: 'editing', means: 'Improving sentences: clarity, verbs, clutter.' },
      { term: 'proofreading', means: 'The last check for surface errors: typos, punctuation, names and numbers.' },
      { term: 'draft', means: 'A version of a piece of writing. The first is expected to be rough.' },
      { term: 'writing center', means: 'A college office where tutors help students with any stage of a paper, usually free.' },
    ],
    homework: {
      deed: 'Revise one paper big to small, then read it aloud',
      how: [
        '1. Choose a draft you have written.',
        '2. Reverse-outline it: one line per paragraph, its main point.',
        '3. Fix the big things first: does the thesis match? Is each paragraph one point?',
        '4. Edit the sentences: active voice, strong verbs, clutter cut.',
        '5. Read it aloud and fix every stumble.',
        "6. Proofread last: names, numbers, their/there, its/it's.",
        "7. Bonus: take it to your college's writing center.",
      ].join('\n'),
    },
  },
];
