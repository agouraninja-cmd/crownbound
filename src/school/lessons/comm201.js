// COMM 201 — Interpersonal Communication. Professor Priya Venkataraman, the Speaking
// Hall (the Herald House). Listening and feedback, verbal and nonverbal messages,
// conflict and difficult conversations, close relationships and trust: how people
// talk one to one. Its stations: 0 the demonstration table (tone, bids, feedback
// cards), 1 the lectern (the hard sentence said aloud), 2 the listeners' seats
// (listening in pairs). The people: Wen and Fatima. The shape of a lesson is in
// ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'comm201-1',
    title: 'Listening and feedback',
    minutes: 13,
    goals: [
      'Name the habits that stop people from really listening',
      'Use paraphrase, open questions and silence to make a speaker feel heard',
      'Give feedback that names a situation, a behavior and its impact',
    ],
    steps: [
      {
        say: "Welcome back to the Speaking Hall. Last term was about talking to a crowd. Now we go one to one, starting with the half of talk people skip.",
        board: {
          title: 'COMM 201 · Lesson 1: Listening and feedback',
          lines: [
            'Hearing is automatic. Listening is a choice.',
            'Active listening: attend, paraphrase, ask, reflect',
            'Feedback: name the situation, the behavior, the impact',
            'Goal: the other person feels heard',
          ],
        },
      },
      { say: 'Hearing is what your ears do. Listening is what you do on purpose with your attention. You can hear a whole conversation and listen to none of it.' },
      {
        say: 'Why do we stop listening? Here are the common habits. Check yourself as I list them. I have all of them.',
        board: {
          title: 'Habits that block listening',
          lines: [
            'Distraction: the phone, the next task',
            'Rehearsing: planning your reply while they talk',
            'Judging: deciding they are wrong halfway through',
            'Fixing: jumping to advice before they finish',
            'Topping: "That is nothing, listen to what happened to me"',
          ],
        },
      },
      { say: 'Most of these happen because the brain is faster than speech. You can think much faster than a person talks, so your mind wanders to your own agenda.' },
      { say: 'Active listening uses that spare brainpower. You spend it on the other person: what they said, what they feel and what they might mean.' },
      {
        say: 'Here are the four moves. Attend with eyes and a quiet phone. Paraphrase in your own words. Ask an open question. Reflect the feeling you hear.',
        board: {
          title: 'Active listening: four moves',
          lines: [
            'Attend: face them, phone away, no interrupting',
            'Paraphrase: "So you are saying..." in your own words',
            'Ask open questions: "What happened next?"',
            'Reflect feeling: "That sounds frustrating."',
          ],
        },
      },
      { say: 'A paraphrase is not parroting. Parroting repeats their exact words. A paraphrase restates the meaning, so they can say "yes" or correct you.' },
      {
        check: {
          ask: 'A friend says, "My manager changed my schedule again and did not even ask. I have a class on Thursdays." Which reply is a good paraphrase?',
          replies: [
            'You should talk to HR right away.',
            'So the schedule change was a surprise and it clashes with your Thursday class?',
            'Same thing happened to me last month!',
            'Managers are like that.',
          ],
          right: 1,
          why: 'A paraphrase restates what they said in your words and invites a correction. The first is advice, the third tops their story, the fourth brushes it off.',
        },
      },
      {
        lab: {
          title: 'Listening in pairs',
          at: 2,
          intro: 'Take a seat across from Wen. He will tell you about a bad week. Your job is only to listen. No fixing, no advice, no stories of your own.',
          steps: [
            {
              do: 'Let Wen talk for a full minute',
              see: 'Wen talks about a group project where two partners went quiet. You keep your eyes on him and your phone in your bag. Twice you want to jump in with a fix. You do not.',
            },
            {
              do: 'Paraphrase what you heard',
              see: 'You say: "So you did most of the work, and now you are not sure whether to say something to the group." Wen sits up. "Yes. Exactly."',
            },
            {
              do: 'Ask one open question',
              ask: 'Which question is open and gives Wen room to go on?',
              replies: [
                'Did you tell them?',
                'What would you want them to understand about this?',
                'Don’t you think you should have said something sooner?',
              ],
              right: 1,
              why: 'An open question cannot be answered with yes or no and does not judge. The first is closed, and the third is a criticism in the shape of a question.',
            },
            {
              do: 'Sit in the silence for five seconds',
              see: 'Wen pauses. You wait. After a few seconds he adds the thing he had not said: he is afraid they will think he is bossy. That was the real issue.',
            },
          ],
          record: 'In your own words: what happened when you did not jump in with advice?',
          after: 'Silence feels long to you and short to them. Often the real thing comes after the pause.',
        },
      },
      { say: 'A habit that saves relationships: when someone shares a problem, ask, "Do you want ideas, or do you want me to listen?" Many just want to be heard.' },
      { say: 'Feedback is the other half of this lesson: a way to tell people what you saw so they can use it, without starting a fight.' },
      { say: 'Vague feedback, like "good job" or "you were rude", teaches nothing. The person cannot tell what to repeat or what to change.' },
      {
        say: 'A common tool is the SBI model, from the Center for Creative Leadership: Situation, Behavior, Impact. It sticks to what you saw, not to who they are.',
        board: {
          title: 'Feedback with SBI',
          lines: [
            'Situation: when and where',
            'Behavior: what you saw or heard, not a judgment',
            'Impact: what it did for you, the team or the work',
            'Example: "In Monday’s meeting you read the report',
            '   aloud, and I lost track of the main point."',
          ],
        },
      },
      { say: 'Notice the behavior part. "You were rude" is a label. "You cut me off twice" is something a camera could have recorded. Describe what the camera sees.' },
      {
        check: {
          ask: 'Which piece of feedback follows SBI?',
          replies: [
            'You are a careless worker.',
            'Yesterday at 4 you sent the file without the last page, so the client called me confused.',
            'You need a better attitude.',
            'I think you probably do not care about deadlines.',
          ],
          right: 1,
          why: 'It names the situation (yesterday at 4), the behavior (sent without the last page) and the impact (the client called). The others are labels and guesses about motives.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a paraphrase help a speaker, and what makes SBI feedback easier to hear than a label like "you were rude"?',
          look: ['paraphrase', 'understood', 'behavior', 'impact', 'judg'],
          model: 'A paraphrase shows I understood and lets them correct me, so they feel heard. SBI describes a specific situation, a behavior anyone could observe and its impact, so it is not an attack on who they are.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write SBI feedback',
          kind: 'write',
          prompt: 'A teammate, Jordan, interrupted you twice in yesterday’s planning meeting. Write two or three sentences of feedback to Jordan using situation, behavior and impact. Describe what happened without labeling Jordan.',
          starter: 'Jordan, you are really rude and you never let anyone talk.',
          tests: [
            { name: 'Two or three sentences', sentences: [2, 3] },
            { name: 'Names the situation (a meeting, a day or a time)', uses: "\\b(yesterday|meeting|today|this morning|last week|when we)\\b", flags: 'i' },
            { name: 'Names the impact (I felt, I lost, it made me, we missed)', uses: "\\b(I felt|I lost|I could not|I couldn’t|I couldn't|it made|that made|made me|left me|we missed|I was|so I|so we)\\b", flags: 'i' },
            { name: 'No labels or "always/never"', lacks: "\\b(rude|always|never|selfish|disrespectful|jerk)\\b", flags: 'i' },
          ],
          hints: [
            'Start with the situation: "In yesterday’s planning meeting..."',
            'Then the behavior as a camera sees it: "you spoke over me twice." Then the impact: "I lost my train of thought."',
          ],
          solution: 'In yesterday’s planning meeting you spoke over me twice while I was explaining the schedule. I lost my train of thought and we missed the question about the deadline.',
          review: 'Does the student describe the situation, a specific observable behavior and its impact, with no personal labels, mind-reading or "always/never"?',
          after: 'Notice how much easier that is to hear than "you are rude." It points to something Jordan can change.',
        },
      },
    ],
    recap: [
      'Listening is a choice. Distraction, rehearsing, judging, fixing and topping are the habits that block it.',
      'Active listening: attend, paraphrase in your own words, ask open questions, reflect the feeling.',
      'When someone shares a problem, ask whether they want ideas or just a listener.',
      'Feedback with SBI names the situation, the behavior a camera could record and the impact.',
    ],
    words: [
      { term: 'active listening', means: 'paying full attention and showing you understand by paraphrasing, asking and reflecting' },
      { term: 'paraphrase', means: 'restating what you heard in your own words so the speaker can confirm it' },
      { term: 'open question', means: 'a question that cannot be answered with yes or no, such as "What happened next?"' },
      { term: 'reflecting feeling', means: 'naming the emotion you hear, such as "That sounds frustrating"' },
      { term: 'SBI', means: 'Situation, Behavior, Impact: a simple structure for specific feedback' },
      { term: 'observable behavior', means: 'something a camera could record, as opposed to a judgment about a person' },
    ],
    homework: {
      deed: 'Hold one 10-minute conversation where you only listen',
      how: 'Choose a friend or family member and ask how their week is going. For ten minutes, paraphrase at least three times, ask two open questions and give no advice unless they ask. Afterward, write down what they said that you would not have heard if you had been fixing or waiting to talk.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'comm201-2',
    title: 'Verbal and nonverbal messages',
    minutes: 13,
    goals: [
      'Choose specific words that lower the chance of being misunderstood',
      'Describe the main channels of nonverbal communication',
      'Read nonverbal signals carefully, as clues and not as proof',
    ],
    steps: [
      {
        say: "Every message travels on two roads at once: the words you choose and everything else you do while saying them. Today we study both.",
        board: {
          title: 'COMM 201 · Lesson 2: Verbal and nonverbal',
          lines: [
            'Words: specific beats vague',
            'Nonverbal: face, eyes, voice, body, space, time',
            'When the two clash, listeners tend to trust the nonverbal',
            'Read signals as clues, never as proof',
          ],
        },
      },
      { say: 'Start with words. Every word has a literal meaning and a feeling attached. "Thrifty" and "cheap" name one behavior, and they land very differently.' },
      { say: 'Abstract words are the riskiest. "Be more professional" means something different to every listener. Specific words shrink the gap.' },
      {
        say: 'Linguist S. I. Hayakawa pictured a ladder of abstraction: concrete things at the bottom, vague ideas at the top. Misunderstanding lives at the top.',
        board: {
          title: 'Climbing down the ladder',
          lines: [
            'Vague: "Clean up soon."',
            'Better: "Please clear the table before dinner."',
            'Vague: "Be a better teammate."',
            'Better: "Reply to group messages within a day."',
          ],
        },
      },
      {
        check: {
          ask: 'Which request is the most specific?',
          replies: [
            'Please be more responsible with the shared car.',
            'Please fill the tank when it is below a quarter full.',
            'Please treat the car with respect.',
            'Please think about others when you drive.',
          ],
          right: 1,
          why: 'It names an action and a measurable trigger, so no one has to guess. The others are abstract values that mean different things to different people.',
        },
      },
      { say: 'When you must say something hard, choose words that point at what happened, not at who the person is. That alone changes how it is heard.' },
      { say: 'Now the other road. Nonverbal communication covers everything but the words: your face, eyes, voice, hands, posture, distance, even how you use time.' },
      {
        say: 'Here are the main channels. You are sending on all of them right now.',
        board: {
          title: 'Channels of nonverbal communication',
          lines: [
            'Face and eyes: expression, gaze',
            'Voice (paralanguage): tone, pace, volume, pauses',
            'Body: posture, gesture, touch',
            'Space (proxemics): the distance you keep',
            'Time and appearance: being late, how you dress',
          ],
        },
      },
      {
        lab: {
          title: 'Same words, three tones',
          at: 0,
          intro: 'Come to the demonstration table. Fatima will say the same three words three ways, and you tell me what the listener hears.',
          steps: [
            {
              do: 'Hear "I am fine" with a warm smile',
              see: 'Fatima says it brightly, eyes up, shoulders relaxed. The words and the tone match, and you believe her.',
            },
            {
              do: 'Hear "I am fine" with arms crossed',
              see: 'Fatima says the same words flat and fast, arms crossed, eyes on the floor. Same three words, and you do not believe her.',
            },
            {
              do: 'Decide which one a listener will trust',
              ask: 'The words say "fine" but the tone and body say otherwise. Which do listeners usually believe?',
              replies: [
                'The nonverbal signals',
                'The words, because they are the actual message',
                'Neither; they ignore both',
              ],
              right: 0,
              why: 'When verbal and nonverbal clash, people tend to trust the nonverbal channel, which is harder to fake on purpose. Notice the clash, then ask about it kindly.',
            },
            {
              do: 'Ask about the mismatch',
              see: 'You say, "You said fine, but you sound tired. Want to talk about it?" Fatima’s shoulders drop. The mismatch was a door, and you opened it gently.',
            },
          ],
          record: 'In your own words: when did you last say "fine" and mean something else? What gave you away?',
          after: 'A mismatch is a clue worth a question. It is not a verdict.',
        },
      },
      { say: 'You may have heard that only seven percent of a message is words. That is a myth. Mehrabian studied small mixed messages about liking, not all talk.' },
      {
        say: 'Better rules. Look for clusters of signals, not one. Compare with the person\'s baseline. And weigh the setting and the culture.',
        board: {
          title: 'Reading nonverbals carefully',
          lines: [
            'Look for clusters of signals, not one',
            'Compare to the person’s baseline',
            'Culture changes meaning (eye contact, touch, distance)',
            'Check your guess by asking',
          ],
        },
      },
      { say: 'Crossed arms might mean defensive, or just cold. Avoiding your eyes might be shyness, respect in that culture, or nerves. Guess, then check.' },
      { say: 'One more channel worth knowing: space. Anthropologist Edward Hall mapped four distance zones that many North Americans use.' },
      {
        say: 'Roughly: intimate up to about 18 inches, personal to about 4 feet, social to about 12 feet, and public beyond that. Zones vary by culture and setting.',
        board: {
          title: 'Hall’s zones (typical U.S. norms)',
          lines: [
            'Intimate: touching to about 18 inches',
            'Personal: 18 inches to 4 feet (friends, talk)',
            'Social: 4 to 12 feet (coworkers, strangers)',
            'Public: over 12 feet (a speaker and a crowd)',
          ],
        },
      },
      {
        solve: {
          title: 'Which zone?',
          prompt: 'A new coworker stands 6 feet away while you chat at the coffee machine. Using Hall’s zones, which zone is this? Type intimate, personal, social or public.',
          answer: 'social',
          hints: [
            'Hall’s social zone runs from about 4 to 12 feet.',
            'Six feet is past the personal zone (which ends near 4 feet) and well short of public (over 12).',
          ],
          solution: 'Six feet falls between 4 and 12 feet, so it is the social zone. That fits: a coworker you do not know well, at a polite working distance.',
          after: 'If someone steps closer than the zone fits, you feel it before you can say why.',
        },
      },
      {
        check: {
          ask: 'Your roommate gives short answers and avoids your eyes. What is the most sensible next step?',
          replies: [
            'Conclude that they are angry at you and stop speaking to them',
            'Say they are lying because they will not look at you',
            'Notice, then check gently: "You seem quiet today. Is everything okay?"',
          ],
          right: 2,
          why: 'Nonverbals are clues, not proof. Short answers could mean tiredness or stress. Asking gently lets them tell you instead of you guessing.',
        },
      },
      { note: { prompt: 'Write down one nonverbal habit of yours (a look, a posture, a tone) and how it might be read by someone who does not know you.', example: 'I frown when I think hard. In a meeting that could look like I disagree.' } },
      { pause: PAUSE },
      {
        code: {
          title: 'Make a vague request specific',
          kind: 'write',
          prompt: 'Rewrite this vague request so a stranger could not misread it: "Please be more on top of the dishes." Say what to do, and by when or how often.',
          starter: 'Please be more on top of the dishes.',
          tests: [
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Between 8 and 35 words', words: [8, 35] },
            { name: 'Names a concrete action (wash, rinse, load, put, dry)', uses: "\\b(wash|rinse|load|put|dry|empty|clear|scrub)\\b", flags: 'i' },
            { name: 'Names when or how often (tonight, before, each, every, by, within)', uses: "\\b(tonight|before|each|every|by|within|after|daily|day)\\b", flags: 'i' },
            { name: 'No vague words (more on top, responsible, respect)', lacks: "on top of|responsible|respect|better|more careful", flags: 'i' },
          ],
          hints: [
            'Pick an action a camera could see: washing, rinsing, loading the dishwasher.',
            'Add a time or rhythm: "after dinner" or "before bed each night".',
          ],
          solution: 'Please wash your own dishes or put them in the dishwasher right after you eat, and do not leave them in the sink overnight.',
          review: 'Is the request a concrete action with a time or rhythm, so no one has to guess what "on top of" means? Vague values should not appear.',
          after: 'Specific words are a kindness. The other person knows exactly what success looks like.',
        },
      },
    ],
    recap: [
      'Words carry literal meaning and feeling. Abstract words invite misunderstanding, so climb down to concrete ones.',
      'Nonverbal channels: face and eyes, voice, body, space, time and appearance.',
      'When words and nonverbals clash, listeners tend to trust the nonverbal. Notice the clash and ask.',
      'Read signals as clusters, against a baseline, with culture in mind, and check by asking.',
    ],
    words: [
      { term: 'nonverbal communication', means: 'every part of a message except the words: face, voice, body, space and time' },
      { term: 'paralanguage', means: 'how something is said: tone, pace, volume and pauses' },
      { term: 'proxemics', means: 'the study of how people use distance and space' },
      { term: 'ladder of abstraction', means: 'Hayakawa’s picture of language from concrete details (bottom) to vague ideas (top)' },
      { term: 'baseline', means: 'how a person normally behaves, used to judge whether a signal is unusual' },
      { term: 'mismatch', means: 'words and nonverbal signals that disagree, a cue to ask a question' },
    ],
    homework: {
      deed: 'Watch a two-minute scene with the sound off, then with it on',
      how: 'Pick a short video of two people talking. First watch it with the sound off and write what you think each person feels and why, citing at least three specific signals. Then watch with sound and note what you got right or wrong. Finally rewrite one vague request you have made recently so that it is specific.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'comm201-3',
    title: 'Conflict and difficult conversations',
    minutes: 14,
    goals: [
      'Name five common ways people handle conflict and when each fits',
      'Open a hard conversation softly with an observation, a feeling and a request',
      'Notice when you are flooded and take a break instead of escalating',
    ],
    steps: [
      {
        say: "Conflict is not a sign something is broken. It is what happens when two people care about different things. What matters is how you do it.",
        board: {
          title: 'COMM 201 · Lesson 3: Conflict',
          lines: [
            'Five styles of handling conflict',
            'The soft start: observation, feeling, need, request',
            'When your body floods, pause',
            'Aim to solve the problem, not win',
          ],
        },
      },
      { say: 'Researchers Thomas and Kilmann described five styles. Each blends how hard you push for your goals with how much you care about theirs.' },
      {
        say: 'You use all five at different times. The trouble comes when you use one for everything.',
        board: {
          title: 'Five conflict styles (Thomas–Kilmann)',
          lines: [
            'Competing: push for my way (high me, low you)',
            'Accommodating: give in (low me, high you)',
            'Avoiding: sidestep it (low me, low you)',
            'Compromising: split the difference (middle)',
            'Collaborating: solve it together (high me, high you)',
          ],
        },
      },
      { say: 'Competing fits an emergency. Avoiding fits a petty issue or a heated moment. Collaborating fits a problem that matters to both and has time.' },
      {
        say: 'One more tool for mid-conflict: listen first, then check. Say back what the other person wants before you answer, and ask if you have it right.',
        board: {
          title: 'Solve the problem, not the person',
          lines: [
            'Say back their view first: "You want... because..."',
            'Then state yours with the same care',
            'Look for what you both need underneath',
            'Pick one small step you can both do',
          ],
        },
      },
      {
        check: {
          ask: 'Two roommates argue over a thermostat: one wants 68, the other 74. Which move is most collaborative?',
          replies: [
            'Ask why each wants that temperature, then look for a way to meet both needs',
            'The one who pays more rent decides',
            'Stop talking about it and let the thermostat sit at 68',
            'Flip a coin and never discuss it again',
          ],
          right: 0,
          why: 'Collaborating looks under the numbers for the needs, such as sleeping cool and not freezing at the desk, and solves both. The others decide by power, avoid or leave the needs unmet.',
        },
      },
      {
        solve: {
          title: 'Name the style',
          prompt: 'Maya insists the team use her plan and refuses to hear alternatives. She cares only about her own goal. In the Thomas–Kilmann model, which style is this? Type its name (one word).',
          answer: 'competing',
          accept: ['competition', 'compete', 'competitive'],
          hints: [
            'High push for her own goal, low concern for the others’ goals.',
            'The style that fits a real emergency, but not a team that has time to talk.',
          ],
          solution: 'High assertiveness, low cooperation is the competing style: pushing for your own way. It can be right in an emergency, but it wears down a team when overused.',
          after: 'Knowing your default style is half the work of changing it.',
        },
      },
      { say: 'Now the hard talk itself. Researcher John Gottman found that how a conversation starts predicts how it ends. A harsh start usually gets a harsh end.' },
      { say: 'So start soft. A soft start is not weak. It names the problem and keeps the other person from having to defend themselves in the first ten seconds.' },
      {
        say: 'A useful pattern comes from Marshall Rosenberg’s Nonviolent Communication. Four parts: an observation, a feeling, a need and a request.',
        board: {
          title: 'The soft start (after Rosenberg)',
          lines: [
            'Observation: what happened, with no judgment',
            'Feeling: "I felt..." (not "you made me...")',
            'Need: what matters to me here',
            'Request: a specific, doable ask',
          ],
        },
      },
      {
        say: 'Harsh: "You never help with anything." Soft: "The dishes sat in the sink. I felt stressed. I need us to share the work. Could you load them tonight?"',
      },
      {
        lab: {
          title: 'Say the hard sentence at the lectern',
          at: 1,
          intro: 'Come to the lectern. Wen needs to tell a roommate about noise at night. You will help him say it in a way that gets heard.',
          steps: [
            {
              do: 'Hear Wen’s first try',
              see: 'Wen says: "You are so inconsiderate. You always blast music at midnight and you never think about anyone else." His roommate folds his arms and says, "Whatever."',
            },
            {
              do: 'Spot what went wrong',
              ask: 'Which parts of Wen’s first try made his roommate defensive?',
              replies: [
                'Labels like "inconsiderate" and the words "always" and "never"',
                'He brought up the problem at all',
                'He spoke too quietly',
              ],
              right: 0,
              why: 'Labels and absolutes put the roommate on trial. Raising the problem was fine, and volume was not the issue. The attack is what shut the conversation down.',
            },
            {
              do: 'Rebuild it as a soft start',
              see: 'You help him say: "Last night the music was still loud at midnight. I felt tired this morning. I need sleep on weeknights. Could we agree on headphones after 11?" His roommate nods and says, "Sure. I did not realize."',
            },
            {
              do: 'Notice what changed',
              ask: 'Why did the second version work better?',
              replies: [
                'It described facts, owned a feeling and asked for a specific change',
                'It was longer',
                'It avoided the problem',
              ],
              right: 0,
              why: 'Observation, feeling, need and request give the other person something to agree to. Length does not matter, and the problem was named plainly, not avoided.',
            },
          ],
          record: 'In your own words: think of a hard sentence you have needed to say. What is the observation, the feeling, the need and the request?',
          after: 'A hard message can still be a kind one. The soft start is how.',
        },
      },
      { say: 'Next problem: you can plan all this and still lose it midway. When you feel flooded, heart pounding and face hot, your brain listens poorly.' },
      { say: 'Gottman\'s advice: take a break of at least twenty minutes, do something calming, and agree on when to return. Then actually return.' },
      {
        check: {
          ask: 'In the middle of a fight your partner’s voice is rising and yours is too, and your heart is racing. Which is the best move?',
          replies: [
            'Say "I am too upset to do this well. Can we take twenty minutes and come back at eight?"',
            'Walk out without a word so you can win later',
            'Raise your voice more so that they take you seriously',
            'Agree to everything so the fight stops',
          ],
          right: 0,
          why: 'A named break with a time to return protects the talk. Walking out silently reads as stonewalling, shouting escalates, and caving in leaves the problem unsolved.',
        },
      },
      { say: 'And a final thing: you do not have to fix everything in one sitting. A calm talk that ends with "let us pick this up Sunday" is a success.' },
      {
        note: {
          prompt: 'Write down your usual conflict style and one situation where a different style would have worked better.',
          example: 'I usually avoid. With my brother about money I should collaborate: ask what worries him and share what worries me.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Rewrite a harsh start',
          kind: 'write',
          prompt: 'Rewrite this harsh start as a soft start with an observation, a feeling, a need and a request: "You never help with the dishes."',
          starter: 'You never help with the dishes.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Gives a feeling starting with "I" (I felt, I feel, I am, I was)', uses: "\\bI(?: (?:felt|feel|am|was|get|got)|[’']m)\\b", flags: 'i' },
            { name: 'Makes a specific request (could you, would you, please, I would like)', uses: "\\b(could|would|can we|can you|will you|please|I’d like|I'd like|I would like)\\b", flags: 'i' },
            { name: 'No "always," "never", name-calling or "you are so…" blame', lacks: "\\b(never|always|lazy|selfish|inconsiderate|irresponsible|slob|messy)\\b|\\byou(?: are|’re|'re) (?:so|such|a|an|really|just|being)\\b|\\byou made me\\b", flags: 'i' },
          ],
          hints: [
            'Observation: "The dishes sat in the sink for two days." No judgment words.',
            'Feeling and need: "I felt overwhelmed. I need us to share the kitchen work." Then ask: "Could you wash them after dinner?"',
          ],
          solution: 'The dishes sat in the sink for two days. I felt overwhelmed when I saw them. I need us to share the kitchen work. Could you wash them after dinner tonight?',
          review: 'Does the student state a neutral observation, own a feeling with "I", name a need and make a specific request, with no labels or absolutes?',
          after: 'Say that out loud once. If it sounds like you, it is ready for real life.',
        },
      },
    ],
    recap: [
      'Five conflict styles: competing, accommodating, avoiding, compromising and collaborating. Choose on purpose.',
      'Start soft: an observation, a feeling, a need and a specific request. Avoid labels, "always" and "never".',
      'When you feel flooded, name it, take at least twenty minutes, and agree on when you will return.',
      'The goal of a hard conversation is to solve the problem together, not to win.',
    ],
    words: [
      { term: 'conflict style', means: 'your usual way of handling disagreement: competing, accommodating, avoiding, compromising or collaborating' },
      { term: 'soft start', means: 'beginning a hard talk with a calm observation and request instead of blame' },
      { term: 'I statement', means: 'a sentence that owns a feeling, such as "I felt anxious", rather than blaming "you"' },
      { term: 'flooding', means: 'being so stressed that you cannot listen or think clearly' },
      { term: 'collaborating', means: 'working with the other person to find a solution that meets both needs' },
      { term: 'absolutes', means: 'words like "always" and "never" that exaggerate and invite defense' },
    ],
    homework: {
      deed: 'Plan one real hard conversation with the four-part soft start',
      how: 'Choose a real, small issue with someone in your life, such as chores, plans, or a missed promise. Write one sentence each for: the observation, the feeling, the need and the request. Say it aloud twice, then, if the moment is right, have the talk. If you do not have the talk, note what held you back.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'comm201-4',
    title: 'Close relationships and trust',
    minutes: 13,
    goals: [
      'Describe how closeness grows through gradual, mutual self-disclosure',
      'Name what trust is made of and how small moments build it',
      'Recognize four damaging patterns and how to repair after a mistake',
    ],
    steps: [
      {
        say: "Our last lesson is about the long game. A friendship, a partnership, a family: closeness is built from small moments over time.",
        board: {
          title: 'COMM 201 · Lesson 4: Closeness and trust',
          lines: [
            'Closeness grows by gradual, mutual self-disclosure',
            'Trust: ability, benevolence, integrity',
            'Small bids, small answers, build the bond',
            'Repair after a mistake keeps it going',
          ],
        },
      },
      { say: 'Start with how closeness grows. Psychologists Altman and Taylor pictured a person as an onion, with layers from the surface to the center.' },
      {
        say: 'Outer layers are easy: your name, your job. Inner layers are fears and values. In a healthy bond you share inward gradually, and so do they.',
        board: {
          title: 'Social penetration (Altman and Taylor)',
          lines: [
            'Outer layers: facts, preferences, small talk',
            'Middle layers: opinions, goals, worries',
            'Core: deep fears, values, private history',
            'Disclosure grows in steps, and in turns',
          ],
        },
      },
      { say: 'The key words are gradual and mutual. A deep secret on the first coffee overwhelms people. Sharing nothing for years leaves you at small talk.' },
      {
        check: {
          ask: 'You have known a classmate for two weeks. She tells you her family’s private history and a deep fear. What is the best reading of that?',
          replies: [
            'She is probably a close friend already',
            'It is fast disclosure; take it kindly and let your closeness catch up in steps',
            'She is manipulating you',
            'You must now share something equally deep',
          ],
          right: 1,
          why: 'Disclosure usually deepens in matching steps. Very fast sharing is not sinister, but you do not owe an equal secret. Kindness plus a steady pace keeps it safe.',
        },
      },
      { say: 'Before trust, one more point on pace: depth without turns is not closeness. If only one person ever shares, it is a confession, not a bond.' },
      { say: 'Now trust. Researchers Mayer, Davis and Schoorman gave a clean answer: we trust people we believe have three qualities.' },
      {
        say: 'Ability: they can do what they say. Benevolence: they care about me. Integrity: they keep their word and tell the truth. Lose one and trust wobbles.',
        board: {
          title: 'What trust is made of',
          lines: [
            'Ability: can they do it?',
            'Benevolence: do they care about me?',
            'Integrity: do they keep promises and tell the truth?',
            'Built slowly, in small moments',
          ],
        },
      },
      { say: 'Trust is built mostly in tiny moments. Gottman calls them bids for connection: a sigh, a joke, a "look at this", a small ask for attention.' },
      {
        say: 'You can answer a bid three ways: turn toward it, turn away or turn against it. People who mostly turn toward build trust over years.',
        board: {
          title: 'Answering a bid (Gottman)',
          lines: [
            'Bid: "Look at that funny bird!"',
            'Turn toward: "Ha, look at its tail!"',
            'Turn away: no reply, eyes stay on the phone',
            'Turn against: "Can’t you see I am busy?"',
          ],
        },
      },
      {
        lab: {
          title: 'Bids at the table',
          at: 0,
          intro: 'Come to the demonstration table. I have laid out four small moments between two friends. You tell me how each one is answered.',
          steps: [
            {
              do: 'Read card one',
              see: 'Fatima says, "My interview is tomorrow." Wen is scrolling his phone and says, "Mm." He does not look up. Fatima goes back to her notes.',
            },
            {
              do: 'Name the response',
              ask: 'How did Wen answer her bid?',
              replies: [
                'He turned away from it',
                'He turned toward it',
                'He turned against it',
              ],
              right: 0,
              why: 'A grunt with eyes on the phone is turning away: no hostility, but no connection either. Turning against would be a put-down. One miss is nothing. A pattern of misses wears trust down.',
            },
            {
              do: 'Read card two and redo it',
              see: 'Wen puts the phone down and says, "Tomorrow! How do you feel about it? Want me to run questions with you tonight?" Fatima smiles. It took ten seconds.',
            },
            {
              do: 'Name why it worked',
              ask: 'What made the second response build trust?',
              replies: [
                'He gave full attention, asked about her and offered help',
                'He gave her advice about interviews',
                'He talked about his own interview',
              ],
              right: 0,
              why: 'Attention, a question and an offer all turn toward her bid. Advice can be fine, but without attention it misses. Talking about himself would top her story.',
            },
          ],
          record: 'In your own words: what was a small bid someone made to you recently, and how did you answer?',
          after: 'Nobody builds trust in a grand speech. It comes in ten-second answers like that one.',
        },
      },
      {
        check: {
          ask: 'A manager keeps his promises and knows his work, but never seems to care how his team is doing. Which part of trust is weak?',
          replies: ['Ability', 'Integrity', 'Benevolence', 'None; trust needs only skill'],
          right: 2,
          why: 'He has ability (knows the work) and integrity (keeps promises). What is missing is benevolence: showing he cares about the people. Trust needs all three.',
        },
      },
      { say: 'Gottman also named four patterns that damage relationships. Spot them in yourself first: criticism, contempt, defensiveness and stonewalling.' },
      {
        say: 'Criticism attacks the person, not the problem. Contempt is mockery or an eye roll. Defensiveness deflects blame. Stonewalling shuts down.',
        board: {
          title: 'Four patterns that damage closeness',
          lines: [
            'Criticism: "You are so lazy" instead of the issue',
            'Contempt: sarcasm, mockery, eye rolls',
            'Defensiveness: "It is not my fault, it is yours"',
            'Stonewalling: going silent, shutting down',
          ],
        },
      },
      { say: 'Everyone slips. The skill is repair. A good apology says what you did, takes responsibility, says sorry and says what you will do differently.' },
      { say: 'Watch for the fake apology: "I am sorry you feel that way," or "I am sorry, but you..." The word "but" erases everything that came before it.' },
      {
        solve: {
          title: 'The five-to-one rule of thumb',
          prompt: 'Gottman found stable couples tend to have about five positive exchanges for every negative one during conflict. In a tense talk a couple has 3 negative exchanges. About how many positive ones does that rule of thumb suggest?',
          answer: 15,
          unit: 'positive exchanges',
          hints: [
            'The ratio is 5 positive to 1 negative.',
            '3 negative × 5 = ?',
          ],
          solution: 'A ratio of 5 to 1 means 5 positives per negative. With 3 negatives: 3 × 5 = 15 positive exchanges. It is a rule of thumb from research, not a law, but it shows warmth must far outweigh the hard moments.',
          after: 'Kindness, humor and a touch of appreciation in the middle of a hard talk are not soft. They are structural.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do small bids and a good repair build trust over time, and what would you say to someone you had let down?',
          look: ['bid', 'toward', 'repair', 'sorry', 'responsib', 'trust'],
          model: 'Trust grows when I turn toward small bids again and again, and when I repair after a mistake: I say what I did, take responsibility, say sorry and say what I will change. Excuses and "but" make it worse.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write a repair apology',
          kind: 'write',
          prompt: 'You forgot your friend’s birthday dinner. Write a three-to-five-sentence apology that says what you did, takes responsibility, says you are sorry and says what you will do differently. No excuses and no "but".',
          starter: 'I am sorry you feel upset, but I was really busy and it is not like I did it on purpose.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Says sorry plainly (I am sorry, I’m sorry, I apologize)', uses: "I( am|’m|'m) (so |really |truly )?sorry|I apologize", flags: 'i' },
            { name: 'Says what will change (I will, I’ll, from now on, next time)', uses: "\\b(I will|I’ll|I'll|from now on|next time)\\b", flags: 'i' },
            { name: 'No "but", "if" or "you feel that way"', lacks: "\\bbut\\b|\\bif you\\b|feel that way", flags: 'i' },
          ],
          hints: [
            'Say what you did: "I forgot your birthday dinner on Friday."',
            'Own it, say sorry, then name a change: "I will put every birthday in my phone with two reminders."',
          ],
          solution: 'I forgot your birthday dinner on Friday, and that was my mistake. I am sorry I left you waiting and made you feel unimportant. From now on I will put every birthday in my phone with two reminders. Can I take you out this weekend?',
          review: 'Does the apology name what happened, take responsibility, say sorry plainly and name a specific change, with no excuses, "but" or "sorry you feel that way"?',
          after: 'A repair like that costs ten seconds of pride and can save a friendship.',
        },
      },
    ],
    recap: [
      'Closeness deepens through gradual, mutual self-disclosure, from outer layers toward the core.',
      'Trust rests on ability, benevolence and integrity, built mostly in small moments.',
      'Turn toward bids for connection. Watch for criticism, contempt, defensiveness and stonewalling.',
      'Repair a mistake by saying what you did, owning it, saying sorry and naming a change. Skip the "but".',
    ],
    words: [
      { term: 'self-disclosure', means: 'telling another person something personal about yourself' },
      { term: 'social penetration', means: 'Altman and Taylor’s idea that closeness grows as people share deeper layers in steps' },
      { term: 'integrity', means: 'keeping your word and telling the truth' },
      { term: 'benevolence', means: 'caring about the other person’s good, not only your own' },
      { term: 'bid for connection', means: 'a small attempt to get another person’s attention or warmth' },
      { term: 'stonewalling', means: 'shutting down and going silent in the middle of a conflict' },
      { term: 'repair', means: 'what you do after a mistake to restore trust: own it, apologize and change' },
    ],
    homework: {
      deed: 'Answer ten small bids in one day, and make one real repair',
      how: 'For one day, notice small bids from the people around you (a joke, a "look at this", a sigh) and answer at least ten of them by turning toward: put the phone down, look up, respond. At the end of the day, if there is something you owe someone an apology for, write a four-part apology and send or say it.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A coworker explains a stressful problem. Which reply best shows active listening?',
    replies: [
      'So the deadline moved up and nobody told you until today. That sounds frustrating.',
      'You should just tell your boss to be nicer.',
      'I had a worse week than that, trust me.',
      'It will all be fine, do not worry.',
    ],
    right: 0,
    why: 'It paraphrases the facts and reflects the feeling. The others fix, top the story or brush off the worry.',
  },
  {
    ask: 'Which question is open and likely to draw out more?',
    replies: [
      'Did the meeting go badly?',
      'You were nervous, right?',
      'Was it the new manager?',
      'What was the hardest part of that meeting?',
    ],
    right: 3,
    why: 'Open questions cannot be answered yes or no. The others are closed, and some lead the speaker toward your guess.',
  },
  {
    ask: 'Which feedback follows the Situation-Behavior-Impact model?',
    replies: [
      'You are always late.',
      'You do not respect anyone’s time.',
      'In Tuesday’s standup you arrived 15 minutes late, so we started without your update.',
      'Please try harder with punctuality.',
    ],
    right: 2,
    why: 'It names the situation (Tuesday’s standup), an observable behavior (15 minutes late) and an impact (started without the update). The others use labels, absolutes or vague wishes.',
  },
  {
    ask: 'A friend says "I am fine" in a flat voice, arms crossed, eyes on the floor. What is the best response?',
    replies: [
      'Notice the mismatch and ask gently if something is bothering her',
      'Take the words at face value and change the subject',
      'Tell her she is lying',
      'Decide she is angry at you and leave',
    ],
    right: 0,
    why: 'When words and nonverbals clash, listeners tend to trust the nonverbal. But it is a clue, not proof, so check with a kind question.',
  },
  {
    ask: 'Which request is least likely to be misunderstood?',
    replies: [
      'Please be more careful with the shared printer.',
      'Please act like an adult about the supplies.',
      'Please show some respect for the office.',
      'Please refill the paper tray when it is empty.',
    ],
    right: 3,
    why: 'It names a concrete action and when to do it. The others are abstract values that different people read differently.',
  },
  {
    ask: 'What is wrong with the claim that "93 percent of communication is nonverbal"?',
    replies: [
      'Nothing; it is a well-established fact about all talk',
      'It stretches Mehrabian’s findings about mixed messages of feeling to all communication',
      'It proves that words never matter',
      'It applies only to written messages',
    ],
    right: 1,
    why: 'Mehrabian’s small studies looked at inconsistent messages about liking and feeling. They never showed that every message is mostly nonverbal.',
  },
  {
    ask: 'Two friends disagree over weekend plans. They talk it through until both get what matters most to them. Which style is this?',
    replies: ['Competing', 'Collaborating', 'Avoiding', 'Accommodating'],
    right: 1,
    why: 'Collaborating is high concern for your own goals and the other person’s: they find a solution that meets both. Competing pushes, avoiding sidesteps, accommodating gives in.',
  },
  {
    ask: 'Which opening for a hard conversation is the best soft start?',
    replies: [
      'You never clean the bathroom.',
      'You are so messy.',
      'The bathroom sink has had toothpaste in it all week. I feel frustrated. Could we trade cleaning days?',
      'I guess some people just do not care.',
    ],
    right: 2,
    why: 'It has a neutral observation, a feeling owned with "I" and a specific request. The others use absolutes, labels and sarcasm that provoke defense.',
  },
  {
    ask: 'During an argument your heart races and you feel unable to listen. According to Gottman, what helps most?',
    replies: [
      'Take a break of at least twenty minutes and agree on when to resume',
      'Push through and say everything now',
      'Go silent and refuse to ever discuss it again',
      'Agree to whatever the other person says',
    ],
    right: 0,
    why: 'Flooding makes listening hard. A named break gives the body time to settle, and a set time to return keeps the break from becoming avoidance.',
  },
  {
    ask: 'Your roommate says, "Look at this video of a dog on a skateboard!" Which reply best builds trust over time?',
    replies: [
      'Not now, I am busy.',
      '(Says nothing, keeps looking at the phone.)',
      'Why do you waste time on stuff like that?',
      'Ha! Show me. I want to see him fall off.',
    ],
    right: 3,
    why: 'It turns toward the bid with attention and warmth. Silence turns away, and the put-down turns against. Trust grows from many small answers like the right one.',
  },
];
