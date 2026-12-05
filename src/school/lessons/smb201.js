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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'smb201-5',
    title: 'Game stories on hard nights',
    minutes: 13,
    goals: [
      'Choose the right lede for a blowout, an upset, an overtime game or a loss',
      'Write the second paragraph that backs up your lede',
      'Report a game that was called off without padding it into a story',
    ],
    steps: [
      {
        say: 'Welcome back. Unit 1 gave you the shape of a game story. Real nights do not come in one shape, so today we practice the hard ones.',
        board: {
          title: 'SMB 201 · Lesson 5: Hard nights',
          lines: [
            'The blowout: find what decided it early',
            'The upset: what changed, and what it was worth',
            'Overtime and the home loss: same care as a win',
            'The game that never happened',
          ],
        },
      },
      {
        say: 'Start with the blowout. A 41-6 score is not much of a story by itself. The story is how it got that way, and that is usually one stretch of the game.',
        board: {
          title: 'The blowout',
          lines: [
            'Find the stretch: "Three straight touchdowns in the second',
            'quarter turned a 7-6 game into a 28-6 rout."',
            'Do not pile on the losing team, least of all teenagers',
            'Short story, early finish: do not stretch it to fill space',
          ],
        },
      },
      { say: 'Be fair to the team that lost. Report what they did well, if they did something. Mocking a losing high school team in print helps nobody.' },
      { say: 'A blowout also has a deadline advantage: the game is over early. Use the extra minutes to check the stats, not to add padding.' },
      {
        say: 'The upset is the opposite. Here the score matters because of who played. Lead with the surprise: a winless team beat an unbeaten one.',
        board: {
          title: 'The upset',
          lines: [
            'Lead with the mismatch and the score',
            'Say what the loser had: a streak, a ranking, a record',
            'Say what changed: the play, the injury, the adjustment',
            'Get the streak and ranking from the official record',
          ],
        },
      },
      { say: 'Do not write "shocking" or "stunning" in your own voice. If the facts are surprising, the facts will show it. Let the numbers do the gasping.' },
      { say: 'Overtime and long games hold two stories: the regulation game and the finish. Cover regulation in one sentence, then tell the finish in detail.' },
      { say: 'Ask yourself one question before you write any hard game: what would a fan who missed it most want to know? Lead with that answer.' },
      { say: 'The home team’s loss gets the same effort as a win. Many readers care most about that game. Say who lost, how, and what it does to the season.' },
      {
        check: {
          ask: 'The home team lost 56-0. The first half was close, 7-0, then everything broke. What should the story be built around?',
          replies: [
            'How badly the home team played, in the harshest words possible',
            'The second-half stretch that turned a one-score game into a rout, with the numbers',
            'The weather, even though it was fine',
          ],
          right: 1,
          why: 'The stretch is the reason for the score and gives the reader something real. Harsh words are opinion, and the weather would be invented.',
        },
      },
      {
        lab: {
          title: 'Pick the lede for four different games',
          at: 0,
          intro: 'Come to the demonstration table. I have four game cards and one reporter’s habit: ask what this game was really about before you write.',
          steps: [
            {
              do: 'Read card one: 38-7 on a home field',
              see: 'Card one: Central led 7-0, then scored 31 straight. Its quarterback threw four touchdown passes, all in the second and third quarters. The loser, Valley, had won six in a row.',
            },
            {
              do: 'Choose the lede for card one',
              ask: 'Which lede fits?',
              replies: [
                'Central beat Valley 38-7 on Friday night.',
                'Central scored 31 straight points to end Valley’s six-game winning streak, 38-7.',
                'Valley was humiliated at home by Central.',
              ],
              right: 1,
              why: 'It names the stretch, the player’s work, the streak and the score. The first says nothing; the third is an insult, not a fact.',
            },
            {
              do: 'Read card two: a 61-60 loss in double overtime',
              see: 'Card two: Lakeview lost 61-60 in two overtimes. Regulation ended 52-52. In the second overtime, a free throw rolled off the rim with 0.6 seconds left.',
            },
            {
              do: 'Decide how much of the first 32 minutes to tell',
              ask: 'How do you handle the regulation game?',
              replies: [
                'One sentence on regulation, then the finish in detail',
                'Every quarter in order, then the finish',
                'Skip regulation entirely and never mention the 52-52 tie',
              ],
              right: 0,
              why: 'Readers want the finish. One sentence of regulation gives them the context, and the detail goes where the drama was.',
            },
            {
              do: 'Read card three: the postponement',
              see: 'Card three: lightning in the area stopped the game with 6:40 left in the second quarter, 14-14. After a 30-minute wait, officials called it. The league said it would finish Saturday at 1 p.m.',
            },
            {
              do: 'Choose the story',
              ask: 'What kind of story is card three?',
              replies: [
                'A game story, with a lede about who won',
                'A short story that says what happened, the score when it stopped and when play resumes',
                'No story, because nothing happened',
              ],
              right: 1,
              why: 'There was no winner. Readers need the facts: the score at the stop, why, and when it resumes. Padding it into a game story would be invention.',
            },
          ],
          record: 'In your own words: how does the kind of game change what the lede leads with?',
          after: 'Same job, different shape: say what this game was really about, then say it first.',
        },
      },
      { say: 'Now the second paragraph. If the lede is the headline, paragraph two is the proof. It adds the one fact that makes the lede believable.' },
      { say: 'Readers who stop after two paragraphs should still understand the game. Everything below that is for the readers who want more.' },
      {
        say: 'A good second paragraph can do one of three jobs. Pick one, do it in a sentence or two, and move on to the key moments.',
        board: {
          title: 'Paragraph two does one job',
          lines: [
            'Context: the record, the streak, the stakes',
            'Proof: the play-by-play of the deciding stretch',
            'Voice: the first quote from a player or coach',
            'Do not repeat the lede in other words',
          ],
        },
      },
      {
        check: {
          ask: 'Your lede says Westfield beat unbeaten Eastside 17-14. Which second sentence does the right job?',
          replies: [
            'Westfield won the game on Friday night.',
            'The Wildcats (2-6) ended Eastside’s 26-game winning streak, the longest in the state.',
            'Both teams played hard and fans enjoyed the game.',
          ],
          right: 1,
          why: 'It adds context: the records and the streak, which make the upset matter. The others only repeat the lede or say nothing.',
        },
      },
      {
        note: {
          prompt: 'Pick a game you saw lately. Was it a blowout, an upset, a long one or a loss? Write the lede and the one fact for paragraph two.',
          example: 'Upset: "The Tigers snapped a 12-game skid with a 3-1 win over the league leader." Paragraph two: the records, 3-9 against 10-2.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Lede and proof for an upset',
          kind: 'write',
          prompt: 'Westfield (2-6) beat unbeaten Eastside (8-0) 17-14 on Friday. Eastside had won 26 straight games. Westfield’s Marcus Bell intercepted a pass at the Westfield 5-yard line with 1:12 left. Write the lede, then one sentence of context.',
          starter: 'In a shocking and amazing upset, Westfield did something incredible to beat Eastside on Friday night.',
          tests: [
            { name: 'Two or three sentences', sentences: [2, 3] },
            { name: 'Between 25 and 75 words', words: [25, 75] },
            { name: 'Gives the score, 17-14', uses: '17[-–— ]14|17 to 14' },
            { name: 'Names Bell or the interception', uses: 'Bell|intercept', flags: 'i' },
            { name: 'Gives the streak or the records (26, 8-0, 2-6)', uses: '26|8-0|2-6|unbeaten|undefeated', flags: 'i' },
            { name: 'No empty adjectives (shocking, stunning, amazing, incredible)', lacks: '\\b(shocking|stunning|amazing|incredible|unbelievable)\\b', flags: 'i' },
          ],
          hints: [
            'Lead with the player or team that won and the score. What decided it?',
            'Sentence two is context: the streak Eastside had, or the two teams’ records.',
          ],
          solution: 'Marcus Bell intercepted a pass at the Westfield 5-yard line with 1:12 left to preserve a 17-14 upset of unbeaten Eastside on Friday. The Wildcats (2-6) ended Eastside’s 26-game winning streak.',
          review: 'A one-sentence lede with the winner, the score and the deciding play, then one sentence of context from the records or the streak, with no empty adjectives.',
          after: 'The lede says what happened. The second sentence says why you should care.',
        },
      },
    ],
    recap: [
      'A blowout is built around the stretch that decided it. An upset leads with the mismatch and what the loser had. Neither mocks the losing side.',
      'In a long game, one sentence for regulation and the detail for the finish. A home loss gets the same effort as a win.',
      'A game called off gets a short, factual story: the score at the stop, the reason and the new time. Never invent a winner.',
      'Paragraph two does one job: context, proof or a first voice. It does not repeat the lede.',
    ],
    words: [
      { term: 'rout', means: 'a lopsided win in which one team dominates' },
      { term: 'upset', means: 'a win by a team that was expected to lose' },
      { term: 'overtime', means: 'extra play when a game is tied at the end of regulation' },
      { term: 'regulation', means: 'the normal length of a game, before any overtime' },
      { term: 'postponed', means: 'moved to a later time instead of being played or finished' },
    ],
    homework: {
      deed: 'Write a 300-word story on a hard game, filed in 40 minutes',
      how: '1. Watch a replay or stream of a real game that was lopsided, an upset or went to overtime (any level, any sport). 2. Look up the final score and two facts in its official box score. 3. Name which kind of game it was and what its lede leads with. 4. Set a 40-minute timer and write about 300 words: lede, a context second sentence, key moments, one quote or paraphrase. 5. Save it with the box score link.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'smb201-6',
    title: 'Interviews under pressure',
    minutes: 13,
    goals: [
      'Ask a fair, direct question when the subject would rather not answer',
      'Use follow-up questions and silence to get past a canned answer',
      'Keep accurate notes and confirm facts without giving up control of the story',
    ],
    steps: [
      {
        say: 'The easy interview is a winner with time to talk. Today is the hard kind: a loss, an injury, a coach with something to protect.',
        board: {
          title: 'SMB 201 · Lesson 6: Hard interviews',
          lines: [
            'After a loss: be human, then ask',
            'The direct question, asked fairly',
            'The follow-up and the silence',
            'Notes you can trust and facts you confirm',
          ],
        },
      },
      { say: 'Hard interviews are won before they start. Know the game, the season and what is at stake for the person you are about to ask.' },
      { say: 'Prepare even for a five-minute talk. Write down the one thing you most need to know, then three questions that could get it. Do it before you walk up.' },
      {
        say: 'A tough question is not a rude question. It is specific, it assumes nothing, and it gives the person a way to answer with dignity.',
        board: {
          title: 'The fair, direct question',
          lines: [
            'Rude: "Why did you blow the game?"',
            'Fair: "You went for it on fourth down. Why that call?"',
            'Ask about a decision or event, not a character flaw',
            'Then stop talking and listen',
          ],
        },
      },
      { say: 'Coaches and athletes answer the question you asked, not the one you wished you had asked. Keep it narrow enough that a dodge is easy to see.' },
      {
        say: 'Follow-ups are where interviews turn good. When you hear a cliché, do not write it down and move on. Ask for the moment behind it.',
        board: {
          title: 'The follow-up',
          lines: [
            'Cliché: "We just have to take it one game at a time."',
            'Ask: "What did you change this week in practice?"',
            'Or: "Can you give me an example?"',
            'Or: "What do you mean by that?"',
          ],
        },
      },
      { say: 'And try the pause. After an answer, wait three seconds before the next question. People fill silence, and the best line is often what they add.' },
      { say: 'With athletes under eighteen, follow the school’s rules. Many schools want a coach or parent to say yes first. Ask the coach before you ask the kid.' },
      { say: 'Hurt athletes need care. Do not push a hurt player for medical details, and do not guess about an injury. Ask the coach what the team will confirm.' },
      {
        check: {
          ask: 'A coach gives the answer "We will take it one game at a time." What is your best next move?',
          replies: [
            'Write it down as a quote and move on',
            'Ask, "What did your team change in practice this week?"',
            'Tell him that was a cliché and ask again',
          ],
          right: 1,
          why: 'A specific follow-up asks for a real detail without insulting him. Writing it down gives readers nothing, and scolding him ends the talk.',
        },
      },
      {
        lab: {
          title: 'Work a hard interview at the desk',
          at: 1,
          intro: 'Come to the broadcast desk. Leroy queued a postgame clip: Coach Reyes, minutes after a 17-14 loss. Let us work it like a pro.',
          steps: [
            {
              do: 'Play the opening of the clip',
              see: 'Reyes, arms crossed: "Look, they made more plays than we did. That is football. We will get back to work Monday." He looks past you at the field.',
            },
            {
              do: 'Choose your first question',
              ask: 'Which opening question is fair and likely to work?',
              replies: [
                'Do you take any blame for this loss?',
                'The decision to punt on fourth-and-two at midfield: walk me through it.',
                'Do you think your team gave up?',
              ],
              right: 1,
              why: 'It is about a decision, specific and fair, and it lets him explain. The first sets a trap and the third assumes something unproven.',
            },
            {
              do: 'Hear his answer',
              see: 'Reyes pauses. "We had the wind. I trusted our defense to flip the field. In hindsight, I would go for it." Leroy taps the desk. That last line is the story.',
            },
            {
              do: 'Choose the follow-up',
              ask: 'What do you ask next?',
              replies: [
                'So you admit you made a mistake?',
                'What in the moment made you trust the defense there?',
                'Thank you, coach. That is all I need.',
              ],
              right: 1,
              why: 'It keeps him talking about the call without forcing him to use a word he did not use. The first puts a verdict in his mouth.',
            },
            {
              do: 'Check your notes against the recording',
              see: 'You wrote "I would go for it." Leroy plays it back: "In hindsight, I would go for it." You fix your note to the exact words, then ask the staff how to spell his assistant’s name.',
            },
          ],
          record: 'In your own words: how do a specific question and a follow-up differ from a rude one?',
          after: 'You never accused him of anything. The decision itself was the question, and his own words were the answer.',
        },
      },
      {
        say: 'Notes are your memory. Write the key quote word for word as it is said. Mark the time so you can find it later on a recording.',
        board: {
          title: 'Notes and recordings',
          lines: [
            'Ask first: "Mind if I record?" Say it on the recording',
            'Recording laws differ by state, so check yours',
            'Even with a recording, write the key quotes by hand',
            'Within an hour, rewrite your notes while you remember',
          ],
        },
      },
      { say: 'After the interview, check facts, not wording. Call back to confirm a name, a date or a number. Do not read the story to the subject for approval.' },
      {
        say: 'Why not? If a subject approves the story, the story belongs to the subject. Verifying a fact keeps you in charge and keeps you fair.',
        board: {
          title: 'Confirm facts, keep control',
          lines: [
            'OK: "Is it Reyes with an e-y? And you took over in 2019?"',
            'OK: "Did I get your quote right: ...?"',
            'Not OK: sending the draft for approval or edits',
            'Subjects may disagree. Report that, plainly and fairly.',
          ],
        },
      },
      {
        check: {
          ask: 'After you interview a coach, he asks to read your story before it runs. What is the best answer?',
          replies: [
            'Send it, and take his edits',
            'Say you cannot share the story, but you are glad to check any facts and quotes with him',
            'Refuse to speak to him again',
          ],
          right: 1,
          why: 'Checking facts keeps the story accurate. Handing over the draft gives the subject control, and a refusal to talk is needlessly hostile.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you ask a hard question fairly and still get a real answer?',
          look: ['specific', 'decision', 'follow-up', 'silence', 'fair', 'listen'],
          model: 'I ask about a specific decision, not a flaw. I stay quiet and listen, ask a follow-up for the moment behind any cliché, and give the person room to answer.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Report an answer that was not given',
          kind: 'write',
          prompt: 'Quarterback Jamal Price left Friday’s game with a leg injury. Asked whether he will play next Friday, Coach Reyes said, "We will announce the lineup Friday." Write two or three sentences for your story: the injury, the question and the answer. Do not speculate or use loaded verbs.',
          starter: 'Coach Reyes dodged the question about whether Price is hurt badly.',
          tests: [
            { name: 'Two or three sentences', sentences: [2, 3] },
            { name: 'Names Price', uses: 'Price' },
            { name: 'Has the exact quote in quotation marks', uses: '["“]We will announce the lineup Friday[.,]?["”]', flags: 'i' },
            { name: 'Uses "said" for the quote', uses: '\\bsaid\\b', flags: 'i' },
            { name: 'Says the team has not said (not say, declined, has not said)', uses: 'did not say|declined|has not said|not said|would not say|has not announced|not announced', flags: 'i' },
            { name: 'No loaded words (dodged, refused, evaded, stonewalled, hiding)', lacks: '\\b(dodged|dodge|evaded|refused|stonewalled|ducked|hiding|hid)\\b', flags: 'i' },
          ],
          hints: [
            'Sentence one: Price left the game with a leg injury. Sentence two: asked about next week, Reyes said …',
            'Add what is not known: Reyes did not say whether Price will play.',
          ],
          solution: 'Quarterback Jamal Price left Friday’s game with a leg injury. Asked whether Price will play next week, Coach Reyes said, "We will announce the lineup Friday." Reyes did not say whether Price will play.',
          review: 'Plain report of what is known and not known: the injury, the question and the exact quote with "said," no speculation, no loaded verbs like dodged or refused.',
          after: 'Say what you know, say what you do not, and let the reader judge.',
        },
      },
    ],
    recap: [
      'A tough question is specific and fair: ask about a decision or event, not a flaw, and then listen.',
      'Follow up on a cliché by asking for the moment behind it, and use a three-second pause to let people add the best line.',
      'With minors, follow the school’s rules and ask the coach first. Do not push a hurt player or guess about an injury.',
      'Take careful notes, record only with consent, and confirm facts with the subject. Do not hand over the draft for approval.',
    ],
    words: [
      { term: 'follow-up', means: 'a question that goes deeper into an answer you just heard' },
      { term: 'cliché', means: 'a worn-out phrase that says nothing specific' },
      { term: 'canned answer', means: 'a ready-made reply that avoids the question' },
      { term: 'verify', means: 'to confirm a fact, name or quote with the source before it runs' },
      { term: 'consent', means: 'someone’s agreement, here to being interviewed or recorded' },
    ],
    homework: {
      deed: 'Interview someone about a tough moment and write up the best quotes',
      how: '1. Choose a coach, player or referee you can reach. If under 18, ask a parent or coach first. 2. Ask for 10 minutes and say you are writing about them. 3. Write your one must-know thing and three fair questions in advance. 4. Ask, "Mind if I record?" and say it on the recording, or take notes by hand. 5. Ask at least two follow-ups. 6. Write down their three best quotes exactly and the question that got each.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'smb201-7',
    title: 'Feature drafts: scenes, nut grafs and structure',
    minutes: 13,
    goals: [
      'Tell why a feature draft is flat and fix it in a second pass',
      'Write a nut graf that says why the story matters now',
      'Use a second source and an honest ending to finish the piece',
    ],
    steps: [
      {
        say: 'Last unit you learned what a feature is. Today you fix one. Almost every first draft is flat, and the fix is a second pass with a clear plan.',
        board: {
          title: 'SMB 201 · Lesson 7: Feature drafts',
          lines: [
            'Diagnose: what is the draft missing?',
            'Repair the opening: scene, then nut graf',
            'Add a second source and cut the stack of quotes',
            'End with an image, not a summary',
          ],
        },
      },
      { say: 'Read your draft as a stranger would. Ask three things: where am I, why should I care, and what is new here? A flat draft fails at least one.' },
      {
        say: 'The most common flat draft is a résumé: born here, played there, won this. It lists facts but never shows a moment. Look for the scene hiding in it.',
        board: {
          title: 'Spotting a flat draft',
          lines: [
            'Résumé opening: "Gil Ramos has kept score for 34 years."',
            'Scene opening: "Gil Ramos licks a pencil and opens the book."',
            'Adjectives instead of details: "dedicated," "beloved"',
            'No reason for the story to run now',
          ],
        },
      },
      { say: 'The nut graf is the fix for the last problem. It is one to three sentences, right after the scene, that say what the story is about and why now.' },
      {
        say: 'Why now? A feature needs a reason to run this week: a final season, a milestone, a rule change. Without one, the story could run any day.',
        board: {
          title: 'The nut graf',
          lines: [
            'What this story is about, in plain words',
            'Why now: a last season, a change, a milestone',
            'One to three sentences, right after the scene',
            'Do not write "This story is about..."',
          ],
        },
      },
      { say: 'The second problem is a stack of quotes. Three in a row, with no reporting between them, read like a transcript. Mix voices with scenes and facts.' },
      { say: 'Length is the third problem. A feature can run 800 words, but each paragraph must earn its place. If it does not move the story, cut it.' },
      { say: 'Use at least two sources for anything that matters. If the subject says he never missed a game, ask someone else. Two voices make the claim solid.' },
      {
        check: {
          ask: 'Your draft opens: "Gil Ramos has kept score at Eastside games for 34 years." What is the best fix?',
          replies: [
            'Add the word "beloved" before his name',
            'Open with a scene of him keeping the book, then give this sentence as the nut graf',
            'Move the sentence to the end of the story',
          ],
          right: 1,
          why: 'A scene shows him at work, and the original sentence then explains why it matters. An adjective is opinion, and the end is too late for a nut graf.',
        },
      },
      {
        lab: {
          title: 'Repair a flat feature at the table',
          at: 0,
          intro: 'Come to the demonstration table. A reporter left her draft on the board with a note: "Flat. Help." Let us take it apart.',
          steps: [
            {
              do: 'Read the draft’s first paragraph',
              see: 'It reads: "Gil Ramos is a beloved volunteer who has kept the scorebook at Eastside home games for 34 years. Everyone agrees he is dedicated. He has seen many seasons."',
            },
            {
              do: 'Name what is wrong',
              ask: 'What is the main weakness?',
              replies: [
                'It has too many facts',
                'It claims he is beloved and dedicated but shows nothing he does',
                'It is too short for a feature',
              ],
              right: 1,
              why: 'Beloved and dedicated are opinions. The reader needs a specific action or detail to reach that conclusion on his or her own.',
            },
            {
              do: 'Read her notes',
              see: 'Notes: pencil only, never pen. Sits at the end of the home bench on a cushion his wife sewed. Kept every book since 1991 in shoeboxes. School is switching to a tablet app next fall.',
            },
            {
              do: 'Pick the scene to open with',
              ask: 'Which opening is strongest?',
              replies: [
                'Gil Ramos has seen a lot of football.',
                'Gil Ramos settles onto the cushion his wife sewed, licks a pencil and opens the book.',
                'Eastside will soon use a tablet app to keep score.',
              ],
              right: 1,
              why: 'It puts the reader beside him at a moment and shows his habits. The tablet fact belongs in the nut graf as the reason for the story now.',
            },
            {
              do: 'Place the tablet fact',
              see: 'You put it right after the scene: next fall the school goes to a tablet app, so this may be the last season Gil keeps the book in pencil. The reason to run it now is there.',
            },
          ],
          record: 'In your own words: what did the notes already contain that the draft failed to use?',
          after: 'The material was there. The second pass is finding it and putting it in order.',
        },
      },
      { say: 'The ending. Do not end with a summary or a quote that says "and that is why he loves the game." End on a final image or return to your opening scene.' },
      {
        say: 'One more test: read it aloud. Where you stumble, readers will too. Where you get bored, so will they. Cut or fix those lines.',
        board: {
          title: 'The second pass checklist',
          lines: [
            'Does the opening show a scene with real details?',
            'Does a nut graf say why now?',
            'Are two sources behind each important claim?',
            'Does the ending show, not summarize?',
          ],
        },
      },
      { say: 'Transitions matter. Move from scene to fact to voice with a clear link, so the reader never wonders why the story just turned a corner.' },
      { say: 'Fairness matters in a warm profile too. If a teammate says something unflattering, report it plainly. A story that cannot hold a flaw is not believed.' },
      {
        check: {
          ask: 'A feature has three quotes in a row, all praising the coach. What is the best fix?',
          replies: [
            'Add a fourth quote that praises her more',
            'Cut to the strongest quote and put a scene or fact between the others',
            'Leave it, since all three quotes are true',
          ],
          right: 1,
          why: 'Quotes need reporting between them or they read like a transcript. Keep the vivid one and add scenes, facts and a different voice.',
        },
      },
      {
        note: {
          prompt: 'Think of a draft of yours, or a story you read, that felt flat. Write what was missing: a scene, a reason now, a second source, or an ending.',
          example: 'A profile of a runner opened with her best times, never showed her running, and had no reason to run this week.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the nut graf',
          kind: 'write',
          prompt: 'Your scene is written: Gil Ramos settles onto his cushion, licks his pencil and opens the book. Now write the nut graf, one to three sentences: Gil has kept Eastside’s scorebook for 34 years, and next fall the school switches to a tablet app, so this may be his last season on paper.',
          starter: 'This story is about Gil Ramos, who is a beloved and dedicated volunteer.',
          tests: [
            { name: 'One to three sentences', sentences: [1, 3] },
            { name: 'Between 20 and 60 words', words: [20, 60] },
            { name: 'Names Ramos', uses: 'Ramos' },
            { name: 'Gives the 34 years', uses: '34' },
            { name: 'Says why now (tablet, app, last season, next fall)', uses: 'tablet|app\\b|last season|next fall|final season', flags: 'i' },
            { name: 'No empty praise or "This story is about"', lacks: '\\b(beloved|dedicated|amazing|incredible|legend)\\b|this story is about', flags: 'i' },
          ],
          hints: [
            'Say what he has done and for how long, with the number.',
            'Then say what is changing, and why that makes this season matter.',
          ],
          solution: 'Ramos has kept Eastside’s scorebook at home games for 34 years. Next fall the school will switch to a tablet app, which may make this his last season on paper.',
          review: 'One to three sentences that say what the story is about (34 years of keeping the book) and why now (the switch to a tablet), with no praise words and no "This story is about."',
          after: 'The scene gets them in. The nut graf tells them why the door is open today.',
        },
      },
    ],
    recap: [
      'A flat feature usually has a résumé opening, adjectives instead of details, and no reason to run now. Find the scene in your notes.',
      'The nut graf follows the scene in one to three sentences: what the story is about and why now.',
      'Break up stacks of quotes with scenes and facts, and back every important claim with a second source.',
      'End on an image or a return to the scene. Read it aloud, and cut or fix every place you stumble or get bored.',
    ],
    words: [
      { term: 'second pass', means: 'a rewrite that fixes structure and detail, not only wording' },
      { term: 'nut graf', means: 'the paragraph that says what a feature is about and why it matters now' },
      { term: 'news peg', means: 'the timely reason a feature runs now' },
      { term: 'kicker', means: 'the closing line or image of a feature' },
      { term: 'transcript', means: 'a word-for-word record of what was said' },
    ],
    homework: {
      deed: 'Rewrite a profile opening with a scene, a nut graf and a second source',
      how: '1. Take the profile opening you wrote after Lesson 3, or write a new one about a coach, volunteer or athlete. 2. Underline every adjective of praise and replace it with a detail you saw or were told. 3. Write a nut graf of one to three sentences that says why the story matters now. 4. Check one important claim with a second person and note who confirmed it. 5. Save your before and after.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'smb201-8',
    title: 'Editing your own copy and checking your numbers',
    minutes: 14,
    goals: [
      'Edit your own story in a set order: facts, structure, lines, style',
      'Cut words without cutting meaning',
      'Calculate and check a percentage, an average and a margin before you print them',
    ],
    steps: [
      {
        say: 'On deadline there may be no editor. You are the editor. A good reporter reads her own copy as if someone else wrote it, and in this order.',
        board: {
          title: 'SMB 201 · Lesson 8: Edit and check',
          lines: [
            '1. Facts: names, numbers, dates, spellings',
            '2. Structure: does the lede lead, does it flow?',
            '3. Lines: cut, tighten, use strong verbs',
            '4. Style: your outlet’s rules and the "said" rule',
          ],
        },
      },
      { say: 'Do not edit while you are still writing. Finish the draft, take a short break if you can, then come back and read it cold.' },
      { say: 'Facts first, because a beautiful sentence about the wrong score is still wrong. Then structure, then lines. Never polish what you may still cut.' },
      { say: 'To check names, read them against a roster, not your notes. Then read the whole story backward, one sentence at a time. Errors hide in smooth reading.' },
      {
        say: 'Now tighten. Most first drafts run long, so plan to cut about a tenth or more. Cut every word that does no work, and keep the verbs strong.',
        board: {
          title: 'Tighten the line',
          lines: [
            'Wordy: "The team was able to come back in the game."',
            'Tight: "The team came back."',
            'Wordy: "made a decision to" → "decided"',
            'Cut: "very," "really," "in order to," "the fact that"',
          ],
        },
      },
      { say: 'Read your lede last. Writing the story often shows you a better lede than the one you started with, so go back and check it.' },
      { say: 'Cut sports clichés too. "Battled," "thriller," "clutch" and "dagger" tell the reader nothing. Say what the player did in plain words instead.' },
      {
        say: 'Style is your outlet’s rulebook. Many newsrooms follow the AP Stylebook: numbers, abbreviations, capital letters. Learn yours, and keep a copy open.',
        board: {
          title: 'Common sports style (check your outlet)',
          lines: [
            'Scores in figures with a hyphen: 24-21',
            'Ages in figures: Ortiz, 17',
            'Spell out one through nine in most other uses',
            'Days of the week, not "last night"; times as 7 p.m.',
          ],
        },
      },
      { say: 'Now the math. Sports stories are full of numbers, and a wrong one is easy to make. A reporter must be able to do four simple calculations by hand.' },
      {
        say: 'Percentages, averages, margins and change. You do not need a statistics degree. You need to know what you are dividing by what, and to say it clearly.',
        board: {
          title: 'Four calculations a reporter owns',
          lines: [
            'Percent: part ÷ whole × 100 (9 of 20 = 45%)',
            'Average per game: total ÷ games (312 ÷ 12 = 26)',
            'Margin: winner’s points minus loser’s (24 - 21 = 3)',
            'Change: (new − old) ÷ old × 100',
          ],
        },
      },
      {
        check: {
          ask: 'A player made 9 of 20 shots. Which statement is correct?',
          replies: [
            'He made 55 percent of his shots',
            'He made 45 percent of his shots',
            'He made 9 percent of his shots',
          ],
          right: 1,
          why: '9 divided by 20 is 0.45, which is 45 percent. 55 percent is the share he missed, and 9 percent confuses the count with the rate.',
        },
      },
      {
        lab: {
          title: 'Check a story’s numbers at the board',
          at: 2,
          intro: 'Come to the stats board. Hana posted the box score and your draft makes some claims. Let us check each one against it.',
          steps: [
            {
              do: 'Read the box score',
              see: 'Board: Lakeview 58, Eastside 57. Park: 7-of-14 field goals, 18 points. Lakeview made 3 of 12 three-pointers. Eastside led 31-24 at halftime.',
            },
            {
              do: 'Check your draft’s shooting claim',
              ask: 'Your draft says Park "shot 60 percent." What is right?',
              replies: [
                'It is right, since 60 sounds close',
                '7 of 14 is 50 percent, so change it',
                '7 of 14 is 70 percent, so change it',
              ],
              right: 1,
              why: '7 divided by 14 is 0.50, which is 50 percent. Check the arithmetic every time, because it is quick and a wrong figure is not.',
            },
            {
              do: 'Check the margin and halftime claim',
              see: 'Draft: "Lakeview won by 2 after trailing by 9 at the half." Board: 58-57 is a 1-point margin, and 31-24 is a 7-point deficit. Both are wrong in the draft.',
            },
            {
              do: 'Choose the correct fix',
              ask: 'Which sentence is right?',
              replies: [
                'Lakeview won by 1 after trailing by 7 at halftime.',
                'Lakeview won by 2 after trailing by 7 at halftime.',
                'Lakeview won by 1 after trailing by 9 at halftime.',
              ],
              right: 0,
              why: '58-57 is a 1-point win and 31-24 is a 7-point halftime gap. Every number in the story has to match the board.',
            },
          ],
          record: 'In your own words: which numbers in your own story could you check by hand in a minute?',
          after: 'Two wrong figures in one sentence, found in under a minute. That is why we check.',
        },
      },
      {
        solve: {
          title: 'Points per game',
          prompt: 'Maya Chen’s team scored 312 points in 12 games this season. Your story needs the average points per game. What is it?',
          answer: 26,
          tolerance: 0.05,
          unit: 'points per game',
          hints: [
            'An average is a total divided by the number of games.',
            '312 divided by 12 is the answer.',
          ],
          solution: 'Average = total ÷ games = 312 ÷ 12 = 26 points per game.',
          after: 'Simple, but reporters misdivide under deadline. Do it twice.',
        },
      },
      { say: 'Round honestly. Say 45 percent, not "nearly half," when you know the number. Say "about" only when the figure really is approximate.' },
      { say: 'Say what a number means, not just the number. "Shot 45 percent" is a fact. "Shot 45 percent, her best of the season" is a story, if you checked it.' },
      {
        check: {
          ask: 'You rewrite "The team was able to make a comeback in the game" for tightness. Which is best?',
          replies: [
            'The team made a comeback.',
            'The team was able to come back.',
            'The team made a decision to comeback in the game.',
          ],
          right: 0,
          why: 'It keeps the meaning and cuts the filler words. The others keep the wordiness or add new errors.',
        },
      },
      {
        note: {
          prompt: 'List the four steps of a self-edit in the order you will do them, and one cliché you will cut from your own writing.',
          example: 'Facts, structure, lines, style. Cliché to cut: "thriller."',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Tighten a wordy sentence',
          kind: 'write',
          prompt: 'Cut this sentence to under 20 words and keep every fact: "In a game that went down to the very last seconds, the Wildcats were able to come back from a 10-point deficit in order to win the game 58-57 over the Bears."',
          starter: 'In a game that went down to the very last seconds, the Wildcats were able to come back from a 10-point deficit in order to win the game 58-57 over the Bears.',
          tests: [
            { name: 'One sentence', sentences: [1, 1] },
            { name: 'Under 20 words', words: [8, 19] },
            { name: 'Keeps the score, 58-57', uses: '58[-–— ]57' },
            { name: 'Keeps the Wildcats and the Bears', uses: 'Wildcats[\\s\\S]*Bears' },
            { name: 'Keeps the 10-point comeback', uses: '10[-–— ]point|10 points|by 10' },
            { name: 'Cuts the filler (able to, in order to, very, deficit)', lacks: 'able to|in order to|\\bvery\\b|went down to', flags: 'i' },
          ],
          hints: [
            'Start with the winner and a strong verb: "The Wildcats rallied from ..."',
            'You can drop "game," "able to," "in order to" and "very."',
          ],
          solution: 'The Wildcats rallied from 10 points down to beat the Bears 58-57.',
          review: 'One sentence under 20 words that keeps the winner, loser, score and the 10-point comeback and removes filler such as "able to," "in order to" and "very."',
          after: 'Twelve words in place of thirty-two, and nothing lost. That is editing.',
        },
      },
    ],
    recap: [
      'Edit in order: facts, then structure, then lines, then style. Read names against a roster and read the story backward to find errors.',
      'Tighten by cutting filler, using strong verbs and dropping clichés such as "thriller" and "battled." Follow your outlet’s style.',
      'A reporter owns four calculations: percent (part ÷ whole), average (total ÷ games), margin and change. Check them by hand.',
      'Every number in a story must match the official box score. Say what a figure means, but only after you have checked it.',
    ],
    words: [
      { term: 'self-edit', means: 'to review and fix your own story before anyone else sees it' },
      { term: 'style guide', means: 'the set of rules a newsroom follows for numbers, names and usage' },
      { term: 'margin', means: 'the difference between the winner’s and the loser’s score' },
      { term: 'average', means: 'a total divided by the number of games or tries' },
      { term: 'filler', means: 'words that add length but no meaning' },
    ],
    homework: {
      deed: 'Self-edit your game story: cut 15 percent and check every number',
      how: '1. Take the game story from Lesson 5, or a new 300-word one. 2. Check every name against a roster and every number against the box score; list each with confirmed or fixed. 3. Calculate one percentage and one average by hand and check them on a calculator. 4. Cut at least 15 percent by removing filler, clichés and weak verbs. 5. Save the before, the after and your check list with the word counts.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'smb201-9',
    title: 'Friday night on the prep beat',
    minutes: 14,
    goals: [
      'Prepare for, cover and file a high school game on a real deadline',
      'Reconcile your own notes with the scorekeeper’s official sheet',
      'Send an editor a clean filing note with what is solid and what is not',
    ],
    steps: [
      {
        say: 'This is the job many working sports reporters start with: the high school beat. Local papers and sites need someone at the game every Friday.',
        board: {
          title: 'SMB 201 · Lesson 9: The prep beat',
          lines: [
            'Before: roster, names, stat keeper, deadline',
            'During: scoring log, key plays, notes on the sideline',
            'After: coach, a player, confirm the stats',
            'File: story, scoring summary and a note to the editor',
          ],
        },
      },
      { say: 'Meet Denise Kim, sports editor of a small-town paper. She sends you to Riverside versus Oakdale on Friday. The story is due at 10:30 p.m., no later.' },
      {
        say: 'Before kickoff, build a cheat sheet. Get both rosters, spell every name, learn the numbers and know each team’s record and last result.',
        board: {
          title: 'Your pregame cheat sheet',
          lines: [
            'Rosters with jersey numbers, names spelled from the list',
            'Each team’s record and last game',
            'The stat keeper’s name and where to find the sheet',
            'Deadline, word count and how to file',
          ],
        },
      },
      { say: 'Introduce yourself to the coaches and the scorekeeper before the game. Ask how you can reach each coach afterward. It saves ten minutes at the end.' },
      {
        say: 'During the game, keep a scoring log: the time, who scored, how, and the score after. A running log is your backup if anyone disagrees later.',
        board: {
          title: 'A scoring log, line by line',
          lines: [
            'Q1 8:42 Oakdale TD, Ruiz 12 run (kick good) 0-7',
            'Q1 2:10 Riverside TD, Cole 5 pass from Brandt 7-7',
            'Q2 3:05 Oakdale TD, Ruiz 4 run (kick good) 7-14',
            'Mark the quarter, clock, player, play and score',
          ],
        },
      },
      { say: 'Do not rely on memory or on the final score alone. Plays blur by the fourth quarter, and your log is what keeps the story honest.' },
      { say: 'Note details as well as plays: the weather, a roaring crowd, a moment on the sideline. Those lines become the color in the story you write at 10 p.m.' },
      {
        check: {
          ask: 'In the fourth quarter your scoring log says Riverside is down 21-14, but you are not sure who scored last. What do you do?',
          replies: [
            'Guess and fix it later',
            'Mark the line with a question mark and confirm with the scorekeeper before you file',
            'Skip that score in the story',
          ],
          right: 1,
          why: 'Flag the gap and fix it at the source. The scorekeeper has the official record, and a guess in a log tends to end up in print.',
        },
      },
      { say: 'After the game, go to the coaches first. Ask one question about a decision and one about a player. Then find a player, with the coach’s okay.' },
      {
        lab: {
          title: 'Reconcile your log with the official sheet',
          at: 2,
          intro: 'Come to the stats board. Hana has the scorekeeper’s sheet for Riverside-Oakdale. We will set it beside your scoring log before you write a word.',
          steps: [
            {
              do: 'Read your log and her sheet',
              see: 'Your log: Riverside 7-0-7-10, Oakdale 7-7-7-0. Sheet: Riverside 7-0-7-10, Oakdale 7-7-0-7. Both add to 24-21, but they disagree on when Oakdale’s last touchdown came.',
            },
            {
              do: 'Decide which to trust',
              ask: 'Your log and the sheet disagree about the quarter. What do you do?',
              replies: [
                'Use your log, since you were watching',
                'Find out which is wrong, using the clock and the scorekeeper’s play-by-play',
                'Use the sheet without asking, because it is official',
              ],
              right: 1,
              why: 'Either could be wrong. Check the clock and the play-by-play to find the real answer, then fix whichever record is mistaken.',
            },
            {
              do: 'Check the play-by-play',
              see: 'Hana opens the play-by-play: Oakdale’s touchdown came with 3:12 left in the fourth quarter. Your log was wrong. You fix it, and the story now says Oakdale led 21-14 in the fourth before Riverside rallied.',
            },
            {
              do: 'Test the totals',
              ask: 'How do you quickly test that a scoring summary is right?',
              replies: [
                'Add each team’s quarter scores and compare to the final',
                'Count the cheerleaders',
                'Trust it if it is neatly printed',
              ],
              right: 0,
              why: 'Quarter totals must equal the final score. If they do not, something is wrong, and you find it before you file.',
            },
          ],
          record: 'In your own words: why do you test the quarter scores against the final?',
          after: 'Two records, one answer. Find out which was wrong and never pick one by habit.',
        },
      },
      { say: 'Back at your laptop, take two minutes before you type. Decide the lede, then pick the one quote that explains the game. Everything else supports them.' },
      { say: 'Now write. You have about an hour. Lede first, then key moments, then the coach’s quote and what is next. Keep it around 350 words for a weekly paper.' },
      { say: 'Many papers publish through a content management system, a CMS. You paste in the story, add a headline and file it. Learn yours before game night.' },
      {
        say: 'The filing note is a short email that travels with the story. It tells the editor what you sent, how long it is and what is not nailed down.',
        board: {
          title: 'The filing note',
          lines: [
            'Subject: slug and word count (Riverside-Oakdale, 380 words)',
            'What is attached: story, scoring summary, notes',
            'What is solid and what is still being confirmed',
            'How to reach you in the next 30 minutes',
          ],
        },
      },
      {
        check: {
          ask: 'You are filing at 10:25 p.m. One quote’s spelling is unconfirmed. What belongs in the filing note?',
          replies: [
            'Nothing, since the editor will not check',
            'A line naming the unconfirmed spelling and when you will confirm it',
            'A promise that everything is perfect',
          ],
          right: 1,
          why: 'Tell the editor exactly what is unsettled, so nothing slips through unchecked. A flagged gap can be fixed. A hidden one gets printed.',
        },
      },
      {
        note: {
          prompt: 'Imagine your first Friday on the prep beat. Write the first three things you would do before kickoff.',
          example: 'Get both rosters, find the scorekeeper, and ask each coach how to reach him afterward.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the filing note',
          kind: 'write',
          prompt: 'Write the email to editor Denise Kim, in two to five sentences. Include the slug and word count (Riverside-Oakdale, 380 words), say a scoring summary is attached, and flag that you are still confirming the spelling of one player’s name.',
          starter: 'Hi, here is the story. I think it is fine.',
          tests: [
            { name: 'Two to five sentences', sentences: [2, 5] },
            { name: 'Greets or names Denise', uses: 'Denise' },
            { name: 'Gives the word count, 380', uses: '380' },
            { name: 'Names the game, Riverside and Oakdale', uses: 'Riverside[\\s\\S]*Oakdale|Oakdale[\\s\\S]*Riverside' },
            { name: 'Mentions the scoring summary', uses: 'scoring summary|summary', flags: 'i' },
            { name: 'Flags the unconfirmed name', uses: 'confirm|verify|check', flags: 'i' },
          ],
          hints: [
            'Name the story and its length first, then what else is attached.',
            'Then tell her what you are still confirming and when you will have it.',
          ],
          solution: 'Denise, Riverside-Oakdale is filed at 380 words, with the scoring summary attached. I am still confirming the spelling of one player’s name and will have it to you by 10:45. Call me if you need anything sooner.',
          review: 'A short, clear note to Denise with the slug and 380-word count, a mention of the attached scoring summary, and an honest flag about the name still being confirmed.',
          after: 'An editor who trusts your filing notes gives you the next game.',
        },
      },
    ],
    recap: [
      'Prepare before kickoff: rosters with spellings, records, the stat keeper’s name and how you will file. Meet the coaches and the scorekeeper early.',
      'Keep a scoring log with clock, player, play and score. If it disagrees with the official sheet, find which is wrong. Test quarters against the final.',
      'After the game see the coaches first, ask about a decision and a player, and never pick one record over another by habit.',
      'File a story with a filing note: slug and word count, what is attached, and what is still being confirmed.',
    ],
    words: [
      { term: 'beat', means: 'the team, school or subject a reporter covers regularly' },
      { term: 'scoring summary', means: 'a list of each score by quarter, with the player and the play' },
      { term: 'scorekeeper', means: 'the person who keeps a game’s official statistics' },
      { term: 'slug', means: 'a short label used to identify a story' },
      { term: 'CMS', means: 'content management system, the tool a newsroom uses to publish stories' },
    ],
    homework: {
      deed: 'Cover a local game with a scoring log and file a 350-word story',
      how: '1. Attend or stream a real local game and keep a scoring log with the clock, player, play and score. 2. Get the official score from the school, league or team site afterward and compare each quarter. 3. Write about 350 words in 60 minutes. 4. Write a filing note to an imaginary editor with a slug, word count and anything you did not confirm. 5. Save your log, story and note.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'smb201-10',
    title: 'Pitching, assignments and working with an editor',
    minutes: 13,
    goals: [
      'Write a pitch an editor can say yes to in one read',
      'Understand a story budget, a word count and a deadline',
      'Respond to an editor’s edits and queries like a professional',
    ],
    steps: [
      {
        say: 'Every story starts as an assignment or a pitch. The reporters who get good stories bring editors ideas they can say yes to.',
        board: {
          title: 'SMB 201 · Lesson 10: Pitch and edit',
          lines: [
            'The pitch: what, why now, who, how long',
            'The budget: the editor’s list of stories and their length',
            'Edits and queries: how to answer them',
            'Headlines, captions and the copy desk',
          ],
        },
      },
      { say: 'Back to Denise Kim at the paper. She has room for one feature next Friday. You want to pitch the story of Gil Ramos, the volunteer scorekeeper.' },
      {
        say: 'Editors read dozens of messages a day. A pitch has to say its point fast. It answers four questions in a few sentences.',
        board: {
          title: 'The pitch, in four answers',
          lines: [
            'What is the story? One sentence, with a person in it',
            'Why now? The news peg: last season, a change, a date',
            'Who will you talk to? Two or three real sources',
            'How long, and by when can you file?',
          ],
        },
      },
      { say: 'The subject line matters too. "Pitch: Eastside’s scorekeeper, 34 years, last season on paper" gets opened. "Story idea" gets lost.' },
      { say: 'Pitch a story, not a topic. "Volunteers in sports" is a topic. A man who has kept one book for 34 years, and may lose it, is a story.' },
      {
        say: 'If the editor says yes, you get an assignment: a length, a deadline and often a photo or a graphic. Write all of it down and repeat it back.',
        board: {
          title: 'Taking the assignment',
          lines: [
            'Word count: 600 words, give or take',
            'Deadline: Wednesday at noon, a photo by Tuesday',
            'The angle she wants, in her words',
            'Anything she does not want (a reason to ask now)',
          ],
        },
      },
      { say: 'Your name goes on the story, so the edit is shared work. A good editor makes it stronger, and a good reporter makes her job easier with clean copy.' },
      { say: 'Editors keep a story budget: what will run, how long and who writes it. Know where you stand, and tell her early if you fall behind.' },
      {
        check: {
          ask: 'Which pitch subject line is best for an editor who gets 60 emails a day?',
          replies: [
            'Story idea',
            'Pitch: Eastside’s volunteer scorekeeper, 34 years, may be his last season on paper',
            'Please read this when you can!!!',
          ],
          right: 1,
          why: 'It names the story, the person and the reason now, so she knows what it is before she opens it. The others say nothing.',
        },
      },
      {
        lab: {
          title: 'Improve a pitch before it is sent',
          at: 0,
          intro: 'Come to the demonstration table. Here is a draft pitch from a new reporter. Let us make it something an editor could say yes to.',
          steps: [
            {
              do: 'Read the draft pitch',
              see: 'It reads: "Hi, I have an idea about someone who volunteers at games. He has been doing it a long time and people like him. Let me know if you want it."',
            },
            {
              do: 'Name what is missing',
              ask: 'Which piece does the draft need most?',
              replies: [
                'A longer greeting',
                'A specific story with a person, a reason now and a length',
                'An apology for pitching',
              ],
              right: 1,
              why: 'The editor cannot tell what the story is or why it should run now. A named person, a news peg and a length make it ready for a yes.',
            },
            {
              do: 'Read the rewrite',
              see: 'New version: "Gil Ramos, 71, has kept Eastside’s scorebook for 34 years. Next fall the school switches to a tablet app. I can file 600 words by Wednesday with Gil, the athletic director and a coach."',
            },
            {
              do: 'Judge the rewrite',
              ask: 'What makes the second version stronger?',
              replies: [
                'It is longer',
                'It has a person, a why now, sources and a length with a date',
                'It uses fancier words',
              ],
              right: 1,
              why: 'It answers what, why now, who and how long in three sentences. The editor can decide in one read.',
            },
          ],
          record: 'In your own words: what are the four things a good pitch tells an editor?',
          after: 'Short, specific, ready to say yes to. That is how pitches get assigned.',
        },
      },
      { say: 'Now the edit. Your editor will change your story: cut it, move paragraphs, ask questions. That is the system working, not an attack.' },
      {
        say: 'Queries are questions in the margin: "Source?" "Is this 1991 or 1992?" Answer each one quickly, with where the fact came from. Never ignore one.',
        board: {
          title: 'Answering an editor’s query',
          lines: [
            'Answer every query, in writing, the same day',
            'Give the source: "Per the school’s record book, p. 14"',
            'If you were wrong, say so and fix it',
            'If you disagree on style, ask why. On facts, show your source',
          ],
        },
      },
      { say: 'The copy desk, if your paper has one, reads for errors and style and writes the headline. You will not always write your own, and that is normal.' },
      { say: 'Captions are facts, too. A caption names every person, left to right, and says what is happening, when and where. Spell each name from your notes.' },
      {
        check: {
          ask: 'Your editor’s note in the margin says "Source for 34 years?" What is the best reply?',
          replies: [
            'Ignore it, since you are sure',
            'Say it came from Gil, and that the school’s record book also lists 1991',
            'Delete the number and move on',
          ],
          right: 1,
          why: 'A good answer gives the source and a second check, so she can stand behind the fact. Ignoring it or cutting it avoids the job.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what should a good pitch contain, and why does it help your editor?',
          look: ['person', 'now', 'sources', 'length', 'deadline', 'specific'],
          model: 'A good pitch names a specific story with a person, says why it matters now, names the sources I will use and gives a length and deadline, so the editor can decide quickly.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the pitch email',
          kind: 'write',
          prompt: 'Write the pitch to Denise Kim in four to six sentences. Story: Gil Ramos, 71, has kept Eastside’s scorebook for 34 years, and next fall the school switches to a tablet app. Offer 600 words by Wednesday with Gil, the athletic director and a coach.',
          starter: 'Hi, I have an idea. Let me know if you want to hear it.',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Names Gil Ramos', uses: 'Ramos' },
            { name: 'Gives the 34 years', uses: '34' },
            { name: 'Says why now (tablet or next fall)', uses: 'tablet|app\\b|next fall', flags: 'i' },
            { name: 'Gives the length and a day (600, Wednesday)', uses: '600[\\s\\S]*Wednesday|Wednesday[\\s\\S]*600', flags: 'i' },
          ],
          hints: [
            'Sentence one is the story with the person in it. Sentence two says why now.',
            'End by naming your sources, the length and the day you can file.',
          ],
          solution: 'Denise, I would like to pitch a feature on Gil Ramos, 71, who has kept Eastside’s scorebook for 34 years. Next fall the school switches to a tablet app, so this may be his last season on paper. I would talk to Gil, the athletic director and a coach. I can file 600 words by Wednesday.',
          review: 'A short email to Denise that names the story and person, says why now (the tablet), lists the sources and offers 600 words by Wednesday, with no vague filler.',
          after: 'Four sentences an editor can say yes to in one read.',
        },
      },
    ],
    recap: [
      'A pitch names a story, not a topic, with a person in it, a reason it runs now, the sources you will use, and a length and date.',
      'Write the assignment down and repeat it back: word count, deadline, angle and photo. Tell your editor early if you fall behind.',
      'Answer every query in the margin quickly, with your source. Disagree on style by asking why. On facts, show your source.',
      'The copy desk may write your headline. Captions are facts: name everyone, say what is happening, and spell every name from your notes.',
    ],
    words: [
      { term: 'pitch', means: 'a short message that proposes a story idea to an editor' },
      { term: 'assignment', means: 'a story an editor asks you to report and write' },
      { term: 'story budget', means: 'an editor’s list of the stories planned, with their length and writers' },
      { term: 'query', means: 'a question an editor writes in the margin of your draft' },
      { term: 'copy desk', means: 'the editors who check a story for errors and style and write headlines' },
    ],
    homework: {
      deed: 'Write and send a real pitch to a local outlet or editor',
      how: '1. Find a real story near you: a long-time coach, referee, volunteer or team with a reason to run now. 2. Find a real editor, such as a school paper, community site or local weekly, and its pitch address. 3. Write a pitch of 4 to 6 sentences with the person, why now, your sources, length and date, and a clear subject line. 4. Send it, or save it as an email draft if you are not ready. Keep a copy.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'smb201-11',
    title: 'Sources, access and sports information offices',
    minutes: 13,
    goals: [
      'Find official numbers, rosters and records you can trust',
      'Request a credential or an interview through the right office',
      'Treat a press release as a claim to check, not a fact to copy',
    ],
    steps: [
      {
        say: 'Reporting is mostly getting access and checking what you are told. Today: where the trusted numbers live and how to ask for a seat and a conversation.',
        board: {
          title: 'SMB 201 · Lesson 11: Sources and access',
          lines: [
            'Official sources: stats, rosters, record books',
            'The sports information office and how to use it',
            'Credentials and press-box rules',
            'A press release is a claim, not a fact',
          ],
        },
      },
      {
        say: 'Start with the official record. For a game it is the scorer’s stats, posted by the league or school. For history it is the record book.',
        board: {
          title: 'Where facts live',
          lines: [
            'Game stats: the league or school stats page',
            'Rosters: the school or team site',
            'History: the record book or media guide',
            'Season facts: the conference or state association',
          ],
        },
      },
      { say: 'A media guide is a book a team prints each season with rosters, bios and records. Start there, but check big facts against the stats.' },
      { say: 'Different sources have different jobs. A scorer counts, a coach explains, and an office arranges. Know which one you are asking for what.' },
      { say: 'Most colleges and pro teams have a sports information office. Its staff gives reporters stats, arranges interviews and runs the press box.' },
      { say: 'That office works for the team. It is useful and often friendly, but not neutral. Use it for access and numbers, and report the rest yourself.' },
      {
        say: 'To cover a game from the press box, you usually ask for a credential, a pass that gets you in. Ask early, and say who you write for.',
        board: {
          title: 'A credential request says',
          lines: [
            'Who you are and the outlet you write for',
            'Which game, date and what you plan to cover',
            'What you need: a seat, stats, postgame access',
            'How to reach you, and thanks',
          ],
        },
      },
      { say: 'If you are an independent writer, be honest about it. Offices decide by their own rules, and many have a policy for student papers and bloggers.' },
      { say: 'Once inside, follow the rules. Stay clear of the broadcast crews, do not cheer, and use only media areas. Break a rule and the pass may be gone.' },
      {
        check: {
          ask: 'You want to cover a college game for your student paper. What do you send to the sports information office?',
          replies: [
            'A request that says who you are, your outlet, the game and what access you need',
            'A demand to be let in because you are a reporter',
            'Nothing. You just walk to the press box.',
          ],
          right: 0,
          why: 'A clear, polite request with the details they need is how credentials are handled. A demand or an uninvited arrival loses the office’s help.',
        },
      },
      {
        lab: {
          title: 'Check a press release against the record book',
          at: 2,
          intro: 'Come to the stats board. The athletic office sent a release with a big claim. Hana has the record book open. Let us test the claim.',
          steps: [
            {
              do: 'Read the press release',
              see: 'The release says: "Senior Dana Ortiz’s 31-yarder makes her the school’s all-time leading scorer." You would like to use the line.',
            },
            {
              do: 'Decide what to do with the claim',
              ask: 'What is your next step?',
              replies: [
                'Copy it, since it came from the school',
                'Check it against the record book and the official stats',
                'Delete it, since press releases are always wrong',
              ],
              right: 1,
              why: 'The school may be right, but a release is a claim. Verify it against the official record before it runs under your name.',
            },
            {
              do: 'Look in the record book',
              see: 'Hana finds the page. The record is 214 career points, held by a player from 2008. Ortiz has 211 after Friday. She is three points short, so the release is wrong.',
            },
            {
              do: 'Choose how to report it',
              ask: 'What is the right way to use what you found?',
              replies: [
                'Write that Ortiz is the all-time scorer, since the school said so',
                'Write that Ortiz has 211 career points, three short of the school record of 214',
                'Leave out scoring records from now on',
              ],
              right: 1,
              why: 'The record book gives the true numbers. Report what you verified, and ask the office about the error for the next release.',
            },
          ],
          record: 'In your own words: why check a press release even when it comes from the team?',
          after: 'The office was glad to correct it. Good reporters make good offices better.',
        },
      },
      {
        say: 'Records of public schools and universities can often be requested by law, but states differ. Ask your editor and check your state’s law.',
        board: {
          title: 'Public records, in short',
          lines: [
            'Public bodies often must release certain records',
            'Rules and deadlines differ by state',
            'Ask your editor before you file a request',
            'Put the request in writing and keep a copy',
          ],
        },
      },
      { say: 'Thank the people who help you, and be on time. Reporters who are reliable and polite get their calls returned, and that is half of access.' },
      { say: 'Keep a source log, a list of every person you have talked to, their role and how to reach them. A good log is how you find someone again in a crunch.' },
      {
        check: {
          ask: 'A team’s press release says its quarterback is "the best in the conference." How should you handle it?',
          replies: [
            'Print it as a fact since the team said so',
            'Treat it as opinion, check the stats, and attribute it if you use it',
            'Ignore the quarterback from now on',
          ],
          right: 1,
          why: '"Best" is an opinion from a team that wants publicity. Use verified stats if you make the case, and attribute any claim you quote.',
        },
      },
      {
        note: {
          prompt: 'Name one record or stat you could check in a source this week, and which official source you would use.',
          example: 'A claim that our school’s team has won 12 straight: I would check the league’s standings archive and the school’s record book.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the credential request',
          kind: 'write',
          prompt: 'Write the email to the sports information office in three to five sentences. You are Jordan Lee of the Ridgeview Review, the student paper. You want a media credential for Saturday’s 1 p.m. football game and a postgame talk with the coach.',
          starter: 'Hey, let me in to the game.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Says who you are (Jordan Lee)', uses: 'Jordan' },
            { name: 'Names the outlet (Ridgeview Review)', uses: 'Ridgeview Review' },
            { name: 'Names the game, Saturday, 1 p.m.', uses: 'Saturday' },
            { name: 'Asks for a credential', uses: 'credential|press pass|media pass', flags: 'i' },
            { name: 'Asks for the postgame coach interview', uses: 'coach', flags: 'i' },
          ],
          hints: [
            'Open with who you are and the paper you write for.',
            'Then say which game, what you are asking for, and how they can reach you.',
          ],
          solution: 'My name is Jordan Lee, and I write for the Ridgeview Review, our student paper. I would like to request a media credential for Saturday’s 1 p.m. football game. I would also like a few minutes with the coach after the game. You can reach me at this email, and thank you for your time.',
          review: 'A polite, specific request that says who Jordan is, names the Ridgeview Review, asks for a credential for Saturday’s game and a postgame talk with the coach, and thanks the office.',
          after: 'Clear, short and polite. Offices remember the reporters who ask this way.',
        },
      },
    ],
    recap: [
      'Official facts live in the official stats, rosters and record books. A media guide is a starting point to check, not the last word.',
      'The sports information office gives access and numbers but works for the team. Use it, and do your own reporting.',
      'Ask for a credential early, say who you are and what you need, and follow the press-box rules once you are in.',
      'A press release is a claim to verify, not a fact to copy. Keep a source log so you can find people again.',
    ],
    words: [
      { term: 'credential', means: 'a pass that lets a reporter into a press box or event' },
      { term: 'media guide', means: 'a book a team prints with its rosters, bios and records' },
      { term: 'press release', means: 'a statement a team or school sends out to promote its view' },
      { term: 'sports information office', means: 'the team staff who gives reporters stats, access and interviews' },
      { term: 'source log', means: 'a list of people you have interviewed and how to reach them' },
    ],
    homework: {
      deed: 'Verify a team’s claim against official records and log your sources',
      how: '1. Find a real claim from a team, school or athlete, such as a streak, a record or a ranking, on their site or in a release. 2. Find the official source for that claim: the league stats page, conference records, or the school’s record book. 3. Write whether it is confirmed, wrong or unconfirmed, and give the figures. 4. Start a source log with at least three names, their roles and how to reach each.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'smb201-12',
    title: 'Hard calls: minors, rumors, accusations and AI',
    minutes: 14,
    goals: [
      'Decide what to publish when a rumor, an injury or an accusation arrives',
      'Handle coverage of young athletes with care and your outlet’s policy',
      'Use sources, social media and AI tools without compromising accuracy',
    ],
    steps: [
      {
        say: 'This is the part of the job that never gets easy. Sooner or later you will hold a story that could hurt someone. Today we practice the decisions.',
        board: {
          title: 'SMB 201 · Lesson 12: Hard calls',
          lines: [
            'A rumor or an accusation: what can you publish?',
            'Young athletes and injuries: care and policy',
            'Anonymous sources and social media',
            'AI tools: where they help and where they do not',
          ],
        },
      },
      { say: 'Here is your case. Late Thursday a parent texts you: the starting quarterback, Jamal Price, was suspended for something he did. She will not say what.' },
      {
        say: 'What do you have? A rumor from one source who will not say what happened. That is a lead to report. It is not a story to publish.',
        board: {
          title: 'From rumor to story',
          lines: [
            'One unconfirmed source is a tip, not a fact',
            'Ask the school and the coach for comment',
            'Confirm with someone who has direct knowledge',
            'Publish only what you can prove and stand behind',
          ],
        },
      },
      { say: 'Call the coach and the athletic director. Say what you heard and ask for a response. They may confirm, decline or explain. Each tells you something.' },
      {
        say: 'If they will only say "Price is out Friday for a team matter," then that is what you can publish. You cannot fill in the gap with what you suspect.',
        board: {
          title: 'Report only what is confirmed',
          lines: [
            'OK: "Price will miss Friday, Coach Reyes said."',
            'OK: "Reyes cited a team matter and declined details."',
            'Not OK: guessing the reason, even as a question',
            'Not OK: quoting an unnamed parent about misconduct',
          ],
        },
      },
      { say: 'A false claim that harms someone’s reputation can be defamation. Truth is generally a defense, but only truth you can prove. Ask your editor early.' },
      {
        check: {
          ask: 'A parent texts that a player was suspended for a serious reason, but will not say more. What can you publish?',
          replies: [
            'The suspension and the serious reason, citing the parent',
            'Nothing until you confirm with the school or coach, and then only what they confirm',
            'The rumor, with "reportedly" in the first line',
          ],
          right: 1,
          why: 'One source is not proof, and "reportedly" does not make a claim safe. Confirm, and publish only what the people who know will stand behind.',
        },
      },
      { say: 'When you do not know, ask your editor before you publish, not after. A five-minute call costs nothing compared with a wrong story.' },
      { say: 'Young athletes need extra care. A name in a box score is routine. A name in a discipline or legal story is another decision, so ask your editor.' },
      { say: 'Injuries work the same way. Report what the coach or the team confirms. Do not diagnose, and do not post a photo of a hurt kid on the ground.' },
      {
        lab: {
          title: 'Decide what runs',
          at: 1,
          intro: 'Come to the broadcast desk. Leroy has Thursday’s calls queued, and we will walk through what you can and cannot publish.',
          steps: [
            {
              do: 'Hear Reyes’s call',
              see: 'Reyes: "Jamal will not play Friday. It is a team matter and I will not go into it. We will see him after that." Leroy marks the clip.',
            },
            {
              do: 'Choose your sentence',
              ask: 'Which sentence is safest and fair?',
              replies: [
                'Price was suspended for breaking team rules.',
                'Price will not play Friday for what Reyes called a team matter. Reyes declined details.',
                'Price is in trouble, sources say.',
              ],
              right: 1,
              why: 'It reports only what Reyes confirmed, in his words. The others state or imply what you have not confirmed.',
            },
            {
              do: 'Hear a second tip',
              see: 'A fan’s social post claims "Price was caught with something." No names, no proof. A friend of yours says "I heard that too."',
            },
            {
              do: 'Decide what to do with the post',
              ask: 'What do you do?',
              replies: [
                'Publish it, since two people said it',
                'Do not publish it. Keep reporting, and ask the school directly',
                'Share it quietly with your readers on your own account',
              ],
              right: 1,
              why: 'Two people repeating a rumor is still a rumor. Sharing it on your own account is publishing, and your name is on it too.',
            },
          ],
          record: 'In your own words: what is the difference between a lead and a story?',
          after: 'You wrote down what you know and what you do not. That is the discipline of the job.',
        },
      },
      {
        say: 'Anonymous sources are a last resort. Many outlets let you use one only with an editor’s approval and a strong reason, such as fear of retaliation.',
        board: {
          title: 'Anonymous sources',
          lines: [
            'Ask for an on-record source first',
            'Get your editor’s approval before you promise anonymity',
            'Be sure the source has direct knowledge',
            'Check the claim with a second, independent source',
          ],
        },
      },
      { say: 'Your social posts count as publishing. A post that shares a rumor or mocks an athlete reflects on you and your outlet. Follow its policy.' },
      {
        say: 'AI tools can help with transcripts and brainstorming, but check everything. They can invent facts, names and quotes that sound real.',
        board: {
          title: 'Using AI tools responsibly',
          lines: [
            'Never publish a quote you did not hear or read',
            'Check every name, number and date in the source',
            'Follow your outlet’s policy and disclose when it asks',
            'You are responsible for every word that runs',
          ],
        },
      },
      {
        check: {
          ask: 'An AI tool summarizes a coach’s interview and includes a line you do not remember. What do you do?',
          replies: [
            'Use it, because the tool is usually right',
            'Check it against your recording and notes, and use it only if the coach said it',
            'Use it with "according to AI" in the story',
          ],
          right: 1,
          why: 'An AI tool can invent a quote that sounds right. Only your notes or the recording can confirm what was said, and you answer for every word.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you decide whether a tip is ready to publish?',
          look: ['confirm', 'source', 'direct', 'comment', 'editor', 'proof'],
          model: 'I confirm it with someone who knows directly, get comment from the people involved, publish only what I can prove, and ask my editor before anything risky.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write only what is confirmed',
          kind: 'write',
          prompt: 'Write two or three sentences for the story. Confirmed: quarterback Jamal Price will not play Friday; Coach Reyes called it "a team matter" and declined details. Not confirmed: why. Write only what is confirmed, with no guesses.',
          starter: 'Jamal Price was suspended for breaking team rules, sources say.',
          tests: [
            { name: 'Two or three sentences', sentences: [2, 3] },
            { name: 'Names Price and Reyes', uses: 'Price[\\s\\S]*Reyes|Reyes[\\s\\S]*Price' },
            { name: 'Says Price will not play Friday', uses: '(not|miss|sit|out)[\\s\\S]*Friday|Friday[\\s\\S]*(not|miss|sit|out)', flags: 'i' },
            { name: 'Quotes the words team matter', uses: 'team matter', flags: 'i' },
            { name: 'Says Reyes declined details', uses: 'declined|would not|did not say|did not give', flags: 'i' },
            { name: 'No guesses (suspended, sources say, reportedly, caught, broke)', lacks: '\\b(suspended|suspension|reportedly|sources say|caught|broke|rumor)\\b', flags: 'i' },
          ],
          hints: [
            'Say what Reyes confirmed: Price will not play Friday, and why he called it.',
            'Then say what he declined to give, and stop. Do not guess the reason.',
          ],
          solution: 'Quarterback Jamal Price will not play Friday, Coach Reyes said. Reyes called it a team matter and declined to give details.',
          review: 'Two or three plain sentences with only confirmed facts: Price out Friday, Reyes’s words "team matter" and that he declined details, with no guess about the reason and no word like suspended or reportedly.',
          after: 'Short, true and fair. That is a story you can stand behind on Monday.',
        },
      },
    ],
    recap: [
      'One source is a lead, not a story. Get comment from the school and coach, confirm with someone who knows, and publish only what is confirmed.',
      'Do not fill gaps with guesses. A false claim that harms someone’s reputation can be defamation, so ask your editor early.',
      'Use extra care with young athletes and injuries: report what the team confirms and follow your outlet’s policy on names. Do not diagnose.',
      'Anonymous sources need an editor’s approval. Your social posts count as publishing. Check anything an AI tool gives you against your notes.',
    ],
    words: [
      { term: 'lead', means: 'a tip that may become a story once you confirm it' },
      { term: 'defamation', means: 'publishing a false statement that harms someone’s reputation' },
      { term: 'anonymous source', means: 'a person who gives information but is not named' },
      { term: 'retaliation', means: 'punishment for speaking up' },
      { term: 'disclose', means: 'to tell readers about a tie or a tool that could affect your reporting' },
    ],
    homework: {
      deed: 'Write a policy sheet for hard calls and test it on one real case',
      how: '1. Look up the ethics code of a real news group, such as the Society of Professional Journalists, and your school paper’s or a local outlet’s policy if it has one online. 2. Write a one-page sheet: how you will treat rumors, minors, injuries, anonymous sources, social posts and AI tools. 3. Apply it to one real or made-up case, such as a rumor about a player, and write what you would publish and what you would not. 4. Save the sheet.',
      link: 'https://www.spj.org/ethicscode.asp',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'smb201-13',
    title: 'Your project: plan a profile of a local sports person',
    minutes: 13,
    goals: [
      'Choose a real subject you can reach and a story worth about 800 words',
      'Write a one-sentence promise of what the story is about',
      'Ask your subject for their time and plan the reporting in four sittings',
    ],
    steps: [
      {
        say: 'For the last four lessons you build one real piece of reporting and keep it: an 800-word profile of a local sports person. Today we plan it.',
        board: {
          title: 'SMB 201 · Lesson 13: Plan the profile',
          lines: [
            'Choose a subject you can reach this month',
            'Write the story’s one-sentence promise',
            'Ask permission and set the ground rules',
            'Plan the reporting: scene, voices, documents, dates',
          ],
        },
      },
      {
        say: 'The project runs in four sittings. This lesson you plan, next you report, then you draft and check, and last you finish and show the piece.',
        board: {
          title: 'The four sittings',
          lines: [
            '13 Plan: subject, promise, permission, schedule',
            '14 Report: watch, interview, collect, log',
            '15 Draft and check: write, verify, cut, improve',
            '16 Finish and show: publish, portfolio, résumé',
          ],
        },
      },
      { say: 'The first choice is the subject. The best ones are close to you and rarely written about: a long-time coach, a referee, a volunteer, a team manager.' },
      {
        say: 'Test each candidate on four questions. If you cannot answer yes to all four, pick someone else. A good story with no access is no project.',
        board: {
          title: 'Is this a good subject?',
          lines: [
            'Will they say yes, and can you reach them this month?',
            'Can you watch them in action, in person?',
            'Are there two or three others who know them?',
            'Is there a reason to tell it now?',
          ],
        },
      },
      { say: 'Choose someone safe to approach. A public figure or a volunteer is fine. If your subject is under 18, you need a parent’s and the coach’s okay first.' },
      {
        say: 'Next, the promise: one sentence that says what the story is about, with a person in it. It keeps you from collecting everything.',
        board: {
          title: 'The one-sentence promise',
          lines: [
            'Weak: "A story about a swim coach."',
            'Strong: "Alma Torres has coached free swim lessons for',
            '41 years, and her pool may close this summer."',
            'Person, what she does, why now',
          ],
        },
      },
      { say: 'Be honest about your purpose. Tell people you are a writer working on a profile, even if it is only for practice. Never pretend to be anyone else.' },
      { say: 'The promise can change after you report. That is fine. But write it first, because it tells you which questions to ask and which scenes to watch.' },
      {
        check: {
          ask: 'Which is the best one-sentence promise for a profile?',
          replies: [
            'A story about a coach who works hard.',
            'Everyone loves Coach Torres and her swimmers.',
            'Alma Torres has taught free swim lessons for 41 years, and her pool may close this summer.',
          ],
          right: 2,
          why: 'It has a person, what she does and a reason now, all checkable. The others are vague or opinion.',
        },
      },
      { say: 'Now ask permission. Tell your subject who you are, what the story is, how long you need, and that you will check facts but keep the story.' },
      {
        lab: {
          title: 'Choose a subject and shape the promise',
          at: 0,
          intro: 'Come to the demonstration table. Three index cards, three possible subjects. Let us find which one is a project and which is a dead end.',
          steps: [
            {
              do: 'Read the three cards',
              see: 'Card A: Alma Torres, 58, free swim lessons, 41 years, pool may close. Card B: a famous pro player you cannot reach. Card C: a coach who does not want to be written about.',
            },
            {
              do: 'Pick the subject',
              ask: 'Which card is the best project?',
              replies: [
                'Card B, because he is famous',
                'Card A, because she is reachable, watchable and has a reason now',
                'Card C, because it is a challenge',
              ],
              right: 1,
              why: 'Access is the first test. Alma is close, watchable and the pool’s possible closing gives the story a reason to run now.',
            },
            {
              do: 'Read the possible promises',
              see: 'Promise 1: "A story about Alma." Promise 2: "Alma Torres has taught free swim lessons for 41 years, and her pool may close this summer."',
            },
            {
              do: 'Choose the working promise',
              ask: 'Which promise should guide your reporting?',
              replies: [
                'Promise 1, since it is open to anything',
                'Promise 2, since it names the person, the work and why now',
                'Neither, since you should not write one yet',
              ],
              right: 1,
              why: 'A specific promise tells you what to ask and watch for. You may change it after reporting, but start with one.',
            },
          ],
          record: 'In your own words: what makes a subject a project and not a dead end?',
          after: 'Access plus a reason now. That is what turns a nice idea into a story you can finish.',
        },
      },
      { say: 'Plan the reporting: at least one scene to witness, three voices including the subject, and one document, such as a schedule or a clipping.' },
      {
        say: 'Then put dates on it. Four sittings means four deadlines. Write them down, and give your reporting visit a real day and time.',
        board: {
          title: 'Your reporting plan',
          lines: [
            'One scene to watch: a practice, a game, a class',
            'Three voices: the subject plus two who know her',
            'One document: a schedule, a record or an article',
            'Dates: report, draft, check, finish',
          ],
        },
      },
      { say: 'Start your fact log today: each fact you will use, where it came from and whether you have confirmed it. We use it again in lesson 15.' },
      {
        check: {
          ask: 'Your subject agrees to be interviewed, then asks to approve the story first. What do you say?',
          replies: [
            'Yes, send the draft and take their changes',
            'The story is mine, but I will check facts and quotes with you before it runs',
            'Cancel the project',
          ],
          right: 1,
          why: 'You keep control and you stay accurate. Handing over the draft makes the story theirs, but checking facts makes it better.',
        },
      },
      {
        note: {
          prompt: 'Write the name of your subject and your one-sentence promise for the story.',
          example: 'Subject: Mr. Dale, the school’s bus driver and part-time umpire. Promise: "Dale Wright has called Little League games for 30 years, and this is his last."',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Ask your subject for their time',
          kind: 'write',
          prompt: 'Write the message to Alma Torres in four to six sentences. Say who you are, that you would like to write a profile, ask to watch a practice and talk for 30 minutes, and say you will check facts with her but the story is yours.',
          starter: 'Hi, I want to write about you. Can I do an interview?',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Names Alma or Torres', uses: 'Alma|Torres' },
            { name: 'Says it is a profile or a story', uses: 'profile|story', flags: 'i' },
            { name: 'Asks to watch a practice or lesson', uses: 'practice|lesson|watch|observe', flags: 'i' },
            { name: 'Offers to check facts', uses: 'fact|check|confirm|verify', flags: 'i' },
          ],
          hints: [
            'First say who you are and what you want to write.',
            'Then ask for what you need: to watch a practice and 30 minutes to talk, and say how you will check facts.',
          ],
          solution: 'Dear Ms. Torres, my name is Sam Rivera and I am writing a profile of local sports people for my school paper. I would like to write about you and your free swim lessons. Could I watch a practice and talk with you for about 30 minutes this week? I will check facts and quotes with you before it runs, though the story will be my own. Thank you very much for considering it.',
          review: 'A polite message to Alma Torres that says who the writer is, asks to write a profile, to watch a practice and talk for 30 minutes, and offers to check facts while keeping the story independent.',
          after: 'Clear and respectful. Most people say yes to a reporter who asks well.',
        },
      },
    ],
    recap: [
      'Choose a subject you can reach and watch, with others who know them and a reason to run it now. If they are under 18, get a parent’s and coach’s okay.',
      'Write a one-sentence promise: a person, what they do and why now. It guides your questions, and you may change it after you report.',
      'Ask permission in writing: who you are, what the story is, how long you need, and that you will check facts but the story stays yours.',
      'Plan one scene, three voices and one document, put dates on four sittings, and start a fact log today.',
    ],
    words: [
      { term: 'profile', means: 'a feature that paints a portrait of one person' },
      { term: 'promise', means: 'one sentence saying what a story is about and why it matters now' },
      { term: 'access', means: 'the ability to reach and watch your subject and their world' },
      { term: 'fact log', means: 'a list of each fact in a story with its source and whether it is confirmed' },
      { term: 'on the record', means: 'words you may quote and name the speaker for' },
    ],
    homework: {
      deed: 'Project, step 1: choose a subject, write the promise and ask them',
      how: '1. Choose a coach, referee, volunteer or athlete you can reach and watch this month. 2. Write your one-sentence promise. 3. Send your subject a message asking to watch them in action and talk for 30 minutes, and to check facts with them. If they are under 18, ask a parent and the coach first. 4. List one scene, three voices and one document you will use. 5. Write four dates, one for each sitting, and start a fact log in a document.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'smb201-14',
    title: 'Your project: report the profile',
    minutes: 14,
    goals: [
      'Observe a scene and collect details that show a person',
      'Run an interview that moves from warm-up to the story to the hard question',
      'Keep notes and a fact log you can trust while you draft',
    ],
    steps: [
      {
        say: 'Today is the reporting. Your subject said yes, and now you collect what the story is made of. A profile is built in the notebook, not at the keyboard.',
        board: {
          title: 'SMB 201 · Lesson 14: Report the profile',
          lines: [
            'Watch first: a scene with real details',
            'Interview: warm-up, story, hard question, closer',
            'Two more voices and one document',
            'Notes and a fact log, written up the same day',
          ],
        },
      },
      { say: 'Arrive early and watch before you talk. Sit where you can see and hear without getting in the way, and just take notes for the first twenty minutes.' },
      {
        say: 'What do you look for? The five senses, objects, gestures and small habits. Aim for ten details you could never get from a résumé.',
        board: {
          title: 'What to notice',
          lines: [
            'Sights, sounds, smells: the chlorine, the whistle',
            'Objects: what she carries and wears',
            'Gestures and habits: what she does without thinking',
            'What others do around her, and what they say',
          ],
        },
      },
      { say: 'Write what you see, not what you conclude. "Hands a towel to a swimmer before she asks" is a detail. "She is caring" is your conclusion.' },
      {
        check: {
          ask: 'Which note is a useful detail rather than a conclusion?',
          replies: [
            'Alma is a dedicated, caring coach.',
            'Alma writes each swimmer’s time on her forearm in marker.',
            'Everyone seems to like her.',
          ],
          right: 1,
          why: 'It is something you can see and use in a scene. The other two are conclusions with nothing behind them.',
        },
      },
      {
        say: 'Now the interview, in four parts. Warm up with easy questions, move to the story, ask the hard question, and close by asking who else to talk to.',
        board: {
          title: 'The four parts of the interview',
          lines: [
            'Warm-up: how she got started, an easy first answer',
            'The story: moments, turning points, specifics',
            'The hard question: asked fairly, near the end',
            'The closer: "Who else should I talk to?"',
          ],
        },
      },
      { say: 'Keep your eyes off your phone unless it is recording. People say more to someone who is listening than to someone who is typing.' },
      { say: 'Ask for stories, not summaries. "Tell me about the first day you taught here" gets a scene. "What is your coaching philosophy?" gets a speech.' },
      { say: 'Save the hard question for later, when you have built trust. Ask it plainly and fairly, as in Lesson 6, then wait for the answer.' },
      {
        lab: {
          title: 'Sort raw notes into a profile’s parts',
          at: 1,
          intro: 'Come to the broadcast desk. Leroy has typed up one reporter’s raw notes from a morning at the pool. Let us sort what is useful from what is not.',
          steps: [
            {
              do: 'Read the raw notes',
              see: '5:30 a.m., pool smells of chlorine. Faded blue windbreaker, whistle on red lanyard. Hands a swimmer a towel before she asks. Writes times on her forearm in marker. 41 years coaching.',
            },
            {
              do: 'Choose the best scene detail',
              ask: 'Which detail would you build the opening around?',
              replies: [
                '41 years coaching',
                'She writes each swimmer’s time on her forearm in marker',
                'She is a very good teacher',
              ],
              right: 1,
              why: 'It is a vivid, visible habit that shows her care without saying it. The 41 years is a fact for the nut graf, and the third is opinion.',
            },
            {
              do: 'Sort one more item',
              see: 'You find a line in your notes: "Someone said the pool might close in June." No name, no date, no source.',
            },
            {
              do: 'Decide what to do with that line',
              ask: 'What is the right next step?',
              replies: [
                'Use it in the nut graf as it is',
                'Treat it as a lead: ask the pool’s manager or city for confirmation before using it',
                'Delete it forever',
              ],
              right: 1,
              why: 'It is the reason the story runs now, so it must be solid. Confirm it with someone who knows, and mark it unconfirmed in the log until you do.',
            },
          ],
          record: 'In your own words: which of your own notes are details, which are facts to confirm and which are only conclusions?',
          after: 'Detail, fact, lead and conclusion. Knowing which is which keeps the draft honest.',
        },
      },
      {
        say: 'Get two more voices. Talk to someone who knows her well and someone who sees her from a distance. Ask each for one specific moment, not praise.',
        board: {
          title: 'Other voices and documents',
          lines: [
            'A close voice: a swimmer, a parent, a co-coach',
            'A distant voice: a pool manager, a rival, a neighbor',
            'Ask each for one moment, not a compliment',
            'A document: a schedule, a record, a news clipping',
          ],
        },
      },
      { say: 'Say thank you before you leave, and ask how best to reach them for a quick fact check. You will almost always have one more question.' },
      { say: 'Ask everyone the closing question, "Is there anything I should have asked?" People often save the best thing for the end of the conversation.' },
      {
        say: 'Write up your notes the same day. Mark each piece: scene, quote, fact or lead. Then add every fact and its source to your fact log.',
        board: {
          title: 'The fact log',
          lines: [
            'Fact: Alma Torres has coached 41 years',
            'Source: Alma, and the city pool’s staff records',
            'Status: confirmed twice',
            'Fact: the pool may close. Source: not yet. Unconfirmed.',
          ],
        },
      },
      {
        check: {
          ask: 'After your visit you realize you never asked a swimmer’s parent for their view. What do you do?',
          replies: [
            'Skip it, since Alma was enough',
            'Ask a parent for one specific moment, in a short call or message, before you draft',
            'Make up what a parent might say',
          ],
          right: 1,
          why: 'A second voice makes the piece fair and solid. A short call fills the gap, and inventing a voice is the worst thing a reporter can do.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you tell a detail, a fact and a lead apart in your notes?',
          look: ['detail', 'fact', 'lead', 'confirm', 'source', 'conclusion'],
          model: 'A detail is something I saw or heard that shows a person. A fact is checkable and I note its source. A lead is something I heard but have not confirmed, so I check it before I use it.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Turn raw notes into a scene',
          kind: 'write',
          prompt: 'Use these notes: Alma Torres, 5:30 a.m., chlorine smell, faded blue windbreaker, whistle on a red lanyard, hands a swimmer a towel before she asks, writes times on her forearm in marker. Write a scene of three to five sentences with no praise words.',
          starter: 'Alma Torres is a wonderful, dedicated coach who loves her swimmers.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Between 30 and 100 words', words: [30, 100] },
            { name: 'Names Alma or Torres', uses: 'Alma|Torres' },
            { name: 'Uses at least two details from the notes', count: 'windbreaker|whistle|lanyard|towel|marker|forearm|chlorine|5:30', min: 2, flags: 'i' },
            { name: 'Gives a sense detail (smell, sound, sight)', uses: 'chlorine|smell|whistle|echo|cold|dark', flags: 'i' },
            { name: 'No praise words (wonderful, dedicated, amazing, caring, loves)', lacks: '\\b(wonderful|dedicated|amazing|incredible|caring|loves|inspiring|beloved)\\b', flags: 'i' },
          ],
          hints: [
            'Open with the time and a smell or a sound, then show her doing something.',
            'Use the towel and the marker. Let the reader decide what they mean.',
          ],
          solution: 'At 5:30 a.m., the pool smells of chlorine and the only sound is Alma Torres’s whistle on its red lanyard. In a faded blue windbreaker, she hands a swimmer a towel before the girl has asked for one. Then she uncaps a marker and writes the girl’s time on her own forearm.',
          review: 'A scene of three to five sentences built from concrete details in the notes (the time, chlorine, whistle, towel, marker), with no praise words and no invention beyond the notes.',
          after: 'Details do the praising, and the reader does the concluding.',
        },
      },
    ],
    recap: [
      'Watch before you talk. Write what you see and hear, such as a whistle on a red lanyard, and keep your conclusions out of the notes.',
      'Run the interview in four parts: warm-up, the story, the hard question and the closer. Ask for specific moments, not speeches.',
      'Get two more voices and one document. Ask each person for one specific moment and what you should have asked.',
      'Write up your notes the same day, mark each piece as scene, quote, fact or lead, and put every fact and its source in the log.',
    ],
    words: [
      { term: 'detail', means: 'a specific thing you saw or heard that shows what a person is like' },
      { term: 'lead', means: 'a tip that must be confirmed before it can be used' },
      { term: 'raw notes', means: 'your notes as taken, before they are sorted or written up' },
      { term: 'closer', means: 'the last question of an interview, asking who else to talk to or what you missed' },
      { term: 'second voice', means: 'a source other than your subject who adds a view or a fact' },
    ],
    homework: {
      deed: 'Project, step 2: watch, interview and collect your material',
      how: '1. With their okay and the organizer’s, watch your subject in action for 20 to 30 minutes and write at least ten details you saw or heard. 2. Interview them in four parts: warm-up, the story, one fair hard question, and the closer. Use a recording only with their okay, and take notes by hand too. 3. Talk to at least two other people and ask each for one specific moment. 4. Find one document that backs a fact. 5. The same day, mark your notes scene, quote, fact or lead and add every fact and its source to your fact log.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'smb201-15',
    title: 'Your project: draft, check and improve',
    minutes: 14,
    goals: [
      'Draft the profile from your notes in the shape of a feature',
      'Verify every fact and quote against your log and sources',
      'Improve the draft with a cold reader, a cut and a stronger ending',
    ],
    steps: [
      {
        say: 'You have your material. Now you write, then you check, then you make it better. Each is a separate job, done in this order.',
        board: {
          title: 'SMB 201 · Lesson 15: Draft and check',
          lines: [
            'Draft: scene, nut graf, story, voices, ending',
            'Check: every fact and quote against the log',
            'Test: a cold reader tells you what it is about',
            'Cut and fix: tighter, fairer, with a better ending',
          ],
        },
      },
      { say: 'Reread your promise and your notes before you write. Then draft fast, without stopping to polish. A rough whole draft beats a polished half.' },
      {
        say: 'Use the shape from Lessons 3 and 7. Open with a scene, then the nut graf, then background, turning points and voices, and end with an image.',
        board: {
          title: 'The shape of your draft (about 800 words)',
          lines: [
            'Scene (80 words): the detail that pulls us in',
            'Nut graf (60 words): what and why now',
            'Background and turning points, with quotes (600 words)',
            'Ending (60 words): an image or a return to the scene',
          ],
        },
      },
      { say: 'Do not fix facts while drafting. If you cannot recall a number, put brackets, like [41 years?], and keep writing. You check in a moment.' },
      { say: 'Take a break between drafting and checking, even ten minutes. A rested reader finds errors that a tired writer reads straight past.' },
      { say: 'Now check. Go through your draft one fact at a time, and for each one find its source in your fact log. If it is not there, it is not confirmed yet.' },
      {
        check: {
          ask: 'Your draft says the pool "has served 5,000 students." It is not in your fact log. What do you do?',
          replies: [
            'Keep it, since it sounds about right',
            'Find the source, such as the pool’s records or Alma, and confirm it or cut it',
            'Change it to "thousands of students" without checking',
          ],
          right: 1,
          why: 'Every number in the story needs a source you can name. If you cannot confirm it, cut it. A vaguer word is still an unchecked claim.',
        },
      },
      {
        lab: {
          title: 'Check a draft against the fact log',
          at: 2,
          intro: 'Come to the stats board. Hana pinned a reporter’s draft beside her fact log. Let us find which claims are confirmed and which are not.',
          steps: [
            {
              do: 'Read the draft sentence and the log',
              see: 'Draft: "Torres has taught swimming for 41 years, and in June the city will close the pool." Log: 41 years confirmed twice. Pool closing: "unconfirmed, a rumor."',
            },
            {
              do: 'Judge the two claims',
              ask: 'Which part of the sentence is safe to print?',
              replies: [
                'Both, because it is probably true',
                'The 41 years only, until the closing is confirmed',
                'Neither',
              ],
              right: 1,
              why: 'The first claim is confirmed twice. The second is a rumor in your own log, and a rumor cannot be printed as a fact.',
            },
            {
              do: 'Call the city and hear back',
              see: 'You call the parks office. A clerk says the council will vote on the pool’s budget on June 3, and the pool "may close if it fails." That is a confirmed fact, with a source.',
            },
            {
              do: 'Choose the safe sentence',
              ask: 'Which sentence is accurate?',
              replies: [
                'In June the city will close the pool.',
                'The city council votes June 3 on a budget that could close the pool.',
                'The pool is closing, officials say.',
              ],
              right: 1,
              why: 'It reports exactly what the clerk confirmed: a vote and a possibility. The others turn a possibility into a certainty.',
            },
          ],
          record: 'In your own words: what changes in a sentence when a rumor becomes a confirmed fact?',
          after: 'Now the nut graf has a date and a source. That is a reason to run it now.',
        },
      },
      {
        say: 'Check every quote against your recording or notes, word for word. Then check names, titles, dates and numbers against a source, not memory.',
        board: {
          title: 'The checking pass',
          lines: [
            'Every number, date and name: find it in the log',
            'Every quote: match it to the recording or notes',
            'Every claim of fact: a source you could name',
            'Call back for anything unconfirmed, or cut it',
          ],
        },
      },
      { say: 'You may call your subject to check facts and spellings. You may read back a quote to be sure it is right. You do not hand over the story for approval.' },
      {
        say: 'Now test it on a cold reader, a friend who knows nothing about it. Ask them two questions after: what is this about, and what stayed with you?',
        board: {
          title: 'The cold-reader test',
          lines: [
            'Give it to someone who has not heard of the subject',
            'Ask: "What is this story about, in one sentence?"',
            'Ask: "What stuck with you? Where did you get lost?"',
            'If they miss your promise, the draft is not clear yet',
          ],
        },
      },
      { say: 'Then cut a tenth of the words, mostly from the middle. Cut what repeats, what tells instead of shows, and what you love only for being hard to get.' },
      {
        check: {
          ask: 'Your cold reader says the story "is about a swim coach, I guess." What does that tell you?',
          replies: [
            'The reader is not paying attention',
            'The nut graf is not clear about what the story is about and why now',
            'The story is perfect',
          ],
          right: 1,
          why: 'If a reader cannot state your promise, the nut graf is not doing its job. Rewrite it so the person, the work and why now are plain.',
        },
      },
      { say: 'Read it aloud once more. Where you stumble or run out of breath, the sentence is too long or too tangled, so cut it in two.' },
      { say: 'Last, the ending. Return to your opening scene or end on a final image. Do not summarize or end on a quote that explains the story for the reader.' },
      {
        note: {
          prompt: 'What is the weakest part of your own draft, and what will you do to fix it in the next 30 minutes?',
          example: 'The middle repeats the same point three times. I will cut two of them and add a second voice.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write a stronger ending',
          kind: 'write',
          prompt: 'Your opening scene has Alma handing a swimmer a towel and writing her time on her forearm in marker. Write the ending in two or three sentences: return to those images and end on a note of what is at stake. Do not summarize or use praise words.',
          starter: 'In conclusion, Alma is a wonderful coach and that is why the pool matters so much.',
          tests: [
            { name: 'Two or three sentences', sentences: [2, 3] },
            { name: 'Between 25 and 70 words', words: [25, 70] },
            { name: 'Returns to the towel, marker or forearm', uses: 'towel|marker|forearm|whistle', flags: 'i' },
            { name: 'Mentions what is at stake (vote, June, pool, close)', uses: 'vote|June|close|council|budget|pool', flags: 'i' },
            { name: 'No summary phrases (in conclusion, all in all, that is why)', lacks: 'in conclusion|all in all|that is why|to sum up', flags: 'i' },
            { name: 'No praise words', lacks: '\\b(wonderful|dedicated|amazing|incredible|inspiring|beloved|caring)\\b', flags: 'i' },
          ],
          hints: [
            'Go back to one image from the opening: the towel, the marker, the whistle.',
            'Put the vote or the pool next to it, and stop before you explain it.',
          ],
          solution: 'On June 3, the council votes on the budget that could close the pool. At 5:30 the next morning, Alma Torres will still hand a swimmer a towel and write her time in marker, in case there is a next one.',
          review: 'An ending of two or three sentences that returns to an image from the opening (towel, marker, forearm, whistle) and the stakes (the council vote, the pool’s closing), with no summary and no praise.',
          after: 'The last image does what the summary would have done, and does it better.',
        },
      },
    ],
    recap: [
      'Draft fast in the feature shape: scene, nut graf, background and voices, and an ending that returns to an image. Bracket anything you must check.',
      'Check every fact against your log, every quote against your recording, and every name against a source. A claim with no source is cut or confirmed.',
      'You may call back to confirm facts and spellings, but you never hand over the story for approval.',
      'Test with a cold reader who should be able to state your promise, then cut about a tenth and end on an image, not a summary.',
    ],
    words: [
      { term: 'draft', means: 'a first full version of a story, written before it is polished' },
      { term: 'cold reader', means: 'someone who knows nothing about your story and reads it fresh' },
      { term: 'confirmed', means: 'checked with a source who knows, or an official record' },
      { term: 'unconfirmed', means: 'not yet checked, and not ready to publish as fact' },
      { term: 'cut', means: 'to remove words or passages to make a story tighter' },
    ],
    homework: {
      deed: 'Project, step 3: draft about 800 words, then check and revise it',
      how: '1. Write a full draft of about 800 words in one sitting: scene, nut graf, story with at least three voices, and an ending that returns to an image. Put brackets around anything unsure. 2. Check every fact against your fact log and every quote against your notes or recording. Call back for what is missing, or cut it. 3. Give the draft to one reader who does not know the subject and ask what it is about. 4. Cut about a tenth and fix the weak spots. Save the draft, the checked log and your notes on what the reader said.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'smb201-16',
    title: 'Your project: finish, publish and show your work',
    minutes: 13,
    goals: [
      'Give the story a final proofread, a headline and a place to be read',
      'Put the project on a résumé and in a portfolio in honest, specific words',
      'Tell the story of the project in an interview, and plan what to learn next',
    ],
    steps: [
      {
        say: 'Your story is checked and cut. The last sitting is about the finish: a proofread, a headline, a place to publish and a way to show what you did.',
        board: {
          title: 'SMB 201 · Lesson 16: Finish and show',
          lines: [
            'Proofread and write the headline',
            'Publish it where people can read it',
            'Résumé line and portfolio entry',
            'Tell the story in an interview, then learn more',
          ],
        },
      },
      {
        say: 'Start with a last proofread. Read it aloud and backward, check names against your log one more time, and read it on paper or a different screen.',
        board: {
          title: 'The final proofread',
          lines: [
            'Names, titles, numbers: one more check against the log',
            'Read it aloud, then read it backward sentence by sentence',
            'Check quotes, quotation marks and attributions',
            'Look at it on paper or another screen',
          ],
        },
      },
      { say: 'If an editor changes your story, learn from it. Keep the edited version beside your own, and notice what was cut and why.' },
      { say: 'Then the headline. It should say what the story is in plain words, with the person or the place in it. Cleverness is optional. Clarity is not.' },
      {
        say: 'Add a short summary line under it, a sentence that gives the promise. Many readers see only the headline and the summary, so make them count.',
        board: {
          title: 'Headline and summary',
          lines: [
            'Headline: "41 years of free swim lessons, and a vote',
            'that could end them"',
            'Summary: Alma Torres has led free lessons for 41 years.',
            'Plain, specific, true. No clickbait.',
          ],
        },
      },
      {
        check: {
          ask: 'Which headline is best for your profile of Alma Torres?',
          replies: [
            'You will not believe what this coach does at 5:30 a.m.',
            'A Great Coach and a Great Pool',
            'After 41 years of free swim lessons, a vote could close Alma Torres’s pool',
          ],
          right: 2,
          why: 'It names the person, the work, the years and the stakes, and every word is true. The others are teasers or opinion.',
        },
      },
      { say: 'Now publish it where people can read it: a school paper, a community newsletter, a club site or a blog. Ask the editor first.' },
      {
        say: 'Tell your subject once it runs, and send them the link. Thank everyone who helped. Be ready to fix an error fast, and add a clear correction note.',
        board: {
          title: 'Where it can run',
          lines: [
            'A school or community paper: send it as a pitch',
            'A club, team or league newsletter or website',
            'Your own blog or newsletter, with your name on it',
            'A shared document, with a link, as a last resort',
          ],
        },
      },
      {
        lab: {
          title: 'Build a résumé line from your project',
          at: 0,
          intro: 'Come to the demonstration table. A reporter wants to describe this very project on her résumé. Let us choose words an employer would believe.',
          steps: [
            {
              do: 'Read the first draft of the line',
              see: 'Draft: "Wrote a really great story about an amazing swim coach, and I am passionate about sports journalism."',
            },
            {
              do: 'Find the problem',
              ask: 'What is wrong with that line?',
              replies: [
                'It is too specific',
                'It uses opinion and no facts: no length, no sources, no outcome',
                'It does not mention swimming',
              ],
              right: 1,
              why: 'Employers want evidence: what you did, how much and what came of it. Words like great and passionate are claims anyone can make.',
            },
            {
              do: 'Read the improved line',
              see: 'Improved: "Reported and wrote an 820-word profile of a volunteer swim coach; interviewed four sources and verified 23 facts. Published in the Ridgeview Review."',
            },
            {
              do: 'Check what makes it work',
              ask: 'Which detail makes this line believable?',
              replies: [
                'The word "reported"',
                'The numbers, the sources and where it ran',
                'The adjective "volunteer"',
              ],
              right: 1,
              why: 'Numbers, sources and a named outlet are checkable. Make sure every number in your own line is true before you use it.',
            },
          ],
          record: 'In your own words: how do you turn something you did into a line an employer will believe?',
          after: 'Start with a strong verb, add numbers you can prove, and say where it ran.',
        },
      },
      { say: 'Start a portfolio, a short page or folder of your best work. For this project, keep the final story, a link and your one-sentence promise.' },
      { say: 'Be honest in everything you show. Credit the people who helped, claim only what you did, and never stretch a number to look better.' },
      { say: 'Choose quality over quantity. Three strong clips beat ten weak ones. Say who you wrote for, when, and your role, with the real link or a file.' },
      {
        say: 'In an interview someone will say, "Tell me about a story you reported." Answer in four parts: situation, what you did, the hard part, the result.',
        board: {
          title: 'Telling the story of your project',
          lines: [
            'Situation: a pool that might close, a coach of 41 years',
            'What I did: observed, interviewed four, logged facts',
            'The hard part: a rumor I had to confirm before printing',
            'The result: a story that ran, and what I learned',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence about your project is best on a résumé?',
          replies: [
            'Wrote some stories and learned a lot.',
            'Passionate storyteller with a gift for writing.',
            'Reported and wrote an 820-word profile; verified 23 facts; published in the school paper.',
          ],
          right: 2,
          why: 'It begins with a verb and gives numbers and an outlet. The others are vague or praise yourself. Use only figures that are true.',
        },
      },
      { say: 'What next? You have a real clip and a method. Keep a beat, pitch again, and go deeper into broadcasting, digital media or the numbers.' },
      {
        explain: {
          ask: 'In your own words: what did you learn from doing the profile that you could not learn from reading about it?',
          look: ['access', 'fact', 'log', 'cut', 'detail', 'source'],
          model: 'I learned that access takes asking, that a fact log keeps me honest, that details matter more than praise, and that cutting and checking take as long as writing.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write your résumé lines',
          kind: 'write',
          prompt: 'Write two résumé lines in two or three sentences about your profile project. Start each with a verb such as Reported, Wrote, Interviewed or Verified. Use numbers (words, sources, facts) and say where it ran. Invent nothing that is not true for you; for practice, use the numbers from the example.',
          starter: 'Passionate about sports writing and good at telling stories.',
          tests: [
            { name: 'Two or three sentences', sentences: [2, 3] },
            { name: 'Between 25 and 75 words', words: [25, 75] },
            { name: 'Starts a line with a strong verb', uses: '(^|\\n|\\. )(Reported|Wrote|Interviewed|Verified|Researched|Published|Edited)', flags: 'i' },
            { name: 'Contains numbers', count: '\\d+', min: 2 },
            { name: 'Says where it ran or who it was for', uses: 'published|ran in|appeared|school paper|newsletter|review|blog', flags: 'i' },
            { name: 'No empty claims (passionate, hard-working, great, amazing)', lacks: '\\b(passionate|hard-working|hardworking|great|amazing|gifted|talented|team player)\\b', flags: 'i' },
          ],
          hints: [
            'Start with Reported and wrote, and give the length and what it was about.',
            'Add a line with the sources interviewed, the facts verified and where it ran.',
          ],
          solution: 'Reported and wrote an 820-word profile of a volunteer swim coach for the school paper. Interviewed four sources and verified 23 facts against records and recordings before publication.',
          review: 'Two or three plain résumé sentences that begin with strong verbs, use numbers (length, sources, facts), say where it ran, and make no empty claims like passionate or great.',
          after: 'Facts in place of adjectives. That is how an employer hears you.',
        },
      },
    ],
    recap: [
      'Proofread last: names against the log, aloud and backward, quotes and attributions. Write a plain, true headline and a summary that gives the promise.',
      'Publish where people can read it, with the editor’s okay. Tell your subject, send the link, thank your sources and fix any error fast.',
      'On a résumé, start with a verb and give numbers you can prove and where it ran. Keep your best three clips and the promise in a portfolio.',
      'In an interview, tell the project as situation, what you did, the hard part and the result. Then keep a beat and learn more.',
    ],
    words: [
      { term: 'proofread', means: 'to read a finished piece for errors in spelling, names and facts' },
      { term: 'headline', means: 'the title of a story, which says in plain words what it is about' },
      { term: 'portfolio', means: 'a collection of your best work that you can show to others' },
      { term: 'clip', means: 'a published story, kept as an example of your work' },
      { term: 'résumé', means: 'a short document that lists your experience and skills for an employer' },
    ],
    homework: {
      deed: 'Project, step 4: proofread, publish and write your résumé line',
      how: '1. Do a final proofread: names against your fact log, read aloud and backward. 2. Write a plain headline and a one-sentence summary. 3. Publish it, or submit it to a real editor, such as a school or community paper, a club site or your own blog. Tell your subject first (and a parent, if they are under 18), then send them the link. 4. Write a résumé line with a verb, true numbers and where it ran. 5. Save the story, link and promise in a portfolio folder, and write the four-part answer to "Tell me about a story you reported."',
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
  {
    ask: 'A team wins 49-3, and the game was 7-3 at halftime. What should a reporter build the story around?',
    replies: [
      'A list of everything the losing team did wrong',
      'The long first half, then the final score',
      'The second-half stretch that turned a close game into a rout, with the numbers',
      'A prediction of the losing team’s season',
    ],
    right: 2,
    why: 'A blowout story is about the stretch that decided it. Fairness to the losing team and real numbers beat piling on.',
  },
  {
    ask: 'A coach answers your question with "We just take it one game at a time." What is the best next move?',
    replies: [
      'Ask, "What did you change in practice this week?"',
      'Quote it and move on',
      'Say it is a cliché and ask again',
      'End the interview',
    ],
    right: 0,
    why: 'A specific follow-up asks for a real detail without insulting him. Writing the cliché down gives readers nothing, and scolding ends the talk.',
  },
  {
    ask: 'A team scored 288 points in 9 games. Your story needs its average per game. What is it?',
    replies: [
      '29 points per game',
      '2,592 points per game',
      '297 points per game',
      '32 points per game',
    ],
    right: 3,
    why: 'An average is the total divided by the number of games: 288 ÷ 9 = 32. Check division by hand before a figure runs.',
  },
  {
    ask: 'A first draft of a profile opens: "Marcos Díaz is a dedicated, beloved coach who has led the team for 20 years." What is the best fix?',
    replies: [
      'Add "inspiring" to make the praise stronger',
      'Open with a scene that shows what he does, then explain why the story matters now',
      'Delete the 20 years',
      'Move the sentence to the end',
    ],
    right: 1,
    why: 'A scene shows the person at work, and a nut graf says why now. Adjectives of praise are opinion, and the end is too late for a nut graf.',
  },
  {
    ask: 'Your scoring log and the scorekeeper’s sheet disagree on which quarter a touchdown came in. What do you do?',
    replies: [
      'Use your log, since you watched the game',
      'Use the sheet without checking, because it is official',
      'Leave the quarter out and hope no one asks',
      'Check the clock and the play-by-play to find which record is wrong, then fix it',
    ],
    right: 3,
    why: 'Either record could be mistaken. The clock and the official play-by-play settle it, and you correct whichever is wrong before you file.',
  },
  {
    ask: 'Which pitch to an editor is most likely to get a yes?',
    replies: [
      'A scorekeeper’s 34 years at Eastside, as it moves to tablets; 600 words by Wednesday',
      'An idea about volunteers in sports',
      'A note asking if she has time to hear an idea',
      'A long email with five story ideas and no dates',
    ],
    right: 0,
    why: 'It names a person, the reason now, a length and a date, so the editor can decide in one read. The others are topics or ask her to do the work.',
  },
  {
    ask: 'A team’s press release says a kicker is "the school’s all-time leading scorer." What should you do before using it?',
    replies: [
      'Use it, since the school knows its own records',
      'Delete the kicker from your story',
      'Check it against the record book and the official stats, and report the verified numbers',
      'Add the word "reportedly" and print it',
    ],
    right: 2,
    why: 'A press release is a claim, not a fact. Verify it against the official record, and report what you can prove with its source.',
  },
  {
    ask: 'A fan’s post says a player was arrested, but no one official will confirm it. What do you publish?',
    replies: [
      'The arrest, citing the post',
      'Nothing about it until someone who knows confirms it, and then only what they confirm',
      'The arrest, with "reportedly" in the first line',
      'A question asking readers if it is true',
    ],
    right: 1,
    why: 'A rumor is a lead, not a fact. A false claim can be defamation, and "reportedly" does not make it safe. Confirm, and publish only what is confirmed.',
  },
  {
    ask: 'For your profile project, your subject is a 16-year-old swimmer. What is the right first step?',
    replies: [
      'Ask a parent and the coach for permission before you interview her',
      'Interview her at school without telling anyone',
      'Skip the permission since the story is positive',
      'Ask her friends and write it without her',
    ],
    right: 0,
    why: 'With anyone under 18, get a parent’s and the coach’s okay first, and follow the school’s rules. Do it before you ask the young person anything.',
  },
  {
    ask: 'In your profile draft, one sentence says a pool "will close in June." Your log marks it "unconfirmed." What should you do?',
    replies: [
      'Print it, because many people said it',
      'Soften it to "might close" without checking',
      'Cut the whole story',
      'Call the city or pool manager, report what they confirm, or cut the claim',
    ],
    right: 3,
    why: 'A claim your own log marks unconfirmed is not ready. Confirm it with someone who knows, report exactly what they say, or cut it.',
  },
];
