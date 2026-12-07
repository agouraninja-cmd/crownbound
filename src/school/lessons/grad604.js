// GRAD 604 — The Dissertation. Professor Margit Eszterhazy, the Round Room in
// the Graduate College (stations: the demonstration table, the round table, the
// dissertation shelves; Nasser the doctoral candidate). The long project taken
// in milestones: the question and the proposal, the literature review and the
// method, drafting a chapter and revising it, the abstract and the defense.
// Every study in the exercises is imagined. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'grad604-1',
    title: 'The question and the proposal',
    minutes: 13,
    goals: [
      'Test a dissertation question for size, originality and answerability',
      'Write a gap statement that says what is known and what is not',
      'Plan a proposal and a timeline that fit the years you have',
    ],
    steps: [
      {
        say: 'Welcome back. In this class each lesson ends with a real piece of your dissertation. Today’s piece: the question, and the proposal built on it.',
        board: {
          title: 'GRAD 604 · Lesson 1: Question and Proposal',
          lines: [
            'A dissertation answers one question no one has answered',
            'The gap statement: known, unknown, why it matters',
            'A proposal is a plan the committee agrees to',
          ],
        },
      },
      { say: 'Look at the shelves behind me. Every one of those volumes began as a single question. Not a topic. A question.' },
      { say: 'A topic is “social media and teenagers.” You could read about it for a lifetime. A question can be answered in a few years. That’s the difference.' },
      {
        say: 'In Research Methods you tested questions four ways. A dissertation keeps all four and adds a hard fifth: the answer must be new.',
        board: {
          title: 'Tests for a dissertation question',
          lines: [
            'Answerable: evidence could settle it, not just opinion',
            'Specific: who, what, where and when are named',
            'Doable: finished in the years and money you have',
            'Worth it: someone would care about the answer',
            'New: no one has answered it yet',
          ],
        },
      },
      { say: 'The test most students fail is “doable.” “Why do people become radicalized?” is important, but nobody can finish it. Shrink it until it fits.' },
      {
        check: {
          ask: 'Which question is the best size for a dissertation?',
          replies: [
            'What causes inequality?',
            'Why do people vote the way they do?',
            'Does a four-week reading program raise third graders’ scores in one district?',
            'How can education be improved?',
          ],
          right: 2,
          why: 'It names a program, a group, a place and an outcome you can measure. The others are huge topics in the form of questions; no one could answer them with one study.',
        },
      },
      { say: 'Now originality. You show it by naming the gap: what is known, what is not, and why that matters. It fits in three sentences.' },
      {
        say: 'This is the pattern. Learn it and you can use it for the rest of your career.',
        board: {
          title: 'The gap statement',
          lines: [
            'We know ___. (what earlier work found)',
            'But we do not know ___. (the gap)',
            'This matters because ___. (who is helped)',
            'My question: ___?',
          ],
        },
      },
      {
        check: {
          ask: 'A student says: “Nobody has studied my topic.” Why is that usually a weak gap statement?',
          replies: [
            'Because a dissertation should never be about something new',
            'Because it never says what is known or why the answer would matter',
            'Because committees dislike confidence',
            'Because gaps must be about methods',
          ],
          right: 1,
          why: 'A gap is a specific hole next to what is known, with a reason to fill it. “Nobody has studied it” is also rarely true. Someone usually has, from another angle.',
        },
      },
      {
        lab: {
          title: 'Find the question in a bound dissertation',
          at: 2,
          intro: 'Come to the dissertation shelves. Take one volume down; this one is made up, but its shape is real. See how it introduces itself.',
          steps: [
            {
              do: 'Open to the table of contents',
              see: 'Five chapters: Introduction, Literature Review, Method, Results, Discussion. It is the usual spine, and the whole book follows one question.',
            },
            {
              do: 'Read page two of Chapter 1',
              ask: 'It says: “Many studies show that sleep helps memory in adults. Few have tested young children in an ordinary school day.” Which part is the gap?',
              replies: [
                'Many studies show that sleep helps memory in adults',
                'Few have tested young children in an ordinary school day',
                'The whole paragraph is background',
              ],
              right: 1,
              why: 'The first sentence is what we know. The second, what no one has tested, is the gap. The question will come directly out of it.',
            },
            {
              do: 'Find the research question',
              see: 'It is one sentence near the end of the chapter, set apart: “Does an afternoon nap improve what kindergartners remember from a morning lesson?” Everything else in the book answers it.',
            },
            {
              do: 'Find the contribution',
              see: 'Two pages later the author says what the answer would add: a basis for nap schedules in schools. The “so what” sits right beside the question.',
            },
          ],
          record: 'In your own words: how did the author get from a topic to a question?',
          after: 'Each of these books does the same thing. It names what is known, points at what isn’t, and asks one question about it.',
        },
      },
      { say: 'You wrote a one-page proposal in Research Methods. A dissertation’s is the long version, a prospectus. Your committee says yes or what to fix.' },
      {
        say: 'Proposals vary by field and school, but they share a skeleton.',
        board: {
          title: 'What a proposal holds',
          lines: [
            'The problem and the gap',
            'The question (and any sub-questions)',
            'A brief review of the literature',
            'The method: how you will answer it',
            'A timeline, and the work’s significance',
          ],
        },
      },
      { say: 'The committee is usually your advisor and a few other professors. Choose people who want the project to succeed, and ask them early.' },
      { say: 'The timeline is where good plans get honest. Count backward from the deadline and put in time for ethics approval, data and revision.' },
      {
        solve: {
          title: 'How long is left to write?',
          prompt: 'You have 24 months. Proposal and ethics approval take 4, data collection 6, literature work 3 and final revisions with the defense 3. How many months are left for analysis and drafting?',
          answer: 8,
          unit: 'months',
          hints: [
            'Add what is already spoken for: 4 + 6 + 3 + 3.',
            'That is 16 months. Subtract it from 24.',
          ],
          solution: '4 + 6 + 3 + 3 = 16 months planned. 24 − 16 = 8 months for analysis and drafting.',
          after: 'Eight months, if nothing goes wrong. That’s why people build slack in. Most plans run late; good ones have a spare month.',
        },
      },
      {
        code: {
          title: 'From topic to question and gap',
          kind: 'write',
          prompt: 'Turn the topic below into a research question that ends in a question mark, plus one gap sentence that says what is known and what is not. Two to three sentences in all.',
          starter: 'I want to study social media and teenagers.',
          tests: [
            { name: 'A question ending with a question mark', uses: '\\?' },
            { name: 'Names a gap with “but,” “yet” or “however”', uses: '\\b(but|yet|however)\\b', flags: 'i' },
            { name: 'Still about social media or teens', uses: 'social media|teen|adolescent|high school', flags: 'i' },
            { name: 'Not a topic wish: no “I want to”', lacks: '\\bi want to\\b', flags: 'i' },
            { name: 'Two or three sentences', sentences: [2, 3] },
            { name: 'Between 25 and 70 words', words: [25, 70] },
          ],
          hints: [
            'Shrink it: pick one group, one thing you can measure and one change.',
            'Write what is known first (“Researchers have shown…”), then “but” and what no one has tested.',
          ],
          solution: 'Does limiting social media to one hour a day improve the sleep of high school students over a semester? Researchers have shown that heavy use goes along with poor sleep, but few studies have tested whether cutting back changes it.',
          review: 'Is the question small enough for one project? Does the gap sentence say something specific that is known, and something specific that is not?',
          after: 'That is a question a committee can say yes to. Notice you can picture the study just from reading it.',
        },
      },
      {
        explain: {
          ask: 'Explain the difference between a topic and a dissertation question, and why the gap statement matters.',
          look: ['topic', 'question', 'gap', 'known', 'answer'],
          model: 'A topic is an area to read about; a question is something one study can answer. The gap statement shows the question is original by saying what is known, what is not, and why it matters.',
        },
      },
      { pause: PAUSE },
      { say: 'Next: the two chapters that carry the proposal into the dissertation, the literature review and the method.' },
    ],
    recap: [
      'A good question is answerable, specific, doable and worth it, and a dissertation’s must also be new. A topic is not a question.',
      'A gap statement says what we know, what we do not, and why it matters. Your question comes straight out of it.',
      'A proposal holds the problem, the question, a short review, the method and a timeline, and your committee agrees to it.',
    ],
    words: [
      { term: 'dissertation', means: 'the long original research report a doctoral student writes and defends' },
      { term: 'research question', means: 'the one sentence your whole project sets out to answer' },
      { term: 'gap statement', means: 'a few sentences saying what is known, what is not, and why that matters' },
      { term: 'proposal', means: 'the plan for your dissertation that your committee reads and approves; also called a prospectus' },
      { term: 'committee', means: 'the professors, led by your advisor, who guide and judge your dissertation' },
    ],
    homework: {
      deed: 'Write your gap statement and one-sentence question, and send it to someone',
      how: 'Use the pattern from the board: We know … but we do not know … This matters because … then your question. Keep it under 120 words. Send it to a classmate, friend or advisor and ask them to say back what the question is. If they can’t, shrink it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'grad604-2',
    title: 'The literature review and the method',
    minutes: 13,
    goals: [
      'Shape a literature review as a funnel that ends at your question',
      'Write a method section another researcher could repeat',
      'Plan how many people to ask so you end up with enough',
    ],
    steps: [
      {
        say: 'You have a question. Now two chapters decide whether it holds up: what others have found, and how you’ll find out more.',
        board: {
          title: 'Lesson 2: Review and Method',
          lines: [
            'The review is an argument, not a book report',
            'The method must be repeatable',
            'Plan for people who drop out',
          ],
        },
      },
      { say: 'You wrote a literature review in an earlier class. A dissertation review is longer, with a new job: leading the reader to your gap and question.' },
      { say: 'Think of the review as a funnel. It starts wide, with the broad area, and narrows section by section until the reader is standing at your gap.' },
      { say: 'Its shape matters. Many students write “Smith found this. Jones found that.” That’s a list. A reader can’t tell what any of it adds up to.' },
      {
        say: 'Organize by idea, not by author.',
        board: {
          title: 'A review that argues',
          lines: [
            'Group sources by theme or question, not one per paragraph',
            'Each paragraph makes a claim and cites several studies',
            'Compare: where do they agree, disagree, differ in method?',
            'End by showing what is missing: your gap',
          ],
        },
      },
      {
        check: {
          ask: 'In a review of imagined sleep studies, which is the best sentence?',
          replies: [
            'Alvarez studied 40 students. Brandt studied 900 high schoolers.',
            'Alvarez and Brandt both link sleep to better memory, though neither tested children.',
            'There is a lot of research on sleep.',
            'Sleep is important to everyone.',
          ],
          right: 1,
          why: 'It cites two sources in service of one claim, compares them, and hints at the gap. The first is a list, the others say nothing a reader can use.',
        },
      },
      { say: 'You practiced synthesis in Scholarly Reading & Writing. A dissertation review adds one job: its last paragraph hands the reader over to your question.' },
      {
        say: 'That closing paragraph sums up, names the gap, and asks the question. After it, the reader is ready for your method.',
        board: {
          title: 'The closing paragraph of a review',
          lines: [
            'What the sections showed, in a sentence or two',
            'What none of them did: the gap, and why it matters',
            'Your question, written as a question',
            'A pointer to the method chapter that follows',
          ],
        },
      },
      {
        code: {
          title: 'Close the review',
          kind: 'write',
          prompt: 'Imagine a review chapter with three sections. Adults: strong evidence that sleep helps memory. Teenagers: a survey linking sleep to grades. Young children: a few small studies, none in a school day. Write its closing paragraph: sum up, name the gap, state the question.',
          starter: 'This chapter reviewed research on sleep and memory in adults, teenagers and children.',
          tests: [
            { name: 'Sums up the adult research', uses: 'adult', flags: 'i' },
            { name: 'Sums up the teenage research', uses: 'teen|adolescent|high school', flags: 'i' },
            { name: 'Names the gap: young children', uses: 'child|younger|under 12|young', flags: 'i' },
            { name: 'Marks what is missing (but, yet, however, few, none…)', uses: '\\b(but|yet|however|few|little|none|unknown|remains|missing|unanswered)\\b', flags: 'i' },
            { name: 'States the research question, ending in a question mark', uses: '\\?' },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Between 50 and 130 words', words: [50, 130] },
          ],
          hints: [
            'Sum up the first two sections in a sentence: strong for adults, a hint for teenagers.',
            'Then say what no one has tested and why it matters, and end on your question.',
          ],
          solution: 'Research on sleep and memory is strong for adults and suggestive for teenagers, where one survey links more sleep to higher grades. For young children, however, there are only a few small studies and none in an ordinary school day, so we do not know whether the pattern holds in a classroom. This gap matters because schools set nap and schedule rules for young children, and those rules deserve evidence. My question is therefore this: does an afternoon nap improve what kindergartners remember from a morning lesson? The method chapter describes how I will find out.',
          review: 'Does it sum up the sections, name a specific gap, and end with a question the method chapter could answer?',
          after: 'That paragraph is the narrow end of the funnel. Everything before it leads here, and the method chapter picks up where it stops.',
        },
      },
      { say: 'The method chapter has a different test: could a stranger, with your chapter in hand, repeat what you did? If not, something’s missing.' },
      {
        say: 'Here are the parts most methods contain. Fields differ in names and order, so follow your own field’s models.',
        board: {
          title: 'What a method says',
          lines: [
            'Design: what kind of study, and why this one',
            'Participants or sources: who, how many, how chosen',
            'Measures or materials: what you used, with details',
            'Procedure, then the plan for analysis',
            'Limits you know about',
          ],
        },
      },
      {
        lab: {
          title: 'Could a stranger repeat it?',
          at: 0,
          intro: 'Come to the demonstration table. I’ve set out a paragraph from a method section. Read it as a stranger who has to repeat the study.',
          steps: [
            {
              do: 'Read the paragraph',
              see: 'It says: “We surveyed some students about their sleep, and analyzed the results.” It is short and clear, and tells you almost nothing you could repeat.',
            },
            {
              do: 'List what a stranger would need',
              ask: 'Which missing detail matters most for repeating the survey?',
              replies: [
                'Who the students were, how many, and how they were chosen',
                'The color of the survey form',
                'The author’s opinion of sleep',
              ],
              right: 0,
              why: 'Who was asked, how many, and how they were picked decides what the answers mean. A stranger can’t repeat the study without it.',
            },
            {
              do: 'Add the next missing piece',
              see: 'You add the exact questions asked, the scale used, the dates, and how responses were scored. Now the paragraph takes half a page, and anyone could rerun it.',
            },
            {
              do: 'Add the reason for a choice',
              see: 'You write: “We used a survey instead of sleep trackers because trackers were too costly for 500 students.” A reason turns a choice into something the committee can judge.',
            },
          ],
          record: 'In your own words: what makes a method repeatable?',
          after: 'Detail and reasons. Say what you did, and why you did it that way instead of another.',
        },
      },
      { say: 'If your study involves people, there’s one more step. In the U.S., an Institutional Review Board (IRB) must approve it, or rule it exempt, first.' },
      {
        say: 'Build that wait into your timeline. It can take weeks, and you can’t start collecting until it comes through.',
        board: {
          title: 'People as participants',
          lines: [
            'In the U.S., the IRB must review it before data collection',
            'Participants are told what the study is and may leave',
            'Protect their privacy: store data safely',
            'Apply early; reviewers often ask for changes',
          ],
        },
      },
      { say: 'Even if your work uses no people, say how you’ll keep your records straight. A method includes how data is stored and kept honest.' },
      { say: 'Now a practical planning skill: asking enough people. Not everyone you invite will answer. Work backward from the number you need.' },
      {
        say: 'The rule of thumb is a single division. Write it on your card.',
        board: {
          title: 'Invitations needed',
          lines: [
            'Invited = completes needed ÷ response rate',
            'Example: 100 needed at 25% → 100 ÷ 0.25 = 400 invited',
            'Use a rate from similar studies, not a hope',
            'Plan for drop-outs in studies over time',
          ],
        },
      },
      {
        solve: {
          title: 'How many people to invite?',
          prompt: 'You need 150 completed surveys and expect only 30% of the people you invite to respond. How many people should you invite?',
          answer: 500,
          unit: 'people',
          hints: [
            'If 30% respond, then 0.30 times the number invited must equal 150.',
            'Divide 150 by 0.30.',
          ],
          solution: 'Let n be the number invited. 0.30 × n = 150, so n = 150 ÷ 0.30 = 500. Check: 30% of 500 is 150.',
          after: '500 invitations for 150 answers. Plan for the response you will really get, not the one you hope for.',
        },
      },
      {
        check: {
          ask: 'Your committee asks why you chose interviews rather than a survey. What do they most want to hear?',
          replies: [
            'It was easier',
            'Everyone in my field does interviews',
            'My question is how people make sense of an event; interviews let them say it',
            'I haven’t thought about it',
          ],
          right: 2,
          why: 'A good answer ties the method to the question. “Easier” and “everyone does” are about you, not the question.',
        },
      },
      {
        note: {
          prompt: 'In a few lines, describe how you will answer your research question: who, what you will measure or read, and why that way.',
          example: 'I will interview 15 new teachers twice, because I want their own account of what the first year was like.',
        },
      },
      { pause: PAUSE },
      { say: 'Next: writing a whole chapter, and making it better.' },
    ],
    recap: [
      'A dissertation review is a funnel: themes that argue, then a closing paragraph that names the gap and states your question.',
      'A method chapter must let a stranger repeat the study, with details and reasons for each choice.',
      'In the U.S., research with people needs IRB review first. Plan invitations by dividing the number you need by the response rate you expect.',
    ],
    words: [
      { term: 'synthesis', means: 'combining several sources into one claim, instead of summarizing each in turn' },
      { term: 'literature review', means: 'the chapter that shows what is known and leads the reader to the gap' },
      { term: 'method', means: 'the chapter that says how the study was done, in repeatable detail' },
      { term: 'IRB', means: 'Institutional Review Board, which in the U.S. reviews research with people before it starts and approves it or rules it exempt' },
      { term: 'response rate', means: 'the share of people invited who actually respond' },
    ],
    homework: {
      deed: 'Draft a review’s closing paragraph and one method paragraph',
      how: 'From your own topic, write the closing paragraph of your review: what the sources showed, the gap, and your question. Then write a short method paragraph (who, how many, what you will measure, why) and have someone say what they’d need to repeat it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'grad604-3',
    title: 'Drafting a chapter and revising it',
    minutes: 13,
    goals: [
      'Set a pace and draft a chapter without waiting for it to be good',
      'Revise in layers: structure first, then paragraphs, then sentences',
      'Use the topic sentence to make a paragraph argue one thing',
    ],
    steps: [
      {
        say: 'The middle of a dissertation is a lot of writing. Today: how to get a chapter drafted, and how to make a rough draft into a good one.',
        board: {
          title: 'Lesson 3: Draft, Then Revise',
          lines: [
            'Draft at a steady pace; don’t polish as you go',
            'Revise from big to small',
            'Each paragraph makes one claim',
          ],
        },
      },
      { say: 'Nasser says it best: write badly first. A bad page can be improved; a blank page can’t. Drafting and editing are different jobs.' },
      { say: 'Finishing depends less on brilliance than on habit: writing most days, a little at a time, for months.' },
      {
        say: 'Set a number you can keep, and do the math to see when you’ll finish.',
        board: {
          title: 'A pace you can keep',
          lines: [
            'Pick a daily time and a modest word count',
            'Start modest: 300–500 words on a writing day',
            'Words needed ÷ words a day = writing days',
            'Writing days ÷ days a week = weeks',
          ],
        },
      },
      {
        solve: {
          title: 'When is the chapter drafted?',
          prompt: 'Your chapter will run about 8,000 words. You write 400 words a day, 5 days a week. How many weeks until the first draft is done?',
          answer: 4,
          unit: 'weeks',
          hints: [
            'Writing days needed: 8,000 ÷ 400.',
            '20 writing days at 5 a week is how many weeks?',
          ],
          solution: '8,000 ÷ 400 = 20 writing days. 20 ÷ 5 days a week = 4 weeks.',
          after: 'Four weeks for a whole chapter. Small daily steps beat waiting for a perfect month that never comes.',
        },
      },
      {
        say: 'Before you draft, outline. List the sections of the chapter and, under each, the one claim it has to prove. A chapter is a chain of claims.',
        board: {
          title: 'A chapter outline',
          lines: [
            'Chapter claim: one sentence',
            'Section 1: claim → evidence',
            'Section 2: claim → evidence',
            'Section 3: claim → evidence',
            'Close: what the chapter showed and what comes next',
          ],
        },
      },
      {
        check: {
          ask: 'You’re stuck on the first sentence of a section and an hour has passed. What’s the best move?',
          replies: [
            'Wait until you feel inspired',
            'Write a rough placeholder and keep going, then fix it in revision',
            'Reread the whole chapter from the start',
            'Switch to a different dissertation topic',
          ],
          right: 1,
          why: 'Momentum matters more than a perfect line. Mark the gap with a note and move on; you’ll see it better once the section exists.',
        },
      },
      { say: 'Now revising. The big mistake is fixing commas on a chapter whose structure is wrong. Work from large to small.' },
      {
        say: 'Here are the layers, in the order to do them.',
        board: {
          title: 'Revise in layers',
          lines: [
            '1. Structure: does the chapter’s order make sense?',
            '2. Paragraphs: one claim each, supported',
            '3. Sentences: clear, direct, no padding',
            '4. Proofreading: typos, citations, formatting — last',
          ],
        },
      },
      {
        lab: {
          title: 'A reverse outline',
          at: 0,
          intro: 'Come to the demonstration table. Here’s a messy draft chapter. We’ll find its real structure by writing one line for each paragraph.',
          steps: [
            {
              do: 'Write one line per paragraph',
              see: 'You note what each paragraph says: “1. Why teachers leave. 2. The survey. 3. Why teachers leave, again. 4. Pay. 5. A story about my own school.” The jumble shows up at once.',
            },
            {
              do: 'Look for repeats and strays',
              ask: 'Paragraphs 1 and 3 make the same point, and paragraph 5 is unrelated. What do you do?',
              replies: [
                'Merge 1 and 3, and cut or move 5',
                'Leave them all; more is better',
                'Reorder only the commas',
              ],
              right: 0,
              why: 'A reverse outline exists to expose this. Merge repeated points and cut or move anything that doesn’t serve the chapter’s claim.',
            },
            {
              do: 'Put the lines in a better order',
              see: 'You reorder the lines into a chain: the problem, the evidence, the explanation, what it means. Now you can see which paragraphs to write or move.',
            },
          ],
          record: 'In your own words: what did the reverse outline show that rereading would not have?',
          after: 'Do this for every chapter. It’s the fastest way to see a draft as your reader will, one line at a time.',
        },
      },
      { say: 'Paragraphs next. A good one opens with its claim, gives evidence, then says what it means. That first sentence is the topic sentence.' },
      {
        say: 'If a reader read only the first sentence of each paragraph, they should still follow your argument. Test your own chapter that way.',
        board: {
          title: 'A paragraph that argues',
          lines: [
            'Claim: the first sentence',
            'Evidence: a quote, a number, a result',
            'Explanation: what the evidence shows',
            'Link: how it leads to the next paragraph',
          ],
        },
      },
      {
        check: {
          ask: 'Which opening sentence is the best topic sentence for a paragraph about interview findings?',
          replies: [
            'Interviews were conducted in the fall.',
            'Now I will turn to the interviews.',
            'New teachers in the interviews described feeling unprepared for their first year.',
            'Interviews are a common method.',
          ],
          right: 2,
          why: 'It states a claim the paragraph will support with quotes and examples. The others announce, describe or generalize without saying anything to prove.',
        },
      },
      {
        code: {
          title: 'Put the claim first',
          kind: 'write',
          prompt: 'Revise this paragraph of imagined interview notes so its first sentence makes the claim. Keep it to 3–6 sentences and 30–90 words, and still mention the interviews.',
          starter: 'Some data came from interviews. Interviews lasted about an hour. The interviews showed that most teachers felt unprepared. Teachers said they got little training. This shows that new teachers need more support.',
          tests: [
            { name: 'First sentence states the claim (unprepared, need more, little training)', uses: '^[^.!?]*\\b(unprepared|need more|more support|little training|not prepared)\\b', flags: 'i' },
            { name: 'Does not begin by describing the data', lacks: '^\\s*some data came', flags: 'i' },
            { name: 'Still mentions the interviews', uses: 'interview', flags: 'i' },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Between 30 and 90 words', words: [30, 90] },
          ],
          hints: [
            'Move your point, that the teachers felt unprepared, to the front.',
            'Then give the evidence (the interviews, what teachers said) and end with what it means.',
          ],
          solution: 'Most of the new teachers we interviewed felt unprepared for the job. In hour-long interviews, they said they had received little training before they began. Taken together, these accounts suggest that new teachers need more support.',
          review: 'Does the first sentence state a claim? Do the next sentences give evidence for it? Does the last say what it means? Did you keep to what the notes say, adding no new findings?',
          after: 'Same facts, but now a reader knows from the first line where the paragraph is going.',
        },
      },
      { say: 'Last piece: feedback. Give your advisor a rough chapter early, not a polished one late, and ask a real question like “Is the argument clear?”' },
      { say: 'Sort the comments that come back into big, medium and small; fix the big ones first. You don’t have to agree with all, but answer each one.' },
      {
        explain: {
          ask: 'Explain why you should revise structure before sentences, and what a reverse outline does.',
          look: ['structure', 'paragraph', 'outline', 'claim', 'order'],
          model: 'Polishing sentences in a section I may cut is wasted work, so I fix the order and claims first. A reverse outline writes one line per paragraph, so I can see repeats, gaps and strays.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, the last two pieces: the abstract and the defense.' },
    ],
    recap: [
      'Draft at a steady pace and don’t edit as you go. Words needed divided by words a day tells you the weeks.',
      'Revise from big to small: structure (try a reverse outline), then paragraphs, then sentences, then proofreading.',
      'Open each paragraph with its claim, support it, then say what it means. Share rough chapters with your advisor early.',
    ],
    words: [
      { term: 'draft', means: 'a first version, written to get ideas down before improving them' },
      { term: 'reverse outline', means: 'an outline made after drafting, one line per paragraph, to see the real structure' },
      { term: 'topic sentence', means: 'the opening sentence of a paragraph that states its main claim' },
      { term: 'revision', means: 'reworking a draft, from structure down to sentences' },
      { term: 'feedback', means: 'comments on your work from others, such as your advisor' },
    ],
    homework: {
      deed: 'Write 400 words of a chapter, then make a reverse outline of what you have',
      how: 'Set a 30-minute timer and draft 400 words without stopping to fix anything. Then take the whole draft you have so far and write one line per paragraph on a sheet of paper. Mark any paragraph that repeats another or doesn’t belong.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'grad604-4',
    title: 'The abstract and the defense',
    minutes: 13,
    goals: [
      'Write an abstract that stands alone and covers question, method, finding and meaning',
      'Describe how a defense runs and what the outcomes are',
      'Prepare for the questions a committee is likely to ask',
    ],
    steps: [
      {
        say: 'The last two milestones. The abstract is the shortest thing you’ll write and often the only part read. The defense is the conversation at the end.',
        board: {
          title: 'GRAD 604 · Lesson 4: Abstract and Defense',
          lines: [
            'The abstract: the whole project in about 300 words',
            'The defense: a conversation among experts',
            'Prepare for the questions, not just the talk',
          ],
        },
      },
      { say: 'An abstract has to stand alone. Someone searching a database may read your abstract and nothing else, and decide from it whether to read more.' },
      { say: 'Write it last, when you know what you found. It’s a summary of the whole dissertation, not an introduction to it.' },
      {
        say: 'Most abstracts cover five things, in about this order.',
        board: {
          title: 'The five parts of an abstract',
          lines: [
            '1. The problem and the gap',
            '2. The question or aim',
            '3. The method, briefly',
            '4. The main finding, with a number if you have one',
            '5. What it means or what comes next',
          ],
        },
      },
      { say: 'Length varies. Many schools cap a doctoral abstract near 350 words, so check your own graduate school’s rule, and that’s a limit, not a target.' },
      {
        say: 'Here is the same finding written badly and well. Compare them.',
        board: {
          title: 'Weak and strong abstract lines',
          lines: [
            'Weak: “Results are discussed.”',
            'Strong: “Students who put phones away slept 25 minutes longer.”',
            'Weak: “This dissertation examines sleep.”',
            'Strong: “We tested whether a bedtime habit lengthens sleep.”',
          ],
        },
      },
      { say: 'Say the result. An abstract that only promises to discuss results has hidden the one thing the reader came for.' },
      {
        check: {
          ask: 'Which belongs in an abstract?',
          replies: [
            'A list of everyone who helped you',
            'The main result, with a number if there is one',
            'A long review of earlier studies',
            'Plans for chapters you didn’t write',
          ],
          right: 1,
          why: 'The reader needs your finding. Thanks go in the acknowledgments, and background is kept to a sentence or two.',
        },
      },
      {
        code: {
          title: 'Write the abstract',
          kind: 'write',
          prompt: 'Imagine a study. Question: does putting phones away one hour before bed help sleep? Method: 120 college students, randomly assigned for 8 weeks, half asked to put phones away. Finding: that half slept 25 minutes longer a night on average. Write a one-paragraph abstract of 80–180 words.',
          starter: 'This study is about sleep.',
          tests: [
            { name: 'Mentions the sample: 120 students', uses: '120' },
            { name: 'Says the method: random assignment', uses: 'random', flags: 'i' },
            { name: 'Gives the finding with its number: 25 minutes', uses: '25[ -]minute', flags: 'i' },
            { name: 'Says what it means (suggest, may, could, implies)', uses: '\\b(suggest|suggests|may|could|implies|imply|indicate|indicates|recommend)\\b', flags: 'i' },
            { name: 'Is about sleep and phones', uses: 'sleep', flags: 'i' },
            { name: 'No first-person promises like “I will” or “this abstract”', lacks: '\\bI will\\b|\\bI hope\\b|this abstract', flags: 'i' },
            { name: 'One paragraph', paragraphs: [1, 1] },
            { name: 'Between 80 and 180 words', words: [80, 180] },
          ],
          hints: [
            'Open with the problem: many students sleep too little, and phones may be part of it.',
            'Then the question, the method with its numbers, the finding with its number, and one sentence on what it means.',
          ],
          solution: 'Many college students sleep too little, and evening phone use is a common suspect, yet few studies have tested whether changing the habit helps. This study asked whether putting phones away one hour before bed improves sleep. Researchers randomly assigned 120 college students to two groups for eight weeks; one group was asked to put phones away before bed and the other kept its usual routine. Students who put phones away slept an average of 25 minutes longer per night. The results suggest that a simple evening habit may meaningfully improve student sleep and could be worth testing in campus programs.',
          review: 'Does it have all five parts: gap, question, method, finding with a number, meaning? Does it stand alone?',
          after: 'Someone who reads only that paragraph knows what you asked, what you did and what you found. That’s an abstract.',
        },
      },
      { say: 'Now the defense. It sounds like a battle, but it’s closer to a conversation among experts about a project you know better than any of them.' },
      {
        say: 'The details vary by school and country, but here is a typical shape.',
        board: {
          title: 'How a defense usually runs',
          lines: [
            'You present the work, often 20–40 minutes',
            'The committee asks questions; sometimes the room does too',
            'You step out while they decide',
            'Outcomes: pass, pass with revisions, or not yet',
            'Most candidates who reach a defense pass',
          ],
        },
      },
      { say: 'In most programs your advisor won’t let you defend until the work is ready, so at the table the hardest part is usually behind you.' },
      {
        lab: {
          title: 'A mock defense at the round table',
          at: 1,
          intro: 'Come to the defense table. Nasser will ask the kind of questions a committee asks. Answer as you would in real life.',
          steps: [
            {
              do: 'Nasser asks: “Why this method?”',
              ask: 'What is the strongest way to begin your answer?',
              replies: [
                'Say it was what your advisor suggested',
                'Tie the method to the question: what it let you learn that another could not',
                'Say every other method was worse',
              ],
              right: 1,
              why: 'A method is justified by what it does for the question. Naming that, and what you gave up, shows you chose with care.',
            },
            {
              do: 'Nasser asks: “What are the limits?”',
              see: 'You name two honestly: your sample was one university, and sleep was self-reported. Nasser nods. Naming limits first, with what they do and do not change, makes a committee trust the rest.',
            },
            {
              do: 'Nasser asks something you don’t know',
              ask: 'He asks about a study you never read. What do you say?',
              replies: [
                'Pretend you know it',
                'Say you don’t know it, say what you’d expect it to show, and offer to read it',
                'Change the subject',
              ],
              right: 1,
              why: 'Honesty with reasoning is respected. Bluffing is easy to catch and costs you trust you need for every other answer.',
            },
            {
              do: 'Nasser asks: “What comes next?”',
              see: 'You say what the work leaves open, and the very next study you’d run. A clear next step shows you understand where your project sits.',
            },
          ],
          record: 'In your own words: which question would you most dread, and what would you say?',
          after: 'Practice like this is the best preparation. Do a mock defense with friends before the real one.',
        },
      },
      { say: 'Prepare a short list: why this question, why this method, your main finding in one sentence, your two biggest limits and what comes next.' },
      { say: 'After the defense come revisions, then formatting and submission through your graduate school. Then the degree is yours.' },
      {
        check: {
          ask: 'The committee says “pass with revisions.” What does that usually mean?',
          replies: [
            'You failed and must start over',
            'You passed, and must make agreed changes before the dissertation is accepted',
            'You must defend again in a year',
            'The revisions are optional',
          ],
          right: 1,
          why: 'It is a pass. The committee lists changes to make, often small, and your advisor confirms them before the final copy is accepted.',
        },
      },
      {
        note: {
          prompt: 'Write the one-sentence version of your dissertation’s main finding, the sentence you would say first at a defense.',
          example: 'Putting phones away before bed lengthens college students’ sleep by about 25 minutes a night.',
        },
      },
      { pause: PAUSE },
      { say: 'That’s the walk, start to finish. A dissertation is a long project made of small, honest steps. Take them one at a time.' },
    ],
    recap: [
      'An abstract stands alone: problem, question, method, main finding with a number, and what it means. Check your school’s length limit.',
      'A defense is a conversation among experts: you present, answer questions, and the committee decides. Pass, pass with revisions, or not yet.',
      'Prepare: why this question, why this method, your main finding, your limits, what is next. When you don’t know, say how you’d find out.',
    ],
    words: [
      { term: 'abstract', means: 'a short summary of the whole project that can be read on its own' },
      { term: 'defense', means: 'the meeting where a candidate presents the dissertation and answers the committee’s questions' },
      { term: 'limitation', means: 'a weakness or boundary of a study that the author states openly' },
      { term: 'revisions', means: 'changes the committee asks you to make after a defense' },
      { term: 'mock defense', means: 'a practice defense with friends or colleagues playing the committee' },
    ],
    homework: {
      deed: 'Write a 250-word abstract and say it aloud in two minutes',
      how: 'Using real or imagined work, write an abstract with all five parts: problem, question, method, finding with a number, meaning. Keep it near 250 words. Then read it aloud to a friend with a timer, and ask them to say back your main finding.',
    },
  },
  // ═════════════════════════════════════════════ Unit 2 · Practice (5–8)
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'grad604-5',
    title: 'Practice: a question that holds up',
    minutes: 12,
    goals: [
      'Spot the five faults that sink most dissertation questions',
      'Rewrite a weak question until it passes every test',
      'Map each sub-question to the data and analysis that answer it',
    ],
    steps: [
      {
        say: 'Welcome to Unit 2. In Unit 1 you met each milestone once. Now we practice them on harder cases, until you can catch your own mistakes.',
        board: {
          title: 'Lesson 5: Practice — A Question That Holds Up',
          lines: [
            'Find the fault, name it, fix it',
            'Break the question into sub-questions',
            'Check that every question has data behind it',
          ],
        },
      },
      { say: 'In Lesson 1 you tested a question five ways. Today you fix questions that fail, the way your committee will when they read your proposal.' },
      {
        say: 'Most weak questions fail in one of five ways. Learn to see them on sight.',
        board: {
          title: 'Five common faults',
          lines: [
            'Two questions in one, joined by “and”',
            'Assumes the answer: “How does X harm Y?”',
            'Vague words: “impact,” “better,” “improve”',
            'No group, place or time named',
            'Already settled: a quick search answers it',
          ],
        },
      },
      { say: 'A worked example. “How does remote work harm employees and productivity?” Read it again and look for faults before I name them.' },
      { say: '“Harm” assumes the answer before any data. And “employees and productivity” is two questions: one about people, one about output.' },
      { say: 'Fixed: “Is a move to remote work linked to a change in weekly output for software teams at one firm?” One outcome, one group, no verdict.' },
      {
        check: {
          ask: 'What is wrong with “How do video games damage attention in children and teens?”',
          replies: [
            'Nothing; it is ready',
            'It assumes the answer and joins two groups',
            'It is too narrow',
            'It names too many measures',
          ],
          right: 1,
          why: '“Damage” decides the result before the study, and “children and teens” are two groups who may differ. Pick one group and ask whether, not how much harm.',
        },
      },
      {
        code: {
          title: 'Repair a loaded question',
          kind: 'write',
          prompt: 'Rewrite the question below so it assumes no answer, asks one thing, and names a group or place. One or two sentences, ending in a question mark.',
          starter: 'How does homework stress ruin sleep and grades for students?',
          tests: [
            { name: 'Ends as a question', uses: '\\?\\s*$' },
            { name: 'No verdict words like ruin, harm or damage', lacks: '\\b(ruin|ruins|harm|harms|damage|damages|destroy)\\b', flags: 'i' },
            { name: 'One question: no “and”', lacks: '\\band\\b', flags: 'i' },
            { name: 'Names a group or place', uses: 'grade|graders|high school|college|district|university|school', flags: 'i' },
            { name: 'Between 12 and 40 words', words: [12, 40] },
          ],
          hints: [
            'Take out “ruin.” Ask whether one thing is linked to another instead.',
            'Choose sleep or grades, not both, and name who: “ninth graders in one district.”',
          ],
          solution: 'Is the amount of nightly homework linked to how many hours ninth graders sleep in one school district?',
          review: 'Is it neutral, one question, and small enough to answer? Could a stranger picture the data?',
          after: 'Neutral, single and specific. Now the answer can surprise you, which is the point of asking.',
        },
      },
      { say: 'A big question usually breaks into two to four sub-questions. Each one should match a part of your method and, later, a chapter.' },
      {
        say: 'Build an alignment table. It is the most useful single page in a proposal.',
        board: {
          title: 'An alignment table',
          lines: [
            'Question → data that answers it → analysis → chapter',
            'RQ1: Do naps raise recall? → test scores → t-test → Ch 4',
            'RQ2: Who benefits most? → scores by age → regression → Ch 4',
            'RQ3: What do teachers see? → interviews → themes → Ch 5',
          ],
        },
      },
      {
        check: {
          ask: 'In your alignment table, a sub-question has no data in its row. What does that mean?',
          replies: [
            'It is fine; the discussion will cover it',
            'Add more chapters',
            'Your plan cannot answer it yet: add data or drop the question',
            'Make the question longer',
          ],
          right: 2,
          why: 'An empty cell is a warning. Either plan data that answers the question or cut it. Committees spot unanswerable sub-questions fast.',
        },
      },
      { say: 'Sub-questions cost time. Each one you add needs measures, and every measure is something a participant has to sit through.' },
      {
        solve: {
          title: 'How long is the survey?',
          prompt: 'You have 4 sub-questions, each needing 6 survey items, plus 6 background items. At about 20 seconds an item, how many minutes does the survey take?',
          answer: 10,
          unit: 'minutes',
          hints: [
            'Count the items: 4 × 6, plus 6.',
            '30 items × 20 seconds = 600 seconds. Divide by 60.',
          ],
          solution: '4 × 6 = 24 items, + 6 = 30 items. 30 × 20 s = 600 s = 10 minutes.',
          after: 'Ten minutes is a common target. Longer surveys lose more people, so another sub-question has a real cost.',
        },
      },
      {
        say: 'Before you send a question to anyone, check it yourself.',
        board: {
          title: 'Check your own question',
          lines: [
            'Read it aloud: is there an “and”?',
            'Circle every verdict word and every vague word',
            'Can you name the data that would answer it?',
            'Search it: has someone already answered it?',
          ],
        },
      },
      { say: 'Then try a cold reader: someone outside your field. If they can say your question back in their own words, it is clear enough.' },
      {
        note: {
          prompt: 'Write your own question, then list any of the five faults it has and how you would fix each.',
          example: 'My question joins teachers and parents. I will keep teachers and save parents for later work.',
        },
      },
      { pause: PAUSE },
      { say: 'Next: the literature review in practice. Searching, screening and synthesis, with real numbers.' },
    ],
    recap: [
      'Five faults sink most questions: two in one, an assumed answer, vague words, no group or place, or already settled.',
      'Break a big question into two to four sub-questions, and give each its own data and analysis.',
      'An alignment table shows at a glance whether every question can be answered. An empty cell is a warning.',
      'Every sub-question costs participants time, so add only the ones you need.',
    ],
    words: [
      { term: 'loaded question', means: 'a question whose wording assumes the answer before any evidence' },
      { term: 'sub-question', means: 'a smaller question that answers part of the main research question' },
      { term: 'alignment table', means: 'a table linking each question to its data, analysis and chapter' },
      { term: 'cold reader', means: 'someone outside your field who reads your work to see if it is clear' },
    ],
    homework: {
      deed: 'Build an alignment table for your own research question',
      how: 'On paper or in a spreadsheet, make four columns: question, data that answers it, analysis, chapter. Fill one row for your main question and one for each sub-question (two to four). Circle any empty cell, then fix it or cut that question. Save the table or photograph it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'grad604-6',
    title: 'Practice: searching, screening and synthesis',
    minutes: 13,
    goals: [
      'Write a search string with AND, OR and quotes, and keep a search log',
      'Screen sources in stages and count what is left',
      'Turn a list of studies into a synthesis paragraph',
    ],
    steps: [
      {
        say: 'A review is only as good as the search behind it. Today you practice the search, the screening and the writing, one after another.',
        board: {
          title: 'Lesson 6: Search, Screen, Synthesize',
          lines: [
            'Search with a string you can repeat',
            'Screen in stages and keep count',
            'Write by theme, not by author',
          ],
        },
      },
      { say: 'Your committee may ask how you found your sources. “I googled” is not an answer. A search log is.' },
      {
        say: 'Keep one line in the log for every search you run.',
        board: {
          title: 'A search log',
          lines: [
            'Database: Google Scholar, PubMed, ERIC, PsycINFO…',
            'The exact search string',
            'The date you ran it and how many results',
            'Notes: what you kept, and why',
          ],
        },
      },
      { say: 'Search strings use three tools. AND narrows, since every word must appear. OR widens, since any will do. Quotes keep a phrase together.' },
      { say: 'For example: sleep AND (memory OR recall) AND (kindergarten OR “young children”). The parentheses group the OR choices.' },
      {
        check: {
          ask: 'Your search returns only 12 results. Which change will most likely widen it?',
          replies: [
            'Add another AND term',
            'Put the whole string in quotes',
            'Add synonyms joined with OR',
            'Limit it to the last year',
          ],
          right: 2,
          why: 'OR lets any of several words count, so it finds more. Another AND, quotes around everything, or a date limit all narrow the search.',
        },
      },
      { say: 'Then you screen. First titles and abstracts, fast. Then the full texts of the survivors, slowly.' },
      { say: 'At each stage, write down why a source was dropped: wrong group, wrong outcome, not a study at all. One short reason is enough.' },
      { say: 'Systematic reviews report these counts in a PRISMA flow diagram. Even if yours is not systematic, keeping the counts makes your review easy to defend.' },
      {
        solve: {
          title: 'How many sources survive?',
          prompt: 'Your searches found 640 records. 140 were duplicates. Reading titles and abstracts, you excluded 430. Reading full texts, you excluded 46 more. How many studies are left in your review?',
          answer: 24,
          unit: 'studies',
          hints: [
            'Work stage by stage: 640 − 140 first.',
            '500 − 430 = 70. Then take away the full-text exclusions.',
          ],
          solution: '640 − 140 = 500 unique records. 500 − 430 = 70 full texts. 70 − 46 = 24 studies included.',
          after: 'Twenty-four studies, every one accounted for. That is a review you can defend line by line.',
        },
      },
      {
        say: 'To write from those studies, build a synthesis matrix.',
        board: {
          title: 'A synthesis matrix',
          lines: [
            'Rows: one study each',
            'Columns: sample, method, main finding, each theme',
            'Read across a row: one study',
            'Read down a column: a theme, which becomes a paragraph',
          ],
        },
      },
      {
        say: 'Watch for the mistakes reviewers flag most often.',
        board: {
          title: 'Common review mistakes',
          lines: [
            'One study per paragraph: a list, not an argument',
            'Citing only studies that agree with you',
            'Leaning on one or two sources for everything',
            'Missing the last few years of work',
          ],
        },
      },
      {
        check: {
          ask: 'You notice every study in your matrix agrees with your hunch. What is the best next step?',
          replies: [
            'Search on purpose for studies that disagree, and include them',
            'Stop searching; the case is made',
            'Leave out any study that disagrees',
            'Change your hunch to fit the studies',
          ],
          right: 0,
          why: 'A one-sided review is weak and a committee will notice. Search for contrary findings and explain them. Your argument gets stronger, not weaker.',
        },
      },
      {
        code: {
          title: 'From a list to a synthesis',
          kind: 'write',
          prompt: 'The starter lists three imagined studies, one per sentence. Rewrite it as a synthesis: open with a claim, cite all three, and show where they disagree.',
          starter: 'Lee (2019) found naps helped recall. Okafor (2021) found the same in older children. Ruiz (2022) found no effect.',
          tests: [
            { name: 'Opens with a claim, not an author’s name', lacks: '^\\s*(Lee|Okafor|Ruiz)\\b' },
            { name: 'Cites Lee', uses: 'Lee \\(2019\\)' },
            { name: 'Cites Okafor', uses: 'Okafor \\(2021\\)' },
            { name: 'Cites Ruiz', uses: 'Ruiz \\(2022\\)' },
            { name: 'Shows a contrast', uses: '\\b(but|however|whereas|although|though)\\b', flags: 'i' },
            { name: 'Between 30 and 90 words', words: [30, 90] },
          ],
          hints: [
            'Start with what most of the studies suggest, in your own words.',
            'Group Lee and Okafor together, then bring in Ruiz with “but” or “however.”',
          ],
          solution: 'Most studies suggest that naps help children remember what they learn, though the evidence is not settled. Lee (2019) and Okafor (2021) both report better recall after a nap, the second in older children. However, Ruiz (2022) found no effect, perhaps because the nap came long after the lesson.',
          review: 'Does the paragraph open with a claim? Are the studies grouped by what they found, and is the disagreement explained, not just stated?',
          after: 'The same three studies, now an argument. That is the whole skill of a review.',
        },
      },
      { say: 'A free reference manager such as Zotero keeps your sources, notes and citations in one place. Set it up now, not the month before you submit.' },
      {
        explain: {
          ask: 'Explain how a search log and a synthesis matrix make your literature review stronger.',
          look: ['search', 'repeat', 'matrix', 'theme', 'paragraph'],
          model: 'The search log shows exactly how I found my sources, so anyone could repeat it. The matrix lets me read down a theme across studies, so each paragraph argues one point instead of listing authors.',
        },
      },
      { pause: PAUSE },
      { say: 'Next: the method, practiced. We hunt for the threats that make results untrustworthy, and fix them before any data is collected.' },
    ],
    recap: [
      'Keep a search log: database, exact string, date, number of results and what you kept.',
      'AND narrows, OR widens, quotes keep a phrase. Group OR choices in parentheses.',
      'Screen in stages and count what is dropped at each one; it makes your review easy to defend.',
      'A synthesis matrix turns studies into themes, and each theme becomes a paragraph that argues.',
    ],
    words: [
      { term: 'search string', means: 'the exact words and operators typed into a database to find sources' },
      { term: 'Boolean operators', means: 'AND, OR and NOT, which combine search terms to narrow or widen a search' },
      { term: 'screening', means: 'deciding in stages which found sources belong in your review' },
      { term: 'PRISMA flow diagram', means: 'a standard chart showing how many sources were found, dropped and kept' },
      { term: 'synthesis matrix', means: 'a table of studies by themes, used to write a review by idea' },
      { term: 'reference manager', means: 'software such as Zotero that stores sources and formats citations' },
    ],
    homework: {
      deed: 'Run two logged searches and start a synthesis matrix of five sources',
      how: 'Pick a database for your field (Google Scholar works for any). Write a search string with AND and OR, run it, and log the database, string, date and count. Run a second, wider or narrower. Choose five sources and put them in a matrix: rows for studies, columns for sample, method, finding and two themes.',
      link: 'https://www.zotero.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'grad604-7',
    title: 'Practice: a method that holds up',
    minutes: 13,
    goals: [
      'Name the common threats to a study’s results and spot them in a design',
      'Use a pilot study to catch problems before the real one',
      'Plan for dropouts and for keeping data safe',
    ],
    steps: [
      {
        say: 'A method can be clear and still be wrong. Today you hunt for the threats that make results untrustworthy, while they are still cheap to fix.',
        board: {
          title: 'Lesson 7: A Method That Holds Up',
          lines: [
            'Find the threats before your committee does',
            'Pilot it small',
            'Plan for dropouts and for the data itself',
          ],
        },
      },
      {
        say: 'These are the threats committees ask about most. Each one is another explanation for your result.',
        board: {
          title: 'Common threats to validity',
          lines: [
            'Selection: the groups differed before you began',
            'Attrition: people drop out unevenly',
            'Measurement: the tool misses the real thing',
            'Confound: something else changed at the same time',
            'Researcher bias: you see what you expect',
          ],
        },
      },
      { say: 'A worked example. A study compares students who chose a tutoring program with students who didn’t, and the tutored ones do better.' },
      { say: 'The threat is selection. Students who sign up for tutoring may be more motivated already. The fix: compare like with like, or assign by lottery.' },
      {
        check: {
          ask: 'In a nap study, the nap group also got a snack the others did not. Which threat is this?',
          replies: [
            'Attrition',
            'A confound',
            'Selection',
            'Researcher bias',
          ],
          right: 1,
          why: 'The snack changed along with the nap, so either could explain better recall. Give both groups the snack, or neither, to remove it.',
        },
      },
      { say: 'Your turn on paper. A survey of nurses is left only in the night-shift break room, for one week. Which threats can you see?' },
      { say: 'Day-shift nurses never see it, and the busiest nurses may skip it. That is selection, and uneven response too.' },
      { say: 'The best cheap fix for most threats is a pilot: the whole study, tried on a handful of people, before the real thing.' },
      {
        say: 'A pilot catches what reading never will.',
        board: {
          title: 'What a pilot catches',
          lines: [
            'Questions people misread or skip',
            'Tasks that take far longer than planned',
            'Broken links, unclear consent, wrong instructions',
            'Data you can’t actually analyze the way you planned',
          ],
        },
      },
      {
        lab: {
          title: 'Read a pilot report at the round table',
          at: 1,
          intro: 'Come to the round table. Nasser ran a pilot of his survey last week with eight people. His notes are here. Read them as his committee would.',
          steps: [
            {
              do: 'Read the timing notes',
              see: 'Planned: 10 minutes. Actual: 18, 22, 25, 19, 21, 24, 20 and 23 minutes. Every person took about twice as long as planned.',
            },
            {
              do: 'Read the skipped items',
              ask: 'Three of the eight people skipped item 12, which asks about “workload intensity.” What should Nasser do?',
              replies: [
                'Keep it; people will answer in the real study',
                'Reword it in plain language and test it again',
                'Make it required so no one can skip it',
              ],
              right: 1,
              why: 'Skipping usually means confusion. Forcing an answer only gets guesses. Plain words, tried on two or three more people, fix it honestly.',
            },
            {
              do: 'Read his comments box',
              see: 'Two people wrote that the consent page did not say how long it would take. Consent must say this, and now it will.',
            },
            {
              do: 'Decide what to cut',
              ask: 'The survey runs twice as long as planned. What is the best fix?',
              replies: [
                'Tell the real participants it takes 10 minutes anyway',
                'Cut items that answer no sub-question in his alignment table',
                'Pay people more and keep everything',
              ],
              right: 1,
              why: 'The alignment table shows which items earn their place. Cutting the rest shortens the survey without losing an answer, and stays honest.',
            },
          ],
          record: 'Write the one problem from Nasser’s pilot that would have hurt his results most, and why.',
          after: 'Eight people and a week, and his real study is saved. That is why committees love a pilot.',
        },
      },
      {
        check: {
          ask: 'Why run a pilot before the real study?',
          replies: [
            'To find confusing items, timing and consent problems while they are cheap to fix',
            'To collect the real data faster',
            'So the committee does not need to read the method',
            'Because a pilot replaces ethics approval',
          ],
          right: 0,
          why: 'A pilot is a rehearsal. Its data usually is not used in the results; its job is to show what to fix before the real participants arrive.',
        },
      },
      { say: 'Plan for dropouts too. People move, get busy or stop answering. In a study over months, losses add up at every stage.' },
      {
        solve: {
          title: 'How many finish?',
          prompt: 'You start with 200 participants. You expect to lose 15% by the midpoint, then 10% of those left by the end. How many will finish?',
          answer: 153,
          unit: 'people',
          hints: [
            'First stage: 85% of 200 remain.',
            '170 remain at the midpoint. Now 90% of 170.',
          ],
          solution: '200 × 0.85 = 170 at the midpoint. 170 × 0.90 = 153 finish.',
          after: 'If you need 150, that is cutting it close. Start with a few more than you think.',
        },
      },
      {
        say: 'Last, the data itself. Many funders and schools ask for a data management plan.',
        board: {
          title: 'A data management plan',
          lines: [
            'Where data is stored, and who can see it',
            'How it is backed up',
            'How names are removed or coded',
            'How long it is kept, and how it is destroyed',
          ],
        },
      },
      { say: 'Some researchers also preregister: they post their hypotheses and analysis plan, for example on the Open Science Framework, before collecting data.' },
      {
        note: {
          prompt: 'List the two biggest threats to your own method and one fix for each.',
          example: 'Selection: only eager teachers will volunteer. Fix: invite every teacher in the district and compare who joins with who does not.',
        },
      },
      { pause: PAUSE },
      { say: 'Next: drafting is done. We practice what comes after it, revising with your advisor’s comments and checking your own work.' },
    ],
    recap: [
      'Threats to validity are other explanations: selection, attrition, measurement, confounds, researcher bias.',
      'A pilot study, run on a few people, catches confusing items, timing and consent problems while they are cheap to fix.',
      'Plan for dropouts by multiplying through each stage, and recruit a little more than you need.',
      'A data management plan says where data lives, who sees it, how it is backed up, de-identified and destroyed.',
    ],
    words: [
      { term: 'validity', means: 'how far a study’s results really mean what they claim to mean' },
      { term: 'confound', means: 'something else that changes along with what you study and could explain the result' },
      { term: 'attrition', means: 'participants dropping out of a study before it ends' },
      { term: 'pilot study', means: 'a small trial run of a study to find problems before the real one' },
      { term: 'data management plan', means: 'a written plan for storing, protecting, sharing and keeping research data' },
      { term: 'preregistration', means: 'posting your hypotheses and analysis plan publicly before collecting data' },
    ],
    homework: {
      deed: 'Write a threats-and-fixes table and a one-page data plan for your study',
      how: 'List the five threats from the board. For each, write whether it applies to your study and one fix. Then write a short data management plan: where you will store the data, who can see it, how it is backed up, how names are removed, and how long you will keep it. Save both in one document.',
      link: 'https://osf.io/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'grad604-8',
    title: 'Practice: revising with feedback',
    minutes: 12,
    goals: [
      'Answer an advisor’s comments with a clear response table',
      'Check your own chapter before anyone else reads it',
      'Avoid plagiarism, including reusing your own published words',
    ],
    steps: [
      {
        say: 'Your advisor has returned your chapter with sixty comments. That is normal, and it is a gift. Today you practice answering them.',
        board: {
          title: 'Lesson 8: Revising With Feedback',
          lines: [
            'Answer every comment in a table',
            'Check your own work before you send it',
            'Cite everything, including yourself',
          ],
        },
      },
      { say: 'First, read every comment once without changing anything. Sort them: quick fixes, real rewrites, and ones you disagree with.' },
      {
        say: 'Then answer them in a response table. It shows your advisor exactly what changed.',
        board: {
          title: 'A response table',
          lines: [
            'The comment, in short',
            'What you changed, and where (page or section)',
            'Or why you did not, with your reason',
          ],
        },
      },
      { say: 'A worked example. Comment: “Your claim in section 2.3 overreaches.” Response: “Softened to ‘suggests’ and added the sample’s limits, p. 34.”' },
      {
        check: {
          ask: 'You disagree with one of your advisor’s comments. What is the best response?',
          replies: [
            'Ignore it and hope it is not noticed',
            'Make the change anyway, even if it hurts the work',
            'Explain politely why, with your evidence, and offer to discuss it',
            'Complain to another committee member',
          ],
          right: 2,
          why: 'Advisors expect reasoned disagreement; it shows judgment. Silence looks like you missed it, and a change you do not believe in weakens the work.',
        },
      },
      {
        code: {
          title: 'Answer a comment',
          kind: 'write',
          prompt: 'Your advisor wrote: “The method in section 3.2 doesn’t say how you chose the schools.” Write your response for the table: what you changed and where. Two to four sentences.',
          starter: 'ok fixed',
          tests: [
            { name: 'Says where the change is', uses: 'section|p\\.|page|chapter', flags: 'i' },
            { name: 'Says what you did', uses: '\\b(added|revised|rewrote|explained|described|changed)\\b', flags: 'i' },
            { name: 'About choosing the schools', uses: 'school', flags: 'i' },
            { name: 'No bare “ok”', lacks: '\\bok\\b', flags: 'i' },
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: 'Between 25 and 80 words', words: [25, 80] },
          ],
          hints: [
            'Name the section, then say what you added in plain words.',
            'For example: “I added a paragraph to section 3.2 explaining…” Then say why that choice was made.',
          ],
          solution: 'Thank you for catching this. I added a paragraph to section 3.2 explaining that I chose the four schools because they share one curriculum but differ in size. I also added a table on p. 41 listing each school’s enrollment.',
          review: 'Is it specific about what changed and where? Would the advisor find the change without searching?',
          after: 'Your advisor can check that in ten seconds. Multiply by sixty comments, and you have saved them an afternoon.',
        },
      },
      { say: 'Not every comment is equal. Fix the ones about your argument first. Commas can wait until the chapter’s shape is settled.' },
      { say: 'Send the table back with the revised chapter, and highlight or track the changes so your advisor can find them.' },
      { say: 'Before you send any chapter, check it yourself. Your advisor’s time is best spent on ideas, not on missing citations.' },
      {
        say: 'Here is a pre-send checklist. Make your own copy.',
        board: {
          title: 'Check before you send',
          lines: [
            'Every claim is cited or argued',
            'Every citation is in the reference list, and back',
            'Figures and tables numbered and mentioned in the text',
            'Key terms used the same way throughout',
            'Read it aloud: clumsy lines show themselves',
          ],
        },
      },
      { say: 'Revision takes time, so plan it in words a day. A target you can count is easier to keep than “work on chapter 3.”' },
      {
        solve: {
          title: 'Words a day to finish',
          prompt: 'Your chapter needs 9,000 words. You have 3,600. You have 18 writing days before it is due to your advisor. How many new words a day must you write?',
          answer: 300,
          unit: 'words a day',
          hints: [
            'First find the words still to write: 9,000 − 3,600.',
            '5,400 words over 18 days.',
          ],
          solution: '9,000 − 3,600 = 5,400 words left. 5,400 ÷ 18 = 300 words a day.',
          after: 'Three hundred words is about one good page. A morning hour does it.',
        },
      },
      { say: 'Now plagiarism. You know not to copy others. But patchwriting, swapping a few words in someone’s sentence, also counts as plagiarism.' },
      {
        check: {
          ask: 'You published a chapter of your dissertation as a journal article last year. What should you do?',
          replies: [
            'Copy it in without saying anything; they are your own words',
            'Cite the article, follow your school’s rules, and check the publisher’s reuse policy',
            'Rewrite every sentence so no one can tell',
            'Leave the chapter out',
          ],
          right: 1,
          why: 'Reusing your own published work without saying so is self-plagiarism. Most schools allow it with a citation, and publishers usually permit it for a dissertation, but check.',
        },
      },
      {
        say: 'Many schools run a similarity check, such as iThenticate, on the final dissertation. Learn its rules for quotes and your own work.',
        board: {
          title: 'Using sources honestly',
          lines: [
            'Quote exactly, in quotation marks, with a page',
            'Paraphrase in your own words and structure, and cite',
            'Cite your own published work too',
            'When unsure, ask your advisor or the writing center',
          ],
        },
      },
      {
        explain: {
          ask: 'Explain how you would handle a chapter that comes back with sixty comments.',
          look: ['read', 'sort', 'table', 'changed', 'reason'],
          model: 'I would read them all first and sort them into quick fixes, rewrites and disagreements. Then I would answer each in a table, saying what I changed and where, or giving my reason if I did not.',
        },
      },
      { pause: PAUSE },
      { say: 'That finishes Unit 2. Next we go on the job: how dissertations really get done, starting with your advisor and committee.' },
    ],
    recap: [
      'Read all the comments first, sort them, then answer each in a response table: what changed and where, or why not.',
      'Disagree politely, with evidence. Never silently ignore a comment.',
      'Check every chapter yourself before sending it: citations, figures, terms, and reading it aloud.',
      'Patchwriting and reusing your own published work without citing it are plagiarism. Cite yourself too.',
    ],
    words: [
      { term: 'response table', means: 'a table answering each reviewer comment with what was changed and where' },
      { term: 'patchwriting', means: 'copying a source’s sentence and changing only a few words; a form of plagiarism' },
      { term: 'self-plagiarism', means: 'reusing your own earlier published work without saying so' },
      { term: 'similarity check', means: 'software that compares your text with published work to flag overlap' },
    ],
    homework: {
      deed: 'Revise one page of your writing from a reader’s comments, with a response table',
      how: 'Give one to two pages of your own writing (a proposal draft, a paper, a report) to a friend or classmate and ask for five comments. Make a three-column table: comment, what you changed and where, or why not. Revise the page and save both versions with the table.',
    },
  },
  // ═════════════════════════════════════════════ Unit 3 · On the Job (9–12)
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'grad604-9',
    title: 'On the job: your advisor and committee',
    minutes: 13,
    goals: [
      'Run a short, useful meeting with your advisor',
      'Write a follow-up email that records what was decided',
      'Handle a scope change or a stalled relationship professionally',
    ],
    steps: [
      {
        say: 'Unit 3 is the work as it is really done. A dissertation is a long project with a manager, your advisor, and a board, your committee.',
        board: {
          title: 'Lesson 9: Your Advisor and Committee',
          lines: [
            'You run the meetings, not your advisor',
            'Every decision goes in writing',
            'Report progress before anyone asks',
          ],
        },
      },
      { say: 'Here is today’s case. Dana is in her third year. Her advisor, Dr. Kim, says at a meeting: “Three studies is too many. Cut one.” Then the meeting ends.' },
      { say: 'Two weeks later neither remembers which study was cut. Dana has kept working on all three. This happens all the time, and it is avoidable.' },
      {
        say: 'Good meetings with an advisor follow a simple pattern. Treat it like any meeting at work.',
        board: {
          title: 'A useful advisor meeting',
          lines: [
            'Send a short agenda a day before',
            'Bring the draft, data or question, not just news',
            'Take notes on every decision',
            'End by naming the next step and its date',
          ],
        },
      },
      {
        check: {
          ask: 'What should Dana have done right after the meeting with Dr. Kim?',
          replies: [
            'Wait to see if Dr. Kim brings it up again',
            'Email a short summary: which study is cut, what happens next, and by when',
            'Keep all three studies just in case',
            'Ask the rest of the committee to overrule it',
          ],
          right: 1,
          why: 'A follow-up email turns a spoken decision into a record both people can check. It takes five minutes and saves weeks of confusion.',
        },
      },
      {
        code: {
          title: 'The follow-up email',
          kind: 'write',
          prompt: 'Write Dana’s follow-up email to Dr. Kim after the meeting. Say what was decided, what she will do next, and by when. Three to six sentences, with a greeting.',
          starter: 'hey, thanks for meeting',
          tests: [
            { name: 'Greets Dr. Kim', uses: 'Dr\\. Kim' },
            { name: 'Says what was decided', uses: '\\b(decided|agreed|cut|drop|dropping|remove)\\b', flags: 'i' },
            { name: 'Names a study', uses: 'study|studies', flags: 'i' },
            { name: 'Gives a date or deadline', uses: '\\b(by|before|on)\\s+(Monday|Tuesday|Wednesday|Thursday|Friday|\\w+day|January|February|March|April|May|June|July|August|September|October|November|December|the end of|next)', flags: 'i' },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Between 45 and 130 words', words: [45, 130] },
          ],
          hints: [
            'Open with “Dear Dr. Kim,” then one line of thanks.',
            'Then: “We agreed I will cut Study 3…”, what you will send next, and “by Friday, March 6.” Ask her to correct anything you got wrong.',
          ],
          solution: 'Dear Dr. Kim,\n\nThank you for meeting today. We agreed that I will cut Study 3, the classroom observations, and keep the survey and the interviews. I will send a revised outline of Chapter 1 that reflects this by Friday, March 6. Please let me know if I have misremembered anything.\n\nBest,\nDana',
          review: 'Would someone who missed the meeting know exactly what was decided and what happens next? Is the tone respectful and brief?',
          after: 'Short, specific, and it invites a correction. Your advisor will notice, and remember it.',
        },
      },
      { say: 'Between meetings, send a monthly progress report. Half a page is enough. Advisors rarely get one, and they value it.' },
      {
        say: 'A progress report has three parts.',
        board: {
          title: 'A monthly progress report',
          lines: [
            'Done: what you finished this month',
            'Next: what you will do next month, with dates',
            'Stuck: anything you need help or a decision on',
          ],
        },
      },
      { say: 'Your committee usually meets as a group once or twice a year. Send drafts at least two weeks ahead, unless your program sets a longer rule.' },
      {
        solve: {
          title: 'When must the draft go out?',
          prompt: 'Your graduate school’s deadline for the final dissertation is May 1. You need 2 weeks after the defense for revisions, and your committee wants the full draft 3 weeks before the defense. How many weeks before May 1 must you send the full draft?',
          answer: 5,
          unit: 'weeks',
          hints: [
            'Work backward from May 1: revisions come just before it.',
            '2 weeks of revisions, plus 3 weeks of committee reading.',
          ],
          solution: 'Revisions: 2 weeks before May 1 is the defense. Committee reading: 3 more weeks before that. 2 + 3 = 5 weeks before May 1.',
          after: 'Five weeks, with no slack at all. Put a spare week in front of it, and tell your committee the dates early.',
        },
      },
      { say: 'Scope changes like Dana’s are normal. Agree on them in writing, and update your timeline and alignment table the same week.' },
      { say: 'Sometimes the relationship stalls: no replies for months, or a conflict you can’t fix alone. That is a professional problem with professional fixes.' },
      {
        say: 'If things stall, go step by step.',
        board: {
          title: 'When the advisor relationship stalls',
          lines: [
            'Ask directly, in writing, for a meeting and a decision',
            'Talk with your graduate program director',
            'Use the university ombudsperson, who is confidential',
            'Changing advisors is allowed, and more common than you think',
          ],
        },
      },
      {
        check: {
          ask: 'Your advisor hasn’t answered three emails in two months. What is a sensible first step?',
          replies: [
            'Stop working until they reply',
            'Complain about them on social media',
            'Ask once, in writing, for a meeting by a date; then see the program director',
            'Switch topics without telling anyone',
          ],
          right: 2,
          why: 'Be direct and keep a record first. If that fails, the program director’s job is to help. Going quiet or going public both make it worse.',
        },
      },
      { say: 'Many universities also offer an individual development plan, an IDP: a yearly plan for your skills and career that you review with your advisor.' },
      {
        note: {
          prompt: 'Write a short agenda for your next meeting with an advisor, boss or mentor: three items and the decision you need.',
          example: '1. Chapter 2 draft: is the review’s scope right? 2. Survey timing. 3. Conference deadline. Decision needed: keep or cut Study 3.',
        },
      },
      { pause: PAUSE },
      { say: 'Next: the ethics of the work. Approval, consent, data and credit, the rules every researcher works under.' },
    ],
    recap: [
      'Run your advisor meetings: an agenda before, notes during, the next step and its date at the end.',
      'Follow every meeting with a short email recording what was decided. It saves weeks.',
      'Send a monthly progress report: done, next, stuck. Send committee drafts well ahead.',
      'If the relationship stalls, ask in writing, then go to the program director or the ombudsperson.',
    ],
    words: [
      { term: 'advisor', means: 'the professor who guides your dissertation and chairs your committee' },
      { term: 'agenda', means: 'a short list of what a meeting will cover and decide' },
      { term: 'progress report', means: 'a brief regular update: what is done, what is next, what is stuck' },
      { term: 'ombudsperson', means: 'a confidential university officer who helps settle problems and disputes' },
      { term: 'individual development plan', means: 'a yearly written plan for a researcher’s skills and career goals; an IDP' },
    ],
    homework: {
      deed: 'Send a meeting agenda and a follow-up email for a real meeting',
      how: 'Pick a real meeting this week: with an advisor, a teacher, a boss or a team. Send a three-item agenda the day before. Afterward, within a day, send a short email: what was decided, what you will do next and by when, and ask them to correct anything you got wrong. Keep both emails.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'grad604-10',
    title: 'On the job: ethics, consent and credit',
    minutes: 13,
    goals: [
      'Describe how ethics review works for research with people',
      'Check a consent form for the parts it must have',
      'Explain research misconduct and who earns authorship',
    ],
    steps: [
      {
        say: 'Research with people runs on trust. Today’s rules exist because that trust was broken in the past, badly. They are not paperwork; they are the job.',
        board: {
          title: 'Lesson 10: Ethics, Consent and Credit',
          lines: [
            'Approval before any data from people',
            'Consent that is informed and free',
            'Honest data, honest credit',
          ],
        },
      },
      { say: 'In the U.S., research with people is reviewed by an Institutional Review Board, the IRB, under federal rules called the Common Rule.' },
      { say: 'The IRB looks at your consent form, your risks and your data plan. Expect questions back; answering them quickly is part of the job.' },
      { say: 'Other countries have their own versions, often called research ethics committees. The idea is the same: someone independent checks the risks first.' },
      {
        say: 'An IRB sorts studies by risk. The category decides how much review it needs.',
        board: {
          title: 'IRB review levels (U.S.)',
          lines: [
            'Exempt: very low risk, e.g. an anonymous survey',
            'Expedited: minimal risk, reviewed by a designated member',
            'Full board: more than minimal risk, the whole IRB',
            'Only the IRB decides the level, not you',
          ],
        },
      },
      {
        check: {
          ask: 'You plan a short anonymous online survey and think it is exempt. What should you do?',
          replies: [
            'Start collecting, since exempt means no review',
            'Submit it to the IRB and wait for their decision before collecting anything',
            'Ask your advisor to approve it instead',
            'Collect data now and apply later',
          ],
          right: 1,
          why: 'At most U.S. schools the IRB, not the researcher, decides that a study is exempt. Data collected without approval may be unusable in your dissertation.',
        },
      },
      { say: 'Most schools also require ethics training before you apply, often an online course such as CITI. Do it early; it can take a few hours.' },
      {
        say: 'Consent must be informed and voluntary. A consent form covers these parts in plain language.',
        board: {
          title: 'What a consent form says',
          lines: [
            'The purpose, what they will do, and how long it takes',
            'Risks and benefits, honestly stated',
            'How their data is kept private',
            'That taking part is voluntary; they may stop any time',
            'Who to contact with questions',
          ],
        },
      },
      {
        lab: {
          title: 'Check a consent form at the demonstration table',
          intro: 'Come to the demonstration table. Here is a draft consent form for an imagined interview study. Check it the way an IRB reviewer would.',
          steps: [
            {
              do: 'Read the opening paragraph',
              see: 'It names the study, the researcher and the university, and says the interview takes about 45 minutes and will be recorded. Good.',
            },
            {
              do: 'Read the section on stopping',
              ask: 'It says: “Once you begin, please complete the interview.” What is wrong?',
              replies: [
                'Nothing; it helps the data',
                'It must say they may stop at any time without penalty',
                'It is too short',
              ],
              right: 1,
              why: 'Taking part must be voluntary from start to finish. A form that pressures people to finish fails consent, and an IRB will send it back.',
            },
            {
              do: 'Read the privacy section',
              see: 'It says names will be replaced with codes, and recordings kept on an encrypted university drive and deleted after transcription. That is the data plan from Lesson 7, in plain words.',
            },
            {
              do: 'Look for a contact',
              ask: 'Which contact is missing?',
              replies: [
                'The researcher’s favorite journal',
                'The IRB office, for questions about participants’ rights',
                'The participant’s employer',
              ],
              right: 1,
              why: 'Forms list the researcher and the IRB, so a participant can raise a concern with someone independent of the study.',
            },
          ],
          record: 'List the two changes this consent form needs before an IRB would approve it.',
          after: 'Two fixes, and the form is honest. Reviewers read hundreds of these; a clean one moves fast.',
        },
      },
      { say: 'Now honesty with data. U.S. federal policy defines research misconduct as fabrication, falsification or plagiarism.' },
      { say: 'Fabrication is making data up. Falsification is changing or leaving out data so the record is untrue.' },
      { say: 'Honest mistakes and honest disagreements are not misconduct. When you find an error, report it and correct it; that is what good researchers do.' },
      {
        check: {
          ask: 'A student drops three participants whose scores spoil a result, and doesn’t report it. What is this?',
          replies: [
            'Normal cleaning',
            'An honest error',
            'Falsification',
            'Plagiarism',
          ],
          right: 2,
          why: 'Leaving out data so the record misleads is falsification. Removing data is fine only for reasons set in advance and reported openly.',
        },
      },
      {
        say: 'Last, credit. Many journals follow the ICMJE guidelines: an author must meet all four tests.',
        board: {
          title: 'Who is an author (ICMJE)',
          lines: [
            'Made a substantial contribution to the work',
            'Drafted it or revised it critically',
            'Approved the final version',
            'Agrees to answer for the work',
            'Others go in the acknowledgments',
          ],
        },
      },
      { say: 'Talk about authorship before a paper is written, not after. It is the most common fight in research, and an early conversation prevents most of it.' },
      {
        explain: {
          ask: 'Explain why a study with people needs IRB approval before any data is collected.',
          look: ['risk', 'consent', 'independent', 'before', 'participants'],
          model: 'An independent board checks the risks and the consent process before anyone is asked to take part, to protect participants. Data gathered without approval can harm people and may not be usable.',
        },
      },
      { pause: PAUSE },
      { say: 'Next: the tools of the trade. Citations, backups, formatting and the final submission, where many students lose weeks they didn’t plan for.' },
    ],
    recap: [
      'In the U.S., research with people needs IRB approval first. The IRB, not you, decides whether a study is exempt.',
      'Consent is informed and voluntary: purpose, time, risks, privacy, the right to stop any time, and contacts.',
      'Research misconduct is fabrication, falsification or plagiarism. Honest error is not misconduct.',
      'Authors make a real contribution, write or revise, approve the final version and answer for it. Agree on it early.',
    ],
    words: [
      { term: 'IRB', means: 'Institutional Review Board: the U.S. committee that reviews research with people for ethics' },
      { term: 'Common Rule', means: 'the U.S. federal rules protecting people who take part in research' },
      { term: 'informed consent', means: 'agreement to take part given freely by someone who understands the study' },
      { term: 'fabrication', means: 'making up data or results' },
      { term: 'falsification', means: 'changing or leaving out data so the research record is untrue' },
      { term: 'authorship', means: 'credit as a named author, earned by real contribution and responsibility' },
    ],
    homework: {
      deed: 'Find your IRB’s website and draft a consent form for your study',
      how: 'Search your university’s IRB or research ethics office (or a nearby university’s if you have none) and save its consent form template. Draft a one-page form for your own study with every part from the board. Note which review level you think it needs, and why. This is practice; real studies need the IRB’s own approval.',
      link: 'https://www.hhs.gov/ohrp/regulations-and-policy/regulations/common-rule/index.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'grad604-11',
    title: 'On the job: the tools and the format',
    minutes: 12,
    goals: [
      'Set up a reference manager, a style guide and a backup routine',
      'Meet your school’s formatting rules the first time',
      'Prepare the final submission, including permissions and an embargo choice',
    ],
    steps: [
      {
        say: 'A dissertation is hundreds of pages and hundreds of sources. The right tools, set up early, save you weeks at the end.',
        board: {
          title: 'Lesson 11: Tools and Format',
          lines: [
            'A reference manager and a style guide',
            'Backups you never have to think about',
            'Your school’s format, from day one',
          ],
        },
      },
      { say: 'Today’s case: Omar, two weeks before his deadline, learns his school wants different margins, a new heading style and every figure renumbered.' },
      { say: 'He loses ten days reformatting by hand. Everything on today’s board would have spared him.' },
      {
        say: 'Here are the tools most researchers use today.',
        board: {
          title: 'The everyday toolkit',
          lines: [
            'Reference manager: Zotero, EndNote or Mendeley',
            'Style guide: APA, Chicago, MLA or your field’s own',
            'Writing: Word with styles, or LaTeX (e.g. Overleaf)',
            'Your school’s dissertation template and format guide',
          ],
        },
      },
      { say: 'Use heading styles in your word processor, not bold text. Then the table of contents and numbering update themselves when chapters move.' },
      {
        check: {
          ask: 'Why use built-in heading styles instead of making headings bold by hand?',
          replies: [
            'They look more formal',
            'The table of contents and numbering update automatically',
            'Bold text is not allowed in dissertations',
            'It makes the file smaller',
          ],
          right: 1,
          why: 'Styles tell the software what is a heading, so it can build the contents page and renumber sections. Bold text is only a look.',
        },
      },
      {
        say: 'Now backups. Lost files have ended more dissertations than bad data. Follow the 3-2-1 rule.',
        board: {
          title: 'The 3-2-1 backup rule',
          lines: [
            '3 copies of everything',
            'on 2 different kinds of storage',
            '1 copy somewhere else: the cloud or off-site',
            'Name versions by date: ch2_2026-03-06.docx',
          ],
        },
      },
      { say: 'A cloud folder that syncs counts as one copy, not a backup plan. If you delete a file, the sync deletes it everywhere.' },
      {
        lab: {
          title: 'Read the front of a bound dissertation',
          at: 2,
          intro: 'Come to the shelves. Before chapter 1 there are pages most students forget to plan. Let us look at them in order.',
          steps: [
            {
              do: 'Open to the title page',
              see: 'Title, author, the degree, the university and the year, laid out exactly as the school’s guide requires. Format reviewers check this page first.',
            },
            {
              do: 'Turn to the copyright and abstract pages',
              see: 'A copyright notice, then the abstract on its own page within the school’s word limit. Many U.S. schools cap it at about 350 words; check yours.',
            },
            {
              do: 'Find a figure from another author',
              ask: 'Chapter 2 reprints a chart from a published journal article. What did the author most likely need?',
              replies: [
                'Nothing, since dissertations are private',
                'Permission from the publisher, or a careful fair-use judgment, plus a citation',
                'Only to redraw it in a new color',
              ],
              right: 1,
              why: 'Dissertations are published, so reprinted figures need permission or a sound fair-use case. Your library can help. A citation alone is not permission.',
            },
            {
              do: 'Read the last page of the front matter',
              see: 'Lists of tables and figures, numbered to match the chapters. With styles and captions, the software builds these for you.',
            },
          ],
          record: 'List the pages that come before chapter 1, in order.',
          after: 'None of those pages is hard. Each costs a day if you meet it for the first time in the last week.',
        },
      },
      {
        say: 'Then the final submission. Plan each step on your calendar.',
        board: {
          title: 'The final submission',
          lines: [
            'A format review by the graduate school',
            'Permissions for any reprinted figures',
            'Signed approval from your committee',
            'Deposit the file, and choose any embargo',
          ],
        },
      },
      { say: 'At many U.S. schools the final file is deposited with ProQuest and the university library, and anyone can read it.' },
      { say: 'You may be offered an embargo, a delay before the public sees it, for example while you publish chapters or apply for a patent. Ask your advisor.' },
      {
        solve: {
          title: 'Trim the abstract',
          prompt: 'Your school’s abstract limit is 350 words. Your draft is 412 words. What percent of the draft must you cut, to the nearest whole percent?',
          answer: 15,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'Words to cut: 412 − 350.',
            '62 ÷ 412, times 100.',
          ],
          solution: '412 − 350 = 62 words. 62 ÷ 412 = 0.150, about 15% of the draft.',
          after: 'Fifteen percent: about one sentence in seven. Cut the background first and keep the finding.',
        },
      },
      { say: 'One more: get an ORCID iD. It is a free number that links your name to your work, so your papers follow you whatever your name or job.' },
      {
        check: {
          ask: 'All your files sync to one cloud folder. Is that a full backup plan?',
          replies: [
            'Yes; the cloud never loses files',
            'Yes, if the folder is large enough',
            'No; a deletion or a corrupted file syncs everywhere, so keep separate copies too',
            'No; cloud storage is not allowed for research',
          ],
          right: 2,
          why: 'Sync copies mistakes as faithfully as work. Keep a separate copy on another device, with dated versions, as the 3-2-1 rule says.',
        },
      },
      {
        note: {
          prompt: 'Write your own setup: your reference manager, your style guide, where your 3 copies live, and where your school’s format guide is.',
          example: 'Zotero; APA 7th edition; laptop, an external drive, and the university cloud; format guide saved from the graduate school website.',
        },
      },
      { pause: PAUSE },
      { say: 'Next: telling the world. Turning chapters into articles, answering reviewers, and explaining your work to people outside your field.' },
    ],
    recap: [
      'Set up a reference manager, a style guide and your school’s template on day one, not in the last week.',
      'Use heading styles and captions so contents, lists and numbers update themselves.',
      'Back up by the 3-2-1 rule. A syncing folder alone is not a backup.',
      'Plan the front matter, permissions for others’ figures, and whether you need an embargo before the deadline.',
    ],
    words: [
      { term: 'style guide', means: 'a rulebook for citations and formatting, such as APA or Chicago' },
      { term: 'front matter', means: 'the pages before chapter 1: title, abstract, contents, lists' },
      { term: '3-2-1 rule', means: 'three copies, on two kinds of storage, one kept somewhere else' },
      { term: 'embargo', means: 'a delay before a finished dissertation is made public' },
      { term: 'fair use', means: 'a U.S. legal rule allowing limited use of copyrighted work without permission in some cases' },
      { term: 'ORCID iD', means: 'a free, permanent number that links a researcher to their work' },
    ],
    homework: {
      deed: 'Set up a reference manager and a 3-2-1 backup for your writing',
      how: 'Install a free reference manager (Zotero works) and add the five sources from your Lesson 6 matrix. Pick your style guide and set the manager to it. Then set up three copies of your writing folder: your computer, a second device or drive, and a cloud folder. Write the plan in one line and save it with today’s date.',
      link: 'https://www.zotero.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'grad604-12',
    title: 'On the job: publishing and telling people',
    minutes: 13,
    goals: [
      'Turn a chapter into a journal article and answer reviewers',
      'Choose between a book-style and an article-based dissertation',
      'Explain your work in plain language to people outside your field',
    ],
    steps: [
      {
        say: 'A dissertation on a shelf helps no one. Today: how the work gets out, to other researchers and to everyone else.',
        board: {
          title: 'Lesson 12: Publishing and Telling People',
          lines: [
            'Chapters become articles',
            'Reviewers get a polite, complete answer',
            'Everyone else gets plain language',
          ],
        },
      },
      {
        say: 'There are two common shapes. Ask your program which it allows.',
        board: {
          title: 'Two shapes of dissertation',
          lines: [
            'Monograph: one long book, chapter by chapter',
            'Article-based: three or so papers, with an intro',
            'and a conclusion tying them together',
            'Check your program’s rules and your field’s habit',
          ],
        },
      },
      { say: 'Either way, most researchers turn chapters into articles. An article is shorter, sharper, and written for one journal’s readers.' },
      { say: 'Choose the journal first, then read its author guidelines: word limit, structure, citation style. Write to fit them, not the other way round.' },
      {
        check: {
          ask: 'Your chapter is 15,000 words. The journal you want takes 8,000. What is the best approach?',
          replies: [
            'Send the full chapter and let the editor cut it',
            'Shrink the font',
            'Cut it to one clear claim, a short review and the key results, within the limit',
            'Split it into two articles without changing anything',
          ],
          right: 2,
          why: 'An article makes one point well. Trimming the review and side findings to fit the guidelines is normal; editors often reject what ignores the limits.',
        },
      },
      {
        say: 'Peer review usually ends in one of four decisions.',
        board: {
          title: 'Peer review decisions',
          lines: [
            'Accept: rare on the first try',
            'Minor revisions: small fixes, then likely accepted',
            'Major revisions: real work, but a door left open',
            'Reject: try another journal, using what you learned',
          ],
        },
      },
      { say: 'Major revisions is good news, though it rarely feels it. You answer with a response letter, the same table you practiced in Lesson 8.' },
      { say: 'Thank the reviewers, answer every point in order, say what changed and where, and disagree politely with evidence when you must.' },
      { say: 'Before or alongside a journal, many fields share a preprint, a public early version, on a server such as arXiv. Check the journal’s policy first.' },
      {
        say: 'Now the public. A plain-language summary uses no jargon and fits in a short paragraph.',
        board: {
          title: 'A plain-language summary',
          lines: [
            'What problem, in everyday words',
            'What you did, in one sentence',
            'What you found, with one number',
            'Why it matters to the reader',
          ],
        },
      },
      {
        code: {
          title: 'Say it in plain language',
          kind: 'write',
          prompt: 'Rewrite the jargon-heavy abstract line below as a plain-language summary for a parent. Three or four sentences: the problem, what was done, the finding with a number, and why it matters.',
          starter: 'This study operationalized post-encoding sleep via a quasi-experimental design to examine consolidation effects on declarative memory in a kindergarten sample.',
          tests: [
            { name: 'No jargon words', lacks: 'operationaliz|quasi|consolidation|declarative|encoding', flags: 'i' },
            { name: 'Mentions children or kids', uses: 'child|children|kid|kindergart', flags: 'i' },
            { name: 'Mentions naps or sleep', uses: 'nap|sleep', flags: 'i' },
            { name: 'Gives a number', uses: '\\d' },
            { name: 'Three or four sentences', sentences: [3, 4] },
            { name: 'Between 40 and 100 words', words: [40, 100] },
          ],
          hints: [
            'Start with the problem a parent would recognize: young children forget lessons.',
            'Then: “We had some kindergartners nap after a lesson…”, the finding with a number, and why it matters for schools.',
          ],
          solution: 'Young children often forget what they learn in the morning. We let some kindergartners nap after a lesson and kept others awake, then tested what they remembered. The children who napped remembered about 10 percent more. A short nap at school may help small children keep what they learn.',
          review: 'Could a parent with no science background understand every word? Is the finding given as a number?',
          after: 'Any parent could read that. Your committee will be impressed too; clear is never too simple.',
        },
      },
      { say: 'Many universities run a Three Minute Thesis contest: your whole dissertation, one slide, three minutes. It is fine practice for interviews.' },
      {
        check: {
          ask: 'A journal returns your paper with “major revisions.” What does that usually mean?',
          replies: [
            'The paper is rejected',
            'Real changes are needed, but the journal is open to a revised version',
            'It will be published as it is',
            'You must start a new paper',
          ],
          right: 1,
          why: 'Major revisions leaves the door open. Answer every point in a response letter and resubmit; many papers are accepted this way.',
        },
      },
      { say: 'When you talk to a reporter, a family member or a hiring manager, start with why it matters to them. Details come only if they ask.' },
      {
        explain: {
          ask: 'Explain how turning a dissertation chapter into a journal article differs from the chapter itself.',
          look: ['shorter', 'journal', 'guidelines', 'one', 'reviewers'],
          model: 'An article is shorter and written for one journal’s readers and rules. It makes one clear claim, trims the review, and then goes through peer review, where I answer the reviewers point by point.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends Unit 3. In Unit 4 you carry one real project through four lessons, start to finish: your own research proposal.' },
    ],
    recap: [
      'Dissertations are a monograph or a set of articles with an intro and conclusion. Check your program’s rules.',
      'To publish a chapter, pick the journal first and write to its guidelines: one claim, within the limit.',
      'Answer reviewers with a polite, complete response letter: every point, what changed and where.',
      'A plain-language summary uses everyday words and one number, so anyone can see why the work matters.',
    ],
    words: [
      { term: 'monograph', means: 'a dissertation written as one long book, chapter by chapter' },
      { term: 'article-based dissertation', means: 'a dissertation made of several journal papers with an introduction and conclusion' },
      { term: 'peer review', means: 'the review of a paper by experts in the field before a journal publishes it' },
      { term: 'response letter', means: 'the author’s point-by-point answer to reviewers’ comments' },
      { term: 'preprint', means: 'a public early version of a paper before or during peer review' },
      { term: 'plain-language summary', means: 'a short description of research in everyday words for non-experts' },
    ],
    homework: {
      deed: 'Write a plain-language summary of a study and have a non-expert read it',
      how: 'Pick your own project or a published study in your field. Write a summary of four sentences in everyday words: problem, what was done, the finding with a number, why it matters. Give it to someone outside your field and ask them to say it back. Fix any word they stumbled on and save the final version.',
    },
  },
  // ═════════════════════════════════════════════ Unit 4 · Your Project (13–16)
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'grad604-13',
    title: 'Your project: plan the proposal',
    minutes: 13,
    goals: [
      'Choose a real question for a full research proposal of your own',
      'Set a word budget and an outline for every section',
      'Build a dated plan with milestones and a reader lined up',
    ],
    steps: [
      {
        say: 'Unit 4 is one project, carried through four lessons: a full research proposal of your own, about 3,000 words, on a question you care about.',
        board: {
          title: 'Lesson 13: Plan Your Proposal',
          lines: [
            'Project: a 3,000-word research proposal',
            '13 plan · 14 draft · 15 check and improve · 16 finish and show',
            'It is yours to keep, and to show',
          ],
        },
      },
      { say: 'It is the same document a doctoral student hands a committee, and the same skill a grant writer, analyst or policy officer uses at work.' },
      { say: 'Choose your question from real life: your job, your studies, your town. A question you are curious about will carry you through four lessons.' },
      {
        say: 'Run it through what you practiced in Unit 2.',
        board: {
          title: 'Is this question ready?',
          lines: [
            'Passes the five tests from Lesson 1',
            'Has none of the five faults from Lesson 5',
            'Every sub-question has data in the alignment table',
            'You could do it, with the time and money you have',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best question for your Unit 4 project?',
          replies: [
            'How can cities be made better?',
            'Does a reminder text cut missed appointments at one community clinic over three months?',
            'Why is the economy the way it is?',
            'How does social media ruin focus and sleep?',
          ],
          right: 1,
          why: 'It is neutral, single, and names a group, a place, a time and a measurable outcome. The others are huge, vague, or assume their answer.',
        },
      },
      {
        say: 'Next, the outline. These are the sections of the proposal you will write.',
        board: {
          title: 'Your proposal’s sections',
          lines: [
            'Introduction: the problem, the gap, the question',
            'Literature review: the funnel to your gap',
            'Method: who, what, how, and the ethics',
            'Timeline and significance',
            'References',
          ],
        },
      },
      { say: 'References do not count toward the budget. Neither does the title page or the abstract, which you will write in Lesson 16.' },
      { say: 'Give each section a word budget. A budget keeps one section from swallowing the rest, which is the commonest way proposals go wrong.' },
      {
        solve: {
          title: 'The review’s word budget',
          prompt: 'Your proposal is 3,000 words. You give the introduction 15%, the literature review 35%, the method 30% and the timeline and significance 20%. How many words is the literature review?',
          answer: 1050,
          unit: 'words',
          hints: [
            'The review gets 35% of 3,000.',
            '0.35 × 3,000.',
          ],
          solution: '0.35 × 3,000 = 1,050 words for the literature review. The others: 450, 900 and 600. Together, 3,000.',
          after: 'Write the budget at the top of each section. When you pass it, you know to cut, not to keep going.',
        },
      },
      { say: 'Now the dates. Count backward from when you want it finished, as in Lesson 1, and give each step a day.' },
      {
        say: 'A plan you can keep has milestones you can see.',
        board: {
          title: 'Milestones for the project',
          lines: [
            'Day 1: question, outline, budget, search log begun',
            'Week 1: sources found and a synthesis matrix',
            'Week 2: full rough draft',
            'Week 3: a reader’s comments, and revision',
            'Week 4: final copy and a 10-minute talk',
          ],
        },
      },
      { say: 'Line up your reader now: a classmate, mentor, colleague or friend who will read the draft in Week 3. Ask today, and give them the date.' },
      {
        check: {
          ask: 'Why ask your reader now instead of when the draft is done?',
          replies: [
            'Readers prefer surprises',
            'So the reading is in their calendar and your deadline is real',
            'Because they must write part of it',
            'It does not matter when you ask',
          ],
          right: 1,
          why: 'A promised reader turns a private plan into a commitment, and busy people say yes more easily to a date weeks ahead than to “tomorrow.”',
        },
      },
      {
        code: {
          title: 'The project charter',
          kind: 'write',
          prompt: 'Write a short charter for your project: your question, why it matters, what you will hand in, who will read it, and by when. Three to five sentences.',
          starter: 'I will write something about my topic.',
          tests: [
            { name: 'States a question', uses: '\\?' },
            { name: 'Says why it matters', uses: '\\b(matters|because|important|help|helps)\\b', flags: 'i' },
            { name: 'Names the proposal and its size', uses: 'proposal', flags: 'i' },
            { name: 'Names a reader', uses: '\\b(read|reader|reads|review|reviews)\\b', flags: 'i' },
            { name: 'Gives a date', uses: '\\b(January|February|March|April|May|June|July|August|September|October|November|December|week|weeks)\\b', flags: 'i' },
            { name: 'Three to five sentences', sentences: [3, 5] },
          ],
          hints: [
            'Start with the question itself, ending in a question mark.',
            'Then: why it matters, “a 3,000-word proposal,” who will read it, and the date you finish.',
          ],
          solution: 'My question is: does a reminder text cut missed appointments at our community clinic over three months? It matters because each missed visit wastes a slot another patient needed. I will write a 3,000-word research proposal with a method and timeline. My manager has agreed to read the draft in week three. I will finish it by March 27.',
          review: 'Is the question small and neutral? Is the deliverable and the date specific enough to be checked?',
          after: 'That is a plan someone else could hold you to. Pin it where you work.',
        },
      },
      {
        note: {
          prompt: 'Write your question, your word budget for each section, and the dates of your five milestones.',
          example: 'Question: reminder texts and missed visits. Intro 450, review 1,050, method 900, timeline 600. Finish March 27.',
        },
      },
      { pause: PAUSE },
      { say: 'Keep the plan in one document with the draft. You will add to it in each lesson, and by Lesson 16 it will tell the story of the project.' },
      { say: 'Your homework is this plan, done in real life. Next lesson, we draft.' },
    ],
    recap: [
      'Your project is a 3,000-word research proposal on a real question you care about, carried through four lessons.',
      'Check the question with the five tests and the five faults, and fill the alignment table.',
      'Give every section a word budget and every step a date, and line up a reader for Week 3 now.',
    ],
    words: [
      { term: 'project charter', means: 'a short statement of a project’s aim, deliverable, people and deadline' },
      { term: 'word budget', means: 'the number of words planned for each section of a document' },
      { term: 'milestone', means: 'a dated point in a plan where a visible piece of work is finished' },
      { term: 'deliverable', means: 'the finished thing a project hands over' },
    ],
    homework: {
      deed: 'Write your proposal’s charter, outline, word budget and dated milestones',
      how: 'Choose your question and test it against the five tests and five faults. In one document, write the charter (three to five sentences), the outline with a word budget per section, and five dated milestones. Ask one person to be your reader in Week 3 and send them the date. Save the document as the first page of your project.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'grad604-14',
    title: 'Your project: draft it',
    minutes: 12,
    goals: [
      'Write a full rough draft in short, protected sessions',
      'Draft the method section first and clearly',
      'Keep moving with placeholders instead of stopping to polish',
    ],
    steps: [
      {
        say: 'Today you draft. Not well; all the way through. Your plan from Lesson 13 is the map, and the rough draft is the trip.',
        board: {
          title: 'Lesson 14: Draft Your Proposal',
          lines: [
            'Short, protected writing sessions',
            'Method first: it is the clearest part',
            'Placeholders, not perfection',
          ],
        },
      },
      { say: 'Remember Nasser’s line: a bad page can be improved, a blank one cannot. Today, every page you write counts, however rough.' },
      {
        say: 'Write in sessions you protect like meetings.',
        board: {
          title: 'A writing session',
          lines: [
            'Same time each day, 45 to 90 minutes',
            'Phone in another room, notifications off',
            'Start where you stopped: leave a note for tomorrow',
            'Log the words at the end',
          ],
        },
      },
      {
        solve: {
          title: 'How many sessions?',
          prompt: 'Your proposal is 3,000 words. In a 45-minute session you write about 350 words of rough draft. How many sessions do you need to finish the draft? (Whole sessions.)',
          answer: 9,
          unit: 'sessions',
          hints: [
            '3,000 ÷ 350 is between 8 and 9.',
            'You cannot do part of a session: round up.',
          ],
          solution: '3,000 ÷ 350 ≈ 8.6. Eight sessions leave words unwritten, so you need 9 sessions.',
          after: 'Nine sessions: under two weeks of weekdays. That fits the plan you made.',
        },
      },
      { say: 'Count your sessions before you start, so you know the draft fits the weeks you planned in Lesson 13.' },
      { say: 'Draft the method first. You know what you plan to do, so it is the easiest section to write, and everything else depends on it.' },
      { say: 'Then the literature review from your synthesis matrix, one theme a paragraph. Then the introduction, last of the big parts.' },
      {
        check: {
          ask: 'Why do many researchers write the introduction near the end?',
          replies: [
            'Because it is the least important part',
            'Because only then do they know exactly what it is introducing',
            'Because introductions are short',
            'Because the committee reads it last',
          ],
          right: 1,
          why: 'An introduction promises what the document delivers. Written first, it often promises something the draft never does, and has to be rewritten anyway.',
        },
      },
      {
        say: 'When you hit something you don’t know, mark it and move on.',
        board: {
          title: 'Placeholders keep you moving',
          lines: [
            '[CITE] where a source is needed',
            '[CHECK] for a fact or number to confirm',
            '[TK] for something still to come',
            'Search for the brackets later, all at once',
          ],
        },
      },
      {
        code: {
          title: 'Draft your method paragraph',
          kind: 'write',
          prompt: 'Draft the first paragraph of a method section for the clinic study (or your own): who takes part, what is measured, how, and over what time. Rough is fine. Four to six sentences.',
          starter: 'We will do a study.',
          tests: [
            { name: 'Says who takes part', uses: '\\b(participants|patients|students|people|teachers|nurses|customers|employees)\\b', flags: 'i' },
            { name: 'Says what is measured', uses: '\\b(measure|measured|record|recorded|count|counted|survey|score|scores|rate)\\b', flags: 'i' },
            { name: 'Gives a number', uses: '\\d' },
            { name: 'Gives a time span', uses: '\\b(weeks?|months?|days?|years?|semester)\\b', flags: 'i' },
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Between 60 and 160 words', words: [60, 160] },
          ],
          hints: [
            'Start with who: “Participants will be adult patients with an appointment at…”',
            'Then what you measure, how you get it (clinic records, a survey), how many people, and how long.',
          ],
          solution: 'Participants will be adult patients with a scheduled visit at one community clinic. For three months, half of the appointment days will be chosen by lottery to send a reminder text the day before. The clinic’s records will be used to count missed appointments on reminder days and on other days. We expect about 1,200 appointments in that time. I will compare the missed-visit rate between the two kinds of days.',
          review: 'Could another researcher repeat it from this paragraph? Is each choice clear, even if the prose is rough?',
          after: 'Rough and repeatable. You can polish sentences later; you can’t polish a method that isn’t written.',
        },
      },
      { say: 'Notice the ethics in that method: clinic records are private data. Your proposal must say how they are protected, and that an IRB will review it.' },
      { say: 'Write the timeline and significance from your milestones. Say plainly who would use the answer, and how.' },
      { say: 'Track your progress in a simple log: date, minutes, words. Seeing the line climb is the best motivation there is.' },
      {
        check: {
          ask: 'Halfway through, you dislike your review’s first paragraph. What should you do today?',
          replies: [
            'Rewrite it until it is perfect',
            'Leave a [REVISE] note and keep drafting the next section',
            'Start the whole proposal over',
            'Stop for a week to think',
          ],
          right: 1,
          why: 'Revising before the draft is whole wastes effort on what may move or vanish. A note keeps the thought; the momentum keeps the project alive.',
        },
      },
      {
        say: 'Before you stop each day, do three things.',
        board: {
          title: 'End every session the same way',
          lines: [
            'Log the date, minutes and words',
            'Write one line: where to start tomorrow',
            'Save, and let the backup run',
          ],
        },
      },
      {
        explain: {
          ask: 'Explain why you would draft the method first and use placeholders while drafting.',
          look: ['method', 'clearest', 'placeholder', 'moving', 'later'],
          model: 'The method is the part I know best, so it is the easiest to write and the rest depends on it. Placeholders mark what I still need, so I keep moving and fix those later, all at once.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework is the draft itself. Next lesson, a reader sees it, and we check and improve it.' },
    ],
    recap: [
      'Draft in short protected sessions at the same time each day, and log the words.',
      'Write the method first, then the review from your matrix, and the introduction last.',
      'Use placeholders like [CITE] and [CHECK] and keep moving. Revise only when the draft is whole.',
    ],
    words: [
      { term: 'rough draft', means: 'a complete first version written for content, not polish' },
      { term: 'writing session', means: 'a set, protected block of time used only for writing' },
      { term: 'placeholder', means: 'a marked gap such as [CITE] to fill in after drafting' },
      { term: 'writing log', means: 'a simple record of date, time spent and words written' },
    ],
    homework: {
      deed: 'Write the full rough draft of your proposal, logging each session',
      how: 'Over the coming days, hold 45- to 90-minute writing sessions at a set time. Draft the method first, then the review, timeline and significance, then the introduction. Mark gaps with [CITE] and [CHECK]. Keep a log of date, minutes and words. Finish when every section has rough text, and save it with the date.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'grad604-15',
    title: 'Your project: check and improve',
    minutes: 13,
    goals: [
      'Get useful feedback from a reader with focused questions',
      'Check your own draft against a rubric and the alignment table',
      'Plan and carry out a revision from big to small',
    ],
    steps: [
      {
        say: 'Your draft is whole. Today it gets better: a reader’s eyes, your own checks, and a revision from the top down.',
        board: {
          title: 'Lesson 15: Check and Improve',
          lines: [
            'Ask a reader three focused questions',
            'Score it yourself with a rubric',
            'Revise big to small',
          ],
        },
      },
      { say: '“Any thoughts?” gets you “looks good.” Focused questions get you useful answers. Send your reader these with the draft.' },
      {
        say: 'Three questions for your reader.',
        board: {
          title: 'Questions for a reader',
          lines: [
            'In one sentence, what is my question?',
            'Where did you get lost or stop reading closely?',
            'What is the weakest part of my plan?',
          ],
        },
      },
      {
        check: {
          ask: 'Your reader says your question back wrong. What does that tell you?',
          replies: [
            'The reader was not paying attention',
            'The question is not yet clear on the page; make it plainer and more visible',
            'Nothing; readers often misread',
            'The method is wrong',
          ],
          right: 1,
          why: 'If a careful reader cannot say your question back, a committee may not either. Put it in one sentence, set it apart, and repeat it where the method begins.',
        },
      },
      { say: 'Give your reader a week, and ask for honesty. Tell them you would rather hear the hard part from them than from a committee.' },
      {
        check: {
          ask: 'Your reader says the plan is “great” with no other comment. What is the best next step?',
          replies: [
            'Take it as finished',
            'Thank them and ask the three questions again, one at a time',
            'Find a reader who will praise it more',
            'Skip revision',
          ],
          right: 1,
          why: 'Praise alone is kind but gives you nothing to fix. Specific questions, asked one at a time, usually draw out the useful part.',
        },
      },
      { say: 'While you wait for your reader, check the draft yourself. Use a rubric: the same scorecard a committee would use, so nothing surprises you.' },
      {
        say: 'Score each line from 1 to 3.',
        board: {
          title: 'A proposal rubric',
          lines: [
            'The question: clear, neutral, doable, new',
            'The review: by theme, fair, ends at the gap',
            'The method: repeatable, threats named, ethics planned',
            'Alignment: every question has data and analysis',
            'Timeline: dated, with slack',
          ],
        },
      },
      {
        solve: {
          title: 'Your rubric score',
          prompt: 'You score your draft 3 on the question, 2 on the review, 2 on the method, 3 on alignment and 1 on the timeline. Each line is out of 3. What percent of the full score is that, to the nearest whole percent?',
          answer: 73,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'Add your scores: 3 + 2 + 2 + 3 + 1. The full score is 5 × 3.',
            '11 out of 15, times 100.',
          ],
          solution: '3 + 2 + 2 + 3 + 1 = 11. The full score is 15. 11 ÷ 15 = 0.733, about 73%.',
          after: 'The number matters less than the 1. The timeline is where to start.',
        },
      },
      {
        lab: {
          title: 'A mock committee read at the round table',
          at: 1,
          intro: 'Come to the round table. Nasser has read an imagined student’s proposal as a committee member would. Let us go through his notes together.',
          steps: [
            {
              do: 'Read his first note',
              see: '“The question appears on page 4. I wanted it on page 1.” A committee reads from the top; the question belongs in the first paragraph.',
            },
            {
              do: 'Read his note on the review',
              ask: 'He writes: “Every paragraph starts with an author’s name.” What revision fixes this?',
              replies: [
                'Add more authors',
                'Rewrite each paragraph to open with a claim, grouping studies by theme',
                'Remove the citations',
              ],
              right: 1,
              why: 'That is the list-not-argument mistake from Lesson 6. A claim first, with the studies behind it, turns a list into a review.',
            },
            {
              do: 'Read his note on the method',
              see: '“Who drops out, and what then?” The method never planned for attrition. One sentence and a bigger starting number, as in Lesson 7, answers him.',
            },
            {
              do: 'Decide the order of fixes',
              ask: 'There are notes on the question’s place, the review, the method and two typos. What do you fix first?',
              replies: [
                'The typos, since they are quickest',
                'The question’s place and the review’s structure',
                'Whatever is on the last page',
              ],
              right: 1,
              why: 'Revise from big to small. Structure first; typos last, or you may polish sentences you later cut.',
            },
          ],
          record: 'Write the three biggest changes your own draft needs, in the order you will make them.',
          after: 'That is how committees read. Now you can read your own draft the same way.',
        },
      },
      {
        say: 'Next, run your Unit 2 checks on the whole draft.',
        board: {
          title: 'Your own checks',
          lines: [
            'The alignment table: no empty cells',
            'A reverse outline: one claim a paragraph',
            'Every [CITE] and [CHECK] filled',
            'A read aloud, start to finish',
          ],
        },
      },
      { say: 'Then write a revision memo: a short table of what you will change, in order, big to small. It is Lesson 8’s response table, aimed at yourself.' },
      {
        code: {
          title: 'The revision memo',
          kind: 'write',
          prompt: 'Write a short revision memo for your draft: at least three changes, numbered, in order from biggest to smallest, each saying what and where.',
          starter: 'fix stuff',
          tests: [
            { name: 'At least three numbered changes', count: '(^|\\n)\\s*\\d[.)]', min: 3 },
            { name: 'Says where (section, page or paragraph)', uses: 'section|page|paragraph|introduction|review|method|timeline', flags: 'i' },
            { name: 'Uses change words', uses: '\\b(move|rewrite|add|cut|fix|replace|shorten)\\b', flags: 'i' },
            { name: 'Between 30 and 140 words', words: [30, 140] },
          ],
          hints: [
            'Number each line: 1. 2. 3. Put structural changes first.',
            'For example: “1. Move the question to the first paragraph of the introduction.” End with small things like typos.',
          ],
          solution: '1. Move the research question to the first paragraph of the introduction.\n2. Rewrite each review paragraph to open with a claim, grouping studies by theme.\n3. Add a sentence to the method on expected dropouts, and raise the starting number.\n4. Add a spare week to the timeline.\n5. Fix the two typos on page 6.',
          review: 'Are the changes specific enough to act on, and ordered from structure down to polish?',
          after: 'Five lines, and you know exactly what the next three sessions are for.',
        },
      },
      { say: 'Work through the memo in order, one item a session if you need to, and tick each line off as it is done.' },
      { say: 'When the reader’s comments come in, add them to the memo. Thank your reader, and tell them one thing you changed because of them.' },
      {
        note: {
          prompt: 'Write the weakest line of your rubric and the first change you will make because of it.',
          example: 'Timeline scored 1: no slack. I will add one spare week before the final copy.',
        },
      },
      { pause: PAUSE },
      { say: 'Save the first draft and the revised one side by side. The difference between them is the best record of what you learned.' },
      { say: 'Your homework is this revision, done in real life. Next lesson, we finish the proposal and show it.' },
    ],
    recap: [
      'Give your reader three focused questions: say my question back, where did you get lost, what is weakest?',
      'Score your own draft with a rubric so the committee’s view never surprises you.',
      'Write a revision memo and revise from big to small: structure first, typos last.',
    ],
    words: [
      { term: 'rubric', means: 'a scorecard listing what good work looks like, used to judge it' },
      { term: 'revision memo', means: 'a numbered list of planned changes, ordered from biggest to smallest' },
      { term: 'focused feedback', means: 'answers to specific questions about a draft, rather than general impressions' },
      { term: 'mock committee', means: 'colleagues who read or question your work the way a real committee would' },
    ],
    homework: {
      deed: 'Get a reader’s feedback, score your draft and revise it from a memo',
      how: 'Send your draft to your reader with the three questions. Score it yourself on the five-line rubric. Write a revision memo of at least three numbered changes, biggest first, adding the reader’s points when they arrive. Make the changes, save the revised version beside the first, and thank your reader with one thing you changed.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'grad604-16',
    title: 'Your project: finish and show it',
    minutes: 13,
    goals: [
      'Finish the proposal: a final check, the format and an abstract',
      'Present it in a 10-minute talk to real listeners',
      'Describe it on a résumé, in a portfolio and in an interview',
    ],
    steps: [
      {
        say: 'The last lesson of the class. Today your proposal is finished, shown to people, and put to work for your future.',
        board: {
          title: 'Lesson 16: Finish and Show It',
          lines: [
            'Final checks, format and abstract',
            'A 10-minute talk',
            'Your résumé line and your interview answer',
          ],
        },
      },
      {
        say: 'First the finish. Run these in order, once.',
        board: {
          title: 'Finishing checklist',
          lines: [
            'Search for every [CITE], [CHECK] and [TK]: none left',
            'Every citation in the references, and back',
            'Headings with styles; a title page',
            'An abstract on top: question, method, expected finding',
            'Proofread aloud, or have the computer read it to you',
          ],
        },
      },
      { say: 'A proposal has no results yet, so its abstract says what you expect to find and why it would matter. Keep it near 150 words.' },
      {
        check: {
          ask: 'What is different about a proposal’s abstract compared with a finished dissertation’s?',
          replies: [
            'It has no method',
            'It gives the expected finding and its importance, since there are no results yet',
            'It must be over 1,000 words',
            'It lists every source',
          ],
          right: 1,
          why: 'A proposal is a plan, so its abstract states the question, the method, what you expect and why it matters. The dissertation’s gives the real result.',
        },
      },
      { say: 'Now show it. You learned to present in Teaching & Presenting Your Work. A proposal talk is ten minutes: the question, the gap, the plan.' },
      {
        say: 'A ten-minute proposal talk.',
        board: {
          title: 'The 10-minute talk',
          lines: [
            'The problem, with one example people feel',
            'The gap and the question',
            'The method, as a picture or a timeline',
            'What you expect, and why it matters',
            'Then questions',
          ],
        },
      },
      {
        solve: {
          title: 'How many content slides?',
          prompt: 'You have a 15-minute slot and must leave 5 minutes for questions. You plan about 1 minute a slide, with one title slide that you won’t count as speaking time. How many content slides should you make?',
          answer: 10,
          unit: 'slides',
          hints: [
            'Speaking time is 15 − 5 minutes.',
            'At a minute a slide, that is the number of content slides.',
          ],
          solution: '15 − 5 = 10 minutes of speaking. At about 1 minute a slide, 10 content slides, plus the title slide.',
          after: 'Ten slides, ten minutes. Rehearse once with a timer; nearly everyone runs long the first time.',
        },
      },
      { say: 'Put the question on its own slide, in large type. If the audience remembers one thing, it should be that sentence.' },
      { say: 'Give the talk to real people: your reader, a study group, a team at work. Ask them the same three questions you asked about the draft.' },
      { say: 'Then put it to work. A finished proposal is evidence that you can carry a hard project from a question to a plan.' },
      {
        say: 'Here is how to name it.',
        board: {
          title: 'Showing the work',
          lines: [
            'Résumé: one line with the question, the scale, the result',
            'Portfolio: the abstract and a PDF of the proposal',
            'Interview: the problem, what you did, what you learned',
            'Only claim what you did; it is a proposal, not a study',
          ],
        },
      },
      {
        code: {
          title: 'Your résumé line',
          kind: 'write',
          prompt: 'Write one résumé bullet for your proposal. Start with a strong verb, name the question or topic, give a number, and say what it produced. One sentence, 15 to 40 words.',
          starter: 'Did a project for a class.',
          tests: [
            { name: 'Starts with a strong verb', uses: '^\\s*(Designed|Wrote|Developed|Planned|Authored|Led|Proposed|Built|Created)\\b' },
            { name: 'Says it is a proposal', uses: 'proposal', flags: 'i' },
            { name: 'Gives a number', uses: '\\d' },
            { name: 'One sentence', sentences: [1, 1] },
            { name: 'Between 15 and 40 words', words: [15, 40] },
          ],
          hints: [
            'Begin with “Designed” or “Wrote.” Then what: “a 3,000-word research proposal testing…”',
            'Add a number (words, sources, people in the plan) and what came of it: “presented to 8 colleagues.”',
          ],
          solution: 'Designed and wrote a 3,000-word research proposal testing whether reminder texts reduce missed clinic appointments, drawing on 24 studies and presented to 8 colleagues.',
          review: 'Is it honest about being a proposal? Does the number tell a reader the scale of the work?',
          after: 'True, specific and short. A hiring manager can see exactly what you can do.',
        },
      },
      {
        check: {
          ask: 'In an interview you are asked about your proposal. Which answer is best?',
          replies: [
            'Say you proved reminder texts work',
            'Describe the problem, how you planned to test it, and one thing you learned about research',
            'Say it was only a class assignment',
            'Read the abstract word for word',
          ],
          right: 1,
          why: 'It is honest about what was done and shows how you think. Claiming results you don’t have can be checked, and undercuts the real work.',
        },
      },
      { say: 'Keep your proposal’s PDF, the abstract, the slides and your log in one folder. That folder is your portfolio entry.' },
      { say: 'What to learn next: a statistics or qualitative methods course for your field, and your school’s IRB training. Then, if you can, run the study.' },
      {
        explain: {
          ask: 'Explain what your finished proposal shows an employer or a committee about you.',
          look: ['question', 'plan', 'finish', 'feedback', 'evidence'],
          model: 'It shows I can turn a real problem into a clear question, plan how to answer it honestly, take feedback, and finish a long piece of work on a deadline.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the class. You have walked the whole road, from a question to a defense, and built a real proposal on the way. Well done.' },
    ],
    recap: [
      'Finish with a checklist: no placeholders, every citation matched, styles, an abstract, proofread aloud.',
      'A proposal’s abstract gives the question, the method, the expected finding and why it matters.',
      'Give a 10-minute talk: problem, gap and question, method, what you expect. Then take questions.',
      'Show it honestly: a résumé line with a number, a portfolio PDF, and an interview story of what you learned.',
    ],
    words: [
      { term: 'proofreading', means: 'the last check for typos and small errors, done after revision' },
      { term: 'portfolio', means: 'a collection of your finished work that you show to employers or schools' },
      { term: 'résumé bullet', means: 'one line on a résumé describing an achievement, starting with a verb' },
      { term: 'proposal talk', means: 'a short presentation of a research plan to an audience or committee' },
    ],
    homework: {
      deed: 'Finish your proposal, give a 10-minute talk on it, and write your résumé line',
      how: 'Run the finishing checklist and add a 150-word abstract. Save the final proposal as a PDF. Make about ten slides and give the talk to at least two people, in person or on a video call, with a timer. Write one résumé bullet and a three-sentence interview answer about it, and keep all of it together in your portfolio.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which is a research question of the right size for one dissertation?',
    replies: [
      'Why do people disagree about politics?',
      'Does a weekly peer-tutoring program raise algebra grades for ninth graders in one school district?',
      'What makes a good school?',
      'How does technology change society?',
    ],
    right: 1,
    why: 'It names a program, a group, a place and a measurable outcome. The others are topics in the form of questions, far too big for one project.',
  },
  {
    ask: 'What does a gap statement do?',
    replies: [
      'Says what is known, what is not known, and why that matters',
      'Lists every study ever done on the topic',
      'Describes the method in detail',
      'Thanks the committee',
    ],
    right: 0,
    why: 'It shows the question is original by locating exactly what earlier work leaves out, and why filling it helps someone.',
  },
  {
    ask: 'You have 30 months. The proposal and ethics approval take 5, data collection 9, literature work 4, and revisions with the defense 4. How many months remain for analysis and drafting?',
    replies: ['6', '7', '8', '9'],
    right: 2,
    why: '5 + 9 + 4 + 4 = 22 months planned. 30 − 22 = 8 months for analysis and drafting.',
  },
  {
    ask: 'Which sentence best belongs in a literature review?',
    replies: [
      'Smith studied 50 people. Jones studied 200 people.',
      'There is a great deal of research on this topic.',
      'Studies of this kind are important.',
      'Smith and Jones agree that early reading help pays off, but neither followed children past second grade.',
    ],
    right: 3,
    why: 'It makes a claim from two sources, compares them, and points toward a gap. The others list, or say nothing a reader can use.',
  },
  {
    ask: 'Why must a method section be detailed enough for a stranger to repeat the study?',
    replies: [
      'So the committee can steal your design',
      'To make the chapter longer',
      'So readers can judge the work and others can check or build on it',
      'Because schools require a minimum page count',
    ],
    right: 2,
    why: 'Science and scholarship depend on work that others can examine and repeat. The details also let your committee judge your choices.',
  },
  {
    ask: 'You need 120 completed surveys and expect 20% of those invited to respond. About how many should you invite?',
    replies: ['600', '240', '480', '1,200'],
    right: 0,
    why: '0.20 × n = 120, so n = 120 ÷ 0.20 = 600. Check: 20% of 600 is 120.',
  },
  {
    ask: 'You finished outlining and a stretch of the first draft feels clumsy. What is the best advice?',
    replies: [
      'Stop until you can write it perfectly',
      'Keep drafting and fix it in revision, since a rough page can be improved and a blank one cannot',
      'Delete it and start the chapter again',
      'Ask your advisor to write it',
    ],
    right: 1,
    why: 'Drafting and editing are different jobs. Momentum gets the chapter written; revision, once you can see the whole, makes it good.',
  },
  {
    ask: 'In revision, what do you fix first?',
    replies: [
      'Typos and commas',
      'Sentence rhythm',
      'The citation format',
      'The chapter’s structure and the claim of each paragraph',
    ],
    right: 3,
    why: 'Revise from big to small. Polishing sentences in a paragraph you may cut or move is wasted effort, so settle structure first.',
  },
  {
    ask: 'What must an abstract do?',
    replies: [
      'Promise that the results will be discussed in later chapters',
      'Stand on its own, giving the question, method, main finding and what it means',
      'Review earlier studies in detail so readers have background',
      'List each chapter in order',
    ],
    right: 1,
    why: 'Many readers see only the abstract, so it has to carry the whole project, including the result. Promising results later hides the one thing they came for.',
  },
  {
    ask: 'At your defense a committee member asks about a paper you haven’t read. What is the best answer?',
    replies: [
      'Say you know it well and talk around it',
      'Say it is not relevant',
      'Say you haven’t read it, say what you expect it shows and why, and offer to read it',
      'Ask the member to move on to another question',
    ],
    right: 2,
    why: 'Honesty with reasoning earns respect and shows how you think. Bluffing can be caught and weakens trust in your other answers.',
  },
  {
    ask: 'Which research question has the fault of assuming its answer?',
    replies: [
      'Is weekly tutoring linked to algebra grades for ninth graders in one district?',
      'Does a reminder text change missed appointments at one clinic?',
      'Do nurses on night shifts report less sleep than day-shift nurses at one hospital?',
      'How does screen time damage young children’s speech?',
    ],
    right: 3,
    why: '“Damage” decides the result before any evidence. A neutral question asks whether one thing is linked to another and lets the data answer.',
  },
  {
    ask: 'Your literature search returns too few results. Which change most likely widens it?',
    replies: [
      'Add synonyms joined with OR',
      'Add another term joined with AND',
      'Limit the search to the last two years',
      'Put the whole search string in quotation marks',
    ],
    right: 0,
    why: 'OR lets any of several words count, so more records match. AND, a date limit and quotes around everything all narrow the search.',
  },
  {
    ask: 'You start a study with 300 people and expect to lose 20% by the midpoint and 10% of those left by the end. How many finish?',
    replies: ['210', '240', '216', '270'],
    right: 2,
    why: '300 × 0.80 = 240 at the midpoint. 240 × 0.90 = 216 finish. Losses multiply through each stage; they do not simply add.',
  },
  {
    ask: 'Students who chose a new study program score higher than those who did not. What is the main threat to concluding the program works?',
    replies: [
      'Attrition',
      'Selection: the students who chose it may have differed from the start',
      'Fabrication',
      'Peer review',
    ],
    right: 1,
    why: 'People who choose a program may be more motivated already. Comparing like with like, or assigning by lottery, removes that other explanation.',
  },
  {
    ask: 'What is the main purpose of a pilot study?',
    replies: [
      'To find confusing items, timing and consent problems before the real study',
      'To collect the final data more quickly',
      'To replace ethics approval for small studies',
      'To publish early results before the dissertation',
    ],
    right: 0,
    why: 'A pilot is a rehearsal on a few people. It catches problems while they are cheap to fix, so the real participants get a working study.',
  },
  {
    ask: 'Your advisor disagrees with your plan in a meeting and suggests cutting a study. What should you do right after?',
    replies: [
      'Keep working on all the studies in case the advisor forgets',
      'Ask the rest of the committee to overrule the advisor',
      'Wait for the advisor to write to you',
      'Send a short email recording what was decided, the next step and its date',
    ],
    right: 3,
    why: 'A follow-up email turns a spoken decision into a record both of you can check, and invites a correction if you misheard.',
  },
  {
    ask: 'In the U.S., who decides whether a study with people is exempt from full IRB review?',
    replies: [
      'The researcher, once they have read the rules',
      'The IRB itself, at most universities',
      'The participants, by signing the consent form',
      'The journal that will publish the results',
    ],
    right: 1,
    why: 'At most U.S. schools the IRB makes that decision. Collecting data before it does can leave the data unusable and puts participants at risk.',
  },
  {
    ask: 'A researcher removes data points that spoil a result and does not report it. What is this called?',
    replies: [
      'Data cleaning',
      'Plagiarism',
      'Falsification',
      'Preregistration',
    ],
    right: 2,
    why: 'Changing or leaving out data so the record is untrue is falsification, a form of research misconduct. Removal is only fine for reasons set in advance and reported.',
  },
  {
    ask: 'All your dissertation files sync to one cloud folder. Why is that not a full backup plan?',
    replies: [
      'A deleted or damaged file is synced everywhere; keep separate copies too, as in the 3-2-1 rule',
      'Cloud folders are not allowed for academic work',
      'Syncing makes files too large to open',
      'Universities delete cloud files every semester',
    ],
    right: 0,
    why: 'Sync copies mistakes as faithfully as work. Three copies, on two kinds of storage, with one kept elsewhere, survive a deletion or a dead drive.',
  },
  {
    ask: 'On a résumé, how should you describe a research proposal you wrote but have not yet carried out?',
    replies: [
      'As a finished study with results, since it will be done one day',
      'Leave it off, since only published work counts',
      'As a class assignment, with no details',
      'Honestly, as a proposal, starting with a verb and giving a number for its scale',
    ],
    right: 3,
    why: 'Claim only what you did. A specific, honest line shows real skill, while claimed results can be checked and would undercut the work.',
  },
];
