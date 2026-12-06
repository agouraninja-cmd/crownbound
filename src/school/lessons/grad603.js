// GRAD 603 — Teaching & Presenting Your Work. Professor Margit Eszterhazy, the
// Round Room in the Graduate College (stations: the demonstration table, the
// round table, the dissertation shelves; Nasser the doctoral candidate).
// Designing a short lesson from its goals, leading a discussion or a lab,
// giving a conference-style talk, and explaining research to people outside the
// field. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'grad603-1',
    title: 'Learning goals and lesson design',
    minutes: 13,
    goals: [
      'Write a learning goal that says what a student will be able to do',
      'Plan a lesson backward: goal, then evidence, then activities',
      'Fit a lesson into a real class period with time to spare',
    ],
    steps: [
      {
        say: 'Welcome to the Round Room. I’m Professor Eszterhazy. Today you start thinking like a teacher, because sooner or later every scholar becomes one.',
        board: {
          title: 'GRAD 603 · Lesson 1: Lesson Design',
          lines: [
            'A goal says what students will be able to DO',
            'Plan backward: goal → evidence → activities',
            'A plan has to fit the clock',
          ],
        },
      },
      { say: 'Think of the worst lecture you ever sat through. Odds are it was a person pouring out everything they knew, with no plan for what you’d leave with.' },
      { say: 'The cure is to start at the end. Before you plan one minute of class, decide what a student should be able to do when it’s over.' },
      {
        say: 'Here is the difference between a goal you can use and one you can’t.',
        board: {
          title: 'Weak goals and strong goals',
          lines: [
            'Weak: “Students will understand photosynthesis.”',
            'Strong: “Students will be able to draw the process and',
            '   explain where the sugar’s carbon comes from.”',
            'You can’t see “understand.” You can see “draw” and “explain.”',
          ],
        },
      },
      { say: 'The test is simple. Could you watch a student and tell whether they got there? If you can’t picture it, the goal is too fuzzy.' },
      {
        check: {
          ask: 'Which goal could a teacher actually check at the end of a class?',
          replies: [
            'Students will appreciate the importance of statistics',
            'Students will be exposed to the idea of sampling',
            'Students will be able to compute a mean and a median from a list',
            'Students will know about averages',
          ],
          right: 2,
          why: 'Computing is something you can watch and mark. “Appreciate,” “be exposed to” and “know about” can’t be seen, so you could never tell if you’d succeeded.',
        },
      },
      { say: 'Verbs do the work. Bloom’s taxonomy, as revised in 2001, runs from remember and understand up through apply, analyze, evaluate and create.' },
      {
        say: 'Aim your verbs at the level you really want. An intro class may stop at apply; a seminar should reach evaluate and create.',
        board: {
          title: 'Verbs that can be checked',
          lines: [
            'Remember: list, name, define',
            'Apply: solve, compute, use, demonstrate',
            'Analyze: compare, sort, find the flaw in',
            'Evaluate: judge, defend, critique',
            'Create: design, write, build, propose',
          ],
        },
      },
      {
        say: 'Now the order of planning. Most new teachers plan activities first, then hope. Better is backward design, from Wiggins and McTighe.',
        board: {
          title: 'Backward design',
          lines: [
            '1. Goal: what will students be able to do?',
            '2. Evidence: what would show they can?',
            '3. Activities: what practice gets them there?',
            'Content is a tool for the goal, not the goal itself',
          ],
        },
      },
      {
        check: {
          ask: 'You’re planning a 50-minute lesson on citing sources. Following backward design, what do you decide second?',
          replies: [
            'Which slides to show',
            'What a student could do or produce to prove they can cite correctly',
            'Which story to open with',
            'How many minutes each topic gets',
          ],
          right: 1,
          why: 'Goal first, evidence second: decide what proof you’ll accept, such as fixing five broken citations. Slides, stories and minutes come after.',
        },
      },
      { say: 'Now the clock. Attention fades sooner than you think, so break a class into chunks: a short mini-lecture, then something for students to do.' },
      {
        say: 'Here is a plan for a 50-minute class. Notice that the students are working for about as long as you are talking.',
        board: {
          title: 'A 50-minute plan',
          lines: [
            '0–5   Hook: a question or a puzzle',
            '5–15  Teach the first idea',
            '15–30 Practice in pairs while you walk around',
            '30–38 Teach the second idea, fix common mistakes',
            '38–46 Check: each student does one problem alone',
          ],
        },
      },
      { say: 'The 38–46 block is a formative check: a quick look, while there is still time to adjust, at who has it and who doesn’t.' },
      { say: 'Plans always run long. When time gets short, cut your talking, never the practice. Practice is where the learning happens.' },
      {
        solve: {
          title: 'How long is the closing?',
          prompt: 'A 50-minute class has a 5-minute hook, 10-minute mini-lecture, 15 minutes of pair practice, an 8-minute second mini-lecture and a 4-minute wrap-up. You want a 5-minute buffer for late starts. How many minutes remain for a closing quiz?',
          answer: 3,
          unit: 'minutes',
          hints: [
            'Add up every block you have already planned: 5 + 10 + 15 + 8 + 4.',
            'That is 42 minutes. Add the 5-minute buffer to get 47, then subtract from 50.',
          ],
          solution: '5 + 10 + 15 + 8 + 4 = 42 minutes planned. Add the 5-minute buffer: 47. Then 50 − 47 = 3 minutes left for a closing quiz.',
          after: 'Three minutes is a one-question quiz, no more. Good to find that out on paper, not in front of thirty students.',
        },
      },
      {
        code: {
          title: 'Make a goal you can check',
          kind: 'write',
          prompt: 'Rewrite this fuzzy goal about photosynthesis as one strong goal. Begin “Students will be able to” and use a verb you could watch, such as draw, explain, compare or calculate.',
          starter: 'Students will understand photosynthesis.',
          tests: [
            { name: 'Begins “Students will be able to”', uses: '^\\s*students will be able to', flags: 'i' },
            { name: 'Does not use a hidden verb like understand, know, appreciate', lacks: '\\b(understand|know|knows|appreciate|learn about|be familiar|be aware)\\b', flags: 'i' },
            { name: 'Uses a verb you could watch', uses: '\\b(explain|draw|describe|compare|identify|label|predict|calculate|diagram|sketch|list|trace)\\b', flags: 'i' },
            { name: 'Still about photosynthesis', uses: 'photosynthesis|sugar|chlorophyll|leaf|leaves|light' , flags: 'i' },
            { name: 'One sentence', sentences: [1, 1] },
            { name: 'Between 10 and 45 words', words: [10, 45] },
          ],
          hints: [
            'Swap “understand” for what a student would do to show it: draw it, explain it, label it.',
            'Add the detail you would check: for example where the sugar’s carbon comes from.',
          ],
          solution: 'Students will be able to draw a diagram of photosynthesis and explain, in two sentences, where the carbon in a leaf’s sugar comes from.',
          review: 'Is the verb something a teacher could watch or mark? Is the goal specific enough to build a quick check around?',
          after: 'Now you could mark it on a student’s page. That’s the whole point of a goal.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why plan a lesson backward from the goal instead of starting with what you want to cover?',
          look: ['goal', 'evidence', 'activities', 'practice'],
          model: 'If I start with content I just cover things and hope. If I start from what students should be able to do, I know what proof to look for and I pick only activities that build it.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: the people in the room. How to lead a discussion so more than one student talks, and how to run a lab.' },
    ],
    recap: [
      'A good goal names something you can watch, such as explain, compute or draw, not understand or know.',
      'Backward design: choose the goal, then the evidence that students reached it, then the activities.',
      'Plan the clock, leave a buffer, and cut your own talking before you cut student practice.',
    ],
    words: [
      { term: 'learning goal', means: 'what students will be able to do by the end of a lesson, stated so it can be checked' },
      { term: 'Bloom’s taxonomy', means: 'a list of thinking levels from remembering up to creating, used to choose goal verbs' },
      { term: 'backward design', means: 'planning from the goal to the evidence to the activities, in that order' },
      { term: 'mini-lecture', means: 'a short stretch of teaching, about ten minutes, between activities' },
      { term: 'formative check', means: 'a quick check during a lesson to see who has it, so you can adjust' },
    ],
    homework: {
      deed: 'Write three checkable goals and a timed plan for a 20-minute lesson',
      how: 'Pick something you know well. Write three goals that start “Students will be able to” with a verb you could watch. Then sketch a 20-minute plan with a hook, one mini-lecture, one practice task and a closing check, with minutes beside each.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'grad603-2',
    title: 'Leading a discussion or a lab',
    minutes: 13,
    goals: [
      'Ask questions that open a discussion instead of closing it',
      'Use wait time and pair work so more than one voice speaks',
      'Prepare and run a lab or a section so the time is used well',
    ],
    steps: [
      {
        say: 'Last time: goals and plans. Today: the plan meets real people. Many of you will lead a discussion section or a lab before you teach a full course.',
        board: {
          title: 'Lesson 2: Discussions and Labs',
          lines: [
            'Open questions beat closed questions',
            'Wait time and pair work spread the talking',
            'A lab needs a trial run and a safety briefing',
          ],
        },
      },
      { say: 'Here is the classic failure. You ask, “Any thoughts?” Silence. Five seconds feel like a year, so you answer your own question.' },
      { say: 'The students learn from that: wait long enough and the teacher will do the thinking. Your job is to make it easy to speak, and worth it.' },
      {
        say: 'Start with the question itself. A closed question has one short right answer. An open one has many good answers and needs a reason.',
        board: {
          title: 'Closed versus open',
          lines: [
            'Closed: “Did the study use a control group?”',
            'Open: “What would the result mean without a control group?”',
            'Closed checks a fact. Open starts thinking.',
            'Plan two or three open questions before class.',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best question to start a discussion of a short story?',
          replies: [
            'What year was the story published?',
            'Was the narrator a man or a woman?',
            'Did you like it?',
            'Where in the story did you first doubt the narrator, and what made you doubt?',
          ],
          right: 3,
          why: 'It asks for a place in the text and a reason, so many answers work and each must be backed up. The first two have one answer; “Did you like it?” gets a yes or no.',
        },
      },
      { say: 'Now the silence. Researchers call it wait time. Teachers who pause a few seconds after a question tend to get longer, better answers.' },
      { say: 'Count slowly to five in your head. It will feel rude. It isn’t; it’s thinking time, and the quiet students need it most.' },
      {
        say: 'Another tool is pair work. Ask everyone to think alone, then talk to a neighbor, then share. Speaking to one person is far easier than to a room.',
        board: {
          title: 'Think – pair – share',
          lines: [
            '1. Ask the question. Everyone thinks alone: about 1 minute',
            '2. Pairs compare answers: about 2 minutes',
            '3. Call on a few pairs to share',
            'Everyone has said something before anyone is on the spot',
          ],
        },
      },
      {
        lab: {
          title: 'Leading a discussion at the round table',
          at: 1,
          intro: 'Come to the round table. Nasser will play a student. You lead; watch what each of your moves does.',
          steps: [
            {
              do: 'Ask: “Any thoughts on the reading?”',
              see: 'Silence. After a long pause the most eager student answers briefly. Nobody adds anything, and you feel pulled to fill the gap yourself.',
            },
            {
              do: 'Ask an open question, then wait five seconds',
              see: 'You ask, “Which of the author’s claims would you most want to test, and how?” The pause is awkward, then Nasser says, “I’d test the second one.” Two others nod, ready to add.',
            },
            {
              do: 'Nasser answers wrongly',
              ask: 'Nasser says something clearly mistaken. What is the best first move?',
              replies: [
                'Say “No, that’s wrong” and give the answer',
                'Ask, “What in the text makes you say that?”',
                'Move on and hope no one noticed',
              ],
              right: 1,
              why: 'Asking for his reasoning shows how he got there and lets him or a classmate spot the error. Correcting him outright teaches others to stay quiet.',
            },
            {
              do: 'Invite a second voice',
              see: 'You ask, “Does anyone see it differently?” Another student offers a counterexample, and the talk now goes between students, not through you.',
            },
          ],
          record: 'In your own words: what moved the discussion from you to the students?',
          after: 'That’s the goal: the students talking to each other while you steer. Notice you barely said anything.',
        },
      },
      { say: 'Labs and sections have their own habits. First, do the whole thing yourself before students arrive. Then you know the stuck points.' },
      {
        say: 'Here is the order I use for a lab or problem section.',
        board: {
          title: 'Running a lab or section',
          lines: [
            'Before: do it yourself, check materials, plan the time',
            'Start: state the goal and any safety rules first',
            'During: walk the room; ask before telling',
            'End: leave time to pool results and discuss',
          ],
        },
      },
      { say: 'When a student is stuck, ask what they’ve tried before you give a hint. Often they find it themselves, and they remember it better.' },
      { say: 'And never skip the debrief. A lab without a discussion of the results is just a task; the thinking happens when you compare and explain.' },
      {
        check: {
          ask: 'A group in lab calls you over: “Our results are weird.” What do you do first?',
          replies: [
            'Tell them what the right result should be',
            'Ask what they did and what they expected, and look at their data together',
            'Tell them to start over',
            'Say you’ll look later and walk on',
          ],
          right: 1,
          why: 'Asking what they did and expected shows where the gap is, and teaches how to troubleshoot, which is a skill the lab exists to build. Giving the answer skips that.',
        },
      },
      {
        solve: {
          title: 'Do the reports fit?',
          prompt: 'A section has 30 students in groups of 5. After the activity, each group reports for 90 seconds. How many minutes do the reports take altogether?',
          answer: 9,
          unit: 'minutes',
          hints: [
            'First find how many groups there are: 30 ÷ 5.',
            'Six groups at 90 seconds each is 540 seconds. Convert to minutes.',
          ],
          solution: '30 ÷ 5 = 6 groups. 6 × 90 seconds = 540 seconds. 540 ÷ 60 = 9 minutes.',
          after: 'Nine minutes is a big slice of a 50-minute class. You’d plan for that, or ask each group for one point only.',
        },
      },
      {
        note: {
          prompt: 'Write one open question you could use to start a discussion in a subject you know well.',
          example: 'What would change about this result if the sample had been ten times larger?',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we leave the classroom for the conference hall: how to give a talk to experts.' },
    ],
    recap: [
      'Open questions ask for reasons and have many good answers; closed questions check one fact.',
      'Wait about five seconds and use think–pair–share so more than one student speaks.',
      'For a lab or section: do it yourself first, state the goal and safety first, ask before you tell, and save time to discuss results.',
    ],
    words: [
      { term: 'open question', means: 'a question with many good answers that asks for a reason' },
      { term: 'wait time', means: 'the pause a teacher leaves after a question so students can think' },
      { term: 'think–pair–share', means: 'students think alone, compare with a neighbor, then share with the class' },
      { term: 'section', means: 'a small class led by an instructor or teaching assistant, alongside a large lecture' },
      { term: 'debrief', means: 'a closing discussion in which students pool and explain what happened' },
    ],
    homework: {
      deed: 'Lead a five-minute discussion with a friend and write what worked',
      how: 'Choose a short article or video. Ask a friend or family member an open question about it, wait five slow seconds, then ask “What makes you say that?” once. Afterward write three lines: what you asked, what happened in the pause, and one thing to change.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'grad603-3',
    title: 'Giving a conference talk',
    minutes: 13,
    goals: [
      'Build a talk around one main message for a specific audience',
      'Design slides that carry one idea each',
      'Plan the length of a talk and handle questions',
    ],
    steps: [
      {
        say: 'A conference talk is short. Ten, fifteen, maybe twenty minutes for months of work. That is the whole challenge: you cannot say everything.',
        board: {
          title: 'GRAD 603 · Lesson 3: The Conference Talk',
          lines: [
            'One message, one audience',
            'A simple arc and one idea a slide',
            'Rehearse out loud, with a timer',
            'Questions are part of the talk',
          ],
        },
      },
      { say: 'Start by asking: if the audience remembers only one thing next week, what should it be? Write it as one sentence. Everything else serves it.' },
      { say: 'Then ask who is in the room. Experts in your subfield, or people from your discipline who don’t know your corner? That sets the background.' },
      {
        say: 'Most good talks follow the same arc.',
        board: {
          title: 'The shape of a talk',
          lines: [
            'Why it matters: the problem, in a minute or two',
            'The question or claim',
            'How you went about it, only what the audience needs',
            'What you found, the one or two key results',
            'So what: the takeaway, repeated at the end',
          ],
        },
      },
      { say: 'Notice what’s missing: the full history of the field, every detail of your method, every result you got. Leave those for the paper.' },
      {
        check: {
          ask: 'You have 15 minutes and ten interesting results. What do you do?',
          replies: [
            'Show all ten quickly so nothing is lost',
            'Pick the one or two that carry your message and put the rest in the paper',
            'Talk faster',
            'Skip the introduction and start with the results',
          ],
          right: 1,
          why: 'The audience can absorb a message, not a list. Choose the results that prove your main point; people who want more can read the paper or ask afterward.',
        },
      },
      {
        say: 'Now the slides. They are not your notes and not the paper; they are a picture to look at while you talk.',
        board: {
          title: 'One idea per slide',
          lines: [
            'Title the slide with its claim: a full short sentence',
            'One figure or one short list, not both',
            'Big enough to read from the back: labeled axes',
            'Few words. Don’t read the slide aloud.',
          ],
        },
      },
      { say: '“Results” says nothing. A claim title, like “Reading quizzes raised scores by a letter grade,” tells the audience what to look for in the figure.' },
      {
        lab: {
          title: 'Two versions of one slide',
          at: 0,
          intro: 'Come to the demonstration table. I’ve put two versions of the same slide side by side. Tell me which one you’d want to listen to.',
          steps: [
            {
              do: 'Look at slide A',
              see: 'Title: “Results.” Below it, twelve lines of small text and a table of 40 numbers. The speaker would have to read it out to make any sense of it.',
            },
            {
              do: 'Look at slide B',
              see: 'Title: “Students who took weekly quizzes scored higher.” One clean bar chart with two labeled bars and one number on each. The speaker can say it in ten seconds.',
            },
            {
              do: 'Choose what to say about slide B',
              ask: 'What should the speaker do with slide B while talking?',
              replies: [
                'Read every word on it aloud',
                'Point to the two bars, say what they show, and say why it matters',
                'Turn away and let the audience figure it out',
              ],
              right: 1,
              why: 'The figure shows; you interpret. Point at what matters, say it in a sentence, and say why the audience should care.',
            },
          ],
          record: 'In your own words: what makes slide B easier to follow than slide A?',
          after: 'Every slide should pass this test: can the audience get its point in a few seconds?',
        },
      },
      { say: 'Now the part most people skip: rehearsal. Practice out loud, standing up, with a timer. Reading your slides silently is not rehearsal.' },
      { say: 'Run it all the way through at least twice, and once for a friend or lab mate who will tell you where they got lost.' },
      {
        say: 'Time is the thing speakers get wrong most. A rough guide is about one to two minutes a slide, with slack at the end.',
        board: {
          title: 'Budgeting the time',
          lines: [
            'Slot minus questions = talking time',
            'Talking time ÷ minutes a slide = number of slides',
            'Plan to finish a minute early',
            'If you run long, cut slides, never rush',
          ],
        },
      },
      {
        solve: {
          title: 'How many slides?',
          prompt: 'Your slot is 20 minutes, and the last 5 are for questions. You spend about 1.5 minutes on each slide. How many slides can you show?',
          answer: 10,
          unit: 'slides',
          hints: [
            'First take out the questions: 20 − 5 minutes of talking.',
            '15 minutes of talking at 1.5 minutes a slide: 15 ÷ 1.5.',
          ],
          solution: '20 − 5 = 15 minutes of talking. 15 ÷ 1.5 = 10 slides.',
          after: 'Ten slides, and that’s a ceiling. Plan nine and leave yourself room to breathe.',
        },
      },
      { say: 'Last, the Q&A. Listen to the whole question. Repeat or rephrase it so everyone hears it. Answer shortly and honestly.' },
      { say: 'If you don’t know, say so: “I don’t know. Here is how I’d find out.” That is a strong answer, and far better than bluffing.' },
      {
        check: {
          ask: 'During questions, someone asks about a result you never measured. What’s the best reply?',
          replies: [
            'Make a confident guess',
            'Say it’s a bad question',
            'Say you didn’t measure it, say what you’d expect and why, and how you’d test it',
            'Change the subject to what you did measure',
          ],
          right: 2,
          why: 'Honesty plus reasoning shows you understand the work and its edges. A bluff can be caught, and dodging looks worse than admitting a limit.',
        },
      },
      {
        note: {
          prompt: 'Write the one sentence you would want an audience to remember from a talk about your own work or interests.',
          example: 'Short weekly quizzes help students remember more than the same time spent rereading.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time the audience gets harder: people who aren’t experts at all.' },
    ],
    recap: [
      'Build the talk on one main message for a known audience, and leave the rest for the paper.',
      'One idea per slide, titled with its claim, with figures readable from the back of the room.',
      'Rehearse out loud with a timer, budget slides from the time left after questions, and answer honestly, including “I don’t know.”',
    ],
    words: [
      { term: 'main message', means: 'the one sentence you want the audience to remember' },
      { term: 'claim title', means: 'a slide title written as a short sentence that states the slide’s point' },
      { term: 'rehearsal', means: 'practicing the whole talk aloud, standing, with a timer' },
      { term: 'talking time', means: 'the length of the slot minus the time set aside for questions' },
      { term: 'Q&A', means: 'the question-and-answer period after a talk' },
    ],
    homework: {
      deed: 'Time a rehearsal of a five-minute talk on something you know',
      how: 'Pick a topic and write its main message in one sentence. Sketch four slides, each with a claim title. Then stand up and give the talk aloud with a timer running. Write down how long it took and the one place you got lost.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'grad603-4',
    title: 'Explaining your work to non-experts',
    minutes: 13,
    goals: [
      'Explain why a piece of research matters without using jargon',
      'Use an analogy and a concrete number to make an idea stick',
      'Check that a non-expert actually understood',
    ],
    steps: [
      {
        say: 'Here is the hardest audience: someone smart who knows nothing about your field. Your neighbor, a funder, a reporter, your grandmother.',
        board: {
          title: 'GRAD 603 · Lesson 4: To Non-Experts',
          lines: [
            'The curse of knowledge',
            'Lead with why it matters, not how you did it',
            'Cut jargon; use an analogy and a number',
            'Check that they understood',
          ],
        },
      },
      { say: 'The trap has a name: the curse of knowledge. Once you know something well, you can’t remember what it was like not to.' },
      { say: 'In a famous experiment, people tapped a well-known song’s rhythm on a table while listeners guessed the tune. Tappers expected about half to guess.' },
      { say: 'The listeners almost never did. The tapper hears the whole song in their head, and the listener hears only knocking. Your jargon is the knocking.' },
      {
        check: {
          ask: 'Why do experts so often explain their work badly to outsiders?',
          replies: [
            'They don’t care about outsiders',
            'They can no longer remember not knowing what they know',
            'Their work is too hard to explain',
            'Outsiders aren’t smart enough',
          ],
          right: 1,
          why: 'It’s the curse of knowledge, not carelessness. The cure is deliberate: imagine the listener who has never heard your terms, and test your explanation on a real one.',
        },
      },
      {
        say: 'Here is a structure that works, in three parts, and it starts where you probably wouldn’t.',
        board: {
          title: 'Problem – discovery – difference',
          lines: [
            '1. The problem a person would care about',
            '2. What we found or did, in plain words',
            '3. What it changes: why anyone should care',
            'The method goes last, or not at all',
          ],
        },
      },
      { say: 'Lead with the human problem. “Many people on blood pressure pills stop taking them” hooks better than “We ran a randomized trial.”' },
      {
        say: 'Next, words. Every field has terms that feel ordinary to you and are noise to everyone else. Find yours and replace them.',
        board: {
          title: 'Cutting jargon',
          lines: [
            '“Statistically significant” → “unlikely to be a fluke”',
            '“Randomized trial” → “we flipped a coin to decide who got what”',
            '“Systolic pressure” → “the top number”',
            'If you must use a term, define it once in plain words',
          ],
        },
      },
      {
        say: 'Two more tools. An analogy ties a new thing to something familiar. And a number turned into human scale beats a big abstract one.',
        board: {
          title: 'Analogy and scale',
          lines: [
            'Analogy: “A vaccine is a wanted poster for your immune system.”',
            'Say where the analogy stops working',
            'Scale: “1 in 4” beats “25.3 percent”',
            'Scale: “an Olympic pool” beats “2.5 million liters”',
          ],
        },
      },
      { say: 'A good analogy is accurate where it counts, and you say where it stops. A poster shows a face; your immune cells still do the catching.' },
      {
        lab: {
          title: 'Explaining it to a neighbor',
          at: 1,
          intro: 'Come to the round table. Nasser will be your neighbor, smart but new to the subject. Explain an imagined blood pressure study to him.',
          steps: [
            {
              do: 'Open the way a researcher would',
              see: 'You say, “We conducted a randomized controlled trial measuring systolic pressure.” Nasser frowns and says, “Randomized what? Is this good news?”',
            },
            {
              do: 'Open with the human problem',
              see: 'You say, “Lots of people with high blood pressure find it hard to take pills every day.” Nasser nods: “My uncle is like that.” Now he is listening.',
            },
            {
              do: 'Pick the better way to give the result',
              ask: 'Which version would a non-expert remember?',
              replies: [
                'Mean reduction of 8 mmHg with p < 0.05',
                'Daily text reminders lowered people’s blood pressure, about like a mild medicine',
                'A statistically significant decline was observed',
              ],
              right: 1,
              why: 'The second says who, what changed and how big in familiar terms. The others use a measure and a test the listener cannot picture.',
            },
            {
              do: 'Ask Nasser to say it back',
              see: 'You ask, “How would you explain this to your uncle?” He gets half of it right and mixes up one point. You now know what to fix, which is the whole value of asking.',
            },
          ],
          record: 'In your own words: what changed when you opened with the human problem?',
          after: 'Asking the listener to say it back, called teach-back, is the best test there is. In a minute you learn what rehearsing never tells you.',
        },
      },
      { say: 'Let’s turn that into writing. Here is a sentence from a paper, packed with jargon. Your job is to say it to a neighbor.' },
      {
        code: {
          title: 'Say it to a neighbor',
          kind: 'write',
          prompt: 'Here is the result of an imagined study. Rewrite it for a neighbor with no medical background, in 40 to 110 words. Say why it matters first. Do not use the words randomized, systolic, significant, or p-value.',
          starter: 'Our randomized controlled trial found that daily text reminders produced a statistically significant reduction in systolic blood pressure (p < 0.05).',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Still about blood pressure', uses: 'blood pressure', flags: 'i' },
            { name: 'Mentions the text reminders', uses: 'text|reminder|message', flags: 'i' },
            { name: 'No jargon: randomized, systolic, significant, p-value, controlled trial', lacks: 'randomi[sz]ed|systolic|significan|p-value|p <|controlled trial', flags: 'i' },
            { name: 'Says why it matters (a person, a risk or a benefit)', uses: 'heart|stroke|health|people|patients|doctor|medicine|pill', flags: 'i' },
          ],
          hints: [
            'Start with the person: many people forget their blood pressure pills, and why that matters.',
            'Say what happened in plain words, such as “a daily text reminder lowered the top number,” and what that might mean for their health.',
          ],
          solution: 'Many people with high blood pressure forget to take their pills, and that raises the risk of heart attack and stroke. In our study, one group got a short text reminder every day and another did not. The people who got reminders had lower blood pressure by the end. A cheap daily message may help people protect their hearts.',
          review: 'Does it open with the human problem? Is every term plain? Is the size of the finding fairly stated, with no overclaiming?',
          after: 'Notice that you never had to explain the experiment’s design. The listener needed the problem, the result and why it matters.',
        },
      },
      { say: 'One caution: simple is not the same as false. Don’t overclaim to be catchy. “Might help” is plainer and more honest than “cures.”' },
      {
        check: {
          ask: 'A different study only watched people, so it found a link, not a cause. Which line is right for a news interview?',
          replies: [
            '“We proved that reminders fix blood pressure.”',
            '“Reminded people did better. We can’t say it’s the reminders alone, but it’s promising.”',
            '“Results were inconclusive.”',
            '“It’s complicated; read the paper.”',
          ],
          right: 1,
          why: 'It states the finding in plain words and marks its limits honestly. The first overclaims, and the last two give the listener nothing.',
        },
      },
      {
        explain: {
          ask: 'Explain to a friend in a few sentences why you should lead with the problem instead of the method when talking to non-experts.',
          look: ['problem', 'care', 'jargon', 'listener'],
          model: 'A listener who doesn’t know the field first needs a reason to care. The problem gives it. Then plain words about what I found, and the method only if it matters to them.',
        },
      },
      { pause: PAUSE },
      { say: 'That’s the last lesson of this class. Whatever you study, your work is only as useful as the people who understand it.' },
    ],
    recap: [
      'The curse of knowledge makes experts forget what it was like not to know. Plan for the listener who has never heard your terms.',
      'Lead with the human problem, then the finding in plain words, then why it matters. The method comes last, if at all.',
      'Replace jargon, use an analogy and a number in human scale, stay honest about limits, and ask the listener to say it back.',
    ],
    words: [
      { term: 'curse of knowledge', means: 'the difficulty experts have imagining what it is like not to know what they know' },
      { term: 'jargon', means: 'specialist words that outsiders don’t know' },
      { term: 'analogy', means: 'an explanation that ties a new idea to something familiar' },
      { term: 'overclaim', means: 'to say your findings show more than they do' },
      { term: 'teach-back', means: 'asking a listener to explain your point in their own words, to test whether it landed' },
    ],
    homework: {
      deed: 'Explain a piece of your work to a non-expert and ask them to say it back',
      how: 'Choose something you studied or made. Write a 60-second explanation starting with the human problem and using no jargon. Say it to a friend or relative outside the field, then ask them to repeat it. Note what they got wrong and fix your wording.',
    },
  },
  // ═════════════════════════════════════════════ Unit 2 · Practice
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'grad603-5',
    title: 'Practice: a full lesson plan from scratch',
    minutes: 13,
    goals: [
      'Turn a vague teaching request into three checkable goals',
      'Match every goal to a piece of evidence and an activity',
      'Catch the common faults in a lesson plan before you teach it',
    ],
    steps: [
      {
        say: 'Unit one gave you the tools: goals, backward design, the clock. Now we use them on a real request, the kind you will actually get.',
        board: {
          title: 'GRAD 603 · Practice: A Full Plan',
          lines: [
            'Request → goals → evidence → activities → clock',
            'One worked plan, then one of your own',
            'Then hunt for the faults',
          ],
        },
      },
      { say: 'Here is the request. Your advisor says: “Can you cover my intro class Thursday? Do something on reading graphs.” That is all you get.' },
      { say: 'Step one is to ask who the students are and what they did last week. Here: first-year students who just learned to make bar charts.' },
      { say: 'That one question saves you from the two classic mistakes: reteaching what they know, or skipping what they never learned.' },
      {
        say: 'Now three goals, each one checkable. Watch how each starts with a verb you could see a student do.',
        board: {
          title: 'Three goals for “reading graphs”',
          lines: [
            '1. Read a value off a line graph to the nearest unit',
            '2. Spot a misleading axis that does not start at zero',
            '3. Write one sentence saying what a graph shows',
            'Three is plenty for 50 minutes',
          ],
        },
      },
      {
        say: 'Next, evidence for each goal. If a goal has no evidence, you will never know whether you reached it.',
        board: {
          title: 'Goal → evidence → activity',
          lines: [
            'Read a value → five values read off a printed graph',
            'Spot a bad axis → circle the trick in two news charts',
            'Say what it shows → one sentence on an exit ticket',
            'Every row needs all three columns filled',
          ],
        },
      },
      {
        check: {
          ask: 'Goal 3 is “write one sentence saying what a graph shows.” Which is the best evidence for it?',
          replies: [
            'Students nod when you ask if it makes sense',
            'Each student writes a one-sentence claim about a new graph',
            'Students copy your sentence from the board',
            'A show of hands on who liked the activity',
          ],
          right: 1,
          why: 'Writing their own sentence about a graph they haven’t seen is the very thing the goal names. Nods, copying and hands tell you nothing about what each student can do.',
        },
      },
      { say: 'Now the faults. New plans fail in the same few ways, so check yours against a short list before you teach it.' },
      {
        say: 'Here are the five I see most often in graduate students’ plans.',
        board: {
          title: 'Five common faults',
          lines: [
            'A goal with no evidence attached',
            'An activity that serves no goal',
            'Talk over 15 minutes with no break',
            'No time left for the closing check',
            'Instructions only spoken, never written',
          ],
        },
      },
      { say: 'The last one surprises people. Spoken instructions vanish in seconds. Put them on a slide or a handout so a student who drifted can catch up.' },
      {
        check: {
          ask: 'A plan includes a fun 12-minute video on the history of graphs. None of the three goals mention history. What should you do?',
          replies: [
            'Keep it, because students like videos',
            'Cut it or trim it to the part that serves a goal',
            'Add it to the end if there is time',
            'Make it longer so it feels important',
          ],
          right: 1,
          why: 'An activity that serves no goal steals time from practice. If one minute of it hooks interest for goal 1, keep that minute; drop the rest.',
        },
      },
      { say: 'Now you try. Here is a request from a lab manager, and you will write the plan’s heart: the goals.' },
      {
        code: {
          title: 'Three goals for a safety briefing',
          kind: 'write',
          prompt: 'A lab manager asks for a 20-minute session for new students on handling a spill. Write three goals, one per line, each starting “Students will be able to” with a verb you could watch.',
          starter: 'Students will know about spills.',
          tests: [
            { name: 'Three goals, each starting “Students will be able to”', count: '^\\s*students will be able to', min: 3, max: 3, flags: 'im' },
            { name: 'No hidden verbs like know, understand, appreciate', lacks: '\\b(know|understand|appreciate|be aware|be familiar|learn about)\\b', flags: 'i' },
            { name: 'Uses verbs you could watch', count: '\\b(name|list|locate|point|demonstrate|show|use|put on|choose|describe|explain|identify|find|clean|report|label)\\b', min: 3, flags: 'i' },
            { name: 'About a spill', uses: 'spill', flags: 'i' },
            { name: 'Between 25 and 90 words', words: [25, 90] },
          ],
          hints: [
            'Think of what a new student must DO in the first minute of a spill: find something, put something on, tell someone.',
            'For example: locate the spill kit, demonstrate putting on gloves and goggles, and describe who to report it to.',
          ],
          solution: 'Students will be able to locate the spill kit and eyewash station in the lab.\nStudents will be able to demonstrate putting on gloves and goggles before touching a spill.\nStudents will be able to describe, in order, the steps for reporting a spill to the lab manager.',
          review: 'Are all three goals things a person could watch a student do in 20 minutes? Do they cover finding, protecting and reporting?',
          after: 'Each of those can be checked by watching one student for thirty seconds. That is a plan you can teach.',
        },
      },
      { say: 'Notice what you left out: the chemistry of every possible spill. That belongs in a later course. Twenty minutes buys three skills, not thirty.' },
      { say: 'Last, put the plan on one page. If a colleague could teach it from your page alone, it is clear enough.' },
      {
        note: {
          prompt: 'Of the five common faults, which one are you most likely to make, and what will you check for next time?',
          example: 'I talk too long. I will put a timer on the desk and stop at ten minutes.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: how you know whether it worked. Quick checks, exit tickets and rubrics that make marking fair and fast.' },
    ],
    recap: [
      'Ask who the students are and what they already did before writing a single goal.',
      'Every goal needs evidence and an activity; every activity needs a goal.',
      'Check a plan against the common faults: no evidence, stray activities, long talk, no closing check, spoken-only instructions.',
    ],
    words: [
      { term: 'lesson plan', means: 'a written outline of a class: its goals, activities, timing and checks' },
      { term: 'alignment', means: 'when goals, evidence and activities all point at the same skills' },
      { term: 'exit ticket', means: 'a short task each student hands in at the end of class to show what they learned' },
      { term: 'scope', means: 'how much a lesson tries to cover; a good one covers less, well' },
    ],
    homework: {
      deed: 'Write a one-page aligned lesson plan for a real 30-minute topic',
      how: 'Pick a topic you could teach a friend or a club in 30 minutes. On one page, make a three-column table: goal, evidence, activity, with three rows. Add minutes beside each activity and check the plan against the five common faults. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'grad603-6',
    title: 'Practice: checking learning with rubrics',
    minutes: 13,
    goals: [
      'Write a quick check that shows who has the idea and who does not',
      'Build a small analytic rubric with clear levels',
      'Score work consistently and catch your own marking drift',
    ],
    steps: [
      {
        say: 'Last time you planned evidence. Today you build it: quick checks during class, and rubrics for the work students hand in.',
        board: {
          title: 'GRAD 603 · Practice: Checking Learning',
          lines: [
            'Formative: during learning, to adjust',
            'Summative: at the end, to grade',
            'A rubric makes either one fair and fast',
          ],
        },
      },
      { say: 'Formative checks are low stakes and quick. Summative ones count toward a grade. Most of your teaching week is spent on the first kind.' },
      { say: 'A formative check you never act on is wasted. Decide before class what you will do if most of the room gets it wrong.' },
      {
        say: 'Here are four quick checks you can run in under five minutes.',
        board: {
          title: 'Quick checks',
          lines: [
            'Exit ticket: one question, answered on a slip',
            'Muddiest point: “What is still unclear?”',
            'A multiple-choice poll with a tempting wrong answer',
            'Show me: each student holds up their work',
          ],
        },
      },
      { say: 'The best poll question has a wrong answer built from a real mistake. If a third of the room picks it, you know exactly what to reteach.' },
      {
        check: {
          ask: 'Half your exit tickets show the same wrong step. What is the best use of that?',
          replies: [
            'Lower everyone’s grade for the day',
            'Open the next class by working that step together',
            'Ignore it; exit tickets don’t count',
            'Give the right answer by email and move on',
          ],
          right: 1,
          why: 'That is the point of a formative check: it tells you what to fix while there is still time. Reteaching the step the next day turns the mistake into learning.',
        },
      },
      {
        say: 'Now rubrics. An analytic rubric scores a piece of work on several criteria, each with described levels.',
        board: {
          title: 'An analytic rubric for a short talk',
          lines: [
            'Criteria: claim · evidence · clarity · timing',
            'Levels: 3 strong · 2 adequate · 1 weak',
            'Each cell DESCRIBES what that level looks like',
            '4 criteria × 3 points = 12 points total',
          ],
        },
      },
      { say: 'The descriptions are the hard part. “Good evidence” is useless. “Two or more sources, each tied to the claim” is something two markers agree on.' },
      { say: 'Give students the rubric with the assignment, not after. Then it teaches them what good work looks like before they start.' },
      {
        solve: {
          title: 'Scoring with a weighted rubric',
          prompt: 'A rubric has four criteria scored 1–3. Evidence counts double; the other three count once. A student scores claim 3, evidence 2, clarity 3, timing 1. What is the weighted score out of 15?',
          answer: 11,
          unit: 'points',
          hints: [
            'Double the evidence score before adding: 2 × 2 = 4.',
            'Now add 3 + 4 + 3 + 1. The maximum is 3 + 6 + 3 + 3 = 15.',
          ],
          solution: 'Evidence counts double: 2 × 2 = 4. Total = 3 + 4 + 3 + 1 = 11. The maximum is 3 + 6 + 3 + 3 = 15, so the student scored 11 out of 15.',
          after: 'Weighting tells students what you value most. Say the weights out loud before they start, not after.',
        },
      },
      { say: 'Two ways marking goes wrong. Drift: you mark harder at midnight than at noon. The halo effect: a neat page makes you score its content higher.' },
      { say: 'Neither is a character flaw. Every grader drifts. The fix is a routine, not willpower.' },
      {
        say: 'Here is how graders guard against both.',
        board: {
          title: 'Fair marking',
          lines: [
            'Mark one criterion across all papers, then the next',
            'Hide names if you can',
            'Re-mark the first three papers at the end',
            'Two markers? Score three papers together first',
          ],
        },
      },
      {
        check: {
          ask: 'You marked 40 essays. The first five now look generously scored. What is the best fix?',
          replies: [
            'Leave them; it evens out',
            'Re-mark the first few against the rubric and adjust',
            'Lower every score by one point',
            'Ask the students to grade themselves',
          ],
          right: 1,
          why: 'Re-marking the early papers corrects drift where it happened. A flat cut punishes students you marked fairly, and leaving it is unfair to the later ones.',
        },
      },
      { say: 'Your turn. Write one row of a rubric, with three levels that a stranger could use to mark the same way you would.' },
      {
        code: {
          title: 'One rubric row',
          kind: 'write',
          prompt: 'Write the rubric row for “use of evidence” in a short research talk. Give three lines starting “3:”, “2:” and “1:”, each describing what that level looks like.',
          starter: 'Evidence: good, okay, bad.',
          tests: [
            { name: 'A line for level 3', uses: '^\\s*3\\s*:', flags: 'm' },
            { name: 'A line for level 2', uses: '^\\s*2\\s*:', flags: 'm' },
            { name: 'A line for level 1', uses: '^\\s*1\\s*:', flags: 'm' },
            { name: 'Doesn’t lean on vague words like good or bad', lacks: '\\b(good|bad|okay|ok|nice|great|poor)\\b', flags: 'i' },
            { name: 'Says something countable or specific (sources, claim, cited)', count: '\\b(source|sources|cited|cites|claim|data|study|studies|one|two|three|each|no)\\b', min: 3, flags: 'i' },
            { name: 'Between 25 and 100 words', words: [25, 100] },
          ],
          hints: [
            'Describe what a marker would see: how many sources, whether each is tied to the claim, whether it is cited.',
            'For example, 3: two or more sources, each tied to the claim and cited. Then say what is missing at 2 and at 1.',
          ],
          solution: '3: Two or more sources support the claim, each one cited on the slide and linked to the point it backs.\n2: One source supports the claim, or sources are shown but not clearly tied to the point they back.\n1: No source is given, or the data shown does not bear on the claim.',
          review: 'Could two different markers read these lines and give the same score to the same talk? Is each level described, not just labeled?',
          after: 'That row would let a stranger mark like you. That is what fairness looks like on paper.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is the difference between a formative check and a summative one, and why does a teacher need both?',
          look: ['formative', 'summative', 'adjust', 'grade'],
          model: 'A formative check happens during learning and counts for little; it shows me what to fix. A summative one comes at the end and grades what was learned. I need the first to teach well and the second to report fairly.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: slides and figures. You will take a cluttered slide apart and rebuild it so the point jumps out.' },
    ],
    recap: [
      'Formative checks happen during learning and tell you what to reteach; summative checks grade at the end.',
      'An analytic rubric scores criteria at described levels; specific descriptions make two markers agree.',
      'Guard against drift and the halo effect: mark by criterion, hide names, and re-mark the first papers.',
    ],
    words: [
      { term: 'formative assessment', means: 'checking learning while it happens, to adjust the teaching' },
      { term: 'summative assessment', means: 'an assessment at the end of a unit or course that counts toward a grade' },
      { term: 'analytic rubric', means: 'a scoring guide with separate criteria, each scored at described levels' },
      { term: 'marking drift', means: 'scoring the same quality of work differently over a long marking session' },
      { term: 'halo effect', means: 'letting one good impression, such as neatness, raise the score on everything else' },
    ],
    homework: {
      deed: 'Build a four-criterion rubric and test it on a real piece of work',
      how: 'Choose something you could grade: a talk you watched online, an old essay of yours, a recipe card. Write a rubric with four criteria and three described levels each. Score the work, then score it again tomorrow without looking. Note any score that changed and tighten that row.',
      link: 'https://cft.vanderbilt.edu/guides-sub-pages/grading-student-work/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'grad603-7',
    title: 'Practice: rebuilding a cluttered slide',
    minutes: 12,
    goals: [
      'Rewrite a slide title as the claim it should prove',
      'Cut text and decoration until the figure carries the point',
      'Check a slide for readability: size, contrast and color',
    ],
    steps: [
      {
        say: 'In lesson three you met the rules: one idea a slide, a claim as the title. Today we apply them to a real mess and fix it step by step.',
        board: {
          title: 'GRAD 603 · Practice: Fixing a Slide',
          lines: [
            'Claim title, then the evidence that proves it',
            'Cut what does not serve the claim',
            'Make it readable from the back row',
          ],
        },
      },
      {
        say: 'Here is the slide as a student first made it. Picture eight bullets, a chart, a logo and a title that says “Results.”',
        board: {
          title: 'Results',
          lines: [
            '• We followed 212 students at 4 sites over 2 years using',
            '  a mixed-methods design with follow-up interviews',
            '• Scores went up 8 points (p < .05) in group B vs. A',
            '• See chart • Limitations apply • Future work',
            '[chart, legend in 9-point type, red vs. green bars]',
          ],
        },
      },
      { say: 'Ask one question: what should the audience believe after this slide? Here, that tutored students scored higher. Make that the title.' },
      {
        check: {
          ask: 'Which title best states the claim of that slide?',
          replies: [
            'Results of the tutoring study',
            'Tutored students scored eight points higher on the final',
            'Group B versus Group A',
            'Statistical significance (p < .05)',
          ],
          right: 1,
          why: 'It tells the audience what to see in the chart before they look. The others name a topic or a test but leave the point for them to dig out.',
        },
      },
      { say: 'Next, cut. The method goes on the slide before. Limitations and future work get slides of their own. The chart stays and grows.' },
      { say: 'Cutting feels like losing work. It isn’t. The detail still lives in your speech, your paper and your backup slides at the end.' },
      { say: 'Research on multimedia learning, much of it by Richard Mayer, backs this: people learn more when extra words and decoration are removed.' },
      {
        say: 'Mayer calls these the coherence and signaling principles. Here they are as slide rules.',
        board: {
          title: 'Rules from multimedia research',
          lines: [
            'Coherence: cut what does not serve the point',
            'Signaling: highlight the one thing to look at',
            'Redundancy: don’t read out text that is on screen',
            'Speak the detail; show the picture',
          ],
        },
      },
      { say: 'Now readability. Body text around 24 points or more, so the back row can read it. Label the bars directly instead of using a tiny legend.' },
      {
        say: 'And color. Red against green is the most common color-blind trap, so never let meaning rest on those two alone.',
        board: {
          title: 'Readable from the back row',
          lines: [
            'Text 24 point or larger; titles larger still',
            'Contrast at least 4.5 : 1 for normal text',
            'Avoid red vs. green; try blue vs. orange',
            'Label lines and bars directly, not in a legend',
          ],
        },
      },
      { say: 'That 4.5 to 1 figure comes from WCAG, the web accessibility guidelines. Free contrast checkers online will test any two colors for you.' },
      { say: 'Large text, 18 points and up, or 14 points bold, may go as low as 3 to 1. Still, more contrast is kinder to a dim projector.' },
      {
        check: {
          ask: 'Your chart shows two groups in red and green, with a small legend. What is the best single fix?',
          replies: [
            'Make the legend bold',
            'Switch to blue and orange and label each bar directly',
            'Add a third color for emphasis',
            'Put the legend on the next slide',
          ],
          right: 1,
          why: 'Blue and orange stay distinct for most color-blind viewers, and direct labels remove the trip to the legend for everyone.',
        },
      },
      { say: 'Now you rebuild it. Write the slide as you would make it: a claim title and no more than three short lines.' },
      {
        code: {
          title: 'Rebuild the slide',
          kind: 'write',
          prompt: 'Rewrite the “Results” slide. First line: a claim title stating what the data show. Then at most three short lines of what goes on the slide (the chart and one or two labels). Drop methods, limitations and future work.',
          starter: 'Results\nWe followed 212 students at 4 sites over 2 years using a mixed-methods design.\nScores went up 8 points in group B vs group A.\nLimitations apply.\nFuture work.',
          tests: [
            { name: 'The title is not just “Results”', lacks: '^\\s*results\\s*$', flags: 'im' },
            { name: 'The title states a finding (higher, raised, improved…)', uses: '^[^\\n]*\\b(higher|raised|rose|improved|increased|gained|more)\\b', flags: 'i' },
            { name: 'No methods, limitations or future work', lacks: 'mixed-methods|limitation|future work|212 students', flags: 'i' },
            { name: 'Mentions the chart', uses: '\\b(chart|bar|bars|graph|figure)\\b', flags: 'i' },
            { name: 'Four lines at most', count: '[^\\n]+', max: 4 },
            { name: 'Under 60 words', words: [5, 60] },
          ],
          hints: [
            'Start with the finding as a sentence: “Tutored students scored eight points higher.”',
            'Then list what is on the slide: the bar chart, the two bars labeled directly, and the eight-point gap highlighted.',
          ],
          solution: 'Tutored students scored eight points higher on the final\nBar chart: two bars, labeled “Tutored” and “Not tutored”\nThe eight-point gap highlighted in orange',
          review: 'Does the title make a claim the chart proves? Is everything else on the slide in service of that claim?',
          after: 'Now the slide does one job, and a person glancing up from their phone gets the point in two seconds.',
        },
      },
      {
        note: {
          prompt: 'Look at a slide you made recently. Write its claim title, and list what you would cut.',
          example: 'Old title “Background.” New title “Most first-years never visit office hours.” Cut: two bullet lists and the clip art.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: rehearsal. You will time a talk to the second and learn what to do with your hands, your voice and your notes.' },
    ],
    recap: [
      'Make each slide title the claim it proves, and cut everything that does not serve that claim.',
      'Speak the detail and show the picture; reading on-screen text aloud slows learning.',
      'Readable slides use large text, strong contrast (4.5:1), direct labels and no red-versus-green.',
    ],
    words: [
      { term: 'claim title', means: 'a slide title written as a full sentence stating the point the slide proves' },
      { term: 'coherence principle', means: 'people learn better when extra words, pictures and sounds are cut' },
      { term: 'signaling', means: 'highlighting the one part of a slide or figure the audience should look at' },
      { term: 'contrast ratio', means: 'how different two colors are in brightness; WCAG asks 4.5 to 1 for normal text' },
      { term: 'direct labeling', means: 'putting a label right on a line or bar instead of in a separate legend' },
    ],
    homework: {
      deed: 'Rebuild three of your old slides with claim titles and check their contrast',
      how: 'Open any slide deck you have made (or a public one in your field). Rebuild three slides: a claim title, one figure, no more than three short lines. Run the text and background colors through the free WebAIM contrast checker and fix any pair under 4.5 to 1. Save before-and-after copies.',
      link: 'https://webaim.org/resources/contrastchecker/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'grad603-8',
    title: 'Practice: rehearsing and timing a talk',
    minutes: 13,
    goals: [
      'Time a talk from its word count and your own speaking rate',
      'Rehearse in a way that finds the problems before the audience does',
      'Use your voice, pauses and notes without reading a script',
    ],
    steps: [
      {
        say: 'You have a plan and clean slides. Today: the rehearsal. Most bad talks were never said aloud before the day, and it shows in the first minute.',
        board: {
          title: 'GRAD 603 · Practice: Rehearsal',
          lines: [
            'Know your rate: words per minute',
            'Rehearse aloud, standing, with a timer',
            'Record once and watch it back',
          ],
        },
      },
      { say: 'Most people speak to an audience at roughly 120 to 160 words a minute. Nerves push you faster, so time yourself, don’t guess.' },
      { say: 'To find your own rate, read a page aloud for one minute and count the words. Do it twice and take the average.' },
      {
        solve: {
          title: 'How many words fit?',
          prompt: 'You speak at 130 words a minute when calm. Your slot is 15 minutes, and you must leave 4 minutes for questions. How many words can your spoken talk have, at most?',
          answer: 1430,
          unit: 'words',
          hints: [
            'First find the talking time: 15 − 4 minutes.',
            'That is 11 minutes. Multiply by 130 words a minute.',
          ],
          solution: 'Talking time = 15 − 4 = 11 minutes. 11 × 130 = 1,430 words. In practice, aim a little under, about 1,300, to leave room for a slow start.',
          after: 'Most first drafts run half again over. Now you know how much to cut before you rehearse.',
        },
      },
      {
        say: 'Here is a rehearsal routine that catches nearly everything.',
        board: {
          title: 'Four rehearsals',
          lines: [
            '1. Alone, aloud, standing, timed: fix the length',
            '2. Recorded on your phone: watch for habits',
            '3. To one friend: ask what they remember',
            '4. In the room, or a room like it, with the clicker',
          ],
        },
      },
      { say: 'Watching yourself is uncomfortable, and that is the point. You will see the “um,” the swaying, the eyes on the screen.' },
      { say: 'Watch it once with the sound off. Your body’s habits show up far more clearly when the words can’t distract you.' },
      { say: 'And ask the friend one question: “What were the three things I said?” If they can’t name your main point, the talk needs work, not you.' },
      {
        check: {
          ask: 'Your first timed run is 19 minutes for a 12-minute slot. What is the best move?',
          replies: [
            'Talk faster on the day',
            'Cut whole sections, starting with the least needed',
            'Remove the pauses',
            'Skip the conclusion if time runs out',
          ],
          right: 1,
          why: 'Seven minutes over can’t be talked away. Cut whole pieces: an extra example, a side result, a method detail. Rushing loses the room, and the conclusion is the part they need.',
        },
      },
      {
        say: 'Now notes. Don’t read a script, but don’t wing it either. Keep a few keywords a slide, and write out only your first and last lines.',
        board: {
          title: 'Notes that help',
          lines: [
            'Three or four keywords per slide',
            'First 30 seconds written out and practiced',
            'Last line written out: the one thing to remember',
            'A time mark at the halfway slide',
          ],
        },
      },
      { say: 'The halfway mark matters. If you reach slide six at minute eight of twelve, you know to drop the spare example on slide nine.' },
      { say: 'Mark one spare slide in your notes as the first to skip. Deciding in advance means you never panic at the podium.' },
      {
        say: 'Then your voice and body. Pauses are your strongest tool: a silent second after a key point lets it land.',
        board: {
          title: 'Voice and body',
          lines: [
            'Pause after each key claim',
            'Face the audience, not the screen',
            'Plant your feet; move with purpose, not nerves',
            'Swap “um” for a silent breath',
          ],
        },
      },
      {
        lab: {
          title: 'A timed run-through at the demonstration table',
          at: 0,
          intro: 'Come up to the demonstration table. Nasser has a stopwatch and a phone on a stand. Give me the first minute of your talk.',
          steps: [
            { do: 'Start the timer and give your opening', see: 'Your opening line comes out fast. Nasser holds up a card: 58 seconds, 170 words. That is about 175 words a minute.' },
            { do: 'Check the pace', ask: 'At 175 words a minute you are well above your calm 130. What is most likely going on?', replies: ['Nerves are speeding you up', 'Your talk is too short', 'The timer is broken'], right: 0, why: 'Almost everyone speeds up under pressure. Pauses after key points and a slower first sentence bring the rate back down.' },
            { do: 'Watch the recording', see: 'You look at the screen for most of the minute and say “so” six times. Your hands stay in your pockets.' },
            { do: 'Run it again with pauses', see: 'Second try: 62 seconds, 135 words, eyes on Nasser after each point. The “so” count drops to one.' },
          ],
          record: 'Write the two habits you saw on the recording and the one change that fixed the most.',
          after: 'Two runs and the talk already sounds calmer. That is why we rehearse aloud, not in our heads.',
        },
      },
      { say: 'Nerves never vanish entirely, even for professors. Rehearsal doesn’t remove them; it gives them less to grab on to.' },
      {
        check: {
          ask: 'Which part of a talk is most worth writing out word for word and memorizing?',
          replies: [
            'The method section',
            'The opening and the final line',
            'Every slide',
            'The answers to possible questions',
          ],
          right: 1,
          why: 'The opening is where nerves are worst, and the close is what people remember. Knowing those cold steadies you; the middle is better spoken from keywords.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does recording a rehearsal find problems that rehearsing in your head never does?',
          look: ['aloud', 'time', 'habits', 'watch'],
          model: 'In my head I skip the hard parts and never feel the real time. Aloud and recorded, I hear how long it truly runs, and watching it back shows habits like looking at the screen or saying “um” that I can’t notice while talking.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends practice. Next unit, on the job: teaching a section as a TA, conferences, the press and the public, and how teachers improve.' },
    ],
    recap: [
      'Time a talk from your measured rate: talking minutes × words per minute, then aim a little under.',
      'Rehearse aloud and standing, record one run, try it on a friend, and run it once in a similar room.',
      'Speak from keywords; write out only the opening and the last line; pause after each key claim.',
    ],
    words: [
      { term: 'speaking rate', means: 'how many words a minute you say; for talks often about 120 to 160' },
      { term: 'run-through', means: 'a full rehearsal of a talk from start to finish, at real speed' },
      { term: 'filler word', means: 'a sound like um, uh or so that fills a pause without meaning' },
      { term: 'time mark', means: 'a note on a middle slide saying what minute you should have reached' },
    ],
    homework: {
      deed: 'Record a 3-minute talk, count your rate and fillers, and record it again',
      how: 'Pick a topic you know. Speak about it for 3 minutes, standing, into your phone. Transcribe or estimate the word count and divide by 3 for your rate; count your filler words. Then record it again with a pause after each point and compare the two numbers. Keep both files.',
    },
  },
  // ═════════════════════════════════════════════ Unit 3 · On the Job
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'grad603-9',
    title: 'On the job: running a section as a TA',
    minutes: 13,
    goals: [
      'Set up a section with a syllabus, a course site and clear rules',
      'Answer student emails fairly, kindly and within the rules',
      'Know when to refer a student and to whom, instead of handling it alone',
    ],
    steps: [
      {
        say: 'Welcome to the working half of the class. Most graduate students teach first as a teaching assistant, a TA. Here is a real first week.',
        board: {
          title: 'GRAD 603 · On the Job: The TA',
          lines: [
            'The case: 25 students, Intro Biology, Thursdays',
            'Tools: syllabus, course site, gradebook',
            'Rules: privacy, fairness, referral',
          ],
        },
      },
      { say: 'The professor gives you the course syllabus and a section of 25. Your section meets Thursdays for 50 minutes to review the week and run problems.' },
      { say: 'Most courses live on a learning management system: Canvas, Blackboard, Moodle or Brightspace. Learn it before the first day, not during it.' },
      {
        say: 'Here is what to settle in week one, and write down so nobody has to guess.',
        board: {
          title: 'First-week checklist',
          lines: [
            'Your office hours, place and email reply time',
            'How late work and absences are handled',
            'Where grades are posted and how to query one',
            'Who to contact for what: you, the professor, others',
          ],
        },
      },
      { say: 'The late-work rule is the professor’s, not yours. Your job is to apply it the same way to every student, and to ask when a case is unclear.' },
      { say: 'Now the inbox. On day three, two emails arrive. The first is from a student’s father asking how his daughter is doing in the course.' },
      {
        say: 'In the U.S. a federal law, FERPA, protects student education records. At college, those rights belong to the student, whatever their age.',
        board: {
          title: 'Student records in the U.S. (FERPA)',
          lines: [
            'Grades and records belong to the student',
            'Don’t share them with parents without consent',
            'Don’t post grades by name or leave papers out',
            'Unsure? Ask the professor or the registrar',
          ],
        },
      },
      {
        check: {
          ask: 'A parent emails asking for their adult child’s grades in your section. What is the right reply?',
          replies: [
            'Send the grades, since the parent pays tuition',
            'Politely explain you can’t share records without the student’s written consent',
            'Ignore the email',
            'Send only the midterm grade',
          ],
          right: 1,
          why: 'Under FERPA a college student’s records are theirs. A polite no, with a pointer to the registrar’s consent form, is correct. Tuition doesn’t change it.',
        },
      },
      { say: 'The second email is from a student who writes that anxiety has made it hard to finish the lab report, and asks for an extension.' },
      { say: 'You are not a counselor, and you must not diagnose. You can be kind, apply the course rule, and point to the people trained for this.' },
      {
        say: 'Most campuses have these offices. Learn their names in week one.',
        board: {
          title: 'Know where to refer',
          lines: [
            'Accommodations: the disability services office',
            'Stress, anxiety, crisis: counseling services',
            'Writing help: the writing center',
            'Danger now: campus police or 988 (U.S.)',
          ],
        },
      },
      {
        check: {
          ask: 'A student asks for a formal accommodation, such as extra time on every exam. What should you do?',
          replies: [
            'Grant it yourself, to be kind',
            'Refuse, since it isn’t fair to others',
            'Refer them to disability services and tell the professor',
            'Ask them for their medical records',
          ],
          right: 2,
          why: 'Formal accommodations are set by the disability services office, which handles the paperwork privately. You never ask for medical records; you follow the letter they send.',
        },
      },
      { say: 'Now write the reply to the student. Warm, short, honest about what you can and can’t do, with a next step.' },
      {
        code: {
          title: 'Reply to a student who asks for an extension',
          kind: 'write',
          prompt: 'Write a reply email to the student asking for an extension because of anxiety. Thank them, apply the course rule (late work loses 10% a day unless the professor approves an exception), say you’ll ask the professor, and point to counseling services. Sign off.',
          starter: 'Sure, take as long as you need.',
          tests: [
            { name: 'Opens with a greeting', uses: '^\\s*(hi|hello|dear)\\b', flags: 'i' },
            { name: 'Thanks the student', uses: '\\bthank', flags: 'i' },
            { name: 'States the course rule (10% a day)', uses: '10\\s*%|ten percent', flags: 'i' },
            { name: 'Says you’ll ask the professor', uses: 'professor', flags: 'i' },
            { name: 'Points to counseling services', uses: 'counsel', flags: 'i' },
            { name: 'Doesn’t diagnose or promise unlimited time', lacks: 'as long as you need|you have anxiety disorder|diagnos', flags: 'i' },
            { name: 'Between 60 and 160 words', words: [60, 160] },
          ],
          hints: [
            'Start “Hi Jordan,” then thank them for telling you early. State the rule plainly: late work loses 10% a day.',
            'Say you’ll ask the professor today about an exception, mention that counseling services can help, and sign off with your name.',
          ],
          solution: 'Hi Jordan,\n\nThank you for telling me early; that makes it much easier to help. The course rule is that late lab reports lose 10% a day unless the professor approves an exception, so I can’t promise more time myself.\n\nI will ask Professor Hale today whether an extension is possible and write back by tomorrow. In the meantime, the campus counseling services offer free, confidential appointments, and many students find them useful during a hard stretch.\n\nBest,\nSam (TA, BIO 110, Thursday section)',
          review: 'Is the reply kind without promising what the TA can’t give? Does it state the rule, name a next step and a date, and point to real help without diagnosing?',
          after: 'Kind, honest, and inside the rules. That is the hardest email a TA writes, and you just wrote it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why should a TA refer a student to disability or counseling services instead of handling the problem alone?',
          look: ['trained', 'privacy', 'fair', 'refer'],
          model: 'Those offices are trained for it and keep the student’s private information private. If I decide alone I might treat students unfairly or give advice I’m not qualified to give. Referring gets the student real help and keeps the course rules fair for everyone.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: the conference. An abstract against a deadline, a poster that people stop for, and a three-minute pitch.' },
    ],
    recap: [
      'Settle office hours, late work, grades and contacts in week one, and write them down.',
      'In the U.S., FERPA makes a college student’s records theirs: no sharing with parents without consent.',
      'Be kind and apply the rules evenly; refer accommodations, mental health and danger to the trained offices.',
    ],
    words: [
      { term: 'teaching assistant (TA)', means: 'a graduate student who teaches sections, grades or runs labs for a course' },
      { term: 'learning management system', means: 'the course website, such as Canvas or Moodle, for files, assignments and grades' },
      { term: 'FERPA', means: 'a U.S. law that protects student education records and limits who may see them' },
      { term: 'accommodation', means: 'a change, such as extra exam time, arranged through disability services for a student who needs it' },
      { term: 'referral', means: 'sending a person to the office or expert best able to help them' },
    ],
    homework: {
      deed: 'Make a one-page TA guide: rules, contacts and three email templates',
      how: 'Look up your own school’s (or any university’s) disability services, counseling and writing center pages. On one page list each with what it does and how to reach it, a plain FERPA reminder, and three short email templates: an extension request reply, a grade query reply and a parent inquiry reply.',
      link: 'https://studentprivacy.ed.gov/ferpa',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'grad603-10',
    title: 'On the job: abstracts, posters and pitches',
    minutes: 13,
    goals: [
      'Write a conference abstract that fits the word limit and states a result',
      'Lay out a poster that people can read from a few steps away',
      'Give a short pitch at your poster that invites a conversation',
    ],
    steps: [
      {
        say: 'Your advisor walks in: “The regional conference closes abstracts Friday. Limit 250 words. Submit the tutoring study.” Let’s do it properly.',
        board: {
          title: 'GRAD 603 · On the Job: The Conference',
          lines: [
            'The abstract: your ticket in',
            'The poster: a conversation starter',
            'The pitch: one minute, then listen',
          ],
        },
      },
      { say: 'Reviewers read dozens of abstracts in an afternoon. They decide in a few lines whether yours has a real question and a real finding.' },
      {
        say: 'Almost every field’s abstract follows the same five moves.',
        board: {
          title: 'The five moves of an abstract',
          lines: [
            '1. Background: why this matters, in one sentence',
            '2. Gap: what nobody knows yet',
            '3. Method: what you did, briefly',
            '4. Result: what you found, with a number',
            '5. Meaning: why it matters, without overclaiming',
          ],
        },
      },
      { say: 'The most common fault is “Results will be discussed.” That tells a reviewer you have none. If the work is done, state the finding.' },
      {
        check: {
          ask: 'Which sentence makes the strongest result line in an abstract?',
          replies: [
            'Results will be discussed at the conference.',
            'Interesting patterns emerged in the data.',
            'Students tutored weekly scored 8 points higher on the final than untutored peers.',
            'The study has important implications.',
          ],
          right: 2,
          why: 'It names who, what and how much. The others promise something without saying it, and reviewers read that as “no result yet.”',
        },
      },
      {
        solve: {
          title: 'Cutting to the limit',
          prompt: 'Your draft abstract is 342 words. The limit is 250, and you want a 10-word margin so a last-minute fix won’t push you over. How many words must you cut?',
          answer: 102,
          unit: 'words',
          hints: [
            'The target is 250 − 10 words.',
            'That is 240. Subtract it from 342.',
          ],
          solution: 'Target = 250 − 10 = 240 words. 342 − 240 = 102 words to cut. Background sentences and method detail are usually the first to go.',
          after: 'A hundred words is roughly the background paragraph you loved. Cut it to one sentence and keep the result.',
        },
      },
      { say: 'Accepted. Now the poster. In the U.S. a common size is 48 by 36 inches, but check the conference’s rules; they differ and some are portrait.' },
      {
        say: 'A poster is read standing, from a few feet away, in about a minute. Design for that.',
        board: {
          title: 'A poster people stop for',
          lines: [
            'Title readable from 10 feet: a claim, not a topic',
            'Body text 24 point or larger',
            'Under about 800 words in total',
            'One central figure; the main finding big',
            'A QR code to the paper or slides',
          ],
        },
      },
      { say: 'Some people use a “billboard” layout: the main finding as one big sentence in the middle, and the usual sections smaller around the edges.' },
      {
        check: {
          ask: 'A visitor slows down at your poster. What is the best first move?',
          replies: [
            'Read the whole poster aloud to them',
            'Wait silently until they ask something',
            'Offer a one-minute summary, then ask about their own work',
            'Hand them your full paper',
          ],
          right: 2,
          why: 'A short summary gives them the point fast, and asking about their work turns a lecture into a conversation. That is where collaborations begin.',
        },
      },
      { say: 'Many universities also run Three Minute Thesis, or 3MT: one static slide, three minutes, no props, for a general audience. It is superb practice.' },
      { say: 'Your pitch at the poster uses the same skill. One minute: the problem, what you did, what you found. Then stop, and let them ask.' },
      {
        say: 'Here is a pitch shape you can learn once and use at every poster, interview and dinner.',
        board: {
          title: 'The one-minute pitch',
          lines: [
            '10 s: the problem a person would recognize',
            '15 s: what you did',
            '20 s: what you found, with one number',
            '15 s: why it matters, then a question to them',
          ],
        },
      },
      { say: 'Bring a few printed copies or a QR code, and a pen. Write down the name of anyone who asks a sharp question; follow up within a week.' },
      {
        code: {
          title: 'A 250-word abstract, in five moves',
          kind: 'write',
          prompt: 'Write a short conference abstract for a study you know (yours, or the tutoring study). Use the five moves: background, gap, method, result with a number, meaning. Five to eight sentences, under 250 words.',
          starter: 'This study is about tutoring. Results will be discussed.',
          tests: [
            { name: 'Doesn’t promise results later', lacks: 'will be discussed|will be presented|results are forthcoming', flags: 'i' },
            { name: 'States a result with a number', uses: '\\d', flags: '' },
            { name: 'Names a gap (unknown, little is known, unclear…)', uses: 'unknown|little is known|unclear|few studies|no study|not known|remains', flags: 'i' },
            { name: 'Names a method (we surveyed, measured, compared…)', uses: '\\bwe (surveyed|measured|compared|tested|interviewed|analyzed|tracked|followed|studied|ran)\\b', flags: 'i' },
            { name: 'Five to eight sentences', sentences: [5, 8] },
            { name: 'Between 90 and 250 words', words: [90, 250] },
          ],
          hints: [
            'One sentence each: why it matters; what is not known; what you did; what you found, with a number; what it means.',
            'For example: “Little is known about whether weekly tutoring helps first-year students. We compared final scores of 212 students… Tutored students scored 8 points higher…”',
          ],
          solution: 'Many first-year students struggle in introductory statistics, and colleges spend heavily on tutoring to help them. Yet little is known about whether weekly peer tutoring raises final grades once prior grades are taken into account. We compared the final exam scores of 212 students at four campuses over two years, matching tutored and untutored students on their entry grades. Students who attended weekly tutoring scored 8 points higher on the final, on average, than matched peers who did not. The gain was largest for students who entered with the lowest grades. These results suggest that weekly tutoring is a sound investment, though a randomized trial is needed to rule out differences in motivation.',
          review: 'Does each of the five moves appear? Is there a real number in the result, and does the last sentence stop short of overclaiming?',
          after: 'That would get past a reviewer in thirty seconds. A finding, a number and an honest limit.',
        },
      },
      {
        note: {
          prompt: 'Write your one-minute poster pitch for your own work: the problem, what you did, what you found, and the question you’ll ask the visitor.',
          example: 'Lots of first-years fail stats. We followed 212 of them and found weekly tutoring added 8 points. What do students in your program use?',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: the press and the public. A reporter calls about your study. What do you say, and what do you never say?' },
    ],
    recap: [
      'An abstract makes five moves: background, gap, method, result with a number, meaning without overclaiming.',
      'A poster is read standing in a minute: a claim title, big text, one central figure, a QR code.',
      'At the poster, give a one-minute summary, then ask about the visitor’s work and listen.',
    ],
    words: [
      { term: 'abstract', means: 'a short summary of a study, often 150 to 300 words, used to select conference talks and posters' },
      { term: 'call for abstracts', means: 'a conference’s invitation to submit, with its deadline, word limit and topics' },
      { term: 'poster session', means: 'a conference event where researchers stand by printed posters and talk with visitors' },
      { term: 'Three Minute Thesis (3MT)', means: 'a competition to explain a thesis in three minutes with one slide to a general audience' },
      { term: 'elevator pitch', means: 'a summary of your work short enough to say in under a minute' },
    ],
    homework: {
      deed: 'Write a real 250-word abstract and a one-minute pitch, and time the pitch',
      how: 'Pick your own project or a paper you read. Write an abstract in the five moves, under 250 words, and count them. Write a one-minute poster pitch, say it aloud with a timer, and cut it until it fits. Then watch one Three Minute Thesis winner online and note what they did in the first 15 seconds.',
      link: 'https://threeminutethesis.uq.edu.au/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'grad603-11',
    title: 'On the job: talking to reporters and the public',
    minutes: 13,
    goals: [
      'Prepare for a media interview with your press office and three key messages',
      'Answer a reporter’s questions accurately without overclaiming',
      'Write a plain-language summary a member of the public can use',
    ],
    steps: [
      {
        say: 'Lesson four taught you to explain your work to a neighbor. Today the neighbor is a reporter with a deadline, and the stakes are higher.',
        board: {
          title: 'GRAD 603 · On the Job: The Press',
          lines: [
            'Call your press office first',
            'Prepare three key messages',
            'Never guess, never overclaim',
          ],
        },
      },
      { say: 'The case: your tutoring paper comes out, and a local reporter emails. “Can I call you in an hour? Does tutoring fix failing grades?”' },
      { say: 'Step one: tell your university’s communications or press office. They help with interviews every week, and they know the reporter’s outlet.' },
      {
        say: 'Step two: ask the reporter a few questions before you agree to talk.',
        board: {
          title: 'Before you say yes',
          lines: [
            'What is the story about, and who else is in it?',
            'When is your deadline?',
            'Is it print, radio, TV or online?',
            'Can I send you a written summary first?',
          ],
        },
      },
      { say: 'Asking for an hour to prepare is normal and polite. Reporters prefer a ready source to a rambling one.' },
      {
        say: 'Step three: three key messages. A tool many scientists use is the Message Box, from the science-communication group COMPASS.',
        board: {
          title: 'Three key messages',
          lines: [
            '1. The problem: many first-years fail statistics',
            '2. The finding: weekly tutoring added about 8 points',
            '3. The limit: we showed a link, not proof of cause',
            'Return to these whatever you are asked',
          ],
        },
      },
      {
        check: {
          ask: 'The reporter asks, “So tutoring fixes failing grades?” Your study found an 8-point average gain. Which answer is best?',
          replies: [
            '“Yes, tutoring fixes failing grades.”',
            '“No comment.”',
            '“It helped on average, about 8 points, but it didn’t turn every failing grade to a pass.”',
            '“It’s complicated; you would need to read the paper.”',
          ],
          right: 2,
          why: 'It corrects the overclaim kindly and gives the real number. “Yes” would become a false headline, and “no comment” or “read the paper” leaves the reporter to guess.',
        },
      },
      { say: 'Assume everything is on the record. “Off the record” means different things to different reporters, so if you would not want to read it, don’t say it.' },
      { say: 'Stay in your lane. If asked about national policy or a field you don’t study, say so plainly and suggest who could answer.' },
      {
        say: 'Here are the habits that keep an interview accurate, whatever the outlet.',
        board: {
          title: 'In the interview',
          lines: [
            'Short answers; lead with the point',
            'Give one concrete number, not five',
            'Bridge: “What we did find is…”',
            '“I don’t know” beats a guess',
            'Offer to check facts before it runs',
          ],
        },
      },
      {
        lab: {
          title: 'A practice interview at the round table',
          at: 1,
          intro: 'Sit at the round table. Nasser will play the reporter. He is friendly, he is in a hurry, and he wants a headline.',
          steps: [
            { do: 'Take the first question', see: 'Nasser: “In one sentence, what did you find?” You give your second key message: weekly tutoring added about 8 points on the final.' },
            { do: 'Take the leading question', ask: '“So colleges should make tutoring mandatory?” Your study did not test that. What do you say?', replies: ['Agree, since it sounds right', 'Say you didn’t test that, and return to what you did find', 'Refuse to answer anything more'], right: 1, why: 'Bridging back to what you know keeps the story true: “We didn’t test that. What we found is that students who chose weekly tutoring gained about 8 points.”' },
            { do: 'Take the curveball', see: 'Nasser: “Off the record, are your colleagues’ studies any good?” You smile and say you would rather talk about your own work.' },
            { do: 'Close the interview', see: 'You offer to check any numbers before the story runs and send your one-page summary. Nasser thanks you; the call took nine minutes.' },
          ],
          record: 'Write the question that was hardest to answer, and the bridge sentence you would use next time.',
          after: 'Nine calm minutes, three messages, no overclaim. That is a good interview, and it gets easier each time.',
        },
      },
      { say: 'Many reporters won’t let you approve the story, and that is their standard. But they often welcome a check of numbers and facts. Offer it.' },
      {
        explain: {
          ask: 'In your own words: why should a researcher avoid saying “yes” to a reporter’s simple version of a finding when it goes beyond what was shown?',
          look: ['overclaim', 'headline', 'trust', 'evidence'],
          model: 'Whatever I agree to can become the headline. If the simple version claims more than my evidence shows, the public is misled and my work loses trust. I should give the true finding in plain words, with its limit.',
        },
      },
      { say: 'Now the written version. A plain-language summary is a short version of your work for the public, and journals increasingly ask for one.' },
      {
        code: {
          title: 'A plain-language summary',
          kind: 'write',
          prompt: 'Write a plain-language summary of a study you know (or the tutoring study) for the public: what the problem was, what was done, what was found, and one honest limit. No jargon, short sentences, under 150 words.',
          starter: 'Utilizing a quasi-experimental matched design, we observed a statistically significant effect (p < .05) of the intervention.',
          tests: [
            { name: 'No jargon (quasi-experimental, p <, statistically significant, intervention, utilize)', lacks: 'quasi|p\\s*<|statistically significant|intervention|utiliz|cohort|methodolog', flags: 'i' },
            { name: 'States what was found', uses: 'found|showed|scored|gained|higher|lower|more|less', flags: 'i' },
            { name: 'Gives one honest limit (but, however, did not, can’t…)', uses: '\\b(but|however|did not|didn’t|does not|doesn’t|cannot|can’t|not yet|still)\\b', flags: 'i' },
            { name: 'Short sentences: at least four', sentences: [4, 10] },
            { name: 'Under 150 words', words: [40, 150] },
          ],
          hints: [
            'Start with the problem a person would recognize: “Many students struggle in their first statistics class.”',
            'Then what you did and found in everyday words, and end with a limit: “But we can’t yet say tutoring alone caused the gain.”',
          ],
          solution: 'Many students struggle in their first college statistics class. We wanted to know if weekly tutoring helps. We followed 212 students at four colleges and compared those who went to tutoring with similar students who did not. The students who went every week scored about 8 points higher on the final exam. But students chose whether to go, so the ones who went may simply have been more motivated. A study that assigns tutoring at random would tell us more.',
          review: 'Could a busy parent read this in thirty seconds and repeat it? Is every technical term gone, and is the limit stated honestly?',
          after: 'That is what a press office hopes to receive. Clear, true, and modest about what is known.',
        },
      },
      {
        check: {
          ask: 'A story runs with the headline “Tutoring Doubles Grades,” which your study never said. What is the best first step?',
          replies: [
            'Post an angry reply online',
            'Ask your press office to contact the outlet with a polite correction',
            'Say nothing; it’s good publicity',
            'Demand the reporter be fired',
          ],
          right: 1,
          why: 'Outlets correct factual errors, and a calm request through your press office is the usual route. Leaving a false claim uncorrected can follow your work for years.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: getting better at all of this. Feedback from students and colleagues, and the teaching statement every academic job asks for.' },
    ],
    recap: [
      'Before an interview, call your press office, ask the reporter’s angle and deadline, and prepare three key messages.',
      'Correct overclaims kindly, bridge back to what you found, and assume everything is on the record.',
      'A plain-language summary gives the problem, what you did, what you found and one honest limit, without jargon.',
    ],
    words: [
      { term: 'press office', means: 'the university’s communications staff, who help researchers work with reporters' },
      { term: 'key message', means: 'one of a few short points you plan to make in every answer of an interview' },
      { term: 'bridging', means: 'moving from a question you can’t answer to a point you can, honestly and openly' },
      { term: 'on the record', means: 'anything you say that a reporter may quote and attribute to you' },
      { term: 'plain-language summary', means: 'a short account of research written for the general public' },
    ],
    homework: {
      deed: 'Write a Message Box and a 120-word plain-language summary of your work',
      how: 'Choose your own project or a recent paper in your field. Fill in a Message Box (issue, problem, solutions, benefits, and so what) using the free COMPASS guide, then write a plain-language summary under 120 words. Read it to someone outside your field and fix any word they ask about.',
      link: 'https://www.compassscicomm.org/leadership-development/the-message-box/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'grad603-12',
    title: 'On the job: feedback and the teaching statement',
    minutes: 13,
    goals: [
      'Collect mid-term feedback and act on it while the course is running',
      'Read student evaluations for patterns, knowing their known biases',
      'Write a teaching statement paragraph backed by real evidence',
    ],
    steps: [
      {
        say: 'Good teachers are made, not born. Today: how working teachers get better, and how they show it when they apply for jobs.',
        board: {
          title: 'GRAD 603 · On the Job: Getting Better',
          lines: [
            'Ask students mid-term, not only at the end',
            'Read evaluations for patterns, not single lines',
            'Invite a colleague to observe',
            'Gather it all in a teaching statement',
          ],
        },
      },
      { say: 'The case: you are six weeks into your section. Things feel fine, but quiz scores are flat and the same three students do all the talking.' },
      { say: 'End-of-term evaluations arrive too late to help these students. So ask now, anonymously, with a short form.' },
      {
        say: 'The simplest mid-term form has three questions. It takes five minutes of class.',
        board: {
          title: 'Start, stop, continue',
          lines: [
            'What should I START doing?',
            'What should I STOP doing?',
            'What should I CONTINUE doing?',
            'Anonymous; five minutes; at about week six',
          ],
        },
      },
      { say: 'Then close the loop. Next class, tell them what you heard, what you’ll change, and what you won’t and why. Trust rises sharply when you do.' },
      {
        check: {
          ask: 'Your start-stop-continue forms are mixed: some want more practice problems, two want no group work. What should you do next class?',
          replies: [
            'Say nothing and quietly change everything',
            'Summarize what you heard, say what you’ll change and explain what you’ll keep',
            'Drop group work because two students disliked it',
            'Collect the forms again until they agree',
          ],
          right: 1,
          why: 'Reporting back shows you listened. You can add practice problems and still keep group work, explaining why it helps. Students accept a reason far more readily than silence.',
        },
      },
      { say: 'Now end-of-term evaluations. Read them, but carefully. Research finds they can be biased, for example by an instructor’s gender or by easy grading.' },
      {
        say: 'So read for patterns, and weigh them alongside other evidence.',
        board: {
          title: 'Reading student evaluations',
          lines: [
            'Look for themes that several students repeat',
            'Don’t let one harsh comment set your mood',
            'Compare with quiz scores and your own notes',
            'Pair them with peer observation',
          ],
        },
      },
      { say: 'Peer observation: invite a colleague or your campus teaching center to watch one class. Many centers will do it confidentially, for free.' },
      {
        say: 'Ask the observer to watch for something specific, so you get useful notes, not just praise.',
        board: {
          title: 'A focused observation',
          lines: [
            'Pick one question: “Who talks, and how often?”',
            'The observer tallies, doesn’t judge',
            'Meet after; agree on one change',
            'Invite them back in a month',
          ],
        },
      },
      {
        check: {
          ask: 'An observer’s tally shows three students made 80% of the comments. Which change targets that most directly?',
          replies: [
            'Talk more yourself',
            'Use think-pair-share before taking answers',
            'Stop asking questions',
            'Grade participation more harshly',
          ],
          right: 1,
          why: 'Pair talk first gives every student something to say and the confidence to say it, so more voices join. You met it in lesson two.',
        },
      },
      { say: 'Last, the teaching statement: a one- to two-page essay most academic job applications ask for. It says how you teach and shows that it works.' },
      { say: 'The weak ones are full of claims like “I am passionate about teaching.” The strong ones tell one real moment and what you changed because of it.' },
      {
        code: {
          title: 'One paragraph of a teaching statement',
          kind: 'write',
          prompt: 'Write one paragraph of a teaching statement: a belief about how students learn, a specific thing you did in a class or session because of it, and evidence of what happened (a score, feedback, a change you saw). Four to seven sentences.',
          starter: 'I am passionate about teaching and I love my students.',
          tests: [
            { name: 'Not built on empty claims like passionate or love teaching', lacks: '\\bpassion|love (teaching|my students)', flags: 'i' },
            { name: 'Written in the first person', count: '\\b(I|my|me)\\b', min: 3 },
            { name: 'Names something specific you did', uses: '\\bI (asked|used|added|began|started|changed|redesigned|introduced|ran|replaced|tried|had)\\b', flags: 'i' },
            { name: 'Gives evidence (a number, feedback, a result)', uses: '\\d|feedback|scores?|evaluations?|survey|forms?', flags: 'i' },
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Between 80 and 220 words', words: [80, 220] },
          ],
          hints: [
            'Start with a belief: “Students learn statistics by doing it, not by watching me do it.”',
            'Then a moment: what you changed, and what happened, with a number or a student’s words.',
          ],
          solution: 'I believe students learn statistics by doing it, not by watching me do it. In my first semester as a TA, I noticed that three students answered nearly every question while quiz scores stayed flat. I replaced half of my review time with paired practice problems and began each question with a minute of think-pair-share. By the end of term, a colleague’s tally showed eleven different students speaking in a single class. The section’s average quiz score rose from 68 to 79, and several students wrote on the mid-term forms that the pair work made them less afraid to ask.',
          review: 'Is there a clear belief, a specific action and real evidence? Does it show the writer as someone who notices, changes and checks?',
          after: 'A hiring committee reads hundreds of these. One with a real moment and a number stands out at once.',
        },
      },
      {
        note: {
          prompt: 'List three pieces of evidence you could gather this term to show how you teach or explain things: forms, scores, recordings, observers’ notes.',
          example: 'Start-stop-continue forms in week six; quiz averages before and after; a teaching center observation.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends the working cases. Next unit is yours: one real talk or lesson, planned, built, tested and given to a real audience.' },
    ],
    recap: [
      'Ask for anonymous start-stop-continue feedback around week six, and tell students what you’ll change.',
      'Read end-of-term evaluations for repeated themes, knowing they can be biased; pair them with peer observation.',
      'A strong teaching statement pairs a belief with a real action and evidence of what happened.',
    ],
    words: [
      { term: 'mid-term feedback', means: 'anonymous comments from students partway through a course, while change can still help them' },
      { term: 'start, stop, continue', means: 'a three-question feedback form asking what to begin, end and keep doing' },
      { term: 'peer observation', means: 'a colleague watching your class and giving notes, often on one agreed focus' },
      { term: 'teaching statement', means: 'a one- to two-page essay describing how you teach and the evidence that it works' },
      { term: 'teaching portfolio', means: 'a collection of a teacher’s statement, syllabi, materials and evidence of results' },
    ],
    homework: {
      deed: 'Draft a one-page teaching statement with one real story and its evidence',
      how: 'Think of a time you taught or explained anything: a class, a tutoring session, training a coworker, coaching. Write one page: your belief about how people learn, the story of what you did, and what happened, with any evidence you have. Then read your campus teaching center’s guide (or the one linked) and revise once.',
      link: 'https://crlt.umich.edu/tstrategies/tsts',
    },
  },
  // ═════════════════════════════════════════════ Unit 4 · Your Project
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'grad603-13',
    title: 'Your project: plan a real ten-minute talk',
    minutes: 13,
    goals: [
      'Choose a real audience, a date and a topic from your own work',
      'Write the talk’s one key message and three checkable goals',
      'Budget ten minutes into an opening, three parts, a close and questions',
    ],
    steps: [
      {
        say: 'The last four lessons are one project, and it is yours. You will plan, build, test and give a real ten-minute talk or mini-lesson to real people.',
        board: {
          title: 'GRAD 603 · Your Project: Plan',
          lines: [
            '13 Plan it · 14 Build it · 15 Test it · 16 Give it',
            'Ten minutes, real audience, your own work',
            'Today: audience, message, goals, clock',
          ],
        },
      },
      { say: 'The topic is something you know: your research, a project at work, a skill you have. Explaining it is the work of this whole class.' },
      {
        say: 'Then a real audience. It doesn’t need to be large. It needs to be real, and booked.',
        board: {
          title: 'Real audiences that say yes',
          lines: [
            'Your lab group, team meeting or study group',
            'A club, a library talk, a community class',
            'A younger student, a family dinner, three friends',
            'Online: record it and share it with one real viewer',
          ],
        },
      },
      { say: 'Book the date today. A talk with no date never gets built. Two to three weeks out gives you time for a test run.' },
      {
        check: {
          ask: 'Which is the best first project choice?',
          replies: [
            'A 45-minute lecture to a full conference, someday',
            'A 10-minute talk on your project to your study group, on a booked date in two weeks',
            'A talk on a topic you know nothing about, to stretch yourself',
            'A talk with no audience, just slides',
          ],
          right: 1,
          why: 'Small, real and dated is how a first project gets finished. A distant conference or a new topic adds risk; slides with no audience skip the part that teaches you most.',
        },
      },
      { say: 'Now the key message: the one sentence you want your audience to remember tomorrow. If they forget everything else, this survives.' },
      { say: 'Test it on yourself: could a listener repeat it to a friend at dinner? If it needs a comma and three clauses, it is still too big.' },
      {
        check: {
          ask: 'Which is the strongest key message for a ten-minute talk?',
          replies: [
            'My research is about education and statistics and learning',
            'Weekly tutoring helps struggling first-years most',
            'There are many factors involved in student success',
            'I will present my findings and their implications',
          ],
          right: 1,
          why: 'It is one specific claim a listener could repeat. The others name a topic or a promise, and leave nothing to remember.',
        },
      },
      { say: 'Then three goals, written as in lesson one. For a talk, they might be what the audience will be able to explain, decide or try.' },
      {
        say: 'Ten minutes goes fast. Budget it like this, and you have room for one real interaction.',
        board: {
          title: 'A ten-minute budget',
          lines: [
            '1 min  Opening: a problem or a question',
            '2 min  Part one     2 min  Part two',
            '2 min  Part three',
            '1 min  Close: the key message, again',
            '2 min  Questions',
          ],
        },
      },
      {
        solve: {
          title: 'Fitting the parts',
          prompt: 'Your slot is 10 minutes. You want 2 minutes of questions, a 1-minute opening and a 1-minute close, and a 1-minute pair activity in the middle. How many minutes are left for each of three equal teaching parts?',
          answer: 5 / 3,
          tolerance: 0.05,
          unit: 'minutes',
          accept: ['1 2/3', '1:40', '100 seconds'],
          hints: [
            'Subtract everything that isn’t a teaching part: 2 + 1 + 1 + 1 minutes.',
            'That leaves 5 minutes. Divide by 3.',
          ],
          solution: '10 − (2 + 1 + 1 + 1) = 5 minutes. 5 ÷ 3 ≈ 1.67 minutes each, about 1 minute 40 seconds. Tight: keep each part to one idea and one example.',
          after: 'About a hundred seconds a part. That is why the key message must be one sentence.',
        },
      },
      { say: 'Write down one thing the audience will do, not just hear: answer a question in pairs, try a calculation, vote on a prediction.' },
      { say: 'Even one minute of doing lifts a short talk. People remember what they worked out themselves far better than what they were told.' },
      {
        say: 'Put it all on one planning page. Here is its shape.',
        board: {
          title: 'The project plan',
          lines: [
            'Audience · place · date and time',
            'Key message: one sentence',
            'Three goals: “You will be able to…”',
            'The ten-minute outline with minutes',
            'One thing the audience will do',
          ],
        },
      },
      {
        code: {
          title: 'Your project plan',
          kind: 'write',
          prompt: 'Write your project plan. Give lines starting “Audience:”, “Date:”, “Key message:” and “Goals:” (three “You will be able to” goals), and “Activity:” for the one thing the audience will do.',
          starter: 'I will talk about my research to some people sometime.',
          tests: [
            { name: 'An Audience line', uses: '^\\s*audience\\s*:', flags: 'im' },
            { name: 'A Date line', uses: '^\\s*date\\s*:', flags: 'im' },
            { name: 'A Key message line', uses: '^\\s*key message\\s*:', flags: 'im' },
            { name: 'Three “you will be able to” goals', count: 'you will be able to', min: 3, flags: 'i' },
            { name: 'An Activity line', uses: '^\\s*activity\\s*:', flags: 'im' },
            { name: 'No “sometime”: a real date', lacks: '\\bsometime\\b|\\bsomeday\\b|\\bTBD\\b', flags: 'i' },
            { name: 'Between 50 and 200 words', words: [50, 200] },
          ],
          hints: [
            'Write each label on its own line: Audience:, Date:, Key message:, Goals:, Activity:.',
            'For goals, write three lines each beginning “You will be able to” with a verb you could see: explain, decide, try, compare.',
          ],
          solution: 'Audience: my four lab mates at our Friday meeting, in Room 210\nDate: Friday, March 13, 3:00 to 3:10 PM\nKey message: Weekly tutoring helps struggling first-years most, but we still can’t prove it causes the gain.\nGoals:\nYou will be able to explain what our tutoring data showed in one sentence.\nYou will be able to name the main limit of the study.\nYou will be able to suggest one way to test whether tutoring causes the gain.\nActivity: in pairs, one minute to design a fairer test of tutoring, then two pairs share.',
          review: 'Is the audience real and the date fixed? Is the key message one clear sentence, and are the goals checkable?',
          after: 'That is a plan you can hold yourself to. Now put the date in your calendar before you leave.',
        },
      },
      {
        note: {
          prompt: 'Who could you ask to be your test audience next week, before the real talk? Write two names and how you’ll ask them.',
          example: 'My roommate and my sister, by text tonight: “Can you give me 15 minutes on Sunday to hear a practice talk?”',
        },
      },
      { pause: PAUSE },
      { say: 'Next time you build it: slides with claim titles, your opening and close written out, and the first timed run.' },
    ],
    recap: [
      'Choose a topic you know, a real audience and a booked date two or three weeks out.',
      'Write one key message sentence and three checkable goals, then budget the ten minutes.',
      'Plan one thing the audience will do, and line up a test audience now.',
    ],
    words: [
      { term: 'key message', means: 'the one sentence you want the audience to remember after the talk' },
      { term: 'time budget', means: 'a plan of how many minutes each part of a talk will take' },
      { term: 'test audience', means: 'a few people who hear a practice run and give feedback before the real talk' },
      { term: 'interaction', means: 'a moment where the audience does something, such as answer, vote or try, not just listen' },
    ],
    homework: {
      deed: 'Book a real audience for your 10-minute talk and write the one-page plan',
      how: 'Ask a real group (lab, team, club, family, a library or a friend’s class) for ten minutes on a date two or three weeks away, and get a yes in writing. Write the plan page: audience, date, key message, three goals, the ten-minute budget and one activity. Ask a test audience for a practice slot next week.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'grad603-14',
    title: 'Your project: build the slides and the opening',
    minutes: 13,
    goals: [
      'Build a short deck with claim titles and one figure a slide',
      'Write and memorize an opening that earns attention in 30 seconds',
      'Do a first timed run and cut to fit',
    ],
    steps: [
      {
        say: 'Last time you planned. Today you build: the slides, the opening, the close, and your first timed run.',
        board: {
          title: 'GRAD 603 · Your Project: Build',
          lines: [
            'Outline first, then slides',
            'Claim titles, one idea each',
            'Opening and close written out',
            'First run, timed and recorded',
          ],
        },
      },
      { say: 'Build from the outline, not from an old deck. Old slides drag old detail along with them, and you end up with forty slides for ten minutes.' },
      { say: 'Write every slide’s claim title first, as a list. Read the list aloud. If the titles alone tell your story, the deck is sound.' },
      {
        say: 'Here is what a title sequence looks like for the tutoring talk. Read only the titles and you have the whole argument.',
        board: {
          title: 'A title sequence',
          lines: [
            'One in three first-years failed intro statistics',
            'We followed 212 students at four colleges',
            'Weekly tutoring added about 8 points',
            'The gain was biggest for the weakest students',
            'We can’t yet prove tutoring caused it',
          ],
        },
      },
      { say: 'Keep the design plain: one font, two colors, big text, strong contrast, as in lesson seven. A free template is fine; a busy one fights your figures.' },
      {
        solve: {
          title: 'How many slides?',
          prompt: 'Your talking time is 8 minutes, and you average 1 minute 20 seconds per slide. How many content slides should you plan? (Round down.)',
          answer: 6,
          unit: 'slides',
          hints: [
            'Turn both into seconds: 8 minutes is 480 seconds, 1 minute 20 seconds is 80 seconds.',
            '480 ÷ 80.',
          ],
          solution: '8 × 60 = 480 seconds. 1:20 = 80 seconds. 480 ÷ 80 = 6 content slides, plus a title slide that you pass in a few seconds.',
          after: 'Six slides, six claims. Anything that doesn’t fit becomes a backup slide after the end.',
        },
      },
      {
        check: {
          ask: 'You have six slides planned but nine good figures. What do you do with the other three?',
          replies: [
            'Squeeze two figures onto some slides',
            'Put them on backup slides after the last one, for questions',
            'Show them very quickly at the end',
            'Make the talk longer',
          ],
          right: 1,
          why: 'Backup slides keep good material ready for questions without crowding the talk. Squeezing or rushing breaks the one-idea-a-slide rule from lesson three.',
        },
      },
      {
        say: 'Now the opening. You have about 30 seconds before an audience decides whether to listen. Don’t spend it on your name and an outline.',
        board: {
          title: 'Openings that work',
          lines: [
            'A question: “Who here failed a class once?”',
            'A surprising number from your work',
            'A short, true story about one person',
            'Then: what we’ll do in the next ten minutes',
          ],
        },
      },
      { say: 'Your name can go on the title slide or into a one-line introduction by the host. The audience wants the problem first.' },
      {
        say: 'And the close. Don’t end with “That’s all” or a slide that says “Questions?” End on the key message, said slowly.',
        board: {
          title: 'A close that lands',
          lines: [
            'Return to the opening’s question or story',
            'Say the key message, word for word',
            'One thing they can do next',
            'Then: “I’d love your questions.”',
          ],
        },
      },
      {
        check: {
          ask: 'Which closing line is strongest for a talk on tutoring?',
          replies: [
            '“So, yeah, that’s it.”',
            '“Questions?”',
            '“Tutoring helped those who needed it most. If you’re struggling, go in week one.”',
            '“Thanks for listening to my presentation today.”',
          ],
          right: 2,
          why: 'It repeats the key message and gives the audience something to do. The others end on nothing, and the last thing said is what people remember.',
        },
      },
      { say: 'Now write your opening. Then say it aloud ten times today, until you could start the talk half asleep.' },
      {
        code: {
          title: 'Your 30-second opening',
          kind: 'write',
          prompt: 'Write the first 30 seconds of your talk (about 60 to 90 words). Open with a question, a surprising number or a short true story. Don’t start with your name or an outline. End by saying what the next ten minutes will do.',
          starter: 'Hi, my name is Sam and today I will be talking about my research. First I will give an outline.',
          tests: [
            { name: 'Doesn’t start with your name or a greeting', lacks: '^\\s*(hi|hello|good (morning|afternoon|evening))?[,!.\\s]*(my name is|i am|i’m|i\\x27m)', flags: 'i' },
            { name: 'No outline speech', lacks: 'outline|today i will be talking about', flags: 'i' },
            { name: 'A hook: a question, a number or a story', uses: '\\?|\\d|\\b(once|last year|last spring|when I)\\b', flags: 'i' },
            { name: 'Says what the next minutes will do', uses: 'next (ten|10|few) minutes|in the next|over the next', flags: 'i' },
            { name: 'Between 50 and 100 words', words: [50, 100] },
          ],
          hints: [
            'Try a question to the room, then a number from your work: “Raise your hand if… Last year, one in three…”',
            'End with a line like “In the next ten minutes, I’ll show you what we found and what we still don’t know.”',
          ],
          solution: 'Raise your hand if you have ever failed a quiz you studied for. Keep it up if you nearly gave up on the class. Last year, one in three first-year students at our college failed introductory statistics. We followed 212 of them to see whether weekly tutoring made a difference. In the next ten minutes, I’ll show you what we found, what surprised us, and what we still don’t know.',
          review: 'Would this make a tired audience look up? Does it reach the problem within two sentences and promise something specific?',
          after: 'Now say it ten times today. By the talk, it will come out on its own while your nerves settle.',
        },
      },
      { say: 'Last, the first run. Stand, start a timer, record on your phone, and go from opening to close without stopping, whatever goes wrong.' },
      { say: 'Most first runs are long. Cut whole pieces, as in lesson eight, until it fits in eight minutes with two to spare for questions.' },
      {
        explain: {
          ask: 'In your own words: why should the opening start with the problem or a question instead of your name and an outline?',
          look: ['attention', 'problem', 'care', 'seconds'],
          model: 'An audience decides in the first half minute whether to listen. A problem or question gives them a reason to care right away, while a name and an outline spend those seconds on things the slide already shows.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: the test. A practice run in front of real people, a feedback form, and the changes that make it good.' },
    ],
    recap: [
      'Build from the outline: write the claim titles first, then one figure a slide; extras become backup slides.',
      'Open with a problem, a number or a story in 30 seconds; close on the key message and a next step.',
      'Do a first timed, recorded run straight through, then cut whole pieces to fit.',
    ],
    words: [
      { term: 'deck', means: 'the set of slides for a talk' },
      { term: 'hook', means: 'an opening question, fact or story that makes an audience want to listen' },
      { term: 'backup slide', means: 'a slide kept after the end of a deck, shown only if a question needs it' },
      { term: 'title sequence', means: 'a deck’s claim titles read in order, which should tell the whole story alone' },
    ],
    homework: {
      deed: 'Build your deck, write the opening and close, and record one timed run',
      how: 'Write your six or so claim titles as a list, then build one slide for each in any free tool (Google Slides, PowerPoint, Keynote). Write out your opening and closing lines and say each aloud ten times. Record one full run on your phone with a timer; note the time and cut until it fits.',
      link: 'https://www.assertion-evidence.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'grad603-15',
    title: 'Your project: test it and make it better',
    minutes: 13,
    goals: [
      'Run your talk for a small test audience with a short feedback form',
      'Score your own recording with the rubric you built in lesson six',
      'Choose the two changes that matter most and make them',
    ],
    steps: [
      {
        say: 'You have a built talk and a first run. Today we test it on people and use what they tell you, the way any good product is made.',
        board: {
          title: 'GRAD 603 · Your Project: Test',
          lines: [
            'A test audience of two or three',
            'A short feedback form, filled in at once',
            'Score your recording with your rubric',
            'Change the two things that matter most',
          ],
        },
      },
      { say: 'Your test audience should be like the real one. If the real talk is for non-experts, don’t test it only on your lab mates.' },
      { say: 'Two or three people are enough. Video calls work too: share your screen, and ask them to keep their cameras on so you can see faces.' },
      {
        say: 'Ask for feedback with a short form, filled in straight after. Memory fades within the hour, and politeness grows.',
        board: {
          title: 'A four-question form',
          lines: [
            '1. In one sentence, what was the main point?',
            '2. Where did you get lost, if anywhere?',
            '3. What should I cut?',
            '4. What one thing should I keep exactly as is?',
          ],
        },
      },
      { say: 'Question one is the real test. If their sentence matches your key message, the talk works. If it doesn’t, nothing else matters yet.' },
      { say: 'While they give feedback, don’t defend or explain your slides. Just listen, write it down and say thank you. You can decide later.' },
      {
        check: {
          ask: 'Two of your three testers write a main point that is not your key message. What does that most likely mean?',
          replies: [
            'They weren’t listening',
            'The talk doesn’t make the key message clear enough',
            'The slides need nicer colors',
            'Your testers were the wrong people',
          ],
          right: 1,
          why: 'When most of an audience takes away a different point, the talk sent it. Say the message earlier, repeat it, and cut what pulls attention elsewhere.',
        },
      },
      {
        lab: {
          title: 'A test run at the round table',
          at: 1,
          intro: 'Come to the round table. Nasser has brought two first-year students who know nothing about your field. Give them your ten minutes.',
          steps: [
            { do: 'Give the talk and hand out the form', see: 'Eight minutes ten seconds, inside your budget. Both first-years fill in the form. One writes the main point as “tutoring works”; the other as your key message.' },
            { do: 'Read question two', see: 'Both got lost on slide four, where a regression table appears. One writes: “What does β mean?”' },
            { do: 'Choose the fix for slide four', ask: 'Which change best fixes slide four for this audience?', replies: ['Explain the β symbol in more detail', 'Replace the table with one bar chart and a claim title', 'Skip slide four and say nothing'], right: 1, why: 'Non-experts don’t need the model, only what it found. A bar chart with a claim title shows the gap at a glance, and the table moves to a backup slide.' },
            { do: 'Read question four', see: 'Both want you to keep the opening question about failing a quiz. It made them listen, they write.' },
          ],
          record: 'Write down the two changes you will make, and the one thing your testers said to keep.',
          after: 'Two strangers just told you exactly where the talk breaks. That is worth more than an hour of polishing alone.',
        },
      },
      { say: 'Now your own recording. Score it with the rubric you built in lesson six: claim, evidence, clarity, timing. Be as fair to yourself as to a student.' },
      {
        say: 'If your testers are willing, have them score the same four criteria, so the scores can be compared.',
        board: {
          title: 'Scoring your recording',
          lines: [
            'Claim: is the key message said, early and again?',
            'Evidence: is each claim backed on screen?',
            'Clarity: any jargon, any slide too full?',
            'Timing: under eight minutes, with room for questions?',
          ],
        },
      },
      {
        solve: {
          title: 'Your average across raters',
          prompt: 'Three people scored your talk on a 12-point rubric: you gave 9, tester one gave 7 and tester two gave 8. What is the average score?',
          answer: 8,
          unit: 'points',
          hints: [
            'Add the three scores.',
            '9 + 7 + 8 = 24. Divide by 3.',
          ],
          solution: '(9 + 7 + 8) ÷ 3 = 24 ÷ 3 = 8 points out of 12. Notice you scored yourself highest; most speakers do.',
          after: 'You rated yourself a point above your testers. That gap is normal, and it is why we ask others.',
        },
      },
      {
        say: 'You will get more ideas than you can use. Choose with this order in mind.',
        board: {
          title: 'Which changes first?',
          lines: [
            '1. Anything that hides the key message',
            '2. Places where people got lost',
            '3. Running over time',
            '4. Looks: colors, fonts, transitions',
          ],
        },
      },
      { say: 'Two changes, done well, beat ten done halfway. Make them, then run it once more and time it.' },
      {
        check: {
          ask: 'One tester loved the talk; another said it was confusing in the middle. What is the best response?',
          replies: [
            'Trust the one who liked it',
            'Look at the middle again, since one lost listener can stand for many',
            'Average the two and change nothing',
            'Ask a third person and go with the majority',
          ],
          right: 1,
          why: 'Praise and confusion aren’t a vote. A specific place where someone got lost is a clue worth checking, because others in the real audience may get lost there too.',
        },
      },
      { say: 'Keep a short change log: the date, what testers said, what you changed. In an interview, that log becomes your story.' },
      {
        note: {
          prompt: 'Write your change log entry: what your testers said, the two changes you chose, and why those two.',
          example: 'Mar 8. Both lost on slide 4 (table). One missed the key message. Changes: table → bar chart; say key message at 1:00 and at the end.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time is the real thing. You will give it, handle the questions, and learn how to show this work to anyone who asks.' },
    ],
    recap: [
      'Test on a small audience like the real one, with a four-question form filled in straight after.',
      'If testers can’t say your key message back, fix that before anything else.',
      'Score your recording with your rubric, pick the two changes that matter most, and log them.',
    ],
    words: [
      { term: 'test run', means: 'a full practice talk given to a few people before the real one' },
      { term: 'feedback form', means: 'a few set questions the audience answers in writing after a talk' },
      { term: 'change log', means: 'a dated record of what feedback you got and what you changed because of it' },
      { term: 'self-assessment', means: 'scoring your own work against the same rubric others use' },
    ],
    homework: {
      deed: 'Give a test run to two or three people, collect forms, and make two changes',
      how: 'Give your talk to two or three people like your real audience, in person or on a video call. Hand them the four-question form right after. Score your own recording with your rubric. Pick the two most important changes, make them, run the talk once more with a timer, and write the change log.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'grad603-16',
    title: 'Your project: give it, and show it',
    minutes: 13,
    goals: [
      'Give your talk to the real audience and handle the questions well',
      'Check what the audience took away with a one-question exit ticket',
      'Describe the project on a résumé, in a portfolio and in an interview',
    ],
    steps: [
      {
        say: 'The day has come. Today: giving the talk, taking the questions, and turning the whole project into something you can show.',
        board: {
          title: 'GRAD 603 · Your Project: Give It',
          lines: [
            'Arrive early; test the screen',
            'Give it; take questions well',
            'Exit ticket: did the message land?',
            'Show it: résumé, portfolio, interview',
          ],
        },
      },
      {
        say: 'Arrive fifteen minutes early. Most disasters are technical and preventable.',
        board: {
          title: 'The fifteen-minute check',
          lines: [
            'Slides on the real screen, from the back row',
            'Clicker or keyboard works; a copy on a USB or the cloud',
            'Water, a timer you can see, notes in order',
            'A PDF backup in case the software fails',
          ],
        },
      },
      { say: 'Then breathe. A slow breath out, longer than the breath in, settles the body. Begin with the opening you have said a hundred times.' },
      { say: 'Questions next. Repeat or rephrase each one so the whole room hears it, and to buy yourself a moment to think.' },
      {
        say: 'Most questions fall into a few kinds. Have a move for each.',
        board: {
          title: 'Handling questions',
          lines: [
            'Clear question: answer briefly, check it helped',
            'Don’t know: say so, and how you’d find out',
            'A long comment: thank them, find the question',
            'Off topic: offer to talk after',
          ],
        },
      },
      {
        check: {
          ask: 'Someone asks a question you can’t answer. What is the best response?',
          replies: [
            'Make up a plausible answer',
            '“I don’t know, but here’s how I’d find out, and I’m happy to follow up.”',
            '“That’s not really relevant.”',
            'Move on to the next person without answering',
          ],
          right: 1,
          why: 'Honesty with a plan shows you know the limits of your work, as you saw in the conference lesson. A bluff can be caught, and a dismissal loses the room.',
        },
      },
      { say: 'Before people leave, ask for one line on a card or a quick form: “What is the one thing you’ll remember?” That is your exit ticket.' },
      { say: 'Afterward, send a short thank-you to the host and anyone who asked a question you promised to follow up on. Do it the same day.' },
      {
        solve: {
          title: 'Did the message land?',
          prompt: 'Twelve people heard your talk. On the exit ticket, 9 wrote something that matches your key message. What percentage got it?',
          answer: 75,
          unit: '%',
          hints: [
            'Divide those who got it by everyone: 9 ÷ 12.',
            '9 ÷ 12 = 0.75. Turn that into a percentage.',
          ],
          solution: '9 ÷ 12 = 0.75 = 75%. Three in four people left with your key message, a strong result for a first talk.',
          after: 'Seventy-five percent is real evidence. That number goes straight into your teaching statement.',
        },
      },
      { say: 'Now show it. A project nobody hears about helps only the people in the room. Three places to put it.' },
      {
        say: 'On a résumé, write one line: a strong verb, what you did, for whom, and a result with a number.',
        board: {
          title: 'Showing the project',
          lines: [
            'Résumé: “Designed and gave a 10-minute talk…”',
            'Portfolio: slides, plan, change log, feedback',
            'Interview: the story, told in STAR order',
            'STAR: situation, task, action, result',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line best describes the project?',
          replies: [
            'Responsible for presentations',
            'Gave a talk about my research',
            'Designed, tested and gave a 10-minute talk to 12 peers; 75% recalled its key finding',
            'Excellent communication skills',
          ],
          right: 2,
          why: 'It names actions, an audience and a measured result. “Responsible for” and “excellent communication skills” are claims anyone can write; numbers make yours believable.',
        },
      },
      {
        code: {
          title: 'Résumé line and interview story',
          kind: 'write',
          prompt: 'Write one résumé line for your project (a strong verb, the audience and a number). Then, on a new paragraph, the interview story in STAR order: situation, task, action, result, in four to six sentences.',
          starter: 'Responsible for presentations. I have excellent communication skills.',
          tests: [
            { name: 'No empty résumé phrases', lacks: 'responsible for|excellent communication|team player|hard[- ]working', flags: 'i' },
            { name: 'Starts with a strong verb', uses: '^\\s*(designed|gave|delivered|presented|built|led|taught|created|planned|developed)\\b', flags: 'i' },
            { name: 'Includes a number', uses: '\\d', flags: '' },
            { name: 'Two paragraphs: the line, then the story', paragraphs: [2, 2] },
            { name: 'The story names what you did and what happened', uses: '\\bI (designed|gave|tested|changed|built|replaced|asked|ran|planned|cut)\\b', flags: 'i' },
            { name: 'Between 70 and 200 words', words: [70, 200] },
          ],
          hints: [
            'Line: “Designed, tested and gave a 10-minute talk on … to 12 …; 75% recalled the key finding.” Then a blank line.',
            'Story: the situation (who needed it), the task (ten minutes, non-experts), what you did (test run, two changes), and the result (the exit tickets).',
          ],
          solution: 'Designed, tested and gave a 10-minute talk on peer tutoring to 12 first-year students; 75% recalled its key finding.\n\nOur department wanted new students to know that tutoring helps, but past talks on it had been dull and full of tables. My task was to explain our study to non-experts in ten minutes. I planned the talk backward from one key message, tested it on two first-years, and replaced a confusing regression table with a single bar chart. On the day, I asked everyone to write the one thing they would remember, and nine of twelve wrote our main finding. Two students signed up for tutoring that week.',
          review: 'Does the line start with a verb and carry a number? Does the story move clearly from situation to result, with the person’s own actions in the middle?',
          after: 'That story answers “Tell me about a time you explained something complex,” a question asked in nearly every interview.',
        },
      },
      { say: 'What next? Your campus teaching center may offer a teaching certificate, and clubs like Toastmasters give steady speaking practice for a small fee.' },
      { say: 'And if you are writing a dissertation, GRAD 604 takes you through it, from the question to the defense, where these talk skills matter most.' },
      {
        explain: {
          ask: 'Looking back on the whole project, what was the single most useful step, and why?',
          look: ['test', 'feedback', 'key message', 'change'],
          model: 'The test run was most useful. I thought the talk was clear, but two strangers showed me exactly where they got lost and that one of them missed my key message. Fixing those two things mattered more than all my polishing.',
        },
      },
      { pause: PAUSE },
      { say: 'You planned, built, tested and gave a real talk, and you can prove it. That is the whole class in one project. Well done. The final test is next.' },
    ],
    recap: [
      'Arrive early, test the screen, have a PDF backup, and open with the lines you have practiced.',
      'Repeat each question, answer briefly, and say “I don’t know” with a plan when you don’t.',
      'Use an exit ticket to measure whether the message landed, and keep the number as evidence.',
      'Show the project: a résumé line with a number, a portfolio of materials, and a STAR story for interviews.',
    ],
    words: [
      { term: 'tech check', means: 'testing the screen, slides, clicker and sound before a talk begins' },
      { term: 'Q&A', means: 'the question-and-answer period after a talk' },
      { term: 'STAR', means: 'a way to tell a work story: situation, task, action, result' },
      { term: 'portfolio', means: 'a collection of your work and its evidence, shared with employers or committees' },
    ],
    homework: {
      deed: 'Give your talk to the real audience, collect exit tickets, and log the result',
      how: 'Arrive early and run the tech check. Give the talk, take questions, and hand out a one-question exit ticket: “What will you remember?” Count how many match your key message. Then write your résumé line and STAR story, and put the slides, plan, change log and results in one folder as your portfolio piece.',
      link: 'https://www.toastmasters.org/',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which learning goal could a teacher actually check at the end of a class?',
    replies: [
      'Students will appreciate good writing',
      'Students will be able to rewrite a wordy sentence in under 15 words',
      'Students will understand grammar',
      'Students will be exposed to editing',
    ],
    right: 1,
    why: 'Rewriting a sentence is something you can watch and mark. “Appreciate,” “understand” and “be exposed to” can’t be seen, so you couldn’t know if you’d reached them.',
  },
  {
    ask: 'In backward design, what do you decide immediately after the learning goal?',
    replies: [
      'The activities',
      'The slides',
      'The evidence that would show students reached the goal',
      'The reading list',
    ],
    right: 2,
    why: 'Goal, then evidence, then activities. Knowing what proof you’ll accept tells you which activities are worth the time.',
  },
  {
    ask: 'Your 50-minute lesson is running long with ten minutes left and the practice still to do. What should you cut?',
    replies: [
      'The student practice',
      'The closing check, then the practice',
      'Nothing; talk faster',
      'Some of your own talking',
    ],
    right: 3,
    why: 'Practice is where learning happens, so protect it. Trim your explanation first.',
  },
  {
    ask: 'Which is the best opening question for a class discussion of a historical document?',
    replies: [
      'What was the date of the document?',
      'Who signed the document?',
      'Which sentence in it would a skeptic challenge first, and why?',
      'Was the document long?',
    ],
    right: 2,
    why: 'It asks for a choice and a reason, so there are many good answers and the discussion has somewhere to go. The others have one short answer.',
  },
  {
    ask: 'You ask an open question and nobody speaks. What is the best move?',
    replies: [
      'Wait several slow seconds, or have pairs talk first',
      'Answer the question yourself right away',
      'Call on the quietest student by name',
      'Move to a different topic',
    ],
    right: 0,
    why: 'Silence is thinking time. A pause, or a minute of pair talk, gets more students ready to speak, and nobody is put on the spot.',
  },
  {
    ask: 'A lab group is stuck. What should you do before giving them a hint?',
    replies: [
      'Do the step for them',
      'Tell them to ask another group',
      'Wait until they finish',
      'Ask what they’ve tried and what they expected',
    ],
    right: 3,
    why: 'Asking what they tried shows where they’re stuck and teaches them to troubleshoot; often they find the fix themselves.',
  },
  {
    ask: 'Your conference slot is 12 minutes with 3 for questions, and you take about 1.5 minutes a slide. About how many slides?',
    replies: ['4', '6', '8', '12'],
    right: 1,
    why: '12 − 3 = 9 minutes of talking. 9 ÷ 1.5 = 6 slides.',
  },
  {
    ask: 'Which slide title is best for a bar chart showing that tutoring raised test scores?',
    replies: [
      'Results',
      'Figure 3',
      'Tutoring raised average scores by seven points',
      'Bar chart of mean scores by condition',
    ],
    right: 2,
    why: 'A claim title tells the audience what to see in the figure. “Results” and “Figure 3” say nothing, and a description of the chart only labels it.',
  },
  {
    ask: 'In a talk’s question period, someone asks about something you never measured. What is the best response?',
    replies: [
      'Guess confidently',
      'Say you didn’t measure it, explain what you’d expect and why, and say how you’d test it',
      'Say it’s outside the topic and move on',
      'Say the paper explains it',
    ],
    right: 1,
    why: 'Honesty about the limit plus reasoning shows command of the work. A bluff can be caught, and a dodge looks evasive.',
  },
  {
    ask: 'Explaining your research to a neighbor, how should you begin?',
    replies: [
      'With a person’s problem that the research is about',
      'With the method, so they trust the result',
      'With a definition of every technical term',
      'With the full list of results',
    ],
    right: 0,
    why: 'People need a reason to care before they will follow details. Start with the human problem, then say what you found in plain words, and why it matters.',
  },
  {
    ask: 'A rubric row reads “Evidence: good / okay / bad.” What is its main weakness?',
    replies: [
      'It has too few criteria',
      'It should use letter grades',
      'It needs a fourth level',
      'Its levels aren’t described, so two markers may score the same work differently',
    ],
    right: 3,
    why: 'A rubric is fair only when each level says what the work looks like, such as “two or more cited sources tied to the claim.” Labels alone leave every marker to guess.',
  },
  {
    ask: 'A chart in your talk shows two groups in red and green with a small legend. What is the best fix?',
    replies: [
      'Use blue and orange and label each line or bar directly',
      'Make the legend larger',
      'Add a third color',
      'Move the legend to the next slide',
    ],
    right: 0,
    why: 'Red against green is the most common color-blind trap. Blue and orange stay distinct for most viewers, and direct labels save everyone a trip to the legend.',
  },
  {
    ask: 'You speak at 140 words a minute. Your slot is 10 minutes with 2 for questions. About how many words should your spoken talk have at most?',
    replies: ['1,400', '1,120', '980', '1,680'],
    right: 1,
    why: 'Talking time is 10 − 2 = 8 minutes, and 8 × 140 = 1,120 words. Aim a little under that to allow for a slow start.',
  },
  {
    ask: 'As a TA in the U.S., a student’s parent emails asking for the student’s grades. What should you do?',
    replies: [
      'Send them, because the parent pays tuition',
      'Send only the final grade',
      'Politely decline: under FERPA you need the student’s written consent',
      'Forward the email to the whole section',
    ],
    right: 2,
    why: 'FERPA gives college students the rights to their own records. Without the student’s written consent, a polite no with a pointer to the registrar is correct.',
  },
  {
    ask: 'Which sentence makes the strongest result line in a conference abstract?',
    replies: [
      'Results will be discussed at the conference.',
      'Important patterns emerged.',
      'The findings have major implications for the field.',
      'Students tutored weekly scored 8 points higher than matched peers.',
    ],
    right: 3,
    why: 'Reviewers want a real finding: who, what and how much. Promises of results to come read as “no result yet.”',
  },
  {
    ask: 'A reporter asks, “So your study proves tutoring causes better grades?” Your study showed only a link. What is the best answer?',
    replies: [
      '“We found a link, about 8 points on average, but we can’t yet prove tutoring caused it.”',
      '“Yes, it proves it.”',
      '“No comment.”',
      '“You’d have to read the paper.”',
    ],
    right: 0,
    why: 'It corrects the overclaim in plain words and gives the real number. A yes becomes a false headline; a dodge leaves the reporter to guess.',
  },
  {
    ask: 'Six weeks into your section, what is the best way to learn how it’s going while you can still change things?',
    replies: [
      'Wait for end-of-term evaluations',
      'Ask the three students who talk most',
      'Run an anonymous start-stop-continue form, then report back what you’ll change',
      'Assume no complaints means all is well',
    ],
    right: 2,
    why: 'Mid-term, anonymous feedback reaches every student while there is time to act, and telling them what you’ll change builds trust.',
  },
  {
    ask: 'Which opening is strongest for a ten-minute talk?',
    replies: [
      '“Hi, my name is Sam, and here is my outline.”',
      '“Raise your hand if you’ve ever failed a quiz you studied for.”',
      '“Thank you for having me today.”',
      '“This talk is about tutoring.”',
    ],
    right: 1,
    why: 'A question gives the audience a reason to listen in the first seconds. Names, thanks and outlines can go on the title slide or into a host’s introduction.',
  },
  {
    ask: 'After a test run, two of three testers state a main point that isn’t your key message. What should you fix first?',
    replies: [
      'The slide colors and fonts',
      'The length of the question period',
      'Nothing; they weren’t listening',
      'Make the key message clearer: say it earlier, repeat it, and cut what distracts from it',
    ],
    right: 3,
    why: 'If most testers leave with a different point, the talk sent it. Anything that hides the key message comes before looks or timing.',
  },
  {
    ask: 'Which résumé line best shows the talk you gave?',
    replies: [
      'Designed and gave a 10-minute talk to 12 peers; 75% recalled its key finding',
      'Responsible for presentations',
      'Excellent communication skills',
      'Gave a talk',
    ],
    right: 0,
    why: 'A strong verb, an audience and a measured result make the line believable. The others are claims anyone could write.',
  },
];
