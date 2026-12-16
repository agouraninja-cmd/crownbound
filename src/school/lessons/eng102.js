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
  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'eng102-6',
    title: 'Prompts into Theses: Practice with Real Assignments',
    minutes: 12,
    goals: [
      'Find the real question hiding inside an assignment prompt',
      'Turn a prompt into a thesis that takes a side and gives a reason',
      'Catch the five common thesis traps in your own drafts',
    ],
    steps: [
      {
        say: 'Welcome back. Unit two is practice. You know what a thesis is. Today you build them from real assignments, until it is a habit.',
        board: {
          title: 'Lesson 6: Prompts into Theses',
          lines: [
            'Find the question the prompt really asks',
            'Answer it in one sentence: side + reason',
            'Check it against the five traps',
            'Then do it again, alone',
          ],
        },
      },
      { say: 'Most weak essays start with a weak reading of the assignment. The question is in there. It is often hidden in one verb.' },
      {
        say: 'Look at the verb first. It tells you what kind of essay is wanted.',
        board: {
          title: 'What the prompt verb asks for',
          lines: [
            'Summarize, describe: tell what is there',
            'Analyze: break it into parts, say how they work',
            'Compare: what is alike, then what the difference means',
            'Evaluate, argue: judge it, then defend the judgment',
            'Propose: name a problem and a fix, and why it works',
          ],
        },
      },
      { say: "If a prompt only says 'describe', ask your instructor whether a claim is wanted. In college, usually it is. A bare summary rarely earns a high grade." },
      {
        say: 'Here is one worked case, start to finish.',
        board: {
          title: 'Worked case: one prompt, three drafts',
          lines: [
            'Prompt: Evaluate closing Main Street to cars on Saturdays.',
            'Draft 1: Closing Main Street has good and bad points.',
            'Draft 2: Main Street should close to cars on Saturdays.',
            'Draft 3: ...should close, because walkers help local shops.',
          ],
        },
      },
      { say: "Draft one hedges; anyone can agree with it. Draft two takes a side but gives no reason. Draft three is a thesis: it can be argued and proved." },
      { say: "Notice what I did. I read 'evaluate', so I judged. I picked a side. Then I asked: what is my best reason? That became the because." },
      {
        check: {
          ask: "A prompt says: 'Evaluate the school's new phone ban.' What does the essay need?",
          replies: [
            'A summary of what the ban says',
            'A list of phones students own',
            'A judgment of the ban, with a reason',
            'A story about your own phone',
          ],
          right: 2,
          why: "'Evaluate' asks you to judge. State whether the ban works or does not, and defend it with a reason. A summary alone is not an evaluation.",
        },
      },
      {
        say: 'Now the five traps. Almost every weak thesis falls into one of them.',
        board: {
          title: 'Five thesis traps',
          lines: [
            'Too big: "Education matters."',
            'A fact: "Many students work part-time."',
            'A hedge: "It has pros and cons."',
            'An announcement: "This essay will discuss..."',
            'Two claims in one: "X, and also Y, and also Z."',
          ],
        },
      },
      { say: 'The fix for a big one is to narrow it: which school, which year, which change. The fix for a fact is to ask what the fact shows, and argue that.' },
      { say: "The fix for two claims is to choose. If you really have two, you have two essays. Write the one you can prove best." },
      {
        check: {
          ask: "Which thesis is trapped by 'two claims in one'?",
          replies: [
            'Libraries should stay open late because students study best at night.',
            'The city should cut parking fees, ban cars downtown and build a stadium.',
            'The new bus route saves commuters about fifteen minutes a day.',
            'Online classes work best for students with jobs, since they can log in at any hour.',
          ],
          right: 1,
          why: 'Cut fees, ban cars and build a stadium are three different claims, each needing its own proof. Pick one to argue.',
        },
      },
      { say: "One more test: write the opposite of your thesis. If nobody would ever say it, you have a fact, not a claim." },
      { pause: PAUSE },
      { say: 'To your desk. First one: turn the prompt from the board into a real thesis.' },
      {
        code: {
          kind: 'write',
          title: 'Thesis from a Prompt',
          prompt: "Prompt: Evaluate whether our town should close Main Street to cars on Saturdays.\n\nWrite ONE sentence that takes a side and gives the main reason, using 'because', 'since' or 'although'. Mention Main Street. Skip 'I think' and the vague verdicts good, bad and interesting.",
          starter: 'Closing Main Street to cars on Saturdays has good and bad points.',
          tests: [
            { name: 'one sentence', sentences: [1, 1] },
            { name: 'names the street: Main Street', uses: 'main street', flags: 'i' },
            { name: 'gives a reason: because, since or although', uses: '\\b(because|since|although)\\b', flags: 'i' },
            { name: 'no "I think" or "I believe"', lacks: '\\bI (think|believe|feel)\\b|in my opinion', flags: 'i' },
            { name: 'no vague verdicts: good, bad, interesting', lacks: '\\b(good|bad|interesting)\\b', flags: 'i' },
            { name: 'specific: 12 to 45 words', words: [12, 45] },
          ],
          hints: [
            "Take a side first: 'Our town should close Main Street to cars on Saturdays' or 'should keep it open'.",
            'Now your best reason. Who gains, or who is safer? Add it after because.',
            "Try: 'Our town should close Main Street to cars on Saturdays, because shops gain walking customers and families can cross safely.'",
          ],
          solution: 'Our town should close Main Street to cars on Saturdays, because shops gain walking customers and families can cross the street safely.',
          review: 'A strong thesis takes a clear side on closing Main Street, names the main reason with because, since or although, and fits in one sentence without hedging, announcing or using vague verdicts.',
          after: 'That is the move: read the verb, pick a side, find the reason. Now one with no prompt to lean on.',
        },
      },
      { say: 'This one is harder. Three theses, each caught in a trap. Fix all three, each into a real claim. Do not worry about being right, only specific.' },
      {
        code: {
          kind: 'write',
          title: 'Fix Three Weak Theses',
          prompt: "Rewrite each numbered thesis so it takes a side and gives a reason with 'because', 'since' or 'although'. Keep the numbers 1, 2, 3, one sentence a line.\n\nThe topics are: technology, student jobs, and fast food. Skip the words important, good, bad and interesting.",
          starter: '1. Technology is important.\n2. Many students work part-time jobs.\n3. Fast food is unhealthy and the government should tax it and schools should ban it.',
          tests: [
            { name: 'three numbered lines: 1, 2, 3', count: '^\\s*[1-3][.)]', min: 3, max: 3, flags: 'm' },
            { name: 'each line gives a reason: because, since or although', count: '\\b(because|since|although)\\b', min: 3, flags: 'i' },
            { name: 'no vague verdicts: important, good, bad, interesting', lacks: '\\b(important|good|bad|interesting)\\b', flags: 'i' },
            { name: 'each line is a real claim: at least 8 words', count: '^\\s*[1-3][.)][ \\t]*\\S+([ \\t]+\\S+){7,}', min: 3, flags: 'm' },
            { name: 'enough detail: 35 to 110 words', words: [35, 110] },
          ],
          hints: [
            "Line 1: who should do what about technology? 'Colleges should teach every first-year to use spreadsheets, because...'",
            "Line 2: what does the fact show? 'Colleges should offer evening classes for working students, because...'",
            "Line 3: choose ONE claim. 'Cities should tax sugary drinks, because...'",
          ],
          solution: "1. Colleges should teach every first-year to use spreadsheets, because nearly every entry-level job expects it.\n2. Colleges should offer evening classes for working students, since daytime schedules clash with part-time jobs.\n3. Cities should tax sugary drinks, because the price nudges people toward water and the money can pay for school lunches.",
          review: 'Each rewritten line takes a side, names who should do what, gives a reason with because, since or although, avoids the trap it began in (too big, a fact, two or three claims at once), and is one sentence.',
          after: 'Three traps, three real claims. When a draft thesis feels flat, name the trap, and the fix usually follows.',
        },
      },
      {
        explain: {
          ask: 'Explain how you turn an assignment prompt into a thesis, step by step.',
          look: ['verb', 'side', 'reason', 'because', 'opposite'],
          model: "I read the verb to see what it asks — judge, compare, propose. Then I pick a side and find my best reason, and put them in one sentence with because. Last, I write the opposite: if nobody would say it, I have a fact, not a thesis.",
        },
      },
      { say: 'Good. Next time we go inside the paragraph and practice diagnosing weak ones the way an editor would.' },
    ],
    recap: [
      'Read the prompt verb first: summarize, analyze, compare, evaluate or propose.',
      'A prompt becomes a thesis in three moves: take a side, give a reason, say it in one sentence.',
      'The five traps: too big, a fact, a hedge, an announcement, two claims.',
      'Write the opposite of your thesis; if no one would say it, it is a fact.',
    ],
    words: [
      { term: 'prompt', means: 'The assignment question or instruction an essay must answer.' },
      { term: 'hedge', means: 'A claim so careful that no one could disagree, like "it has pros and cons."' },
      { term: 'narrow', means: 'To make a claim more specific: which place, which people, which change.' },
      { term: 'evaluate', means: 'To judge something and defend the judgment with reasons.' },
      { term: 'analyze', means: 'To break something into parts and explain how they work together.' },
    ],
    homework: {
      deed: 'Turn three real prompts into three working theses',
      how: [
        '1. Find three real prompts: from your classes, a scholarship page, or invent them from the news.',
        '2. Circle the verb in each one. What does it ask you to do?',
        '3. Write one thesis for each: a side, a reason, a because.',
        '4. Run the five traps on each. Name any trap it falls into and fix it.',
        '5. Write the opposite of each thesis. Keep only the ones someone could really say.',
        '6. Save the page with all three. You will reuse one in Unit 4.',
      ].join('\n'),
      link: 'https://owl.purdue.edu/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'eng102-7',
    title: 'Diagnosing and Fixing Weak Paragraphs',
    minutes: 13,
    goals: [
      'Name what is wrong with a weak paragraph before you fix it',
      'Make evidence match the point and explain what it shows',
      'Split a paragraph that tries to prove two things',
    ],
    steps: [
      {
        say: 'Welcome back. An editor does not just say "this is weak". He says why. Today you learn to diagnose a paragraph, then fix it.',
        board: {
          title: 'Lesson 7: Diagnosing Weak Paragraphs',
          lines: [
            'Find the problem first, then fix it',
            'Four common faults',
            'Check yourself with a few questions',
            'Fix one, then split one',
          ],
        },
      },
      { say: "You know PIE: point, illustration, explanation. A weak paragraph is almost always missing a piece, or has the wrong piece." },
      {
        say: 'Here are the four faults I see most.',
        board: {
          title: 'Four paragraph faults',
          lines: [
            'No point: it starts with a fact and never says why',
            'Mismatch: the evidence does not prove the point',
            'No explanation: the number sits there alone',
            'Two points: it wanders into a second argument',
          ],
        },
      },
      { say: 'Watch me diagnose one. "Our gym is too crowded at night. The gym opened in 1998. It has 12 treadmills." What is wrong?' },
      { say: "The point is clear: too crowded at night. But 'opened in 1998' proves nothing about crowds. That is a mismatch. And nothing is explained." },
      { say: 'To fix it, I need evidence that shows crowding. A count would do: how many people waited, at what hour, for how many machines.' },
      {
        check: {
          ask: "A paragraph claims the cafeteria is too slow. Its evidence: 'The cafeteria has 6 tables.' What is the fault?",
          replies: [
            'No point',
            'Mismatch: the number of tables says nothing about speed',
            'Two points',
            'No fault; it is a fine paragraph',
          ],
          right: 1,
          why: 'The point is about slowness; the evidence is about furniture. Good evidence would be wait times, such as minutes in line at noon.',
        },
      },
      { say: "Now the second skill: the explanation. Ask of every number, 'So what?' Then write down the answer, in the paragraph." },
      {
        say: 'Here is a quick way to do it.',
        board: {
          title: 'Explaining a number',
          lines: [
            'Turn it into a comparison: 41 people for 12 machines',
            'That is about three people for every machine',
            'Say what that costs the reader: most of a workout, in line',
            'Then say what should change',
          ],
        },
      },
      { say: "Notice the arithmetic. Forty-one divided by twelve is a little over three. A reader grasps 'three people per machine' faster than two raw numbers." },
      { pause: PAUSE },
      { say: "Your turn. Here are the facts you counted: at 6 PM on a Tuesday, 41 members were waiting for 12 treadmills. Build the paragraph." },
      {
        code: {
          kind: 'write',
          title: 'Fix the Mismatched Paragraph',
          prompt: "Rewrite this as one body paragraph of three to five sentences. Open with a claim about evening crowding. Use your count: 41 members waiting for 12 treadmills at 6 PM on a Tuesday. Then explain what the numbers mean, starting a sentence with 'This shows', 'This means' or 'That is', and include the ratio in words: about three people for every machine. Leave out the year the gym opened.",
          starter: 'The gym opened in 1998. It has 12 treadmills. Evening crowding is a problem.',
          tests: [
            { name: 'uses the count: 41', uses: '\\b(41|forty-one)\\b', flags: 'i' },
            { name: 'uses the machines: 12', uses: '\\b(12|twelve)\\b', flags: 'i' },
            { name: 'gives the ratio in words: three', uses: '\\b(three|3)\\b', flags: 'i' },
            { name: 'leaves out the irrelevant year', lacks: '1998' },
            { name: 'explains it: "This shows", "This means" or "That is"', uses: "\\b(This|That)(\\s+(shows|means|is|suggests)\\b|['’]s\\b)|\\bIn other words\\b" },
            { name: 'three to five sentences', sentences: [3, 5] },
          ],
          hints: [
            "Claim first: 'Evening crowding is the biggest problem at our campus gym.'",
            "Then your evidence: 'At 6 PM on a Tuesday, I counted 41 members waiting for 12 treadmills.'",
            "Then explain: 'That is more than three people for every machine, which means...' What does a long wait cost a member?",
          ],
          solution: 'Evening crowding is the biggest problem at our campus gym. At 6 PM on a Tuesday, I counted 41 members waiting for 12 treadmills. That is more than three people for every machine, which means a typical member spends much of a workout standing in line. Adding evening machines would help more than any other upgrade.',
          review: 'A strong paragraph opens with a claim about crowding, uses the count (41 members, 12 treadmills, 6 PM) as relevant evidence, does the arithmetic into a ratio (about three people per machine), explains what that costs members, and leaves out the irrelevant year.',
          after: 'The evidence matches the point now, and the number explains itself. That is what an editor means by "earn the claim".',
        },
      },
      { say: 'The fourth fault is the sneaky one: two points in one paragraph. A reader loses the thread, and so does the writer.' },
      {
        say: "The test is easy. Try to write one topic sentence for the whole paragraph. If you need the word 'and' to join two ideas, split it.",
        board: {
          title: 'The split test',
          lines: [
            'Write ONE topic sentence for the whole paragraph',
            'Needs "and" to join two ideas? Split it',
            'Each new paragraph gets its own point, evidence, explanation',
            'Short paragraphs are fine; muddled ones are not',
          ],
        },
      },
      {
        check: {
          ask: 'A paragraph argues that a four-day week saves money, then that it helps teachers stay. What now?',
          replies: [
            'Leave it; longer paragraphs look serious',
            'Cut the second idea completely',
            'Split it into two paragraphs, one topic sentence each',
            'Join the ideas with the word also',
          ],
          right: 2,
          why: 'Two ideas deserve two paragraphs, each with its own point, evidence and explanation. Cutting loses a good reason; joining only hides the problem.',
        },
      },
      { say: 'Practice the split. Here is one paragraph with two ideas packed in. Pull them apart and give each a topic sentence.' },
      {
        code: {
          kind: 'write',
          title: 'Split a Two-Point Paragraph',
          prompt: "This paragraph argues two things at once. Rewrite it as TWO paragraphs, separated by a blank line. The first is about money and the second is about teachers. Give each its own topic sentence, keep the facts, and start an explanation in each with 'This means', 'This shows' or 'That is'.",
          starter: "A four-day school week saves a district about 2 percent in bus and building costs, and it also helps keep teachers, since a rural district that cut to four days saw fewer resignations the next year.",
          tests: [
            { name: 'two paragraphs', paragraphs: [2, 2] },
            { name: 'one paragraph is about money', uses: '\\b(money|cost|costs|save|saves|savings)\\b', flags: 'i' },
            { name: 'the other is about teachers', uses: '\\bteachers?\\b', flags: 'i' },
            { name: 'keeps the facts: 2 percent', uses: '\\b2 percent\\b|\\b2%|two percent', flags: 'i' },
            { name: 'explains each: at least two of "This means", "This shows", "That is"', count: "\\b(This|That)\\s+(means|shows|is)\\b", min: 2 },
            { name: 'five to eight sentences in all', sentences: [5, 8] },
          ],
          hints: [
            "Paragraph one starts with a claim about money: 'A four-day school week saves a district real money.'",
            "Paragraph two starts with its own claim about teachers: 'It can also help a rural district keep its teachers.'",
            "End each with an explanation: 'This means the savings can go to...' and 'This shows teachers value...'",
          ],
          solution: "A four-day school week saves a district money. A rural district that moved to four days cut about 2 percent from bus and building costs. This means the savings can go to books and classroom aides.\n\nA four-day week can also help a district keep its teachers. In one rural district that made the change, fewer teachers resigned the following year. This shows that a long weekend is a benefit teachers value, and it costs the district little.",
          review: 'The student separates the two ideas into two paragraphs with their own topic sentences, keeps the facts (about 2 percent savings, fewer resignations), and explains what each piece of evidence means, in five to eight sentences.',
          after: 'Two paragraphs, two jobs. Your reader can now find each reason at a glance.',
        },
      },
      {
        note: {
          prompt: 'Write your own four-question checklist for diagnosing a weak paragraph before you fix it.',
          example: '1. Is there a clear point? 2. Does the evidence match it? 3. Did I explain the evidence? 4. Is it one point only?',
        },
      },
      { say: 'Keep that list on a sticky note. Next time we practice using other people\'s words: quoting, paraphrasing and citing, with care.' },
    ],
    recap: [
      'Diagnose before fixing: no point, mismatch, no explanation, or two points.',
      'Evidence must match the claim it sits under.',
      'Do the arithmetic for the reader and say what the number means.',
      'If a topic sentence needs "and" to join two ideas, split the paragraph.',
    ],
    words: [
      { term: 'mismatch', means: 'Evidence that does not actually prove the point above it.' },
      { term: 'diagnose', means: 'To name exactly what is wrong before trying to fix it.' },
      { term: 'ratio', means: 'A comparison of two numbers, like 41 people for 12 machines.' },
      { term: 'topic sentence', means: 'The sentence that states the one point of a paragraph.' },
    ],
    homework: {
      deed: 'Diagnose and fix one weak paragraph from my own writing',
      how: [
        '1. Pick one body paragraph from an old paper, a report, or a long email you wrote.',
        '2. Mark the point, the evidence and the explanation in three colors, or with P, I and E.',
        '3. Name the fault: no point, mismatch, no explanation, or two points.',
        '4. Rewrite the paragraph to fix it. If it has two points, split it.',
        '5. Put the old version and the new one on one page, with the fault named at the top.',
      ].join('\n'),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'eng102-8',
    title: 'Using Sources: Quote, Paraphrase, Cite',
    minutes: 13,
    goals: [
      'Paraphrase a passage in your own words and sentence shape',
      'Build a quote sandwich with a signal phrase and an explanation',
      'Write an in-text citation in MLA style and know where APA differs',
    ],
    steps: [
      {
        say: 'Welcome back. Using sources well is a skill, and it protects you. Today we practice it: paraphrase, quote and cite, on a real passage.',
        board: {
          title: 'Lesson 8: Using Sources in Practice',
          lines: [
            'Paraphrase: new words AND a new sentence shape',
            'Quote: a signal phrase, the quote, your explanation',
            'Cite every borrowed idea',
            'When unsure, cite',
          ],
        },
      },
      { say: 'To practice, we need a source. Imagine an article by a researcher named Dana Reyes, invented for this lesson, with a sentence on page 14.' },
      {
        say: "Here's the sentence.",
        board: {
          title: 'The source (invented for practice)',
          lines: [
            'Reyes, page 14:',
            '"Workers who commute more than an hour each way report',
            'lower job satisfaction than those who live close to work,',
            'even when their pay is the same."',
          ],
        },
      },
      { say: "First, a bad paraphrase. 'Employees who travel over an hour each way report lower job satisfaction than those who live near work.' What's wrong?" },
      { say: "I swapped a few words and kept her sentence frame. That is called patchwriting. It is still her sentence, and still plagiarism if uncited." },
      {
        say: 'A real paraphrase takes more than synonyms.',
        board: {
          title: 'Paraphrase: three steps',
          lines: [
            '1. Read it, then look away and say it from memory',
            '2. Write it with new words AND a new sentence order',
            '3. Check against the source; cite it anyway',
            'Keep key terms that have no good synonym',
          ],
        },
      },
      {
        check: {
          ask: 'Which is a real paraphrase of the Reyes sentence?',
          replies: [
            'Workers with commutes over an hour each way report lower job satisfaction.',
            'Reyes says long daily trips go with unhappier employees, whatever they are paid (14).',
            'Reyes says "workers who commute more than an hour report lower job satisfaction."',
            'Commuting is bad for everyone and should be banned.',
          ],
          right: 1,
          why: 'It changes the words and the order, keeps the meaning, and cites the page. The first copies her frame; the third is a quote; the last is a new claim.',
        },
      },
      { say: "Now your turn to paraphrase, with the citation. In MLA style, the page goes in parentheses: author's name and page, no comma." },
      {
        code: {
          kind: 'write',
          title: 'Paraphrase with a Citation',
          prompt: "Paraphrase the Reyes sentence in your own words and sentence shape, in one sentence of 15 to 45 words. End with the MLA citation (Reyes 14) before the period. Do not copy her phrase 'job satisfaction'.",
          starter: 'Workers who commute more than an hour each way report lower job satisfaction than those who live close to work.',
          tests: [
            { name: 'one sentence', sentences: [1, 1] },
            { name: 'cited in MLA style: (Reyes 14)', uses: '\\(Reyes 14\\)' },
            { name: 'not copied: no "job satisfaction"', lacks: 'job satisfaction', flags: 'i' },
            { name: 'not copied: no "commute more than an hour"', lacks: 'commute more than an hour', flags: 'i' },
            { name: 'keeps the idea: long trips and unhappier workers', uses: '\\b(unhappier|less happy|less satisfied|dissatisf|unhappy|morale)', flags: 'i' },
            { name: 'a sentence of 15 to 45 words', words: [15, 45] },
          ],
          hints: [
            "Say it from memory: long trips to work go with unhappier employees.",
            'Say what is kept the same: pay. "...whatever they are paid".',
            "Try: 'Employees with long daily trips are unhappier than those who live nearby, whatever they earn (Reyes 14).' Name her in the sentence and the citation would be just (14).",
          ],
          solution: 'Researchers have found that employees with long daily trips, an hour or more each way, are unhappier than those who live nearby, whatever they are paid (Reyes 14).',
          review: 'A strong paraphrase keeps the idea (long commutes go with lower worker happiness regardless of pay) in new words and a new sentence shape, avoids her key phrases, and ends with (Reyes 14) before the period.',
          after: "That's a clean paraphrase. New words, new shape, credit given. Now the other tool: the quote.",
        },
      },
      { say: "Quote only when her exact words matter — they are vivid, or you are analyzing them. Never quote a plain fact you could say yourself." },
      {
        say: 'Then use the quote sandwich.',
        board: {
          title: 'The quote sandwich',
          lines: [
            'TOP: a signal phrase: Reyes argues that...',
            'FILLING: the exact words, in quotation marks',
            'BOTTOM: your explanation: This means...',
            'Name the author in the sentence? Cite just the page: (14)',
          ],
        },
      },
      { say: "Suppose Reyes also wrote, 'a long commute is a pay cut nobody sees.' That is vivid, so it is worth quoting." },
      { pause: PAUSE },
      {
        code: {
          kind: 'write',
          title: 'Build a Quote Sandwich',
          prompt: "Write three or four sentences. First, a signal phrase that names Reyes and brings in this exact quote from page 14: 'a pay cut nobody sees'. Put the quote in quotation marks and cite just the page in parentheses, (14), since you named her. Then explain it, starting a sentence with 'This means', 'This shows', 'That is' or 'In other words'.",
          starter: 'A long commute is a pay cut nobody sees.',
          tests: [
            { name: 'names the author: Reyes', uses: 'Reyes' },
            { name: 'quotes her exactly, inside quotation marks', uses: '["“][^"”\\n]*pay cut nobody sees[^"”\\n]*["”]' },
            { name: 'cites the page: (14) or (Reyes 14)', uses: '\\((Reyes )?14\\)' },
            { name: 'explains it: "This means", "This shows", "That is" or "In other words"', uses: "\\b(This|That)\\s+(means|shows|is)\\b|\\bIn other words\\b" },
            { name: 'three to four sentences', sentences: [3, 4] },
          ],
          hints: [
            "Open with a signal phrase: 'Researcher Dana Reyes argues that a long commute is...'",
            "Put her exact words in quotation marks: “a pay cut nobody sees” (14).",
            "Then explain: 'This means two jobs with the same salary can be worth different amounts...'",
          ],
          solution: 'Researcher Dana Reyes puts the cost bluntly. She argues that a long commute is “a pay cut nobody sees” (14). This means two jobs with the same salary can differ in real value, so a firm that shortens commutes is giving a raise without spending a cent.',
          review: 'A strong sandwich has a signal phrase naming Reyes, the exact words in quotation marks, a page-only citation since the author is named, and an explanation in the student\'s own words about what the quote shows.',
          after: 'Top, filling, bottom. A reader always knows who said it, what they said, and why you care.',
        },
      },
      { say: 'One last note on style. APA, used in psychology and many business classes, adds the year: (Reyes, 2022, p. 14). Ask each instructor which style.' },
      {
        check: {
          ask: 'You write: Reyes argues that commuting is costly (14). Why is her name not in the parentheses?',
          replies: [
            'MLA never uses names',
            'You named her in the sentence, so only the page is needed',
            'Names are saved for the end of the paper',
            'It was a mistake and her name must go in',
          ],
          right: 1,
          why: "In MLA, if the sentence already names the author, the parentheses carry only the page. If it doesn't, put both: (Reyes 14).",
        },
      },
      {
        explain: {
          ask: 'Explain the difference between a paraphrase and a quote, and why both need a citation.',
          look: ['own words', 'exact', 'quotation', 'credit', 'plagiar'],
          model: "A quote uses the author's exact words, in quotation marks. A paraphrase restates the idea in my own words and sentence shape. Both need a citation, because the idea is still the author's, and leaving it out is plagiarism.",
        },
      },
      { say: 'Good. Next we practice keeping a paragraph moving: transitions, and how to answer an objection fairly.' },
    ],
    recap: [
      'A paraphrase needs new words and a new sentence shape; swapping synonyms is patchwriting.',
      'Quote only when the exact words matter, and sandwich it: signal phrase, quote, explanation.',
      'In MLA, cite author and page, (Reyes 14), or just the page if you named her.',
      'Both quotes and paraphrases need a citation. When unsure, cite.',
    ],
    words: [
      { term: 'patchwriting', means: 'Changing a few words of a source but keeping its sentence frame; still copying.' },
      { term: 'signal phrase', means: 'Words that introduce a quote or idea and name its author, like "Reyes argues that".' },
      { term: 'quote sandwich', means: 'A signal phrase, then the quote, then your own explanation of it.' },
      { term: 'in-text citation', means: 'A short note in parentheses showing the source, like (Reyes 14).' },
      { term: 'works cited', means: 'The list at the end of a paper giving full details of every source, in MLA.' },
    ],
    homework: {
      deed: 'Paraphrase and quote one real source, with citations',
      how: [
        '1. Pick a short article or book passage you can reach: from class, a library website, or a reliable news site.',
        '2. Choose one sentence that matters to an essay of yours. Write down the author and the page or date.',
        '3. Paraphrase it: read it, look away, write it in new words and a new shape. Cite it in MLA or the style your class uses.',
        '4. Choose one vivid phrase from the same source and build a quote sandwich around it.',
        '5. Compare your paraphrase with the original. Fix any phrase you copied.',
        "6. Look up the style's page on the Purdue OWL and write a full source entry for your source.",
      ].join('\n'),
      link: 'https://owl.purdue.edu/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'eng102-9',
    title: 'Flow, Transitions and the Fair Objection',
    minutes: 12,
    goals: [
      'Show the logic between sentences instead of listing them',
      'Link one paragraph to the next so the argument builds',
      'Write an objection paragraph that concedes fairly and answers',
    ],
    steps: [
      {
        say: 'Welcome back. You can build a paragraph. Today is about the glue: how sentences and paragraphs lean on each other, and how to face an objection.',
        board: {
          title: 'Lesson 9: Flow and the Fair Objection',
          lines: [
            'Sentences should show their logic',
            'Old idea first, new idea second',
            'Each paragraph hands off to the next',
            'Meet the strongest objection, fairly',
          ],
        },
      },
      { say: 'Flow is not decoration. It is the reasoning made visible. A reader can only follow your argument if the links are on the page.' },
      { say: "A choppy paragraph: 'Bike lanes cost money. Bike lanes cut accidents. Bike lanes bring shoppers.' Each sentence is true. Nothing connects them." },
      {
        say: 'Words like because, so and but are the connectors.',
        board: {
          title: 'Words that show logic',
          lines: [
            'BECAUSE, SINCE: this is the reason',
            'SO, THEREFORE: this is the result',
            'BUT, YET, ALTHOUGH: this goes against it',
            'FOR EXAMPLE: here is a case',
          ],
        },
      },
      { say: "Pick the connector that is TRUE. Don't sprinkle 'however' to sound smart. If the second sentence doesn't contrast, 'however' is a lie." },
      {
        check: {
          ask: "'The route is slower. ___ riders prefer it, since it is quiet.' Which fits the blank?",
          replies: [
            'Therefore',
            'For example',
            'Yet',
            'Because',
          ],
          right: 2,
          why: "The second sentence goes against the first: slower, yet preferred. 'Yet' (or 'but') shows the contrast. The others claim a different relationship.",
        },
      },
      { say: "Also drop the stale list words: also, another, moreover, furthermore. They count points; they don't connect them." },
      { say: 'Another trick: start a sentence with what the reader already knows, and end it with the new thing. Old to new feels like a handshake.' },
      { say: "Now between paragraphs. The last sentence of one should lean toward the first of the next, so the reader is never dropped." },
      {
        say: 'For example, a bridge.',
        board: {
          title: 'A bridge between paragraphs',
          lines: [
            'End of P2: ...so lanes pay back in safer streets.',
            'Start of P3: Safer streets also help the shops along them.',
            'The echo ("safer streets") links the two',
            'No new idea is dropped in without a handshake',
          ],
        },
      },
      { pause: PAUSE },
      { say: 'Practice the glue. Here are four choppy facts. Turn them into a paragraph that shows the logic.' },
      {
        code: {
          kind: 'write',
          title: 'Connect the Choppy Facts',
          prompt: "Rewrite as a paragraph of two to four sentences. Keep every fact (the cost, the accidents, the shoppers, the businesses) but show how they connect with at least two of: but, so, because, although, since, for example. Skip also, another, moreover and furthermore.",
          starter: 'Bike lanes cost money. Bike lanes cut accidents. Bike lanes bring shoppers. Businesses like shoppers.',
          tests: [
            { name: 'keeps the cost', uses: '\\b(cost|costs|money|expensive)\\b', flags: 'i' },
            { name: 'keeps the accidents', uses: 'accident', flags: 'i' },
            { name: 'keeps the shoppers and businesses', uses: '(shoppers?|customers)[^]*(business|shops?|stores?)|(business|shops?|stores?)[^]*(shoppers?|customers)', flags: 'i' },
            { name: 'shows logic: at least two connectors', count: '\\b(but|so|because|although|since|for example)\\b', min: 2, flags: 'i' },
            { name: 'no stale list words: also, another, moreover, furthermore', lacks: '\\b(also|another|moreover|furthermore)\\b', flags: 'i' },
            { name: 'two to four sentences', sentences: [2, 4] },
          ],
          hints: [
            "Start with the problem and its turn: 'Bike lanes cost money, but they pay back.'",
            "Then the result chain: 'They cut accidents, so the city spends less on emergencies.'",
            'Finish with the benefit: shoppers arrive on bikes, and businesses welcome them.',
          ],
          solution: 'Bike lanes cost money, but they pay back. They cut accidents, so the city spends less on emergencies, and they bring shoppers, which local businesses welcome.',
          review: 'A strong rewrite keeps all four facts and shows how they relate with true connectors such as but, so and because, in two to four sentences, without stale list words like also or moreover.',
          after: 'Same four facts, but now they reason. That is the whole point of flow.',
        },
      },
      { say: 'Now the objection. Readers always have one. A fair writer states it first, grants what is true in it, and then answers.' },
      {
        say: 'The recipe has three moves.',
        board: {
          title: 'The fair objection paragraph',
          lines: [
            'STATE it fairly: Some argue that...',
            'CONCEDE what is true: That is a fair worry, because...',
            'ANSWER: But the evidence shows...',
            'Never mock it; a weak opponent proves nothing',
          ],
        },
      },
      {
        check: {
          ask: 'Why concede part of an objection before answering it?',
          replies: [
            'It makes your essay longer',
            'It shows you are being fair, and your answer is stronger for it',
            'It means your thesis is wrong',
            'You should never concede anything',
          ],
          right: 1,
          why: 'Conceding the true part builds trust. Then your answer addresses what is really left, which is harder to dismiss.',
        },
      },
      {
        code: {
          kind: 'write',
          title: 'Answer the Strongest Objection',
          prompt: "Your thesis: 'Our town should close Main Street to cars on Saturdays.' Write one paragraph of four to six sentences that states the strongest objection fairly, concedes what is true in it, and answers it. Use words like 'some argue' or 'critics', a concession like 'it is true' or 'a fair worry', and a turn like 'but' or 'yet'.",
          starter: 'Some people are against it.',
          tests: [
            { name: 'states the objection: some argue, critics or opponents', uses: '\\b(some|critics|opponents|others)\\b[^.!?]*\\b(argue|say|worry|claim|object|fear|believe)|\\b(critics|opponents)\\b', flags: 'i' },
            { name: 'concedes fairly: it is true, a fair worry, has a point', uses: "(it is true|that is true|true that|fair (worry|point|concern)|has a point|reasonable|valid|real concern|understandable)", flags: 'i' },
            { name: 'turns to an answer: but, yet, however, still', uses: '\\b(but|yet|however|still)\\b', flags: 'i' },
            { name: 'stays on the topic: Main Street or traffic or shops', uses: '\\b(main street|traffic|shops|stores|drivers|parking)\\b', flags: 'i' },
            { name: 'four to six sentences', sentences: [4, 6] },
            { name: 'a full paragraph: 50 to 120 words', words: [50, 120] },
          ],
          hints: [
            "State it fairly: 'Some argue that closing the street will hurt shops that depend on drivers.'",
            "Concede: 'That is a fair worry, because parking is already scarce downtown.'",
            "Answer: 'But other towns found that shoppers on foot spend more over a Saturday, so the loss is smaller than feared.'",
          ],
          solution: 'Some argue that closing Main Street will hurt shops that depend on drivers. That is a fair worry, because parking is already scarce downtown and some customers cannot walk far. But towns that tried a Saturday closing report that shoppers on foot stay longer and visit more stores. Keeping a few spaces on the side streets would protect those who must drive, so the town can answer the worry without giving up the idea.',
          review: 'A strong objection paragraph states the strongest objection fairly (shops that need drivers), grants what is true in it, then answers with evidence or a compromise, in four to six sentences without mocking the other side.',
          after: 'Fair to the other side, firm on your own. Readers trust that more than any amount of confidence.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how do the connectors and the objection paragraph each make an argument easier to trust?',
          example: 'Connectors show how my ideas relate, so the reader can follow. A fair objection shows I considered the other side.',
        },
      },
      { say: "Good. That finishes Unit two. Unit three takes these skills to work: a scholarship essay, a memo, a timed exam and an editor's comments." },
    ],
    recap: [
      'Use true connectors (because, so, but, for example) to show the logic between sentences.',
      'Link paragraphs by echoing the last idea at the start of the next.',
      'A fair objection paragraph states, concedes what is true, then answers.',
      'Drop stale list words like also and moreover; they count points but do not connect them.',
    ],
    words: [
      { term: 'flow', means: 'How smoothly a reader moves from one sentence or paragraph to the next.' },
      { term: 'transition', means: 'A word or phrase that shows how two ideas are related.' },
      { term: 'concede', means: 'To admit that part of an opposing view is true.' },
      { term: 'objection', means: 'A reasoned argument against your claim.' },
    ],
    homework: {
      deed: 'Add connectors and one fair objection to a draft of mine',
      how: [
        '1. Take any paragraph or short piece you wrote: a paper, a report, even an email.',
        '2. Underline every connector. Does each one say what the relationship really is?',
        '3. Cross out any also, another, moreover or furthermore, and show the real link.',
        '4. Write one objection paragraph: state it, concede what is true, answer it.',
        '5. Read the whole piece aloud and mark any place you trip.',
        '6. Save the before and after.',
      ].join('\n'),
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'eng102-10',
    title: 'The Scholarship and Personal Essay',
    minutes: 13,
    goals: [
      'Read a scholarship or application prompt and its rules like a reviewer',
      'Write one concrete story that answers the prompt, not a list of achievements',
      'Send a draft to a reader with a specific request',
    ],
    steps: [
      {
        say: 'Welcome to Unit three, On the Job. Today the case is real: a scholarship essay. People win real money with a page and a half of good writing.',
        board: {
          title: 'Lesson 10: The Personal Essay',
          lines: [
            'Case: a local scholarship, 500 words',
            'Prompt: "Describe a challenge and what you learned."',
            'Answer that question, with one story',
            'Then get a reader before the deadline',
          ],
        },
      },
      { say: 'Picture the reviewer. A volunteer on a committee, with a stack of eighty essays and an evening. You want to be the one they remember.' },
      { say: "Start where an editor starts: the rules. Word limit, deadline, how to submit, and what the committee says it's looking for. Read it twice." },
      {
        say: 'Most applications publish their rubric or criteria. Use it as a checklist.',
        board: {
          title: 'Before you write a word',
          lines: [
            'Word limit: stay inside it, never over',
            'Deadline and how to submit: put both on your calendar',
            'The criteria: what are they scoring?',
            'The prompt: underline its verbs and its question',
          ],
        },
      },
      { say: "A word limit is a rule, not a suggestion. Some portals cut you off. The main Common App essay, for example, is capped at 650 words." },
      { say: "Now the big mistake: writing a résumé in paragraphs. 'I was captain, I volunteered, I got an A.' The reviewer already has your résumé." },
      {
        say: 'A personal essay is one story, told with specifics.',
        board: {
          title: 'One story, with specifics',
          lines: [
            'Open in a moment: a place, a time, a detail',
            'The challenge: what was hard, exactly?',
            'What you did: actions, not feelings alone',
            'What you learned, and what you do differently now',
          ],
        },
      },
      {
        check: {
          ask: 'Which opening is stronger for a scholarship essay?',
          replies: [
            'I have always been a hard worker who overcomes challenges.',
            'At 5:40 a.m. I was folding boxes in the back of my aunt\'s bakery, again.',
            'Webster\'s dictionary defines challenge as a call to compete.',
            'Ever since the dawn of time, people have faced challenges.',
          ],
          right: 1,
          why: 'It puts the reader in a scene with a time and a detail. The others are claims, a dictionary opening and a cliché; they show nothing.',
        },
      },
      { say: "Notice the thesis is still there, in a quieter form. The essay's one claim is what you learned. Every paragraph should earn it." },
      { say: "Be honest and be yours. Write your own story; it can be small. A quiet true one beats a dramatic borrowed one. And never send anyone's words as yours." },
      { say: "Check each program's rules on outside help. Many allow feedback from a teacher or counselor, and many have rules on AI tools. When unsure, ask them." },
      {
        check: {
          ask: 'Your essay is 540 words and the limit is 500. What do you do?',
          replies: [
            'Send it; the reviewer will not count',
            'Shrink the font so it looks shorter',
            'Cut 40 words, starting with the weakest sentences',
            'Delete the ending',
          ],
          right: 2,
          why: 'Cut to the limit. Every draft carries clutter and weak lines; trimming usually makes it stronger, and it shows you can follow rules.',
        },
      },
      { pause: PAUSE },
      { say: 'Write the opening. Pick a real challenge from your life, or invent one. Put the reader in a moment.' },
      {
        code: {
          kind: 'write',
          title: 'Open in a Moment',
          prompt: "Write an opening paragraph of three to six sentences, 40 to 100 words, for the prompt 'Describe a challenge and what you learned.' Start inside one real moment. Include at least one specific detail with a number, such as a time, an amount or a count. Skip clichés like 'I have always' and 'since the dawn of time'.",
          starter: 'I have always been a hard worker and I faced many challenges in my life.',
          tests: [
            { name: 'a specific detail with a number', uses: '\\d' },
            { name: 'no clichés: "I have always", "dawn of time", "Webster"', lacks: 'I have always|dawn of time|webster|ever since I was', flags: 'i' },
            { name: 'no vague filler: "many challenges", "hard worker"', lacks: 'many challenges|hard worker|overcome challenges', flags: 'i' },
            { name: 'three to six sentences', sentences: [3, 6] },
            { name: 'the right length: 40 to 100 words', words: [40, 100] },
          ],
          hints: [
            'Start in the moment: a time, a place, what your hands were doing.',
            "Add the number: '5:40 a.m.', '12 boxes', 'my third attempt'.",
            "End the paragraph on the problem, so the reader wants the next one: 'That morning I almost quit.'",
          ],
          solution: "At 5:40 a.m. I was folding boxes in the back of my aunt's bakery, again, while my calculus homework sat unfinished beside the flour. I had worked there for two summers and now it was a school-year job, because the shop needed me. That morning I counted the hours: 22 a week on top of a full class load. I realized I could not keep both going the way I was, and something had to change.",
          review: 'A strong opening starts inside one concrete moment, with a specific detail (a time, an amount), shows a real challenge instead of announcing a virtue, avoids clichés, and ends on tension that leads to the next paragraph.',
          after: 'The reader is in the room now. That is what the committee remembers at eight in the evening.',
        },
      },
      { say: 'A good essay ends where the learning shows. Not "In conclusion", and not a lecture. One or two honest sentences about what you do differently now.' },
      { say: 'Last step: a reader. Choose a teacher, counselor or friend who writes well. Send the draft with a specific question, not "thoughts?"' },
      {
        say: 'Here is how to ask.',
        board: {
          title: 'Asking for feedback',
          lines: [
            'A clear subject line with the deadline',
            'One specific question: "What is my main point?"',
            'Your own deadline for their reply',
            'Thank them, and use what they say',
          ],
        },
      },
      {
        code: {
          kind: 'write',
          title: 'The Email to a Reader',
          prompt: "Write a short email asking a teacher or counselor to read your scholarship draft. Begin with a 'Subject:' line. Then ask at least one specific question with a question mark, give a date or day you need the answer by (such as 'by Friday'), and thank them. 40 to 110 words.",
          starter: 'Can you read my essay?',
          tests: [
            { name: 'starts with a Subject: line', uses: '^\\s*Subject:[ \\t]*\\S', flags: 'i' },
            { name: 'asks a specific question: a question mark', uses: '\\?' },
            { name: 'gives a date it is needed by: "by Friday", "before Monday"…', uses: '\\b(by|before|until)\\s+(Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day|\\b(by|before)\\s+(the\\s+)?\\d|\\b(by|before)\\s+(next week|tomorrow|tonight|noon|the weekend)', flags: 'i' },
            { name: 'says thank you', uses: '\\bthank', flags: 'i' },
            { name: 'a short message: 40 to 110 words', words: [40, 110] },
          ],
          hints: [
            "Subject: 'Subject: Could you read my scholarship essay by Friday?'",
            "Ask something specific: 'Can you tell me what you think my main point is?'",
            'Name the deadline for the scholarship, and thank them for their time.',
          ],
          solution: "Subject: Could you read my scholarship essay by Friday?\n\nHi Ms. Alvarez,\n\nI am applying for a community scholarship, which is due the following Wednesday. Attached is my 500-word draft. Could you read it and tell me what you think my main point is? I also wonder if the opening grabs you or if I should cut it. If you can send comments by Friday, I will have time to revise. Thank you so much for your help.\n\nMaya",
          review: 'A strong request has a clear subject line, names the project and its deadline, asks one or two specific questions rather than "thoughts?", gives the reader a date, and thanks them, in a short message.',
          after: 'That email gets a reply. Busy readers help writers who make it easy.',
        },
      },
      {
        explain: {
          ask: 'Explain what makes a personal essay stronger than a résumé in paragraphs.',
          look: ['story', 'specific', 'one', 'learned', 'show'],
          model: 'A personal essay tells one story with specific details and shows what I learned from it. A résumé in paragraphs just lists achievements the reader already has. The story shows who I am; the list only says it.',
        },
      },
      { say: 'Good. Next time we write for a different reader: your manager, who wants a decision on one page.' },
    ],
    recap: [
      'Read the rules first: word limit, deadline, criteria and the exact prompt.',
      'Tell one story with specifics, not a résumé in paragraphs.',
      'Open in a moment and end on what you learned and do differently.',
      'Stay inside the word limit, write it yourself, and follow each program\'s rules on help.',
    ],
    words: [
      { term: 'prompt', means: 'The question or instruction an application essay must answer.' },
      { term: 'rubric', means: 'The list of criteria a reviewer uses to score an essay.' },
      { term: 'personal statement', means: 'An essay about your own experience, used for admissions or scholarships.' },
      { term: 'word limit', means: 'The maximum length allowed; going over can disqualify an essay.' },
      { term: 'cliché', means: 'An overused phrase that says nothing specific, like "since the dawn of time".' },
    ],
    homework: {
      deed: 'Find a real scholarship prompt and draft its first paragraph',
      how: [
        '1. Search for a real scholarship or program essay prompt: your school, library, a local group or a college site.',
        '2. Write down its prompt, its word limit and its deadline.',
        '3. Underline the question. Write the one lesson you want the reader to take away.',
        '4. Draft an opening paragraph that starts in one real moment, with a specific detail and a number.',
        '5. Send it, with one specific question, to a teacher, counselor or friend. Note the date you asked.',
        '6. Keep the prompt, your draft and the sent message in one folder.',
      ].join('\n'),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'eng102-11',
    title: 'The Case for a Decision: The One-Page Memo',
    minutes: 13,
    goals: [
      'Put the recommendation first, the way a busy manager needs it',
      'Support it with a reason, a number you calculated and a stated risk',
      'Ask for a specific decision by a specific date',
    ],
    steps: [
      {
        say: 'Today the reader is your manager. She does not have time for an essay with a surprise ending. She wants the answer, then the proof.',
        board: {
          title: 'Lesson 11: The One-Page Memo',
          lines: [
            'Case: should the team drop its weekly meeting?',
            'Answer first: the recommendation',
            'Reasons with numbers, then the risk',
            'End with the decision you need, and when',
          ],
        },
      },
      { say: 'The memo is an essay with the thesis moved to the top. Everything you learned still applies: a claim, reasons, evidence, a fair objection.' },
      { say: 'Here is the case. You work at a small design firm. Your manager asks: is the Monday team meeting worth keeping? She wants one page by Thursday.' },
      {
        say: 'The shape of a memo.',
        board: {
          title: 'A one-page memo',
          lines: [
            'To / From / Date / Subject on top',
            'RECOMMENDATION: one or two sentences, first',
            'REASONS: two or three, each with evidence',
            'RISK: the best objection, and your answer',
            'DECISION NEEDED: what, from whom, by when',
          ],
        },
      },
      { say: "The reader may stop after the first paragraph. If so, she should still know what you think and what you want. That is why the answer goes first." },
      { say: "You write it in Word or Google Docs. Share it with Comment access, so your manager can answer in the margin. Send it with a short email on top." },
      {
        check: {
          ask: 'In a one-page memo to a busy manager, what comes first?',
          replies: [
            'The history of the problem',
            'A thank-you for the opportunity',
            'The recommendation',
            'The list of sources',
          ],
          right: 2,
          why: 'Lead with the answer. Busy readers decide from the top; the rest is proof for those who want it.',
        },
      },
      { say: 'The evidence here is numbers, and the numbers are yours to calculate and show. A spreadsheet is the usual tool, even if only for three cells.' },
      {
        say: 'Always show your assumptions.',
        board: {
          title: 'Numbers a manager can trust',
          lines: [
            'Show the formula: people × hours × meetings',
            'State the assumption: $28 an hour, loaded cost',
            'Round honestly; do not make it sound bigger',
            'Offer the spreadsheet if she wants to check',
          ],
        },
      },
      { say: "Say what you assumed. If your boss thinks the hourly figure is wrong, she can change it. A hidden assumption makes the whole memo look like a trick." },
      { say: 'Do the math now. The meeting lasts 45 minutes. Eight people attend. It happens 50 times a year.' },
      {
        solve: {
          title: 'Person-hours a year',
          prompt: 'A weekly team meeting lasts 45 minutes, with 8 people attending, 50 meetings a year. How many person-hours does it use in a year?',
          answer: 300,
          unit: 'person-hours',
          hints: [
            '45 minutes is 0.75 of an hour.',
            'Multiply: people × hours × meetings = 8 × 0.75 × 50.',
          ],
          solution: '45 minutes = 0.75 hour. 8 people × 0.75 hour = 6 person-hours a meeting. 6 × 50 meetings = 300 person-hours a year.',
          after: 'Three hundred hours. Now put a cost on it, and state your assumption.',
        },
      },
      {
        solve: {
          title: 'The cost, with a stated assumption',
          prompt: 'Assume each person-hour costs the firm $28 (pay plus overhead). Using 300 person-hours a year, what does the meeting cost the firm in a year?',
          answer: 8400,
          unit: 'dollars',
          accept: ['$8,400', '8400', '8,400'],
          hints: [
            'Multiply the person-hours by the cost of each one.',
            '300 × 28.',
          ],
          solution: '300 person-hours × $28 per hour = $8,400 a year.',
          after: "That figure goes in the memo, with the assumption beside it. Now the other side: the risk.",
        },
      },
      {
        check: {
          ask: 'A reader doubts your $28 an hour. What protects the memo?',
          replies: [
            'Hiding the figure in a footnote',
            'Stating the assumption in the memo and offering your spreadsheet',
            'Removing the cost from the memo',
            'Calling the figure obvious',
          ],
          right: 1,
          why: 'A stated assumption invites correction and builds trust. A hidden or defended-as-obvious figure makes readers distrust everything else.',
        },
      },
      { pause: PAUSE },
      {
        say: "Honest memos name the downside. If cutting the meeting could cost the team contact, say so, and say how you would guard against it.",
        board: {
          title: 'Naming the risk',
          lines: [
            'State the risk plainly: "We may lose quick questions."',
            'Say how you would guard against it',
            'Say how you would know: "Review in three months."',
            'A memo with no risk looks like a sales pitch',
          ],
        },
      },
      {
        code: {
          kind: 'write',
          title: 'Write the Memo Body',
          prompt: "Write the body of the memo, 60 to 140 words. First sentence: your recommendation, using the word 'recommend'. Then the reason, with both numbers (300 person-hours and $8,400). Name one risk, using a word like 'risk' or 'concern', and how you would guard against it. Finish by asking for a decision by a day, such as 'by Friday'.",
          starter: 'About the Monday meeting.',
          tests: [
            { name: 'recommends, in the first sentence', uses: '^[^.!?]*\\brecommend', flags: 'i' },
            { name: 'uses the hours figure: 300', uses: '\\b300\\b' },
            { name: 'uses the cost figure: $8,400', uses: '8,?400' },
            { name: 'names a risk or concern', uses: '\\b(risk|concern|downside|worry|drawback)\\b', flags: 'i' },
            { name: 'asks for a decision by a day or date', uses: '\\b(by|before)\\s+(Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day|\\b(by|before)\\s+(the\\s+)?\\d|\\b(by|before)\\s+(next week|tomorrow)', flags: 'i' },
            { name: 'a one-page body: 60 to 140 words', words: [60, 140] },
          ],
          hints: [
            "Start: 'I recommend replacing the Monday meeting with a shared status document.'",
            "Then: 'The meeting uses 300 person-hours a year, about $8,400 at $28 an hour.'",
            "End: 'The risk is losing quick conversation, so I would keep a 10-minute call once a month. Could you decide by Friday?'",
          ],
          solution: "I recommend replacing the weekly Monday meeting with a shared status document. The meeting uses 300 person-hours a year, about $8,400 at an assumed $28 an hour. A short written update takes each person about five minutes and leaves the time for client work. The main risk is that quick conversations disappear, so I would keep one ten-minute call a month and review the change in three months. Could you approve this by Friday? I am glad to share my spreadsheet.",
          review: 'A strong memo body leads with the recommendation, supports it with the calculated figures (300 person-hours, $8,400) and states the assumption, names a real risk and how to guard against it, and asks for a specific decision by a specific day, in one page.',
          after: 'Answer first, proof second, risk named, decision requested. A manager can act on that in two minutes.',
        },
      },
      { say: 'One last point on tone. A memo is not a complaint. Recommend, show your work, and leave the decision to the person who owns it.' },
      {
        note: {
          prompt: 'In your own words: how is a memo different from an essay, and what stays the same?',
          example: 'A memo puts the answer first and ends with a request. It still has a claim, reasons and evidence, and a fair look at the risk.',
        },
      },
      { say: 'Good. Next time: the timed essay, the one you write with a clock running and nothing to look up.' },
    ],
    recap: [
      'A memo is an essay with the recommendation moved to the top.',
      'Show the formula and state your assumptions; a hidden number breeds distrust.',
      'Name the real risk and how you would guard against it.',
      'End with the decision you need and the day you need it.',
    ],
    words: [
      { term: 'memo', means: 'A short written message at work that gives a recommendation or information, usually on one page.' },
      { term: 'recommendation', means: 'What you advise doing, stated first so the reader knows your answer at once.' },
      { term: 'assumption', means: 'A figure or condition you state and use without proving, so others can check it.' },
      { term: 'person-hours', means: 'The number of people times the hours each spends on something.' },
      { term: 'risk', means: 'What could go wrong with your recommendation.' },
    ],
    homework: {
      deed: 'Write a one-page recommendation memo about a real choice',
      how: [
        '1. Pick a real decision you or a group faces: a club meeting, a household chore plan, a work schedule, a purchase.',
        '2. Put your recommendation in one or two sentences at the top.',
        '3. Give two reasons, each with a number you calculated. State your assumptions.',
        '4. Name the main risk and how you would guard against it.',
        '5. End with the decision you need and a date.',
        '6. Share it in a Google Doc or Word file, or send it by email, to the person who decides. Keep a copy.',
      ].join('\n'),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'eng102-12',
    title: 'The Timed Essay: Writing Under the Clock',
    minutes: 12,
    goals: [
      'Split a time limit into planning, writing and revising',
      'Plan a timed essay in minutes with a thesis and three points',
      'Handle running short on time without losing the argument',
    ],
    steps: [
      {
        say: 'Today, the clock. Many courses and some job screenings ask for an essay in forty-five minutes, with no notes. It is a skill, and it trains.',
        board: {
          title: 'Lesson 12: The Timed Essay',
          lines: [
            'Case: 45 minutes, one prompt, no notes',
            'Plan first, even if it feels slow',
            'Write the strongest points while fresh',
            'Leave time to reread',
          ],
        },
      },
      { say: "Most students waste the first minutes panicking, then write a rambling draft that has no ending. The cure is a budget." },
      {
        say: 'Here is a standard budget for 45 minutes.',
        board: {
          title: 'A time budget for 45 minutes',
          lines: [
            'Read the prompt twice: 2 minutes',
            'Plan: thesis + three points: 5 minutes',
            'Write: about 32 minutes',
            'Reread and fix: 6 minutes',
          ],
        },
      },
      { say: 'Those numbers are a starting point. A hand-written exam has different numbers than a typed one. The habit is what matters: plan, write, reread.' },
      { say: "Read the prompt twice, and circle the verb and the question. Half of the bad timed essays answer a question the prompt didn't ask." },
      {
        check: {
          ask: 'A 45-minute essay is due. Which use of the first five minutes is best?',
          replies: [
            'Start writing at once to save time',
            'Plan a thesis and three points on scratch paper',
            'Write the conclusion first',
            'Copy the prompt word for word',
          ],
          right: 1,
          why: 'Five planning minutes buy a structure for the other forty. Without a plan you lose more time wandering than you saved.',
        },
      },
      { say: 'Do some arithmetic in your head. If you write about fifteen words a minute by hand, how much can you fit in the writing time?' },
      {
        solve: {
          title: 'How much can you write?',
          prompt: 'A 45-minute exam: 2 minutes reading, 5 planning, 6 rereading. The rest is writing time. At 15 words a minute by hand, about how many words can you write?',
          answer: 480,
          unit: 'words',
          hints: [
            'Writing time = 45 − 2 − 5 − 6.',
            '32 minutes × 15 words a minute.',
          ],
          solution: 'Writing time = 45 − 13 = 32 minutes. 32 × 15 = 480 words.',
          after: "About 480 words: roughly four or five solid paragraphs. So a plan with three points is exactly right.",
        },
      },
      { say: 'That is why your thesis must be sharp and your points few. You cannot prove ten things in 480 words. You can prove three.' },
      {
        say: 'Use examples you already know cold.',
        board: {
          title: 'Evidence on a clock',
          lines: [
            'Use examples you know well: no looking up',
            'One strong example beats three vague ones',
            'Explain each, as always: PIE still applies',
            'Never invent a statistic; say "roughly" or "many"',
          ],
        },
      },
      { say: 'The honesty point matters even here. Under pressure, people invent numbers. A made-up statistic is worse than a plain, true statement.' },
      {
        check: {
          ask: 'You cannot remember an exact statistic for your point. What do you write?',
          replies: [
            'A precise-sounding number that seems right',
            'A true, general statement, such as "many teenagers sleep too little"',
            'Nothing; skip the point',
            'A quotation from an expert you invent',
          ],
          right: 1,
          why: 'Plain and true beats precise and false. A grader or a boss can forgive a general statement; an invented figure destroys trust.',
        },
      },
      { pause: PAUSE },
      { say: 'Practice the five-minute plan. The prompt: should high schools start later in the morning? Plan your answer in under seventy words.' },
      {
        code: {
          kind: 'write',
          title: 'The Five-Minute Plan',
          prompt: "Prompt: Should high schools start later in the morning? Write a plan in 25 to 70 words. First line: 'Thesis:' and a one-sentence claim with a reason. Then three numbered points, 1 to 3, each a short phrase or sentence.",
          starter: 'Thesis: \n1. \n2. \n3. ',
          tests: [
            { name: 'starts with "Thesis:" and a claim', uses: '^\\s*Thesis:[ \\t]*\\S+([ \\t]+\\S+){5,}', flags: 'im' },
            { name: 'the thesis has a reason: because, since or although', uses: '^\\s*Thesis:[^\\n]*\\b(because|since|although)\\b', flags: 'im' },
            { name: 'three numbered points: 1, 2, 3', count: '^\\s*[1-3][.)]', min: 3, max: 3, flags: 'm' },
            { name: 'each point has at least three words', count: '^\\s*[1-3][.)][ \\t]*\\S+([ \\t]+\\S+){2,}', min: 3, flags: 'm' },
            { name: 'a quick plan: 25 to 70 words', words: [25, 70] },
          ],
          hints: [
            "Thesis: 'High schools should start later, because teenagers need more sleep to learn.'",
            "Point 1 could be sleep; point 2 attendance or alertness; point 3 the objection about sports and bus times.",
            "Write short phrases: '1. Teens need eight to ten hours of sleep.'",
          ],
          solution: "Thesis: High schools should start later in the morning, because teenagers need more sleep to learn well.\n1. Teens need roughly eight to ten hours of sleep, and early starts cut it short.\n2. Tired students pay less attention, so a later start should help learning.\n3. Objection: bus schedules and sports practice would shift; schools can adjust them.",
          review: 'A strong plan names a clear thesis with a reason, then three short, distinct points that support it, including one that meets an objection, ready to be written as paragraphs in the time allowed.',
          after: "That plan took one minute to read. Now you have a map for forty minutes of writing.",
        },
      },
      { say: 'Write the introduction first, and keep it short: two to four sentences, the claim, and the way into it. Then go straight to your first point.' },
      {
        code: {
          kind: 'write',
          title: 'The Fast Introduction',
          prompt: "Using your plan, write a short introduction of three or four sentences: a way in, a bit of context, then your thesis with its reason (because, since or although). Skip announcements like 'In this essay' and 'Throughout history'.",
          starter: 'In this essay I will talk about school start times.',
          tests: [
            { name: 'no announcing or filler openings', lacks: 'in this essay|this essay will|throughout history|since the beginning of time|I will (discuss|talk|explain)', flags: 'i' },
            { name: 'a thesis with a reason: because, since or although', uses: '\\b(because|since|although)\\b', flags: 'i' },
            { name: 'on topic: school, start or morning', uses: '\\b(school|start|morning|class)', flags: 'i' },
            { name: 'three or four sentences', sentences: [3, 4] },
            { name: 'brief: 40 to 90 words', words: [40, 90] },
          ],
          hints: [
            'Open with something concrete: a sleepy student at 7:30 a.m., or a school bus at dawn.',
            'Give one line of context: what most schools do now.',
            "End with the thesis: 'High schools should start later, because teenagers need more sleep to learn.'",
          ],
          solution: 'At 7:30 on a winter morning, a sleepy student slumps at a desk, and many high schools see that every day. Most start before 8:30, though teenagers naturally fall asleep late. Schools should delay their start times, because students who sleep more pay better attention and learn more.',
          review: 'A strong fast introduction opens with a concrete way in, gives brief context, and ends with a clear thesis and reason, in three or four sentences, with no announcing.',
          after: 'Short and aimed. Now you can get to the body while the clock is on your side.',
        },
      },
      {
        say: "If time runs short, never leave an essay without an ending. Even two sentences beat none.",
        board: {
          title: 'When the clock runs short',
          lines: [
            'Stop and write a two-sentence ending now',
            'Sentence 1: restate the claim; sentence 2: why it matters',
            'Skip the point you cannot finish; name it in a line',
            'Leave a minute to reread what you have',
          ],
        },
      },
      {
        explain: {
          ask: 'Explain how you would spend the time on a 45-minute essay exam and why.',
          look: ['plan', 'thesis', 'reread', 'prompt', 'time'],
          model: 'I would read the prompt twice, spend about five minutes planning a thesis and three points, write for most of the time, and keep about six minutes to reread. Planning gives structure; rereading catches mistakes.',
        },
      },
      { say: 'Good. Next: how to take feedback on your work from an editor, a teacher or a boss.' },
    ],
    recap: [
      'Budget the time: read, plan, write, reread.',
      'A five-minute plan with a thesis and three points saves the essay.',
      'Use examples you know cold, and never invent a statistic.',
      'If time runs short, write a short conclusion rather than none.',
    ],
    words: [
      { term: 'time budget', means: 'A plan for how many minutes to spend on each part of a timed task.' },
      { term: 'scratch paper', means: 'Paper for planning that is not handed in.' },
      { term: 'plan', means: 'A thesis and the main points, written down before drafting.' },
      { term: 'reread', means: 'To read your finished writing again to catch mistakes.' },
    ],
    homework: {
      deed: 'Do one 30-minute timed essay with a plan and a reread',
      how: [
        '1. Pick a prompt: a past exam question from class, or "Should schools start later?"',
        '2. Set a timer for 30 minutes. Read the prompt twice.',
        '3. Spend about four minutes on a plan: a thesis and three points on scratch paper.',
        '4. Write for about 19 minutes. Put the thesis in the first paragraph.',
        '5. Reread for the last five minutes and fix what you can.',
        '6. Keep the plan and the essay together. Note which part of the clock felt hardest.',
      ].join('\n'),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'eng102-13',
    title: 'Taking Feedback: Comments, Edits and Revision Notes',
    minutes: 12,
    goals: [
      'Sort a reader\'s comments into what to fix, ask about or keep',
      'Use comments, suggestions and version names in a shared document',
      'Write a short revision note that shows what changed and why',
    ],
    steps: [
      {
        say: 'Last case in Unit three. Your manager returns your report with twelve comments. How you handle them says more about you than the report does.',
        board: {
          title: 'Lesson 13: Taking Feedback',
          lines: [
            'Case: twelve comments on your report',
            'Sort them: fix, ask, or keep',
            'Track your changes',
            'Reply with a short revision note',
          ],
        },
      },
      { say: "At my paper, a young reporter's work came back marked in red. The good ones said thank you and fixed it. The great ones also asked why." },
      { say: 'Feedback is information about how a real reader read you. Even a wrong comment tells you where the reader got lost.' },
      {
        say: 'Most feedback arrives in a shared document.',
        board: {
          title: 'Tools of feedback',
          lines: [
            'Google Docs: Comments and Suggesting mode',
            'Word: Track Changes and Comments',
            'Version history: Docs keeps every earlier draft',
            'Name files: report_v1, report_v2, report_final',
          ],
        },
      },
      { say: "Suggestions show as tracked edits you can accept or reject. Comments are questions in the margin. Treat the two differently." },
      {
        say: 'Now sort every comment into one of three piles.',
        board: {
          title: 'Fix, ask or keep',
          lines: [
            'FIX: it is right, and you know how to do it',
            'ASK: you do not understand what they want',
            'KEEP: you disagree, with a reason you can say',
            'Never ignore a comment without deciding',
          ],
        },
      },
      {
        check: {
          ask: 'A comment says "make this warmer." You are not sure what that means. Which pile?',
          replies: [
            'FIX: change random words',
            'KEEP: ignore it',
            'ASK: find out what they mean by warmer',
            'Delete the paragraph',
          ],
          right: 2,
          why: 'If you cannot act on it, ask. A short question ("Do you mean less formal, or more personal?") turns a vague comment into a clear one.',
        },
      },
      { say: "KEEP is allowed. But the rule is: you must be able to say why. 'I kept this because the client asked for it' is a reason. 'I like it' is not." },
      { say: 'Do not argue in the margin. Reply briefly, politely, and then fix what you agree with. Disagree only when you have a reason and evidence.' },
      {
        check: {
          ask: 'A reader\'s comment seems wrong to you, but you are not certain. What is the best first step?',
          replies: [
            'Delete the comment',
            'Reply with a reason, or a question, and see what they say',
            'Argue until they agree',
            'Change the text anyway and say nothing',
          ],
          right: 1,
          why: 'A brief reply or question keeps the conversation friendly and often shows what the reader saw. Deleting, arguing or changing silently each cost trust.',
        },
      },
      { say: "Many classes and workplaces have rules about AI writing tools. Follow them. Whatever help you use, check every fact; the work is yours." },
      { pause: PAUSE },
      { say: 'Practice the sorting. Here are four comments on a report. Label each as FIX, ASK or KEEP, with a short reason.' },
      {
        code: {
          kind: 'write',
          title: 'Sort the Comments',
          prompt: "Keep the four numbered comments. After each one, add a label in capitals, FIX, ASK or KEEP, followed by a short reason that uses the word 'because'. Keep the numbers 1 to 4. Use all three labels at least once.",
          starter: '1. Your recommendation is buried on page two.\n2. Cut the history section; it is not about the decision.\n3. Where did the 40 percent figure come from?\n4. I would write this in a warmer tone.',
          tests: [
            { name: 'four numbered lines: 1 to 4', count: '^\\s*[1-4][.)]', min: 4, max: 4, flags: 'm' },
            { name: 'each line carries a label: FIX, ASK or KEEP', count: '\\b(FIX|ASK|KEEP)\\b', min: 4 },
            { name: 'uses FIX at least once', uses: '\\bFIX\\b' },
            { name: 'uses ASK at least once', uses: '\\bASK\\b' },
            { name: 'uses KEEP at least once', uses: '\\bKEEP\\b' },
            { name: 'gives reasons with because: at least three', count: '\\bbecause\\b', min: 3, flags: 'i' },
            { name: 'detailed enough: 45 to 140 words', words: [45, 140] },
          ],
          hints: [
            "Comment 1 is clear and fixable: 'FIX because the reader needs the answer first.'",
            "Comment 3 needs a source: 'FIX because every figure needs a source...' Comment 4 is vague: 'ASK because I am not sure what warmer means.'",
            "Comment 2 could be KEEP if the history matters: 'KEEP because the client asked for the background.' Add a reason to each.",
          ],
          solution: '1. Your recommendation is buried on page two. FIX because the reader needs the answer first.\n2. Cut the history section; it is not about the decision. KEEP because the client asked for the background, but I will shorten it.\n3. Where did the 40 percent figure come from? FIX because every number needs a source, and I will add it.\n4. I would write this in a warmer tone. ASK because I am not sure what warmer means here.',
          review: 'A strong triage labels each comment FIX, ASK or KEEP with a short, honest reason using because: fixing what is clear, asking about what is vague, and keeping only with a reason that could be said to the reviewer.',
          after: 'Four comments, three decisions, each with a reason. That is professional.',
        },
      },
      { say: 'Once you have revised, tell the reader what you did. A revision note saves them from hunting through the document.' },
      {
        say: 'A good revision note is brief.',
        board: {
          title: 'The revision note',
          lines: [
            'Thank them in a sentence',
            'List what you changed: "I moved the recommendation up."',
            'Say what you kept, and why',
            'Ask the one question you still have',
          ],
        },
      },
      {
        code: {
          kind: 'write',
          title: 'Write the Revision Note',
          prompt: "Write a short reply to the reader, 50 to 120 words. Thank them, say what you changed, using 'I changed', 'I moved' or 'I added'. Say one thing you kept, with 'because'. Ask one question with a question mark.",
          starter: 'Thanks for the comments.',
          tests: [
            { name: 'thanks the reader', uses: '\\bthank', flags: 'i' },
            { name: 'says what changed: "I changed", "I moved", "I added", "I cut"', uses: '\\bI (changed|moved|added|cut|fixed|rewrote|shortened)\\b', flags: 'i' },
            { name: 'says what was kept, and why', uses: '\\b(kept|keep)\\b[^.!?]*\\bbecause\\b|\\bbecause\\b[^.!?]*\\b(kept|keep)\\b', flags: 'i' },
            { name: 'asks a question', uses: '\\?' },
            { name: 'brief: 50 to 120 words', words: [50, 120] },
          ],
          hints: [
            'Open: Thank you for the detailed comments.',
            "Say what changed: 'I moved the recommendation to the first paragraph and added a source for the 40 percent figure.'",
            "Say what you kept and why, then ask: 'Could you tell me what you meant by warmer?'",
          ],
          solution: 'Thank you for the detailed comments. I moved the recommendation to the first paragraph and added the source for the 40 percent figure. I kept the history section, but I shortened it, because the client asked for the background. I am not sure what you meant by a warmer tone. Could you give me one example sentence that sounds right to you? I will revise the rest once I hear back.',
          review: 'A strong revision note thanks the reader, says plainly what was changed, says what was kept and why, and asks one clear question, all in a short, polite message.',
          after: 'The reader sees at once that you listened, and exactly where to look.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what are the three things you can do with a comment, and why should you never ignore one silently?',
          example: 'Fix it, ask about it, or keep my version with a reason. If I ignore it silently, the reader thinks I did not listen.',
        },
      },
      { say: "That closes Unit three. In Unit four you do one real project from start to finish: an essay you plan, draft, revise and send out into the world." },
    ],
    recap: [
      'Sort every comment into one of three piles: fix, ask or keep.',
      'You may keep your version, but only with a reason you could say aloud.',
      'Use suggestions, comments and clear file names so every draft can be traced.',
      'Send a short revision note: thanks, what changed, what you kept and why, one question.',
    ],
    words: [
      { term: 'comment', means: 'A note in the margin of a shared document asking or telling the writer something.' },
      { term: 'suggestion', means: 'A tracked edit a reader proposes, which the writer can accept or reject.' },
      { term: 'version history', means: "A document's record of every earlier draft, so changes can be traced or undone." },
      { term: 'revision note', means: 'A short message telling a reader what changed after their feedback, and why.' },
    ],
    homework: {
      deed: 'Get real comments on a draft and answer them with a note',
      how: [
        '1. Take a real piece of your writing: a paper, a report, or a long email.',
        '2. Share it with one person, in Google Docs with Comment access or as a printed copy, and ask for three comments.',
        '3. Sort every comment: FIX, ASK or KEEP, with a reason.',
        '4. Revise the draft. Save it under a new version name, such as draft_v2.',
        '5. Send the reader a revision note: thanks, what changed, what you kept and why, one question.',
        '6. Keep the original, the comments, the new version and your note together.',
      ].join('\n'),
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'eng102-14',
    title: 'Your Project: Plan an Essay for a Real Reader',
    minutes: 13,
    goals: [
      'Choose a question, a real audience and a place to send the essay',
      'Check a source like an editor before you rely on it',
      'Plan four sittings so the project actually gets finished',
    ],
    steps: [
      {
        say: 'Welcome to Unit four. For four lessons you build one real thing and keep it: an essay of 600 to 900 words, written for a real reader, and sent out.',
        board: {
          title: 'Lesson 14: Plan the Project',
          lines: [
            'The project: an 800-word argument, sent to a real outlet',
            'Plan it → draft it → revise it → send it',
            'Today: question, audience, venue, sources, schedule',
            'Each lesson\'s homework is that step, done in real life',
          ],
        },
      },
      { say: "It might be a letter to the editor, a guest column, a school paper piece, a club newsletter, or a post on your own blog. All of them are essays." },
      { say: 'The rule for choosing: argue about an idea or a policy, never about a private person. Pick something you can speak about from your own life.' },
      {
        say: 'Start with the question, not the topic.',
        board: {
          title: 'From topic to question',
          lines: [
            'Topic: parking at my college',
            'Question: Should our college add parking or fund bus passes?',
            'Thesis: Fund bus passes, since they cost less per student.',
            'It must be arguable, and something you can prove',
          ],
        },
      },
      { say: "Next: the reader. Who must be persuaded? A town council is not a classmate. The reader decides your examples, your tone and your length." },
      { say: 'Then the venue, the place you will send it. Every paper and site has a page of submission guidelines. Read it before you draft a word.' },
      {
        say: 'What guidelines usually say.',
        board: {
          title: 'Read the submission page',
          lines: [
            'Length: many letters and columns run roughly 200–800 words',
            'How to send: an email address or a web form',
            'What they want: local, timely, a clear claim',
            'Rules: one submission at a time? your name and town?',
          ],
        },
      },
      {
        check: {
          ask: 'Why read the venue\'s guidelines BEFORE you draft?',
          replies: [
            'They tell you the length, the form and what they print, so you write the right piece',
            'They are required reading for every writer',
            'They usually give you the thesis',
            'There is no reason; you can always trim later',
          ],
          right: 0,
          why: 'A column cut to fit after the fact is usually worse than one built to fit. Length, topic and rules shape the plan.',
        },
      },
      { say: 'No venue yet? A blog, a newsletter or a PDF for a teacher counts. Fewer than 600 words allowed? Write to its limit.' },
      { say: 'Now sources. You will want two or three solid ones. Check each like an editor: who wrote it, how do they know, when, and who gains if you believe it?' },
      {
        say: 'A quick source check.',
        board: {
          title: 'The four-question source check',
          lines: [
            'WHO wrote it, and what is their expertise?',
            'HOW do they know: data, study, or opinion?',
            'WHEN: is it recent enough for this topic?',
            'WHO GAINS if you believe it?',
          ],
        },
      },
      {
        check: {
          ask: 'A website selling a product claims the product doubles productivity. What is the weakest point?',
          replies: [
            'It was written recently',
            'The writer gains if you believe it, and gives no independent evidence',
            'It uses numbers',
            'It has a clear thesis',
          ],
          right: 1,
          why: 'A seller has a stake in the claim. Look for an independent source, such as a study or an official report, before you rely on it.',
        },
      },
      { pause: PAUSE },
      { say: 'Write the plan down, in a few lines. It will keep you honest when the project gets hard in week two.' },
      {
        code: {
          kind: 'write',
          title: 'The One-Page Plan',
          prompt: "Write your project plan as labeled lines: 'Question:', 'Thesis:' (a side and a reason with because, since or although), 'Reader:', 'Venue:' and 'Length:' with a number of words. Use a real idea of your own, or invent one. 35 to 150 words in all.",
          starter: 'Question: \nThesis: \nReader: \nVenue: \nLength: ',
          tests: [
            { name: 'has a Question: line', uses: '^\\s*Question:[ \\t]*\\S+([ \\t]+\\S+){2,}', flags: 'im' },
            { name: 'the Thesis: line takes a side with because, since or although', uses: '^\\s*Thesis:[^\\n]*\\b(because|since|although)\\b', flags: 'im' },
            { name: 'has a Reader: line', uses: '^\\s*Reader:[ \\t]*\\S', flags: 'im' },
            { name: 'has a Venue: line', uses: '^\\s*Venue:[ \\t]*\\S', flags: 'im' },
            { name: 'has a Length: line with a number', uses: '^\\s*Length:[^\\n]*\\d', flags: 'im' },
            { name: 'a real plan: 35 to 150 words', words: [35, 150] },
          ],
          hints: [
            "Question: a question your reader would care about, such as 'Should our college fund bus passes instead of building parking?'",
            "Thesis: a side and a reason. Reader: who decides, such as 'the college newspaper's readers and the dean'.",
            "Venue: where it goes, such as 'the campus newspaper opinion page'. Length: the number of words they accept.",
          ],
          solution: "Question: Should our college fund student bus passes instead of building a new parking lot?\nThesis: The college should fund bus passes, because they cost far less per student than parking spaces and reduce crowding.\nReader: Students and administrators who read the campus newspaper's opinion page.\nVenue: The campus newspaper opinion page, which takes essays under 800 words by email.\nLength: 750 words.",
          review: 'A strong plan names a real, arguable question, a thesis that takes a side with a reason, a specific reader, a real venue with its rules, and a target length as a number.',
          after: 'That page is the spine of the project. When you drift, come back to it.',
        },
      },
      { say: 'One more tool: the source check, written down. Do one real one on any article, and let the four questions do the work.' },
      {
        code: {
          kind: 'write',
          title: 'A Four-Line Source Check',
          prompt: "Check one real or imagined source in four labeled lines: 'Who:', 'How they know:', 'When:' and 'Who gains:'. Then add a fifth line starting 'Verdict:' saying whether you will use it, and why, with 'because'. 30 to 100 words.",
          starter: 'Who: \nHow they know: \nWhen: \nWho gains: \nVerdict: ',
          tests: [
            { name: 'a Who: line', uses: '^\\s*Who:[ \\t]*\\S', flags: 'im' },
            { name: 'a How they know: line', uses: '^\\s*How they know:[ \\t]*\\S', flags: 'im' },
            { name: 'a When: line', uses: '^\\s*When:[ \\t]*\\S', flags: 'im' },
            { name: 'a Who gains: line', uses: '^\\s*Who gains:[ \\t]*\\S', flags: 'im' },
            { name: 'a Verdict: line with a reason: because', uses: '^\\s*Verdict:[^\\n]*\\bbecause\\b', flags: 'im' },
            { name: 'a short check: 30 to 100 words', words: [30, 100] },
          ],
          hints: [
            "Who: name the author or organization and their role, such as 'the state transportation department'.",
            "How they know: 'a survey of 2,000 riders' or 'it is an opinion piece'. When: the year.",
            "Verdict: 'Use it, because it is recent, official and independent.' or 'Skip it, because the seller gains.'",
          ],
          solution: "Who: The state department of transportation, in a public report.\nHow they know: It counted riders and costs across 12 campuses.\nWhen: Published last year.\nWho gains: No one in particular; it is a public agency with no product to sell.\nVerdict: Use it, because it is recent, official and based on counted data.",
          review: 'A strong check answers each of the four questions specifically (who wrote it and their expertise, how they know, when, who gains) and ends with a verdict whose reason follows from those answers.',
          after: 'Four questions and a verdict. Do this for every source and your essay stands on firm ground.',
        },
      },
      {
        explain: {
          ask: 'Explain why this project starts with a question, a reader and a venue rather than with writing.',
          look: ['question', 'reader', 'venue', 'length', 'plan'],
          model: 'The question tells me what to argue, the reader tells me what evidence and tone will work, and the venue sets the length and the rules. If I decide those first, the writing has a target and I waste less time.',
        },
      },
      { say: 'Good. Next time you draft it. Bring your plan.' },
    ],
    recap: [
      'Start from a question, a reader and a venue, not just a topic.',
      'Read the venue\'s submission guidelines before drafting; they set length and rules.',
      'Check each source: who wrote it, how they know, when, and who gains.',
      'Argue ideas and policies, never a private person.',
    ],
    words: [
      { term: 'venue', means: 'The place an essay is sent or published: a newspaper, a newsletter, a website.' },
      { term: 'audience', means: 'The real readers an essay is written to persuade.' },
      { term: 'op-ed', means: 'An opinion essay printed opposite the editorial page of a newspaper or on its website.' },
      { term: 'submission guidelines', means: "A publication's published rules for length, format and how to send writing." },
      { term: 'independent source', means: 'A source with no stake in whether you believe its claim.' },
    ],
    homework: {
      deed: 'Plan my essay: question, thesis, reader, venue and sources',
      how: [
        '1. Choose an idea or policy you can speak about from your own life: your school, town, workplace or a club. Not a private person.',
        '2. Write your question and a working thesis with a reason.',
        '3. Choose a venue: a school paper, a local paper, a newsletter or your own blog. Find its submission guidelines and note the length and how to send.',
        '4. Find two or three sources and do the four-question check on each.',
        '5. Write a one-page plan with the question, thesis, reader, venue, length, sources and four dates for your four sittings.',
        '6. Keep the plan. You will draft from it next.',
      ].join('\n'),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'eng102-15',
    title: 'Your Project: Draft the Essay',
    minutes: 13,
    goals: [
      'Draft quickly without stopping to edit',
      'Write paragraphs from your plan using point, evidence and explanation',
      'Keep your sources straight while you write',
    ],
    steps: [
      {
        say: 'Today you draft. The enemy is not hard writing; it is stopping every sentence to fix it. Drafting and editing are separate jobs.',
        board: {
          title: 'Lesson 15: Draft the Essay',
          lines: [
            'Drafting: get the words down, rough',
            'Editing: fix them, later, on another day',
            'Draft from your plan, one paragraph at a time',
            'Keep a source list as you go',
          ],
        },
      },
      { say: "When I was a young reporter, I'd stare at an empty screen for an hour. An editor told me: write badly, fast. You can't edit a blank page." },
      {
        say: 'Here are the rules I give every student for a draft.',
        board: {
          title: 'Rules for a first draft',
          lines: [
            'Work in short sittings: 25 minutes, then a break',
            'Do not delete; mark weak parts and keep going',
            'Start with the paragraph you know best',
            'Leave a [SOURCE?] mark instead of stopping to look it up',
          ],
        },
      },
      {
        say: "You don't have to write the introduction first. Many writers draft it last, when they know what the essay turned out to say.",
        board: {
          title: 'A drafting order that works',
          lines: [
            '1. The body paragraph you know best',
            '2. The other body paragraphs, from your plan',
            '3. The objection paragraph',
            '4. The introduction and ending, last',
          ],
        },
      },
      { say: 'Now go paragraph by paragraph from the plan. Each topic sentence comes straight from one point. Then evidence, then explanation.' },
      {
        check: {
          ask: 'You are stuck on the introduction. What should you do?',
          replies: [
            'Wait until it comes to you',
            'Skip to the body paragraph you know best and come back',
            'Start over with a new topic',
            'Copy an introduction from another essay',
          ],
          right: 1,
          why: 'Momentum matters more than order. Write what you can; the introduction is easier once the body exists.',
        },
      },
      { say: 'Keep a source list as you draft. Every time you use a fact, jot the author, title and page or link. Rebuilding that list later is miserable.' },
      {
        say: 'A simple habit saves you.',
        board: {
          title: 'Sources while you write',
          lines: [
            'Paste each source into a list at the bottom of the draft',
            'Mark each borrowed idea: (Smith 14)',
            'A quote: put quotation marks around it at once',
            'No source yet? Write [SOURCE?] and move on',
          ],
        },
      },
      { say: 'And a word on honesty. Every fact in your draft should be true and from a source you can name. If you cannot source it, cut it or say it plainly.' },
      {
        check: {
          ask: 'You wrote a statistic from memory and cannot find where it came from. What now?',
          replies: [
            'Keep it; it sounds right',
            'Find a real source for it, or cut it',
            'Round it up to be safe',
            'Cite a source you did not read',
          ],
          right: 1,
          why: 'An unsourced number can be wrong, and citing a source you did not read is dishonest. Find the real source, or leave the number out.',
        },
      },
      { pause: PAUSE },
      { say: 'Write the opening of your own essay now: a way in, context, your thesis. Do not polish it. Three to five sentences.' },
      {
        code: {
          kind: 'write',
          title: 'Draft the Opening',
          prompt: "Draft the opening of your project essay in three to five sentences, 45 to 110 words: a way in (a scene, a fact or a question), a line of context, and your thesis with its reason (because, since or although). Skip 'In this essay' and 'Throughout history'. No project yet? Use 'Our college should fund bus passes instead of building parking.' Invented numbers are for practice only.",
          starter: 'In this essay I will argue about my topic.',
          tests: [
            { name: 'no announcing or filler: "In this essay", "Throughout history"', lacks: 'in this (essay|paper)|this (essay|paper) will|throughout history|I will (argue|discuss|explain)', flags: 'i' },
            { name: 'a thesis with a reason: because, since or although', uses: '\\b(because|since|although)\\b', flags: 'i' },
            { name: 'three to five sentences', sentences: [3, 5] },
            { name: 'the right size: 45 to 110 words', words: [45, 110] },
          ],
          hints: [
            "Open with a fact or scene: 'Last fall, I circled the parking lot for 25 minutes before my first exam.'",
            'Add one line of context: how many students, how few spaces.',
            "End with your thesis: 'The college should fund bus passes instead of building parking, because passes cost far less per student.'",
          ],
          solution: 'Last fall, I circled the parking lot for 25 minutes before my first exam and still arrived late. Our college has about 6,000 students and 1,900 spaces, and the plan on the table is a new garage. A garage would help a few hundred drivers at a high price. The college should fund bus passes instead of building parking, because passes cost far less per student and reach everyone.',
          review: 'A strong opening has a concrete way in, a line of context, and a clear thesis with its reason, in three to five sentences, with no announcing or filler. A draft is allowed to be rough.',
          after: 'There is your way in. You can rewrite it a dozen times later; for now it exists.',
        },
      },
      { say: 'Now a body paragraph from your plan: a point, evidence, explanation. Again: rough, fast, no stopping.' },
      {
        code: {
          kind: 'write',
          title: 'Draft One Body Paragraph',
          prompt: "Draft one body paragraph of three to six sentences, 50 to 120 words, about one point from your project (or: bus passes cost less per student than parking). Open with a claim, give evidence with a number (a real figure of yours, or an invented one marked [SOURCE?]), then explain it with 'This shows', 'This means' or 'That is'.",
          starter: 'Parking is a problem.',
          tests: [
            { name: 'opens with a claim, not just a number', lacks: '^\\s*\\d', flags: '' },
            { name: 'has evidence with a number', uses: '\\d' },
            { name: 'explains it: "This shows", "This means", "That is" or "In other words"', uses: "\\b(This|That)(\\s+(shows|means|is|suggests)\\b|['’]s\\b)|\\bIn other words\\b" },
            { name: 'three to six sentences', sentences: [3, 6] },
            { name: 'a full paragraph: 50 to 120 words', words: [50, 120] },
          ],
          hints: [
            "Claim: 'Bus passes would help far more students than a garage would.'",
            "Evidence: 'A garage costs about $20,000 a space; a yearly pass costs $300. [SOURCE?]'",
            "Explain: 'That is roughly the price of 65 passes for one parking space, which means the same money would reach many more students.'",
          ],
          solution: 'Bus passes would help far more students than a garage would. A new garage costs about $20,000 a space, while a yearly pass costs about $300 [SOURCE?]. That is roughly the price of 65 passes for a single space. This means the same money could reach many more students, including those who do not drive at all, and it would ease the crowding on the roads around campus.',
          review: 'A strong draft paragraph opens with a clear claim, gives evidence with a number (marked [SOURCE?] if it needs a source), and explains what the evidence means, in three to six sentences. It may be rough.',
          after: 'Point, evidence, explanation. Do that for each point in your plan and you have a draft.',
        },
      },
      {
        say: 'When you finish a draft, stop. Save it and close it. Let it rest a day if you can; a day of distance shows you what you could not see yesterday.',
        board: {
          title: 'When the draft is done',
          lines: [
            'Save it as essay_v1; never overwrite it',
            'Check the word count against the limit',
            'Let it rest, a day if you can',
            'Next: revise, with fresh eyes',
          ],
        },
      },
      {
        note: {
          prompt: 'In your own words: why do you keep drafting and editing separate, and what is your plan for your next sitting?',
          example: 'Editing while I draft kills my momentum. Next sitting I will write the two body paragraphs from my plan in 25 minutes and leave [SOURCE?] marks.',
        },
      },
      { say: 'Good. Next time: revising your draft big to small, and testing it on a reader.' },
    ],
    recap: [
      'Draft and edit are separate jobs; write rough and fast first.',
      'Work from the plan: each topic sentence comes from one point, then evidence, then explanation.',
      'Keep a source list as you go, and mark gaps with [SOURCE?].',
      'Stop, save and rest; fresh eyes find what tired ones miss.',
    ],
    words: [
      { term: 'first draft', means: 'A rough version written quickly to get ideas down; expected to be revised.' },
      { term: 'momentum', means: 'The sense of keeping going; stopping to fix every sentence kills it.' },
      { term: 'placeholder', means: 'A mark such as [SOURCE?] that holds a place for something to be filled in later.' },
      { term: 'source list', means: 'A running list of the authors, titles and pages or links of everything you use.' },
    ],
    homework: {
      deed: 'Write the full first draft of my essay in two sittings',
      how: [
        '1. Open your plan. Set a timer for 25 minutes.',
        '2. Write the body paragraphs first, one per point: claim, evidence, explanation. Do not edit.',
        '3. Mark any missing source with [SOURCE?] and keep going.',
        '4. Take a break, then write the opening and the ending in a second sitting.',
        '5. Add each source to a list at the bottom as you use it.',
        '6. Check the word count against the venue\'s limit. Save the draft as essay_v1 and leave it alone until the next lesson.',
      ].join('\n'),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'eng102-16',
    title: 'Your Project: Revise and Test It on a Reader',
    minutes: 13,
    goals: [
      'Revise your draft from big problems to small ones',
      'Cut a draft to the length your venue allows',
      'Test the essay on a real reader and use what they say',
    ],
    steps: [
      {
        say: 'You have a draft. Good. That is the hardest step. Now you make it better, with a plan and with a reader.',
        board: {
          title: 'Lesson 16: Revise and Test',
          lines: [
            'Big to small: argument, paragraphs, sentences',
            'Cut to the length the venue allows',
            'Give one reader three specific questions',
            'Keep a change log',
          ],
        },
      },
      { say: "You know the order from Lesson five: revise, edit, proofread. Today you do it to your own essay, with a reverse outline as your map." },
      {
        say: 'Start by checking the whole.',
        board: {
          title: 'The big-picture pass',
          lines: [
            'Does the thesis say what the essay really argues?',
            'Reverse outline: one point per paragraph?',
            'Is the best objection answered?',
            'Does the ending say why it matters?',
          ],
        },
      },
      {
        say: 'Print it or change the font, so it looks new. Read it from the top and mark where you got bored or lost. Those are the places to fix first.',
        board: {
          title: 'Read it like a stranger',
          lines: [
            'Print it, or change the font and size',
            'Mark every place you got bored or lost',
            'Mark every claim with no proof beside it',
            'Fix those marks first',
          ],
        },
      },
      {
        check: {
          ask: 'You find two paragraphs that make the same point. What do you do?',
          replies: [
            'Leave both; repetition shows confidence',
            'Combine them into one stronger paragraph, or cut the weaker',
            'Change a few words in one',
            'Move both to the end',
          ],
          right: 1,
          why: 'Repeating a point wastes the reader\'s time and word count. Keep the stronger version, with its best evidence.',
        },
      },
      { say: 'Next, the length. Most venues have a limit, and a limit is a gift. Cutting forces you to keep only what works.' },
      { say: 'Say your draft runs long. How much do you have to cut, and what share is that?' },
      {
        solve: {
          title: 'Cutting to length',
          prompt: 'Your draft is 1,040 words. The venue accepts up to 800. What percent of the draft must you cut, rounded to the nearest whole percent?',
          answer: 23,
          tolerance: 0.5,
          unit: 'percent',
          hints: [
            'Words to cut = 1,040 − 800.',
            'Divide that by 1,040 and multiply by 100.',
          ],
          solution: '1,040 − 800 = 240 words to cut. 240 ÷ 1,040 = 0.2308, so about 23 percent.',
          after: 'Nearly a quarter. Tough, but nearly every draft has that much it does not need.',
        },
      },
      {
        say: 'Where do the cuts come from?',
        board: {
          title: 'Where to cut',
          lines: [
            'Whole points that do not prove the thesis',
            'Throat-clearing openings and "in conclusion" endings',
            'Clutter: very, really, in order to, due to the fact',
            'Evidence that repeats what you already showed',
          ],
        },
      },
      { say: "Then the reader test. Choose one person who will tell you the truth, and ask three specific questions. 'Is it good?' tells you nothing." },
      {
        check: {
          ask: 'Which request will give you the most useful feedback?',
          replies: [
            'Tell me if it is good.',
            'What is my main point, and where did you stop believing me?',
            'Can you fix the commas?',
            'Do you like my topic?',
          ],
          right: 1,
          why: 'It tests whether the thesis came through, and shows where the argument weakens. Vague requests give vague answers.',
        },
      },
      { pause: PAUSE },
      { say: 'Write your three questions for your reader now. Make them about the argument, not the commas.' },
      {
        code: {
          kind: 'write',
          title: 'Three Questions for a Reader',
          prompt: "Write three numbered questions (1 to 3) for a reader of your essay. Each must end with a question mark. One should ask for the main point in the reader's own words, one where they stopped believing you or got bored, and one about the strongest objection. 30 to 90 words.",
          starter: '1. \n2. \n3. ',
          tests: [
            { name: 'three numbered questions: 1, 2, 3', count: '^\\s*[1-3][.)]', min: 3, max: 3, flags: 'm' },
            { name: 'each is a question: three question marks', count: '\\?', min: 3 },
            { name: 'one asks for the main point', uses: '\\b(main point|main idea|argument|thesis|claim)\\b', flags: 'i' },
            { name: 'one asks where they lost interest or belief', uses: '\\b(bored|lost|stopped|doubt|confus|skim|believ)', flags: 'i' },
            { name: 'one asks about the objection', uses: '\\b(objection|disagree|other side|counter|opposing)\\b', flags: 'i' },
            { name: 'a short list: 30 to 90 words', words: [30, 90] },
          ],
          hints: [
            "1. 'In one sentence, what do you think my main point is?'",
            "2. 'Where did you get bored, lost or stop believing me?'",
            "3. 'What is the strongest objection, and did I answer it?'",
          ],
          solution: '1. In your own words, what is my main point?\n2. Where did you get bored, lost or stop believing me?\n3. What is the strongest objection someone could raise, and did I answer it well enough?',
          review: 'A strong set of reader questions tests whether the main point came through, where attention or belief dropped, and whether the best objection was answered. Each is specific, and none asks only "is it good?".',
          after: 'Those three questions will tell you more than ten compliments.',
        },
      },
      { say: 'When the reader answers, listen. Do not defend. If they misread your point, the fault is in the page, not in them.' },
      { say: "Finally, keep a short change log: what you changed and why. It will help you remember, and it makes a good story in an interview." },
      {
        code: {
          kind: 'write',
          title: 'The Change Log',
          prompt: "Write a change log with three numbered lines (1 to 3). Each line says what you changed and why, with 'I changed', 'I cut', 'I moved' or 'I added' and the word 'because'. 40 to 110 words.",
          starter: '1. \n2. \n3. ',
          tests: [
            { name: 'three numbered lines: 1, 2, 3', count: '^\\s*[1-3][.)]', min: 3, max: 3, flags: 'm' },
            { name: 'each says what changed: I changed, cut, moved or added', count: '\\bI (changed|cut|moved|added|rewrote|shortened|fixed)\\b', min: 3, flags: 'i' },
            { name: 'each gives a reason: because', count: '\\bbecause\\b', min: 3, flags: 'i' },
            { name: 'a short log: 40 to 110 words', words: [40, 110] },
          ],
          hints: [
            "Line 1 could be big: 'I moved my thesis to the first paragraph because a reader could not find it.'",
            "Line 2 could be a cut: 'I cut the history paragraph because it did not prove my point.'",
            "Line 3 could be a fix from your reader: 'I added a source for the cost figure because my reader asked where it came from.'",
          ],
          solution: '1. I moved my thesis to the first paragraph because my reader could not tell what I was arguing until page two.\n2. I cut the history paragraph and about 150 words of clutter because they did not prove my point and put me over the limit.\n3. I added a source for the cost figure because my reader asked where it came from.',
          review: 'A strong change log gives three specific changes, one at the argument level, one cut, one from reader feedback, each with a clear because.',
          after: 'A log like that proves you revise on purpose, not at random.',
        },
      },
      {
        explain: {
          ask: 'Explain how you decided what to change in your draft, and what your reader told you.',
          look: ['big', 'reader', 'cut', 'thesis', 'because'],
          model: 'I checked the big things first, like the thesis and the order of my paragraphs, then cut to the length limit and cleaned the sentences. My reader showed me where my point was unclear, and I fixed those parts first.',
        },
      },
      { say: 'Good. Next and last: finish the essay, send it out, and say what you did on a résumé and in an interview.' },
    ],
    recap: [
      'Revise big to small: thesis and structure, then paragraphs, then sentences.',
      'Cut to the venue\'s limit; cutting forces you to keep what works.',
      'Give a reader specific questions, listen without defending, and use what they say.',
      'Keep a change log of what you changed and why.',
    ],
    words: [
      { term: 'reverse outline', means: 'An outline made from a finished draft, one line per paragraph, to check focus and order.' },
      { term: 'clutter', means: 'Words that add nothing, such as very, really and in order to.' },
      { term: 'change log', means: 'A short list of what you changed in a draft and why.' },
      { term: 'peer reader', means: 'A person who reads your draft and tells you how it came across.' },
    ],
    homework: {
      deed: 'Revise my essay, cut it to length, and test it on one reader',
      how: [
        '1. Print your draft or change the font. Read it and mark where you got bored or lost.',
        '2. Make a reverse outline. Fix the thesis, the order and any repeated point first.',
        '3. Count the words and cut to the venue\'s limit: cut points, clutter and repeated evidence.',
        '4. Give your draft to one reader with three specific questions. Do not defend; write down what they say.',
        '5. Revise using their answers. Save the result as essay_v2.',
        '6. Write a three-line change log: what changed and why.',
      ].join('\n'),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 17
  {
    id: 'eng102-17',
    title: 'Your Project: Finish, Send and Show It',
    minutes: 13,
    goals: [
      'Proofread, format and send the essay the way the venue asks',
      'Write a cover note an editor will read',
      'Name the project honestly on a résumé and in an interview',
    ],
    steps: [
      {
        say: 'Last lesson of The Essay. You have a revised draft. Today you finish it, send it, and learn to talk about it so it works for you later.',
        board: {
          title: 'Lesson 17: Finish, Send and Show',
          lines: [
            'Proofread last: names, numbers, quotes, citations',
            'Follow the submission page exactly',
            'Send with a short cover note',
            'Then: résumé line, portfolio, interview story',
          ],
        },
      },
      { say: 'Proofreading comes last, as always. Fix nothing big now; just catch the small errors that make an editor stop trusting you.' },
      {
        say: 'Use a checklist.',
        board: {
          title: 'The final proofread',
          lines: [
            'Every name, number and date: check against your source',
            'Every quote: exact, in quotation marks, cited',
            'Their / there, its / it\'s, affect / effect',
            'Read it backward, sentence by sentence, or aloud',
          ],
        },
      },
      { say: 'Then format it as the venue asks: a title, your name, the right file type. If they want the text pasted in the email, paste it.' },
      {
        check: {
          ask: 'The submission page says "paste your essay into the email body, no attachments". What do you do?',
          replies: [
            'Attach a Word file; it looks more professional',
            'Paste the essay into the email body, as instructed',
            'Send both, to be safe',
            'Send a link to your blog instead',
          ],
          right: 1,
          why: 'Following the instructions exactly shows you can be edited. Editors reject submissions they cannot open or process easily.',
        },
      },
      { say: 'Then the cover note: a few lines. Say what you are sending, who you are in one sentence, and that it is offered to them to publish.' },
      {
        say: 'A cover note, in four short parts.',
        board: {
          title: 'The cover note',
          lines: [
            'Subject: Op-ed submission: your title',
            'One line: what it argues and why it matters now',
            'One line: who you are (a student, a resident)',
            'Your name and how to reach you; thank them',
          ],
        },
      },
      { say: 'Many outlets ask that you send to only one place at a time. Check the page. Then wait; replies can take days or never come.' },
      {
        code: {
          kind: 'write',
          title: 'The Cover Note',
          prompt: "Write the cover note for your essay. Begin with a 'Subject:' line. Say what the essay argues and why it matters now, say who you are in one sentence, and thank the editor. End with your name. 45 to 120 words.",
          starter: 'Hi, here is my essay.',
          tests: [
            { name: 'starts with a Subject: line', uses: '^\\s*Subject:[ \\t]*\\S', flags: 'i' },
            { name: 'says what is sent: essay, op-ed, column or letter', uses: '\\b(essay|op-ed|column|letter|piece)\\b', flags: 'i' },
            { name: 'says who the writer is: "I am", "I\'m" or "I live"', uses: "\\bI(\\s+am|['’]m|\\s+live|\\s+study|\\s+work)\\b", flags: 'i' },
            { name: 'says thank you', uses: '\\bthank', flags: 'i' },
            { name: 'a short note: 45 to 120 words', words: [45, 120] },
          ],
          hints: [
            "Subject: 'Subject: Op-ed submission: Fund Bus Passes, Not Parking'.",
            "Say what it argues: 'The attached essay argues that our college should fund bus passes instead of a garage.'",
            "Say who you are: 'I am a second-year student who commutes 40 minutes each way.' Thank the editor and sign.",
          ],
          solution: "Subject: Op-ed submission: Fund Bus Passes, Not Parking\n\nDear Editor,\n\nI am a second-year student who commutes forty minutes each way. The essay below, about 750 words, argues that our college should fund bus passes instead of building a new garage, because passes reach more students for far less money. The board votes on the plan next month, so the timing matters. Thank you for considering it.\n\nSincerely,\nJordan Lee",
          review: 'A strong cover note has a clear subject line, says in a sentence or two what the essay argues and why it matters now, says briefly who the writer is, thanks the editor and signs, in a short message.',
          after: 'Short, clear and easy to say yes to. That is what busy editors reward.',
        },
      },
      { say: 'Now make it work for you later. Three places: your résumé, a portfolio, and an interview. First, the résumé line.' },
      {
        say: 'Résumé lines start with a verb and carry a fact.',
        board: {
          title: 'A résumé line for this project',
          lines: [
            'Start with a verb: Wrote, Researched, Revised, Submitted',
            'Add a number: words, sources, readers, drafts',
            'Say the result only if it is true',
            'Never claim "published" unless it was',
          ],
        },
      },
      {
        check: {
          ask: 'Your essay was submitted but not yet published. Which résumé line is honest?',
          replies: [
            'Published an op-ed in the campus newspaper',
            'Wrote and submitted an 800-word op-ed on campus transit to the campus newspaper',
            'Award-winning columnist',
            'Responsible for writing',
          ],
          right: 1,
          why: 'It says exactly what you did. Claiming "published" before it happens is a lie that can cost you a job. "Responsible for" says nothing concrete.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          kind: 'write',
          title: 'The Résumé Line',
          prompt: "Write one résumé line about your essay project: one sentence, 12 to 35 words, starting with a verb like Wrote, Researched, Revised or Submitted, and including at least one number. Do not use 'responsible for' or 'duties'. Say only what is true.",
          starter: 'Responsible for writing an essay.',
          tests: [
            { name: 'one line: one sentence', sentences: [1, 1] },
            { name: 'starts with an action verb: Wrote, Researched, Revised, Drafted or Submitted', uses: '^\\s*[-•*]?\\s*(Wrote|Researched|Revised|Drafted|Submitted|Planned|Edited|Authored|Developed)\\b' },
            { name: 'includes a number', uses: '\\d' },
            { name: 'no "responsible for" or "duties"', lacks: 'responsible for|duties', flags: 'i' },
            { name: 'a tight line: 12 to 35 words', words: [12, 35] },
          ],
          hints: [
            "Start with a verb: 'Wrote and revised...'",
            "Add numbers: 'an 800-word op-ed', 'three drafts', 'five sources'.",
            "Try: 'Wrote and submitted an 800-word op-ed on campus transit, using five sources and reader feedback from three drafts.'",
          ],
          solution: 'Wrote and submitted an 800-word op-ed on campus transit to the student newspaper, using five sources and revising through three drafts with reader feedback.',
          review: 'A strong résumé line is one sentence beginning with a verb, carries concrete numbers, says only what is true (submitted, not published, unless it was), and avoids "responsible for".',
          after: 'Concrete, short and true. Hiring managers read hundreds of these in a day; this one stands out.',
        },
      },
      { say: 'For a portfolio, save the essay as a PDF with a line on who it was for. Keep your plan and change log too; they show your process.' },
      { say: "In an interview, tell it as a story: the problem, what you did, what happened, what you learned." },
      {
        explain: {
          ask: 'Say how you would describe this project in an interview, in three or four sentences.',
          look: ['problem', 'plan', 'draft', 'feedback', 'learned'],
          model: 'I wanted to argue for a better campus transit plan, so I planned an essay for the student paper, drafted it, took feedback from a reader, and cut it by a quarter to fit. I learned that revising with a reader makes the argument clearer.',
        },
      },
      { say: "That's ENG 102. You can argue a claim, build it, prove it, polish it and send it out. Keep every essay you write; they are your portfolio." },
      { say: 'What next? ENG 201, Research and Argument, goes deeper on sources. ENG 202, Writing for Work, covers the documents of a job. Go write.' },
    ],
    recap: [
      'Proofread last: names, numbers, quotes, citations, and the words spell-check misses.',
      'Follow the submission page exactly, and send a short cover note.',
      'On a résumé: a verb, a number, and only what is true; never claim "published" early.',
      'Keep the plan, the drafts and the change log; they show your process in a portfolio or interview.',
    ],
    words: [
      { term: 'cover note', means: 'A short message that goes with a submission, saying what it is and who sent it.' },
      { term: 'portfolio', means: 'A collection of your finished work that you can show to teachers or employers.' },
      { term: 'résumé line', means: 'A one-sentence bullet that begins with a verb and states what you did, with a number.' },
      { term: 'submission', means: 'Writing you send to a publication or program for them to consider.' },
      { term: 'proofread', means: 'To check a finished text for small surface errors before it goes out.' },
    ],
    homework: {
      deed: 'Proofread, send my essay, and write my résumé line',
      how: [
        '1. Proofread your essay slowly: check every name, number, quote and citation against your sources. Read it backward, then aloud.',
        '2. Follow the venue\'s submission page exactly: title, format, file type, how to send.',
        '3. Write a short cover note with a subject line, what it argues, who you are and a thank you.',
        '4. Send it, or post it on your own blog or hand it to a teacher. Note the date.',
        '5. Write one honest résumé line about the project with a verb and a number.',
        '6. Save the final essay as a PDF, with your plan, drafts and change log, as your portfolio piece.',
      ].join('\n'),
    },
  },
];

// The final test: twenty questions of its own, never asked by a lesson's check (the first ten on unit 1, the rest on units 2–4).
export const EXAM = [
  {
    "ask": "Which of these is a topic, not a thesis?",
    "replies": [
      "Cities should close downtown streets to cars on weekends.",
      "Social media and teenage sleep",
      "Schools should start an hour later to protect sleep.",
      "Free bus fares would cut downtown traffic."
    ],
    "right": 1,
    "why": "A topic is only what you write about. Each of the others takes a position someone could argue against."
  },
  {
    "ask": "Which thesis announces instead of arguing?",
    "replies": [
      "Uniforms should be optional because they cost families money.",
      "Our town needs a second library branch on the east side.",
      "Public pools should stay open until nine in summer.",
      "This essay will discuss the topic of school uniforms."
    ],
    "right": 3,
    "why": "'This essay will discuss' tells the reader what you plan to do but takes no side. A thesis makes the claim itself."
  },
  {
    "ask": "A thesis passes the 'How do you know?' test when it…",
    "replies": [
      "can be supported with evidence",
      "is phrased as a question",
      "names only the essay's topic",
      "states a fact that nobody disputes"
    ],
    "right": 0,
    "why": "'How do you know?' asks for support. A thesis you can back with reasons and evidence passes it."
  },
  {
    "ask": "A draft gives one paragraph to each article the writer read. What does the lesson suggest instead?",
    "replies": [
      "One quote in each paragraph",
      "All the sources in the introduction",
      "One reason in each paragraph, with sources mixed in",
      "Paragraphs ordered by each source's date"
    ],
    "right": 2,
    "why": "Organize by reason, not by source. Each body paragraph makes one point and uses whatever sources support it."
  },
  {
    "ask": "In an essay (not a memo), where does the lesson suggest putting your strongest reason?",
    "replies": [
      "First, to win the reader early",
      "In the introduction only",
      "Last, so the argument builds",
      "In the conclusion, as new evidence"
    ],
    "right": 2,
    "why": "In an essay the strongest reason goes last so the argument builds. A memo is the other way round: the most important point first."
  },
  {
    "ask": "In a PIE paragraph, what is the E, and what does it do?",
    "replies": [
      "Explanation: it says what the evidence shows",
      "Evidence: it gives the quote or number",
      "Example: it adds a second story",
      "Ending: it restates the thesis"
    ],
    "right": 0,
    "why": "PIE is point, illustration, explanation. The explanation tells the reader how the evidence proves the point, since evidence never speaks for itself."
  },
  {
    "ask": "A paragraph claims a new bike lane made a street safer. Which evidence supports that point best?",
    "replies": [
      "A rider says the lane looks nice in photos",
      "The lane cost the city $200,000 to build",
      "A blog says bike lanes are popular everywhere",
      "City data shows crashes there fell from 14 to 6 in a year"
    ],
    "right": 3,
    "why": "Good evidence is relevant, reliable and specific. The crash numbers speak to safety; the others do not."
  },
  {
    "ask": "Which opening is a cliché the lesson tells you to retire?",
    "replies": [
      "Last spring, 40 students missed the only bus home.",
      "Since the dawn of time, people have argued about money.",
      "Our cafeteria throws away 90 pounds of food a day.",
      "At 7:10 a.m., the line at the gate is already long."
    ],
    "right": 1,
    "why": "'Since the dawn of time' is vague and overused. The other openings hook with a specific fact or scene."
  },
  {
    "ask": "What should a conclusion avoid?",
    "replies": [
      "Bringing in new evidence for the first time",
      "Restating the thesis in fresh words",
      "Saying why the argument matters",
      "Ending on a clear final sentence"
    ],
    "right": 0,
    "why": "A conclusion restates in fresh words and answers 'So what?' New evidence belongs in the body, where it can be explained."
  },
  {
    "ask": "What does a reverse outline help you find?",
    "replies": [
      "Spelling mistakes in each paragraph",
      "The best sources to add",
      "Paragraphs that repeat or wander from the thesis",
      "The right citation style for the class"
    ],
    "right": 2,
    "why": "A reverse outline lists what each paragraph actually says, so repeats, gaps and drift from the thesis show up at a glance."
  },
  {
    "ask": "A prompt asks you to 'compare' two plans. What must the essay do?",
    "replies": [
      "Retell each plan in order",
      "Choose one plan and ignore the other",
      "List facts about the first plan only",
      "Show how the plans are alike and different, and why it matters"
    ],
    "right": 3,
    "why": "The prompt's verb sets the job. 'Compare' means setting the two side by side and saying what the likenesses and differences show."
  },
  {
    "ask": "Which thesis falls into the hedge trap?",
    "replies": [
      "Our school should replace paper textbooks with tablets.",
      "Some people like homework, and some people do not.",
      "Homework should be capped at one hour a night for ninth graders.",
      "The town should add lights along the park's running path."
    ],
    "right": 1,
    "why": "It reports both views but takes no side. A thesis has to choose one and give a reason."
  },
  {
    "ask": "A paragraph gives the figure '$3,600' but never says what it means for the claim. What is the fault?",
    "replies": [
      "No point",
      "Two points in one paragraph",
      "No explanation of the evidence",
      "Too many transitions"
    ],
    "right": 2,
    "why": "The evidence is there, but the writer has not done the arithmetic or said what the number shows. Add the explanation."
  },
  {
    "ask": "What makes a paraphrase different from patchwriting?",
    "replies": [
      "New words and a new sentence shape",
      "Swapping a few words for synonyms",
      "Keeping the source's sentence order",
      "Leaving out the citation"
    ],
    "right": 0,
    "why": "Patchwriting keeps the source's sentence and swaps words. A paraphrase restates the idea in your own words and your own structure, and is still cited."
  },
  {
    "ask": "In MLA, how do you cite page 22 of a book by Dana Lee when you have not named her in your sentence?",
    "replies": [
      "(Lee, 2020, p. 22)",
      "(Lee 22)",
      "(Dana Lee, page 22)",
      "(22, Lee)"
    ],
    "right": 1,
    "why": "MLA puts the author's last name and the page, with no comma: (Lee 22). The year and 'p.' belong to APA."
  },
  {
    "ask": "Which order works for a paragraph that answers an objection?",
    "replies": [
      "Answer it, then state it, then drop it",
      "Concede everything, then change your thesis",
      "Mention it only briefly in the conclusion",
      "State the objection, concede what is true, then answer"
    ],
    "right": 3,
    "why": "A fair objection paragraph states the other side, admits what is right in it, then answers. Conceding builds trust."
  },
  {
    "ask": "A scholarship essay lists every club and award. What does the lesson suggest instead?",
    "replies": [
      "One specific story that answers the prompt",
      "More awards, each with its date",
      "The same list turned into a table",
      "Going over the word limit to fit everything"
    ],
    "right": 0,
    "why": "Reviewers remember one concrete story. A list of achievements reads like a résumé in paragraphs."
  },
  {
    "ask": "What should end a one-page decision memo?",
    "replies": [
      "A summary of every source used",
      "A thank-you to the reader",
      "The decision you need and the date you need it",
      "A new reason not mentioned before"
    ],
    "right": 2,
    "why": "A memo ends with the ask: the specific decision and the day you need it, so the reader knows what to do."
  },
  {
    "ask": "You have three minutes left in a timed essay and no conclusion yet. What should you do?",
    "replies": [
      "Stop; the body speaks for itself",
      "Add one more piece of evidence instead",
      "Go back and fix commas in the first paragraph",
      "Write a short conclusion of two or three sentences"
    ],
    "right": 3,
    "why": "If time runs short, a brief conclusion is better than none. It shows the argument is finished."
  },
  {
    "ask": "A reader suggests a change you have a clear reason to turn down. Which pile does the comment go in?",
    "replies": [
      "Fix",
      "Keep, with a reason you could say aloud",
      "Ask",
      "Delete it without reading again"
    ],
    "right": 1,
    "why": "You may keep your version, but only with a reason you could explain. If you are unsure what the comment means, it goes in 'ask.'"
  }
];
