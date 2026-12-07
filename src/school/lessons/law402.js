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
  // ═════════════════════════════════════════════ Unit 2 · Practice
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'law402-5',
    title: 'Practice: testing your theory against the whole file',
    minutes: 13,
    goals: [
      'Sort a case file into good facts, bad facts and facts beyond change',
      'Map every element of the claim to a witness or an exhibit',
      'Write a theory that explains the worst fact instead of hiding it',
    ],
    steps: [
      {
        say: 'Unit one taught each part of a trial. Unit two is practice on a fuller file, until the moves are sure. We start where every trial starts: the theory.',
        board: {
          title: 'LAW 402 · Lesson 5: Test the theory',
          lines: [
            'Sort the facts: good, bad, beyond change',
            'Map each element to a witness or exhibit',
            'Explain the worst fact; never hide it',
            'Say it in one sentence, then in one line',
          ],
        },
      },
      { say: 'The Ortiz file has grown. Discovery turned up Fastlane’s delivery log, Maria’s phone records and Dale’s deposition. Let’s read it like trial lawyers.' },
      {
        say: 'Here is what came in.',
        board: {
          title: 'The Ortiz file, now',
          lines: [
            'Delivery log: Dale 14 minutes behind at 5:30',
            'Phone records: no call or text from Maria, 5:35–5:45',
            'Dale: “The light was yellow when I went in.”',
            'Walt: Maria’s cousin; never saw the light itself',
            'ER chart: fractured right wrist, surgery May 6',
          ],
        },
      },
      { say: 'Sort every fact three ways. Good facts help you. Bad facts hurt you. Facts beyond change are ones neither side can dispute; juries trust them most.' },
      { say: 'Facts beyond change in Ortiz: the time, the corner, the broken wrist, Fastlane’s own log. Build on those; let disputed facts lean on them.' },
      {
        check: {
          ask: 'Which is a fact beyond change in Ortiz?',
          replies: [
            'Dale says the light was yellow',
            'Walt says the light turned red',
            'Fastlane’s own log shows Dale 14 minutes behind',
            'Maria says she was careful',
          ],
          right: 2,
          why: 'Fastlane made the log itself and cannot easily deny it. The other three are one witness’s word, which the other side will attack.',
        },
      },
      {
        say: 'Next, map the law. Negligence has four elements. Each needs proof, or the judge can take the case from the jury before it ever decides.',
        board: {
          title: 'Element → proof',
          lines: [
            'Duty: every driver must obey signals (the law)',
            'Breach: ran the red → Walt, Oak Avenue cars, the log',
            'Causation: the van hit her car → Maria, Dale, photos',
            'Damages: wrist, surgery, bills → ER chart, doctor',
          ],
        },
      },
      { say: 'A gap in that map is a real danger. If no one can prove the medical bills, you can be right about the light and still recover very little.' },
      { say: 'Now the hardest part: the worst fact. For Maria it is Walt’s deposition: he never saw the light. A theory that ignores it will break on cross.' },
      { say: 'Explain it instead. Walt watched the Oak Avenue cars start. They start on green, so Mill Street was red. The bad fact becomes a reason to believe him.' },
      {
        check: {
          ask: 'What should a good theory do with the worst fact in the case?',
          replies: [
            'Leave it out and hope the other side misses it',
            'Account for it, so the story still makes sense with it in',
            'Deny it in the opening',
            'Object to it whenever it comes up',
          ],
          right: 1,
          why: 'The other side will surely use it. A theory that explains the worst fact survives cross; one that hides it collapses the moment the fact appears.',
        },
      },
      { say: 'The log gives you something new: a motive. Fourteen minutes behind explains why Dale would push a yellow into a red. That is the hurry in your theme.' },
      { say: 'Run the same test on Fastlane’s side. Their best fact is Dale’s yellow light; their weakest is their own log. Know both before you write a word.' },
      {
        say: 'Then test it out loud. If either line needs a breath to finish, it is too long.',
        board: {
          title: 'One sentence, one line',
          lines: [
            'Theory: fourteen minutes late, Dale ran the red',
            'Theme: a hurry that cost Maria her wrist',
            'If it needs a breath, cut it',
            'Every witness should fit inside it',
          ],
        },
      },
      {
        code: {
          title: 'A theory that survives the worst fact',
          kind: 'write',
          prompt: 'Write Maria’s case theory in two to four sentences. Use the log as the reason for the hurry, and explain Walt’s deposition (the Oak Avenue cars) instead of hiding it. No personal opinion.',
          starter: 'Dale ran the light. Walt saw it. Maria should win.',
          tests: [
            { name: 'Uses the log: late or behind schedule', uses: 'behind|late|schedule', flags: 'i' },
            { name: 'Explains Walt through the Oak Avenue cars', uses: 'Oak Avenue', flags: 'i' },
            { name: 'Says what the cars’ green light means', uses: 'green', flags: 'i' },
            { name: 'No personal opinion', lacks: '\\bI (believe|think|feel|know)\\b|in my opinion', flags: 'i' },
            { name: '2 to 4 sentences', sentences: [2, 4] },
            { name: '40 to 110 words', words: [40, 110] },
          ],
          hints: [
            'Start with the motive from the log, then the red light, then explain why Walt did not need to see the signal itself.',
            'Dale was fourteen minutes behind schedule and … Walt did not watch the signal; he watched the cars on Oak Avenue, and they … when their light turned green.',
          ],
          solution: 'Dale Pruitt was fourteen minutes behind schedule, and he pushed his van through the intersection after the light on Mill Street turned red. Walt did not watch the signal itself; he watched the cars on Oak Avenue, and they started forward the moment their light turned green. That means Mill Street’s light was already red when Dale entered, and Maria paid for his hurry with her wrist.',
          review: 'A strong theory gives a reason (the late schedule), proves each element in story form, and turns the worst fact into support. It is short and contains no opinions.',
          after: 'That theory takes Fastlane’s best cross point and makes it yours. That is the whole skill.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Sort five facts from a dispute you know into good, bad and beyond change. Which one would your theory have to explain?',
          example: 'Good: the signed lease. Bad: I paid late once. Beyond change: the heater broke in January.',
        },
      },
      { say: 'Next time, a harder direct: your own nervous client on the stand, and a photograph she must lay the foundation for.' },
    ],
    recap: [
      'Sort every fact as good, bad or beyond change. Build the theory on facts no one can dispute, and let the disputed ones lean on them.',
      'Map each element of the claim to a witness or exhibit. A gap in the map can end the case before the jury decides.',
      'A theory must explain the worst fact, not hide it. Done well, the bad fact becomes a reason to believe you.',
      'Test it out loud: the theory in one sentence, the theme in one line.',
    ],
    words: [
      { term: 'fact beyond change', means: 'a fact neither side can credibly dispute, such as a record the other side made itself' },
      { term: 'bad fact', means: 'a fact that hurts your side and that your theory must account for' },
      { term: 'element', means: 'one thing the law requires a party to prove to win a claim' },
      { term: 'proof chart', means: 'a table matching each element to the witnesses and exhibits that prove it' },
      { term: 'motive', means: 'the reason a person acted as they did, which makes a story believable' },
    ],
    homework: {
      deed: 'Build a proof chart for a public trial or a courtroom film',
      how: '1. Pick a public case you can read about, or a courtroom film. 2. Write the claim or charge and list its elements. 3. Beside each element, name the witness or exhibit that proves it. 4. Circle any gap, then write the worst fact for that side and one sentence that explains it. About thirty minutes; keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'law402-6',
    title: 'Practice: a nervous witness and a photograph',
    minutes: 13,
    goals: [
      'Steady a nervous witness with simple, one-fact questions',
      'Lay the foundation for a photograph through a witness who knows the scene',
      'Use redirect to repair only what cross damaged',
    ],
    steps: [
      {
        say: 'Today, a harder direct. Clients are often the hardest witnesses, and Maria is scared. The jury watches her more closely than anyone in the room.',
        board: {
          title: 'LAW 402 · Lesson 6: A harder direct',
          lines: [
            'A nervous witness: your own client',
            'Foundation for a photograph (Rule 901)',
            'Short questions, one step at a time',
            'Redirect: repair only what cross broke',
          ],
        },
      },
      {
        say: 'Your questions should steady her. Start with easy, true things: her work, her family, her drive that evening.',
        board: {
          title: 'Steadying a witness',
          lines: [
            'Easy, true questions first',
            'One fact per question',
            'Look at her, not at your notes',
            'Let silence follow a hard answer',
          ],
        },
      },
      { say: 'Keep each question to one fact. “What did you do when the light turned green?” not “Tell us about the drive, the light and the crash.”' },
      { say: 'Watch the pace. After a hard answer, pause. Silence lets the jury feel it, and it gives a nervous witness a breath before the next question.' },
      { say: 'Bring out the phone yourself. Fastlane says she was looking at it. Ask, “Where was your phone?” “In my bag, on the back seat.” That draws the sting.' },
      { say: 'The phone records back her up. They come in as a business record, Rule 803(6), on the carrier’s written certification under Rule 902(11).' },
      { say: 'That certification needs fair written notice to Fastlane before trial, so it can see the records and object. Put it on your calendar early.' },
      {
        say: 'Now an exhibit. A photo of the corner needs a foundation: a witness who knows the scene says it shows it fairly and accurately.',
        board: {
          title: 'Foundation for a photo',
          lines: [
            '1. Mark it: Plaintiff’s Exhibit 3',
            '2. Show it to opposing counsel',
            '3. “Do you recognize it?” “What is it?”',
            '4. “Is it fair and accurate, as the corner was May 4?”',
            '5. Offer it; publish it once admitted',
          ],
        },
      },
      { say: 'The photographer need not testify. Any witness who knows the scene can authenticate the picture under Rule 901. Maria drives that corner every day.' },
      {
        check: {
          ask: 'Which question lays the key foundation for the photograph?',
          replies: [
            'Who took this photograph?',
            'Does this fairly and accurately show the corner as it was on May 4?',
            'Isn’t this photo proof that Dale ran the light?',
            'Do you like this photo?',
          ],
          right: 1,
          why: 'A photo is authenticated by a witness who knows the scene and says it is a fair and accurate picture. Who took it is not required, and the third question argues.',
        },
      },
      {
        say: 'After cross comes redirect. It is short and limited to what cross raised. Fix only the damage that matters, then sit down.',
        board: {
          title: 'Redirect',
          lines: [
            'Scope: only what cross brought up',
            'Pick the one or two points that hurt',
            'Open questions again: let her explain',
            'Never just repeat the direct',
          ],
        },
      },
      { say: 'Say cross showed she glanced at her dashboard. On redirect: “Why did you look at the dashboard?” “To check my speed as I pulled away from the light.”' },
      {
        check: {
          ask: 'On redirect, which question is proper?',
          replies: [
            'Let’s go over your whole afternoon again',
            'You weren’t on your phone, were you?',
            'Tell us about your new job',
            'Counsel asked about your dashboard. Why did you look at it?',
          ],
          right: 3,
          why: 'Redirect answers what cross raised, with open questions. The first repeats the direct, the second leads, and the third is beyond the scope.',
        },
      },
      {
        lab: {
          title: 'Directing Maria',
          at: 1,
          intro: 'Come to the witness stand. Maria is shaking a little. Take her to the corner and the photograph, one step at a time.',
          steps: [
            {
              do: 'Calm her first',
              ask: 'Which first question helps most?',
              replies: [
                'Where do you work, Maria?',
                'Why did you drive into the van?',
                'Were you terrified when it hit you?',
              ],
              right: 0,
              why: 'An easy, true answer steadies her and lets the jury meet her. The second argues, and the third rushes to the worst moment before she is ready.',
            },
            {
              do: 'Hand her Exhibit 3',
              see: 'You show the photo to Fastlane’s lawyer, then hand it to Maria. “That’s my corner,” she says quietly. “Mill and Oak. The bakery is on the left.”',
            },
            {
              do: 'Lay the foundation',
              ask: 'What do you ask next?',
              replies: [
                'Does it fairly and accurately show the corner as it was on May 4?',
                'Who took it, and with what camera?',
                'Can the jury see it now?',
              ],
              right: 0,
              why: 'That is the foundation. Camera details are not required, and the jury sees an exhibit only after it is admitted.',
            },
            {
              do: 'Offer the exhibit',
              see: 'You say, “Plaintiff offers Exhibit 3.” Fastlane: “No objection.” The judge: “Admitted.” Now you may publish it to the jury.',
            },
          ],
          record: 'In your own words: why calm a witness with easy questions before the hard ones?',
          after: 'She told it herself, and the photo came in clean. That is a direct that works.',
        },
      },
      {
        code: {
          title: 'Direct questions for Maria',
          kind: 'write',
          prompt: 'Write five to eight direct questions for Maria, from waiting at the Oak Avenue light to the crash and after. Open questions only: none ending “didn’t you?”, “wasn’t it?” or “correct?”.',
          starter: 'You had a green light, correct? The van hit you, didn’t it?',
          tests: [
            { name: '5 to 8 questions', count: '\\?', min: 5, max: 8 },
            { name: 'Open questions: who, what, where, when, how', count: '\\b(What|Where|When|How|Who|Why)\\b', min: 4 },
            { name: 'No leading tags', lacks: "(didn|wasn|weren|isn|doesn|aren)['’]t (you|it|that|he|she|they)\\?|correct\\?|\\bright\\?", flags: 'i' },
            { name: '30 to 140 words', words: [30, 140] },
          ],
          hints: [
            'Walk forward in time: where she was, what she was waiting for, what happened at the green, what she saw, what happened to her wrist.',
            'Where were you at about 5:40 on May 4? What were you waiting for? What happened when your light turned green? What did you see next?',
          ],
          solution: 'Where were you at about 5:40 on May 4? What were you waiting for? What happened when your light turned green? What did you see as you moved into the intersection? Where did the van hit your car? What happened to your right wrist? Where did the ambulance take you?',
          review: 'Good direct questions are short, open and in time order, one fact each, so the witness tells the story and the lawyer stays out of the way.',
          after: 'Read them aloud: your words are few, and hers will be many. That is the balance of a good direct.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain why you bring out a bad fact, like the phone, on your own direct.',
          look: ['sting', 'trust', 'cross'],
          model: 'If we raise it first, we take out the sting: the jury hears it from us with an honest answer, trusts us more, and cross has nothing new to reveal.',
        },
      },
      { say: 'Next time, the other side of the coin: cross-examining a witness who will not stay in his box. Dale.' },
    ],
    recap: [
      'Steady a nervous witness with easy, true questions first, one fact at a time, and let silence follow a hard answer.',
      'A photo is authenticated under Rule 901 by any witness who knows the scene and says it is fair and accurate. Then offer it, then publish it.',
      'Bring out bad facts yourself on direct to take the sting out of cross.',
      'Redirect is short and limited to what cross raised. Repair the damage that matters, with open questions, and sit down.',
    ],
    words: [
      { term: 'authenticate', means: 'to show an exhibit is what it claims to be (Rule 901)' },
      { term: 'fair and accurate', means: 'the words a witness uses to say a photo or diagram truly shows the scene' },
      { term: 'drawing the sting', means: 'bringing out a bad fact yourself before the other side can' },
      { term: 'redirect', means: 'questions to your own witness after cross, limited to what cross raised' },
      { term: 'scope', means: 'the subjects a round of questioning may cover' },
    ],
    homework: {
      deed: 'Record a five-minute practice direct of a friend about a real event',
      how: '1. Ask a friend or family member to tell you about a real, ordinary event (a trip, a game, a move). 2. With their OK, record five minutes on your phone as you question them with open, one-fact questions in time order. 3. Play it back and count your leading questions. 4. Write down two you would ask differently.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'law402-7',
    title: 'Practice: controlling a runaway witness on cross',
    minutes: 13,
    goals: [
      'Build a cross chapter in which every question has a source',
      'Bring a runaway witness back without arguing',
      'Stop before the one question too many, and save the point for closing',
    ],
    steps: [
      {
        say: 'Dale is Fastlane’s driver and its best witness. He is polite, practiced, and he will try to make speeches. Today’s skill is control.',
        board: {
          title: 'LAW 402 · Lesson 7: Control on cross',
          lines: [
            'Every question from a source: log, deposition, photo',
            'One fact, leading, short',
            'Runaway answer: repeat the question',
            'Stop when you have the point',
          ],
        },
      },
      { say: 'Control starts in preparation. Write each question with its source beside it: log page 2, deposition page 41. If he strays, you can prove it.' },
      { say: 'Use his words, not yours. If his deposition says he “glanced” at his tablet, say “glanced.” Swap in “stared” and he will fight you, and win.' },
      {
        say: 'Here is a chapter, built from Fastlane’s own log.',
        board: {
          title: 'Chapter: running late',
          lines: [
            '“You drove Route 9 on May 4.”',
            '“At 5:30 you had six stops left.”',
            '“Your log shows you 14 minutes behind.”',
            '“Fastlane tracks on-time delivery.”',
            '“Late drivers get a call from dispatch.”',
          ],
        },
      },
      { say: 'Notice there is no question asking why he was late, or whether he hurried. You lay the facts in a row. The jury draws the line.' },
      { say: 'Then he runs. You ask, “You were 14 minutes behind?” He says, “Traffic was terrible, and safety always comes first at Fastlane.”' },
      {
        say: 'Do not chase him. Bring him back.',
        board: {
          title: 'When the witness runs',
          lines: [
            '1. Repeat the exact question, calmly',
            '2. “My question was only about the log.”',
            '3. Ask it again, slower',
            '4. Still dodging? Ask the judge to direct him',
            'Never argue, never show anger',
          ],
        },
      },
      {
        check: {
          ask: 'Dale answers your yes-or-no question with a speech about safety. What is your first move?',
          replies: [
            'Argue with him about safety',
            'Move on to the next chapter',
            'Calmly repeat the exact question',
            'Ask him why he avoids the question',
          ],
          right: 2,
          why: 'Repeating the same short question shows the jury he is dodging, and costs you nothing. Arguing makes you the problem; “why” hands him the floor.',
        },
      },
      { say: 'If he still will not answer, turn to the bench: “Your Honor, would you direct the witness to answer the question?” Judges usually will.' },
      { say: 'Now the famous trap. You have the point. You ask one more: “So you ran the light?” He says, “No. It was yellow.” You gave him the last word.' },
      {
        say: 'Save the conclusion for closing, where no witness can answer back.',
        board: {
          title: 'Gather on cross, argue in closing',
          lines: [
            'Cross: facts in a row, each one a yes',
            'Closing: “Late, eyes on the tablet, at a red light”',
            'The witness cannot answer back in closing',
            'One question too many hands him the point',
          ],
        },
      },
      {
        check: {
          ask: 'You have shown Dale was late and glanced at his tablet near the corner. What next?',
          replies: [
            'Sit down, or move to your next chapter',
            'Ask: “So you weren’t watching the light, were you?”',
            'Ask him to explain why he looked down',
            'Ask if he feels bad about the crash',
          ],
          right: 0,
          why: 'You have the facts. The conclusion belongs in closing. Each other choice invites him to explain, deny or win sympathy.',
        },
      },
      { say: 'One more tool. Under Rule 611(c)(2) you may call the other side’s party, or a witness tied to them, in your own case, and still ask leading questions.' },
      {
        lab: {
          title: 'Crossing Dale',
          at: 1,
          intro: 'Come to the witness stand. Dale sits easy, smiling at the jury. You have his log and his deposition. Keep him short.',
          steps: [
            {
              do: 'Open the late chapter',
              ask: 'Which first question fits?',
              replies: [
                'Mr. Pruitt, you drove Route 9 on May 4.',
                'Mr. Pruitt, why were you late that day?',
                'Tell us about your route.',
              ],
              right: 0,
              why: 'A short leading statement he must accept. “Why” and “tell us” give him the floor for a speech.',
            },
            {
              do: 'Ask about the log',
              see: 'You ask, “Your log shows you 14 minutes behind at 5:30?” Dale smiles. “Traffic was bad, and I never rush. Safety is everything at Fastlane.”',
            },
            {
              do: 'Bring him back',
              ask: 'What do you say?',
              replies: [
                '“That’s not what I asked, and you know it.”',
                '“My question was only this: your log showed you 14 minutes behind?”',
                '“Your Honor, he is lying.”',
              ],
              right: 1,
              why: 'Calm repetition of the same question. Sarcasm and accusations make you the one the jury dislikes.',
            },
            {
              do: 'Hear the answer',
              see: 'Dale pauses. “Yes. Fourteen minutes.” Two jurors write something down. You turn the page to your next chapter.',
            },
            {
              do: 'Decide on one more question',
              ask: 'You have the log and the tablet. Ask one more?',
              replies: [
                '“So you ran the light?”',
                'No: move on, and save it for closing',
                '“Why should the jury believe you?”',
              ],
              right: 1,
              why: 'The facts are in. The conclusion is yours to draw in closing, not his to deny now.',
            },
          ],
          record: 'Write the steps you take when a witness will not answer a cross question.',
          after: 'Calm, short, repeated. A witness who dodges three times teaches the jury more than any speech of yours.',
        },
      },
      {
        code: {
          title: 'A cross chapter on the tablet',
          kind: 'write',
          prompt: 'Dale’s deposition (page 41) says he glanced at his delivery tablet for the next address just before Mill and Oak. Write four to seven short leading questions that lay this out, one fact each. No “why,” “how,” “what” or “explain.”',
          starter: 'Why did you look at your tablet? What were you thinking about?',
          tests: [
            { name: '4 to 7 questions', count: '\\?', min: 4, max: 7 },
            { name: 'About the tablet', uses: 'tablet', flags: 'i' },
            { name: 'No open words', lacks: '\\b(why|how|what|explain|describe)\\b', flags: 'i' },
            { name: '25 to 110 words', words: [25, 110] },
          ],
          hints: [
            'One fact a question: the tablet is in the van, it shows the next address, he had stops left, he glanced at it, and when.',
            'Your van has a delivery tablet on the dashboard? It shows your next address? You glanced at it just before Mill and Oak?',
          ],
          solution: 'Mr. Pruitt, your van has a delivery tablet on the dashboard? The tablet shows your next address? On May 4 you had six stops left? You were 14 minutes behind? You glanced at the tablet to check the next address? You did that just before you reached Mill and Oak?',
          review: 'Each question states one fact from a source and invites only a yes. The chapter builds to the moment that matters and stops there.',
          after: 'Six yeses, and you never said “distracted.” You will say it in closing.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write one chapter of cross on a claim you doubt: four facts in a row, each with its source beside it.',
          example: 'Ad says “all natural.” Label lists two dyes (label). Dyes are made in a lab (maker’s site).',
        },
      },
      { say: 'Next time, objections at speed: hearing them coming, making them stick, and keeping a record an appeals court can read.' },
    ],
    recap: [
      'Control begins in preparation: every cross question has a source, and you use the witness’s own words.',
      'When a witness runs, repeat the exact question calmly. If he keeps dodging, ask the judge to direct him to answer.',
      'Lay the facts in a row and stop. The conclusion belongs in closing, where the witness cannot answer back.',
      'Rule 611(c)(2) lets you lead the other side’s party or a witness tied to them, even when you call him.',
    ],
    words: [
      { term: 'runaway witness', means: 'a witness who answers with speeches instead of the question asked' },
      { term: 'chapter', means: 'a short group of cross questions that proves one point' },
      { term: 'one question too many', means: 'asking the witness to agree to your conclusion, which lets him deny it' },
      { term: 'adverse party', means: 'the other side in the case, who may be led even on your own direct' },
      { term: 'source', means: 'the document or testimony that proves the fact in a cross question' },
    ],
    homework: {
      deed: 'Write and practice a source-backed cross chapter on a product claim',
      how: '1. Pick an ad or product label that makes a claim you doubt. 2. Find two or three public sources (the label, the maker’s site, a consumer report). 3. Write a chapter of five to seven leading questions, each with its source in brackets. 4. Read it aloud to a friend playing the maker, and repeat the question each time they dodge. About thirty minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'law402-8',
    title: 'Practice: objections at speed, and keeping the record',
    minutes: 14,
    goals: [
      'Spot the five most common objections as a question is asked',
      'Lay a business-records foundation and make an offer of proof',
      'Check your own trial work against a short list',
    ],
    steps: [
      {
        say: 'In a real trial you have about a second. The question ends, and you must stand before the witness answers. Speed comes from knowing a short list well.',
        board: {
          title: 'LAW 402 · Lesson 8: Objections at speed',
          lines: [
            'Object before the answer, with a ground',
            'Know the five you will use most',
            'Make the record: an offer of proof',
            'Check your own work afterward',
          ],
        },
      },
      {
        say: 'Here are the five you will hear most.',
        board: {
          title: 'The working five',
          lines: [
            'Leading (on direct)',
            'Hearsay',
            'Speculation, or no personal knowledge',
            'Lack of foundation',
            'Relevance, or unfair prejudice (Rule 403)',
          ],
        },
      },
      { say: 'Listen to the question as it forms. By its third word you can often hear where it is going. Be half out of your chair by the question mark.' },
      { say: 'Others exist: asked and answered, argumentative, compound, beyond the scope. But those five cover most of what a new trial lawyer will need.' },
      { say: 'Object only when it matters. Every objection is noticed by the jury. Win the ones that change the evidence, and let the harmless ones go.' },
      { say: 'Hearsay is the one to know cold: a statement made out of court, offered to prove it is true. Ask: who said it, where, and why do we need it now?' },
      {
        check: {
          ask: 'On direct, Walt is asked what a man beside him said. “He said the van ran the red.” The best objection?',
          replies: [
            'Hearsay: an out-of-court statement offered to prove the van ran the red',
            'Leading',
            'Beyond the scope',
            'Asked and answered',
          ],
          right: 0,
          why: 'It is offered for its truth, so it is hearsay. An exception such as a present sense impression or excited utterance might let it in, so be ready for that reply.',
        },
      },
      {
        say: 'Fastlane’s log is hearsay too, but it fits the business records exception, Rule 803(6), once its foundation is laid.',
        board: {
          title: 'Business records, Rule 803(6)',
          lines: [
            'Made at or near the time',
            'By someone with knowledge',
            'Kept in the regular course of business',
            'Making it was a regular practice',
            'Shown by a custodian or a certification',
          ],
        },
      },
      { say: 'If the judge sustains an objection to your evidence, the record must show what you lost. That is an offer of proof, under Rule 103(a)(2).' },
      { say: 'At sidebar, tell the judge what the witness would have said and why it is admissible. Without that, an appeals court cannot judge the error.' },
      { say: 'If the judge ruled definitively before trial, on a motion in limine, you need not object again at trial: Rule 103(b). If it was tentative, object.' },
      {
        check: {
          ask: 'Your key question is objected to and the objection is sustained. Why make an offer of proof?',
          replies: [
            'To argue with the judge in front of the jury',
            'To force a mistrial',
            'So the record shows what the evidence would have been, for appeal',
            'Because the jury must hear it anyway',
          ],
          right: 2,
          why: 'An appeals court reads only the record. If it does not show what the excluded answer was, the court cannot tell whether excluding it mattered.',
        },
      },
      {
        say: 'Last, check your own work. After a practice trial, watch the recording or read the transcript with a short list beside you.',
        board: {
          title: 'Your self-check',
          lines: [
            'Did I lead on direct?',
            'Did I ask “why” on cross?',
            'Did I object late, or with no ground?',
            'Was each exhibit admitted before I used it?',
            'Did I ask one question too many?',
          ],
        },
      },
      {
        lab: {
          title: 'Objections at the bench',
          at: 0,
          intro: 'Come up to the bench. The judge will play three questions from a practice trial. Object in time, and with the right ground.',
          steps: [
            {
              do: 'Hear question one',
              ask: 'On direct: “And the light was red, wasn’t it?” Your ground?',
              replies: ['Hearsay', 'Leading', 'Speculation'],
              right: 1,
              why: 'It suggests the answer to a friendly witness on direct, which Rule 611(c) does not allow.',
            },
            {
              do: 'Hear question two',
              ask: '“What was Dale thinking as he drove up?” Your ground?',
              replies: ['Speculation: no witness can know another’s thoughts', 'Leading', 'Beyond the scope'],
              right: 0,
              why: 'A witness may testify only to what he perceived. Another person’s thoughts are guesswork.',
            },
            {
              do: 'Hear question three',
              ask: 'You offer the log; Fastlane objects, hearsay. What lets it in?',
              replies: [
                'Dale says he trusts it',
                'A custodian or certification: made at the time, in the regular course',
                'The jury reads it first and decides',
              ],
              right: 1,
              why: 'Rule 803(6) admits a business record once its foundation is shown by a custodian, another qualified witness or a certification.',
            },
            {
              do: 'Hear the ruling',
              see: 'The judge nods. “Overruled. Plaintiff’s Exhibit 7 is admitted.” Odessa stamps it. The log is now evidence the jury may see.',
            },
          ],
          record: 'Write the five working objections and one example question for each.',
          after: 'Quick, short, with a ground. A good objection sounds like a fact, not a complaint.',
        },
      },
      {
        code: {
          title: 'An offer of proof',
          kind: 'write',
          prompt: 'The judge sustained Fastlane’s hearsay objection when you asked Walt what the bakery owner shouted. At sidebar, make your offer of proof in two to four sentences: what Walt would say, and why it is admissible.',
          starter: 'Your Honor, I disagree with that ruling.',
          tests: [
            { name: 'Says what the witness would say', uses: 'would (testify|say|tell)', flags: 'i' },
            { name: 'Names an exception', uses: 'excited utterance|present sense impression|803\\((1|2)\\)', flags: 'i' },
            { name: 'Says what the statement was about', uses: 'red', flags: 'i' },
            { name: '2 to 4 sentences', sentences: [2, 4] },
            { name: '30 to 100 words', words: [30, 100] },
          ],
          hints: [
            'First: “If allowed, Walt would testify that …” Then name the exception and why it fits. Then ask that it be admitted.',
            'Seconds after the crash, the bakery owner shouted that the van had run the red light. That is an excited utterance under Rule 803(2) …',
          ],
          solution: 'Your Honor, if allowed, Walt would testify that seconds after the crash the bakery owner ran out and shouted that the van had just run the red light. The statement is an excited utterance under Rule 803(2), made while she was still under the stress of seeing the crash. We ask that it be admitted.',
          review: 'A good offer of proof states exactly what the witness would say, gives the legal ground for admitting it, and is short enough to make at sidebar.',
          after: 'Even if the judge still says no, the record now shows what was kept out. That is how you protect an appeal.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain in your own words what hearsay is, and why courts are wary of it.',
          look: ['out of court', 'truth', 'cross'],
          model: 'Hearsay is a statement made outside court, offered to prove it is true. Courts are wary because the person who said it was not under oath and cannot be cross-examined.',
        },
      },
      { say: 'That ends practice. Next unit is the work itself: how trial lawyers really get a case ready, with real deadlines, documents and people.' },
    ],
    recap: [
      'Object before the answer, standing, with a ground. Leading, hearsay, speculation, foundation and relevance cover most of what you will need.',
      'A business record comes in under Rule 803(6) with its foundation, shown by a custodian or a written certification.',
      'When your evidence is excluded, make an offer of proof at sidebar so the record shows what was lost (Rule 103(a)(2)).',
      'After every practice trial, check your work: leading on direct, “why” on cross, late objections, exhibits not admitted, one question too many.',
    ],
    words: [
      { term: 'hearsay', means: 'an out-of-court statement offered to prove the truth of what it says' },
      { term: 'business records exception', means: 'Rule 803(6): regularly kept records made at the time may come in despite hearsay' },
      { term: 'custodian', means: 'the person who keeps an organization’s records and can lay their foundation' },
      { term: 'offer of proof', means: 'telling the judge, on the record, what excluded evidence would have shown' },
      { term: 'excited utterance', means: 'a statement made under the stress of a startling event, admitted under Rule 803(2)' },
      { term: 'preserve error', means: 'make the objection or offer the record needs so an appeal can raise it' },
    ],
    homework: {
      deed: 'Watch a recorded trial and log every objection with its ground and ruling',
      how: '1. Find a recorded trial session online (many state courts and Court TV post them). 2. Watch twenty minutes. 3. Log each objection: the question, the ground given, sustained or overruled. 4. Mark any objection you would have made that nobody did, and why.',
      link: 'https://www.law.cornell.edu/rules/fre',
    },
  },
  // ═════════════════════════════════════════════ Unit 3 · On the Job
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'law402-9',
    title: 'On the job: getting a case ready for trial',
    minutes: 14,
    goals: [
      'Put a trial’s deadlines and documents in order, from disclosures to the pretrial order',
      'Build a trial notebook and budget the trial’s time',
      'Tell the client, in plain words, what comes next',
    ],
    steps: [
      {
        say: 'Unit three is the job as it is really done. Monday morning, the partner says: “Ortiz goes to trial in eight weeks. Get it ready.” Where do you start?',
        board: {
          title: 'LAW 402 · Lesson 9: Getting a case ready',
          lines: [
            'The case: a partner hands you Ortiz',
            'Disclosures and the final pretrial order',
            'Motions in limine and jury instructions',
            'The trial notebook and the clock',
            'Telling the client what comes next',
          ],
        },
      },
      { say: 'With the court’s scheduling order and local rules. Every judge sets dates: disclosures, motions, the pretrial conference. Calendar each one first.' },
      {
        say: 'In federal court, the big ones come from two rules. State courts differ, so check yours.',
        board: {
          title: 'Federal deadlines to know',
          lines: [
            'Rule 26(a)(3): witnesses, depositions, exhibits',
            'Due 30 days before trial, unless the court says otherwise',
            'Objections to them: within 14 days after',
            'Rule 16: final pretrial conference and order',
          ],
        },
      },
      { say: 'The final pretrial order matters most. It lists the claims, the witnesses and the exhibits. What is left out of it may be kept out of the trial.' },
      {
        check: {
          ask: 'A witness you meant to call is missing from the final pretrial order. What is the real risk?',
          replies: [
            'None: you may call anyone you like',
            'The case is dismissed at once',
            'The jury is told you hid him',
            'The judge may refuse to let him testify',
          ],
          right: 3,
          why: 'The pretrial order controls the trial, and it can be changed only to prevent manifest injustice. A witness left off it may be barred.',
        },
      },
      { say: 'Motions in limine come next: asking the judge before trial to keep something out or let it in. Fastlane may target the log; you, Maria’s old ticket.' },
      {
        say: 'Then the instructions the jury will hear, and the questions it will answer.',
        board: {
          title: 'Jury instructions and the verdict form',
          lines: [
            'Most courts publish pattern instructions',
            'Draft yours early: they shape your closing',
            'The verdict form: the questions jurors answer',
            'Object to bad ones on the record (Rule 51)',
          ],
        },
      },
      { say: 'Read the instructions before you write your opening. You will promise the jury evidence on each question the verdict form asks.' },
      {
        say: 'Everything lives in one place: the trial notebook.',
        board: {
          title: 'The trial notebook',
          lines: [
            'Case theory and theme on page one',
            'Witness tabs: outline, deposition cites, exhibits',
            'Exhibit list with status: offered, admitted',
            'Motions, rulings and jury instructions',
            'Opening and closing drafts',
          ],
        },
      },
      { say: 'Most firms keep it digitally now, in trial software or shared folders, with a paper copy for court. The rule is the same: one place for everything.' },
      { say: 'Trial time is limited. Many judges give each side a set number of hours, and the clock runs on your questions. Plan your minutes like money.' },
      {
        solve: {
          title: 'Budgeting trial time',
          prompt: 'The judge gives each side 5 hours. Your opening takes 20 minutes, your closing 30, and your direct examinations of four witnesses 150 minutes in all. How many minutes are left for cross-examining Fastlane’s witnesses?',
          answer: 100,
          unit: 'minutes',
          hints: [
            'Turn the 5 hours into minutes first.',
            '5 × 60 = 300 minutes. Subtract 20, 30 and 150.',
          ],
          solution: '5 hours × 60 = 300 minutes. 300 − 20 − 30 − 150 = 100 minutes for cross.',
          after: 'A hundred minutes for four or five crosses: that is why each chapter must earn its place.',
        },
      },
      {
        check: {
          ask: 'Where does your case theory belong in the trial notebook?',
          replies: [
            'On the first page, so every part answers to it',
            'At the back, in an appendix',
            'Nowhere: it lives in your head',
            'In the exhibit list',
          ],
          right: 0,
          why: 'Every witness outline, exhibit and argument should serve the theory. On page one, it is the test you hold each piece against.',
        },
      },
      { say: 'Last, tell the client. Maria needs the date, what trial is like, and when you will meet to prepare her testimony. Write it the way you would say it.' },
      {
        code: {
          title: 'An email to the client',
          kind: 'write',
          prompt: 'Write Maria an email: the trial date (June 15), a prep meeting you propose, what to bring, and an invitation to ask questions. Plain words, no legal jargon.',
          starter: 'Dear Maria, pursuant to the scheduling order, voir dire commences forthwith.',
          tests: [
            { name: 'Gives the trial date', uses: 'June 15' },
            { name: 'Proposes a meeting', uses: 'meet|meeting', flags: 'i' },
            { name: 'Says what to bring', uses: 'bring', flags: 'i' },
            { name: 'Invites questions', uses: 'question', flags: 'i' },
            { name: 'No legal jargon', lacks: 'voir dire|in limine|pursuant|heretofore|hereinafter|forthwith', flags: 'i' },
            { name: '50 to 150 words', words: [50, 150] },
          ],
          hints: [
            'Lead with the news (the date), then the meeting, then what to bring, then an open door for questions.',
            'Your trial is set for June 15. I would like to meet on … Please bring … If you have any questions, …',
          ],
          solution: 'Dear Maria,\n\nYour trial is set to begin on June 15 at the county courthouse. I would like to meet with you on June 1 at 4 p.m. at our office to go over your testimony and walk through what a trial day is like. Please bring your medical bills, any notes you made after the crash, and the photos of your car. It is normal to feel nervous; we will practice until it feels familiar. If you have any questions before then, call or email me.\n\nBest,\nAlex',
          review: 'A good client email puts the news first, says exactly what happens next and what the client must do, uses no jargon, and leaves the door open for questions.',
          after: 'Clear and kind. Clients remember how a lawyer made them feel the month before trial.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'List, in order, the deadlines and documents you would put on the calendar for a trial eight weeks away.',
          example: 'Disclosures (30 days out), objections (14 days later), motions in limine, instructions, pretrial conference, notebook.',
        },
      },
      { say: 'Next time, the evening before Walt testifies: how to prepare a witness well, and where preparation becomes coaching.' },
    ],
    recap: [
      'Start with the scheduling order and local rules. Federal Rule 26(a)(3) disclosures are due 30 days before trial, objections 14 days after.',
      'The final pretrial order controls the trial; a witness or exhibit left out of it may be barred.',
      'Motions in limine, pattern jury instructions and the verdict form shape the trial before it starts. Read them before writing the opening.',
      'Keep one trial notebook with the theory on page one, budget the trial’s minutes, and tell the client plainly what comes next.',
    ],
    words: [
      { term: 'scheduling order', means: 'the court’s order setting a case’s deadlines' },
      { term: 'pretrial disclosures', means: 'the lists of witnesses, deposition testimony and exhibits each side will use at trial' },
      { term: 'final pretrial order', means: 'the order, after the final conference, that sets what will be tried and with what' },
      { term: 'pattern jury instructions', means: 'a court’s standard, approved wording of the law for jurors' },
      { term: 'verdict form', means: 'the written questions the jury answers to give its decision' },
      { term: 'trial notebook', means: 'the organized file, on paper or screen, that holds everything a lawyer needs in court' },
    ],
    homework: {
      deed: 'Find your state’s pattern jury instructions and outline one claim’s elements',
      how: '1. Search for your state’s civil pattern jury instructions (most courts post them free online). 2. Find the instruction for negligence or another claim you know. 3. List its elements in your own words. 4. Under each, write one piece of evidence that would prove it in a car-crash case. Save the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'law402-10',
    title: 'On the job: preparing a witness, honestly',
    minutes: 14,
    goals: [
      'Run a witness preparation session that covers the room, the record and practice',
      'Tell lawful preparation from coaching false testimony (Rules 3.3 and 3.4)',
      'Explain what a witness may be paid, and what Rule 615 asks of witnesses',
    ],
    steps: [
      {
        say: 'Today’s case: Walt comes to the office the evening before he testifies. He is nervous, and he asks, “What should I say?” The honest answer: the truth.',
        board: {
          title: 'LAW 402 · Lesson 10: Witness preparation',
          lines: [
            'Preparing is lawful; scripting is not',
            'Rule 3.4: no false testimony, no paid stories',
            'Rule 615: witnesses kept out of the courtroom',
            'Practice the questions, never the answers',
          ],
        },
      },
      { say: 'Preparation is not only allowed; a lawyer who skips it may fail the client. Explain the courtroom, review his statement, practice the questions.' },
      {
        say: 'A good session covers five things.',
        board: {
          title: 'What preparation covers',
          lines: [
            'The room: who sits where, the oath, the microphone',
            'His own statement and deposition, read again',
            'A practice direct, then a tough mock cross',
            '“If you don’t know or don’t remember, say so.”',
            'Hear the whole question; pause; answer only it',
          ],
        },
      },
      { say: 'Where is the line? Under Model Rule 3.4(b), a lawyer may not help a witness testify falsely. Suggesting a fact he does not remember crosses it.' },
      { say: 'Watch your words. “Is it possible the light was red?” plants a memory. “What did you see?” draws one out. Ask; don’t tell.' },
      {
        check: {
          ask: 'Walt says, “I don’t remember whether I saw the light itself.” Which response is proper?',
          replies: [
            'Then just say you saw it turn red; it helps Maria',
            'Don’t mention the light at all on the stand',
            'Testify only to what you remember; if you don’t remember, say so',
            'Agree with whatever I ask you',
          ],
          right: 2,
          why: 'A lawyer may help a witness tell the truth clearly but may never supply a fact the witness does not remember (Model Rule 3.4(b)).',
        },
      },
      {
        say: 'Money is a trap too. You may pay a fact witness’s expenses and reasonable pay for time lost from work. Never pay for testimony or a result.',
        board: {
          title: 'Paying witnesses',
          lines: [
            'Fact witness: expenses and reasonable lost time',
            'Expert: a reasonable fee for time and study',
            'Never a fee for what is said',
            'Never a fee that depends on winning',
          ],
        },
      },
      { say: 'An expert may be paid a reasonable fee for time and study, but never a fee that depends on winning. That would give her a reason to say what helps.' },
      {
        check: {
          ask: 'A fact witness asks to be paid $500 if Maria wins. What do you say?',
          replies: [
            'Yes, if the client agrees',
            'Yes, but only after the trial',
            'Yes, if it is in writing',
            'No: you may cover expenses and lost time, never pay for testimony or the result',
          ],
          right: 3,
          why: 'Paying a witness on the outcome invites false testimony and is forbidden. Reimbursing reasonable expenses and lost time is allowed.',
        },
      },
      {
        say: 'One more rule he must know before he walks in.',
        board: {
          title: 'Rule 615: excluding witnesses',
          lines: [
            'On request, witnesses wait outside until called',
            'So no one shapes a story to fit another’s',
            'The court may also bar sharing testimony with them',
            'A party, or a needed person, may stay',
          ],
        },
      },
      { say: 'So tell Walt plainly: once the rule is invoked, do not talk about your testimony with other witnesses, and do not read or watch accounts of the trial.' },
      { say: 'And if your own witness lies on the stand? Model Rule 3.3 says you must take reasonable remedial measures, which can mean telling the court.' },
      { say: 'Remote testimony is common now. Test the camera and sound with him, keep notes out of his reach, and make sure no one else is in the room.' },
      {
        lab: {
          title: 'A prep session with Walt',
          at: 1,
          intro: 'Walt is in the witness chair after hours, practicing. You play Fastlane’s lawyer for a few questions.',
          steps: [
            {
              do: 'Ask a mock cross question',
              see: 'You ask, “You’re Maria’s cousin?” Walt reddens. “So what? I’m telling the truth!” He half rises from the chair.',
            },
            {
              do: 'Coach the manner, not the facts',
              ask: 'What do you tell him?',
              replies: [
                'Say you barely know her',
                'Answer just the question, calmly: “Yes, I am.” The truth is fine',
                'Refuse to answer that one',
              ],
              right: 1,
              why: 'You may help him with how he answers: calm, short, only the question. You may never change what is true.',
            },
            {
              do: 'Try the deposition chapter',
              ask: 'He now wants to say he saw the light after all. What do you do?',
              replies: [
                'Let him: it helps',
                'Tell him to skip it',
                'Remind him to testify only to what he remembers, and review his deposition with him',
              ],
              right: 2,
              why: 'A changed memory that helps your side is a warning sign. Show him his sworn words and ask him to testify only to what he truly recalls.',
            },
            {
              do: 'Close the session',
              see: 'Walt nods. “The truth, short, and wait for the whole question.” You give him the courthouse address, the time, and your cell number.',
            },
          ],
          record: 'Write the line between preparing a witness and coaching one, with one example of each.',
          after: 'A calm, honest witness is worth more than a polished one. Juries can tell the difference.',
        },
      },
      {
        code: {
          title: 'A message to the witness',
          kind: 'write',
          prompt: 'Write a short message to Walt before trial: when and where to come, to tell the truth, to say so if he doesn’t remember, not to discuss his testimony with other witnesses, and who to call with questions.',
          starter: 'Walt, just say you saw the light turn red.',
          tests: [
            { name: 'Gives a time', uses: '\\d', flags: '' },
            { name: 'Asks for the truth', uses: 'truth', flags: 'i' },
            { name: 'Allows “I don’t remember”', uses: 'remember', flags: 'i' },
            { name: 'Warns against discussing testimony', uses: 'discuss|talk about', flags: 'i' },
            { name: 'Says who to call', uses: 'call|text|email', flags: 'i' },
            { name: 'Does not tell him what to say he saw', lacks: 'say (that )?you saw', flags: 'i' },
            { name: '50 to 150 words', words: [50, 150] },
          ],
          hints: [
            'Logistics first (time, place, room), then the three honest rules, then your number.',
            'Please come to Courtroom 4 at 9 a.m. on June 16. Tell the truth. If you don’t remember something, say so. Please don’t discuss …',
          ],
          solution: 'Walt, thank you for helping. Please come to Courtroom 4 of the county courthouse at 9 a.m. on June 16 and wait in the hallway until you are called. On the stand, tell the truth, listen to the whole question, and answer only that question. If you don’t know or don’t remember something, say so; that is a fine answer. Please don’t discuss your testimony with other witnesses or read news about the trial. If you have any questions, call me at the office.',
          review: 'A good witness letter covers the logistics, asks only for the truth, allows “I don’t remember,” explains the rule on witnesses, and gives a contact. It never suggests what to say.',
          after: 'Nothing in it tells him what he saw. Every line of it could be read aloud in court without embarrassment.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain the line between preparing a witness and coaching one.',
          look: ['truth', 'suggest', 'practice'],
          model: 'Preparing means explaining the courtroom, reviewing what the witness said and practicing questions so he can tell the truth clearly. Coaching means suggesting facts or answers he does not remember, which is forbidden.',
        },
      },
      { say: 'Next time, the expert witness and the screens in the courtroom: how data, not just memory, can prove the light was red.' },
    ],
    recap: [
      'Preparing a witness is part of the job: the room, his statements, practice. Supplying facts he does not remember is forbidden (Rule 3.4(b)).',
      'A fact witness may be paid expenses and reasonable lost time; an expert a reasonable fee. Never pay for testimony or on the outcome.',
      'Under Rule 615 witnesses can be kept out of the courtroom and told not to share testimony. Tell yours so.',
      'If your own witness lies, Model Rule 3.3 requires reasonable remedial measures, up to telling the court.',
    ],
    words: [
      { term: 'witness preparation', means: 'getting a witness ready to testify truthfully and clearly' },
      { term: 'coaching', means: 'improperly suggesting what a witness should say' },
      { term: 'Rule 615', means: 'the federal rule letting the court exclude witnesses so they cannot hear each other' },
      { term: 'remedial measures', means: 'steps a lawyer must take to correct false evidence, up to telling the court' },
      { term: 'contingent fee', means: 'a payment that depends on the result; never allowed for a witness' },
    ],
    homework: {
      deed: 'Write a one-page witness guide for a meeting or hearing you might attend',
      how: '1. Pick a real setting where someone might speak on the record: a small claims hearing, a city council comment, a school board meeting. 2. Look up its public rules online. 3. Write a one-page guide: where to go, how to speak, telling the truth, saying “I don’t know.” 4. Keep it general; it is a guide, not legal advice for anyone’s case.',
      link: 'https://www.americanbar.org/groups/professional_responsibility/publications/model_rules_of_professional_conduct/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'law402-11',
    title: 'On the job: expert witnesses and courtroom screens',
    minutes: 14,
    goals: [
      'Apply Rule 702, as amended in 2023, to an expert’s opinion',
      'Direct an expert so a jury follows her method and her data',
      'Use illustrative aids and courtroom technology without disaster',
    ],
    steps: [
      {
        say: 'The partner calls again: Fastlane hired an accident reconstructionist who says the light was yellow. We need our own expert, and a plan for theirs.',
        board: {
          title: 'LAW 402 · Lesson 11: Experts and screens',
          lines: [
            'Rule 702: the judge is the gatekeeper',
            'Since 2023: shown more likely than not',
            'Directing an expert: who, method, opinion',
            'Illustrative aids and courtroom tech',
          ],
        },
      },
      { say: 'Unlike other witnesses, an expert may give opinions. In exchange, the judge checks the opinion before the jury hears it. That is gatekeeping.' },
      {
        say: 'Here is the rule, as it reads today.',
        board: {
          title: 'Rule 702, as amended in 2023',
          lines: [
            'Knowledge that will help the jury',
            'Based on sufficient facts or data',
            'The product of reliable principles and methods',
            'Reliably applied to this case’s facts',
            'Shown to the judge: more likely than not',
          ],
        },
      },
      { say: 'The 2023 change made it plain: the side offering the expert must show each requirement is more likely than not met. Some courts had been looser.' },
      { say: 'Federal courts and most states use Daubert. Some, including New York and Illinois, still use the older Frye test: is the method generally accepted?' },
      {
        check: {
          ask: 'Under Rule 702 as amended in 2023, who must show the expert’s opinion is reliable, and how strongly?',
          replies: [
            'The other side, beyond a reasonable doubt',
            'No one: the jury decides with no test',
            'The judge, only if both sides agree',
            'The side offering the expert, more likely than not',
          ],
          right: 3,
          why: 'The proponent must show the court that each requirement of Rule 702 is more likely than not met. Weak opinions should not reach the jury at all.',
        },
      },
      { say: 'Experts work from data. The van’s telematics logged its speed each second, and the city keeps the signal’s timing. Let’s do what our expert will do.' },
      {
        solve: {
          title: 'Was it red?',
          prompt: 'The city’s records say the Mill Street yellow lasts 3.5 seconds. The van’s telematics show it 330 feet from the stop line, holding 44 feet per second, when the yellow began. How many seconds had the light been red when the van reached the line?',
          answer: 4,
          tolerance: 0.05,
          unit: 'seconds',
          accept: ['4.0'],
          hints: [
            'First find how long the van took to reach the line: distance ÷ speed.',
            '330 ÷ 44 = 7.5 seconds. The light turned red 3.5 seconds after the yellow began.',
          ],
          solution: 'Time to the line: 330 ÷ 44 = 7.5 seconds. The light turned red at 3.5 seconds. 7.5 − 3.5 = 4.0 seconds of red before the van crossed.',
          after: 'Four seconds is a long red. That number turns Walt’s word into data.',
        },
      },
      { say: 'That is why you hire an expert. But a number is only as good as its source, so she must explain where the data came from and how she checked it.' },
      {
        say: 'Direct her in a set order, and keep her teaching, not lecturing.',
        board: {
          title: 'Directing an expert',
          lines: [
            'Who she is: training and experience, briefly',
            'What she did: the data and the method',
            'What she found, in plain words',
            'Teach the jury; never lecture them',
            'Bring out her fee yourself',
          ],
        },
      },
      { say: 'Expect Fastlane to cross her on her fee and her data. Say her fee on direct, so it is no surprise, and make sure her numbers match the records.' },
      { say: 'Screens help. A diagram, animation or timeline may be used as an illustrative aid under Rule 107. It helps the jury follow; it is not evidence.' },
      {
        check: {
          ask: 'Your animation of the crash is used as an illustrative aid. What is true of it?',
          replies: [
            'It helps the jury follow testimony, and usually does not go to the jury room',
            'It is evidence the jury takes to deliberate',
            'It needs no disclosure to the other side',
            'Only experts may ever use one',
          ],
          right: 0,
          why: 'Under Rule 107 an illustrative aid is not evidence. It may not go to the jury room unless the parties agree or the court orders, and it must be fair to the data.',
        },
      },
      {
        say: 'Then the hardware. A blank screen in front of a jury costs more than any lost objection.',
        board: {
          title: 'Courtroom tech, days before',
          lines: [
            'Visit the courtroom; learn its system',
            'Test the screen, cables, sound and adapters',
            'Bring a backup: paper copies, a second laptop',
            'Exhibit numbers on every slide',
          ],
        },
      },
      {
        lab: {
          title: 'The timeline, from the jury box',
          at: 2,
          intro: 'Come to the jury box. Our expert’s timeline is on the screen. Sit where the jurors sit and judge it as they will.',
          steps: [
            {
              do: 'Look from the back row',
              see: 'From the back row, the small numbers blur into gray. Only the big red bar, four seconds long, reads clearly.',
            },
            {
              do: 'Choose a fix',
              ask: 'What makes the timeline work for jurors?',
              replies: [
                'More numbers in smaller type',
                'Fewer words, big type, the four seconds of red standing out',
                'A full transcript beside it',
              ],
              right: 1,
              why: 'A jury reads a screen at a distance and for seconds. One clear point in big type beats a page of detail.',
            },
            {
              do: 'Hear Fastlane’s objection',
              ask: 'Fastlane objects that the animation shows the van speeding up, which no data shows. Your best answer?',
              replies: [
                'Correct the animation so it matches the data exactly',
                'Say animations need not be accurate',
                'Withdraw the expert',
              ],
              right: 0,
              why: 'An illustrative aid must fairly show the evidence. A flaw the data does not support can get the whole aid excluded, and costs you trust.',
            },
            {
              do: 'Run it again',
              see: 'The corrected timeline plays: yellow, then four full seconds of red before the van’s icon crosses the line. By the door, Dutch raises an eyebrow.',
            },
          ],
          record: 'Write three rules for a slide or chart a jury will see from across a room.',
          after: 'Check every aid from the back row of the jury box. If they cannot read it, it does not exist.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write three questions you would ask an expert about her method, in plain words a juror would follow.',
          example: 'Where did the speed data come from? How did you check it? What would change your answer?',
        },
      },
      { say: 'Next time: the evidence closes, the jury decides, and the deadlines start. And then the report to the partner.' },
    ],
    recap: [
      'Under Rule 702 the judge is the gatekeeper. Since 2023 the side offering an expert must show each requirement is more likely than not met.',
      'Most courts use Daubert; some states, such as New York and Illinois, still use Frye. Check the test where you practice.',
      'Direct an expert in order: who she is, the data and method, the opinion in plain words. Bring out her fee yourself.',
      'Illustrative aids (Rule 107) help the jury follow but are not evidence. They must fit the data, and the tech must be tested days before.',
    ],
    words: [
      { term: 'expert witness', means: 'a witness with special knowledge who may give opinions' },
      { term: 'gatekeeper', means: 'the judge’s role of screening expert opinions before the jury hears them' },
      { term: 'Daubert', means: 'the Supreme Court’s 1993 test for the reliability of expert evidence' },
      { term: 'Frye test', means: 'an older test, still used in some states: is the method generally accepted?' },
      { term: 'telematics', means: 'data a vehicle records and sends, such as speed and location each second' },
      { term: 'illustrative aid', means: 'a chart, model or animation that helps the jury understand evidence but is not itself evidence' },
    ],
    homework: {
      deed: 'Turn a public data set into one clear chart and explain it in one minute',
      how: '1. Find a small public data set (local traffic crashes, weather, sports stats). 2. Make one chart in a spreadsheet that makes a single point. 3. Check it from across the room: big type, few words. 4. Record a one-minute explanation of your method and what the chart shows, as an expert would on direct.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'law402-12',
    title: 'On the job: verdict, post-trial motions and the report',
    minutes: 14,
    goals: [
      'Meet a Rule 50 motion and protect the record at the charge conference',
      'Count the post-trial deadlines that start with the judgment',
      'Report the result to the partner and the client, clearly and on time',
    ],
    steps: [
      {
        say: 'The evidence closes. Fastlane moves under Rule 50(a): no reasonable jury could find for Maria. You answer with your proof chart.',
        board: {
          title: 'LAW 402 · Lesson 12: After the evidence',
          lines: [
            'Judgment as a matter of law: Rule 50',
            'The charge conference and the verdict form',
            'After the verdict: the 28-day clocks',
            'Report to the partner and to the client',
          ],
        },
      },
      { say: 'This is why you mapped every element to a witness or exhibit in lesson 5. A gap you cannot fill now is how cases end before a jury ever decides.' },
      { say: 'In federal court, a party who wants to renew that motion after the verdict must make it first, before the case goes to the jury. Make it, or lose it.' },
      {
        say: 'Then the judge and lawyers settle what the jury will be told.',
        board: {
          title: 'The charge conference',
          lines: [
            'Judge and lawyers settle the instructions',
            'Offer yours; object to theirs, with reasons',
            'Rule 51: object on the record, before the charge',
            'Check the verdict form question by question',
          ],
        },
      },
      {
        check: {
          ask: 'Why object to a bad jury instruction on the record before it is given?',
          replies: [
            'Objections are allowed only in writing after trial',
            'To make the jury dislike the other side',
            'Otherwise the error may be lost on appeal',
            'The judge must then change it',
          ],
          right: 2,
          why: 'Rule 51 requires a clear objection on the record, with its grounds, before the jury is instructed. Without it, an appeal can review only plain error.',
        },
      },
      { say: 'The jury returns: yes on question one, $185,000 for Maria. Now the clock starts again, and the deadlines are short and strict.' },
      {
        say: 'Here are the federal civil clocks. Your state’s may differ.',
        board: {
          title: 'Federal post-trial clocks (civil)',
          lines: [
            'Rule 50(b) renewed motion: 28 days after judgment',
            'Rule 59 new trial or to amend: 28 days',
            'Notice of appeal: usually 30 days (FRAP 4)',
            'A timely 50(b) or 59 motion resets that clock',
            'The court cannot extend the 28 days',
          ],
        },
      },
      {
        solve: {
          title: 'Counting the days',
          prompt: 'Judgment on the verdict is entered on July 3. Fastlane wants a new trial under Rule 59, which allows 28 days after entry of judgment. On what day of July is the motion due? (Assume that day is a weekday.)',
          answer: 31,
          unit: 'July',
          accept: ['July 31'],
          hints: [
            'Start counting the day after July 3. Day 1 is July 4.',
            'July 3 + 28 days = July 31.',
          ],
          solution: 'Rule 6(a): exclude the day of entry and count every day after it, weekends included. July 3 + 28 = July 31. Had it fallen on a weekend or legal holiday, it would run to the next court day.',
          after: 'Firms calendar these twice, by two people. One missed day can end an appeal.',
        },
      },
      { say: 'The count is Rule 6(a): every day, weekends too, from the day after entry. A last day on a weekend or holiday runs to the next court day.' },
      { say: 'Talk to jurors afterward? Model Rule 3.5 allows it once they are discharged, unless a law or order forbids it or the juror declines.' },
      {
        check: {
          ask: 'Mid-trial, Fastlane offers $120,000 to settle. Who decides whether to accept?',
          replies: [
            'The lawyer, who knows the case best',
            'Maria, once you tell her promptly and give your advice',
            'The judge',
            'The partner',
          ],
          right: 1,
          why: 'Whether to settle is the client’s decision (Model Rule 1.2(a)). The lawyer must pass on the offer at once, with honest advice, even in the middle of trial.',
        },
      },
      {
        say: 'Then the report. The partner wants it short.',
        board: {
          title: 'A report up the chain',
          lines: [
            'The result, in the first line',
            'Deadlines now running, with dates',
            'What mattered, in two sentences',
            'Your recommended next step',
            'Short enough to read on a phone',
          ],
        },
      },
      { say: 'Tell Maria the same day, in plain words: what the verdict means, that Fastlane may seek a new trial or appeal, and when money might come.' },
      { say: 'Win or lose, debrief. Write down what worked and what you would change while it is fresh. Good trial lawyers keep that file for years.' },
      {
        code: {
          title: 'The report to the partner',
          kind: 'write',
          prompt: 'Write a short email to the partner after the verdict: the result ($185,000 for Maria), the post-trial deadlines now running, one thing that won or nearly lost the case, and the next step you recommend.',
          starter: '',
          tests: [
            { name: 'Gives the result', uses: '185,000|185000' },
            { name: 'Names the 28-day deadlines', uses: '28 days|28-day', flags: 'i' },
            { name: 'Mentions appeal', uses: 'appeal', flags: 'i' },
            { name: 'Recommends a next step', uses: 'recommend|suggest|next step|propose', flags: 'i' },
            { name: '60 to 170 words', words: [60, 170] },
          ],
          hints: [
            'Line one is the result. Then the deadlines with dates, then what mattered, then your recommendation.',
            'The jury found for Maria and awarded $185,000. Judgment was entered July 3, so Fastlane’s Rule 50(b) and 59 motions are due within 28 days … I recommend …',
          ],
          solution: 'Jordan,\n\nThe jury found for Maria and awarded $185,000. Judgment was entered July 3, so any Rule 50(b) or Rule 59 motion from Fastlane is due within 28 days, by July 31. The 30-day appeal clock runs from judgment unless such a motion is filed. What mattered most was the log: the jury heard Dale was 14 minutes behind, and our expert’s four seconds of red closed the gap left by Walt’s deposition. I recommend we calendar both deadlines today, start our opposition outline now, and send Maria a plain summary this afternoon.\n\nAlex',
          review: 'A good report up the chain leads with the result, gives the running deadlines with dates, says in a sentence or two what mattered, and recommends a concrete next step.',
          after: 'Result, deadlines, reason, next step. The partner can act on it from a hallway.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain why a missing element at the close of the evidence can end a case before the jury decides.',
          look: ['element', 'evidence', 'reasonable jury'],
          model: 'If no evidence proves one element, no reasonable jury could find for that side, so the judge can grant judgment as a matter of law under Rule 50 without sending it to the jury.',
        },
      },
      { say: 'That is the job, from the first deadline to the last report. Next unit, a project of your own: a short trial you plan, perform and keep.' },
    ],
    recap: [
      'A Rule 50(a) motion asks the judge to end a case no reasonable jury could decide the other way. A complete proof chart is your answer.',
      'At the charge conference, offer instructions and object on the record before the charge (Rule 51), or the error may be lost.',
      'Federal civil post-trial motions (Rules 50(b), 59) are due 28 days after judgment and cannot be extended; an appeal is usually 30 days.',
      'Settlement is the client’s choice. Report results fast: result first, deadlines with dates, what mattered, next step.',
    ],
    words: [
      { term: 'judgment as a matter of law', means: 'a ruling under Rule 50 that no reasonable jury could find for a party' },
      { term: 'charge conference', means: 'the meeting where judge and lawyers settle the jury instructions' },
      { term: 'new trial motion', means: 'a Rule 59 request to set aside the verdict and try the case again' },
      { term: 'notice of appeal', means: 'the short filing that starts an appeal, usually due 30 days after judgment in federal civil cases' },
      { term: 'debrief', means: 'a review after the trial of what worked and what to change' },
    ],
    homework: {
      deed: 'Build a deadline calendar from a real court’s rules for one judgment date',
      how: '1. Pick any date as a judgment date. 2. Using the Federal Rules of Civil Procedure (or your state’s rules), find the deadlines for a new trial motion, a renewed Rule 50 motion and a notice of appeal. 3. Put each on your phone’s calendar with a reminder a week ahead, checking weekends and holidays. 4. Screenshot the calendar.',
      link: 'https://www.law.cornell.edu/rules/frcp',
    },
  },
  // ═════════════════════════════════════════════ Unit 4 · Your Project
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'law402-13',
    title: 'Your project, part 1: plan a short trial of your own',
    minutes: 13,
    goals: [
      'Choose a case for a ten-minute mock trial and say what “done” means',
      'Write its theory, theme and proof chart',
      'Budget the ten minutes and write a one-paragraph project brief',
    ],
    steps: [
      {
        say: 'Now you build something and keep it: a short trial of your own, about ten minutes, planned, performed, checked and recorded. Four lessons.',
        board: {
          title: 'LAW 402 · Lesson 13: The project',
          lines: [
            'A ten-minute mock trial, yours to keep',
            '13 plan it · 14 build it · 15 test it · 16 show it',
            'Opening, one direct, one cross, a closing',
            'Practice only: never advice on a real case',
          ],
        },
      },
      { say: 'Why this? Telling a clear story, asking sharp questions, thinking on your feet: the skills of this class, shown on a recording you own.' },
      {
        say: 'First, the case. Pick one you are free to use.',
        board: {
          title: 'Where to find a case',
          lines: [
            'A free mock trial case packet (state bars, courts)',
            'Court education sites with practice trials',
            'Or one you invent: two sides, three facts each',
            'Not a real dispute of yours or anyone you know',
          ],
        },
      },
      { say: 'Many state bar associations publish their high school and college mock trial packets free: witness statements, exhibits and the law, ready to use.' },
      { say: 'If you invent one, keep it small: a repair shop that kept a laptop and charged $400, say. Two witnesses, one exhibit, one clear dispute.' },
      { say: 'Whatever you choose, it stays practice. Do not try a real dispute of yours or anyone else’s, and give no one advice about one.' },
      {
        check: {
          ask: 'Which case makes the best project?',
          replies: [
            'A murder trial with twenty witnesses',
            'Your neighbor’s real lawsuit, so you can advise her',
            'A short case packet with two witnesses and one exhibit',
            'A case with no facts in dispute',
          ],
          right: 2,
          why: 'Small enough to finish, with a real dispute to try. A real person’s case would be legal advice; a huge one never ends; no dispute means no trial.',
        },
      },
      {
        say: 'Then pick your side and write the frame, as you did for Maria in lesson 5.',
        board: {
          title: 'The plan, on one page',
          lines: [
            'Side, claim and its elements',
            'Theory in one sentence; theme in one line',
            'Proof chart: element → witness or exhibit',
            'The worst fact, and how the theory explains it',
            'Who plays the witnesses: a friend, a relative',
          ],
        },
      },
      { say: 'Recruit your witnesses now. A friend or family member reads the witness statement and plays the part. Give them the statement days ahead.' },
      {
        say: 'Then budget the ten minutes. A trial runs out of time before it runs out of ideas.',
        board: {
          title: 'Done means',
          lines: [
            'Ten minutes or less, start to finish',
            'Every element proved by a witness or exhibit',
            'Recorded on video, clear sound',
            'It passes the self-check from lesson 8',
          ],
        },
      },
      {
        solve: {
          title: 'Ten minutes, divided',
          prompt: 'Your mock trial must fit in 10 minutes. The opening gets 2 minutes, the closing 2.5, and the cross-examination 2. How many seconds are left for your direct examination?',
          answer: 210,
          unit: 'seconds',
          hints: [
            'Add the three parts you know, then subtract from 10 minutes.',
            '2 + 2.5 + 2 = 6.5 minutes. 10 − 6.5 = 3.5 minutes. Turn that into seconds.',
          ],
          solution: '2 + 2.5 + 2 = 6.5 minutes used. 10 − 6.5 = 3.5 minutes = 3.5 × 60 = 210 seconds for direct.',
          after: 'Three and a half minutes of direct is about twelve good questions. Choose them carefully.',
        },
      },
      { say: 'Twelve questions in that time means short answers. Tell your role player: answer what is asked, no more, and never make up a fact.' },
      {
        check: {
          ask: 'Your proof chart shows no witness or exhibit for damages. What do you do now, while planning?',
          replies: [
            'Change the case, or find the proof in the packet, before building anything',
            'Ignore it and hope no one notices',
            'Mention damages in the closing only',
            'Ask the witness to guess the amount',
          ],
          right: 0,
          why: 'A gap in the proof chart is a case that can be lost on a Rule 50 motion. Planning is the cheapest place to fix it.',
        },
      },
      { say: 'Last, a brief: one paragraph on the case, your side, your theme and what done means. It is the page you will judge the result against.' },
      {
        code: {
          title: 'The project brief',
          kind: 'write',
          prompt: 'Write the brief for your mock trial in one paragraph: the case, your side, your theme, the witnesses, and what done means (the time limit and the recording). Say that it is practice, not advice.',
          starter: 'I will do a trial.',
          tests: [
            { name: 'Names your side', uses: 'plaintiff|defendant|prosecution|defense', flags: 'i' },
            { name: 'States a theme', uses: 'theme', flags: 'i' },
            { name: 'Names the witnesses', uses: 'witness', flags: 'i' },
            { name: 'Sets the time limit', uses: '\\d+ minutes|ten minutes', flags: 'i' },
            { name: 'Mentions the recording', uses: 'record', flags: 'i' },
            { name: 'Says it is practice', uses: 'practice|mock', flags: 'i' },
            { name: 'One paragraph', paragraphs: [1, 1] },
            { name: '60 to 160 words', words: [60, 160] },
          ],
          hints: [
            'Case, side, theme, witnesses, done. One sentence each is enough.',
            'For my mock trial I will try Park v. Quickfix Repair for the plaintiff. My theme is … My witnesses are … It is done when …',
          ],
          solution: 'For my mock trial I will try Park v. Quickfix Repair, an invented case, for the plaintiff, Jamie Park. Quickfix kept her laptop for three weeks, returned it still broken, and charged $400. My theme is “paid for a fix, got a bill.” My witnesses are Jamie, played by my roommate, and the shop manager, played by my brother; the one exhibit is the receipt. The project is done when the trial runs ten minutes or less, every element is proved, and the whole thing is recorded on video. It is practice for skills, not advice on any real dispute.',
          review: 'A useful brief names the case, the side, the theme, the witnesses and a test for done that can be checked, and is honest about what the project is.',
          after: 'That paragraph is your yardstick. In lesson 15 you will hold the recording up against it.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your theory in one sentence and your theme in one line. Read both aloud: does either need a breath?',
          example: 'Theory: Quickfix took $400 and never fixed the laptop. Theme: paid for a fix, got a bill.',
        },
      },
      { say: 'Homework is the plan itself, done in real life. Next time we build: the opening, the direct, the cross.' },
    ],
    recap: [
      'The project is a ten-minute mock trial of a case you are free to use: a free case packet or one you invent. Never a real person’s dispute.',
      'Plan on one page: side, elements, theory and theme, proof chart, the worst fact, and who plays the witnesses.',
      'Budget the minutes before you write a question, and fix any gap in the proof chart now.',
      'A one-paragraph brief with a checkable meaning of “done” is the yardstick for the rest of the project.',
    ],
    words: [
      { term: 'mock trial', means: 'a practice trial on an invented or prepared case, run like the real thing' },
      { term: 'case packet', means: 'a prepared set of witness statements, exhibits and law for a mock trial' },
      { term: 'project brief', means: 'a short statement of what a project is and how you will know it is done' },
      { term: 'time budget', means: 'the minutes given to each part of a trial, planned in advance' },
      { term: 'role player', means: 'a person who reads a witness statement and plays the witness' },
    ],
    homework: {
      deed: 'Plan your mock trial: case, side, theory, proof chart and brief',
      how: '1. Find a free mock trial case packet online, or invent a small case with two witnesses and one exhibit. 2. Pick a side and list the elements. 3. Write the theory, theme, proof chart and worst fact on one page. 4. Ask a friend or relative to play a witness and give them the statement. 5. Write the brief and save it.',
      link: 'https://www.uscourts.gov/about-federal-courts/educational-resources',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'law402-14',
    title: 'Your project, part 2: build the opening, direct and cross',
    minutes: 14,
    goals: [
      'Write an opening for your case that previews the evidence without arguing',
      'Outline a direct in time order and a cross in sourced chapters',
      'Run a first rehearsal with your role player',
    ],
    steps: [
      {
        say: 'Today you build. Three pieces: the opening, the direct, the cross. Each goes in your trial notebook, and each gets one rehearsal before you leave.',
        board: {
          title: 'LAW 402 · Lesson 14: Build it',
          lines: [
            'Opening: theme first, then the story',
            'Direct: open questions, in time order',
            'Cross: chapters, each fact with a source',
            'One rehearsal of each, out loud',
          ],
        },
      },
      { say: 'Start with the opening. Your theme is the first line. Then the story in order, in the future tense: “The evidence will show.” Face your worst fact.' },
      { say: 'Write it to be said, not read. Short sentences. If a sentence makes you stumble when you say it aloud, cut it in two.' },
      {
        say: 'Check the opening against a short list before you rehearse it.',
        board: {
          title: 'Opening checklist',
          lines: [
            'Theme in the first line',
            'The story in order, in the future tense',
            'The worst fact, faced in one sentence',
            'Under two minutes when spoken',
            'No opinions, no commands',
          ],
        },
      },
      {
        say: 'Then the direct. Use the map from lesson 2.',
        board: {
          title: 'Direct outline',
          lines: [
            'Who: two questions of background',
            'Where: set the scene',
            'What happened: one fact per question',
            'The exhibit: mark, show, foundation, offer',
            'Your bad fact, brought out first',
          ],
        },
      },
      { say: 'Write the questions, not the answers. Beside each, note the line of the witness statement it comes from. That keeps you honest, the witness on track.' },
      {
        check: {
          ask: 'Your direct outline has the line “Q: You paid $400, didn’t you?” What is wrong with it?',
          replies: [
            'Nothing: it is short',
            'It leads a friendly witness; ask “How much did you pay?”',
            'It is too open',
            'It asks about money, which is never allowed',
          ],
          right: 1,
          why: 'On direct, Rule 611(c) bars leading your own witness. Turn the tag question into an open one and let the witness say the number.',
        },
      },
      {
        say: 'Then the cross, built from the other side’s witness statement.',
        board: {
          title: 'Cross outline',
          lines: [
            'Two or three chapters, one point each',
            'Each question: one fact, leading, with its source',
            'No why, no how, no conclusion',
            'Stop when the chapter’s point is in',
          ],
        },
      },
      { say: 'Pick chapters that serve the theory. A chapter that is true but proves nothing for your story costs minutes you cannot spare.' },
      {
        check: {
          ask: 'Which question belongs in your cross outline?',
          replies: [
            'You kept the laptop for 21 days? (statement, line 6)',
            'Why did you keep the laptop three weeks?',
            'How do you explain the bill?',
            'So you cheated her, didn’t you?',
          ],
          right: 0,
          why: 'One fact, leading, with its source. “Why” and “how” hand him the floor, and the last is the conclusion you save for closing.',
        },
      },
      { say: 'Time the direct when you rehearse. If it runs past your 210 seconds, cut background first, never a fact that proves an element.' },
      { say: 'Your role player for the cross should play it honestly: stick to the statement, but dodge when the statement lets them. That is good practice for you.' },
      {
        lab: {
          title: 'First rehearsal at the stand',
          at: 1,
          intro: 'Come to the witness stand. Walt has kindly agreed to read your witness’s statement. Run the first minute of your direct.',
          steps: [
            {
              do: 'Ask your first three questions',
              see: 'Walt answers easily about his work and where he was. On your third question he says, “Do you want the whole story now?” and looks at you.',
            },
            {
              do: 'Handle the pause',
              ask: 'What do you say?',
              replies: [
                '“Yes, tell us everything.”',
                '“Let’s take it one step at a time. What happened when you walked in?”',
                '“No, just agree with what I say.”',
              ],
              right: 1,
              why: 'A narrative invites an objection and loses the jury. One step at a time keeps the story clear and the witness steady.',
            },
            {
              do: 'Offer the exhibit',
              ask: 'You hand him the receipt. What lays the foundation?',
              replies: [
                '“Do you recognize this? What is it? Is it the receipt you got that day?”',
                '“This is the receipt, isn’t it?”',
                '“Please read it to the jury.”',
              ],
              right: 0,
              why: 'Recognize, identify, connect it to the day: then offer it. Leading him through it or reading it before it is admitted are both errors.',
            },
            {
              do: 'Note what to fix',
              see: 'Odessa hands you a slip: “Question 5 was two questions. Question 8 led.” You write both in the margin of your outline.',
            },
          ],
          record: 'Write the two things from your first rehearsal you will fix before the next one.',
          after: 'A first rehearsal is meant to be rough. Its job is to show you where.',
        },
      },
      { say: 'Put all three in the trial notebook in order: opening, direct outline, cross outline. Print a copy; you will mark it up after each run.' },
      {
        code: {
          title: 'The opening for your case',
          kind: 'write',
          prompt: 'Write the opening for your own mock trial, or for Park v. Quickfix Repair: a theme in the first line, the story in order, what the evidence will show, and your worst fact faced honestly. No opinions, no commands.',
          starter: 'I believe my client is right and you must find for her.',
          tests: [
            { name: 'Says what the evidence will show', uses: '(the )?evidence will show|you will (hear|see)', flags: 'i' },
            { name: 'Faces a weak point', uses: '\\b(but|although|however|even though|admit|yes,)\\b', flags: 'i' },
            { name: 'No personal opinion', lacks: '\\bI (believe|think|feel|know)\\b|in my opinion|personally', flags: 'i' },
            { name: 'No command to the jury', lacks: '\\byou (must|should|have to|need to) (find|award|rule|decide)\\b', flags: 'i' },
            { name: '4 to 9 sentences', sentences: [4, 9] },
            { name: '70 to 190 words', words: [70, 190] },
          ],
          hints: [
            'Theme, then the story in order, then the bad fact in a sentence that begins “You will also hear …” or “Yes, …”.',
            'Paid for a fix, got a bill. The evidence will show that on March 2, Jamie Park left her laptop at Quickfix … You will also hear that …',
          ],
          solution: 'Paid for a fix, got a bill. The evidence will show that on March 2, Jamie Park left her laptop at Quickfix Repair with a cracked screen and a promise of repair within a week. You will hear that Quickfix kept it for three weeks, returned it with the same crack, and charged her $400. You will see the receipt, which lists a new screen that was never installed. You will also hear that Jamie signed a form saying repairs are not guaranteed, but that form promised a repair attempt, and the evidence will show none was made.',
          review: 'The opening should start with a theme, tell the story in order in the future tense, face the worst fact honestly, and contain no opinions or commands.',
          after: 'Now say it aloud, twice, and time it. It should fit your budget with a breath to spare.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain why you write the source beside each question in your cross outline.',
          look: ['source', 'prove', 'control'],
          model: 'If the witness strays, I can show him his own statement and prove the fact. The sources keep my questions true and give me control without arguing.',
        },
      },
      { say: 'Homework is to finish all three pieces and rehearse each once with your role player. Next time we test it: on video, against a checklist.' },
    ],
    recap: [
      'The opening: theme first, the story in order in the future tense, the worst fact faced. Written to be said, in short sentences.',
      'The direct: open questions in time order, each tied to the witness statement, with the exhibit’s foundation and your bad fact brought out first.',
      'The cross: two or three chapters, one leading fact per question, each with its source, and a stop when the point is in.',
      'A first rehearsal is meant to be rough; note every fix in the outline’s margin.',
    ],
    words: [
      { term: 'outline', means: 'the list of questions for a direct or cross, in order, with sources' },
      { term: 'rehearsal', means: 'a full practice run, said aloud, with a role player' },
      { term: 'witness statement', means: 'the written account a witness gave, which the questions must fit' },
      { term: 'narrative', means: 'a long, uninterrupted story from a witness, which invites an objection' },
    ],
    homework: {
      deed: 'Write your opening, direct and cross, and rehearse each once',
      how: '1. Write the opening (under two minutes when spoken). 2. Write the direct as questions only, each with its statement line. 3. Write the cross in two or three chapters with sources. 4. Rehearse each once with your role player, timing it on your phone. 5. Note two fixes for each piece.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'law402-15',
    title: 'Your project, part 3: record it, check it, fix it',
    minutes: 13,
    goals: [
      'Record a full run of your mock trial and time each part',
      'Check it against the self-check list and a listener’s answers',
      'Choose the three fixes that matter most and make them',
    ],
    steps: [
      {
        say: 'Today you test. You record a full run, watch it like a juror and a judge, and fix what matters. Most improvement happens here, not in the writing.',
        board: {
          title: 'LAW 402 · Lesson 15: Test and fix',
          lines: [
            'Record one full run, start to finish',
            'Time each part against your budget',
            'Check it: the lesson 8 list, then a listener',
            'Fix the three things that matter most',
          ],
        },
      },
      { say: 'Set the phone on something steady, at chest height, with you and the witness both in the frame. Test the sound first: one sentence, play it back.' },
      { say: 'Run it straight through, no stopping. If you stumble, keep going, as you would in court. A trial cannot be paused to fix a word.' },
      {
        say: 'Then watch it twice. Once as a juror, only listening for the story. Once as a judge, with the list beside you.',
        board: {
          title: 'The self-check, again',
          lines: [
            'Did I lead on direct?',
            'Did I ask “why” on cross?',
            'Was the exhibit admitted before I used it?',
            'Did I ask one question too many?',
            'Did I give my own opinion?',
          ],
        },
      },
      { say: 'Time each part by the video’s clock and write the times beside your budget. A part far over budget is where to cut first.' },
      { say: 'Count, don’t guess. Tally each leading question on direct and each open question on cross. A number tells you if the next run is better.' },
      {
        say: 'Then a listener. Show it to someone who knows nothing of the case, and ask three questions.',
        board: {
          title: 'Three questions for a listener',
          lines: [
            '“What happened, in one sentence?”',
            '“Who should win, and why?”',
            '“Where did you get lost or bored?”',
          ],
        },
      },
      { say: 'Choose a listener who will be honest. A kind friend who says “it was great” has told you nothing you can fix.' },
      { say: 'If their one sentence matches your theory, the trial worked. If it doesn’t, the fix is in the story, not in a single question.' },
      {
        check: {
          ask: 'Your listener says, “I didn’t get what the case was about until the closing.” What is the most likely fix?',
          replies: [
            'Speak louder',
            'Add more questions to the cross',
            'Make the theme and story clear in the first lines of the opening',
            'Cut the closing',
          ],
          right: 2,
          why: 'If the story arrives only at the end, the opening did not tell it. Lead with the theme and the story in order, so every question after has a place to land.',
        },
      },
      {
        say: 'Watch your pace too. Most new advocates speak far too fast in court. Around 130 to 150 words a minute is easy to follow.',
        board: {
          title: 'Pace and presence',
          lines: [
            'About 130–150 words a minute',
            'Pause after the answers that matter',
            'Look up at the end of each sentence',
            'Stand still; move only with purpose',
          ],
        },
      },
      {
        solve: {
          title: 'Too fast?',
          prompt: 'Your recorded opening has 360 words and ran 2 minutes. You want to slow to 140 words a minute without going over your 2-minute budget. How many words must you cut?',
          answer: 80,
          unit: 'words',
          hints: [
            'At 140 words a minute, how many words fit in 2 minutes?',
            '140 × 2 = 280 words fit. You have 360.',
          ],
          solution: '140 words a minute × 2 minutes = 280 words. 360 − 280 = 80 words to cut.',
          after: 'Cutting 80 words usually makes an opening stronger, not weaker. Start with the adjectives.',
        },
      },
      {
        check: {
          ask: 'Your self-check finds twelve small problems. What should you do first?',
          replies: [
            'Fix all twelve before the next run',
            'Start over with a new case',
            'Ignore them: it is only practice',
            'Pick the three that most affect whether a listener follows and believes you',
          ],
          right: 3,
          why: 'Twelve fixes at once means none done well. The three that change the story or the credibility matter most; the rest can wait for the next pass.',
        },
      },
      { say: 'Make the fixes in the outline first, rehearse just those parts, then record the whole trial again. A fix never rehearsed does not stick.' },
      {
        lab: {
          title: 'Watching from the jury box',
          at: 2,
          intro: 'Sit in the jury box. Your recording plays on the courtroom screen. Watch it the way twelve strangers would.',
          steps: [
            {
              do: 'Watch the opening',
              see: 'On the screen you say “um” six times in the first minute and look down at your notes after every sentence. The theme comes only at the end.',
            },
            {
              do: 'Choose the opening’s fix',
              ask: 'Which fix matters most?',
              replies: [
                'Move the theme to the first line, and look up at the end of each sentence',
                'Buy a better microphone',
                'Add more details about the receipt',
              ],
              right: 0,
              why: 'The theme gives the jury a frame for everything after, and eye contact earns trust. Gear and extra detail change little.',
            },
            {
              do: 'Watch the cross',
              see: 'You get three clean yeses, then ask, “So you never fixed it at all?” Your brother, in character, says, “We fixed the keyboard, actually.”',
            },
            {
              do: 'Choose the cross’s fix',
              ask: 'What went wrong?',
              replies: [
                'Too few questions',
                'One question too many: stop after the third yes and save it for closing',
                'The questions were too open',
              ],
              right: 1,
              why: 'The conclusion invited a denial and a new fact. Stop when the point is in; argue it in closing.',
            },
          ],
          record: 'Write your three fixes, and how you will know on the next recording that each one worked.',
          after: 'Three fixes, one more run. Compare the two recordings side by side: that is your proof of progress.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your tally from the first run (leading questions, “why”s, opinions, time) and the same tally after your fixes.',
          example: 'Run 1: 3 leading, 1 why, 11:40. Run 2: 0 leading, 0 why, 9:50.',
        },
      },
      { say: 'Homework is the test and the fixes, done in real life. Next time, the closing, the finished recording, and how to show it.' },
    ],
    recap: [
      'Record one full run without stopping, then watch it twice: once as a juror for the story, once as a judge with the self-check list.',
      'Count, don’t guess: tally leading questions, “why”s, opinions and time, so the next run can be measured against this one.',
      'Ask a listener for the story in one sentence. If it does not match your theory, fix the story, starting with the opening.',
      'Choose the three fixes that matter most, make them, and record again to prove they worked.',
    ],
    words: [
      { term: 'run-through', means: 'a full practice of the trial from start to finish without stopping' },
      { term: 'self-check', means: 'a short list used to review your own work honestly' },
      { term: 'tally', means: 'a count of a mistake or habit, to measure improvement' },
      { term: 'pace', means: 'how fast you speak, often measured in words a minute' },
    ],
    homework: {
      deed: 'Record a full run, check it, fix three things and record again',
      how: '1. Record your whole mock trial on your phone without stopping. 2. Watch it twice and fill in the self-check tally. 3. Show it to one listener and ask the three questions. 4. Choose and make three fixes. 5. Record a second run and save both videos with the tallies.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'law402-16',
    title: 'Your project, part 4: close, finish and show it',
    minutes: 14,
    goals: [
      'Write and deliver a closing for your case that ties evidence to the law',
      'Finish the project as a trial notebook and a final recording',
      'Name the work on a résumé and in an interview, and choose what to learn next',
    ],
    steps: [
      {
        say: 'Last lesson. You finish the trial with its closing, put the whole project in its final form, and learn to show it to people who matter.',
        board: {
          title: 'LAW 402 · Lesson 16: Finish and show',
          lines: [
            'The closing: theme, evidence, law, ask',
            'The finished notebook, as one file',
            'The final recording',
            'Your résumé line, your interview story, what next',
          ],
        },
      },
      { say: 'The closing is where you finally argue. Theme first, then the evidence the jury heard, then their best point answered, then the law, then a clear ask.' },
      { say: 'Use only what came in. If your witness did not say it in the recording, it is not evidence, and you may not argue it.' },
      {
        check: {
          ask: 'In your recorded trial, the shop manager never mentioned the keyboard. May your closing argue the keyboard was never fixed?',
          replies: [
            'Yes: you know it is true',
            'Yes, if you say it with confidence',
            'Only if the jury asks',
            'No: argue only from evidence that came in, and fair inferences from it',
          ],
          right: 3,
          why: 'A closing may argue the evidence and reasonable inferences from it, never facts outside the record. Rule 3.4(e) bars alluding to matters not supported by admissible evidence.',
        },
      },
      {
        say: 'Then finish the notebook: one file, in order, so anyone could pick it up and follow your trial.',
        board: {
          title: 'The finished notebook',
          lines: [
            'Page 1: the brief, theory and theme',
            'The proof chart',
            'Opening; direct and cross outlines; closing',
            'The exhibit, marked',
            'Your self-check tallies, before and after',
          ],
        },
      },
      { say: 'Record the final run with the closing in it. Keep the earlier runs too: the before and after are the most convincing part of the project.' },
      { say: 'Show it to someone: a teacher, a mentor, a mock trial coach, a friend in law school. Ask for one thing to keep and one to change.' },
      {
        say: 'Now, how to name it. On a résumé, under projects or activities, one line: what you did, with a number.',
        board: {
          title: 'Naming it',
          lines: [
            'Résumé: what you built, with a number',
            'Interview: situation, task, action, result',
            'Mention the before and after',
            'Call it practice; never claim to have tried a case',
          ],
        },
      },
      { say: 'For example: “Built and recorded a 10-minute mock trial (opening, direct, cross, closing); cut leading questions from 3 to 0 over two runs.”' },
      { say: 'Keep it plain and true. Call it a mock trial, never a case you tried. Overstating it is the fastest way to lose an interviewer’s trust.' },
      { say: 'In an interview, tell it as a story: the situation, the task, what you did, and the result. Interviewers remember the numbers and the fix you made.' },
      {
        check: {
          ask: 'Which résumé line describes this project honestly and well?',
          replies: [
            'Experienced trial attorney',
            'Did a trial thing for class',
            'Built and recorded a 10-minute mock trial; cut leading questions from 3 to 0 over two runs',
            'Won a jury verdict in a negligence case',
          ],
          right: 2,
          why: 'It says exactly what was done, with a number, and calls it a mock trial. The first and last claim work that was never done; the second says nothing.',
        },
      },
      {
        say: 'And what to learn next, if this class lit something.',
        board: {
          title: 'Where to go next',
          lines: [
            'A college or law school mock trial team',
            'Watch a real trial: most courtrooms are open',
            'A public speaking club, such as Toastmasters',
            'Volunteer with a court program or legal clinic',
          ],
        },
      },
      {
        code: {
          title: 'Your résumé line and interview answer',
          kind: 'write',
          prompt: 'Write two paragraphs. First, a one-line résumé entry for your mock trial, with a number. Second, a three-to-five-sentence interview answer: the situation, what you did, and the result, including what you fixed.',
          starter: 'Trial attorney.',
          tests: [
            { name: 'Calls it a mock trial', uses: 'mock trial', flags: 'i' },
            { name: 'Has a number', uses: '\\d' },
            { name: 'Names the parts of the trial', uses: 'opening|closing|direct|cross', flags: 'i' },
            { name: 'Says what you fixed or improved', uses: 'fix|cut|improv|chang', flags: 'i' },
            { name: 'Does not claim real cases', lacks: 'won a (jury|verdict|case)|attorney of record|represented (a )?client', flags: 'i' },
            { name: 'Two paragraphs', paragraphs: [2, 2] },
            { name: '40 to 150 words', words: [40, 150] },
          ],
          hints: [
            'Paragraph one is a single line with a number. Paragraph two: in a class I …, I …, and the result was ….',
            'Built and recorded a 10-minute mock trial … In my trial advocacy class, I planned a mock trial … After recording it, I …',
          ],
          solution: 'Built and recorded a 10-minute mock trial (opening, direct, cross, closing); cut leading questions on direct from 3 to 0 over two runs.\n\nIn my trial advocacy class, I planned and performed a short mock trial of an invented repair-shop case. I wrote the theory, a proof chart, all four parts, and coached two friends as witnesses. When I recorded the first run, I found I led my own witness and asked one question too many on cross. I fixed both, recorded again, and the second run came in under ten minutes with no leading questions.',
          review: 'A strong entry is specific and honest: what was built, with numbers, called a mock trial. The interview answer has a situation, actions, a measured result and a fix.',
          after: 'Specific, honest, measured. That is a story anyone hiring for a job that needs a clear voice will remember.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the next step you will take with these skills, with a date: a team to join, a trial to watch, a club to visit.',
          example: 'Watch a morning of trial at the county courthouse on the 14th; email the mock trial coach by Friday.',
        },
      },
      { say: 'That is Trial Advocacy, from the theory to the verdict to your own recording. Stand up, tell it straight, ask it short. You will use it everywhere.' },
    ],
    recap: [
      'The closing argues from the evidence that came in and its fair inferences: theme, evidence, their best point, the law, a clear ask.',
      'Finish the project as one notebook file and a final recording, keeping the earlier runs as your before and after.',
      'Name it honestly: a résumé line with a number, an interview story with a fix and a result, always called a mock trial.',
      'Next: a mock trial team, a real courtroom to watch, a speaking club or a court volunteer program.',
    ],
    words: [
      { term: 'record', means: 'everything said and admitted at trial; a closing may argue only from it' },
      { term: 'reasonable inference', means: 'a conclusion the evidence fairly supports, which a closing may argue' },
      { term: 'portfolio', means: 'a collection of your finished work to show others' },
      { term: 'STAR answer', means: 'an interview story told as situation, task, action, result' },
      { term: 'mock trial team', means: 'a school or college team that competes by trying prepared cases' },
    ],
    homework: {
      deed: 'Finish your mock trial: closing, final recording, notebook and résumé line',
      how: '1. Write and rehearse your closing. 2. Record a final full run. 3. Save the notebook as one PDF: brief, proof chart, outlines, exhibit, tallies. 4. Show it to one person and ask for one keep and one change. 5. Add your résumé line and write your interview answer.',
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
  {
    ask: 'In building a case theory from a full file, which kind of fact should the theory rest on most heavily?',
    replies: [
      'Facts only your own client has sworn to',
      'Facts beyond change, such as a record the other side made itself',
      'Facts you expect the jury to assume',
      'Facts the judge has excluded',
    ],
    right: 1,
    why: 'Facts neither side can credibly dispute are the ones juries trust. Disputed testimony is stronger when it leans on them.',
  },
  {
    ask: 'On cross, the witness answers your yes-or-no question with a speech. He does it again when you repeat the question. What is the next step?',
    replies: [
      'Argue with him until he answers',
      'Ask him why he will not answer',
      'Drop the chapter and sit down',
      'Ask the judge to direct the witness to answer the question',
    ],
    right: 3,
    why: 'Calm repetition first; if he keeps dodging, the judge can direct him to answer. Arguing makes the lawyer look bad, and “why” hands him the floor.',
  },
  {
    ask: 'Under Rule 803(6), what foundation lets a company’s delivery log in despite the hearsay rule?',
    replies: [
      'Made at or near the time by someone with knowledge, kept in the regular course of business',
      'The driver says he trusts it',
      'The jury reads it first and votes on it',
      'Opposing counsel agrees it looks real',
    ],
    right: 0,
    why: 'A business record comes in when a custodian, another qualified witness or a certification shows it was regularly made and kept at the time by someone who knew.',
  },
  {
    ask: 'The judge excludes your witness’s key answer. Why make an offer of proof at sidebar?',
    replies: [
      'To change the judge’s mind in front of the jury',
      'Because it automatically reverses the ruling',
      'So the record shows what the evidence would have been, for an appeal',
      'To start a new trial',
    ],
    right: 2,
    why: 'An appeals court reads only the record. Rule 103(a)(2) requires showing the substance of excluded evidence so the court can judge whether excluding it mattered.',
  },
  {
    ask: 'In federal civil cases, unless the court orders otherwise, when are the Rule 26(a)(3) pretrial disclosures of witnesses and exhibits due?',
    replies: [
      'On the first day of trial',
      'At least 30 days before trial',
      'Within 14 days after the complaint is filed',
      'Only if the other side asks',
    ],
    right: 1,
    why: 'Rule 26(a)(3) disclosures are due at least 30 days before trial, and objections to them within 14 days after. State courts set their own dates.',
  },
  {
    ask: 'A fact witness asks to be paid only if your client wins. What may the lawyer pay a fact witness?',
    replies: [
      'A share of the recovery',
      'A bonus for helpful testimony',
      'Whatever the client agrees to',
      'Reasonable expenses and compensation for time lost, never a fee tied to the testimony or the result',
    ],
    right: 3,
    why: 'Paying for content or outcome invites false testimony and is forbidden (Model Rule 3.4(b)). Reasonable expenses and lost time may be covered.',
  },
  {
    ask: 'Under Federal Rule of Evidence 702 as amended in 2023, what must the side offering an expert show the judge?',
    replies: [
      'That the expert is famous in the field',
      'That the jury will like the expert',
      'That each requirement of the rule is more likely than not met',
      'Nothing: the jury alone weighs experts',
    ],
    right: 2,
    why: 'The amendment made plain that the proponent must show the court, more likely than not, that the opinion rests on enough data and a reliable method reliably applied.',
  },
  {
    ask: 'Judgment is entered in a federal civil case. How long does the losing side have to move for a new trial under Rule 59?',
    replies: [
      '28 days after entry of judgment, and the court cannot extend it',
      '10 days, extendable on request',
      '90 days',
      'Any time before the appeal is decided',
    ],
    right: 0,
    why: 'Rules 50(b) and 59 motions are due 28 days after judgment, and Rule 6(b)(2) forbids extending them. A timely one resets the 30-day appeal clock.',
  },
  {
    ask: 'After the verdict, may a lawyer talk with the discharged jurors under Model Rule 3.5?',
    replies: [
      'Never, under any circumstances',
      'Only to ask them to change the verdict',
      'Yes, and the lawyer may press any juror who declines',
      'Yes, unless a law or court order forbids it or the juror does not want to talk',
    ],
    right: 3,
    why: 'Rule 3.5(c) allows it after discharge unless prohibited by law or order, the juror declines, or it involves misrepresentation, coercion or harassment. Check local rules.',
  },
  {
    ask: 'Cross showed your witness glanced at her dashboard. On redirect, what is proper?',
    replies: [
      'Repeat the whole direct for emphasis',
      'An open question letting her explain the glance',
      'A leading question: “You weren’t distracted, were you?”',
      'New topics cross never raised',
    ],
    right: 1,
    why: 'Redirect is limited to what cross raised and uses open questions, so the witness explains in her own words. It is not a second direct.',
  },
];
