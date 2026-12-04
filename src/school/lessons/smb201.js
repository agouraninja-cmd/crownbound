// SMB 201 — Sports Reporting & Storytelling. Professor Gina Mirabelli, the Press Box (the
// Clubhouse, Laurelcrest). The game story (lede, angle, deadline), interviews with athletes
// and coaches, features and profiles, accuracy and ethics when you cover a team you love.
// Its stations: 0 the demonstration table, 1 the broadcast desk, 2 the stats board. The people:
// Leroy, the sound engineer, and Hana, the stats intern. JOUR 101 taught the news story and
// the inverted pyramid; this class applies them to sport. Voice and the microphone are
// SMB 202's; audience data and brand are SMB 301's; the numbers' own analysis is the SA classes'.

const PAUSE = 'Any questions so far? Ask me anything. Hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'smb201-1',
    title: 'The game story: lede, angle, deadline',
    minutes: 13,
    goals: [
      'Write a lede that leads with what mattered most in the game',
      'Arrange a game story: result, key moment, why, what comes next',
      'Work to a deadline without giving up accuracy',
    ],
    steps: [
      {
        say: 'Welcome to the Press Box. Every reporter here started with one job: tell people who did not see the game what happened and why it mattered.',
        board: {
          title: 'SMB 201 · Lesson 1: The game story',
          lines: [
            'The lede: the most important thing, in one sentence',
            'The body: key moments, the why, the numbers',
            'The angle: what this game meant',
            'The deadline: finish, check, file',
          ],
        },
      },
      { say: 'Think of a fan who could not make it. She opens your story and asks one question: who won, and how? Your first sentence has to answer it.' },
      {
        say: 'That first sentence is the lede. In sports it names the winner, the score and the reason the game turned out the way it did.',
        board: {
          title: 'Weak lede and strong lede',
          lines: [
            'Weak: "Riverside played Oakdale on Friday night."',
            'Strong: "Dana Ortiz kicked a 31-yard field goal as time',
            'expired Friday to lift Riverside past Oakdale 24-21."',
            'Winner, score, hero, moment: all in one sentence',
          ],
        },
      },
      { say: 'Keep the lede to one sentence, about 25 to 30 words. If you need a second sentence to say who won, the first one is doing too little.' },
      { say: 'Notice what the weak one does. It tells you a game happened. You knew that. The strong one tells you what only your story can: the ending.' },
      {
        say: 'Choosing what leads is judgment. It is not always the final score. A star may have broken a record. A comeback may matter more than the margin.',
        board: {
          title: 'What leads the story?',
          lines: [
            'The decisive moment (a late field goal, a big save)',
            'The turning point (a 12-0 run)',
            'A record, a milestone or an injury',
            'The stakes (a title, a playoff spot)',
          ],
        },
      },
      { say: 'Ask yourself: if the reader remembers one thing tomorrow, what should it be? Lead with that. Then build the rest of the story behind it.' },
      {
        check: {
          ask: 'A team wins 3-2 on a goal with eight seconds left, after trailing 2-0. Which lede is strongest?',
          replies: [
            'The team won a hockey game on Saturday afternoon.',
            'Lakeview was disappointed after the game.',
            'Jess Park scored with eight seconds left to cap a two-goal rally and beat Lakeview 3-2.',
          ],
          right: 2,
          why: 'It names the player, the moment, the comeback and the score. The others leave out who won, how, or why anyone should care.',
        },
      },
      {
        lab: {
          title: 'Check the numbers before you write',
          at: 2,
          intro: 'Come to the stats board. Hana just posted the final from the Riverside game. Before you write one word, we check the facts you will build on.',
          steps: [
            {
              do: 'Read the board and the scorebook',
              see: 'The board says Riverside 24, Oakdale 21. Hana’s scorebook has the last play: Ortiz, 31-yard field goal, 0:00 left in the fourth quarter, tied 21-21 before it.',
            },
            {
              do: 'Pick the lede’s key fact',
              ask: 'Which fact belongs in the lede?',
              replies: [
                'Riverside’s punter averaged 38 yards',
                'Ortiz’s field goal as time expired won it 24-21',
                'The game began at 7 p.m.',
              ],
              right: 1,
              why: 'The ending decided the game. The punting average and kickoff time are real facts but belong lower, if at all.',
            },
            {
              do: 'Ask Hana to confirm the kicker’s name',
              see: 'Hana checks the roster, not her memory: "Dana Ortiz, senior, number 9. Ortiz with a z." You write it down exactly. A misspelled name is the quickest way to lose a reader’s trust.',
            },
            {
              do: 'Decide what to do about a stat you are unsure of',
              ask: 'You recall that Ortiz is "the school’s all-time leading scorer," but you cannot confirm it. What do you do?',
              replies: [
                'Leave it out until you confirm it with the school',
                'Include it, because it sounds right',
                'Say "believed to be" and publish',
              ],
              right: 0,
              why: 'An unverified claim can be wrong and cannot be taken back. Ask the athletic department or leave it out. Never guess at a record.',
            },
          ],
          record: 'In your own words: why do you check names and numbers before you write the lede?',
          after: 'Facts first, words second. A lovely lede on a wrong score is a wrong story.',
        },
      },
      {
        say: 'After the lede comes the body. Think of the story as answering four questions in order. This works for almost every game you will ever cover.',
        board: {
          title: 'The shape of a game story',
          lines: [
            '1. Lede: who won and the moment that decided it',
            '2. Key moments: how the game was won, in order of weight',
            '3. The why: a quote from a player or coach',
            '4. What next: the record, the standings, the next game',
          ],
        },
      },
      { say: 'Notice it is not chronological. The first quarter is rarely the story. You are an editor of the game, not a stenographer of it.' },
      { say: 'Numbers help, so use them sparingly. Two or three that carry the story beat a paragraph of statistics. Put the rest in the box score.' },
      {
        say: 'Now deadline. Many games end near press time. You may have fifteen minutes. The answer is a routine, not speed alone.',
        board: {
          title: 'On deadline',
          lines: [
            'Write the lede early, in your head, as the game ends',
            'Have the game story half-written in your notes',
            'Check names, score and times against the official stats',
            'File it. A good story on time beats a great one late.',
          ],
        },
      },
      { say: 'Many reporters write a version of the story before the final seconds, then swap in the real ending. Do that, but only ever file what happened.' },
      {
        check: {
          ask: 'You file at 10:40 p.m. and notice the score in your story is reversed. What do you do?',
          replies: [
            'Nothing, because readers can find the score elsewhere',
            'Wait until morning to see if anyone notices',
            'Tell your editor at once so it is fixed right away, even if the story has run',
          ],
          right: 2,
          why: 'A wrong score is the worst possible error in a game story. Tell your editor immediately. Fixing a mistake fast is part of the job.',
        },
      },
      {
        note: {
          prompt: 'Think of a game you watched recently. Write the lede in one sentence: winner, score, and what decided it.',
          example: 'Maria Lopez sank two free throws with four seconds left to give Westfield a 58-57 win over Eastside on Tuesday.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the lede',
          kind: 'write',
          prompt: 'Riverside beat Oakdale 24-21 on Friday night. The game was tied 21-21 when senior Dana Ortiz kicked a 31-yard field goal as time expired. Write the lede: ONE sentence with the winner, score and what decided it.',
          starter: 'Riverside High played Oakdale High on Friday night at Riverside Stadium in a football game.',
          tests: [
            { name: 'One sentence', sentences: [1, 1] },
            { name: 'Between 12 and 35 words', words: [12, 35] },
            { name: 'Names Ortiz', uses: 'Ortiz' },
            { name: 'Gives the score, 24-21', uses: '24[-\u2013\u2014 ]21|24 to 21' },
            { name: 'Says what decided it: the field goal', uses: 'field goal|31-yard' },
            { name: 'No empty praise (thrilling, exciting, amazing)', lacks: '\\b(thrilling|exciting|amazing|incredible)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the person who decided it, or with the team that won.',
            'Try: "Dana Ortiz kicked a ___ as time expired …" and finish with the team and the score.',
          ],
          solution: 'Dana Ortiz kicked a 31-yard field goal as time expired Friday night to lift Riverside past Oakdale 24-21.',
          review: 'One sentence that names the winner, the score and the deciding play and player, in active voice, with no empty adjectives like "thrilling".',
          after: 'Winner, score, moment, in one breath. A reader who stops there still knows the game.',
        },
      },
    ],
    recap: [
      'The lede is one sentence: who won, the score and what decided it. Lead with what mattered most, not the first thing that happened.',
      'A game story runs lede, key moments, the why in a quote, then what comes next. It is edited, not chronological.',
      'Check every name and number against official stats before you write. Never guess at a record.',
      'On deadline, plan the lede early, file on time, and tell your editor at once about any mistake you find.',
    ],
    words: [
      { term: 'lede', means: 'the first sentence of a story, giving its most important fact' },
      { term: 'angle', means: 'the particular point a story makes about what happened' },
      { term: 'deadline', means: 'the time a story must be filed' },
      { term: 'box score', means: 'a table of the game’s official statistics' },
      { term: 'file', means: 'to send a finished story to your editor' },
    ],
    homework: {
      deed: 'Write a 250-word game story about a game you saw',
      how: 'Pick a real game you watched this week, at any level. Look up the final score and two official stats. Write a one-sentence lede, then a story with key moments, one quote or a paraphrase, and what comes next. Give yourself 30 minutes, like a deadline.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'smb201-2',
    title: 'Interviews: athletes, coaches and quotes',
    minutes: 13,
    goals: [
      'Ask open questions that get athletes to say something real',
      'Record a quote accurately and attribute it correctly',
      'Decide when to quote and when to paraphrase',
    ],
    steps: [
      {
        say: 'Players are tired, coaches are guarded, and everyone has been asked the same question forty times. Today: how to get something real out of them.',
        board: {
          title: 'SMB 201 · Lesson 2: Interviews',
          lines: [
            'Before: research, one goal, three real questions',
            'During: open questions, follow-ups, silence',
            'After: check the quote, attribute it, use it right',
            'Quote the voice. Paraphrase the facts.',
          ],
        },
      },
      { say: 'Start with where you meet them. Postgame press conferences are shared, so everyone gets the same answers. Your edge is the one-on-one.' },
      {
        say: 'Cliché questions get cliché answers. "How does it feel?" gets "We just took it one game at a time." Ask about a moment instead.',
        board: {
          title: 'Better questions after a game',
          lines: [
            'Poor: "How do you feel about the win?"',
            'Better: "What were you thinking on that last drive?"',
            'Better: "What did the coach say at halftime?"',
            'Better: "What did you see on that play?"',
          ],
        },
      },
      { say: 'Ask about the specific, the sensory and the surprising. A reader wants to be put on the field. Make the athlete take them there.' },
      { say: 'Be human. A loss is not the time to push. Say "I am sorry about the game" first, then ask, and give the person a moment to answer.' },
      { say: 'Listen more than you talk. Ask, then wait. A player who has been rushed all night often says the best thing in the second answer.' },
      { say: 'Coaches speak carefully. They guard strategy and injuries. A fair question is still fair. You can ask it and report that they declined to answer.' },
      {
        check: {
          ask: 'A pitcher just gave up the winning run. Which question is likely to get the best answer?',
          replies: [
            'Are you embarrassed?',
            'How do you feel?',
            'Walk me through that last pitch. What were you trying to do?',
          ],
          right: 2,
          why: 'It is specific, it respects him by assuming he knows his craft, and it asks for a moment, not a feeling. The others invite a shrug.',
        },
      },
      {
        lab: {
          title: 'Record a postgame interview',
          at: 1,
          intro: 'Come to the broadcast desk. Leroy has a recorder running. We will turn thirty seconds of a postgame interview into a quote you can trust.',
          steps: [
            {
              do: 'Play the recording of Coach Reyes',
              see: 'Reyes: "Um, we, you know, we stopped panicking at halftime and started playing the way we practice. And, uh, that is on the players."',
            },
            {
              do: 'Choose what to quote',
              ask: 'Which version fairly quotes Reyes?',
              replies: [
                '"We stopped panicking at halftime and started playing the way we practice," Reyes said.',
                '"We played great because I am a great coach," Reyes said.',
                'Reyes said the team stopped panicking and was nervous.',
              ],
              right: 0,
              why: 'It keeps his exact words and drops only the filler. The others change his meaning or put words in his mouth.',
            },
            {
              do: 'Ask Leroy to replay the last line',
              see: 'Leroy rewinds to be sure. "That is on the players," he repeats. You note the spoken words, then confirm the spelling of Reyes with the team’s staff list.',
            },
            {
              do: 'Decide how to attribute',
              ask: 'Which attribution is best for a straight news story?',
              replies: [
                'Reyes boasted',
                'Reyes said',
                'Reyes claimed',
              ],
              right: 1,
              why: '"Said" is neutral and invisible. "Boasted" and "claimed" add your opinion, and "claimed" can suggest doubt about whether he is telling the truth.',
            },
          ],
          record: 'In your own words: why do you keep the exact words inside quotation marks?',
          after: 'Quotation marks are a promise to the reader: those are the exact words. Keep it.',
        },
      },
      {
        say: 'Rules for quotes. Put exact words in quotation marks. Do not change a word inside them. If you must cut, cut honestly and never change the meaning.',
        board: {
          title: 'Rules for quotes',
          lines: [
            'Exact words go inside quotation marks',
            'Never change a word, and never invent one',
            'Cut fillers ("um," "uh") only if the meaning stays',
            'Attribute with "said", at the end of the first sentence',
          ],
        },
      },
      { say: 'Fix grammar inside a quote? Newsrooms differ. Many leave it, or paraphrase. Either way, never make a speaker look foolish on purpose.' },
      {
        say: 'When to quote and when to paraphrase: quote what is vivid or revealing, and paraphrase what is just information. Do not quote a score or a time.',
        board: {
          title: 'Quote or paraphrase?',
          lines: [
            'Quote: emotion, opinion, a vivid way of saying it',
            'Paraphrase: facts, a long answer, a clumsy sentence',
            'Wrong: "We won 24-21," said Reyes. (A fact)',
            'Right: "We never quit," said Reyes. (A voice)',
          ],
        },
      },
      { say: 'Always say you are a reporter. If someone seems to be chatting, not giving an interview, check before you quote them. Surprise loses sources.' },
      { say: 'On the record means you may quote and name the person. Off the record must be agreed before they speak, never after. When unsure, ask.' },
      {
        check: {
          ask: 'A player says, "Uh, the, you know, the other team was bigger, but I wanted it more." What is the fairest way to use it?',
          replies: [
            '"The other team was bigger, but I wanted it more," he said.',
            'He said the other team was strong and he was lazy.',
            'He bragged that he was better than the other team.',
          ],
          right: 0,
          why: 'It cuts only the fillers and keeps his meaning and voice. The others invent a meaning he did not state.',
        },
      },
      {
        explain: {
          ask: 'In your own words: when do you quote an athlete, and when do you paraphrase?',
          look: ['vivid', 'emotion', 'fact', 'exact', 'paraphrase', 'meaning'],
          model: 'Quote when the exact words are vivid or revealing, like an opinion or an emotion. Paraphrase facts and clumsy long answers. Never change the meaning of what was said.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Use a quote correctly',
          kind: 'write',
          prompt: 'After Riverside’s 24-21 win over Oakdale, Coach Reyes said: "We stopped panicking at halftime and started playing the way we practice." Write two sentences for your story: one that sets up the context, and one that gives the quote in quotation marks with "said". Use straight quotation marks.',
          starter: 'Coach Reyes was happy after the win.',
          tests: [
            { name: 'Two or three sentences', sentences: [2, 3] },
            { name: 'Contains the exact quote in quotation marks', uses: '["“]We stopped panicking at halftime and started playing the way we practice[.,]?["”]', flags: 'i' },
            { name: 'Attributes it with "said"', uses: '\\bsaid\\b', flags: 'i' },
            { name: 'Names Reyes', uses: 'Reyes' },
            { name: 'No loaded verbs (claimed, boasted, admitted, declared)', lacks: '\\b(claimed|boasted|admitted|declared|insisted)\\b', flags: 'i' },
          ],
          hints: [
            'Write one sentence of context, such as the final score, then the quote.',
            'Pattern: "…," Reyes said. Put the comma inside the closing quotation mark.',
          ],
          solution: 'Riverside beat Oakdale 24-21 on Friday night. "We stopped panicking at halftime and started playing the way we practice," Reyes said.',
          review: 'Two or three sentences: a context sentence, then the exact quote in quotation marks, attributed to Reyes with "said", with no loaded verb.',
          after: 'Exact words, plain attribution. The reader hears Reyes, not you.',
        },
      },
    ],
    recap: [
      'Ask about moments, not feelings. Specific questions get specific answers, and a loss calls for a human beat first.',
      'Quotation marks are a promise of exact words. Never change a word, never invent one, and cut fillers only if the meaning is untouched.',
      'Attribute with "said" in a news story. Verbs like boasted or claimed add opinion.',
      'Quote what is vivid or revealing. Paraphrase facts, scores and clumsy long answers.',
    ],
    words: [
      { term: 'quote', means: 'a person’s exact words, in quotation marks' },
      { term: 'paraphrase', means: 'putting someone’s meaning in your own words, with attribution' },
      { term: 'attribution', means: 'telling the reader who said or knows something' },
      { term: 'on the record', means: 'words you may quote and name the speaker for' },
      { term: 'press conference', means: 'a session where a coach or player answers all reporters' },
    ],
    homework: {
      deed: 'Interview a player or coach for 10 minutes and write a quote',
      how: 'Find an athlete or coach at any level: a teammate, a rec-league player, a high school coach. Ask permission, say you are writing about them, and ask five questions about specific moments. Record or write down their words exactly. Pick two quotes and attribute them with "said". 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'smb201-3',
    title: 'Features and profiles',
    minutes: 13,
    goals: [
      'Tell a feature from a game story and find a story behind a player',
      'Open a profile with a scene and a detail, not a résumé',
      'Collect details that show a person instead of praising them',
    ],
    steps: [
      {
        say: 'A game story answers what happened. A feature answers who and why. It is slower, it has room, and readers remember it for years.',
        board: {
          title: 'SMB 201 · Lesson 3: Features and profiles',
          lines: [
            'Game story: today, fast, the facts',
            'Feature: the person or the story behind the game',
            'Open with a scene. Show, do not praise.',
            'The nut graf says why the story matters now',
          ],
        },
      },
      { say: 'Where do features come from? A walk-on who earned a scholarship. A coach in her last season. A manager who has washed the uniforms for thirty years.' },
      { say: 'The best subjects are often not the stars. Ask: who is here every day that no one writes about? Then ask her to tell you the story.' },
      {
        say: 'A profile is a portrait of a person built from scenes, details and many voices. Your job is to see her clearly and let the reader see her too.',
        board: {
          title: 'What goes into a profile',
          lines: [
            'A scene: you saw her do something, in a place and time',
            'Details: what she wears, says, carries, fears',
            'Many voices: teammates, coach, family, rivals',
            'A tension: what she wants and what stands in the way',
          ],
        },
      },
      { say: 'Reporting for a profile is mostly watching. Go to a practice, a bus ride, a 6 a.m. workout. You cannot describe what you did not see.' },
      {
        say: 'Show, don’t tell. "She is dedicated" is a claim. "She arrives at 5:45 with frost on the field and tapes her gloves" is a picture.',
        board: {
          title: 'Show, do not tell',
          lines: [
            'Tell: "Maya is a tireless worker."',
            'Show: "At 5:45 a.m., Maya tapes her gloves and dives',
            'into frozen grass while her brother throws shots."',
            'The reader draws the conclusion. That is stronger.',
          ],
        },
      },
      { say: 'Adjectives like amazing and incredible are the writer’s opinion. Details are the evidence. Collect more details than you think you need.' },
      {
        check: {
          ask: 'Which sentence shows a coach’s character rather than just claiming it?',
          replies: [
            'Coach Dean keeps a spare pair of cleats in his trunk for any kid who forgot theirs.',
            'Coach Dean is a kind and caring man.',
            'Everyone loves Coach Dean.',
          ],
          right: 0,
          why: 'A specific action lets the reader conclude he is kind. The other two are labels with no evidence.',
        },
      },
      {
        check: {
          ask: 'Your profile of a swimmer has a great scene. Where do you put the sentence saying why her story matters now?',
          replies: [
            'In the last line, as a summary',
            'Nowhere, since the scene says it all',
            'Right after the scene, as the nut graf',
          ],
          right: 2,
          why: 'The nut graf follows the scene so the reader knows why to keep reading. At the end, it is too late to matter.',
        },
      },
      {
        say: 'Structure: open with a scene, then the nut graf. That is a short paragraph that says what the story is about and why it matters now.',
        board: {
          title: 'The shape of a feature',
          lines: [
            'Scene: a moment that pulls the reader in',
            'Nut graf: what this is about and why it matters now',
            'Background and turning points, with quotes',
            'End with a callback or an image, not a summary',
          ],
        },
      },
      { say: 'The ending matters too. Do not summarize. Go back to the opening scene, or end on a detail or a line that lingers, and stop.' },
      {
        lab: {
          title: 'Build a profile from notes',
          at: 0,
          intro: 'Come to the demonstration table. Here are the notes from one reporter’s afternoon with a goalkeeper. Let us sort the good from the filler.',
          steps: [
            {
              do: 'Read the reporter’s notes',
              see: 'Maya Chen, senior goalkeeper. 5:45 a.m., frost on the field. Tapes her gloves. Her brother throws shots. She was cut as a freshman. Eleven shutouts this season. Teammates call her "the Wall."',
            },
            {
              do: 'Choose the scene to open with',
              ask: 'Which opening is strongest?',
              replies: [
                'Maya Chen is a senior goalkeeper with eleven shutouts.',
                'At 5:45 a.m., with frost on the field, Maya Chen tapes her gloves and waits for a shot.',
                'Maya Chen is an inspiration to her team.',
              ],
              right: 1,
              why: 'It puts the reader in a place and time, with an action. The first is a résumé and the third is an opinion.',
            },
            {
              do: 'Find the through-line',
              see: 'You notice the pattern: she was cut as a freshman, and now she practices before anyone else. The story is a comeback. The shutouts are the evidence, not the point.',
            },
            {
              do: 'Decide where the "cut as a freshman" fact goes',
              ask: 'Where does it belong?',
              replies: [
                'Right after the scene, in the nut graf, because it explains why she is there',
                'Nowhere, since it is embarrassing',
                'In the last line only, after the quotes',
              ],
              right: 0,
              why: 'It is the tension that makes the scene mean something. Right after the scene, it tells the reader why this story matters.',
            },
          ],
          record: 'In your own words: what makes a scene better than a summary at the start of a profile?',
          after: 'A scene earns the reader’s attention. A nut graf tells him why to keep it.',
        },
      },
      { say: 'One more source is worth a paragraph of adjectives. Ask a teammate, a rival, a parent. When three tell you the same small thing, trust it more.' },
      { say: 'Fairness is part of craft. Quote people who disagree. If a teammate says something hard, report it plainly and check it with a second source.' },
      { say: 'And never make a detail up to improve the scene. If you did not see it or hear it, it does not go in. Feature writing is still reporting.' },
      {
        note: {
          prompt: 'Pick someone in sports you could profile. Write three details you would look for that would show their character, not just say it.',
          example: 'A coach: the worn clipboard she has used for twenty years, how she greets the custodian by name, the note she leaves each player.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Open a profile with a scene',
          kind: 'write',
          prompt: 'Use these notes: Maya Chen, senior goalkeeper, 5:45 a.m., frost on the field, tapes her gloves, brother throws shots, cut as a freshman, eleven shutouts. Write the opening of a profile in three to five sentences: begin with a scene, then say why her story matters.',
          starter: 'Maya Chen is an amazing goalkeeper who inspires everyone.',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Names Maya', uses: 'Maya' },
            { name: 'Uses a concrete detail (5:45, frost, gloves, brother)', uses: '5:45|frost|gloves|brother', flags: 'i' },
            { name: 'Mentions that she was cut or her shutouts', uses: 'cut|shutouts?', flags: 'i' },
            { name: 'No empty praise (amazing, incredible, inspiring, hero)', lacks: '\\b(amazing|incredible|inspiring|inspires|inspiration|hero)\\b', flags: 'i' },
          ],
          hints: [
            'Open with the time and place: "At 5:45 a.m., …". What does she do with her hands?',
            'Then a nut graf sentence: she was cut as a freshman, and now she has eleven shutouts.',
          ],
          solution: 'At 5:45 a.m., with frost still on the field, Maya Chen tapes her gloves while her brother lines up the first shot. As a freshman she was cut from this team. Now a senior goalkeeper, she has eleven shutouts, and her story is a comeback.',
          review: 'A scene with concrete details first, then a short nut graf. It should not rely on adjectives of praise, and it should invent nothing beyond the notes.',
          after: 'Detail first, meaning second. That is how a feature earns its reader.',
        },
      },
    ],
    recap: [
      'A feature answers who and why. The best subjects are often the people no one writes about.',
      'Show, do not tell. Specific actions and details are evidence; adjectives like amazing are opinion.',
      'Open with a scene, follow it with a nut graf that says why the story matters now, and end with an image, not a summary.',
      'Report it all: watch, ask many people, be fair, and never invent a detail to improve the scene.',
    ],
    words: [
      { term: 'feature', means: 'a story about a person, a team or a trend, written to be read for more than the news' },
      { term: 'profile', means: 'a feature that paints a portrait of one person' },
      { term: 'scene', means: 'a moment in a particular place and time, used to pull a reader in' },
      { term: 'nut graf', means: 'the paragraph that says what a feature is about and why it matters now' },
      { term: 'through-line', means: 'the thread that ties a story together, often what the subject wants and what stands in the way' },
    ],
    homework: {
      deed: 'Write the first 150 words of a profile of someone in sports',
      how: 'Choose a real player, coach, referee or manager you can watch or talk to. Spend 20 minutes noticing: what they wear, say and do. Write a scene of 2 or 3 sentences, then a nut graf. Use no praise words. 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'smb201-4',
    title: 'Accuracy, ethics and covering a team you love',
    minutes: 13,
    goals: [
      'Verify names, numbers and claims before they run',
      'Spot conflicts of interest and decide how to handle them',
      'Write a correction that is clear, quick and honest',
    ],
    steps: [
      {
        say: 'Here is the hard one. You love a team. You are paid to report on it. Today is about how to be fair to the thing you love.',
        board: {
          title: 'SMB 201 · Lesson 4: Accuracy and ethics',
          lines: [
            'Accuracy: verify, then publish',
            'Fairness: report the bad news the way you report the good',
            'Conflicts: disclose them or step aside',
            'Corrections: fast, clear, no excuses',
          ],
        },
      },
      { say: 'Accuracy comes first. It is the only thing a reporter has to sell. One wrong score, one misspelled name, and readers wonder what else is wrong.' },
      {
        say: 'A simple verification habit. For every fact, ask: how do I know this? A fact you saw, an official record or a named source beats "I heard."',
        board: {
          title: 'Verify before you run it',
          lines: [
            'Names: spell them from a roster, not memory',
            'Numbers: use the official stats and the scorer',
            'Claims: who said it, and can you check?',
            'One source for a rumor is not enough',
          ],
        },
      },
      { say: 'Social media makes this harder. A rumor travels in seconds. Your job is not to be first. It is to be right, and then to be fast about it.' },
      { say: 'Rumors are the sports reporter’s temptation: a trade, an injury, a firing. If you cannot confirm it with a source who knows, you do not publish it.' },
      {
        check: {
          ask: 'A fan on social media says the star quarterback is injured. What do you do?',
          replies: [
            'Report it, citing "social media"',
            'Wait to see if more fans say it, then report it',
            'Ask the team, check with someone who would know, and publish only once confirmed',
          ],
          right: 2,
          why: 'Many fans repeating a rumor is not confirmation. Ask someone who knows, and publish only what you can stand behind.',
        },
      },
      {
        say: 'Now the team you love. Being a fan is not a sin, but cheering in print is. Fair coverage means the loss gets the same effort as the win.',
        board: {
          title: 'Covering a team you love',
          lines: [
            'Use "the team," not "we" or "us"',
            'Report the mistakes and the losses plainly',
            'Do not cheer in the press box (it is usually a rule)',
            'Ask: would I write this the same about a rival?',
          ],
        },
      },
      { say: 'A good test: swap the teams in your head. If the other side had made that call, would you have written it the same way? If not, rewrite.' },
      {
        say: 'Conflicts of interest are anything that could make a reader doubt your fairness. The rule is simple: avoid it, or tell your editor and the reader.',
        board: {
          title: 'Common conflicts',
          lines: [
            'Gifts, free tickets or paid trips from the team',
            'A friend, relative or business tie to a player',
            'Betting on the games you cover',
            'Writing PR for the team and reporting on it too',
          ],
        },
      },
      { say: 'Disclosure helps the reader decide. "The writer attended the school" is a sentence that costs nothing and keeps trust. Hiding a tie can cost a career.' },
      { say: 'Most outlets have a policy. Many forbid gifts beyond a small value, some forbid betting on your sport, and many ask you to disclose ties.' },
      {
        lab: {
          title: 'Verify a stat before it runs',
          at: 2,
          intro: 'Back at the stats board. A number in your draft looks big. Hana and you are going to check it before it reaches a reader.',
          steps: [
            {
              do: 'Read your draft’s claim',
              see: 'Your draft says: "Ortiz has made 14 of 16 field goals this season." It sounds great. Hana frowns. "Where did you get that?" You got it from a fan site.',
            },
            {
              do: 'Choose the best source',
              ask: 'Where do you check it?',
              replies: [
                'The team’s official stats or the league’s record, or the sports information office',
                'Another fan site, to see if it agrees',
                'Your memory of the last game',
              ],
              right: 0,
              why: 'Official stats come from the scorer and the league. Fan sites copy each other, so two of them agreeing proves little.',
            },
            {
              do: 'Check the official record',
              see: 'Hana pulls the official sheet. Ortiz is 13 of 16 this season. The fan site counted a kick the official scorer ruled no good. The number in your draft was one too high.',
            },
            {
              do: 'Decide how to fix it',
              ask: 'What do you write?',
              replies: [
                'Keep 14 of 16 since it is close',
                'Write 13 of 16, from the official sheet',
                'Cut the stat and never check again',
              ],
              right: 1,
              why: 'Close is not right. Use the official number and say where it came from if a reader might ask.',
            },
          ],
          record: 'In your own words: why do you trust the official record more than a fan site?',
          after: 'Hana was right to ask where it came from. Ask that of every number you use.',
        },
      },
      { say: 'Sometimes you will still get something wrong. When you do, fix it in the same place and the same size the error ran, and say plainly what was wrong.' },
      {
        say: 'A good correction states the error, states the fact, and stops. It does not blame anyone, make an excuse or say "sorry for any confusion."',
        board: {
          title: 'A good correction',
          lines: [
            'What was wrong: the story said X',
            'What is right: it was Y',
            'No excuses, no blame, no drama',
            'Fix it online right away and note the change',
          ],
        },
      },
      {
        check: {
          ask: 'You wrote 31-yard field goal, but it was 38 yards. What is the best correction?',
          replies: [
            'A story Friday incorrectly said Ortiz kicked a 31-yard field goal. It was a 38-yarder.',
            'We apologize if anyone was confused by an earlier unclear report.',
            'The kick was long. Details have been updated.',
          ],
          right: 0,
          why: 'It says what was wrong and what is right. The others are vague or do not tell the reader what changed.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you stay fair when you cover a team you love?',
          look: ['fair', 'conflict', 'disclose', 'loss', 'verify', 'rival'],
          model: 'I report losses and mistakes as plainly as wins, swap the teams in my head, avoid gifts and ties that could bias me, disclose any I cannot avoid, and verify every fact.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the correction',
          kind: 'write',
          prompt: 'Suppose Friday’s story said Dana Ortiz kicked a 31-yard field goal, and the kick was really 38 yards. Write the correction in one to three sentences: say what was wrong and what is right. No apology speech and no blame.',
          starter: 'Oops, we messed up the story a bit.',
          tests: [
            { name: 'One to three sentences', sentences: [1, 3] },
            { name: 'Says the wrong figure, 31', uses: '31' },
            { name: 'Says the right figure, 38', uses: '38' },
            { name: 'Names Ortiz', uses: 'Ortiz' },
            { name: 'Says what was wrong (incorrectly, wrong, error, mistake, “said 31”)', uses: 'incorrect|wrong|error|mistake|misstat|should have said|not 31|story said|said (it was |that )?(a )?31', flags: 'i' },
            { name: 'No excuses or blame', lacks: '\\b(blame|excuse|because of|due to|intern)\\b', flags: 'i' },
          ],
          hints: [
            'Pattern: "A story Friday incorrectly said … It was …."',
            'Name the player and both numbers. Stop after that.',
          ],
          solution: 'A story Friday incorrectly said Dana Ortiz kicked a 31-yard field goal. It was a 38-yard kick.',
          review: 'The correction states what was wrong (31 yards) and what is right (38), names the player, and offers no excuse, blame or drama.',
          after: 'Short, plain, specific. That is what readers remember about a newsroom that fixes mistakes.',
        },
      },
    ],
    recap: [
      'Accuracy is a reporter’s only product. Verify names, numbers and claims against rosters and official stats, and never publish a rumor with one source.',
      'Covering a team you love means treating the loss like the win, using no "we," and asking whether you would write it the same about a rival.',
      'A conflict of interest is anything that could make readers doubt you: gifts, close ties, betting, working for the team. Avoid or disclose it.',
      'A correction states what was wrong and what is right, with no excuse, and runs as fast and as visibly as the error.',
    ],
    words: [
      { term: 'verify', means: 'to check a fact against a reliable source before publishing it' },
      { term: 'conflict of interest', means: 'a tie or benefit that could make readers doubt your fairness' },
      { term: 'disclose', means: 'to tell your editor and readers about a tie that could affect you' },
      { term: 'correction', means: 'a published note that says what was wrong and what is right' },
      { term: 'rumor', means: 'a claim you have not confirmed with someone who knows' },
    ],
    homework: {
      deed: 'Fact-check a sports story and write what you find',
      how: 'Pick a real sports story from a local paper or team site. Choose five facts in it (names, scores, dates, a stat). Check each against an official source such as the league or team stats page. Write one line per fact: confirmed, wrong or could not confirm. 20 minutes.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A team wins 78-74 on a three-pointer at the buzzer after trailing by 11 with four minutes left. What should lead the story?',
    replies: [
      'The time the game started and the arena’s capacity',
      'The buzzer-beater and the comeback, with the score and the winner',
      'The team’s record since last season',
      'The coach’s comment about the referees',
    ],
    right: 1,
    why: 'The lede leads with what mattered most: who won, the score and the moment that decided it.',
  },
  {
    ask: 'Which sentence is the best lede for a game story?',
    replies: [
      'The Wildcats and the Bears met on Saturday for a basketball game.',
      'Fans packed the gym on Saturday for an important night.',
      'Tia Moore scored 19 points to lift the Wildcats past the Bears 61-55 on Saturday.',
      'It was a game that many people will remember for a long time.',
    ],
    right: 2,
    why: 'It names the player, the score and the winner. The others are vague or only say a game happened.',
  },
  {
    ask: 'You have fifteen minutes before deadline and you are not sure of the final score. What do you do?',
    replies: [
      'Guess from the last score you saw',
      'Check the official stats and the scorer, then file',
      'File without a score and add it later',
      'Ask a fan in the stands what the score was',
    ],
    right: 1,
    why: 'The score is the most important fact. Check it against the official record. Speed never excuses a guess.',
  },
  {
    ask: 'A coach says, "Um, we, you know, we just kept working." Which use is the fairest?',
    replies: [
      '"We just kept working," the coach said.',
      'The coach claimed his team worked hard.',
      '"We did our thing," the coach boasted.',
      'The coach said the team was lucky.',
    ],
    right: 0,
    why: 'It keeps his meaning and drops only the filler, with the neutral verb "said." The others change or add meaning.',
  },
  {
    ask: 'Which question is most likely to get a good answer from a winning shortstop?',
    replies: [
      'Is it great to win?',
      'Did you play well?',
      'How did you feel?',
      'What did you see off the bat on that last grounder?',
    ],
    right: 3,
    why: 'It asks about a specific moment and credits her skill. The others invite a one-word answer or a cliché.',
  },
  {
    ask: 'Which is the best way to begin a profile of a team’s equipment manager?',
    replies: [
      'Sam Ortega is a hard-working man who loves his job.',
      'Sam Ortega is an inspiration to everyone around him.',
      'At 5 a.m., Sam Ortega is already folding jerseys, one for each name, in the dark locker room.',
      'The equipment manager is a vital role on any team.',
    ],
    right: 2,
    why: 'It shows him doing something at a time and place. The others are labels and opinions.',
  },
  {
    ask: 'What does a nut graf do in a feature?',
    replies: [
      'Gives the final score',
      'Closes the story with a summary',
      'Lists every stat the player has',
      'Says what the story is about and why it matters now',
    ],
    right: 3,
    why: 'After a scene pulls the reader in, the nut graf tells him why to keep reading.',
  },
  {
    ask: 'A reporter on the local team’s beat gets free season tickets from the team. What is the best response?',
    replies: [
      'Accept them quietly',
      'Accept them and write only good things',
      'Decline them, or tell the editor and follow the outlet’s policy',
      'Accept them if the seats are bad',
    ],
    right: 2,
    why: 'Gifts from the subject create a conflict of interest. Avoid them, or at least disclose them and follow the policy.',
  },
  {
    ask: 'A rival fan’s blog says a star player will be traded, but no one official will confirm it. What do you publish?',
    replies: [
      'Nothing about the trade until you confirm it with someone who knows',
      'The trade, citing the blog',
      'The trade, with "reportedly" in the first line',
      'A guess at which team gets the player',
    ],
    right: 0,
    why: 'A rumor from one unofficial source is not a fact. Publish what you can verify, and keep reporting.',
  },
  {
    ask: 'Your story said a game ended 27-21, but it was 27-24. What should the correction do?',
    replies: [
      'Say sorry for any confusion and nothing else',
      'Blame the scorer for the mistake',
      'Wait until a reader complains, then fix it',
      'State that it said 27-21 in error and that the final score was 27-24',
    ],
    right: 3,
    why: 'A good correction states what was wrong and what is right, quickly and plainly, with no excuse.',
  },
];
