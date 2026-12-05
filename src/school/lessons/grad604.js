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
          intro: 'Come to the defense table. Nasser will ask the kind of questions a committee asks. Answer as you would for real.',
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
];
