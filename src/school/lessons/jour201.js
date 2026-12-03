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
];
