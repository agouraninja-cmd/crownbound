// LAW 402 — Trial Advocacy. Professor Araceli Zamudio, the Moot Court at
// Gavelrock (stations: 0 the bench, 1 the witness stand, 2 the jury box; Odessa
// the clerk, Dutch the bailiff, Walt the witness). Trying a case start to
// finish: case theory, jury selection, the opening, direct, cross, exhibits,
// objections and closing. The rules behind each move were taught in LAW 301
// (procedure) and LAW 303 (evidence); this class is the doing. The running case
// is Ortiz v. Fastlane Delivery, as before: Walt swore at deposition that he
// never saw the light itself, only the cars on Oak Avenue start moving. The
// shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'law402-1',
    title: 'Case theory, jury selection and the opening statement',
    minutes: 14,
    goals: [
      'Build a theory of the case and a theme a jury will remember',
      'Handle jury selection: questions, challenges and what is forbidden',
      'Give an opening that tells the story without arguing it',
    ],
    steps: [
      {
        say: 'Welcome to Trial Advocacy. Four lessons, one trial: plan it, pick the jury, question witnesses, close. We begin with the idea that holds it together.',
        board: {
          title: 'LAW 402 · Lesson 1: Theory and Opening',
          lines: [
            'Case theory: your story of what happened, and why you win',
            'Theme: the theory in one memorable line',
            'Voir dire: choosing the jury',
            'Opening: tell the story, do not argue it',
          ],
        },
      },
      { say: 'Jurors do not remember lists of facts. They remember a story that makes sense. Your case theory is that story: it fits the evidence and the law.' },
      {
        say: 'A good theory passes three tests. Check them before you say a word to a jury.',
        board: {
          title: 'Three tests of a theory',
          lines: [
            'Legal: it proves every element of the claim or defense',
            'Factual: the evidence will actually back it',
            'Persuasive: the jury will WANT to rule your way',
            'And it must survive the other side’s best facts',
          ],
        },
      },
      { say: 'Maria’s theory: a driver in a hurry ran a red light and broke her wrist. Walt backs it. Her theme: a hurry that cost Maria her wrist.' },
      { say: 'Fastlane has a theory too: the light was yellow, a split-second call, and Maria drove in looking at her phone. Always build yours knowing theirs.' },
      {
        check: {
          ask: 'Which sentence is a case THEORY, not just a list of facts?',
          replies: [
            'The light, the van, the crash, the wrist',
            'Dale made a split-second call on a yellow light, and Maria drove in looking at her phone',
            'Fastlane is a large company',
            'Maria has a broken wrist',
          ],
          right: 1,
          why: 'A theory explains what happened and why that side should win. The others are facts waiting for a story.',
        },
      },
      { say: 'Now jury selection. It is called voir dire. Its goal is not to find friendly jurors. It is to find the ones who cannot be fair, and remove them.' },
      {
        say: 'Two tools remove jurors. One is unlimited, one is limited, and one thing is forbidden.',
        board: {
          title: 'Challenges',
          lines: [
            'For cause: a juror cannot be fair (no limit)',
            'Peremptory: no reason given (a few)',
            'Federal civil: 3 each; non-capital felony: 6 U.S., 10 defense',
            'Never because of race or sex (Batson)',
          ],
        },
      },
      { say: 'Batson v. Kentucky, 1986: no striking jurors because of race. Later cases added sex, and civil cases. The judge can demand a neutral reason.' },
      { say: 'Ask questions that make jurors talk. “Can you be fair?” always gets “yes.” Try: “Tell us about a time you or someone close was in a crash.”' },
      {
        check: {
          ask: 'Which voir dire question is most likely to reveal a juror’s real attitude?',
          replies: [
            'Can you promise to be fair?',
            'Tell us about a time you or someone close to you was in a crash',
            'You don’t dislike delivery companies, do you?',
            'Surely you agree safe driving matters?',
          ],
          right: 1,
          why: 'Open questions get stories, and stories show attitudes. Yes-or-no questions get the answer the juror thinks is expected.',
        },
      },
      { say: 'It is not the time to argue or promise a verdict. In federal court the judge often asks the questions. In many state courts, lawyers do.' },
      {
        say: 'Now the opening statement. It is your first real chance to speak to the jury, and it is a preview, not an argument.',
        board: {
          title: 'The opening statement',
          lines: [
            'Start with your theme, in the first line',
            'Tell the story in order, in plain words',
            'Say what the evidence WILL show: no argument',
            'Face the bad facts yourself, first',
            'Never give your own opinion',
          ],
        },
      },
      { say: 'Argument is for closing. Say “you must find for Maria” and the judge will sustain an objection that you are arguing. Never give a personal opinion.' },
      { say: 'Promise only what you can prove. If you tell jurors Walt saw the light turn red and he does not, they will remember it at every point after.' },
      {
        check: {
          ask: 'Which sentence belongs in an opening statement?',
          replies: [
            'I believe Fastlane is a terrible company',
            'You must award Maria whatever she asks',
            'Fastlane obviously lied about the crash',
            'The evidence will show Dale entered the intersection against a red light',
          ],
          right: 3,
          why: 'An opening previews the evidence. Opinions, commands and conclusions are argument, and a lawyer’s personal opinion is never allowed.',
        },
      },
      {
        lab: {
          title: 'Picking the jury',
          at: 2,
          intro: 'Come over to the jury box. Three people from the panel are in the front row. You are Maria’s lawyer. Decide what to do with each of them.',
          steps: [
            {
              do: 'Meet Juror 1',
              ask: 'She says, “I was in a crash two years ago. I think I could be fair.” Best next move?',
              replies: [
                'Strike her at once: she was in a crash',
                'Accept her: she said she could be fair',
                'Ask an open follow-up: how did that crash change how you see drivers?',
              ],
              right: 2,
              why: 'Her answer is a door, not a verdict. An open follow-up shows what she really thinks, and the judge may excuse her for cause.',
            },
            {
              do: 'Meet Juror 2',
              ask: 'He says, “Anyone who sues over a car accident is after money. I can’t help how I feel.” What now?',
              replies: [
                'Challenge him for cause: he says he cannot set the view aside',
                'Use a peremptory strike right away',
                'Keep him: at least he is honest',
              ],
              right: 0,
              why: 'A juror who says he cannot be fair should go for cause. Cause challenges are unlimited, and you save your few peremptories.',
            },
            {
              do: 'Meet Juror 3',
              ask: 'You have a hunch about Juror 3, but the only reason you can name is his race. Can you strike him?',
              replies: [
                'Yes: peremptory strikes need no reason',
                'No: Batson forbids striking a juror because of race',
                'Yes, if the other side agrees',
              ],
              right: 1,
              why: 'Peremptories need no reason, but never an impermissible one. If challenged, you must give a neutral reason, and “his race” is not one.',
            },
            {
              do: 'Seat the jury',
              see: 'Dutch leads the chosen jurors to the twelve chairs. “They will hear only what happens in this room,” he says. “You’ve just chosen the people who decide.”',
            },
          ],
          record: 'In your own words: what is the difference between a challenge for cause and a peremptory?',
          after: 'You do not pick the jurors you want. You remove the ones you fear, within the rules.',
        },
      },
      {
        code: {
          title: 'Open for Maria',
          kind: 'write',
          prompt: 'Write the first part of Maria’s opening: three to six sentences. Start with a theme. Say what the evidence will show: Walt, the red light, the cars on Oak Avenue, her wrist. No opinions and no commands.',
          starter: 'I think the defendant is clearly guilty and you must find for Maria.',
          tests: [
            { name: 'Says what the evidence will show', uses: '(the )?evidence will show|you will (hear|see)', flags: 'i' },
            { name: 'Mentions the red light', uses: 'red light|against the light|red signal', flags: 'i' },
            { name: 'Mentions Walt or the corner', uses: 'Walt|Mill Street|Oak Avenue', flags: 'i' },
            { name: 'No personal opinion', lacks: '\\bI (believe|think|feel|know)\\b|in my opinion|personally', flags: 'i' },
            { name: 'No command to the jury', lacks: '\\byou (must|should|have to|need to) (find|award|rule|decide)\\b', flags: 'i' },
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: '40 to 120 words', words: [40, 120] },
          ],
          hints: [
            'Begin with your theme, then tell it as a story in the future tense: “The evidence will show …”.',
            'This is a story about a hurry that cost Maria her wrist. The evidence will show … Walt will tell you … You will hear …',
          ],
          solution: 'This is a story about a hurry that cost Maria Ortiz her wrist. The evidence will show that on May 4, a Fastlane van driven by Dale Pruitt entered the intersection of Mill Street and Oak Avenue against a red light. You will hear from Walt, who watched the cars on Oak Avenue start moving at that moment. You will see the photographs of the corner. And you will hear what the crash did to Maria’s wrist.',
          review: 'A strong opening has a theme in its first line, tells the story in order and in plain words, and stays in the future tense: what the evidence will show. It has no opinions and gives the jury no orders.',
          after: 'Notice what you did not say: “you must.” You gave them a story and let them lean toward it.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write a one-line theme for Maria’s side and one for Fastlane’s. Which is easier to remember?',
          example: 'Maria: A hurry that cost Maria her wrist. Fastlane: A split-second call on a yellow light.',
        },
      },
      { say: 'Good. Theory, jury, opening: the frame of the trial. Next, how to build the story with your own witnesses.' },
    ],
    recap: [
      'A case theory is a simple story that proves every element, fits the evidence and makes jurors want to rule your way. A theme is its one-line form.',
      'In voir dire, ask open questions. Challenge for cause is unlimited; peremptories are few and may never be based on race or sex.',
      'An opening previews the evidence in plain words, starts with the theme and faces bad facts. No argument, no opinions, no promises you cannot keep.',
    ],
    words: [
      { term: 'case theory', means: 'the story of what happened that explains why your side should win' },
      { term: 'theme', means: 'the case theory in a short, memorable line' },
      { term: 'voir dire', means: 'questioning prospective jurors to choose the jury' },
      { term: 'challenge for cause', means: 'a request to remove a juror who cannot be fair, with no limit' },
      { term: 'peremptory challenge', means: 'a limited number of strikes that need no reason, but never a biased one' },
      { term: 'opening statement', means: 'the preview of the story and the evidence, given before any witness' },
    ],
    homework: {
      deed: 'Give a one-minute opening, out loud, for a dispute from your own life',
      how: 'Pick a real disagreement (a lease, a grade, a refund). Write a theme, then speak a one-minute opening to your phone’s recorder, starting with the theme and saying only what the evidence will show. Play it back and cross out every opinion. About twenty minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'law402-2',
    title: 'Direct examination: let the witness tell the story',
    minutes: 14,
    goals: [
      'Ask open questions that let the witness tell the story',
      'Organize a direct examination from person to place to event',
      'Handle a forgetful witness and an objection on direct',
    ],
    steps: [
      {
        say: 'Direct examination is where your story is told, and the witness tells it, not you. Your job: ask short, open questions and then step back.',
        board: {
          title: 'LAW 402 · Lesson 2: Direct Examination',
          lines: [
            'The witness tells the story, in order',
            'Open questions: who, what, where, when, how',
            'No leading on direct (Rule 611(c))',
            'The jury should hear the witness, not you',
          ],
        },
      },
      { say: 'Under Rule 611(c), leading questions are not allowed on direct, except where needed to move things along. A leading question suggests its own answer.' },
      {
        say: 'You learned the shape of a leading question in LAW 303. Here it is next to its open twin.',
        board: {
          title: 'Leading or open?',
          lines: [
            'Leading: “The light was red, wasn’t it?”',
            'Open: “What color was the light?”',
            'Leading: “You were standing at the corner?”',
            'Open: “Where were you standing?”',
          ],
        },
      },
      { say: 'But not too open. “Tell us everything you know about the crash” invites a speech, and a judge may sustain an objection that it calls for a narrative.' },
      {
        check: {
          ask: 'Which question is NOT leading?',
          replies: [
            'You saw the van run the light, correct?',
            'After the light changed, what did you see the van do?',
            'The van was going fast, wasn’t it?',
            'Dale looked at his phone, didn’t he?',
          ],
          right: 1,
          why: 'It asks the witness for the fact. The others hand him the answer and ask only for a yes.',
        },
      },
      { say: 'Give a direct a shape. Begin with the person, so the jury sees a human being. Then the place, then the event in time order, then what came after.' },
      {
        say: 'A simple map keeps both of you from getting lost.',
        board: {
          title: 'The shape of a direct',
          lines: [
            '1. Who is he? (a minute of background)',
            '2. Where was he? (set the scene)',
            '3. What happened? (in order, one step at a time)',
            '4. What came after? (the result)',
          ],
        },
      },
      {
        say: 'Use headlines and loops. A headline tells the jury where you are. A loop repeats the witness’s last words so the next question builds on them.',
        board: {
          title: 'Headline and loop',
          lines: [
            'Headline: “Let’s go to May 4, about 5:40 in the afternoon.”',
            'Loop: “The light turned red. What did you see next?”',
            'Slow down at the moment that matters',
            'Speed up everywhere else',
          ],
        },
      },
      { say: 'You may prepare a witness, but only honestly: review his statement, explain how court works, practice. You may never tell him what to say.' },
      { say: 'Bring out your witness’s weak points first. Walt is Maria’s cousin. Say so on direct and the jury hears honesty; if cross says it, they hear a secret.' },
      { say: 'When a witness blanks, refresh his memory: show a document, ask if it helps, take it back and ask again. The jury hears his memory, not the paper.' },
      {
        check: {
          ask: 'Walt blanks on the time of the crash. What is the right way to help?',
          replies: [
            'Tell him, “It was 5:40, wasn’t it?”',
            'Read his notes aloud to the jury',
            'Show him the notes, ask if they refresh his memory, take them back, ask again',
            'Ask the judge to tell him',
          ],
          right: 2,
          why: 'Refreshing memory (Rule 612) uses a document only to jog memory. He must then testify from memory. Telling him the time is leading.',
        },
      },
      { say: 'Expect objections on direct: leading, narrative, hearsay, speculation, no foundation. When one is sustained, do not argue. Rephrase, and move on.' },
      { say: 'A good direct sounds like a witness talking to a juror. If your questions are longer than his answers, you are doing too much of the talking.' },
      {
        lab: {
          title: 'Directing Walt',
          at: 1,
          intro: 'Come to the witness stand. Walt is your witness. You are Maria’s lawyer. Let him tell it, and keep out of his way.',
          steps: [
            {
              do: 'Open with the man',
              ask: 'Which opening question is best?',
              replies: [
                'You live on Mill Street, don’t you?',
                'Walt, please tell the jury a little about yourself.',
                'Walt, you saw everything, didn’t you?',
              ],
              right: 1,
              why: 'An open question lets the jury meet him. The other two lead, and the third hands him a conclusion.',
            },
            {
              do: 'Set the scene',
              ask: 'Which question sets the scene?',
              replies: [
                'Where were you standing at about 5:40 that afternoon?',
                'Tell us everything you remember about the crash.',
                'The corner was busy, correct?',
              ],
              right: 0,
              why: 'It is open and focused: one place, one time. The second invites a narrative. The third leads.',
            },
            {
              do: 'Reach the moment',
              ask: 'Walt says, “The light turned red.” What is your next question?',
              replies: [
                'Wasn’t the van going too fast?',
                'And then it ran the light, right?',
                'The light turned red. What did you see the van do next?',
              ],
              right: 2,
              why: 'A loop: repeat his words, then ask an open question. It slows the key moment and does not lead.',
            },
            {
              do: 'Bring out the family tie',
              ask: 'Walt is Maria’s cousin. When do you bring that out?',
              replies: [
                'Never: wait to see if they ask',
                'Yourself, on direct, before the other side can use it',
                'Only if the judge asks',
              ],
              right: 1,
              why: 'Drawing the sting turns a secret into honesty. Jurors forgive what you tell them and punish what you hide.',
            },
            {
              do: 'Hear an objection',
              ask: 'You ask, “You saw the van speeding, didn’t you?” Fastlane says, “Objection, leading.” What do you do?',
              replies: [
                'Rephrase: “What, if anything, did you notice about the van’s speed?”',
                'Argue that one leading question never matters',
                'Ask the judge to overrule',
              ],
              right: 0,
              why: 'You would lose the argument. Rephrasing keeps your rhythm, and “if anything” avoids assuming a fact.',
            },
          ],
          record: 'In your own words: what are the four parts of a direct examination?',
          after: 'Person, place, event, result, in open questions. When the witness talks, the jury listens.',
        },
      },
      {
        code: {
          title: 'Open it up',
          kind: 'write',
          prompt: 'Rewrite these three leading questions as open ones, each as its own paragraph: (1) You were standing at the corner, weren’t you? (2) The light was red, wasn’t it? (3) The van hit her car, correct?',
          starter: 'You were standing at the corner, weren’t you?\n\nThe light was red, wasn’t it?\n\nThe van hit her car, correct?',
          tests: [
            { name: 'Three paragraphs', paragraphs: [3, 3] },
            { name: 'Each starts with a question word', count: '^\\s*(What|Where|When|Who|How|Describe|Tell)\\b', min: 3, flags: 'mi' },
            { name: 'Three questions', count: '\\?', min: 3, max: 3 },
            { name: 'No leading tags', lacks: '(weren[’\']t you|wasn[’\']t it|isn[’\']t it|didn[’\']t you|, right\\?|, correct\\?)', flags: 'i' },
            { name: '8 to 50 words', words: [8, 50] },
          ],
          hints: [
            'Start each with who, what, where or when. Ask for the fact, not a yes.',
            '(1) Where were you standing? (2) What color was the light? (3) What happened between the van and her car?',
          ],
          solution: 'Where were you standing?\n\nWhat color was the light?\n\nWhat happened between the van and her car?',
          review: 'Each rewrite should ask for the fact in the witness’s own words and carry no tag question: no “wasn’t it,” no “correct.”',
          after: 'Shorter and stronger. And now the answers are Walt’s words, not yours.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: why does a lawyer use open questions on direct examination, and what does he risk if he leads?',
          look: ['open', 'witness', 'jury', 'leading', 'objection'],
          model: 'Open questions make the witness tell the story in his own words, which jurors trust more than the lawyer’s words. Leading on direct draws objections and makes the testimony sound like the lawyer’s.',
        },
      },
      { say: 'That is direct: the witness is the star. Next, the opposite game, where the lawyer holds the reins: cross-examination.' },
    ],
    recap: [
      'Direct examination uses open questions so the witness tells the story. Leading is generally not allowed on direct.',
      'Give it a shape: person, place, event in time order, result. Use headlines and loops, and slow down at the key moment.',
      'Prepare honestly, bring out weaknesses yourself, refresh a forgetful witness with a document, and rephrase when an objection is sustained.',
    ],
    words: [
      { term: 'direct examination', means: 'questioning your own witness' },
      { term: 'leading question', means: 'a question that suggests its own answer' },
      { term: 'narrative', means: 'an answer that rambles on without a question to guide it' },
      { term: 'headline', means: 'a short phrase telling the jury what part of the story comes next' },
      { term: 'loop', means: 'repeating the witness’s last words in your next question to build on them' },
      { term: 'refresh memory', means: 'showing a witness a document to jog his memory, without reading it in' },
      { term: 'draw the sting', means: 'bringing out your own witness’s weakness before the other side can' },
    ],
    homework: {
      deed: 'Do a ten-question open-ended “direct” with a friend about a recent trip',
      how: 'Ask a friend to tell you about something that happened to them. Ask ten questions using only who, what, where, when and how, in time order. No questions that suggest an answer. Afterward, tell them which question got the best answer and why. About fifteen minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'law402-3',
    title: 'Cross-examination: short, leading, one fact at a time',
    minutes: 14,
    goals: [
      'Ask short, leading questions that make one point each',
      'Build a cross in chapters and know when to stop',
      'Impeach with a prior inconsistent statement in three steps',
    ],
    steps: [
      {
        say: 'Cross-examination is the opposite game. On direct, the witness talks. On cross, you do the talking, and the witness answers yes.',
        board: {
          title: 'LAW 402 · Lesson 3: Cross-Examination',
          lines: [
            'Leading questions: one fact each',
            'Short: ten words or fewer',
            'Never ask “why”',
            'Know the answer before you ask',
          ],
        },
      },
      { say: 'Cross has a purpose. You do not ask a witness to tell the story again. You get facts that help you, or show the jury this witness cannot be trusted.' },
      { say: 'Two kinds. Constructive cross gets helpful facts from the other side’s witness. Destructive cross attacks the witness. Do the constructive part first.' },
      {
        say: 'A cross question is a statement with a question mark. The witness has one answer to give.',
        board: {
          title: 'A cross question',
          lines: [
            'Good: “You were at the bus stop?”',
            'Good: “You were watching Oak Avenue?”',
            'Bad: “Why were you watching Oak Avenue?”',
            'Bad: two facts in one question',
          ],
        },
      },
      { say: 'Rule 611(b): cross covers the subject of the direct and credibility, though the judge may allow more. Rule 611(c): leading is usually allowed here.' },
      { say: 'Never ask a question when you do not know the answer. You do know Walt’s: you took his deposition. That sworn transcript is your safety net.' },
      { say: 'Why this rule? A surprise answer can hurt you in front of the jury. And “why” invites a speech. Leave the explaining to your closing.' },
      {
        check: {
          ask: 'Which is a proper cross question for Walt?',
          replies: [
            'Why couldn’t you see the signal?',
            'Tell the jury what you saw from the bus stop.',
            'You were watching the cars on Oak Avenue?',
            'Isn’t it true you are lying, and biased, and hated Dale?',
          ],
          right: 2,
          why: 'It is short, leading, one fact, and you know the answer from the deposition. The others ask “why,” invite a narrative, or argue and stack three facts.',
        },
      },
      { say: 'Build a cross in chapters. Each topic is a short chapter: a run of one-fact questions pointing to a conclusion you save for closing.' },
      {
        say: 'Here is the shape of a cross of Walt. Notice the last line.',
        board: {
          title: 'Chapters of a cross',
          lines: [
            'Chapter 1: where he stood (the bus stop)',
            'Chapter 2: what he was watching (Oak Avenue)',
            'Chapter 3: what he swore before (the deposition)',
            'Save the conclusion for closing',
            'Stop when you have what you need',
          ],
        },
      },
      { say: 'Common errors: argumentative questions (“So you’re lying?”), two facts in one, asking one witness to comment on another, and repeating the direct.' },
      { say: 'To impeach with a prior statement, use three steps: commit him to today’s answer, credit the earlier statement, then confront him with it.' },
      {
        say: 'Credit means showing the earlier words were sworn, careful and signed, so the jury trusts them as much as today’s.',
        board: {
          title: 'Commit, credit, confront',
          lines: [
            'Commit: “Today you told the jury the light turned red?”',
            'Credit: “You gave a deposition in this case, under oath.”',
            '  “You read it and signed it.”',
            'Confront: “You said: ‘I never saw the light itself.’”',
          ],
        },
      },
      { say: 'Then stop. Do not ask which version is true. The jury hears the gap. You will walk through it in your closing.' },
      { say: 'Sometimes the best cross is none. If a witness did not hurt you, “No questions, Your Honor” respects the jury’s time and takes nothing from your case.' },
      {
        check: {
          ask: 'Walt admits the deposition says he never saw the light itself. What is your next question?',
          replies: [
            'So which is true: the deposition or today?',
            'Nothing more on that point: save the conclusion for closing',
            'Why did you change your story?',
            'Are you lying today?',
          ],
          right: 1,
          why: 'Asking him to explain gives him a chance to repair it. The contradiction is on the record. Argue what it means in closing.',
        },
      },
      {
        lab: {
          title: 'Crossing Walt',
          at: 1,
          intro: 'Back to the witness stand. This time Walt is the other side’s witness, and you are crossing him. Short, leading, one fact at a time.',
          steps: [
            {
              do: 'Start a chapter',
              ask: 'Which question starts a good chapter?',
              replies: [
                'Where were you when this happened?',
                'You were at the bus stop on the corner?',
                'Tell us about the bus stop.',
              ],
              right: 1,
              why: 'It states one fact and invites yes. The others are open, so Walt could say anything.',
            },
            {
              do: 'Use the deposition',
              ask: 'Your next question should follow from what he swore. Which one?',
              replies: [
                'You were watching the cars on Oak Avenue?',
                'Why were you watching Oak Avenue?',
                'Isn’t it true you’re lying about the signal?',
              ],
              right: 0,
              why: 'You know his answer from the deposition, and the question is one fact. “Why” and “lying” give him room.',
            },
            {
              do: 'Commit him',
              ask: 'Before you confront him with the deposition, what do you do first?',
              replies: [
                'Read the deposition line at once',
                'Ask him why he changed it',
                'Commit him to today’s testimony',
              ],
              right: 2,
              why: 'If you read first, he can slip away: “That is not what I meant.” Lock in today’s version, then confront.',
            },
            {
              do: 'Credit the transcript',
              ask: 'What does crediting the deposition add?',
              replies: [
                'It lets him explain his answer',
                'It shows the earlier words were sworn, careful and signed',
                'It lets the judge decide the case',
              ],
              right: 1,
              why: 'Crediting closes the exits: oath, time to correct, his signature. Then the old words weigh as much as the new.',
            },
            {
              do: 'Confront and stop',
              ask: 'You read, “I never saw the light itself.” Walt admits it. What now?',
              replies: [
                'Ask him which version is true',
                'Ask no more on the point and move to your next chapter',
                'Ask why he changed his story',
              ],
              right: 1,
              why: 'You have what you need. Every extra question risks a good explanation. Argue it in closing.',
            },
          ],
          record: 'In your own words: what are the three steps of impeaching with a prior statement?',
          after: 'Commit, credit, confront, stop. That is a real cross, and lawyers do it every day.',
        },
      },
      {
        code: {
          title: 'Short and leading',
          kind: 'write',
          prompt: 'Rewrite this long question as three to five short, leading questions, each making one point: “Isn’t it true that you were at the bus stop, which is 120 feet from the signal, and that the sun was behind the van, and that you hadn’t seen the signal because of the glare?”',
          starter: 'Isn’t it true that you were at the bus stop, which is 120 feet from the signal, and that the sun was behind the van, and that you hadn’t seen the signal because of the glare?',
          tests: [
            { name: '3 to 5 questions', count: '\\?', min: 3, max: 5 },
            { name: 'No open question words', lacks: '\\b(why|how|what|explain|describe|tell)\\b', flags: 'i' },
            { name: 'Keeps the bus stop', uses: 'bus stop', flags: 'i' },
            { name: 'Keeps the distance', uses: '120 feet' },
            { name: 'Keeps the glare or the sun', uses: 'glare|sun', flags: 'i' },
            { name: '15 to 60 words', words: [15, 60] },
          ],
          hints: [
            'One fact per question. Each can be answered yes. Drop the “isn’t it true that.”',
            'You were at the bus stop? The stop is 120 feet from the signal? The sun was behind the van?',
          ],
          solution: 'You were at the bus stop? The stop is 120 feet from the signal? The sun was behind the van? There was glare? You never saw the signal itself?',
          review: 'Each question should be a short statement with a question mark and a single fact. No question word; no “isn’t it true.”',
          after: 'Five easy yeses, one point. The jury will be there before Walt is.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: why does a cross-examiner use leading questions and avoid asking “why”?',
          look: ['control', 'answer', 'yes', 'explain', 'speech'],
          model: 'Leading questions keep the lawyer in control: the witness can only agree or deny, and the lawyer tells the story. Asking “why” hands control to the witness, who may explain away the point or make a speech.',
        },
      },
      { say: 'That is cross. Next time: exhibits, objections and the closing, and then you have the whole trial.' },
    ],
    recap: [
      'On cross, ask short, leading questions that make one point each, in chapters, about facts you already know. Never ask “why.”',
      'To impeach with a prior statement: commit the witness to today’s testimony, credit the earlier statement, confront him with its words, and stop.',
      'Do not argue with the witness, stack two facts in a question or ask one witness about another. Sometimes the best cross is none.',
    ],
    words: [
      { term: 'cross-examination', means: 'questioning the other side’s witness, usually with leading questions' },
      { term: 'constructive cross', means: 'cross that gets helpful facts from the other side’s witness' },
      { term: 'destructive cross', means: 'cross that attacks the witness’s credibility' },
      { term: 'chapter', means: 'a short run of questions on one topic, with a conclusion saved for closing' },
      { term: 'impeach', means: 'to attack a witness’s credibility, often with an earlier statement' },
      { term: 'argumentative question', means: 'a question that argues with the witness instead of asking for a fact' },
    ],
    homework: {
      deed: 'Write a ten-question cross of a claim you saw in the news',
      how: 'Pick a news story or an ad that makes a claim. Write ten short, leading, one-fact questions you would ask the person making it, grouped in two or three chapters. Cross out any “why,” “how” or “what,” and any question where you do not know the answer. About twenty minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'law402-4',
    title: 'Exhibits, objections and the closing argument',
    minutes: 14,
    goals: [
      'Handle an exhibit in the courtroom from marking to showing the jury',
      'Make and meet an objection, and decide when to object',
      'Build a closing argument that ties the evidence to the law',
    ],
    steps: [
      {
        say: 'Last lesson. We put it all together: handling exhibits, making and meeting objections, and the closing argument, when you may finally argue.',
        board: {
          title: 'LAW 402 · Lesson 4: Exhibits, Objections, Closing',
          lines: [
            'Exhibits: mark, show, identify, offer, publish',
            'Objections: stand, state the ground, wait',
            'Closing: the evidence plus the law equals your verdict',
          ],
        },
      },
      { say: 'Exhibits first. You learned the foundation in LAW 303. Here is the courtroom routine: mark it, show the other side, ask to approach, hand it up.' },
      {
        say: 'Do it the same way each time. The routine keeps the record clean and the jury calm.',
        board: {
          title: 'Handling an exhibit',
          lines: [
            '1. Mark: “Plaintiff’s Exhibit 3, for identification”',
            '2. Show it to opposing counsel',
            '3. “May I approach the witness?”',
            '4. Foundation questions',
            '5. “I offer Exhibit 3.” Ruling. Then publish to the jury.',
          ],
        },
      },
      { say: 'Publish means showing the jury, once the exhibit is admitted. Have Walt point to the corner on the photo: exhibit and witness work together.' },
      {
        say: 'Now objections. Stand, say “Objection” and the ground in a few words, then stop and wait. Never give a speech in front of the jury.',
        board: {
          title: 'Objecting',
          lines: [
            'Stand. “Objection, hearsay.” Then stop.',
            'Need to argue? Ask for a sidebar',
            'Sustained: move to strike; ask the jury to disregard',
            'Overruled: the answer stands; the record is made',
          ],
        },
      },
      { say: 'Before trial, a motion in limine asks the judge to rule in advance on a risky item, so you may not have to object in front of the jury at all.' },
      { say: 'The judge says “sustained,” the objector wins, or “overruled,” the witness answers. After a sustained objection, move to strike any answer given.' },
      {
        check: {
          ask: 'You object, “Hearsay,” and the judge says, “Sustained.” The witness had already answered. What next?',
          replies: [
            'Nothing: the jury forgets',
            'Move to strike the answer and ask for an instruction to disregard',
            'Object again, louder',
            'Ask the witness to repeat it more slowly',
          ],
          right: 1,
          why: 'A sustained objection after the answer leaves the damage. Moving to strike, with an instruction to disregard, is how you try to undo it.',
        },
      },
      { say: 'Whether to object is judgment. Object when an answer would hurt, when you need the record protected, or to break their rhythm. Skip harmless ones.' },
      { say: 'If you are objected to, listen, then answer in one sentence: name the purpose or foundation. If you lose, rephrase, or make an offer of proof.' },
      {
        check: {
          ask: 'Opposing counsel objects, “Hearsay,” to what a woman screamed. You offer it only to explain why Walt called 911. Best reply?',
          replies: [
            'Counsel is wasting the jury’s time',
            'Withdrawn; I have no answer',
            'Not offered for its truth, Your Honor: it explains why Walt called 911',
            'It is not hearsay because it is true',
          ],
          right: 2,
          why: 'The answer states a legal reason in one sentence: no hearsay purpose. Truth is no defense to a hearsay objection, and speeches annoy judges.',
        },
      },
      { say: 'Now the closing. This is where the evidence meets the law. You will tell the jury what the evidence showed, and what to answer on the verdict form.' },
      {
        say: 'A closing has an order. Notice that it ends with a request.',
        board: {
          title: 'A closing, in order',
          lines: [
            'Open with your theme',
            'Walk the evidence, witness by witness',
            'Meet their best point head-on',
            'Tie it to the judge’s instructions: each element met',
            'Ask for exactly what you want',
          ],
        },
      },
      { say: 'Argue from the evidence and fair inferences. No personal opinion, and in most courts no “golden rule” asking jurors to imagine being the victim.' },
      { say: 'The plaintiff usually closes first, then the defense, then may answer. The judge may instruct the jury before or after. Check local rules.' },
      { say: 'Use the burden. Maria need show only more likely than not. Plain words: if the light was even slightly more likely red than not, the answer is yes.' },
      {
        check: {
          ask: 'Which sentence is allowed in a closing argument?',
          replies: [
            'I personally believe Dale is a liar',
            'Imagine yourselves in that hospital bed with a broken wrist',
            'You should hate a company like Fastlane',
            'Walt told you the cars on Oak Avenue started moving the moment the light changed',
          ],
          right: 3,
          why: 'It argues from the testimony. Personal opinion, golden-rule appeals and attacks on feelings are improper.',
        },
      },
      {
        lab: {
          title: 'Objecting at the bench',
          at: 0,
          intro: 'Come up to the bench. Fastlane’s lawyer is crossing Walt, and you are Maria’s lawyer. Odessa reads each question. Decide: object, or sit?',
          steps: [
            {
              do: 'Hear question 1',
              ask: 'Fastlane asks Walt, “Your wife told you Maria’s brake lights weren’t working, didn’t she?” What do you do?',
              replies: [
                'Object: hearsay',
                'Object: leading',
                'Sit: cross may lead',
              ],
              right: 0,
              why: 'Cross can lead, so “leading” would fail. But the question puts a hearsay statement in front of the jury, offered for its truth. Stand up and say so.',
            },
            {
              do: 'Hear question 2',
              ask: 'Fastlane asks, “You’ve told Maria you dislike delivery companies, haven’t you?” What do you do?',
              replies: [
                'Object: leading',
                'Object: bias is irrelevant',
                'Sit: it is proper cross on bias',
              ],
              right: 2,
              why: 'Bias is always fair game, and cross may lead. The objection would lose and look petty.',
            },
            {
              do: 'Hear question 3',
              ask: 'For the third time Fastlane gets Walt to admit he wasn’t wearing his glasses. It does little harm. What is the better judgment?',
              replies: [
                'Object: asked and answered',
                'Stay seated: jurors dislike pointless objections',
                'Object: it is hearsay',
              ],
              right: 1,
              why: 'You could object, and a judge might sustain it. But a harmless point is not worth the jury’s irritation. Save objections for answers that hurt.',
            },
            {
              do: 'Lose a ruling',
              ask: 'The judge sustains an objection to your own key question for Walt. What do you do?',
              replies: [
                'Make an offer of proof outside the jury’s hearing',
                'Argue with the judge in front of the jury',
                'Drop it',
              ],
              right: 0,
              why: 'An offer of proof puts on the record what the answer would have been, which preserves the issue for appeal.',
            },
            {
              do: 'Hand back the sheet',
              see: 'Odessa smiles. “Object when it matters,” she says. “A lawyer who objects to everything is a lawyer jurors stop trusting.”',
            },
          ],
          record: 'In your own words: when do you object and when do you stay seated?',
          after: 'An objection is a tool, not a reflex. Use it when the answer matters.',
        },
      },
      {
        code: {
          title: 'The heart of the closing',
          kind: 'write',
          prompt: 'Write the heart of Maria’s closing: four to eight sentences. Open with your theme. Use at least two facts from the evidence (Walt, the red light, the cars on Oak Avenue, her wrist). Name the burden, “more likely than not,” and tell the jury what to answer.',
          starter: 'Fastlane should pay because I think Dale is a bad driver.',
          tests: [
            { name: 'Names the burden', uses: 'more likely than not', flags: 'i' },
            { name: 'Uses Walt', uses: 'Walt' },
            { name: 'Uses the red light', uses: 'red light|red signal|light (was|turned) red', flags: 'i' },
            { name: 'Uses the cars or the wrist', uses: 'Oak Avenue|wrist', flags: 'i' },
            { name: 'Argues from the evidence', uses: 'you heard|you saw|the evidence|testified|told you', flags: 'i' },
            { name: 'Tells them what to answer', uses: 'answer|verdict|find for|find in favor', flags: 'i' },
            { name: 'No personal opinion', lacks: '\\bI (believe|think|feel|personally)\\b|in my opinion', flags: 'i' },
            { name: 'No golden rule', lacks: 'imagine (yourself|yourselves)|put yourself', flags: 'i' },
            { name: '4 to 8 sentences', sentences: [4, 8] },
            { name: '60 to 180 words', words: [60, 180] },
          ],
          hints: [
            'Theme first, then the story, then the burden, then the request: “answer yes.”',
            'A hurry cost Maria her wrist. Walt told you … The cars on Oak Avenue … The question is whether it is more likely than not … I ask you to answer yes.',
          ],
          solution: 'This case is about a hurry that cost Maria her wrist. Walt told you the light turned red. Fastlane showed you that he once said he only saw the cars on Oak Avenue start moving, but cars on Oak Avenue start moving when their light turns green, and that means Mill Street’s turned red. You saw the photograph of the corner, and you heard what the crash did to Maria’s wrist. The judge will tell you Maria must show it is more likely than not that Dale ran the light and caused her injury. On this evidence, it is. I ask you to answer yes to question one on the verdict form.',
          review: 'A strong closing opens with the theme, argues from testimony and exhibits, names the burden in plain words and ends with a clear request. It has no personal opinions and no appeals to imagine oneself in the plaintiff’s place.',
          after: 'Notice how you argued: from what Walt said, not from what you feel. The jury trusts the first.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the theme of your own closing for a dispute from your life, and the three facts you would walk through.',
          example: 'Theme: a promise made in writing. Facts: the signed lease, the email, the photo of the broken heater.',
        },
      },
      { say: 'That is a trial, from the first idea to the last word. You have the frame, the jury, the story, the questions and the objections. Now go use them.' },
    ],
    recap: [
      'Handle exhibits the same way each time: mark, show opposing counsel, approach, foundation, offer, then publish to the jury once admitted.',
      'To object, stand, say “Objection” and the ground, and wait. After a sustained objection, move to strike. Object when it matters, not out of reflex.',
      'A closing joins evidence to law: theme, story, the other side’s best point, the elements, a clear request. No personal opinion or golden-rule appeal.',
    ],
    words: [
      { term: 'publish', means: 'to show an admitted exhibit to the jury' },
      { term: 'sidebar', means: 'a quiet conference at the bench, out of the jury’s hearing' },
      { term: 'motion in limine', means: 'a pretrial request for a ruling on whether evidence may be used' },
      { term: 'sustained', means: 'the judge agrees with the objection' },
      { term: 'overruled', means: 'the judge rejects the objection' },
      { term: 'move to strike', means: 'ask the judge to remove an answer from the record and tell the jury to ignore it' },
      { term: 'closing argument', means: 'the final speech tying the evidence to the law, given before the jury decides' },
    ],
    homework: {
      deed: 'Watch ten minutes of a real closing argument and outline its structure',
      how: 'Many courts post or livestream closings, and law schools publish moot court ones. Watch ten minutes. Write down the theme, the facts walked through, how the lawyer handled the other side’s best point, and the ask. Then say what you would change.',
    },
  },
];

export const EXAM = [
  {
    ask: 'What is a case theory?',
    replies: [
      'A list of every fact in the file',
      'The judge’s ruling on what will be proved',
      'A simple story of what happened that fits the evidence and the law and shows why your side should win',
      'A prediction of the jury’s verdict',
    ],
    right: 2,
    why: 'A theory is a story, not a list. It must prove every element, match the evidence and make the jury want to rule your way.',
  },
  {
    ask: 'In voir dire, which question is most likely to show a juror’s real attitude about lawsuits?',
    replies: [
      'Tell us about any experience you have had with a lawsuit or an insurance claim',
      'Can you promise to be fair?',
      'You would follow the judge’s instructions, wouldn’t you?',
      'Surely you agree most claims are honest?',
    ],
    right: 0,
    why: 'Open questions invite stories and show attitudes. The yes-or-no ones tell the juror the answer you expect.',
  },
  {
    ask: 'A prospective juror says he dislikes lawsuits and cannot set that feeling aside. What does the lawyer who wants him off the jury do first?',
    replies: [
      'Spend a peremptory strike',
      'Say nothing: it helps to know',
      'Ask the juror to reconsider',
      'Challenge him for cause, since he says he cannot be fair',
    ],
    right: 3,
    why: 'A juror who admits he cannot be fair can be removed for cause. Challenges for cause have no limit, so the few peremptories stay for later.',
  },
  {
    ask: 'A lawyer uses a peremptory strike on a juror and gives no reason except that the juror is a woman. What is the rule?',
    replies: [
      'Peremptory strikes need no reason at all',
      'It is not allowed: strikes may not be based on sex (or race)',
      'It is allowed in civil cases',
      'It is allowed if the other side does it too',
    ],
    right: 1,
    why: 'Batson and its later cases forbid strikes based on race or sex. A challenged lawyer must give a neutral reason.',
  },
  {
    ask: 'Which sentence in an opening statement would draw a sustained objection?',
    replies: [
      'The evidence will show the light was red',
      'Walt will tell you what he saw',
      'You will see a photograph of the corner',
      'Dale clearly lied, and you must find for Maria',
    ],
    right: 3,
    why: 'An opening previews the evidence. Conclusions, commands and opinions are argument, which belongs to closing.',
  },
  {
    ask: 'On direct examination of your own witness, which question is proper?',
    replies: [
      'What happened after the light turned red?',
      'The van ran the light, didn’t it?',
      'You were frightened, weren’t you?',
      'Dale was texting, correct?',
    ],
    right: 0,
    why: 'It asks the witness for the fact. The others suggest the answer, which is leading and generally not allowed on direct.',
  },
  {
    ask: 'Which is a well-formed question on cross-examination of Walt?',
    replies: [
      'Why did you think the light was red?',
      'You were watching the cars on Oak Avenue?',
      'Tell the jury everything you saw.',
      'You were tired, the sun was in your eyes, and you were far away, weren’t you?',
    ],
    right: 1,
    why: 'It is short, leading and makes one point. The others ask “why,” invite a narrative, or stack three facts into one question.',
  },
  {
    ask: 'A lawyer plans to impeach a witness with his prior sworn statement. What should come first?',
    replies: [
      'Confront him with the old words at once',
      'Ask him why he changed his story',
      'Commit him to what he said today',
      'Ask the judge to read the transcript',
    ],
    right: 2,
    why: 'Commit, then credit, then confront. If you confront first, the witness can wriggle out of today’s statement before you lock it down.',
  },
  {
    ask: 'The judge sustains your hearsay objection, but the witness has already answered. What is the best next step?',
    replies: [
      'Move to strike the answer and ask for an instruction to disregard',
      'Say nothing: it is over',
      'Object again, louder',
      'Ask the witness to repeat it',
    ],
    right: 0,
    why: 'After the answer is out, the objection alone does not erase it. A motion to strike and a curative instruction try to.',
  },
  {
    ask: 'Which of these is allowed in a closing argument?',
    replies: [
      'I personally believe the defendant lied',
      'Imagine you were lying in that hospital bed',
      'Arguing from the testimony that the cars on Oak Avenue started moving the moment the light changed',
      'Describing evidence the judge excluded',
    ],
    right: 2,
    why: 'Closing argues from the evidence and fair inferences. Personal opinion, golden-rule appeals and excluded matters are improper.',
  },
];
