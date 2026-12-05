// JOUR 201 — Interviewing & Feature Writing. Professor Walter Szymanski, the Newsroom (the
// Herald House). Preparing and running an interview, finding stories and sources,
// the structure and voice of a feature, and profiles and long-form writing. Its
// stations: 0 the demonstration table, 1 the copy desk, 2 the hand press. The
// people: Jun, the cub reporter, and Rosalind, the copy editor. The shape of a
// lesson is in ./index.js. JOUR 101 taught the news story; this class is the
// slower kind. Media law, sources' ground rules and corrections are JOUR 202's.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'jour201-1',
    title: 'Preparing and conducting an interview',
    minutes: 13,
    goals: [
      'Prepare for an interview with research, a goal and open questions',
      'Follow up on what a person says, and use silence',
      'Record and close an interview the right way',
    ],
    steps: [
      {
        say: 'Welcome back. In 101 you wrote the news. Now we learn to get people to tell you what is true. Most of a good story is a good interview.',
        board: {
          title: 'JOUR 201 · Lesson 1: The interview',
          lines: [
            'Prepare: research, a goal, 8 to 10 questions',
            'Ask open questions, in a good order',
            'Listen, follow up, let silence work',
            'Close well, and check facts afterward',
          ],
        },
      },
      { say: 'An interview is a conversation with a purpose. You are not there to collect answers. You are there to find the story in what a person knows.' },
      {
        say: 'Preparation first. Before you ask anyone anything, learn what you can on your own. Never ask what a quick search would have told you.',
        board: {
          title: 'Before the interview',
          lines: [
            'Research: their work, past stories, public records',
            'Goal: what do I need to leave with?',
            'Write 8 to 10 questions, ranked',
            'Tell them the topic and how long it will take',
          ],
        },
      },
      { say: 'Why research? It shows respect, it saves the person’s time, and it lets you ask the questions only they can answer. Experts hate repeating the basics.' },
      {
        say: 'Now the heart of it: open and closed questions. A closed question gets yes, no or a number. An open question gets a story.',
        board: {
          title: 'Open and closed questions',
          lines: [
            'Closed: "Did you like the job?" → "Yes."',
            'Open: "What was your first week like?"',
            'Starters: Tell me about… Walk me through…',
            'Starters: What was that like? How did you… Why?',
          ],
        },
      },
      { say: 'Use closed questions to confirm facts, like a name or a date. Use open ones for the rest: how, what, tell me, walk me through.' },
      { say: 'Order matters. Start with easy, human questions to settle you both. Save hard ones for later, once there is trust, and ask them plainly.' },
      { say: 'One habit: ask one question at a time. Ask two at once and the person answers the easy one, and you lose the other.' },
      {
        check: {
          ask: 'You are interviewing a baker. Which question is most likely to get a story?',
          replies: [
            'Is baking hard work?',
            'Walk me through a day at the bakery, starting when you wake up.',
            'Do you start early?',
          ],
          right: 1,
          why: 'It cannot be answered with yes or no, and it invites a sequence of scenes. The other two get one-word answers and leave you doing all the work.',
        },
      },
      {
        lab: {
          title: 'Jun interviews a baker',
          at: 0,
          intro: 'Come to the demonstration table. Jun is talking to a baker named Hana Brooks, and we are going to watch what his questions get him.',
          steps: [
            {
              do: 'Read Jun’s list of questions to Ms. Brooks',
              see: 'Every question starts with "Is," "Do" or "Did." The answers come back as "Yes." "No." "Two years." Jun’s notebook has three words after ten minutes.',
            },
            {
              do: 'Pick the better rewrite',
              ask: 'Jun wants to ask "Is running a bakery hard?" What is the better way to ask it?',
              replies: [
                'What is the hardest part of running a bakery?',
                'Running a bakery is hard, right?',
                'Would you say it is hard or easy?',
              ],
              right: 0,
              why: 'It is open and it asks for a moment, not an opinion in a word. The others lead the witness or give only two choices.',
            },
            {
              do: 'Ask the new question and listen',
              see: 'Ms. Brooks laughs. "The oven died on opening day. I baked the first forty loaves in my sister’s kitchen." Jun’s pencil is already moving.',
            },
            {
              do: 'Decide what to do next',
              ask: 'Jun’s next question on his list is about hours. What should he do?',
              replies: [
                'Go on to the hours, because he planned that question',
                'Ask about the oven dying: "What happened next?"',
                'Change the subject so she is not embarrassed',
              ],
              right: 1,
              why: 'The oven story is the story. A good interviewer drops the list to follow it. Lists are for getting started, not for steering away from something good.',
            },
            {
              do: 'Stay quiet for five seconds after her answer',
              see: 'Ms. Brooks looks at her hands. Then she adds, quietly, what she had not meant to say: that she nearly gave up that morning. Jun has his best quote.',
            },
          ],
          record: 'In your own words: what did the silence do that another question could not have done?',
          after: 'Follow the story, not the list. And remember the silence. Most people fill it with something true.',
        },
      },
      {
        say: 'Following up is the craft. The best question is usually the next one: What do you mean? Can you give an example? Then what?',
        board: {
          title: 'Follow-up questions',
          lines: [
            'What do you mean by…?',
            'Can you give me an example?',
            'Then what happened?',
            'How did that feel? Why do you think that is?',
          ],
        },
      },
      { say: 'Take notes even if you record. Write the best quotes word for word, verbatim, and mark them. Recorders fail, and notes show what struck you.' },
      { say: 'About recording: laws differ by state, and some need everyone to agree. Check your state, and always say you are recording.' },
      {
        say: 'At the end, ask two questions every time. They have rescued more of my stories than anything else I know.',
        board: {
          title: 'Close every interview with',
          lines: [
            '"Is there anything I should have asked?"',
            '"Who else should I talk to?"',
            'Confirm spelling and title before you leave',
            'Ask if you may call back for facts',
          ],
        },
      },
      {
        check: {
          ask: 'You have finished your questions and the interview feels done. What should you still ask?',
          replies: [
            'Nothing, because you do not want to waste their time',
            'What the person thinks of your questions',
            'Is there anything I should have asked, and who else should I talk to?',
          ],
          right: 2,
          why: 'The first often gets the best answer of the day, and the second gives you your next source. Both cost thirty seconds.',
        },
      },
      {
        note: {
          prompt: 'Think of someone you would like to interview. Write five open questions you would ask, and the one you would save for last.',
          example: 'My grandfather: What was your first job? Walk me through the day you moved here. Last: What do you wish you had asked your own father?',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Turn closed questions into open ones',
          kind: 'write',
          prompt: 'You are interviewing the baker Hana Brooks. Rewrite the three closed questions as three open questions, one per line, each ending in a question mark. Begin each with What, How, Why, Tell me or Walk me through.',
          starter: 'Is it hard to run a bakery?\nDo you like your job?\nDid you always want to be a baker?',
          tests: [
            { name: 'Three questions', count: '\\?', min: 3, max: 3 },
            { name: 'None starts with Is, Are, Do, Does, Did, Was, Were, Can, Could, Have, Has, Will or Would', lacks: '^(Is|Are|Do|Does|Did|Was|Were|Can|Could|Have|Has|Will|Would)\\b', flags: 'im' },
            { name: 'Each begins with What, How, Why, Tell me, Walk me through or Describe', count: '^(What|How|Why|Tell me|Walk me through|Describe)\\b', min: 3, flags: 'im' },
          ],
          hints: [
            'Change the first word. "Is it hard…" becomes "What is the hardest part of running a bakery?"',
            'Try "Walk me through…", "How did you…" and "Why did you…" to get a story.',
          ],
          solution: 'What was your first week at the bakery like?\nHow did you learn to make bread?\nWhy did you start this business?',
          review: 'Each question should be open, so that it cannot be answered with yes or no, and should begin with what, how, why, tell me, walk me through or describe.',
          after: 'Now each question asks for a story. Ask it, then stop talking.',
        },
      },
    ],
    recap: [
      'Prepare: research the person, set a goal, and rank eight to ten questions. Never ask what a quick search would answer.',
      'Ask open questions (what, how, tell me, walk me through). Use closed ones only to confirm facts.',
      'Follow the story, not the list: ask for examples, ask what happened next, and let silence work.',
      'Say you are recording (check your state’s law), take notes anyway, and end by asking what you missed and who else to talk to.',
    ],
    words: [
      { term: 'open question', means: 'a question that cannot be answered with yes or no and invites a story' },
      { term: 'closed question', means: 'a question answered with yes, no or a fact, useful for confirming details' },
      { term: 'follow-up', means: 'a question that goes deeper into what the person just said' },
      { term: 'goal', means: 'what you need to leave an interview with, set before you ask anything' },
      { term: 'verbatim', means: 'in the exact words someone used' },
    ],
    homework: {
      deed: 'Interview someone for 15 minutes about their work or their past',
      how: 'Pick a friend or relative. Write 8 open questions first. Ask permission to record and say you are doing so. Ask your questions, follow one thing up, and end with "What should I have asked?" Write down your best quote word for word. 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'jour201-2',
    title: 'Finding stories and sources',
    minutes: 13,
    goals: [
      'Tell a topic from a story and test an idea',
      'Pitch a story in three sentences',
      'Build a list of varied sources and keep their trust',
    ],
    steps: [
      {
        say: 'A feature is not found at a press conference. It is found by looking. Today: how to find a story worth telling, and who can tell it.',
        board: {
          title: 'JOUR 201 · Lesson 2: Stories and sources',
          lines: [
            'A topic is not a story: look for a person and a change',
            'Test an idea before you spend a week on it',
            'Pitch it in three sentences',
            'Find sources who differ, and keep their trust',
          ],
        },
      },
      {
        say: 'Start with the difference between a topic and a story. A topic is a subject. A story has a person, something at stake and a reason to tell it now.',
        board: {
          title: 'Topic or story?',
          lines: [
            'Topic: bike repair on campus',
            'Story: a junior who fixes 400 bikes free, at night,',
            'because the nearest shop is two miles away',
          ],
        },
      },
      { say: 'Where do ideas come from? Walk around. Notice what changed on your street. Read the agenda. Ask what bothers people. Write it down.' },
      {
        say: 'Before you commit, test the idea. If you cannot answer these five, you do not have a story yet. You have a topic with a nice title.',
        board: {
          title: 'Five tests for an idea',
          lines: [
            'Who is the person at the center?',
            'What is the change, the problem or the tension?',
            'Why now?',
            'Who will care, and why?',
            'Can I get access: to the person, to the place?',
          ],
        },
      },
      { say: 'Access is the one beginners forget. A great story that no one will talk about is one you cannot write. Check access first.' },
      {
        check: {
          ask: 'Which of these is a story idea, not a topic?',
          replies: [
            'Student debt',
            'Cafeterias',
            'The history of lunch',
            'A cook quitting after 22 years, and the 800 students she knew by name',
          ],
          right: 3,
          why: 'It has a person, something at stake and a reason to tell it now. The others are subjects. A story is a subject with a face and a turning point.',
        },
      },
      {
        say: 'Once you have the idea, pitch it, to an editor or to yourself. A pitch is three sentences, and it shows whether you know the story.',
        board: {
          title: 'The three-sentence pitch',
          lines: [
            '1. The person and the scene',
            '2. The angle: what is surprising or at stake',
            '3. Why now, and why our readers care',
          ],
        },
      },
      {
        say: 'Next, sources. A source is anyone or anything that gives you information: people who lived it, experts, officials, and documents and data.',
        board: {
          title: 'Kinds of sources',
          lines: [
            'People with direct experience: the heart of a feature',
            'Experts: researchers, professionals',
            'Officials: the people in charge, and their records',
            'Documents and data: logs, filings, reports',
            'People nearby: neighbors, rivals, critics',
          ],
        },
      },
      { say: 'The first source never has it all. At the end of every interview ask who else to talk to, and follow each lead. That chain is how stories grow.' },
      { say: 'Aim for variety. Do not call only officials. Talk to the people affected, and find one who disagrees. One voice is a press release.' },
      {
        lab: {
          title: 'Build a source map',
          at: 0,
          intro: 'Come to the demonstration table. Jun has pinned a story on the wall: a student who fixes bikes for free. Let’s map who to talk to.',
          steps: [
            {
              do: 'Pin the central person at the middle of the board',
              see: 'You write "Marcus Bell, junior, runs the repair stand" in the center. Around him, Jun has cards for a customer, the campus office and a friend.',
            },
            {
              do: 'Check his claim',
              ask: 'Marcus says he has fixed "over 400 bikes." What do you do?',
              replies: [
                'Print it, because he would know',
                'Ask to see his repair log and check it with a customer or two',
                'Round it up to 500 because it sounds better',
              ],
              right: 1,
              why: 'A person’s own count is a claim. A log is a document, and a customer is a second voice. Together they let you say it with confidence.',
            },
            {
              do: 'Look at the repair log',
              see: 'The notebook has 412 entries since August, with dates and a first name each. Rosalind, passing, nods: "A document. Now you can write 412, not about 400."',
            },
            {
              do: 'Choose a source who might disagree',
              ask: 'Which source brings a different view to the story?',
              replies: [
                'Marcus’s roommate, who likes him',
                'A campus official who worries about liability for unlicensed repairs',
                'A customer who got a free tune-up',
              ],
              right: 1,
              why: 'The official sees a risk Marcus does not. A story with a second view is fairer and harder to dismiss, and it often shows the real stakes.',
            },
          ],
          record: 'In your own words: which source on the map would change the story most, and why?',
          after: 'That is a source map. One person, one document, one critic, and the story already has a spine.',
        },
      },
      {
        say: 'Now keeping sources. Sources are people, and people talk to people they trust. Be on time, do what you said, tell them how you will use what they say.',
        board: {
          title: 'Keeping a source',
          lines: [
            'Keep your word, and call back',
            'Say plainly what the story is and who else you are talking to',
            'Thank them, and send them the published story',
            'Never promise to show them the story first',
          ],
        },
      },
      { say: 'Set ground rules before anyone says anything. By default, what a person tells you is on the record. Anything else is agreed in advance.' },
      { say: 'The details of off-the-record and background are for JOUR 202, along with the law. Today, remember one rule: talk about it before, not after.' },
      {
        check: {
          ask: 'When should you tell a source what is on the record and what is not?',
          replies: [
            'After the interview, when you see what they said',
            'Before the interview, so the rules are clear to both of you',
            'Never, since sources should assume nothing is recorded',
          ],
          right: 1,
          why: 'Agreeing on ground rules up front protects the person and you. Trying to take something back after it is said is where trust breaks down.',
        },
      },
      {
        note: {
          prompt: 'Write five story ideas you could find within a mile of where you sit. For one, name a person at the center and why it matters now.',
          example: 'The night janitor in my dorm who has worked here 19 years. What he has seen change, and why it matters now that the building closes in spring.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Pitch the bike stand',
          kind: 'write',
          prompt: 'Facts: Marcus Bell, a junior, runs a free bike repair stand outside the library each night. His log shows 412 repairs since August. The nearest shop is two miles away. Winter starts in November. Write a pitch in exactly three sentences.',
          starter: 'I want to write about bikes on campus.',
          tests: [
            { name: 'Three sentences', sentences: [3, 3] },
            { name: '25 to 70 words', words: [25, 70] },
            { name: 'Names the person, Marcus Bell', uses: 'Marcus Bell' },
            { name: 'Says why now (now, before winter, as winter comes)', uses: '\\b(now|this (fall|semester|winter)|before winter|as winter|with winter|when winter|winter (is|starts|comes|arrives))\\b', flags: 'i' },
            { name: 'Does not start with "I want to write about"', lacks: '^I want to write about', flags: 'i' },
          ],
          hints: [
            'Sentence one: the person and the scene, such as Marcus Bell fixing bikes outside the library at night.',
            'Sentence two: what is at stake, like the two-mile walk to a shop. Sentence three: why now, before winter.',
          ],
          solution: 'Marcus Bell, a junior, fixes bikes for free outside the library every night, and his log shows 412 repairs since August. The nearest repair shop is two miles from campus, so his stand is how many students stay on two wheels. Now, with winter coming, we can ask what happens when he can no longer work outside.',
          review: 'The pitch should name the person, show a scene, give the stakes, and say why the story is timely. It should not be a topic ("bikes on campus"), and it should be three sentences.',
          after: 'Now an editor can say yes or no in ten seconds. That is what a pitch is for.',
        },
      },
    ],
    recap: [
      'A topic is a subject. A story has a person, something at stake and a reason to tell it now.',
      'Test an idea: who is at the center, what is the tension, why now, who cares and can I get access.',
      'A pitch is three sentences: the person and scene, the angle, and why now.',
      'Use varied sources, including documents and a critic. Keep trust, and set the ground rules before the interview.',
    ],
    words: [
      { term: 'topic', means: 'a subject, such as student debt, without a person or a reason to tell it now' },
      { term: 'angle', means: 'the particular way into a story that makes it surprising or specific' },
      { term: 'pitch', means: 'a short description of a story idea, given to an editor to get a yes' },
      { term: 'source', means: 'a person or a document that gives you information' },
      { term: 'access', means: 'the ability to reach a person or place so you can report the story' },
      { term: 'ground rules', means: 'the agreement about what you may use and how, set before an interview' },
      { term: 'on the record', means: 'what a person says that you may use with their name, the default' },
    ],
    homework: {
      deed: 'Find one story near you and pitch it in three sentences',
      how: 'Look around your campus, workplace or neighborhood for a person with something changing. Write a three-sentence pitch. Then list five sources, with what each knows and one who might disagree. Contact one and ask for ten minutes. 25 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'jour201-3',
    title: 'Structure and voice in a feature',
    minutes: 13,
    goals: [
      'Build a feature from a scene, a nut paragraph, a body and an ending',
      'Show with concrete detail instead of telling with labels',
      'Keep every scene reported, never invented',
    ],
    steps: [
      {
        say: 'A news story is a pyramid, and readers leave when they have the news. A feature is a journey. Readers stay if you give them a reason.',
        board: {
          title: 'JOUR 201 · Lesson 3: Structure and voice',
          lines: [
            'Open with a small scene',
            'Say why it matters in a nut paragraph',
            'Build the body from scene, quote and fact',
            'End on an image, not a summary',
          ],
        },
      },
      {
        say: 'Here is the standard shape of a feature. Not every feature follows it, but when you do not know what to do, this one works.',
        board: {
          title: 'The shape of a feature',
          lines: [
            'Scene: one person, one moment, one place',
            'Nut paragraph: what this is about, and why now',
            'Body: scene, quote, context, scene again',
            'Ending: an image or a line that echoes the start',
          ],
        },
      },
      { say: 'The scene lead is a small, concrete moment: one person doing one thing in one place. Use what you saw and heard. It pulls readers in.' },
      {
        say: 'Compare. "Marcus Bell is a dedicated student who loves bikes" tells. "At 11 p.m., Marcus Bell is on his third flat tire" shows.',
        board: {
          title: 'Tell or show?',
          lines: [
            'Tell: Marcus is dedicated and hardworking.',
            'Show: Marcus is on his third flat of the night, grease',
            'to his elbows, a radio humming on the stand.',
          ],
        },
      },
      { say: 'A scene alone leaves the reader asking: so what? The nut paragraph answers. It says what the story is about and why it matters.' },
      {
        check: {
          ask: 'A feature opens with a baker pulling bread at 4 a.m. Which sentence works best as the nut paragraph that follows?',
          replies: [
            'Bread is made with flour, water, salt and yeast.',
            'She works very hard.',
            'Hana Brooks is the last baker in a town that once had nine, and wants an heir.',
          ],
          right: 2,
          why: 'It says what the story is about, a last baker and a handoff, and why it matters. The others are a fact with no story and a label with no detail.',
        },
      },
      { say: 'The nut paragraph sits near the top, usually a few paragraphs in, sooner in a short piece. A feature without one wanders, and readers can feel it.' },
      { say: 'The body alternates: a scene, a quote, some context, back to a scene. Pay the reader with something new in every section.' },
      { say: 'The ending, or kicker, is what a reader keeps. Do not summarize or write "only time will tell." Return to the opening image or a detail.' },
      {
        lab: {
          title: 'Rosalind edits a feature draft',
          at: 1,
          intro: 'Come to the copy desk. Rosalind has a feature draft with her red pencil down. She wants your help finding what is flat.',
          steps: [
            {
              do: 'Read the draft’s opening line',
              see: 'It reads: "Marcus Bell is a passionate and dedicated student who loves bikes." Rosalind circles passionate, dedicated and loves in red.',
            },
            {
              do: 'Say what is wrong with it',
              ask: 'Why does Rosalind circle those words?',
              replies: [
                'They are labels. They tell the reader what to think without showing him anything.',
                'They are too long and need to be shorter.',
                'They are not true.',
              ],
              right: 0,
              why: 'Labels like passionate and dedicated are opinions the reader has no reason to believe yet. A detail lets the reader decide for themselves.',
            },
            {
              do: 'Hunt through Jun’s notes for a concrete detail',
              see: 'Jun’s notes have it: grease to his elbows, a radio on the stand, a hand-lettered sign that says "Free fixes — tips in the jar," a jar with a few dollars in it.',
            },
            {
              do: 'Pick the best new opening',
              ask: 'Which opening would Rosalind keep?',
              replies: [
                'Marcus Bell is very hardworking.',
                'At 11 p.m., Marcus Bell is on his third flat of the night, grease to his elbows.',
                'Many students have bikes.',
              ],
              right: 1,
              why: 'It puts a person in a place doing something, and every word is a detail Jun saw. The others are labels and a generalization.',
            },
          ],
          record: 'In your own words: what is one label you often use that could be replaced by a detail?',
          after: 'A detail beats an adjective every time. Look for the object, the action, the line of dialogue.',
        },
      },
      {
        say: 'Voice is how your writing sounds. In a feature it is plain, specific and alive: concrete nouns, strong verbs, short sentences.',
        board: {
          title: 'The feature voice',
          lines: [
            'Concrete nouns: a wrench, not "a tool"',
            'Strong verbs: she hauls, he squints',
            'Specifics: 412 repairs, not "a lot"',
            'No clichés, and few adjectives',
            'Read it aloud: it should sound like a person',
          ],
        },
      },
      { say: 'Cut clichés like "a roller coaster of emotions." If you have heard a phrase a hundred times, your reader has too. Find the fresh, exact word.' },
      { say: 'Keep your tense steady. A scene you watched can run in the present, but earlier events stay in the past. Stay out of the story yourself.' },
      {
        say: 'One hard rule, because features tempt writers to cheat. Everything in a feature is reported. Never invent a scene, quote or person.',
        board: {
          title: 'Features are still journalism',
          lines: [
            'Describe what you saw, or what sources told you',
            'Attribute scenes you did not witness',
            'Quote exactly, never invent dialogue',
            'No made-up details, no composites',
          ],
        },
      },
      {
        check: {
          ask: 'You were not there when Marcus fixed his first bike, but he told you about it. How do you write the scene?',
          replies: [
            'Tell it as Marcus remembers it, attributed to him, with only the details he gave',
            'Invent what the garage looked like so it feels vivid',
            'Leave it out, since only events you saw can be in a feature',
          ],
          right: 0,
          why: 'You can reconstruct a scene from a source, as long as you attribute it and stick to what he told you. Inventing a detail is fabrication, even a small one.',
        },
      },
      {
        explain: {
          ask: 'In your own words, why does a feature open with a scene but still need a nut paragraph?',
          look: ['scene', 'why', 'matters', 'reader'],
          model: 'A scene pulls the reader in with a concrete moment, but it does not say why the story matters. The nut paragraph tells the reader what the story is about and why they should keep reading.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Show it, do not tell it',
          kind: 'write',
          prompt: 'Details from your notes: 11 p.m., Marcus is on his third flat tire of the night, grease to his elbows, a radio humming, and a hand-lettered sign: "Free fixes — tips in the jar." Rewrite the flat line in 2 to 4 sentences, using the details.',
          starter: 'Marcus is very passionate and hardworking, and the stand is messy.',
          tests: [
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: '20 to 70 words', words: [20, 70] },
            { name: 'No labels (passionate, hardworking, dedicated, very, messy, amazing)', lacks: '\\b(passionate|hardworking|dedicated|very|messy|amazing)\\b', flags: 'i' },
            { name: 'Uses at least one concrete detail from the notes', uses: '\\b(grease|jar|sign|tire|radio|flat)\\b', flags: 'i' },
          ],
          hints: [
            'Drop the labels: passionate, hardworking and messy tell the reader what to think.',
            'Put Marcus in a place doing something: third flat tire, grease to his elbows, a radio, the sign.',
          ],
          solution: 'At 11 p.m., Marcus Bell is on his third flat tire of the night, grease to his elbows. A radio hums beside a hand-lettered sign that reads, "Free fixes — tips in the jar."',
          review: 'The rewrite should show Marcus in a place doing something, using details from the notes, and should drop the labels passionate, hardworking and messy.',
          after: 'You never said he was dedicated. The reader just thought it. That is voice.',
        },
      },
    ],
    recap: [
      'A feature has a scene, a nut paragraph that says why it matters, a body that alternates scene, quote and fact, and an ending.',
      'The nut paragraph answers "so what?" and usually comes a few paragraphs after the opening scene.',
      'Show with concrete nouns, strong verbs and specifics instead of labels like passionate or dedicated.',
      'Everything in a feature is reported. Attribute scenes you did not see, and never invent a detail, a quote or a composite.',
    ],
    words: [
      { term: 'scene lead', means: 'an opening that shows one person in one place doing one thing' },
      { term: 'nut paragraph', means: 'the paragraph that says what a feature is about and why it matters' },
      { term: 'kicker', means: 'the final line or image of a feature' },
      { term: 'voice', means: 'how a piece sounds: its word choice, rhythm and tone' },
      { term: 'composite', means: 'an invented person built from several real ones, which is not allowed in journalism' },
    ],
    homework: {
      deed: 'Mark the parts of a magazine feature, then write a 100-word scene',
      how: 'Read a feature from a magazine or news site. Label the scene, the nut paragraph, the body sections and the ending, and underline three concrete details. Then write a 100-word scene of something you saw this week, using only what you actually saw. 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'jour201-4',
    title: 'Profiles and long-form writing',
    minutes: 14,
    goals: [
      'Report a profile with observation, several visits and many voices',
      'Outline a long piece around a through-line',
      'Revise, trim and check a long draft fairly',
    ],
    steps: [
      {
        say: 'We finish with the longest kind of story: the profile, and long-form in general. They ask for time and a plan. Here is the plan.',
        board: {
          title: 'JOUR 201 · Lesson 4: Profiles and long-form',
          lines: [
            'A profile shows a person through scenes and voices',
            'Find the person’s want and what is in the way',
            'Outline a long piece before you write it',
            'Revise: cut, read aloud, check every line',
          ],
        },
      },
      { say: 'A profile is a portrait of a person: how they act, what they want, how others see them. It is built from watching, not only asking.' },
      {
        say: 'Reporting a profile takes more time than a news story. Plan to spend time with the person doing what they do, not only sitting with them at a table.',
        board: {
          title: 'Reporting a profile',
          lines: [
            'Watch them at work, in their own place',
            'Talk to them more than once',
            'Talk to people around them: friends, rivals, critics',
            'Collect objects, habits and gestures',
            'Get documents: records, letters, photos',
          ],
        },
      },
      { say: 'Why several visits? The first is polite. By the third a person forgets you are there, and you see what is true. Your best details will come late.' },
      { say: 'Look for a through-line: what does this person want, and what is in the way? Without that a profile is a list of facts.' },
      {
        check: {
          ask: 'You are profiling a school bus driver. Which gives the profile its through-line?',
          replies: [
            'She has been a driver for 31 years.',
            'She knows every rider by name, and her route is being cut next year.',
            'She starts at 5 a.m.',
          ],
          right: 1,
          why: 'It has something she cares about and something threatening it. The other two are facts about her. A through-line asks what she wants and what stands in the way.',
        },
      },
      {
        say: 'Now the structure. A profile often follows this shape. Keep it simple and let the details do the work.',
        board: {
          title: 'The shape of a profile',
          lines: [
            'Scene: the person in action',
            'Nut paragraph: who she is and what the piece asks',
            'Backstory, in pieces, between scenes',
            'A turn: the problem, the obstacle, the choice',
            'Ending: an image that carries the feeling',
          ],
        },
      },
      { say: 'Long-form means more room, so plan. Give the piece a central question and sections that each have a job. Outline before you write.' },
      {
        say: 'Here is an outline for a 2,400-word piece. Notice each section has one job and passes the reader on to the next.',
        board: {
          title: 'An outline for 2,400 words',
          lines: [
            '1. Opening scene and nut (400)',
            '2. Who she is: backstory and a scene (600)',
            '3. The threat to her route: facts and voices (600)',
            '4. The riders and families who depend on her (500)',
            '5. The choice, and the ending image (300)',
          ],
        },
      },
      { say: 'Vary the pace. A long piece needs scene, summary, quote and fact, so the reader gets something new every few paragraphs.' },
      {
        lab: {
          title: 'Fit the profile in the tray',
          at: 2,
          intro: 'Come to the hand press. The tray holds only forty words of this profile’s opening, so we will choose what stays.',
          steps: [
            {
              do: 'Read the four candidate sentences in the tray',
              see: 'A: "She keeps a bag of spare gloves behind her seat." B: "She is kind and caring." C: "She has driven for 31 years." D: "Transport is important."',
            },
            {
              do: 'Choose which one carries the most',
              ask: 'The tray fits only two. Which pair earns its place?',
              replies: [
                'B and D, because they sum up her character',
                'A and C: a detail that shows, and a fact that gives the stakes',
                'C and D, because both are facts',
              ],
              right: 1,
              why: 'A is a concrete detail that shows her care. C gives a number that tells the reader how long she has done this. B and D are labels and a generalization.',
            },
            {
              do: 'Set the two sentences and pull a proof',
              see: 'The proof is short and clean. Every word is doing a job. Jun reads it aloud, and the room goes quiet for a moment.',
            },
            {
              do: 'Pick the line to cut if you lose five words',
              ask: 'The editor wants five words shorter. Which cut costs the least?',
              replies: [
                'The gloves, because they are the best detail',
                'A repeated fact the next paragraph already says',
                'The year count, because it is the most specific',
              ],
              right: 1,
              why: 'Cut what repeats. A detail and a number each give the reader something new, while a duplicated fact costs nothing to lose.',
            },
          ],
          record: 'In your own words: how do you decide what to keep when a piece is too long?',
          after: 'Keep what the reader could not get anywhere else. The press, like an editor, rewards that.',
        },
      },
      {
        say: 'The first draft is for you. Revising makes it good. Cut a tenth, read it aloud, cut repeats, then check every name and number.',
        board: {
          title: 'Revising a long draft',
          lines: [
            'Cut about 10%: repeated facts, slow openings',
            'Read it aloud and mark where you stumble',
            'Check every name, number and date',
            'Ask: what question is the reader still asking?',
          ],
        },
      },
      {
        solve: {
          title: 'The cut',
          prompt: 'Your draft is 2,400 words and your editor wants it cut by 10%. How many words must go?',
          answer: 240,
          unit: 'words',
          accept: ['240 words'],
          hints: [
            '10% is the same as 0.10.',
            'Multiply 0.10 by 2,400.',
          ],
          solution: '10% of 2,400 = 0.10 × 2,400 = 240 words. The new length is 2,400 − 240 = 2,160 words.',
          after: 'Two hundred forty. Most writers find them in the first read, and the piece is better for it.',
        },
      },
      { say: 'And fairness. If the piece criticizes someone, they must get a chance to respond first. Tell them what you plan to say, and report their answer.' },
      { say: 'Subjects often want to read the piece first. Most newsrooms say no but check facts with them. Your editor sets policy. Never promise approval.' },
      {
        check: {
          ask: 'Your profile includes a claim that a local official misused funds. What do you do before publishing?',
          replies: [
            'Publish it, because the claim is in a document',
            'Give the official a chance to respond, and report what they say',
            'Remove the claim so you do not get in trouble',
          ],
          right: 1,
          why: 'Fairness means telling people what you plan to report about them and including their answer. Removing a true claim is not required. Surprising someone is the mistake.',
        },
      },
      {
        note: {
          prompt: 'Name a person you could profile. In a sentence each: what do they want, and what is in the way? Who would you talk to besides them?',
          example: 'My coach wants to keep the team funded. The budget is being cut. I would talk to two players and the athletic director.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Open a profile of Delia Reyes',
          kind: 'write',
          prompt: 'Notes: Delia Reyes drives Route 12. She walks the bus with a flashlight at 5:10 a.m. She has driven 31 years and knows 48 riders by name. She keeps spare gloves in a bag by her seat. "Cold hands can’t hold a pencil," she said. Write two paragraphs: a scene, then a nut paragraph.',
          starter: 'Delia Reyes is an amazing bus driver who is very passionate about her job.\n\nShe has been driving for a long time.',
          tests: [
            { name: 'Two paragraphs', paragraphs: [2, 2] },
            { name: '70 to 140 words', words: [70, 140] },
            { name: 'Names her, Reyes', uses: 'Reyes' },
            { name: 'Has her quote in quotation marks', uses: '["“][^"”]{10,}["”]' },
            { name: 'Attributes it with said', uses: '\\bsaid\\b' },
            { name: 'No labels (amazing, incredible, passionate, dedicated, very)', lacks: '\\b(amazing|incredible|passionate|dedicated|very)\\b', flags: 'i' },
          ],
          hints: [
            'Paragraph one is the scene: 5:10 a.m., the flashlight, the bag of gloves. Show, do not label.',
            'Paragraph two is the nut: her quote with said, then 31 years and 48 riders, and what the story is about.',
          ],
          solution: 'At 5:10 a.m., Delia Reyes walks her bus with a flashlight. By her seat is a bag of spare gloves.\n\n"Cold hands can’t hold a pencil," she said. For 31 years she has driven a school bus, and she knows all 48 riders on Route 12 by name. This is a profile of a driver who knows each of her riders, and of what she sees from the front seat of the bus.',
          review: 'The first paragraph should be a scene built from the notes with no labels. The second should say what the profile is about and why it matters, and give her quote with said.',
          after: 'Scene, quote, a number, and a promise of what the piece is about. A reader will turn the page.',
        },
      },
    ],
    recap: [
      'A profile is reported by watching, visiting more than once and talking to people around the subject, not only the subject.',
      'Find the through-line: what the person wants and what is in the way.',
      'Outline a long piece with sections that each do one job, and vary scene, quote and fact to hold the reader.',
      'Revise by cutting about 10%, reading aloud and checking every line. Give anyone criticized a chance to respond.',
    ],
    words: [
      { term: 'profile', means: 'a portrait of a person built from scenes, details and many voices' },
      { term: 'through-line', means: 'what the subject wants and what stands in the way, which gives a piece tension' },
      { term: 'long-form', means: 'a story of a thousand words or more that needs an outline and a plan' },
      { term: 'outline', means: 'a plan listing a piece’s sections and what each does' },
      { term: 'right of reply', means: 'the chance a person gets to respond to a criticism before it is published' },
    ],
    homework: {
      deed: 'Plan a profile: a through-line and a one-page outline',
      how: 'Choose a real person you could profile. Write one sentence on what they want and one on what is in the way. List ten people you would talk to and what each could tell you. Draft a five-section outline with a target word count for each. 30 minutes.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'jour201-5',
    title: 'Practice: Reading a transcript for follow-ups',
    minutes: 13,
    goals: [
      'Spot the doors in an answer that deserve a follow-up',
      'Catch leading questions, stacked questions and talking too much',
      'Score your own interview from its transcript',
    ],
    steps: [
      {
        say: 'Unit one taught you to interview. Now we practice, and the best practice is reading a transcript. On the page, you see every miss you could not hear.',
        board: {
          title: 'JOUR 201 · Lesson 5: Read the transcript',
          lines: [
            'In the room you listen; on the page you can study',
            'Find the doors: places an answer opens up',
            'Catch your own mistakes, one by one',
            'Score yourself after every interview',
          ],
        },
      },
      {
        say: 'Here is a real kind of transcript. Ruth Alvarez runs a community garden, and a student reporter is interviewing her. Read it slowly.',
        board: {
          title: 'The garden interview',
          lines: [
            'Q: How did the garden start?',
            'A: Six beds. Now forty. Mostly people just showed up.',
            'Q: What is your favorite thing to grow?',
            'A: Tomatoes. Well, the city sent us a letter in March.',
            'Q: Do you sell the tomatoes?',
          ],
        },
      },
      { say: 'Look at Ruth’s second answer. She started on tomatoes, then said, "Well, the city sent us a letter." The reporter went on to selling tomatoes.' },
      { say: 'That letter is a door. A door is a place where an answer opens, and the person has told you, without meaning to, that there is more behind it.' },
      {
        say: 'There are five kinds of doors. Learn to see them and you will never again sit through an answer wondering what to ask.',
        board: {
          title: 'Five doors',
          lines: [
            'A surprise: "Well, the city sent us a letter."',
            'A feeling: "That was the worst week of my life."',
            'A number: "Six beds. Now forty."',
            'A vague word: "mostly," "kind of," "some people"',
            'A sentence dropped halfway: "I thought that if…"',
          ],
        },
      },
      {
        check: {
          ask: 'A mayor says, "We mostly stayed on budget." Which follow-up uses the door?',
          replies: [
            'What year did the budget start?',
            'Mostly? Which part did not stay on budget?',
            'Did the council vote on it?',
          ],
          right: 1,
          why: 'The word "mostly" is a vague word, and it hides something. Asking about it is polite and exactly what a reader would want to know.',
        },
      },
      { say: 'Notice how little it takes. One small word, "mostly," and a whole part of the story is hiding. Doors are often small and easy to miss.' },
      { say: 'Next, the mistakes. They are the same ones in every newsroom, and each one costs you a story.' },
      {
        say: 'Four mistakes to look for when you read your own transcript. Mark every one in red. It stings once and helps for years.',
        board: {
          title: 'Four common mistakes',
          lines: [
            'Leading: "Wasn’t that unfair?" (you supplied the answer)',
            'Stacking: two or three questions in one breath',
            'Talking: your story, your opinion, your long setup',
            'Skipping: moving on past a door',
          ],
        },
      },
      { say: 'Leading questions are the sneakiest. They feel friendly, but the answer you get is your opinion in her voice, and you cannot honestly use it as hers.' },
      {
        lab: {
          title: 'Mark up the garden transcript',
          at: 1,
          intro: 'Come over to the copy desk. Rosalind has the garden transcript and a red pencil, and she wants to see what you catch.',
          steps: [
            {
              do: 'Find the door in the tomato answer',
              ask: 'Which words in Ruth’s answer are the door?',
              replies: [
                'Tomatoes',
                'The city sent us a letter in March',
                'Well',
              ],
              right: 1,
              why: 'The letter has nothing to do with tomatoes, so it is on her mind. A person raises what is most on their mind, even sideways.',
            },
            {
              do: 'Read what the reporter asked next',
              see: 'He asked, "Do you sell the tomatoes?" Ruth shrugs: "No, we give them away." The letter is never mentioned again. Rosalind circles it in red: "Skipped."',
            },
            {
              do: 'Read the reporter’s rewrite',
              ask: 'He tries again: "Wasn’t it unfair of the city to send a letter?" What is wrong?',
              replies: [
                'It stacks two questions in one',
                'It leads: it hands her an opinion to agree with',
                'It is too long',
              ],
              right: 1,
              why: 'Wasn’t it unfair puts his view in her mouth. She may just say yes, and then you have your words, not hers.',
            },
            {
              do: 'Ask it the open way',
              see: 'You ask, "What did the letter say?" Ruth sits up. "They want the lot back for parking by June." Jun, behind you, whispers, "There’s the story."',
            },
          ],
          record: 'In your own words: what is the difference between a question that leads and one that opens?',
          after: 'The story was one sentence away the whole time. Read the transcript, find the door, and go back and ask.',
        },
      },
      { say: 'A skipped door is not lost. Write or call that day: "You mentioned a letter. Can I ask about it?" Most people say yes, and are glad you listened.' },
      { say: 'One more habit: measure who talked. Mark each line of the transcript. If you spoke more than the source, you interviewed yourself.' },
      {
        say: 'Here is a quick score sheet. Use it every time, right after, while you still remember how it felt.',
        board: {
          title: 'Score your interview',
          lines: [
            'Did the source talk most of the time?',
            'How many doors did I miss? Mark them.',
            'Did I ask any leading or stacked questions?',
            'What is the one question I wish I had asked?',
          ],
        },
      },
      {
        solve: {
          title: 'The time budget',
          prompt: 'You have a 50-minute interview. You plan 10 minutes of easy opening questions and reserve 5 minutes to close. How many minutes are left for the core questions?',
          answer: 35,
          unit: 'minutes',
          accept: ['35 minutes'],
          hints: [
            'Add the opening and the closing first.',
            'Subtract that total from 50.',
          ],
          solution: '10 + 5 = 15 minutes are already spoken for. 50 − 15 = 35 minutes remain for the core questions, which is where your doors will be.',
          after: 'Thirty-five minutes. Do not rush them; the core is where the story is.',
        },
      },
      { say: 'That plan is a guide, not a rule. If the story turns up in minute twelve, stay there. But a plan keeps you from forgetting to close.' },
      {
        check: {
          ask: 'You asked, "Did you feel scared, and what did you do, and who called you?" What is the mistake?',
          replies: [
            'It is a leading question',
            'It stacks three questions, and the person will answer only one',
            'It is too short',
          ],
          right: 1,
          why: 'The person usually answers the easiest part. Ask one thing at a time and wait for the answer. You can come back to the others.',
        },
      },
      {
        note: {
          prompt: 'Think of the last real conversation you had. Write one door the other person left open, and the follow-up you could have asked.',
          example: 'My cousin said "I mostly like my new job." I could have asked, "What part do you not like?"',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Three follow-ups for three doors',
          kind: 'write',
          prompt: 'Each line below is a source’s answer. Under it, write one open follow-up question that uses its door. Write three questions, one per line, each ending in a question mark and beginning with What, How, Why, Tell me or Walk me through.\n\n1. "We mostly followed the plan."\n2. "Then I got the call, and, well, I sat down on the floor."\n3. "Six people came the first night. Now it is two hundred."',
          starter: 'Was it hard?\nDid you cry?\nIs it popular now?',
          tests: [
            { name: 'Three questions', count: '\\?', min: 3, max: 3 },
            { name: 'None begins with Is, Are, Do, Does, Did, Was, Were, Can, Could, Have, Has, Will or Would', lacks: '^(Is|Are|Do|Does|Did|Was|Were|Can|Could|Have|Has|Will|Would)\\b', flags: 'im' },
            { name: 'Each begins with What, How, Why, Tell me or Walk me through', count: '^(What|How|Why|Tell me|Walk me through)\\b', min: 3, flags: 'im' },
          ],
          hints: [
            'For door 1, ask about the word "mostly": what part did not follow the plan?',
            'For door 2, ask about the moment: "What happened right after you sat down?"',
          ],
          solution: 'What part of the plan did you not follow?\nWhat happened right after you sat down on the floor?\nHow did you get the word out to two hundred people?',
          review: 'Each follow-up should be open and should pick up the specific door in the answer: the vague word mostly, the feeling and the moment, and the jump in numbers.',
          after: 'Every one of those is a door you walked through. That is what a good follow-up is.',
        },
      },
    ],
    recap: [
      'Read your transcripts. On the page you can see the doors you skipped.',
      'A door is a surprise, a feeling, a number, a vague word or a dropped sentence. Follow it with an open question.',
      'Mark the four common mistakes: leading, stacking, talking too much and skipping a door.',
      'Score every interview right away, and write down the question you wish you had asked.',
    ],
    words: [
      { term: 'transcript', means: 'a written record of everything said in a recorded interview' },
      { term: 'door', means: 'a place in an answer that opens onto more, such as a surprise, a feeling or a vague word' },
      { term: 'leading question', means: 'a question that supplies its own answer, such as "Wasn’t that unfair?"' },
      { term: 'stacked question', means: 'two or more questions asked at once, so the person answers only one' },
    ],
    homework: {
      deed: 'Mark up a real transcript: find five doors and two mistakes',
      how: '1. Find a real interview transcript, or record a 10-minute chat with a friend who agrees and type out the first five minutes. 2. Mark every door you find (a surprise, feeling, number, vague word, dropped sentence). 3. Mark any leading, stacked or skipped question. 4. Write one better follow-up for each of the five doors. Save the marked page. 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'jour201-6',
    title: 'Practice: Pitching, sourcing and checking a claim',
    minutes: 13,
    goals: [
      'Sharpen a vague idea into a three-sentence pitch with access',
      'Build a source map with a document and a dissenting voice',
      'Check a claim by asking who counted it, and how',
    ],
    steps: [
      {
        say: 'Today we practice the front end of a feature: the idea, the pitch, and the sources. Most dead stories died here, and a little practice saves a week.',
        board: {
          title: 'JOUR 201 · Lesson 6: Pitch and check',
          lines: [
            'Sharpen an idea until it has a face and a reason',
            'Pitch it in three clear sentences',
            'Map sources: people, a document, a critic',
            'Check each claim: who counted, and how?',
          ],
        },
      },
      {
        say: 'Here is a vague idea: "Laundromats." A student wrote it down and stopped. Let us work it up in three steps, slowly, as you will on your own.',
        board: {
          title: 'From "laundromats" to a story',
          lines: [
            'Topic: laundromats',
            'Person: Mr. Hale, owner of the only one open all night',
            'Tension: the landlord is raising his rent 30%',
            'Why now: his lease is up on the 31st',
          ],
        },
      },
      { say: 'Notice what each step did. A person gave the story a face. The rent gave it a problem. And the date gave a reason to publish it this week.' },
      { say: 'Now access. Before you pitch, find out if Mr. Hale will talk, and whether you can sit in the laundromat at 2 a.m. A pitch with no access is a wish.' },
      {
        say: 'Now the pitch itself. Use three sentences, the same shape as in lesson two, but sharper. Here is the pitch for Mr. Hale.',
        board: {
          title: 'A sharp pitch',
          lines: [
            '1. At 2 a.m. Marcus Hale folds a stranger’s sheets for free.',
            '2. His landlord is raising his rent 30%, and he may close.',
            '3. His lease ends the 31st; Hale says 40 night workers use it.',
          ],
        },
      },
      {
        check: {
          ask: 'Which part of the Hale pitch tells the editor why to run it now?',
          replies: [
            'The first sentence, with the scene at 2 a.m.',
            'The third sentence, with the lease ending on the 31st',
            'The second sentence, with the rent going up',
          ],
          right: 1,
          why: 'A date is the best reason for now. The scene shows the person and the rent shows the problem, but the lease is what makes the story urgent.',
        },
      },
      { say: 'A pitch should be short enough to say aloud in an elevator. If you need a whole paragraph to explain it, the idea is still too wide.' },
      { say: 'Next, claims. "40 night workers rely on him." Who counted? An editor will ask that, and so will a reader who knows Mr. Hale.' },
      {
        say: 'Every number in a pitch or a draft needs three answers. Ask them out loud, even when the number comes from someone you trust.',
        board: {
          title: 'Check a number',
          lines: [
            'Who counted it?',
            'How did they count, and over what time?',
            'Is there a record, or a second person who can confirm?',
            'If neither: attribute it ("Hale estimates…")',
          ],
        },
      },
      {
        lab: {
          title: 'Check the laundromat claims',
          at: 1,
          intro: 'Come over to the copy desk. Rosalind has three claims from your Hale notes and wants to know which ones you can print as fact.',
          steps: [
            {
              do: 'Read the first claim and its source',
              see: '"The rent is going up 30%." Source: Mr. Hale. Rosalind taps it: "He is the one who pays it. But the landlord’s letter would settle it. Ask to see the letter."',
            },
            {
              do: 'Decide how to handle the 40 night workers',
              ask: 'Hale says "about forty night workers use it." How do you print that?',
              replies: [
                'As fact: "40 night workers use it"',
                'Attributed: Hale estimates about 40 night workers use it',
                'Round it up to 50 so it sounds bigger',
              ],
              right: 1,
              why: 'It is his count, with nothing to back it up. Attribute it as an estimate and say whose it is, unless you can check it another way.',
            },
            {
              do: 'Read the landlord’s response',
              see: 'The landlord says the increase is 18%, not 30%, and that Mr. Hale left out the new taxes. The room grows quiet. Two sources, two numbers.',
            },
            {
              do: 'Decide what to do about the two numbers',
              ask: 'Hale says 30%. The landlord says 18%. What do you do?',
              replies: [
                'Print the higher number, because it makes a better story',
                'Ask each for the letter or lease, and print what the document says',
                'Average the two and print 24%',
              ],
              right: 1,
              why: 'When two sources disagree about a fact, the document settles it. If you cannot get one, print both numbers, each attributed to its source.',
            },
          ],
          record: 'In your own words: how do you decide which number to print when two sources disagree?',
          after: 'Two numbers is a gift. It is the start of the real story: who is right, and why do they see it differently?',
        },
      },
      { say: 'Now the source map. A strong map has one person who lived it, one document, and one voice who disagrees. With those three, the story stands.' },
      { say: 'Notice what the landlord gave you: not a villain, only another side. Call people who may disagree early, not at the last hour, and give them time.' },
      { say: 'For the Hale story, that is Mr. Hale, a customer who works nights, the lease or the rent letter, and the landlord, who may disagree and says so.' },
      { say: 'Keep a list of every number you plan to use, beside your draft. It is your checking list, and it is also your list of calls to make.' },
      { say: 'The common mistakes: pitching a topic instead of a story, trusting the first source with everything, and leaving out the person who disagrees.' },
      {
        check: {
          ask: 'You have talked to Hale, two customers and Hale’s sister. What is the main thing missing from your source map?',
          replies: [
            'A document and a voice who sees it differently, such as the landlord',
            'More customers, to be sure',
            'A longer interview with his sister',
          ],
          right: 0,
          why: 'All four sources are on one side. A document backs the numbers up and the landlord is the voice that makes the story fair.',
        },
      },
      {
        note: {
          prompt: 'Pick a place in your town you walk past. Write the person, the tension and the why-now for a story about it, and one document you could ask for.',
          example: 'The bakery on Elm: Ms. Cho, who bakes at 3 a.m.; the building is for sale; the sale closes in May. Document: the sale listing.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Pitch the all-night laundromat',
          kind: 'write',
          prompt: 'Notes: Marcus Hale owns Suds, the only laundromat open all night. He folds a stranger’s sheets for free. His landlord wants a 30% rent increase and his lease ends Friday the 31st. Write the three-sentence pitch: the scene, the stakes, and why now. Use his name.',
          starter: 'I think a story about laundromats would be interesting because lots of people use them.',
          tests: [
            { name: 'Three sentences', sentences: [3, 3] },
            { name: '40 to 90 words', words: [40, 90] },
            { name: 'Uses his name, Hale', uses: 'Hale' },
            { name: 'Names the rent increase, 30%', uses: '30\\s?%|30 percent' },
            { name: 'Says why now: the 31st', uses: '31' },
            { name: 'No "I think" or "interesting"', lacks: '\\bI think\\b|\\binteresting\\b', flags: 'i' },
          ],
          hints: [
            'Sentence one is the scene: Hale at 2 a.m. at Suds, folding a stranger’s sheets.',
            'Sentence two is the stakes (the 30% rent increase) and sentence three is why now (the lease ends on the 31st).',
          ],
          solution: 'At two in the morning at Suds, Marcus Hale folds a stranger’s sheets for free. His landlord wants a 30% rent increase, and Hale says he may have to close the only laundromat in town that stays open all night. His lease ends on the 31st, so the night workers who rely on him have days to find another place to wash.',
          review: 'The pitch should show the person in a scene, name the stakes with the number, and give a date as the reason for now. It should not argue for the idea; it should show it.',
          after: 'Scene, stakes, date. An editor who reads that pitch knows what you will do.',
        },
      },
    ],
    recap: [
      'Sharpen a topic into a story: a person, a tension and a reason it matters now.',
      'Check access before you pitch. A story no one will talk about is a wish.',
      'For every number, ask who counted, how, and where the record is. If none, attribute it.',
      'A strong source map has someone who lived it, a document and a voice who disagrees.',
    ],
    words: [
      { term: 'access', means: 'permission to see a place or talk to a person for a story' },
      { term: 'attribute', means: 'to say whose claim something is, instead of stating it as fact' },
      { term: 'primary document', means: 'a record made at the time, such as a letter, a lease or a log, that backs up a claim' },
      { term: 'dissenting voice', means: 'a source who sees the story differently and keeps it fair' },
    ],
    homework: {
      deed: 'Write a three-sentence pitch with a source map for a local story',
      how: '1. Choose a real local place or person, in your own town, that you could see yourself writing about. 2. Write a three-sentence pitch: the scene, the stakes, why now. 3. Make a source map: a person who lived it, one document you could ask for, and one voice who might disagree. 4. Write down the one number in your pitch and how you would check it. Save it as one page. 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'jour201-7',
    title: 'Practice: Scenes, quotes and the nut paragraph',
    minutes: 14,
    goals: [
      'Build a scene paragraph from notes using only what was seen',
      'Choose between a quote and a paraphrase, and attribute correctly',
      'Write a nut paragraph that says what the piece is about',
    ],
    steps: [
      {
        say: 'This lesson is about three small pieces a feature stands on: the scene, the quote and the nut. Get them right and the draft almost writes itself.',
        board: {
          title: 'JOUR 201 · Lesson 7: Scene, quote, nut',
          lines: [
            'A scene uses only what you saw: details, not labels',
            'A quote earns its place; otherwise paraphrase',
            'Attribute simply: "said"',
            'The nut tells the reader what this is about',
          ],
        },
      },
      {
        say: 'Start with a scene. Here are the raw notes, then the paragraph made from them. Nothing in the paragraph is new; it is all from the notes.',
        board: {
          title: 'Notes become a scene',
          lines: [
            'Notes: 6 a.m.; steam; 11 pots; radio low; tastes, salt',
            'Scene: At 6 a.m., steam fogs the window of Lu’s Kitchen.',
            'Eleven pots sit on the stove. A radio plays low.',
            'Lu Tran lifts a ladle and tastes, then adds salt.',
          ],
        },
      },
      { say: 'Two rules. Use only what you saw or were told, and prefer the specific: "eleven pots" beats "many pots." Leave out thoughts you could not see.' },
      {
        check: {
          ask: 'Which sentence breaks the rule about scenes, using only what you saw?',
          replies: [
            'Lu Tran lifts a ladle and tastes the broth.',
            'Lu was thinking about her late mother as she stirred.',
            'A radio plays low behind her.',
          ],
          right: 1,
          why: 'You cannot see what someone is thinking. If she told you, attribute it: "She said she thinks of her mother at the stove." Otherwise leave it out.',
        },
      },
      { say: 'Now quotes. A quote should say something only the person could say: a feeling, a joke, a strange fact, a way of putting it. Facts you can paraphrase.' },
      {
        say: 'Here is the test. Read the two choices below and ask which one the reader would rather hear from Lu herself.',
        board: {
          title: 'Quote or paraphrase?',
          lines: [
            'Paraphrase: Lu opened the restaurant in 1998.',
            'Quote: "I opened the day my mother’s soup ran out."',
            'Facts: paraphrase. Voice and feeling: quote.',
          ],
        },
      },
      { say: 'Attribute with "said." It is invisible. "Laughed," "exclaimed" and "admitted" put your guess about how it was said into her mouth.' },
      {
        say: 'A few rules for handling the words themselves. They protect your source and your reader.',
        board: {
          title: 'Handling quotes',
          lines: [
            'Never change a word inside quotation marks',
            'Cut an "um" or false start only if the meaning is the same',
            'Do not stack two quotes in a row without a reason',
            'Put the said after the first sentence or at a natural break',
          ],
        },
      },
      { say: 'Be careful with feelings you did not hear. If she cried, write what you saw: her voice broke, she wiped her eyes. Do not write that she was sad.' },
      {
        lab: {
          title: 'Set a page at the hand press',
          at: 2,
          intro: 'Come to the hand press. Each line of type costs effort, so we will pick the quote that earns its place in the tray.',
          steps: [
            {
              do: 'Read the three candidate lines from Lu',
              see: 'A: "I started in 1998." B: "I opened the day my mother’s soup ran out." C: "The restaurant has been open for many years and we serve broth."',
            },
            {
              do: 'Pick the line for the tray',
              ask: 'The tray fits one quote. Which earns the space?',
              replies: [
                'A, because it has a date',
                'B, because it is hers and it has a feeling in it',
                'C, because it says what the restaurant does',
              ],
              right: 1,
              why: 'B could only come from Lu and tells you why she started. A is a fact you can paraphrase, and C says nothing a reader could not guess.',
            },
            {
              do: 'Set the attribution',
              ask: 'Which attribution reads best after the quote?',
              replies: [
                'she said',
                'she exclaimed fondly',
                'she admitted sadly',
              ],
              right: 0,
              why: '"Said" is neutral and disappears. The other two tell the reader how to feel, and you do not know that she was fond or sad unless she told you.',
            },
            {
              do: 'Pull a proof and read it aloud',
              see: 'The line sits clean in the tray: "I opened the day my mother’s soup ran out," Lu said. Nothing is added, and nothing is in the way.',
            },
          ],
          record: 'In your own words: how do you decide whether a line should be a quote or a paraphrase?',
          after: 'Keep the quote that only she could say. Everything else is a paraphrase, and a short one.',
        },
      },
      { say: 'When you set a quote, keep the lead-in short. Start with her words or a quick action, and let the voice do the work.' },
      {
        say: 'Now the nut paragraph. After the scene it answers "so what?" in one to three sentences: who, what is at stake, and why now.',
        board: {
          title: 'A nut paragraph',
          lines: [
            'This is a story about a woman who feeds 90 people a day.',
            'Lu Tran is 74, and her building is for sale.',
            'It asks what a neighborhood loses with its kitchen.',
          ],
        },
      },
      { say: 'The nut usually comes in the second to fifth paragraph. If you cannot write it in three sentences, you do not yet know what your piece is about.' },
      { say: 'Common mistakes: a nut that is only a fact, a nut that comes on page two, and a scene so long that readers forget why they came.' },
      {
        check: {
          ask: 'Which of these is a real nut paragraph for a piece about Lu?',
          replies: [
            'Lu’s Kitchen is on Mill Street and opens at 6.',
            'Lu Tran, 74, has fed her street for 25 years; her building is for sale.',
            'Soup is a popular food in many cultures.',
          ],
          right: 1,
          why: 'It names the person and the stakes, and a reader could then ask the piece’s question. The first is only a fact and the third is a generalization.',
        },
      },
      { say: 'Your scene does not have to be long. Four to six sentences is plenty. Then move on, because the reader came for the story, not the setting.' },
      {
        note: {
          prompt: 'Describe a place you were in today in four sentences, using only what you saw, heard or smelled. No feelings and no labels.',
          example: 'The bus smelled of wet wool. A boy tapped a green pen on his knee. The driver hummed. Rain ran down the back window in lines.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Scene, quote and nut for Lu',
          kind: 'write',
          prompt: 'Notes: 6 a.m.; steam on the window; eleven pots on the stove; radio on low. Lu Tran, 74, tastes the broth and adds salt. She has fed her neighborhood for 25 years; the building is for sale. "I opened the day my mother’s soup ran out," she said. Write two paragraphs: a scene with one quote, then a nut paragraph.',
          starter: 'Lu Tran is a wonderful and dedicated cook who loves her community very much.\n\nThe restaurant is old.',
          tests: [
            { name: 'Two paragraphs', paragraphs: [2, 2] },
            { name: '70 to 150 words', words: [70, 150] },
            { name: 'Names her, Lu Tran', uses: 'Lu Tran' },
            { name: 'Has her quote in quotation marks', uses: '["“][^"”]{10,}["”]' },
            { name: 'Attributes it with said', uses: '\\bsaid\\b' },
            { name: 'Uses a detail from the notes (eleven pots, steam, radio)', uses: 'eleven|steam|radio', flags: 'i' },
            { name: 'No labels (wonderful, dedicated, loves, very)', lacks: '\\b(wonderful|dedicated|loves|very|amazing|passionate)\\b', flags: 'i' },
          ],
          hints: [
            'Paragraph one is the scene: 6 a.m., the steam, the pots, the radio, Lu tasting. Put her quote in with said.',
            'Paragraph two is the nut: who she is, the sale of the building, and the question the piece asks.',
          ],
          solution: 'At 6 a.m., steam fogs the window of Lu’s Kitchen. Eleven pots sit on the stove and a radio plays low. Lu Tran tastes the broth and adds a pinch of salt. "I opened the day my mother’s soup ran out," she said.\n\nLu, 74, has fed her neighborhood for 25 years, and now the building is for sale. This is a story about what a street loses when a kitchen like hers goes dark.',
          review: 'The scene should be built only from the notes, with no labels, and have her quote attributed with said. The nut should name her, the stakes and the question the piece asks.',
          after: 'A scene that shows, a quote only she could say, and a nut that says why it matters. That is the top of a feature.',
        },
      },
    ],
    recap: [
      'A scene uses only what you saw or were told, and prefers the specific detail to the label.',
      'Quote what only the person could say, such as feeling and voice. Paraphrase plain facts.',
      'Attribute with "said," and never change a word inside quotation marks.',
      'A nut paragraph, in one to three sentences, says who it is about, what is at stake and why it matters.',
    ],
    words: [
      { term: 'scene', means: 'a stretch of a story told as a moment, with the details a person would see and hear' },
      { term: 'paraphrase', means: 'to put someone’s words into your own, without quotation marks' },
      { term: 'attribution', means: 'the words that say who said something, such as "she said"' },
      { term: 'nut paragraph', means: 'the paragraph that tells the reader what the story is about and why it matters' },
    ],
    homework: {
      deed: 'Write a scene and a nut paragraph from your own notes',
      how: '1. Spend 10 minutes at a real place (a cafe, a gym, a bus stop, a family kitchen) and write down 12 things you saw, heard or smelled. 2. Turn them into a four-sentence scene with no labels. 3. If you can, ask one person there one question and capture one quote word for word. 4. Write a nut paragraph in three sentences: who, what is at stake, why now. 35 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'jour201-8',
    title: 'Practice: Revising a profile draft',
    minutes: 13,
    goals: [
      'Read a draft the way an editor does and mark what is wrong',
      'Cut by a target percentage without losing the best details',
      'Check every fact and give anyone criticized a chance to respond',
    ],
    steps: [
      {
        say: 'Writers love their first drafts. Editors love second ones. Today you edit a flawed profile draft the way an editor does, line by line.',
        board: {
          title: 'JOUR 201 · Lesson 8: Revise a draft',
          lines: [
            'Read once for the whole, once for the lines',
            'Mark labels, repeats, buried nuts, loose claims',
            'Cut by a target and keep the best details',
            'Check every fact before it leaves your hands',
          ],
        },
      },
      {
        say: 'Here is the top of a draft about a school janitor. It has problems nearly every first draft has. See how many you can spot.',
        board: {
          title: 'A flawed draft',
          lines: [
            'Walt Dunn is a hardworking man who loves his job.',
            'He has worked at Pine High for 28 years. Walt has been',
            'there since 1997. Students say he is the best person',
            'at the school. He knows every student by name.',
          ],
        },
      },
      { say: 'Count them. "Hardworking" and "loves his job" are labels. "28 years" and "since 1997" repeat each other. "Students say" names no student.' },
      {
        say: 'There is a short list of what to hunt for. Go through a draft once for each item, and the problems stand out one by one.',
        board: {
          title: 'The editor’s hunt',
          lines: [
            'Labels: hardworking, passionate, amazing',
            'Repeats: the same fact said twice',
            'Loose claims: "everyone says," "students say"',
            'Buried nut: the point comes in paragraph six',
            'Padding: slow openings, summaries, throat-clearing',
          ],
        },
      },
      { say: 'Do one pass for each item on that list. Read for everything at once and you will miss most of it. A pass for labels, a pass for repeats, and so on.' },
      {
        check: {
          ask: 'The draft says "He knows every student by name." What does a careful editor ask?',
          replies: [
            'Nothing, because it is a nice detail',
            'How many students is that, and how do we know? Show it with a scene or a number.',
            'Whether to move it to the headline',
          ],
          right: 1,
          why: '"Every student" is a big claim. A scene of him greeting 12 students by name, or a count from the roster, would prove it and be a better detail.',
        },
      },
      { say: 'To fix a label, replace it with proof. "Hardworking" becomes the 5:15 a.m. start and the mop bucket by the gym door.' },
      {
        say: 'Now cutting. Most drafts run long. When an editor says "cut to 750," here is how to find the words, in this order.',
        board: {
          title: 'Where to cut first',
          lines: [
            '1. Repeats and throat-clearing',
            '2. Facts the reader does not need',
            '3. A quote that says what a paraphrase would',
            '4. Last, a good detail you love',
          ],
        },
      },
      {
        solve: {
          title: 'How many words to cut',
          prompt: 'Your draft is 900 words, and the editor wants it at 750. How many words must you cut?',
          answer: 150,
          unit: 'words',
          accept: ['150 words'],
          hints: [
            'Subtract the target from the draft length.',
            '900 minus 750.',
          ],
          solution: '900 − 750 = 150 words to cut. That is about one sixth of the draft, which is usually the repeats and padding alone.',
          after: 'A hundred fifty words, and most of them are in the first read.',
        },
      },
      {
        lab: {
          title: 'Rosalind marks the janitor draft',
          at: 1,
          intro: 'Come over to the copy desk. Rosalind has the janitor draft and a red pencil. Tell her what to mark and what to leave.',
          steps: [
            {
              do: 'Read the draft with Rosalind',
              see: 'She circles "hardworking," "loves his job" and "best person at the school." She writes LABEL in the margin three times. "Here is where most of the draft goes," she says.',
            },
            {
              do: 'Choose the repair for "He is the best person at the school"',
              ask: 'What is the best repair?',
              replies: [
                'Replace it with a quote from a named student about something Walt did',
                'Delete it, since it is a compliment',
                'Make it stronger: "the very best person"',
              ],
              right: 0,
              why: 'A named student with a specific story proves the claim. The label is not wrong, only unproved. Making it louder makes it weaker.',
            },
            {
              do: 'Find the repeated fact',
              see: 'Rosalind’s pencil goes through "has been there since 1997." "He has worked at Pine High for 28 years" already says it. One cut, and the draft is five words shorter.',
            },
            {
              do: 'Check the claim that he got an award',
              ask: 'The draft says Walt "won the state custodian award." What do you do?',
              replies: [
                'Leave it, because it is in your notes',
                'Find the award’s announcement or ask the school to confirm it',
                'Soften it to "was nominated"',
              ],
              right: 1,
              why: 'A claim in your notes is a claim until a record or a second source backs it up. Softening it without checking just swaps one guess for another.',
            },
          ],
          record: 'In your own words: what is the difference between fixing a label and deleting it?',
          after: 'Replace the label with proof, cut what repeats, and check every claim. That is the whole edit.',
        },
      },
      { say: 'Save a copy of the old draft before you cut. Cutting is easier when it is not final, and you can bring back anything you miss.' },
      { say: 'Now fairness. If your draft says something critical about a person, give that person a chance to respond before it runs, and report what they say.' },
      { say: 'Do it plainly: tell them what you plan to write, give a deadline, and use their answer. If they refuse to comment, say that you asked.' },
      { say: 'Fair does not mean soft. A piece can say the board ignored a request, if that is true and the board had its chance to explain.' },
      {
        check: {
          ask: 'Your draft says the school board "ignored the janitors’ request for a raise." What do you do before it runs?',
          replies: [
            'Nothing, because it is true',
            'Contact the board, tell them what you plan to say, and include their response',
            'Soften it to "did not act on"',
          ],
          right: 1,
          why: 'Anyone criticized deserves a chance to reply before publication. It is fair, and it makes the piece stronger, because you learn their side.',
        },
      },
      { say: 'One last pass: read it aloud. Where you stumble, the reader stumbles. Fix that sentence, then read it aloud again.' },
      {
        note: {
          prompt: 'Take a paragraph you wrote recently. Find one label, one repeat and one loose claim in it. Write down how you would fix each.',
          example: 'Label: "talented." Fix: name the award. Repeat: said "two years" twice. Loose claim: "everyone says" — find one named person.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Revise the janitor’s opening',
          kind: 'write',
          prompt: 'Revise the opening below. Notes: Walt Dunn, 28 years at Pine High. He arrives at 5:15 a.m. and mops the gym floor first. Student Priya Shah said, "He fixed my locker twice and never told anyone." Remove the labels, remove the repeat, and put in one detail and the quote. Keep it to one paragraph of 40 to 90 words.',
          starter: 'Walt Dunn is a hardworking man who loves his job. He has worked at Pine High for 28 years. Walt has been there since 1997. Students say he is the best person at the school.',
          tests: [
            { name: 'One paragraph', paragraphs: [1, 1] },
            { name: '40 to 90 words', words: [40, 90] },
            { name: 'Has 28 years, once', count: '28', min: 1, max: 1 },
            { name: 'Does not say since 1997', lacks: '1997' },
            { name: 'Has Priya’s quote in quotation marks', uses: '["“][^"”]{10,}["”]' },
            { name: 'Attributes it with said', uses: '\\bsaid\\b' },
            { name: 'Uses the 5:15 detail', uses: '5:15' },
            { name: 'No labels (hardworking, loves, best, very, amazing)', lacks: '\\b(hardworking|loves|best|very|amazing)\\b', flags: 'i' },
          ],
          hints: [
            'Lead with the detail: Walt arrives at 5:15 a.m. and mops the gym floor first. Say 28 years once.',
            'Give the proof as Priya’s quote, with said and her full name. Delete every label and the 1997 repeat.',
          ],
          solution: 'Walt Dunn, the custodian at Pine High, arrives at 5:15 a.m. and mops the gym floor first. He has worked there for 28 years. "He fixed my locker twice and never told anyone," said Priya Shah, a student at the school.',
          review: 'The revision should replace each label with proof (the 5:15 start, Priya’s quote), state 28 years once with no repeat from 1997, and attribute the quote with said.',
          after: 'No labels, no repeat, a detail and a voice. The opening now earns the second paragraph.',
        },
      },
    ],
    recap: [
      'Read a draft once for the whole and once for the lines. Hunt labels, repeats, loose claims, a buried nut and padding.',
      'Fix a label by replacing it with proof: a detail, a number or a named person’s quote.',
      'Cut in order: repeats and padding first, a favorite detail last. Count words to your target.',
      'Check every fact, and give anyone criticized a chance to respond before the piece runs.',
    ],
    words: [
      { term: 'label', means: 'a word that judges instead of showing, such as "hardworking" or "amazing"' },
      { term: 'padding', means: 'words that fill space without adding anything, such as a slow opening' },
      { term: 'loose claim', means: 'a claim with no named source, such as "everyone says"' },
      { term: 'right of reply', means: 'the chance a person gets to answer a criticism before it is published' },
    ],
    homework: {
      deed: 'Edit a draft of your own: mark it, cut it, fix it',
      how: '1. Take a piece of your own writing of 300 words or more (an essay, a post, a long email). 2. Mark every label, repeat, loose claim and slow opening in a different color. 3. Cut it by 15% and write down how many words that was. 4. Replace two labels with proof. Save the before and after side by side. 35 minutes.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'jour201-9',
    title: 'On the job: Booking the interview',
    minutes: 13,
    goals: [
      'Write a request email an interview subject will answer',
      'Fill in a one-page prep sheet before the interview',
      'Run the day itself: gear, ground rules and a thank-you',
    ],
    steps: [
      {
        say: 'Unit three is the job itself. Here is a case from a small weekly paper, and you will do every step of it, from the first email to the thank-you.',
        board: {
          title: 'JOUR 201 · Lesson 9: Booking the interview',
          lines: [
            'The case: 600 words by Friday, a new robotics coach',
            'Ask in an email that is easy to say yes to',
            'Prepare on one page, in thirty minutes',
            'Run the day, then thank them and check facts',
          ],
        },
      },
      { say: 'Editor Dana Okoye of the Hillcrest Weekly gives you the assignment: 600 words by Friday on Ben Ruiz, the new robotics coach at Hillcrest High.' },
      { say: 'Start with how to reach him. Use his school email or the school office. Many schools ask that press requests go through a front office, so ask which.' },
      { say: 'Book early. People are busier than you expect, and a no or a reschedule leaves you days, not hours, to find another source.' },
      {
        say: 'Then write the request. A busy person decides in ten seconds, so the email must be short, specific and easy to answer. Here is the shape.',
        board: {
          title: 'The request email',
          lines: [
            'Subject: who you are and the story, in one line',
            'Line 1: your name and the paper you write for',
            'Line 2: the story, and why you want to talk to him',
            'Line 3: 20 minutes, and two or three times that work',
            'Line 4: ask if you may record; give your phone number',
          ],
        },
      },
      { say: 'Notice what it leaves out: flattery, promises about the story, and the words "just" and "sorry." You are doing your job, and he is doing you a favor.' },
      {
        check: {
          ask: 'Which subject line is best for the email to Coach Ruiz?',
          replies: [
            'Hi!',
            'Hillcrest Weekly: 20 minutes about your robotics team?',
            'URGENT: I need an interview today',
          ],
          right: 1,
          why: 'It names the paper, the topic and the ask in one line, and a coach can answer it in a second. The others say nothing or push.',
        },
      },
      {
        say: 'Before the day, fill in a prep sheet. One page, written in thirty minutes. It is the plan you carry in your notebook.',
        board: {
          title: 'The one-page prep sheet',
          lines: [
            'Goal: one sentence, what you must leave with',
            '8 to 10 questions, ranked, hardest near the end',
            'Three facts to confirm: spellings, title, dates',
            'Two documents to ask for, such as a roster or results',
            'Who else to call: a student, a parent, a rival coach',
          ],
        },
      },
      { say: 'Research in public places: the school’s site, the team’s results and your paper’s earlier stories. Never arrive knowing less than a search would show.' },
      { say: 'If you can, let him choose the place. People talk best where they are comfortable, and where you can see their work.' },
      {
        say: 'Now the day itself. Gear fails at the worst time, so check it before you walk in, and make the first minute count.',
        board: {
          title: 'The day of the interview',
          lines: [
            'Arrive ten minutes early; phone charged',
            'Say you are recording, and ask if that is all right',
            'Recorder in airplane mode so a call cannot cut it',
            'Play back ten seconds before you ask the first question',
            'Take notes anyway',
          ],
        },
      },
      {
        lab: {
          title: 'Fix Jun’s request email',
          at: 0,
          intro: 'Come to the demonstration table. Jun has written his first request email, and he wants you to look at it before he sends it.',
          steps: [
            {
              do: 'Read Jun’s email',
              see: 'It says: "Hey coach, need an interview ASAP. Call me. —Jun." No paper, no topic, no time, no number. Rosalind winces and hands you a pencil.',
            },
            {
              do: 'Choose what to fix first',
              ask: 'What does the email most need?',
              replies: [
                'A friendlier greeting',
                'Who he is, what the story is, and a time that works',
                'More exclamation points',
              ],
              right: 1,
              why: 'Coach Ruiz cannot say yes to "ASAP" and a name he does not know. Who, what and when make it easy to answer.',
            },
            {
              do: 'Send the better version and watch the reply',
              see: 'Coach Ruiz writes back in an hour: "Thursday at 3:30 works. Come to room 114." Jun’s hands are shaking a little. He has never had a yes this fast.',
            },
            {
              do: 'Plan the first minute of the interview',
              ask: 'When do you tell the coach you are recording?',
              replies: [
                'At the start, out loud and on the recording, and ask if that is all right',
                'Never; it makes people nervous',
                'At the end, once you know what he said',
              ],
              right: 0,
              why: 'Recording laws differ by state, and some need everyone to agree. Saying it at the start, on tape, is honest and is your proof.',
            },
          ],
          record: 'In your own words: why does a request that says who, what and when get answered more often?',
          after: 'A clear ask gets a clear answer. And a recorded yes at the top of the tape will save you in an argument later.',
        },
      },
      { say: 'Ground rules: by default, what he says is on the record. Anything else must be agreed before he says it. JOUR 202 covers the rest.' },
      {
        check: {
          ask: 'Coach Ruiz emails back asking for your questions in advance. What is a good response?',
          replies: [
            'Send the full list, so he can prepare his answers',
            'Offer topics, not exact questions, and ask your editor about policy',
            'Refuse to reply until he agrees to everything',
          ],
          right: 1,
          why: 'Topics help him prepare without giving him a script. Many newsrooms have a policy, so check it. Never send the questions without thinking about it first.',
        },
      },
      {
        solve: {
          title: 'Work backward from Friday',
          prompt: 'You write about 300 words an hour in a first draft. For a 600-word story, you need that first draft, then 1 hour to revise and 1 hour to check facts. How many hours of desk work is that after the interview?',
          answer: 4,
          unit: 'hours',
          accept: ['4 hours', 'four'],
          hints: [
            'First draft: 600 words at 300 words an hour.',
            'Add the revising hour and the fact-checking hour.',
          ],
          solution: 'First draft: 600 ÷ 300 = 2 hours. Add 1 hour to revise and 1 hour to check facts. 2 + 1 + 1 = 4 hours of desk work after the interview.',
          after: 'Four hours. Count backward from the deadline, and book the interview early enough to leave them.',
        },
      },
      { say: 'After the interview, send a thank-you the same day. Keep it to two lines, ask for the two documents, and say when you may call to check a fact.' },
      { say: 'Put the interview in your calendar with the address and his phone number. Send a short reminder the day before. It prevents missed meetings.' },
      {
        note: {
          prompt: 'Pick a real person you would like to interview. Write the subject line and the first two sentences of your request email.',
          example: 'Subject: Hillcrest Weekly: 20 minutes about the pottery class? Hello Ms. Cho, I am Sam Lee, a reporter for the Hillcrest Weekly.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write the request to Coach Ruiz',
          kind: 'write',
          prompt: 'You are a reporter for the Hillcrest Weekly. Write the request email to Coach Ben Ruiz about a 600-word story on his new robotics team. Start with a subject line, ask for 20 minutes on Thursday or Friday, ask if you may record, and give a phone number. Keep it 60 to 120 words.',
          starter: 'Hey coach, need an interview ASAP. Call me.',
          tests: [
            { name: 'Starts with a Subject: line', uses: '^Subject:' },
            { name: '60 to 120 words', words: [60, 120] },
            { name: 'Names the paper, Hillcrest Weekly', uses: 'Hillcrest Weekly' },
            { name: 'Asks for 20 minutes', uses: '20 minutes' },
            { name: 'Offers a day, Thursday or Friday', uses: 'Thursday|Friday' },
            { name: 'Asks about recording', uses: 'record' },
            { name: 'Has a phone number with digits', uses: '\\d{3}[-. ]\\d{4}' },
            { name: 'Has no "just", "sorry" or "ASAP"', lacks: '\\b(just|sorry|ASAP)\\b', flags: 'i' },
          ],
          hints: [
            'Subject line first, then Coach Ruiz’s name, then who you are and who you write for.',
            'Say what the story is, offer Thursday or Friday for 20 minutes, ask about recording and end with a phone number.',
          ],
          solution: 'Subject: Hillcrest Weekly: 20 minutes about your robotics team?\n\nDear Coach Ruiz,\n\nI am Sam Lee, a reporter for the Hillcrest Weekly. I am writing a 600-word story about the new robotics team and your first season as its coach.\n\nCould we talk for 20 minutes on Thursday or Friday afternoon? Whatever time suits you is fine. I would like to record our conversation, if that is all right with you. You can reach me at 555-0142.\n\nThank you,\nSam Lee',
          review: 'The email should have a clear subject line, say who the writer is and what the story is, offer specific times for 20 minutes, ask about recording and give a phone number, with no pushiness or apology.',
          after: 'Who, what, when and how to reach you. That is an email a busy coach can answer in a minute.',
        },
      },
    ],
    recap: [
      'A good request email names you, your paper, the story, 20 minutes and a time or two, and asks about recording.',
      'Prepare one page: a goal, ranked questions, three facts to confirm, two documents and who else to call.',
      'On the day, arrive early, say you are recording, test the audio and take notes anyway.',
      'Thank them within a day, and count backward from the deadline to book the time you need.',
    ],
    words: [
      { term: 'assignment', means: 'a story an editor asks a reporter to write by a deadline' },
      { term: 'request email', means: 'a short message asking a person for an interview' },
      { term: 'prep sheet', means: 'a one-page plan with a goal, ranked questions and facts to confirm' },
      { term: 'on the record', means: 'said in a way that may be quoted and attributed by name' },
    ],
    homework: {
      deed: 'Send a real interview request and fill in a prep sheet',
      how: '1. Choose a real adult who does something interesting (a coach, a shop owner, a teacher, a neighbor with a craft). 2. Write a request email like today’s: subject, who you are, the story, 20 minutes, two times, a question about recording. 3. Send it, or save it unsent if you prefer. 4. Fill in a one-page prep sheet: a goal, 8 questions, three facts to confirm, two documents, one other person to call. Save both pages. 40 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'jour201-10',
    title: 'On the job: Notes, transcripts and the quote log',
    minutes: 14,
    goals: [
      'Turn a recording and notes into a transcript you can trust',
      'Keep a quote log in a spreadsheet, with a check on each line',
      'Clean a quote without changing what it means',
    ],
    steps: [
      {
        say: 'You did the interview. Now you have 40 minutes of recording and a full notebook. Today: turning them into material you can write from.',
        board: {
          title: 'JOUR 201 · Lesson 10: Notes and quote log',
          lines: [
            'Star the best moments the same day',
            'Transcribe the parts you need, and check the tool',
            'Keep a quote log in a spreadsheet',
            'Check every name, number and quote against the audio',
          ],
        },
      },
      { say: 'Your notes come first. Skim them the same day, while you remember the room, and star the three best moments. Add a time beside each, if you wrote one.' },
      {
        say: 'There are three ways to get words off the recording. Each trades time against accuracy, and most reporters use all three.',
        board: {
          title: 'Three ways to transcribe',
          lines: [
            'Type it yourself: slow, and you hear every word',
            'Speech-to-text tool: fast, but it makes errors',
            'Partial: type only the parts you may quote',
            'Always keep the audio file',
          ],
        },
      },
      { say: 'Automatic tools are fast and often good, but they stumble on names, numbers and noise. Treat what they give you as a draft, never as the record.' },
      { say: 'Privacy matters. Before you upload a recording, read where it goes and who can see it. For a sensitive interview, type it or ask your editor.' },
      {
        check: {
          ask: 'A transcription tool wrote that the school raised "$1,400" for the team. What do you do?',
          replies: [
            'Use it, because the tool is usually right',
            'Play the audio at that spot, and confirm the figure against a record',
            'Round it to $1,500',
          ],
          right: 1,
          why: 'Numbers are what tools get wrong most. Listen to the audio, then confirm the amount against a record or a second source, such as a booster club treasurer.',
        },
      },
      { say: 'Do it the same day. A recording is only as good as your memory of the room, and memory fades faster than a file does.' },
      {
        say: 'Now the quote log. It is a simple spreadsheet in Excel or Google Sheets. One row for each quote you may use, and the proof sits right beside it.',
        board: {
          title: 'The quote log (a spreadsheet)',
          lines: [
            'Time | Who | Exact words | Topic | Checked?',
            '12:40 | Ruiz | "We started with, uh, six kids." | start | audio',
            'Time: where it is on the recording',
            'Exact words: copy every word; clean up later',
            'Checked: you heard it on the audio',
          ],
        },
      },
      { say: 'Why a log? When you write, you will not search 6,000 words. You will scan twenty rows. And each quote in your story has its proof beside it.' },
      {
        solve: {
          title: 'How long is a recording?',
          prompt: 'People speak at about 150 words a minute. About how many words are in your 40-minute recording?',
          answer: 6000,
          unit: 'words',
          accept: ['6,000 words'],
          hints: [
            'Words a minute times minutes.',
            '150 times 40.',
          ],
          solution: '150 words a minute × 40 minutes = 6,000 words. A 600-word story uses a tenth of that, which is why you log first and write second.',
          after: 'Six thousand words, and you need six hundred. The log is how you find them.',
        },
      },
      {
        say: 'A word about cleaning quotes. People do not talk in clean sentences, and you may tidy a little, but only within firm limits.',
        board: {
          title: 'Cleaning a quote',
          lines: [
            'Never change what it means',
            'Cut "um" and false starts only if the meaning stays',
            'Keep the person’s own words and grammar',
            'If unsure, paraphrase instead',
            'Follow your paper’s style; ask your editor',
          ],
        },
      },
      {
        lab: {
          title: 'Check the quote log at the copy desk',
          at: 1,
          intro: 'Come over to the copy desk. Rosalind has your quote log open, and she is going to check three rows against the audio.',
          steps: [
            {
              do: 'Play the audio at 12:40',
              see: 'Coach Ruiz says, "We started with six kids, and, you know, now it’s thirty-one." Your log says "We started with six kids, now thirty-one." Rosalind frowns.',
            },
            {
              do: 'Decide what the log should say',
              ask: 'Which version belongs in the "Exact words" column?',
              replies: [
                'Exactly what he said, including "and, you know,"',
                'The version you typed, since it is close enough',
                'A paraphrase in your own words',
              ],
              right: 0,
              why: 'The log is the record. Write exactly what was said and clean it later, so you always know how far your final quote is from his words.',
            },
            {
              do: 'Check the coach’s claim about the team',
              ask: 'He says the team "won the district title in 2019." Where do you check it?',
              replies: [
                'The recording, because he said it',
                'The school’s or the state association’s published results',
                'Another coach’s memory',
              ],
              right: 1,
              why: 'A recording proves what he said, not whether it is true. A published result is the document that backs up the fact.',
            },
            {
              do: 'Mark the row checked',
              see: 'You type "audio + results" in the last column. Rosalind nods. "Now, if anyone asks where that came from, you can answer in ten seconds."',
            },
          ],
          record: 'In your own words: what is the difference between checking that a quote is accurate and checking that a claim is true?',
          after: 'The audio shows what he said, and a record shows whether it is so. A good reporter checks both.',
        },
      },
      { say: 'Notice Rosalind’s last line: could you answer in ten seconds? That is the test of a good log. If you cannot find proof fast, neither can your editor.' },
      { say: 'Keep one folder per story: the audio, the transcript, the log and your notes. Follow your paper’s rule on how long to keep them.' },
      {
        check: {
          ask: 'The coach says "um, we, you know, started with six kids." Which cleaned quote is allowed?',
          replies: [
            '"We started with six kids."',
            '"We started with six talented kids."',
            '"We began with half a dozen kids."',
          ],
          right: 0,
          why: 'Cutting "um" and "you know" keeps his meaning. Adding "talented" or changing his wording puts your words in his mouth.',
        },
      },
      {
        note: {
          prompt: 'Think of a recording you have, such as a voice memo or a video. Describe in two sentences how you would log it and what you would check.',
          example: 'I would play my voice memo and log three lines with their times. I would check the one with a date on the calendar.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Now an exercise. You have a messy quote and a plain fact. Write them up as you would in the draft: the fact in your words, the voice as a quote.' },
      {
        code: {
          title: 'Quote the voice, paraphrase the fact',
          kind: 'write',
          prompt: 'Raw audio: "So, um, we started with, with six kids, and, you know, now it’s thirty-one. And honestly the kids are, they’re like my own kids." Write one paragraph of 40 to 90 words. Put the numbers in your own words. Quote only the last sentence, cleaned of "um" and false starts, and attribute it to Coach Ben Ruiz with said.',
          starter: 'Coach Ruiz said, "So, um, we started with, with six kids, and, you know, now it’s thirty-one."',
          tests: [
            { name: 'One paragraph', paragraphs: [1, 1] },
            { name: '40 to 90 words', words: [40, 90] },
            { name: 'Has the quote in quotation marks', uses: '["“][^"”]{10,}["”]' },
            { name: 'Says the kids are like his own', uses: 'like my own kids' },
            { name: 'Attributes it with said', uses: '\\bsaid\\b' },
            { name: 'Gives the growth as six to 31', uses: '(six|6).*(thirty-one|31)', flags: 'i' },
            { name: 'No "um" or "you know" left in', lacks: '\\bum\\b|you know', flags: 'i' },
          ],
          hints: [
            'Sentence one: the team began with six students and now has 31. No quote marks, because it is a fact.',
            'Then the quote: "They’re like my own kids," Ruiz said. Cut the false start ("the kids are,") and the "um" if it is in your sentence.',
          ],
          solution: 'Coach Ben Ruiz is in his first season as the coach of the robotics team at Hillcrest High. The team began with six students and now has 31, which is more than five times as many. "Honestly, they’re like my own kids," Ruiz said.',
          review: 'The numbers should be paraphrased, not quoted. The one quote should be cleaned of um and false starts without changing its meaning, and attributed to Ruiz with said.',
          after: 'Facts in your voice, feeling in his. That is how a clean quote earns its place.',
        },
      },
    ],
    recap: [
      'Star the best moments the same day, and keep the audio file safe.',
      'Speech-to-text is fast but wrong on names and numbers; treat it as a draft and check privacy before uploading.',
      'A quote log in a spreadsheet records the time, speaker, exact words, topic and how each was checked.',
      'Clean a quote only within limits: never change what it means, and paraphrase if you are unsure.',
    ],
    words: [
      { term: 'transcript', means: 'a written copy of what was said in a recording' },
      { term: 'quote log', means: 'a spreadsheet listing each quote with its time, speaker and how it was checked' },
      { term: 'verbatim', means: 'in the exact words someone used' },
      { term: 'false start', means: 'words a speaker begins and then abandons, such as "we, we started"' },
    ],
    homework: {
      deed: 'Make a quote log from a real recording',
      how: '1. Use a recording you made (a practice interview, with the other person’s permission) or a public one such as a short speech with a published transcript. 2. Listen to five minutes and log at least six quotes in a spreadsheet: time, who, exact words, topic, checked. 3. Write down one name or number you checked against a second source. 4. Clean one quote within today’s limits and write down what you changed. Save the sheet. 40 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'jour201-11',
    title: 'On the job: Stories for nonprofits and brands',
    minutes: 14,
    goals: [
      'Tell a real person’s story for an organization with informed consent',
      'Show a person’s strength instead of pity, and keep it true',
      'Ask permission in plain words, for the story and for a photo',
    ],
    steps: [
      {
        say: 'Many people who can interview and write work for a nonprofit, a company or a school, not a newspaper. Today is that job, and its duties.',
        board: {
          title: 'JOUR 201 · Lesson 11: Stories for others',
          lines: [
            'The case: a donor story for a food pantry',
            'You work for the organization; say so',
            'Ask for consent in plain words',
            'Tell a true story that shows strength',
          ],
        },
      },
      { say: 'Here is the case. The director of a food pantry asks you for a 400-word story for the donor newsletter, about one real client, Mr. Ellis.' },
      { say: 'First, be clear about who you work for. At a paper, you serve readers. Here you work for the pantry. Tell Mr. Ellis that, in the first minute.' },
      {
        say: 'Then consent. Informed consent means he knows what he is agreeing to before he says yes. Here is what to tell him, every time.',
        board: {
          title: 'Ask like this',
          lines: [
            'Who: I write for the pantry, not a newspaper',
            'Where: newsletter, website, maybe social media',
            'What: his words, and a photo only if he agrees',
            'Choice: he may use his full name, first name or none',
            'Out: he may change his mind before it is published',
          ],
        },
      },
      { say: 'Say it out loud, then put it in writing: a short release form. A pantry or school often has one. If not, ask your editor or director to find one.' },
      {
        check: {
          ask: 'Mr. Ellis says "sure, go ahead" to the story. What do you still need?',
          replies: [
            'Nothing; he said yes',
            'Tell him where it runs and who sees it; get his yes in writing, photo apart',
            'To ask his neighbors if they agree',
          ],
          right: 1,
          why: 'A casual yes is not informed. He needs to know where it will run and that he can choose his name and the photo. Writing it down protects him and the pantry.',
        },
      },
      { say: 'If a minor is quoted or in a photo, you need a parent or guardian’s permission, not just the child’s. Never skip it, however good the picture.' },
      { say: 'A brand case works the same way. A company that wants a customer’s story needs that customer’s yes, in writing, for each place it will run.' },
      {
        say: 'Now the story. Groups like pity because it raises money fast. Resist it. People are not their worst week, and Mr. Ellis will read this.',
        board: {
          title: 'Show strength, stay true',
          lines: [
            'Ask what he wants people to know',
            'Show what he does and wants, not only what he lacks',
            'Use his words, and check every fact with him',
            'Never combine people into one without saying so',
            'Never invent a quote or a detail',
          ],
        },
      },
      {
        lab: {
          title: 'Consent at the food pantry',
          at: 0,
          intro: 'Come to the demonstration table. We will walk through a story for the pantry, and each time you will decide what a careful writer does.',
          steps: [
            {
              do: 'Meet Mr. Ellis in the pantry’s back room',
              see: 'He is 68, a retired machinist, in a clean jacket. He volunteers on Wednesdays, and he comes for groceries on Fridays. "I don’t want pity," he says. "I want people to know the pantry works."',
            },
            {
              do: 'Choose how to use what he said',
              ask: 'What is the right angle for the story?',
              replies: [
                'A sad story about his hard times',
                'The Wednesday volunteer who also comes on Fridays, in his own words',
                'A general story about hunger, with his photo',
              ],
              right: 1,
              why: 'He told you what he wants. The angle shows him as he is, a person who gives and receives, and it will make the better story too.',
            },
            {
              do: 'Review the name and photo question',
              see: 'Mr. Ellis frowns. "My family doesn’t know I come on Fridays." The director leans over: "We’d love to use his full name." You hold the pen.',
            },
            {
              do: 'Decide what to do',
              ask: 'What is the right call?',
              replies: [
                'Use his full name, because the director asked',
                'Agree on first name or no name with him, and tell the director it is his choice',
                'Use the full name and hope his family does not see it',
              ],
              right: 1,
              why: 'It is his story and his privacy. The director’s wish does not override it. Agree a name he is comfortable with, and ask what he will let you say about his Fridays.',
            },
          ],
          record: 'In your own words: why did the writer ask Mr. Ellis before the director?',
          after: 'You work for the pantry, but you are responsible to the person whose story you tell. Both can be done well.',
        },
      },
      { say: 'The director has another idea: combine two clients into one character, "Maria," because it is neater. Many organizations do this. It is a trap.' },
      {
        check: {
          ask: 'The director wants one composite client, "Maria," made from two real people. What is the honest way to handle it?',
          replies: [
            'Publish it as Maria’s true story, because both parts are real',
            'Tell the real story of one person, or say plainly that it is a composite',
            'Invent details so Maria seems more real',
          ],
          right: 1,
          why: 'Readers assume a story is about a real person. If it is not, say so plainly. Better, find one real person who agrees to tell theirs.',
        },
      },
      {
        say: 'Marketing has rules too. In the U.S., the FTC says endorsements must be honest and paid ties must be disclosed. JOUR 202 covers law.',
        board: {
          title: 'Honest storytelling rules',
          lines: [
            'Real people say real things',
            'Consent in writing for each use',
            'Label anything that is made up',
            'Disclose pay or free products',
            'Let them check the facts',
          ],
        },
      },
      { say: 'Send Mr. Ellis the draft to check facts and how he is described. At a paper that may not be policy, but here it is right.' },
      { say: 'Notice that your skills carry over: the open question, the scene and the quote all work here. Only the audience and your duties change.' },
      {
        note: {
          prompt: 'Think of a club, team or charity you know. Write a story you could tell about a person there, and what you would ask them first.',
          example: 'The soccer club’s oldest referee, who umpires on Saturdays. I would ask how he wants to be described, and if I may use his name.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Ask Mr. Ellis for permission',
          kind: 'write',
          prompt: 'Write what you will say to Mr. Ellis before you begin. It should say who you write for, where the story will appear (the newsletter and the website), that he may choose his name, that a photo is separate, and that he may change his mind before it is published. Write 70 to 130 words, in a warm, plain voice, and end with a question.',
          starter: 'Can I take your photo? It is for the thing we are doing.',
          tests: [
            { name: '70 to 130 words', words: [70, 130] },
            { name: 'Says who you write for, the pantry', uses: 'pantry' },
            { name: 'Names the newsletter', uses: 'newsletter' },
            { name: 'Names the website', uses: 'website' },
            { name: 'Offers a choice about his name', uses: '\\bname\\b' },
            { name: 'Treats the photo as separate', uses: 'photo' },
            { name: 'Says he can change his mind', uses: 'change your mind' },
            { name: 'Ends with a question', uses: '\\?\\s*$' },
          ],
          hints: [
            'Start with who you are and who you write for: "I write for the food pantry, not for a newspaper."',
            'Then name where it appears, the choice about his name, the photo as a separate question, and that he can change his mind. End by asking if that is all right.',
          ],
          solution: 'Mr. Ellis, I write for the food pantry, not for a newspaper. I would like to write a short story about you for our donor newsletter, and it may also go on our website. You choose how I use your name: your full name, your first name only, or none at all. A photo is a separate question, and only if you want one. You may read the story before it runs, and you can change your mind at any time before it is published. Is that all right with you?',
          review: 'The words should say who the writer works for, where the story appears, that he chooses his name, that a photo is a separate choice and that he may change his mind. They should be plain and warm and end with a question.',
          after: 'He knows who, where, what and that it is his choice. That is consent worth having.',
        },
      },
    ],
    recap: [
      'Say plainly who you work for. A story for an organization is still a real person’s story.',
      'Informed consent: who, where it will run, how his name and photo will be used, and that he may change his mind. Get it in writing.',
      'Show a person’s strength and use his own words. Never invent, and never combine people without saying so.',
      'In the U.S., endorsements and testimonials must be honest, with paid connections disclosed. Check the facts with the person.',
    ],
    words: [
      { term: 'informed consent', means: 'agreement given after a person knows who will use their words, where, and how' },
      { term: 'release form', means: 'a short written permission to use a person’s story, name or photo' },
      { term: 'composite', means: 'a character made from several real people, which must be labeled as one' },
      { term: 'testimonial', means: 'a customer’s or client’s statement about an organization, used to promote it' },
    ],
    homework: {
      deed: 'Write a consent script and a 200-word story for a real group',
      how: '1. Pick a real club, team, shop or group you belong to, and one adult member who agrees to be profiled. 2. Write the consent words you would say to them (who you write for, where it will appear, name, photo, change of mind). 3. Say them to the person and write down their choices. 4. Write 200 words about them from a short chat, showing something they do, and send them the draft to check facts. 40 minutes.',
      link: 'https://www.ftc.gov/business-guidance/advertising-marketing/endorsements-influencers-reviews',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'jour201-12',
    title: 'On the job: Pitching, filing and the editor',
    minutes: 14,
    goals: [
      'Send a pitch an editor can say yes to, and handle a no',
      'File a story with a note that tells the editor what to check',
      'Answer an editor’s queries and accept edits professionally',
    ],
    steps: [
      {
        say: 'You can interview and write. Now the last part of the job: working with an editor. A good writer is easy to edit, and an editor remembers that.',
        board: {
          title: 'JOUR 201 · Lesson 12: Pitch, file, revise',
          lines: [
            'Pitch: short, specific, with a reason to run now',
            'File: on time, in the right length, with a note',
            'Answer queries with proof',
            'Let the editor write the headline',
          ],
        },
      },
      { say: 'Start with the pitch. You wrote a three-sentence one for yourself. An editor wants it as a short email, with a few extra things.' },
      {
        say: 'Here is what a pitch email contains. Most editors read dozens a week, so every piece has to earn its line.',
        board: {
          title: 'The pitch email',
          lines: [
            'Subject: the story in a line',
            'Three sentences: scene, stakes, why now',
            'Why you: access, a source, a skill',
            'Length and when you can file it',
            'Your name and phone number',
          ],
        },
      },
      { say: 'Send it to one editor at a time, to the right desk, and address them by name. Check the outlet’s website for how it takes pitches. Many have a page.' },
      { say: 'Expect a no. Most pitches are turned down, often for timing or fit, not quality. Say thank you, ask about another angle, and try the next outlet.' },
      {
        check: {
          ask: 'An editor writes back: "Not for us, but thanks." What is a good reply?',
          replies: [
            'Argue that she is wrong, with three more reasons',
            'Thank her, ask if a different angle would suit, and move on to another outlet',
            'Send the same pitch again tomorrow',
          ],
          right: 1,
          why: 'A polite reply keeps the door open for your next pitch. Arguing or repeating the pitch does the opposite. A no is information, not an insult.',
        },
      },
      { say: 'Say a yes comes: 700 words, due Friday. You report and write. Then comes filing, where many beginners lose the editor’s trust.' },
      {
        say: 'Filing means sending the finished story with what the editor needs to move quickly. Send it on time, in the right length, with a note.',
        board: {
          title: 'Filing a story',
          lines: [
            'On time: early, if you can',
            'Length: the number asked for, within about ten percent',
            'A note on top: the word count and what to check',
            'Contact details for each source, in a separate file',
            'Say where you could not reach someone, and when you tried',
          ],
        },
      },
      {
        solve: {
          title: 'The longest you may file',
          prompt: 'Your editor assigned 700 words and allows ten percent over. What is the longest story, in words, you may file?',
          answer: 770,
          unit: 'words',
          accept: ['770 words'],
          hints: [
            'Ten percent of 700 is 70.',
            'Add that to 700.',
          ],
          solution: '10% of 700 = 70. 700 + 70 = 770 words is the longest you should file. If your story needs more, tell the editor before the deadline.',
          after: 'Seven hundred seventy. If you need more, ask early, not after the deadline.',
        },
      },
      {
        say: 'Deadlines are promises. If you will be late, say so a day early and say when you will file. Editors plan pages around you.',
        board: {
          title: 'Working with an editor',
          lines: [
            'Be early, or say so early',
            'Answer queries with names and proof',
            'Accept the editor’s cuts and headline',
            'Keep your notes after you file',
            'Then pitch the next one',
          ],
        },
      },
      { say: 'The filing note matters. It is two or three lines, and it saves your editor an hour. It says what you are most sure of, and what to look at twice.' },
      {
        lab: {
          title: 'Answer the editor’s queries',
          at: 1,
          intro: 'Come over to the copy desk. Dana has sent back your draft with queries in the margin. Answer each one like a professional.',
          steps: [
            {
              do: 'Read the first query',
              see: 'In paragraph four, Dana has written: "Who says most students joined for the competition? Source?" Your notes say two students told you so.',
            },
            {
              do: 'Choose your answer',
              ask: 'How do you respond?',
              replies: [
                'Tell her you just know it is true',
                'Name the two students, and change "most" to "two students said"',
                'Delete the sentence',
              ],
              right: 1,
              why: '"Most" claims a number you cannot support. Changing it to what you know, with names, answers her query and makes the sentence true.',
            },
            {
              do: 'Read the second note',
              see: 'Dana has rewritten your headline: "Hillcrest robotics team grows from 6 to 31." Your own headline had a pun in it. You liked yours. Rosalind raises an eyebrow.',
            },
            {
              do: 'Decide what to do about the headline',
              ask: 'What is the professional response?',
              replies: [
                'Insist on your headline',
                'Accept it, because headlines are the editor’s job, and speak up only if it is wrong',
                'Rewrite the story to fit a pun',
              ],
              right: 1,
              why: 'Editors write headlines for fit and clarity, and they own the decision. Raise it only if a fact in it is wrong, and do so politely.',
            },
          ],
          record: 'In your own words: how do you answer a query so that the editor trusts your next draft more?',
          after: 'Answer with names and proof, and accept what is the editor’s call. That is how a freelancer gets the next assignment.',
        },
      },
      { say: 'Most editing happens in Google Docs or Word with comments and tracked changes. Accept what you agree with; answer the rest politely.' },
      {
        check: {
          ask: 'Your editor cut a paragraph you love. What is the best response?',
          replies: [
            'Put it back without telling her',
            'Ask why, and accept it if it was repeating or slowing the piece',
            'Tell her she has ruined the story',
          ],
          right: 1,
          why: 'Cuts are usually for length or flow. Ask why, learn from the answer, and save the paragraph for another piece. Putting it back quietly breaks trust.',
        },
      },
      { say: 'Keep every source’s contact details and your notes after you file. If a fact is challenged later, you will need them.' },
      { say: 'One last habit: reread the story aloud once before you send it, and check every name against your notes.' },
      {
        note: {
          prompt: 'Write a two-line filing note for a story you have written. Include the word count and the one fact you most want your editor to look at twice.',
          example: 'Filed at 712 words. Please check the 2019 title: I confirmed it with the state association’s site, but the school’s page differs.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write the filing note',
          kind: 'write',
          prompt: 'Notes: you are filing a 712-word story on Coach Ruiz. The 31-student figure is from the school roster. One source, assistant principal Lee, did not call back; you left a voicemail on Tuesday. Write a filing note of 40 to 90 words to editor Dana Okoye. State the word count, what is confirmed, what to look at twice, and who you could not reach.',
          starter: 'Sorry this is late. Hopefully it is fine and I did my best!',
          tests: [
            { name: '40 to 90 words', words: [40, 90] },
            { name: 'Addresses her, Dana', uses: 'Dana' },
            { name: 'States the word count, 712', uses: '712' },
            { name: 'Names the roster as the source of the 31', uses: 'roster' },
            { name: 'Says Lee did not call back, with the voicemail', uses: 'Lee.*(voicemail|message)|(voicemail|message).*Lee', flags: 'i' },
            { name: 'Says when, Tuesday', uses: 'Tuesday' },
            { name: 'No apologies or hedges (sorry, hopefully, I think)', lacks: '\\b(sorry|hopefully|I think|I hope)\\b', flags: 'i' },
          ],
          hints: [
            'Open with the word count and the story, then give the roster as the source of the 31 students.',
            'End with what to look at twice: assistant principal Lee has not called back, and you left a voicemail on Tuesday.',
          ],
          solution: 'Dana, the Ruiz story is filed at 712 words. The figure of 31 students is from the school roster. One thing to look at twice: assistant principal Lee has not called back, and I left a voicemail on Tuesday. I will tell you at once if Lee responds. Source contact details are in the separate file.',
          review: 'The note should give the word count, say the 31 comes from the roster, name Lee as unreached with a voicemail on Tuesday, and be free of apologies and hedges.',
          after: 'Short, specific, and honest about what is missing. An editor can work from that in a minute.',
        },
      },
    ],
    recap: [
      'A pitch email has a subject, three sentences, why you, a length and your contact. If it is turned down, thank the editor and try the next outlet.',
      'File on time and within ten percent of the length, with a note that gives the word count and what to check.',
      'Answer an editor’s query with names and proof, and change a claim you cannot support.',
      'The editor owns the headline and the cuts. Ask why, learn, and keep the relationship.',
    ],
    words: [
      { term: 'pitch', means: 'a short proposal to an editor for a story you want to write' },
      { term: 'filing', means: 'sending a finished story to an editor' },
      { term: 'query', means: 'a question an editor writes in the margin of a draft' },
      { term: 'freelancer', means: 'a writer paid per story rather than employed by one outlet' },
    ],
    homework: {
      deed: 'Write a pitch email and a filing note for a real story idea',
      how: '1. Pick a real story idea about someone in your community. 2. Write the pitch email: subject, three sentences, why you, length, your contact. 3. Find one real outlet (a school paper, a local newsletter, a blog) and read how it takes pitches. Send it if you like. 4. Write a filing note for a piece you have already written, with its word count and the one fact to check. Save both. 35 minutes.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'jour201-13',
    title: 'Project: Plan a profile of a real person',
    minutes: 14,
    goals: [
      'Choose a subject who can carry a profile, and ask safely and honestly',
      'Write a one-paragraph brief with a want, an obstacle and a reason now',
      'Plan the project’s four sittings and a 700-word outline',
    ],
    steps: [
      {
        say: 'This unit has one job: a real profile of a real person, about 700 words, finished and yours to keep. Each lesson ends with one step of it as homework.',
        board: {
          title: 'JOUR 201 · Lesson 13: Plan your project',
          lines: [
            'The project: a 700-word profile of a real person',
            'Lesson 13: choose, brief, ask, outline',
            'Lesson 14: report it. Lesson 15: draft and check it',
            'Lesson 16: finish it and show it',
          ],
        },
      },
      { say: 'Start with the person. A good subject is an adult who agrees, whom you can watch at work, and who wants something that has something in the way.' },
      {
        say: 'Here is the test for a subject. If you can say yes to all five, you have a profile. If not, keep looking.',
        board: {
          title: 'A subject who can carry a profile',
          lines: [
            'An adult who is willing',
            'You can watch them at work, in their place',
            'They want something specific',
            'Something stands in the way',
            'There is a reason to tell it now',
          ],
        },
      },
      { say: 'Avoid the easy trap. Someone you love is easy to reach but hard to question. A neighbor, coach, shop owner or volunteer is easier to see clearly.' },
      {
        check: {
          ask: 'Which person is the best subject for your profile project?',
          replies: [
            'Your best friend, because he will agree to anything',
            'A famous author who has never heard of you',
            'A neighbor whose free weekly class may lose its room, who agrees to be watched',
          ],
          right: 2,
          why: 'She is willing, reachable and watchable, she wants to keep the class, and the room is in the way. The friend is too close, and the author is out of reach.',
        },
      },
      { say: 'Safety first. Meet in an open place, tell someone where you will be, and never interview a minor without a parent or guardian’s permission.' },
      {
        say: 'Next, a brief. It is one paragraph that says what your project is. Tape it over your desk, and when the draft drifts, read it again.',
        board: {
          title: 'The project brief',
          lines: [
            'Who: her name, and what she does',
            'The want: what she is trying to do',
            'The obstacle: what is in the way',
            'Why now: the date or the change',
            'The first scene you will watch',
          ],
        },
      },
      { say: 'Then ask her. Use the request email from lesson nine, and add what is new: this is a project, and it may be shown in your portfolio.' },
      { say: 'Be honest about limits. You are a student, not a newspaper, and cannot promise it will run anywhere. Promise only what you can do.' },
      { say: 'Decide what you will do if she says no. Thank her, and move to your second choice. A short list of three subjects spares you a lost week.' },
      {
        say: 'Plan your time. Four sittings of about forty minutes each, spread over a week or two so that her schedule can fit around yours.',
        board: {
          title: 'Four sittings',
          lines: [
            'Lesson 13: brief, request, prep sheet',
            'Lesson 14: watch her work, interview, log quotes',
            'Lesson 15: draft from the log, check, improve',
            'Lesson 16: fact check, finish, show',
          ],
        },
      },
      {
        solve: {
          title: 'The word budget',
          prompt: 'Your outline gives 120 words to the scene, 100 to the nut paragraph, 180 to the background and 200 to the turn. How many words are left for the ending in a 700-word piece?',
          answer: 100,
          unit: 'words',
          accept: ['100 words'],
          hints: [
            'Add the four sections that are already planned.',
            'Subtract that total from 700.',
          ],
          solution: '120 + 100 + 180 + 200 = 600 words are planned. 700 − 600 = 100 words for the ending.',
          after: 'A hundred words for the ending. A tidy outline means no section runs away with the piece.',
        },
      },
      {
        say: 'That is the outline: five sections, each with a job and a word count. Write it before you report, and change it when the reporting surprises you.',
      },
      {
        check: {
          ask: 'After your first interview, you learn something that changes the story. What do you do with the outline?',
          replies: [
            'Throw it away and write whatever feels right',
            'Change it to fit what you learned, and keep each section’s job and word count',
            'Ignore the new fact and follow the outline',
          ],
          right: 1,
          why: 'An outline is a plan, not a promise. Reporting should change it. Keep the structure, so that the new fact has a job and a place, and check the count again.',
        },
      },
      {
        lab: {
          title: 'Choose and test a subject',
          at: 0,
          intro: 'Come to the demonstration table. Three index cards lie here, each a possible subject. Let’s choose one and test it the way an editor would.',
          steps: [
            {
              do: 'Read the three cards',
              see: 'A: Ines Cho runs a free Saturday bike-repair table at Lakeview Park, and the parks office may move it in June. B: Your roommate, who is funny. C: A famous author who does not answer email.',
            },
            {
              do: 'Pick the subject',
              ask: 'Which card is your project?',
              replies: [
                'Card A, because she has a want, an obstacle and a date',
                'Card B, because it will be easy',
                'Card C, because a famous name would impress people',
              ],
              right: 0,
              why: 'Ines wants to keep her table, the parks office is in the way, and June is the reason now. She is also nearby and can be watched.',
            },
            {
              do: 'Meet Ines at her table',
              see: 'She says yes, and you may watch on Saturday. Her son, 15, helps at the table. "He wants to be in it," she says. A wrench clangs on the pavement.',
            },
            {
              do: 'Decide about the son',
              ask: 'What do you need before he is in the story?',
              replies: [
                'Nothing, because he wants to be',
                'Ines’s permission as his parent, agreed before you interview or photograph him',
                'The parks office’s permission',
              ],
              right: 1,
              why: 'He is a minor, so his parent decides, not the boy, and not the parks office. Ask before you interview him or take his picture, never after.',
            },
          ],
          record: 'In your own words: what makes Ines a stronger subject than your roommate or the author?',
          after: 'A want, an obstacle, a date and access. Four things, and the profile has a spine.',
        },
      },
      { say: 'Your prep sheet from lesson nine is part of today’s work too. Eight ranked questions and the facts to confirm will carry you into the interview.' },
      {
        note: {
          prompt: 'List three real adults you could profile. Beside each, write their want, what is in the way, and whether you can watch them work.',
          example: 'Mr. Park, the crossing guard: wants to keep his corner; the town may add a signal; yes, I can watch mornings.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write the project brief',
          kind: 'write',
          prompt: 'Notes: Ines Cho, 34, runs a free bike-repair table at Lakeview Park on Saturdays. She wants to keep it where it is. The parks office may move it in June. Write the brief as one paragraph of 70 to 130 words: who she is, what she wants, what is in the way, why now, and the scene you will watch first.',
          starter: 'My project is about a nice woman who does great things for her community and is very inspiring.',
          tests: [
            { name: 'One paragraph', paragraphs: [1, 1] },
            { name: '70 to 130 words', words: [70, 130] },
            { name: 'Names her, Cho', uses: 'Cho' },
            { name: 'Says what she wants', uses: '\\bwants?\\b' },
            { name: 'Names the obstacle, the parks office', uses: 'parks' },
            { name: 'Says why now, June', uses: 'June' },
            { name: 'Names the scene, Saturday', uses: 'Saturday' },
            { name: 'No labels (nice, great, inspiring, very, amazing)', lacks: '\\b(nice|great|inspiring|very|amazing|passionate)\\b', flags: 'i' },
          ],
          hints: [
            'Open with who she is and what she does: Ines Cho runs a free bike-repair table at Lakeview Park on Saturdays.',
            'Then her want, the parks office in the way, June as the reason now, and the Saturday scene you will watch first.',
          ],
          solution: 'Ines Cho, 34, runs a free bike-repair table at Lakeview Park every Saturday. She wants to keep the table where it is. The parks office may move it in June, which is why the story is worth telling now, and the decision is out of her hands. The profile will follow Cho through one Saturday at the table, from setting up to packing the tools, and ask what a small free service is worth to a neighborhood.',
          review: 'The brief should name Cho and what she does, say what she wants, name the obstacle, give June as the reason now and name the first scene to watch. It should not contain labels.',
          after: 'Who, want, obstacle, why now and the first scene. Read it again when your draft drifts.',
        },
      },
    ],
    recap: [
      'A good subject is a willing adult you can watch, who wants something with something in the way, and a reason to tell it now.',
      'Meet in an open place, tell someone, and get a parent or guardian’s permission for anyone under 18.',
      'The brief is one paragraph: who, the want, the obstacle, why now and the first scene.',
      'Plan four sittings and a word-counted outline, and change the outline when the reporting surprises you.',
    ],
    words: [
      { term: 'brief', means: 'a short paragraph that says what a project is about and why' },
      { term: 'subject', means: 'the person a profile is about' },
      { term: 'obstacle', means: 'the thing in the way of what the subject wants' },
      { term: 'outline', means: 'a plan listing a piece’s sections, their jobs and their word counts' },
    ],
    homework: {
      deed: 'Project step 1: choose your subject, write the brief, send the ask',
      how: '1. Choose a real adult you could profile: a neighbor, coach, shop owner, teacher or volunteer, with a want and something in the way. 2. Write the one-paragraph brief (who, want, obstacle, why now, first scene). 3. Write a request email like the one in lesson nine, and say it is a project you may show in a portfolio. Send it, and note the answer. 4. Write the prep sheet and a five-section outline with word counts. Save the folder. About an hour.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'jour201-14',
    title: 'Project: Report it, the visit and the interview',
    minutes: 14,
    goals: [
      'Collect a scene, a recorded interview, a document and a second voice',
      'Run the interview from your prep sheet and keep your word to the subject',
      'Log your best material the same day and follow up',
    ],
    steps: [
      {
        say: 'This is the heart of the project. A good profile is mostly collected before a word is written. Today you learn what to collect, and how.',
        board: {
          title: 'JOUR 201 · Lesson 14: Report it',
          lines: [
            'Watch before you ask; write what you see',
            'Interview from your prep sheet and follow the doors',
            'Collect an object or document and a second voice',
            'Log your best moments the same day',
          ],
        },
      },
      { say: 'Begin by watching. Arrive early where she works, and write down what you see, hear and smell before she talks to you. That is your scene.' },
      {
        say: 'Use all five senses and write times in the margin. You will read these notes in a week and they must bring back the room.',
        board: {
          title: 'Scene notes',
          lines: [
            'See: colors, hands, tools, light',
            'Hear: sounds, and what she says to others',
            'Smell and touch: oil, cold metal, rust',
            'Times in the margin: 9:10, 9:25',
            'Exact words, with quotation marks',
          ],
        },
      },
      { say: 'Then the interview. Use your prep sheet as a map, not a script. Start easy, say you are recording, and follow the doors you practiced in lesson five.' },
      { say: 'Do not worry if it wanders. Wandering is where doors open. Return to the sheet only to make sure you leave with what you came for.' },
      { say: 'Take care of her place. Ask where to stand, do not touch her tools without asking, and leave it as you found it. A good guest is invited back.' },
      { say: 'Keep your word. If you said twenty minutes, stop at twenty and ask whether she has more time. People remember who respected theirs.' },
      { say: 'Ask for things you can hold or see: a repair log, a photo, a letter, a worn tool. They give you true details, and often a second fact to check.' },
      {
        say: 'A profile needs someone else too. One person praising herself is a press release. Find someone who knows her and, if you can, someone who disagrees.',
        board: {
          title: 'What to collect',
          lines: [
            'Scene notes, with times',
            'A recorded interview, with permission',
            'One object or document',
            'One other voice: a customer, a neighbor, a critic',
            'Spellings and titles, confirmed aloud',
          ],
        },
      },
      {
        check: {
          ask: 'Ines has told you the table helps "everybody around here." What is the best next step?',
          replies: [
            'Print it, because she knows her neighborhood',
            'Talk to one or two regular customers, and ask Ines for her repair log',
            'Ask Ines to say it again, louder',
          ],
          right: 1,
          why: 'A customer is a second voice and the log is a document. Together they turn "everybody" into a few real people and a number.',
        },
      },
      { say: 'Photographs are separate. Ask before you take any, and ask again before you use one. A person at work may accept a notebook and not a lens.' },
      {
        say: 'Close the way you were taught, and then do a few more things before you leave. They cost a minute and save the story.',
        board: {
          title: 'Close well',
          lines: [
            '"Is there anything I should have asked?"',
            '"Who else should I talk to?"',
            'Please spell your name and title',
            'May I call you to check facts?',
          ],
        },
      },
      { say: 'Within an hour, do three things: write down your best three moments, mark each one’s time on the recording, and send her a short thank-you.' },
      {
        solve: {
          title: 'Who did the talking?',
          prompt: 'Your interview with Ines lasted 40 minutes. You listen back and find you spoke for 10 of them. What share of the time did Ines talk?',
          answer: 75,
          unit: 'percent',
          accept: ['75%', '75 percent'],
          hints: [
            'Subtract your minutes from the total to get hers.',
            '30 minutes out of 40.',
          ],
          solution: '40 − 10 = 30 minutes were Ines’s. 30 ÷ 40 = 0.75, which is 75 percent.',
          after: 'Seventy-five percent. A good interview has the source talking most of the time.',
        },
      },
      {
        lab: {
          title: 'Read the scene notes at the copy desk',
          at: 1,
          intro: 'Come over to the copy desk. Rosalind has your Saturday scene notes, and she is going to read them the way an editor reads a first draft.',
          steps: [
            {
              do: 'Read your notes with Rosalind',
              see: 'They say: "Nice atmosphere. Lots of bikes. Ines seemed busy." Rosalind sighs. "Where is the table? What did she do with her hands? What did it sound like?"',
            },
            {
              do: 'Pick the best fix',
              ask: 'Which rewrite of "Nice atmosphere" is most useful?',
              replies: [
                'A pleasant, friendly vibe',
                '9:10: Ines clamps a wheel in the stand. Radio low. Oil smell. A bell dings.',
                'Everyone seemed happy',
              ],
              right: 1,
              why: 'It gives a time, an action, a sound and a smell, all things you saw or heard. The others are impressions you cannot put in a scene.',
            },
            {
              do: 'Watch the recorder light go out',
              see: 'You check the phone. The recording stopped at minute 14 because the storage ran out. You have notes for the rest, and Ines is still there.',
            },
            {
              do: 'Decide what to do',
              ask: 'What is the honest way to recover?',
              replies: [
                'Rebuild the quotes from memory and use them as exact',
                'Say so, ask Ines to repeat the key points, and quote only what you wrote word for word',
                'Skip that part of the story',
              ],
              right: 1,
              why: 'A quote must be what was said. Tell her the recorder failed, ask again, and use only what you wrote down exactly. Never rebuild a quote from memory.',
            },
          ],
          record: 'In your own words: what are the two things you would check about your recorder before every interview?',
          after: 'Notes with times, and a recorder you tested. A failed recording is a nuisance. A rebuilt quote is a mistake.',
        },
      },
      {
        check: {
          ask: 'Ines says something sharp about the parks office. Before the story runs, what do you owe the parks office?',
          replies: [
            'Nothing, because Ines said it',
            'A chance to respond to what she said, and a report of their answer',
            'A copy of your notes',
          ],
          right: 1,
          why: 'Fairness means anyone criticized gets a chance to answer before publication. Contact them now, while you are still reporting, not after the draft is done.',
        },
      },
      {
        note: {
          prompt: 'Describe in four lines what you would put in your scene notes at your subject’s workplace: two things seen, one heard and one smelled.',
          example: 'Seen: a wheel clamped in a stand; a chalkboard price list. Heard: a radio. Smelled: chain oil.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write the thank-you and follow-up',
          kind: 'write',
          prompt: 'You have just interviewed Ines Cho. Write a thank-you note of 40 to 90 words. Thank her, ask her to spell her full name and confirm her title, ask for a copy of the Saturday sign-in sheet, and ask when you may call to check facts. Do not apologize or hedge.',
          starter: 'Sorry to bother you again. Hopefully I got enough, thanks.',
          tests: [
            { name: '40 to 90 words', words: [40, 90] },
            { name: 'Addresses her, Ines', uses: 'Ines' },
            { name: 'Thanks her', uses: 'thank' },
            { name: 'Asks about spelling her name', uses: 'spell' },
            { name: 'Asks for the sign-in sheet', uses: 'sign-in' },
            { name: 'Asks when to call', uses: 'call' },
            { name: 'No apology or hedge (sorry, hopefully, just, I think)', lacks: '\\b(sorry|hopefully|just|I think|I hope)\\b', flags: 'i' },
          ],
          hints: [
            'Open with thanks for her time at the table on Saturday, then ask her to spell her name and title.',
            'Ask for the sign-in sheet and for a time when you may call to check facts.',
          ],
          solution: 'Dear Ines, thank you for your time at the table on Saturday. It helped me understand what the table means to the people who use it. Would you spell your full name and confirm your title for me? Could you send me a copy of the sign-in sheet? And when would be a good time for me to call you to check a few facts? I will keep it to ten minutes.',
          review: 'The note should thank her, ask her to spell her name and confirm her title, ask for the sign-in sheet and ask when to call. It should be brief and free of apology or hedging.',
          after: 'Thanks, spelling, a document and a time to call. That is a professional follow-up.',
        },
      },
    ],
    recap: [
      'Watch first, and write scene notes with all five senses and times in the margin.',
      'Use the prep sheet as a map, follow the doors, keep to the time you promised and close with the two questions.',
      'Collect an object or document and a second voice, and give anyone criticized a chance to respond while you report.',
      'Log your best moments and thank the subject within an hour. If the recorder fails, say so and never rebuild a quote.',
    ],
    words: [
      { term: 'scene notes', means: 'what you saw, heard and smelled, written with times, before the interview starts' },
      { term: 'second voice', means: 'a person other than the subject who can confirm or challenge what they say' },
      { term: 'follow-up', means: 'a short message after an interview, to thank the source and check facts' },
      { term: 'source', means: 'a person or document that gives you information for a story' },
    ],
    homework: {
      deed: 'Project step 2: watch, interview, collect and log',
      how: '1. Visit your subject where they work and take scene notes for 10 minutes before you speak: five things seen, heard, smelled, with times. 2. Interview for 20 to 30 minutes with permission to record, using your prep sheet, and end with the two closing questions. 3. Ask for one object or document, and get one second voice if you can. 4. Within an hour, log six quotes (time, who, exact words) and send a thank-you. Save notes, recording and log. About 90 minutes in all, 30 of them the interview.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'jour201-15',
    title: 'Project: Draft it, check it, improve it',
    minutes: 14,
    goals: [
      'Write a first draft quickly from your outline and quote log',
      'Check the draft in four passes, with every fact marked and sourced',
      'Give anyone criticized a chance to respond before you finish',
    ],
    steps: [
      {
        say: 'You have the material. Now write, and keep two jobs apart: drafting, which is fast and messy, and checking, which is slow and careful.',
        board: {
          title: 'JOUR 201 · Lesson 15: Draft, check, improve',
          lines: [
            'Draft fast from the outline and the quote log',
            'Rest it, then read it fresh',
            'Check in four passes',
            'Mark and source every fact',
          ],
        },
      },
      { say: 'Open your outline and quote log, and write the whole draft in one sitting. Do not polish. Put XXX where a fact is missing, and keep going.' },
      {
        say: 'Build it in the order your outline gave. Each section has a job, so write to the job, and let the details from your notes do the work.',
        board: {
          title: 'From log to draft',
          lines: [
            'Scene first, from your notes, with no labels',
            'Nut paragraph by the third or fourth paragraph',
            'Quotes copied from the log, exactly',
            'Backstory in pieces, between scenes',
            'End on an image, not a summary',
          ],
        },
      },
      { say: 'Then step away. An hour is enough and a night is better. Your eyes will catch what your hands wrote, and you will see what was never on the page.' },
      { say: 'Keep a copy of every version, named by date. If a cut turns out to be a mistake, you can go back and take the paragraph with you.' },
      { say: 'Read your draft against your brief once more. A paragraph that does not serve the brief is padding, however good its sentences are.' },
      {
        say: 'Now check, and in passes, one job at a time. Reading for everything at once misses most of it, as you learned in lesson eight.',
        board: {
          title: 'Four passes',
          lines: [
            'Pass 1: does it do what the brief says?',
            'Pass 2: labels, repeats, padding',
            'Pass 3: every name, number, date and quote',
            'Pass 4: read it aloud, and cut about 10%',
          ],
        },
      },
      { say: 'Pass three is the one that protects you. Put a mark beside each fact and write where it came from: the audio, a document, or a second person.' },
      {
        check: {
          ask: 'The draft says "Cho has run the table for six years." Her word is your only evidence. What do you do?',
          replies: [
            'Leave it, because she knows',
            'Find a record or witness, or write "Cho says she has run the table six years"',
            'Change it to "several years"',
          ],
          right: 1,
          why: 'A claim from the subject alone is still a claim. Back it with a record or a witness, or attribute it so the reader knows whose it is.',
        },
      },
      { say: 'Quotes get their own check. Play the audio at the logged time and compare each word in quotation marks. Fix the draft to match the audio.' },
      {
        solve: {
          title: 'The cut',
          prompt: 'Your draft is 780 words, and your target is 700. How many words must you cut?',
          answer: 80,
          unit: 'words',
          accept: ['80 words'],
          hints: [
            'Subtract the target from the draft.',
            '780 minus 700.',
          ],
          solution: '780 − 700 = 80 words. That is about a tenth of the draft, most of it repeats and padding.',
          after: 'Eighty words. Look for repeats first, and spare your best detail.',
        },
      },
      {
        say: 'Before you finish, one more duty. If the piece says anything critical of a person or an office, they get a chance to answer, and their answer goes in.',
        board: {
          title: 'Before you finish',
          lines: [
            'Anyone criticized gets to respond first',
            'The subject checks facts, not opinions',
            'Never promise she will approve the story',
            'Write down whom you asked, and when',
          ],
        },
      },
      {
        lab: {
          title: 'Run the checklist on Ines’s draft',
          at: 1,
          intro: 'Come over to the copy desk. Rosalind has a draft of the Ines Cho profile and a checklist. Let’s go through it pass by pass.',
          steps: [
            {
              do: 'Pass 2: read for labels',
              see: 'Rosalind’s red pencil circles "amazing," "dedicated" and "everyone loves her." Three labels in the first two paragraphs, and one claim with no name.',
            },
            {
              do: 'Fix "Everyone loves her"',
              ask: 'What is the best repair?',
              replies: [
                'Delete it, because it is a compliment',
                'Replace it with a named customer’s quote about something Ines did',
                'Write "Almost everyone loves her"',
              ],
              right: 1,
              why: 'A named person saying something specific proves the claim. Softening a label makes it wordier, not truer, and deleting it loses a chance for a voice.',
            },
            {
              do: 'Pass 3: check the quote against the audio',
              see: 'The draft says Ines fixed "over a hundred bikes." The audio, at 22:15, says "maybe a hundred, I lose count." Rosalind taps the line. The sign-in sheet says 112.',
            },
            {
              do: 'Decide how to fix the line',
              ask: 'What should the draft say?',
              replies: [
                'Keep "over a hundred," because the sheet says 112',
                'Quote her exactly; give the sheet’s 112 in your words, attributed to it',
                'Round it to "about 110"',
              ],
              right: 1,
              why: 'A quote must match the audio. The sheet is a document, so the figure from it is a fact you can state and attribute. Each is true on its own terms.',
            },
          ],
          record: 'In your own words: why did Rosalind fix the quote to match the audio rather than the other way round?',
          after: 'The audio is the record of what she said. The sheet is the record of what happened. Keep each in its place.',
        },
      },
      {
        check: {
          ask: 'The audio says Ines said "we fixed maybe a hundred bikes." Your draft says "we fixed over a hundred bikes." What do you do?',
          replies: [
            'Leave it; the meaning is close',
            'Change the draft to what she said, or paraphrase it and cite the sheet',
            'Change the audio file',
          ],
          right: 1,
          why: 'A word in quotation marks must be a word she said. "Over" and "maybe" mean different things. Fix the quote or move the fact into your own words.',
        },
      },
      { say: 'Ask one other person to read it, ideally someone new to the subject. Watch where they get lost. Do not argue; just listen and mark it.' },
      { say: 'Give yourself a stopping point. When the four passes come out clear, you are done. A piece is never perfect, but it can be true, clear and finished.' },
      {
        note: {
          prompt: 'List the facts in your own draft that need checking, and beside each, where you will check it: the audio, a document or a second person.',
          example: '"112 repairs": the sign-in sheet. "Six years": ask the parks office. "Opened in April": a flyer from her table.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Fix a loose claim and a loose quote',
          kind: 'write',
          prompt: 'Revise the paragraph below. Notes: the sign-in sheet shows 112 repairs since April. Ines said on tape, "We fixed maybe a hundred bikes, I lose count." Customer Dev Patel said, "I would have walked two miles to the shop." Remove the labels and the loose claim. Use the sheet’s figure in your own words and one quote with said. One paragraph, 40 to 90 words.',
          starter: 'Everyone loves Ines, who is amazing and dedicated. Almost everybody says the table is the best thing in the park, and she fixed over a hundred bikes.',
          tests: [
            { name: 'One paragraph', paragraphs: [1, 1] },
            { name: '40 to 90 words', words: [40, 90] },
            { name: 'Gives the sheet’s figure, 112', uses: '112' },
            { name: 'Names the sign-in sheet as the source', uses: 'sign-in' },
            { name: 'Quotes someone in quotation marks', uses: '["“][^"”]{10,}["”]' },
            { name: 'Attributes with said', uses: '\\bsaid\\b' },
            { name: 'Names Patel or Ines as the speaker', uses: 'Patel|Ines' },
            { name: 'No labels or loose claims (everyone, everybody, amazing, dedicated, best)', lacks: '\\b(everyone|everybody|amazing|dedicated|best)\\b', flags: 'i' },
          ],
          hints: [
            'Put the number first, in your own words: the sign-in sheet shows 112 repairs since April.',
            'Then give one voice: Dev Patel said, "I would have walked two miles to the shop." Cut every label.',
          ],
          solution: 'Ines Cho has repaired 112 bikes at her Saturday table since April, according to the sign-in sheet. Cho herself says she loses count. Customer Dev Patel was blunt about the alternative. "I would have walked two miles to the shop," he said.',
          review: 'The revision should state the sheet’s 112 as a document-backed fact in the writer’s words, use one named person’s quote with said, and remove every label and loose claim.',
          after: 'A figure from a document, a quote you can play back, and no labels. That is what a checked paragraph looks like.',
        },
      },
    ],
    recap: [
      'Draft fast and fully from the outline and the quote log, and leave XXX where a fact is missing.',
      'Rest the draft, keep every version, then check in four passes: the brief, labels and repeats, facts and quotes, and a read aloud with a 10% cut.',
      'Source every fact, match every quote to the audio, and attribute what only the subject can vouch for.',
      'Anyone criticized responds before you finish, and the subject checks facts but does not approve the story.',
    ],
    words: [
      { term: 'draft', means: 'a first version of a piece, written quickly to find out what it says' },
      { term: 'check pass', means: 'a read through the draft for one kind of problem, such as labels or facts' },
      { term: 'verify', means: 'to confirm a fact against a record or a second source' },
      { term: 'attribute', means: 'to say whose claim something is, instead of stating it as fact' },
    ],
    homework: {
      deed: 'Project step 3: write the draft and check it in four passes',
      how: '1. Write a 700-word draft of your profile in one sitting from your outline and quote log, with XXX where a fact is missing. 2. After a break, do the four passes: the brief, labels and repeats, every name, number and quote against your audio and documents, and a read aloud with a 10% cut. 3. List each fact and its source. 4. Contact anyone your draft criticizes, and write down what you asked and when. Save every version. About two hours, in two sittings.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'jour201-16',
    title: 'Project: Finish it and show it',
    minutes: 14,
    goals: [
      'Do the final fact check with your subject and handle a dispute fairly',
      'Package the piece with a headline, a byline and a plain account of how it was reported',
      'Put the project on a résumé, in a portfolio and into an interview answer',
    ],
    steps: [
      {
        say: 'You have a checked draft. The last sitting turns it into something you can hand to a stranger, and into something you can say about yourself.',
        board: {
          title: 'JOUR 201 · Lesson 16: Finish and show',
          lines: [
            'Final fact check with your subject',
            'Headline, byline, and how it was reported',
            'A portfolio page, and a résumé line',
            'An interview answer, and what to learn next',
          ],
        },
      },
      { say: 'First the final fact check. Offer to read back her quotes and the facts about her. She can correct a mistake. She does not approve the story.' },
      {
        say: 'Keep the check narrow and polite. You are checking accuracy, not asking permission for your angle or your opinion.',
        board: {
          title: 'The final fact check',
          lines: [
            'Read back her quotes and the facts about her',
            'Confirm spellings, titles, dates and numbers',
            'If a quote is disputed, play the audio',
            'If an opinion is disputed, you decide',
            'If she is right about a fact, fix it at once',
          ],
        },
      },
      { say: 'Sometimes a subject regrets a quote. If it is accurate and in context, keep it. If she says it was wrong or out of context, listen; that is real.' },
      {
        check: {
          ask: 'Ines asks you to cut an accurate quote because it makes her sound tired. The audio matches. What do you do?',
          replies: [
            'Cut it, because she is the subject',
            'Keep it, and offer to talk about the context if she feels it is unfair',
            'Change the words so she sounds fine',
          ],
          right: 1,
          why: 'An accurate quote in context stays. Listening to her reason is fair, and sometimes the context she gives improves the piece, but never change her words.',
        },
      },
      { say: 'Next, the package: a plain headline, a one-line subhead that gives the stakes, your byline and the date. Do not turn her into a pun.' },
      {
        say: 'Add a short line at the end on how it was reported. It makes the piece trustworthy, and it is easy: say who you spoke to and what you read.',
        board: {
          title: 'The finished page',
          lines: [
            'Headline: plain, with a verb',
            'Subhead: one line, the stakes',
            'Byline: your name and the date',
            'A photo only with her written yes',
            'A last line: how it was reported',
          ],
        },
      },
      { say: 'Where to put it? A one-page PDF from any word processor works, and so does a free blog page. Ask her before you post it.' },
      { say: 'A portfolio is three to five of your best pieces, each with a line saying what it is. This is your first. Add to it each time you finish one.' },
      {
        say: 'Now the résumé. One line a project: a past-tense verb, what you did and how big it was, and the checking. Employers read checking as care.',
        board: {
          title: 'The résumé line',
          lines: [
            'Start with a verb: Reported, Interviewed, Verified',
            'Size: 700 words, a 30-minute interview',
            'Checking: figures against a sign-in sheet',
            'One line; no "responsible for"',
          ],
        },
      },
      { say: 'In an interview you may hear "tell me about a story you reported." Answer in four beats: the situation, your job, what you did, and what happened.' },
      {
        lab: {
          title: 'Set the final page at the hand press',
          at: 2,
          intro: 'Come to the hand press. The page of your profile is going into the tray, and each choice we make now is one a reader will see.',
          steps: [
            {
              do: 'Read the three headline proofs',
              see: 'A: "Wheel of Fortune." B: "Ines Cho keeps a free bike table going, with June looming." C: "A woman who cares about her community." Jun reads each aloud.',
            },
            {
              do: 'Pick the headline',
              ask: 'Which headline would you set?',
              replies: [
                'A, because it is clever',
                'B, because it says who, what and the stakes plainly',
                'C, because it is warm',
              ],
              right: 1,
              why: 'B tells a stranger who, what and why it matters. A is a pun that says nothing. C is a label with no facts.',
            },
            {
              do: 'Read the three résumé bullets',
              see: 'A: "Responsible for a profile." B: "Reported and wrote a 700-word profile; interviewed the subject for 30 minutes and verified figures against a record." C: "Wrote about a woman."',
            },
            {
              do: 'Pick the résumé bullet',
              ask: 'Which one would an employer prefer?',
              replies: [
                'A, because it says responsible',
                'B, because it has a verb, a size and the checking',
                'C, because it is short',
              ],
              right: 1,
              why: 'B shows what you did, how big it was and how you made sure it was right. A says nothing about the work, and C is too vague to mean anything.',
            },
          ],
          record: 'In your own words: what makes a résumé line about this project believable?',
          after: 'Plain headline, specific bullet. Proof beats praise on the page and on the résumé.',
        },
      },
      { say: 'Be proud and accurate. Describe only what you did, and say so if a friend helped. Claiming more than you did quickly loses an employer’s trust.' },
      { say: 'Where next? Media law and ethics are in JOUR 202, editing in JOUR 203, audio and the web in JOUR 301. Keep writing; each profile is faster.' },
      {
        check: {
          ask: 'Asked "tell me about a story you reported," which answer is best?',
          replies: [
            'I wrote a really good story about a woman.',
            'I profiled a bike volunteer: 30-minute interview, figures checked, 700 words.',
            'I am a hard worker and a good writer.',
          ],
          right: 1,
          why: 'It gives the situation, the job, what you did and what happened, with specifics. The other two are labels with nothing behind them.',
        },
      },
      {
        note: {
          prompt: 'Say in three sentences what you learned from doing this whole project, and what you would do differently next time.',
          example: 'I learned that the best detail came in the third visit. I would watch longer before asking. Next time I will log quotes sooner.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write the résumé bullets',
          kind: 'write',
          prompt: 'Notes: you reported and wrote a 700-word profile of a bike-repair volunteer. You interviewed her for 30 minutes and recorded it with permission. You checked 112 repairs against a sign-in sheet. You shared it as a PDF in your portfolio. Write two résumé bullets, each on its own line, starting with "- " and a past-tense verb. Keep it to 30 to 70 words.',
          starter: '- Responsible for writing a story and helped with interviews as a hard-working team member.',
          tests: [
            { name: 'Two bullets, each starting with a hyphen', count: '^- ', min: 2, max: 2, flags: 'm' },
            { name: 'Each begins with a past-tense verb', count: '^- (Reported|Interviewed|Wrote|Verified|Checked|Produced|Researched|Published|Compiled|Recorded)\\b', min: 2, flags: 'm' },
            { name: '30 to 70 words', words: [30, 70] },
            { name: 'States the size, 700 words', uses: '700' },
            { name: 'States the interview length, 30', uses: '30' },
            { name: 'Names the checking, 112 or the sign-in sheet', uses: '112|sign-in' },
            { name: 'No "responsible for", "helped" or "hard-working"', lacks: 'responsible for|helped|hard-?working', flags: 'i' },
          ],
          hints: [
            'Bullet one: Reported and wrote a 700-word profile, and say who it was about.',
            'Bullet two: Interviewed her for 30 minutes and verified 112 repairs against a sign-in sheet.',
          ],
          solution: '- Reported and wrote a 700-word profile of a bike-repair volunteer, and shared it as a PDF in a portfolio.\n- Interviewed the subject for 30 minutes with permission to record, and verified 112 repairs against a sign-in sheet.',
          review: 'Each bullet should begin with a past-tense verb and give a size or a check: 700 words, a 30-minute interview, and 112 repairs checked against the sheet. It should not use vague phrases.',
          after: 'Two lines, each with a verb, a number and a check. An employer can read that in five seconds.',
        },
      },
    ],
    recap: [
      'The final fact check reads back quotes and facts. The subject can correct mistakes but does not approve the story. An accurate quote in context stays.',
      'Package it with a plain headline, a subhead, a byline, a photo only with her written yes, and a line on how it was reported.',
      'Put it in a portfolio, and on a résumé as one line with a verb, a size and the checking.',
      'Answer "tell me about a story" with the situation, your job, what you did and the result. Next: JOUR 202, 203 and 301.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your best work that you can show to an editor or employer' },
      { term: 'byline', means: 'the line that says who wrote a piece' },
      { term: 'subhead', means: 'a one-line summary under a headline' },
      { term: 'résumé bullet', means: 'a one-line statement of something you did, with its size and result' },
    ],
    homework: {
      deed: 'Project step 4: fact check, finish, and show your profile',
      how: '1. Read back to your subject her quotes and the facts about her, and fix any real errors. 2. Add a plain headline, a subhead, your byline and a last line on how it was reported. 3. Save it as a one-page PDF or a free blog page, and ask your subject before you post it or share it. 4. Write two résumé bullets and a 30-second answer to "tell me about a story you reported." Save all of it. 40 minutes.',
    },
  },
];

export const EXAM = [
  {
    ask: 'You are about to interview a city engineer. Which preparation matters most?',
    replies: [
      'Research her work and past stories, set a goal and rank your questions',
      'Learn nothing so your questions seem fresh',
      'Write only yes-or-no questions so answers are easy to quote',
      'Ask her to send you the questions to answer',
    ],
    right: 0,
    why: 'Research shows respect and saves her time, a goal tells you what you need, and ranked questions keep you from running out of time.',
  },
  {
    ask: 'Which question is most likely to get a story from a retired teacher?',
    replies: [
      'Did you like teaching?',
      'Were you a good teacher?',
      'Tell me about a student you still think about.',
      'Did you teach for thirty years?',
    ],
    right: 2,
    why: 'It is open and asks for a specific story. The others invite one-word answers.',
  },
  {
    ask: 'A source says something surprising and your next prepared question is about something else. What do you do?',
    replies: [
      'Move on, since you planned the next question',
      'Cut the interview short',
      'Tell the source the answer was not what you expected',
      'Follow up on the surprise: "What happened next?"',
    ],
    right: 3,
    why: 'Surprises are where stories hide. Your list is a starting point, not a script.',
  },
  {
    ask: 'You want to record a phone interview with someone in another state. What is the safest practice?',
    replies: [
      'Record without telling them',
      'Tell them you are recording and get their agreement, because states differ on consent',
      'Skip notes since you are recording',
      'Record only if your own state allows it',
    ],
    right: 1,
    why: 'Some states require every party to agree, so the safe course is to say you are recording and get a yes. Take notes in case the recording fails.',
  },
  {
    ask: 'Which of these is a story idea rather than a topic?',
    replies: [
      'Homelessness',
      'Student loans',
      'Why the night janitor who has cleaned this hall for 19 years is retiring when the building closes',
      'Winter weather',
    ],
    right: 2,
    why: 'It has a person, something at stake and a reason to tell it now. The others are broad subjects.',
  },
  {
    ask: 'A source claims "we serve 1,200 families a month." What is the best way to use that number?',
    replies: [
      'Print it as fact because the source knows',
      'Attribute it, and ask for records or a second source to check it',
      'Round it to 1,500',
      'Leave it out',
    ],
    right: 1,
    why: 'A person’s own count is a claim until a document or another source backs it up. Attribute it, then check.',
  },
  {
    ask: 'Which opening sentence best follows the "show, do not tell" rule?',
    replies: [
      'Maya is a hardworking and passionate nurse.',
      'Maya was tired after a very long day.',
      'Nursing is a demanding profession.',
      'At 3 a.m., Maya wipes the scalpel tray twice, then writes a name on her hand so she won’t forget it.',
    ],
    right: 3,
    why: 'It puts a person in a moment with concrete details. The others are labels or a generalization.',
  },
  {
    ask: 'What does the nut paragraph of a feature do?',
    replies: [
      'It tells the reader what the story is about and why it matters',
      'It lists every source quoted',
      'It ends the story with a summary',
      'It repeats the headline',
    ],
    right: 0,
    why: 'After the scene pulls the reader in, the nut paragraph answers "so what?" and promises what the piece will deliver.',
  },
  {
    ask: 'You did not witness the event, but your source described it. How should the scene appear in your feature?',
    replies: [
      'As if you saw it, with details you imagine',
      'Left out, since only events you saw can appear',
      'Told as the source remembers it, attributed to him, using only the details he gave',
      'As a composite with another source’s memory',
    ],
    right: 2,
    why: 'Features can reconstruct scenes from sources if they attribute them and stick to what was said. Imagined details and composites are fabrication.',
  },
  {
    ask: 'Your 2,000-word draft must be cut by 10%. What is the target length, and where do you start cutting?',
    replies: [
      '1,500 words, cutting the opening scene',
      '1,800 words, starting with repeated facts and slow openings',
      '1,990 words, cutting a single paragraph',
      '1,600 words, cutting every quote',
    ],
    right: 1,
    why: 'Ten percent of 2,000 is 200, leaving 1,800. Repeated facts and slow openings cost the reader the least.',
  },
  {
    ask: 'A source says, "I thought that if I—well, never mind." What is the best response?',
    replies: [
      'Move on to your next question',
      'Ask "Did you finish the thought?"',
      'Say "Go back to that: what were you thinking when you stopped?"',
      'Tell her it is fine not to say',
    ],
    right: 2,
    why: 'A dropped sentence is a door. An open follow-up invites the story she almost told. A yes-or-no question lets her say no.',
  },
  {
    ask: 'You ask a source, "What did you do next, who called you, and how did it feel?" What is the main problem?',
    replies: [
      'It stacks three questions, so she will probably answer only the easiest one',
      'It leads her toward a particular answer',
      'It is too long to be recorded',
      'It should be a yes-or-no question',
    ],
    right: 0,
    why: 'People answer the part that is easiest or safest. Ask one thing at a time, wait, and come back to the others.',
  },
  {
    ask: 'A draft says "a very dedicated nurse." Which edit is best?',
    replies: [
      'Make it stronger: "an incredibly dedicated nurse"',
      'Delete the sentence entirely',
      'Move the phrase to the headline',
      'Replace it with something you saw, such as her staying 40 minutes past her shift to sit with a patient',
    ],
    right: 3,
    why: 'A label becomes proof when you replace it with a detail the reader can picture. Making it louder makes it weaker.',
  },
  {
    ask: 'You want to use a free website to transcribe an interview about a private health matter. What is the right first step?',
    replies: [
      'Upload it right away, because it is faster',
      'Read where the audio goes and who can see it, or type it yourself, or ask your editor',
      'Post the audio to check the result',
      'Ask the source to upload it',
    ],
    right: 1,
    why: 'A sensitive recording may be stored or seen by others. Check the tool’s terms, type it yourself, or ask your editor before it leaves your control.',
  },
  {
    ask: 'A food pantry wants to use a photo of a client’s 12-year-old daughter in its newsletter. What do you need?',
    replies: [
      'Her parent or guardian’s permission, preferably in writing, before using it',
      'Only the girl’s agreement',
      'The pantry director’s permission',
      'Nothing, because the picture is in a public place',
    ],
    right: 0,
    why: 'A minor cannot give informed consent. Her parent or guardian must agree to the photo and to where it will appear.',
  },
  {
    ask: 'The director of a charity asks you to combine two clients into one character called "Maria" for a donor story. What is the honest approach?',
    replies: [
      'Publish it as one real woman, since both parts are true',
      'Add invented details to make her feel real',
      'Tell one real person’s story, or say plainly that Maria is a composite',
      'Change both clients’ names and say nothing',
    ],
    right: 2,
    why: 'Readers assume the person is real. If the character is made from several people, say so, or better, find one person who agrees to tell their own story.',
  },
  {
    ask: 'An editor turns down your pitch with "Not for us, thanks." What is the best next move?',
    replies: [
      'Argue that she is wrong',
      'Send the same pitch again next week',
      'Stop pitching to anyone',
      'Thank her, ask if a different angle would suit, and try another outlet',
    ],
    right: 3,
    why: 'A polite reply keeps the door open. Most no answers are about timing or fit, and the same pitch may suit another outlet.',
  },
  {
    ask: 'For your profile project, which person is the best subject?',
    replies: [
      'A famous person who never replies to email',
      'A willing neighbor who runs a free class that may lose its room, and whom you can watch at work',
      'Your closest friend, because he will say yes',
      'Anyone you have not met, chosen at random',
    ],
    right: 1,
    why: 'A good subject is willing and watchable, wants something and faces an obstacle. The friend is too close, and the others cannot be reached or have no story.',
  },
  {
    ask: 'A subject asks you to delete an accurate quote on tape because it makes her sound tired. What do you do?',
    replies: [
      'Delete it at once, because she asked',
      'Change the words so she sounds better',
      'Keep it if it is accurate and in context, and listen to her reason',
      'Show her the whole story and let her decide',
    ],
    right: 2,
    why: 'The subject can correct a fact but does not approve the story. An accurate quote in context stays, but if she says it is out of context, that deserves a hearing.',
  },
  {
    ask: 'Which résumé bullet best describes the project?',
    replies: [
      'Wrote a 700-word profile; interviewed the subject for 30 minutes and verified its figures against a record',
      'Responsible for a story',
      'Hard-working writer with great people skills',
      'Helped with an article about a volunteer',
    ],
    right: 0,
    why: 'It begins with a verb, gives a size and shows the checking. The others are vague, and they say nothing about what you did.',
  },
];
