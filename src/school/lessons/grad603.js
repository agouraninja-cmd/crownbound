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
];
