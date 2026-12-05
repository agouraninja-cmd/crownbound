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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'comm201-5',
    title: 'Listening for feelings and needs',
    minutes: 13,
    goals: [
      'Pull the facts, the feeling and the need out of an upset message',
      'Reflect a feeling tentatively, and avoid the replies that end a talk',
      'Listen to someone you disagree with without pretending to agree',
    ],
    steps: [
      {
        say: 'Welcome back. In unit one you learned the four moves of active listening. Today we make them hold up when the other person is upset or you disagree.',
        board: {
          title: 'COMM 201 · Lesson 5: Feelings and needs',
          lines: [
            'Three layers: the facts, the feeling, the need',
            'Reflect the feeling as a guess, not a verdict',
            'Some replies end a talk even when kindly meant',
            'You can listen without agreeing',
          ],
        },
      },
      { say: 'Every upset message has three layers. The facts: what happened. The feeling: how it landed. The need: what the person wants more or less of.' },
      {
        say: 'Here is one. A coworker says, "Third night this week I have closed alone, and nobody even said thanks." Let us pull it apart.',
        board: {
          title: 'Three layers in one message',
          lines: [
            'Facts: closed alone three nights this week',
            'Feeling: unnoticed, worn out',
            'Need: thanks, and a fairer rotation',
          ],
        },
      },
      { say: 'A paraphrase of the facts alone, "You closed three nights," is accurate and still misses them. The feeling is what they are actually carrying.' },
      { say: 'So reflect the feeling too, but loosely. Say "sounds like" or "I am guessing", and finish with "am I close?" You offer a guess. They own the answer.' },
      {
        check: {
          ask: 'A teammate says, "I spent all weekend on that slide deck and the client barely looked at it." Which reply reflects the feeling well?',
          replies: [
            'At least you finished it on time.',
            'It sounds like you worked hard and felt brushed off. Am I close?',
            'You should email the client for feedback.',
            'Clients are always like that.',
          ],
          right: 1,
          why: 'It names the effort and the feeling as a guess and invites a correction. The first minimizes, the third jumps to fixing and the fourth waves the feeling away.',
        },
      },
      {
        say: 'Now the replies that end a talk, even when meant kindly. Most of us say at least one of these every week.',
        board: {
          title: 'Replies that close the door',
          lines: [
            '"I understand exactly how you feel."',
            '"At least it is not worse."',
            '"You should not feel that way."',
            '"Here is what you need to do."',
            '"Why didn’t you just…?"',
          ],
        },
      },
      { say: 'Each says, "Your feeling is a problem I want to close." People open up when a feeling is allowed to stand for a minute.' },
      { say: 'If you cannot tell what they feel, ask: "How has that been for you?" It beats a wrong guess, and it keeps them talking.' },
      { say: 'Do not overdo it either. If you reflect every sentence you sound like a script. Use it at turning points, when the voice drops or the pace changes.' },
      {
        lab: {
          title: 'Find the three layers',
          at: 2,
          intro: 'Take a seat across from Fatima. She will tell you about a rough week. You listen for the facts, the feeling and the need, in that order.',
          steps: [
            {
              do: 'Listen to Fatima’s story without speaking',
              see: 'Fatima says: "I covered for a coworker twice this month and then heard she told our boss it was her idea. I have said nothing." Her voice gets quieter at the end.',
            },
            {
              do: 'Pick the feeling underneath',
              ask: 'Which is the best guess at Fatima’s feeling?',
              replies: [
                'Hurt and overlooked, maybe a bit resentful',
                'Excited about a promotion',
                'Bored with her job',
              ],
              right: 0,
              why: 'She gave effort, someone else got the credit and she stayed silent. Hurt and resentment fit those facts. The others do not match anything she said.',
            },
            {
              do: 'Offer your guess out loud',
              see: 'You say, "It sounds like you helped out and feel overlooked. Am I close?" Fatima nods slowly. "Yes. And I do not know if I am allowed to be upset."',
            },
            {
              do: 'Ask what she needs from the situation',
              see: 'You ask, "What would feel right to you?" Fatima thinks. "Just that my boss knows who did the work." Now the need is on the table, and it is small and clear.',
            },
          ],
          record: 'In your own words: what changed when you named the feeling before asking about the need?',
          after: 'Feeling first, need second. Asked in that order, people tell you what they actually want.',
        },
      },
      { say: 'Next, disagreement. You can listen without agreeing. "I can see why that bothered you" admits their experience. It does not say they are right.' },
      { say: 'Hold your counterargument until they feel understood. A person who still feels unheard will repeat themselves louder, and nothing gets decided.' },
      {
        check: {
          ask: 'Your roommate says, "You never care about the dishes." You think that is unfair. What is the best first reply?',
          replies: [
            'That is not true, I did them Tuesday.',
            'You are being dramatic.',
            'It sounds like the dishes piling up has been wearing on you. Tell me more.',
            'Fine, I will do them all from now on.',
          ],
          right: 2,
          why: 'It acknowledges their feeling without agreeing to "never" and invites more. The first argues too early, the second dismisses and the third gives in without understanding.',
        },
      },
      {
        say: 'One last tool: check your own talk share. If you want to know whether you listened, measure it.',
        board: {
          title: 'Check your own listening',
          lines: [
            'Time who talks: aim for you under a third',
            'Count your paraphrases and open questions',
            'Count your "you should" lines. Aim for none.',
          ],
        },
      },
      {
        solve: {
          title: 'Your share of the talk',
          prompt: 'In a practice talk, your partner spoke for 6 minutes and you spoke for 90 seconds. What percent of the total talking time was yours?',
          answer: 20,
          tolerance: 1,
          unit: 'percent',
          accept: ['20%', '20 percent'],
          hints: [
            'Put both in seconds first: 6 minutes is 360 seconds.',
            'Total is 360 + 90 = 450 seconds. Divide 90 by 450.',
          ],
          solution: '6 minutes = 360 s. Total = 360 + 90 = 450 s. Your share = 90 ÷ 450 = 0.20, or 20 percent.',
          after: 'Under a third is a good aim when your job is to listen. Time yourself next time.',
        },
      },
      {
        note: {
          prompt: 'Think of a time someone told you about a problem. What were the facts, the feeling and the need? What did you actually say back?',
          example: 'Facts: my sister failed her test. Feeling: embarrassed. Need: to not be lectured. I told her to study more.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Reflect the feeling',
          kind: 'write',
          prompt: 'A friend says: "I got passed over for the shift lead job and they gave it to someone who started after me." Write two or three sentences that reflect the feeling as a guess and ask one open question. No advice.',
          starter: 'You should just ask your manager why, or look for another job.',
          tests: [
            { name: 'Two or three sentences', sentences: [2, 3] },
            { name: 'Offers a tentative guess (sounds like, I am guessing, maybe, I imagine)', uses: "\\b(sounds like|sounds as if|I am guessing|I’m guessing|I imagine|maybe|seems like|it seems)\\b", flags: 'i' },
            { name: 'Asks a question', uses: '\\?' },
            { name: 'No advice words (should, need to, just)', lacks: "\\b(should|need to|ought to|just|have to)\\b", flags: 'i' },
          ],
          hints: [
            'Start with a guess: "It sounds like you feel overlooked and maybe a little hurt."',
            'End with an open question: "What has this been like for you?" Leave out advice.',
          ],
          solution: 'It sounds like you worked hard and feel overlooked, and maybe a little hurt. Am I close? What has the last few days been like for you?',
          review: 'Does the student reflect a feeling as a guess, ask an open question and avoid advice, minimizing and labels?',
          after: 'Good. You gave the feeling room first. If your friend wants ideas later, you can ask.',
        },
      },
    ],
    recap: [
      'An upset message has three layers: the facts, the feeling and the need. Listen for all three.',
      'Reflect the feeling as a guess ("sounds like… am I close?"), and let the speaker correct you.',
      'Avoid "I understand exactly," "at least," "you should not feel that way" and instant fixes.',
      'You can acknowledge someone’s experience without agreeing. Measure your talk share to check yourself.',
    ],
    words: [
      { term: 'three layers', means: 'the facts, the feeling and the need inside what someone says' },
      { term: 'reflecting', means: 'saying back the feeling you hear, as a guess the speaker can correct' },
      { term: 'minimizing', means: 'making someone’s feeling smaller with "at least" or "it is not that bad"' },
      { term: 'validation', means: 'showing you understand why someone feels as they do, without agreeing they are right' },
      { term: 'talk share', means: 'the percent of a conversation’s time that one person speaks' },
    ],
    homework: {
      deed: 'Time one conversation and find the three layers in it',
      how: '1. Pick a real conversation today with someone who wants to talk (a friend, family member or classmate). 2. Use your phone’s stopwatch to time roughly how long each of you speaks, or ask permission to record the audio for your own review and delete it afterward. 3. Reflect one feeling as a guess ("sounds like… am I close?"). 4. Afterward, write the facts, the feeling and the need you heard, and your talk share as a percent. Keep the note.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'comm201-6',
    title: 'Giving and receiving feedback',
    minutes: 13,
    goals: [
      'Give praise and a request for change that are both specific',
      'Choose a good time, place and way to give feedback',
      'Receive feedback without defending, then decide what to do with it',
    ],
    steps: [
      {
        say: 'You have used SBI once. Today we practice it harder: praise that sticks, a request for change and the part people forget, receiving feedback well.',
        board: {
          title: 'COMM 201 · Lesson 6: Feedback, both ways',
          lines: [
            'Praise with SBI: say exactly what to repeat',
            'Corrective feedback ends with a request',
            'Pick the time, place and permission',
            'Receiving: listen, thank, ask, decide later',
          ],
        },
      },
      { say: '"Great job" feels nice for a minute and teaches nothing. The same SBI structure works for praise, and praise is how people learn what to keep doing.' },
      {
        say: 'Compare these two. The first is a pat on the head. The second is something the person can do again on purpose.',
        board: {
          title: 'Praise that teaches',
          lines: [
            'Vague: "Nice work on the call."',
            'SBI: "On the 2 PM call you asked the client what',
            '   success looked like, and she gave us a clear goal."',
          ],
        },
      },
      { say: 'Corrective feedback adds one more piece. After the impact, make a request: what you want next time. Without one, they are left guessing.' },
      {
        say: 'Say it in the order situation, behavior, impact, request. Keep the request about an action, small enough to do next week.',
        board: {
          title: 'SBI plus a request',
          lines: [
            'Situation: "In Tuesday’s standup…"',
            'Behavior: "…you gave your update in four minutes."',
            'Impact: "Two people had no time to speak."',
            'Request: "Could you keep it to about a minute?"',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best request to finish this feedback: "In Tuesday’s standup your update ran four minutes, and two people had no time to speak"?',
          replies: [
            'Please be more considerate of others.',
            'Could you keep your update to about a minute next time?',
            'I wish you would try to be a better teammate.',
            'Maybe think about how long you talk.',
          ],
          right: 1,
          why: 'It names a concrete action with a size. The others are vague hopes about character that the person cannot measure or act on.',
        },
      },
      { say: 'Now timing. Give feedback soon, while you both remember, and in private. Praise can be public if they like that. Criticism almost never should be.' },
      { say: 'Ask first when the topic is sensitive: "Can I give you some feedback on the meeting?" Permission is a small thing that lowers defenses a lot.' },
      {
        lab: {
          title: 'Sort the feedback cards',
          at: 0,
          intro: 'Come to the demonstration table. Four feedback cards are laid out. Read each one with me and decide whether it is ready to deliver.',
          steps: [
            {
              do: 'Read the first card',
              see: 'Card one says: "You are always late." You notice there is no situation, no specific behavior and a label. A person would only hear an attack.',
            },
            {
              do: 'Read the second card',
              ask: 'Card two says: "At the 9 AM handoff you arrived at 9:20, so the day shift started without your notes." What is missing?',
              replies: [
                'A request for what to do next time',
                'The situation',
                'The behavior',
              ],
              right: 0,
              why: 'It already has the situation (9 AM handoff), the behavior (arrived at 9:20) and the impact (started without notes). It still needs a request.',
            },
            {
              do: 'Add a request to card two',
              see: 'You write: "Could you arrive by 9 or text me if you will be late, so I can start without leaving out your notes?" The card now has all four parts and is ready.',
            },
            {
              do: 'Read the last card',
              see: 'Card four says: "Everyone thinks you are slacking." You cross it out. Nobody can answer "everyone", and secondhand opinions are not feedback you witnessed.',
            },
          ],
          record: 'In your own words: which part of a feedback card do people most often leave out?',
          after: 'Cards one and four go in the bin. Card two, with its request, is ready to say out loud.',
        },
      },
      { say: 'Receiving is the harder skill. Your first reaction is to defend, explain or fire back. That is normal, and it almost never helps.' },
      {
        say: 'Try this order when you receive. Listen to the end. Thank them. Ask a question to understand. Then decide later what you will do.',
        board: {
          title: 'Receiving feedback',
          lines: [
            'Listen to the end, no arguing yet',
            'Thank them: "I appreciate you telling me."',
            'Ask: "Can you give me an example?"',
            'Decide later. You do not owe an answer on the spot.',
          ],
        },
      },
      { say: 'Praise names the moment and the action. That is what a person can repeat on purpose tomorrow, with you nowhere in the room.' },
      { say: 'Thanking does not mean agreeing. It means you heard them and it took effort for them to say it. You can still disagree after you have thought.' },
      { say: 'A last habit: write down what you heard and the date. A week later, check whether it helped and whether you acted on it.' },
      {
        check: {
          ask: 'A teammate says your slides were too crowded. You think they were fine. What is the best first reply?',
          replies: [
            'They were fine, nobody else complained.',
            'Thanks for telling me. Which slide felt the most crowded?',
            'You always have something to say about my work.',
            'Okay, I will redo them all tonight.',
          ],
          right: 1,
          why: 'It thanks, then asks for an example, which keeps you curious and gives you something to judge. The first and third defend or attack, and the fourth gives in before you understand.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does corrective feedback need a request, and why is it better to decide later than to answer feedback on the spot?',
          look: ['request', 'action', 'next time', 'defend', 'think', 'later'],
          model: 'A request tells the person exactly what to do differently, so they are not left guessing. Deciding later gives me time past the urge to defend, so I can think about whether it is useful.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Feedback with a request',
          kind: 'write',
          prompt: 'A coworker, Sam, has been leaving the shared kitchen messy after lunch. Write two or three sentences of feedback using situation, behavior, impact and a request. No labels.',
          starter: 'Sam, you are a slob and everyone is tired of it.',
          tests: [
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: 'Names a situation (a day, lunch, the kitchen)', uses: "\\b(yesterday|today|lunch|kitchen|this week|Monday|Tuesday|Wednesday|Thursday|Friday|when)\\b", flags: 'i' },
            { name: 'Asks for something (could you, would you, please, can you)', uses: "\\b(could you|would you|can you|please|I would like|I’d like)\\b", flags: 'i' },
            { name: 'No labels or "always/never"', lacks: "\\b(slob|lazy|always|never|disgusting|everyone)\\b", flags: 'i' },
          ],
          hints: [
            'Start with what you saw: "After lunch yesterday the counter had dishes and crumbs on it."',
            'Add the impact, then ask: "Could you wipe the counter before you leave?"',
          ],
          solution: 'After lunch yesterday the counter still had dishes and crumbs on it. I ended up cleaning before my call, which made me late. Could you wipe the counter before you leave?',
          review: 'Does the student describe a specific situation and behavior, give an impact and end with a clear request, with no labels, "always/never" or "everyone"?',
          after: 'That is feedback Sam can act on. It is hard to argue with because it describes, not judges.',
        },
      },
    ],
    recap: [
      'Use SBI for praise too: say exactly what to repeat.',
      'Corrective feedback ends with a small request about an action, not a hope about character.',
      'Give feedback soon and in private, and ask permission when the topic is sensitive.',
      'To receive feedback: listen to the end, thank them, ask for an example, decide later.',
    ],
    words: [
      { term: 'corrective feedback', means: 'feedback that asks for a change in what someone does' },
      { term: 'request', means: 'a specific action you would like next time, the last part of useful feedback' },
      { term: 'permission', means: 'asking whether someone is ready to hear feedback before you give it' },
      { term: 'defensiveness', means: 'the urge to explain, argue or counterattack when you hear criticism' },
    ],
    homework: {
      deed: 'Give one piece of SBI praise and ask for one piece of feedback',
      how: '1. Choose someone you work or study with. Give them one piece of praise with a situation, a behavior and an impact, in person or by message. 2. Then ask one person you trust: "What is one thing I could do differently in how I work with others?" 3. When they answer, only listen, thank them and ask for one example. 4. Write down the praise you gave and what you heard back.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'comm201-7',
    title: 'Clear words in person and in writing',
    minutes: 12,
    goals: [
      'Turn a judgment into an I-statement with a specific request',
      'Ask clarifying questions before reacting to a message',
      'Choose the right channel and tone for a message that could be misread',
    ],
    steps: [
      {
        say: 'Last term you learned that specific words beat vague ones. Today we use that on real messages, including texts and email, where tone does not travel.',
        board: {
          title: 'COMM 201 · Lesson 7: Clear words',
          lines: [
            'I-statements: my feeling, the facts, a request',
            'Clarify before you react: "Do you mean…?"',
            'Text has no tone, so write it twice as clearly',
            'Some talks belong on a call, not in a thread',
          ],
        },
      },
      { say: 'Start with the I-statement. "You make me angry" blames. "I feel frustrated when plans change late" owns the feeling and names the trigger.' },
      {
        say: 'A simple template: I feel, when, because, and I would like. Say your feeling, the specific event, why it matters and a request.',
        board: {
          title: 'The I-statement template',
          lines: [
            'I feel ___ (a feeling, not a judgment)',
            'when ___ (a fact a camera could see)',
            'because ___ (what matters to you)',
            'I would like ___ (a small request)',
          ],
        },
      },
      { say: 'One trap: "I feel that you are selfish" is a judgment with "I feel" in front. A real feeling word is hurt, tense, worried or tired.' },
      {
        check: {
          ask: 'Which is a true I-statement?',
          replies: [
            'I feel that you do not respect me.',
            'I feel worried when rent is late, because fees add up. Could we set a reminder?',
            'I feel like you are being irresponsible.',
            'I feel you should grow up.',
          ],
          right: 1,
          why: 'It names a real feeling, a fact, a reason and a request. The others use "I feel" to deliver a judgment about the other person.',
        },
      },
      { say: 'Now reading. When a message bothers you, your mind fills the gaps with the worst reading. Before you react, ask what they meant.' },
      {
        say: 'Compare these two replies to the message "Can we talk about the report?" The first assumes. The second asks.',
        board: {
          title: 'Ask before you assume',
          lines: [
            'Assume: "What did I do wrong now?"',
            'Ask: "Sure. Is this about the numbers or the layout?"',
            'Ask: "When would you like to talk?"',
            'Ask: "Do you mean the draft from Monday?"',
          ],
        },
      },
      { say: 'Writing adds its own risks. A text has no face and no voice. "Fine." can be calm, angry or tired, and the reader chooses whichever fits their mood.' },
      { say: 'Questions cost almost nothing. A wrong guess about what someone meant can cost you a whole afternoon of being upset.' },
      {
        say: 'So in writing, say the tone with words: "Thanks, I appreciate it." Keep it short, name the request and put the main point first.',
        board: {
          title: 'Writing that travels',
          lines: [
            'Main point and request in the first two lines',
            'Say the tone: "Thanks", "No rush", "I am worried"',
            'Short sentences, one request each',
            'Read it aloud before you send it',
          ],
        },
      },
      {
        lab: {
          title: 'Read it aloud',
          at: 1,
          intro: 'Come up to the lectern. A message is on the stand. Read it aloud the way a stranger might hear it, and see what it sounds like.',
          steps: [
            {
              do: 'Read the message aloud',
              see: 'The note reads: "Per my last email, the file was due Friday." Out loud, it sounds cold and a little scolding, though the writer meant to be neutral.',
            },
            {
              do: 'Decide what the tone says',
              ask: 'How is "Per my last email" most likely to land?',
              replies: [
                'Like a quiet reproach',
                'Like a warm welcome',
                'Like nothing at all',
              ],
              right: 0,
              why: '"Per my last email" has become shorthand for "I told you already." Many readers hear blame in it even when none was meant.',
            },
            {
              do: 'Rewrite it plainly',
              see: 'You write: "Hi Ana, I am checking on the file that was due Friday. Could you send it today or tell me when to expect it?" Read aloud, it sounds like a colleague.',
            },
            {
              do: 'Read it once more as the receiver',
              see: 'Now the request is clear, the tone is neutral and Ana knows exactly what to do. The test works: if it sounds stiff out loud, it will read stiff on a screen.',
            },
          ],
          record: 'In your own words: what phrase do you write that might sound sharper than you mean?',
          after: 'Read it aloud before you send anything that matters. Your ear catches what your eye misses.',
        },
      },
      { say: 'Choose the channel on purpose. Quick facts fit a text. Strong feeling, bad news or a long back-and-forth is better on a call or in person.' },
      { say: 'A rule of thumb: if a thread has gone back and forth three times and the tone is getting sharper, stop typing and pick up the phone.' },
      { say: 'Email at work has one more rule: assume it may be forwarded. Write nothing you would not want your manager, or the other person, to read.' },
      {
        check: {
          ask: 'A group chat is getting tense over who missed a deadline. Messages are getting shorter and sharper. What is the best move?',
          replies: [
            'Send a longer message explaining everything in detail',
            'Add an emoji to every line to keep it light',
            'Suggest a short call to sort it out, and keep the chat for logistics',
            'Stop replying and hope it fades',
          ],
          right: 2,
          why: 'Strong feeling and a growing conflict are better handled by voice, where tone shows. A long message adds fuel, emoji can read as sarcasm and silence leaves it unresolved.',
        },
      },
      {
        note: {
          prompt: 'Write one sentence of your own that you say or text often and that could land sharper than you intend. Then rewrite it so the tone is clear.',
          example: 'Original: "Fine, whatever works." Rewrite: "That works for me. Thanks for checking."',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Turn a blame into an I-statement',
          kind: 'write',
          prompt: 'A friend keeps canceling plans at the last minute. Write an I-statement of two or three sentences: a feeling, the specific event and a request. No judgments about your friend.',
          starter: 'You are so flaky. You never keep a plan.',
          tests: [
            { name: 'Two or three sentences', sentences: [2, 3] },
            { name: 'Starts from your own feeling (I feel, I felt, I am)', uses: "\\bI (feel|felt|am|was|get|got)\\b", flags: 'i' },
            { name: 'Makes a request (could we, would you, can we, I would like)', uses: "\\b(could we|could you|would you|can we|can you|I would like|I’d like)\\b", flags: 'i' },
            { name: 'No labels or "always/never"', lacks: "\\b(flaky|always|never|selfish|unreliable|rude)\\b", flags: 'i' },
          ],
          hints: [
            'Start with a feeling word: "I feel disappointed when…"',
            'Name the event: "…the plan for Saturday was canceled an hour before." Then ask: "Could you tell me earlier if something comes up?"',
          ],
          solution: 'I feel disappointed when plans are canceled an hour before, like Saturday, because I have turned down other things. Could you tell me earlier if something comes up?',
          review: 'Does the student use a real feeling word, describe a specific event, give a reason and make a small request, with no labels or absolutes?',
          after: 'That is a request your friend can say yes to. A blame would only have started a defense.',
        },
      },
    ],
    recap: [
      'An I-statement gives a feeling, a fact a camera could see, a reason and a small request.',
      '"I feel that you are…" is a judgment in disguise. Use a real feeling word.',
      'Ask what someone meant before you react. A question is cheaper than a fight.',
      'Text loses tone. Read important messages aloud, and move heated threads to a call.',
    ],
    words: [
      { term: 'I-statement', means: 'a sentence that gives your feeling, the event and a request, without blaming' },
      { term: 'clarifying question', means: 'a question that checks what someone meant before you react' },
      { term: 'channel', means: 'the way a message is sent, such as text, email, a call or in person' },
      { term: 'tone', means: 'the attitude a message carries, which in writing is easy to misread' },
    ],
    homework: {
      deed: 'Rewrite three real messages and send one',
      how: '1. Open your sent messages or drafts and find three that could land sharper than you meant, or one you have been putting off. 2. Rewrite each using an I-statement or a specific request, and read each aloud. 3. Send one of them to the real person. 4. Save the before and after versions in a note, with one line on what you changed.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'comm201-8',
    title: 'Hard conversations, rehearsed',
    minutes: 13,
    goals: [
      'Plan a hard conversation in five parts before you start it',
      'Notice flooding and take a break that you promise to end',
      'Rehearse the first sentence aloud until it sounds like you',
    ],
    steps: [
      {
        say: 'In unit one you learned the soft start and the conflict styles. Today you rehearse a whole hard conversation, from the plan to the repair.',
        board: {
          title: 'COMM 201 · Lesson 8: Rehearsal',
          lines: [
            'Plan: purpose, facts, soft start, request',
            'Stay in range: notice flooding, take a real break',
            'Listen to their side before you decide',
            'Rehearse aloud, then end with a next step',
          ],
        },
      },
      { say: 'Most hard conversations fail before they begin. People walk in angry, with no goal. Five minutes of planning changes the outcome.' },
      {
        say: 'Here is the plan on one card. Decide what you want, collect the facts, write your soft start, make one request and prepare for their side.',
        board: {
          title: 'The five-part plan',
          lines: [
            '1. Purpose: what do I want to happen?',
            '2. Facts: what did I see, with dates and details?',
            '3. Soft start: calm, specific, no blame',
            '4. Request: one small, clear action',
            '5. Their side: what might they say?',
          ],
        },
      },
      { say: 'Be honest about your purpose. If the real aim is to win or to punish, it will go badly. A good aim fixes the problem and keeps the relationship.' },
      {
        check: {
          ask: 'Which is the best purpose for a talk with a roommate who leaves loud music on past midnight?',
          replies: [
            'Show them how inconsiderate they are',
            'Agree on quiet hours that work for both of us',
            'Get an apology and win the argument',
            'Make them feel guilty enough to stop',
          ],
          right: 1,
          why: 'It aims at a shared solution and leaves room for the relationship. The others aim to blame, win or shame, which tends to produce defense, not change.',
        },
      },
      { say: 'Now your body. In a heated talk your heart rate climbs. John Gottman calls it flooding: past about 100 beats a minute, thinking narrows.' },
      {
        say: 'Signs of flooding: a pounding heart, tight chest, hot face, going blank or wanting to shout. When you notice them, stop. You will not think well.',
        board: {
          title: 'Flooding and the break',
          lines: [
            'Signs: pounding heart, hot face, tight chest, blanking',
            'Say it: "I am too worked up. I need a break."',
            'Name a time: "Can we pick this up at 7:30?"',
            'Take at least 20 minutes, and do something calming',
            'Return when you said you would',
          ],
        },
      },
      { say: 'During the break, do something calming and unrelated: walk, stretch, breathe slowly. Do not spend it rehearsing your best arguments.' },
      { say: 'The break only works if it ends. If you say "I need a break" and never come back, it is avoidance. Naming a time makes it a pause and not an exit.' },
      {
        solve: {
          title: 'Set the break',
          prompt: 'It is 6:50 PM. A talk has flooded you both. You take the minimum 20-minute break, and then another 10 minutes to be sure. What clock time do you tell them you will return? Give it as hours and minutes, like 7:30.',
          answer: '7:20',
          accept: ['7:20 PM', '7:20pm', '720'],
          hints: [
            'Add the two parts of the break first: 20 + 10 minutes.',
            '6:50 PM plus 30 minutes is 7:20 PM.',
          ],
          solution: '20 + 10 = 30 minutes. 6:50 PM + 30 minutes = 7:20 PM. You say, "Can we pick this up at 7:20?"',
          after: 'Saying a clock time is what makes the break trustworthy.',
        },
      },
      {
        say: 'Back in the talk, hear their side before you decide anything. Use your unit-one skills, and look for what you can agree on.',
        board: {
          title: 'Their side',
          lines: [
            'Paraphrase what they said',
            'Reflect the feeling you hear',
            'Say what you agree with, even a small piece',
            'Then say your part, one request at a time',
          ],
        },
      },
      { say: 'Honest agreement lowers the temperature fast. "You are right that I did not tell you earlier" costs you nothing true.' },
      {
        lab: {
          title: 'Say the opening aloud',
          at: 1,
          intro: 'Come to the lectern. Say your opening sentence out loud, not in your head. It will sound different when it is in the air.',
          steps: [
            {
              do: 'Say your first draft aloud',
              see: 'You say: "We need to talk about the dishes, because you never do them." The word "never" jumps out. It sounds like a charge, not an invitation.',
            },
            {
              do: 'Spot the problem',
              ask: 'What makes that first sentence likely to start a fight?',
              replies: [
                '"Never" is an absolute that the other person can easily disprove',
                'It mentions the dishes',
                'It is too short',
              ],
              right: 0,
              why: 'Absolutes like "never" and "always" invite an argument about the exceptions. A specific, recent example is harder to dispute.',
            },
            {
              do: 'Say the soft start',
              see: 'You say: "I feel stressed when the sink is full at night. Could we plan who does the dishes on which days?" It is calmer, specific and ends with an invitation.',
            },
            {
              do: 'Say it twice more',
              see: 'The third time it sounds like you, not like a script. Your voice is steady, and the pause before the question feels natural. That is the one you take into the room.',
            },
          ],
          record: 'In your own words: what changed in the sentence when you said it aloud?',
          after: 'Rehearsed sentences hold up when you are nervous. The first line is the one that sets the tone.',
        },
      },
      { say: 'Say it back at the end: "So I will do the dishes Monday and Wednesday, and we check in Sunday." A summary catches any mismatch on the spot.' },
      { say: 'End with a next step: who does what, by when, and when you check in. A talk with no next step is a vent, and the problem comes back.' },
      {
        check: {
          ask: 'A talk ends with "Okay, we will both try harder." What is missing?',
          replies: [
            'An apology from the other person',
            'A specific action, who does it and when you will check in',
            'A longer discussion of whose fault it was',
            'A promise that it will never happen again',
          ],
          right: 1,
          why: '"Try harder" cannot be seen or checked. A named action with a date and a check-in turns good feeling into change.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why take a named break when you are flooded, and why rehearse the first sentence aloud?',
          look: ['flood', 'break', 'return', 'time', 'aloud', 'sentence', 'calm'],
          model: 'When I am flooded I cannot listen or think well, so I take a break with a named return time, which keeps it from being avoidance. Saying the first sentence aloud shows me how it sounds and lets me fix it before it matters.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write your opening and next step',
          kind: 'write',
          prompt: 'A coworker, Lee, keeps scheduling meetings over your lunch hour. Write a soft start and a request of three or four sentences, ending with an invitation to agree on a next step. No blame words.',
          starter: 'Lee, you never respect my time and you always book over my lunch.',
          tests: [
            { name: 'Three or four sentences', sentences: [3, 4] },
            { name: 'Names a specific event (a day, a meeting, lunch)', uses: "\\b(Monday|Tuesday|Wednesday|Thursday|Friday|yesterday|today|this week|meeting|lunch|noon|12|1 PM)\\b", flags: 'i' },
            { name: 'Asks for something or invites agreement (could we, can we, would you)', uses: "\\b(could we|can we|would you|could you|can you|how about|would it work)\\b", flags: 'i' },
            { name: 'No blame words', lacks: "\\b(never|always|respect|selfish|rude|careless)\\b", flags: 'i' },
          ],
          hints: [
            'Open with a specific recent fact: "Three meetings this week landed at noon."',
            'State the impact and the invitation: "I could use a break then. Could we keep noon to one o’clock free?"',
          ],
          solution: 'Three meetings this week landed at noon, and I missed lunch twice. I feel worn out by the afternoon. Could we keep noon to one o’clock free, and do you want to check with me before booking?',
          review: 'Does the student open with a specific fact, say the impact, make a clear request or invitation and avoid blame words and absolutes?',
          after: 'That is a plan you can take into a real room. Say it aloud before you do.',
        },
      },
    ],
    recap: [
      'Plan in five parts: purpose, facts, soft start, one request and their likely side.',
      'Flooding makes you worse at listening. Take a break of at least 20 minutes and name a return time.',
      'Say your first sentence aloud until it sounds like you, and drop "always" and "never".',
      'End with a next step: who does what, by when, and when you will check in.',
    ],
    words: [
      { term: 'flooding', means: 'being so worked up in a conflict that thinking and listening both narrow' },
      { term: 'break', means: 'a pause of at least 20 minutes with a named time to return' },
      { term: 'purpose', means: 'what you want to happen, which should aim at a fix and not a win' },
      { term: 'next step', means: 'a specific action, an owner and a date or check-in at the end of a talk' },
      { term: 'rehearsal', means: 'saying your words aloud beforehand so they hold up under stress' },
    ],
    homework: {
      deed: 'Plan and rehearse one hard conversation on a single card',
      how: '1. Choose a real, low-stakes issue you have been avoiding: a chore, a schedule, a small favor or a misunderstanding with someone you can talk to safely. 2. On one card write the five parts: purpose, facts, soft start, request and their side. 3. Say your first sentence aloud three times, then say it to a friend or record yourself. 4. Keep the card. You do not have to have the talk yet.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'comm201-9',
    title: 'The one-on-one with your manager',
    minutes: 13,
    goals: [
      'Prepare a short agenda for a one-on-one with a manager',
      'Ask for priorities and feedback in words a manager can answer',
      'Send a recap email that records what you agreed',
    ],
    steps: [
      {
        say: 'Welcome to unit three, where these skills go to work. Our case: Maya, a new hire, has a thirty-minute one-on-one with her manager, Dana.',
        board: {
          title: 'COMM 201 · Lesson 9: The one-on-one',
          lines: [
            'Case: Maya and her manager Dana, thirty minutes',
            'Tools: a calendar invite, a shared agenda, an email',
            'Bring wins, blockers, priorities and a feedback ask',
            'Close with a recap email within a day',
          ],
        },
      },
      { say: 'A one-on-one is a regular private meeting between you and your manager. It is where problems get small and surprises get rare.' },
      { say: 'Many new employees treat it as the manager’s meeting and wait to be asked things. The best ones treat it as theirs and arrive with an agenda.' },
      {
        say: 'Maya keeps a shared doc, usually Google Docs or a notes page, and adds items during the week. Here is the agenda she brings.',
        board: {
          title: 'A thirty-minute agenda',
          lines: [
            'Wins: 5 minutes (what went well, with a number)',
            'Blockers: 10 minutes (what is stuck, what I need)',
            'Priorities: 5 minutes (what matters most this week)',
            'Feedback ask: 5 minutes',
            'Open topic: whatever is left',
          ],
        },
      },
      {
        solve: {
          title: 'Count the minutes',
          prompt: 'Maya’s one-on-one is 30 minutes. Her agenda uses 5 for wins, 10 for blockers, 5 for priorities and 5 for a feedback ask. How many minutes are left for an open topic?',
          answer: 5,
          unit: 'minutes',
          hints: [
            'Add the planned parts: 5 + 10 + 5 + 5.',
            'The parts add to 25 minutes. Subtract from 30.',
          ],
          solution: '5 + 10 + 5 + 5 = 25 minutes planned. 30 − 25 = 5 minutes left for an open topic.',
          after: 'A plan with a little slack survives a meeting that runs long.',
        },
      },
      { say: 'Wins need specifics. "Things went well" is nothing. "I closed 14 tickets and the backlog fell from 30 to 18" is something Dana can repeat.' },
      { say: 'Blockers are where honesty pays. A problem you mention on Tuesday costs an hour. The same problem you hide until Friday costs a missed deadline.' },
      {
        check: {
          ask: 'You are stuck waiting on another team’s file. What is the best way to raise it in the one-on-one?',
          replies: [
            'Say nothing and hope the file shows up',
            'Say the file is late and the other team is careless',
            'Say the file is late since Monday, it blocks the report, and ask who can nudge them',
            'Mention it at the very end, if there is time',
          ],
          right: 2,
          why: 'It gives facts, the impact and a clear ask. The others hide the problem, blame a group or bury it where it may never get discussed.',
        },
      },
      { say: 'On priorities, ask what a manager can answer in a line: "If I can only finish two things this week, which two?" beats "What should I focus on?"' },
      {
        lab: {
          title: 'Build the agenda',
          at: 0,
          intro: 'Come to the demonstration table. Five agenda cards are mixed up. Put them in an order Dana would thank you for.',
          steps: [
            {
              do: 'Read the five cards',
              see: 'The cards say: a win, a blocker, a priorities question, a feedback ask and a gripe about the parking lot. The gripe is the only one that is not about the work.',
            },
            {
              do: 'Choose which goes first',
              ask: 'With limited time, which card should lead?',
              replies: [
                'The blocker, since it may need Dana’s help today',
                'The parking lot gripe',
                'The feedback ask',
              ],
              right: 0,
              why: 'A blocker that needs the manager’s help is the most time-sensitive. A win can follow quickly, and the gripe can wait or go in an email.',
            },
            {
              do: 'Sort the rest',
              see: 'You put the blocker first, the priorities question second, the win third and the feedback ask fourth. The parking lot card goes under "later, by email." The agenda fits thirty minutes.',
            },
            {
              do: 'Write the priorities question',
              see: 'You write: "If I can finish only two things this week, which two matter most?" Dana, reading it, can answer before the meeting even starts.',
            },
          ],
          record: 'In your own words: which of these would you most hate to forget to ask?',
          after: 'A good agenda is short, ordered by urgency and written down where both of you can see it.',
        },
      },
      {
        say: 'Now feedback. Ask a question that is easy to answer. "How am I doing?" usually gets "Fine." A narrower question gets real content.',
        board: {
          title: 'Ask for feedback you can use',
          lines: [
            'Weak: "How am I doing?"',
            'Better: "What is one thing I should do more of?"',
            'Better: "What is one thing I should change?"',
            'Better: "What would make my reports easier to use?"',
          ],
        },
      },
      { say: 'When Dana answers, use what you know about receiving: listen, thank her, ask for an example, decide later. Do not defend your work in the room.' },
      {
        say: 'Last piece: the recap email. Within a day, Maya sends two or three lines on what was decided. It catches misunderstandings early.',
        board: {
          title: 'A recap email',
          lines: [
            'Subject: Recap of our one-on-one, Tuesday',
            'Thanks for the time today. To confirm:',
            '1. I will finish the report by Thursday noon.',
            '2. You will ask finance for the missing file.',
            'Let me know if I missed anything.',
          ],
        },
      },
      { say: 'Over weeks the meetings build a record: wins you can point to at review time. Keep a running list in the same shared doc.' },
      { say: 'Two ethics points. Keep what your manager shares about others private, and do not use the meeting to run down a coworker.' },
      {
        check: {
          ask: 'Why does a recap email help even when the meeting went well?',
          replies: [
            'It proves your manager was wrong later',
            'It makes two people’s memories of what was agreed match, in writing',
            'It replaces the need to do the work',
            'It is required by law in the U.S.',
          ],
          right: 1,
          why: 'People remember agreements differently within days. A short written confirmation lets either person correct a mismatch while it is cheap. It is not a legal rule.',
        },
      },
      {
        note: {
          prompt: 'Write the three things you would put on your own one-on-one agenda this week: a win with a number, a blocker, and one priorities question.',
          example: 'Win: finished the survey draft, 40 responses in. Blocker: no access to the shared drive. Question: which two things first?',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write the recap email',
          kind: 'write',
          prompt: 'You and your manager agreed that you will send a draft by Thursday noon and she will get you access to a shared folder. Write the recap email, three to five sentences, with a thank-you and the two agreements.',
          starter: 'Thanks for the meeting.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Thanks the manager', uses: "\\b(thanks|thank you)\\b", flags: 'i' },
            { name: 'Names the deadline (Thursday, noon)', uses: "\\bThursday\\b.*\\bnoon\\b|\\bnoon\\b.*\\bThursday\\b", flags: 'is' },
            { name: 'Names the folder or access', uses: "\\b(folder|access)\\b", flags: 'i' },
            { name: 'Invites a correction (let me know, please correct, if I missed)', uses: "\\b(let me know|correct me|if I missed|if I got|anything I missed)\\b", flags: 'i' },
          ],
          hints: [
            'Begin: "Thanks for meeting today. To confirm what we agreed:"',
            'List the two actions with owners and the Thursday-noon time. End with "Let me know if I missed anything."',
          ],
          solution: 'Thanks for meeting with me today. To confirm what we agreed: I will send you a draft by Thursday at noon. You will get me access to the shared folder. Let me know if I missed anything.',
          review: 'Does the student thank the manager, state each agreement with who does it and when, and invite a correction, in a short plain email?',
          after: 'That email takes a minute to write and can save a week of misunderstanding.',
        },
      },
    ],
    recap: [
      'Treat the one-on-one as yours: bring wins with numbers, blockers, a priorities question and a feedback ask.',
      'Raise a blocker early, with the facts, the impact and what you need.',
      'Ask for feedback with a narrow question, then listen, thank, ask for an example and decide later.',
      'Send a short recap email within a day that records what each person agreed to do.',
    ],
    words: [
      { term: 'one-on-one', means: 'a regular private meeting between an employee and a manager' },
      { term: 'agenda', means: 'a short list of what to cover, in order, written beforehand' },
      { term: 'blocker', means: 'something that stops your work and that you cannot clear alone' },
      { term: 'recap email', means: 'a short message after a meeting that confirms what was agreed' },
    ],
    homework: {
      deed: 'Write an agenda for a real one-on-one and send a recap',
      how: '1. Choose a real recurring conversation: a manager, a teacher, a mentor or a team lead. 2. In a note, write an agenda with a win that has a number, a blocker, one priorities question and one feedback question. 3. Use it in the meeting or send it ahead of time. 4. Within a day, send a three-line recap of what was agreed. Save the agenda and the recap.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'comm201-10',
    title: 'Customers, complaints and calming a talk',
    minutes: 13,
    goals: [
      'Calm an upset customer using listen, acknowledge, act and follow up',
      'Write a reply that does not promise more than you can deliver',
      'Know when to protect private information and when to hand off',
    ],
    steps: [
      {
        say: 'Our case: a customer calls a small online shop. Her order arrived damaged, she is angry and she has been on hold twenty minutes. You pick up.',
        board: {
          title: 'COMM 201 · Lesson 10: Customers and complaints',
          lines: [
            'Case: a damaged order and an angry caller',
            'Tools: a ticket system, a script you make your own',
            'Listen, acknowledge, act, follow up',
            'Know what you cannot promise or share',
          ],
        },
      },
      { say: 'First, remember what the anger is usually about. It is rarely you. It is the broken item, the wait and the feeling that no one is listening.' },
      {
        say: 'Four steps work in most customer service jobs, in a store, on the phone or in chat. They are the listening skills you already have, in a fixed order.',
        board: {
          title: 'Listen, acknowledge, act, follow up',
          lines: [
            'Listen: let them finish, no interrupting',
            'Acknowledge: "I am sorry that arrived broken."',
            'Act: say exactly what you can do and when',
            'Follow up: do it and tell them it is done',
          ],
        },
      },
      { say: 'Let the caller vent for a minute. Interrupting an angry person with policy makes them repeat themselves louder.' },
      { say: 'Acknowledge the experience, not the blame. "I am sorry this arrived damaged" is honest and kind. You do not have to say "we are terrible" to say it.' },
      {
        check: {
          ask: 'A customer says, "This is the third time you have messed up my order." Which is the best acknowledgment?',
          replies: [
            'Calm down, ma’am, it is not that serious.',
            'Our system never makes mistakes, so it must be on your end.',
            'I am sorry. Three problems is frustrating, and I want to fix this order today.',
            'I only handle this department, so I cannot help.',
          ],
          right: 2,
          why: 'It acknowledges the repeated problem and signals action without blaming anyone. The others dismiss, deny or deflect, which usually makes things worse.',
        },
      },
      { say: 'Then act. Say what you will do and when. "I will email a replacement label by 3 PM today" beats "we will look into it."' },
      {
        solve: {
          title: 'Keep the promise',
          prompt: 'Your shop promises a reply within one business day. A ticket is opened Monday at 2 PM. On which day of the week must you reply by 2 PM? Type the day.',
          answer: 'Tuesday',
          accept: ['tuesday', 'Tue'],
          hints: [
            'One business day after Monday is the next working day.',
            'Monday plus one business day is Tuesday.',
          ],
          solution: 'One business day after Monday at 2 PM is Tuesday at 2 PM. Promise only what the process allows, then beat it if you can.',
          after: 'A deadline you can meet beats a generous one you cannot.',
        },
      },
      {
        say: 'Now what not to do. Do not promise what you cannot deliver, and do not hand out private details. Verify who you are talking to first.',
        board: {
          title: 'Standards of the work',
          lines: [
            'Never promise refunds or dates you cannot control',
            'Verify identity before sharing account details',
            'Do not discuss another customer’s information',
            'Be honest about what you do not know',
          ],
        },
      },
      {
        lab: {
          title: 'Calm a practice customer',
          at: 2,
          intro: 'Take the seat across from our practice customer. She is upset about a damaged order. Work through the four steps.',
          steps: [
            {
              do: 'Let her talk',
              see: 'She says: "The box was crushed, the lamp is in pieces, and nobody answered the phone." You wait. After a minute her voice drops.',
            },
            {
              do: 'Choose your acknowledgment',
              ask: 'Which opening line works best?',
              replies: [
                'I am sorry the lamp arrived broken, and that you waited so long.',
                'Our packaging is fine, so it must have been the carrier.',
                'Please do not yell at me.',
              ],
              right: 0,
              why: 'It names both problems she raised and owns the experience. Blaming the carrier or asking her to stop shifts attention away from her problem.',
            },
            {
              do: 'Say what you can do',
              see: 'You say: "I will send a replacement today and email you the tracking number by 4 PM." She says, "Okay. Thank you." The tension is gone.',
            },
            {
              do: 'Write the ticket note',
              see: 'You log: "Damaged lamp, replacement sent, tracking emailed by 4 PM." The next person to open the ticket will know exactly where things stand.',
            },
          ],
          record: 'In your own words: what made the customer’s voice drop in the first minute?',
          after: 'Listening first, then a concrete promise. That order does most of the work.',
        },
      },
      {
        say: 'Most shops give you a script or canned replies. Use them as a start, and change the words so the customer hears a person.',
        board: {
          title: 'Make the script your own',
          lines: [
            'Use the customer’s own words for the problem',
            'Put the apology in the first line, before policy',
            'Replace stock phrases like "per our policy"',
            'Keep the promise and the time exact',
          ],
        },
      },
      { say: 'Your tone does half the work. Speak slower and lower than the caller, and keep your voice level even when hers is not.' },
      { say: 'In chat or email the same steps apply. Write the acknowledgment in the first line, before any policy, and keep the sentences short.' },
      { say: 'End by repeating the plan back: what you will do, by when and how she will hear from you. Then do exactly that.' },
      { say: 'Know your limits. If a caller threatens you or makes you feel unsafe, you may end the call and tell your supervisor.' },
      {
        check: {
          ask: 'A caller wants a full refund that your policy does not allow. What is the best response?',
          replies: [
            'Promise it so they stop complaining, and sort it out later',
            'Explain what policy allows, offer your best option and a supervisor',
            'Hang up on them',
            'Tell them the policy is stupid but you cannot change it',
          ],
          right: 1,
          why: 'It stays honest about limits, offers what you can do and gives a route up. A false promise breaks trust later, and the other two add hostility.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you listen and acknowledge before you offer a solution to an angry customer?',
          look: ['listen', 'acknowledge', 'heard', 'angry', 'solution', 'calm'],
          model: 'An angry person who does not feel heard keeps repeating the complaint, so nothing gets solved. Listening and acknowledging first lets them calm down, and then they can hear the solution.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Reply to a complaint',
          kind: 'write',
          prompt: 'A customer emails: "My jacket arrived with a torn zipper and I need it for a trip on Saturday." You can send a replacement by Thursday. Write a four to six sentence reply: acknowledge, say the action and date, and give a way to reach you.',
          starter: 'Sorry for the trouble. We will look into it.',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Apologizes for the problem', uses: "\\b(sorry|apologize|apologies)\\b", flags: 'i' },
            { name: 'Names what you will do and when (Thursday)', uses: "\\bThursday\\b", flags: 'i' },
            { name: 'Mentions the replacement or the zipper', uses: "\\b(replacement|replace|zipper|jacket)\\b", flags: 'i' },
            { name: 'Gives a way to reply (reply, email, call)', uses: "\\b(reply|email|call|contact|reach)\\b", flags: 'i' },
            { name: 'No empty promises (guarantee, definitely, never happen)', lacks: "\\b(guarantee|definitely|will never happen|100%)\\b", flags: 'i' },
          ],
          hints: [
            'Open with an apology that names the problem: "I am sorry your jacket arrived with a torn zipper."',
            'Then the action and date: "I will send a replacement that ships Thursday." End with how to reach you.',
          ],
          solution: 'I am sorry your jacket arrived with a torn zipper, especially with a trip coming up. I will send a replacement that ships Thursday. I will email you the tracking number as soon as it goes out. If you would like to reach me before then, just reply to this message.',
          review: 'Does the student acknowledge the problem, state a specific action and date that is within their power, avoid over-promising and give a way to reach them?',
          after: 'That reply is honest, specific and kind. A customer who gets one stays a customer.',
        },
      },
    ],
    recap: [
      'Listen first, acknowledge the experience, say what you will do and when, then follow up.',
      'Promise only what you control, and say the day and time you will deliver.',
      'Verify identity before sharing account details, and never share another customer’s information.',
      'If you are threatened or cannot give what is asked, be honest and pass it to a supervisor.',
    ],
    words: [
      { term: 'de-escalate', means: 'lower the heat of a tense talk so it can move toward a solution' },
      { term: 'ticket', means: 'a record in a support system of one customer’s issue and what was done' },
      { term: 'acknowledge', means: 'show that you heard what happened and how it affected the person' },
      { term: 'escalate', means: 'pass a case to a supervisor or another team that can handle it' },
    ],
    homework: {
      deed: 'Write and send one honest reply to a real complaint or request',
      how: '1. Find a real situation: a late order, a billing mistake, a service you want fixed, or a complaint a friend or family member has. 2. Draft a message that acknowledges the problem, says what you want or can do and by when, and gives a way to reach you. 3. Read it aloud, then send it or hand it to the person who needed it. 4. Keep a copy and note how it was answered.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'comm201-11',
    title: 'Interviews and follow-up',
    minutes: 13,
    goals: [
      'Tell a short, true story about your work using four parts',
      'Ask an interviewer questions that show real interest',
      'Send a thank-you message that is specific and brief',
    ],
    steps: [
      {
        say: 'Our case: Jordan has an interview for a part-time library job. An interview is a conversation, and it uses the skills you practice.',
        board: {
          title: 'COMM 201 · Lesson 11: Interviews',
          lines: [
            'Case: Jordan, a library job interview',
            'Behavioral questions: "Tell me about a time…"',
            'STAR: Situation, Task, Action, Result',
            'Questions to ask, then a thank-you note',
          ],
        },
      },
      { say: 'Interviewers cannot watch you work, so they ask about the past. "Tell me about a time you handled a difficult customer" is a behavioral question.' },
      { say: 'The most common mistake is a vague answer. "I am a good communicator" is a claim. A short story is evidence, and it is easier to remember.' },
      {
        say: 'A standard tool is STAR. It keeps a story short, and it puts your own action and the result at the center.',
        board: {
          title: 'The STAR story',
          lines: [
            'Situation: where and when, in a sentence',
            'Task: what you were responsible for',
            'Action: what you did, with "I", step by step',
            'Result: what happened, with a number if you can',
          ],
        },
      },
      {
        say: 'Spend most of the time on Action and Result. Jordan should not take a minute on the setting and ten seconds on what she did.',
        board: {
          title: 'Where a 90-second answer’s time goes',
          lines: [
            'Situation and task: about 15 seconds',
            'Action: about 50 seconds',
            'Result: about 20 seconds',
            'Stop when the result is told',
          ],
        },
      },
      { say: 'Before the day, look up the place: what it does, who it serves, one recent thing. Interest that shows in specifics is believed.' },
      {
        check: {
          ask: 'Which sentence belongs in the Action part of a STAR story?',
          replies: [
            'It was a busy Saturday at my last job.',
            'My job was to cover the front desk alone.',
            'I asked him what was wrong, showed him the sign-up page and helped him finish.',
            'He left happy and thanked me.',
          ],
          right: 2,
          why: 'Action is what you personally did, step by step. The first sets the situation, the second states the task and the last is the result.',
        },
      },
      { say: 'Always be truthful. Do not invent a story or claim a team’s work. Say "we" for what the team did and "I" for what you did.' },
      {
        solve: {
          title: 'Length of an answer',
          prompt: 'Most people speak around 130 words a minute. You want a STAR answer of about 90 seconds. About how many words is that? Give a whole number.',
          answer: 195,
          tolerance: 10,
          unit: 'words',
          hints: [
            '90 seconds is 1.5 minutes.',
            '1.5 × 130 = 195.',
          ],
          solution: '90 seconds = 1.5 minutes. 1.5 × 130 words per minute = 195 words, or about 200. That is roughly a short paragraph.',
          after: 'Under two minutes is a good aim. Long answers lose the interviewer, and short ones lose the evidence.',
        },
      },
      {
        lab: {
          title: 'Tell it aloud',
          at: 1,
          intro: 'Come to the lectern. Tell Jordan’s story out loud in four parts, with Fatima’s speaker’s clock running quietly beside you.',
          steps: [
            {
              do: 'Say the situation and task',
              see: 'You say: "Last spring at the college help desk I was alone when the printer jammed with a long line. My job was to keep people moving." Two sentences, twelve seconds.',
            },
            {
              do: 'Say the action',
              see: 'You say: "I put up a sign saying the printer was down, asked people to email their files to me, and printed them on the second printer in the next room."',
            },
            {
              do: 'Choose the best result line',
              ask: 'Which is the strongest ending?',
              replies: [
                'So that was a pretty good day.',
                'The line cleared in ten minutes, and my supervisor kept my sign.',
                'I guess it worked out okay.',
              ],
              right: 1,
              why: 'It gives a concrete result and a sign it mattered. The others are vague and offer no evidence that anything changed.',
            },
            {
              do: 'Check the clock',
              see: 'The clock shows one minute twenty. Green, with a little room to spare. Told aloud, it sounds like a story and not a list of claims.',
            },
          ],
          record: 'In your own words: which real story would you tell for "a time you solved a problem"?',
          after: 'Have three or four stories ready. One story can answer many different questions.',
        },
      },
      { say: 'Now, questions you ask. At the end, most interviewers say, "Do you have any questions for us?" Asking none suggests you are not curious about the job.' },
      {
        say: 'Good questions are about the work, not about what the job can do for you. Save pay and schedule details until they bring them up or make an offer.',
        board: {
          title: 'Questions worth asking',
          lines: [
            '"What does a good first month look like?"',
            '"What do the people who succeed here do?"',
            '"What is the hardest part of this role?"',
            '"What are the next steps and timeline?"',
          ],
        },
      },
      { say: 'A word on fairness. In the U.S., employers are advised not to ask about age, religion, marital status or pregnancy. You may steer back to the job.' },
      {
        check: {
          ask: 'An interviewer asks, "Are you planning to start a family soon?" What is a calm, professional response?',
          replies: [
            'Answer in detail so they know all about your life',
            'Walk out without saying anything',
            'Say you would like to focus on your qualifications, and ask what the role needs',
            'Lie and say no',
          ],
          right: 2,
          why: 'You can redirect politely without a fight and without sharing what the job does not need. If it persists or feels discriminatory, you can report it afterward.',
        },
      },
      { say: 'Practice aloud. A story that is smooth in your head often trips in your mouth, and the first telling is always the worst one.' },
      { say: 'After the interview, send a thank-you within a day. Keep it to three or four sentences, with one specific thing you discussed.' },
      {
        note: {
          prompt: 'Write the first two lines of a STAR story from your own life, a real moment of solving a problem or helping someone. Situation and task only.',
          example: 'Last fall I was running registration at a club fair alone. My job was to sign up 40 people in an hour.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'A STAR answer',
          kind: 'write',
          prompt: 'Answer this interview question in a short paragraph, 70 to 170 words: "Tell me about a time you helped someone who was frustrated." Use a real or realistic story with a situation, your action and a result.',
          starter: 'I am a good communicator and I help people all the time.',
          tests: [
            { name: 'About 70 to 170 words', words: [70, 170] },
            { name: 'Names a situation (when, where or who)', uses: "\\b(last|when|at my|at the|one day|during|while)\\b", flags: 'i' },
            { name: 'Shows your own action (I asked, I showed, I listened, I helped)', count: "\\bI (asked|showed|listened|helped|offered|explained|wrote|called|stayed|found|suggested|checked|walked|let|put|told|printed|gave|moved)\\b", min: 2, flags: 'i' },
            { name: 'Ends with a result (so, as a result, afterward, then)', uses: "\\b(so|as a result|afterward|afterwards|in the end|by the end|finally|then)\\b", flags: 'i' },
          ],
          hints: [
            'Open with one sentence of situation and task: "Last spring I was working the help desk when..."',
            'Use "I" for the steps you took, then end with what changed: "As a result, the line cleared in ten minutes."',
          ],
          solution: 'Last spring I was working alone at the college help desk when the printer jammed and a long line formed. My job was to keep people moving. I put up a sign saying the printer was down. I asked people to email me their files, and I printed them on the second printer in the next room. I told each person how long the wait would be. As a result the line cleared in about ten minutes, and my supervisor asked me to turn my sign into a standard sheet.',
          review: 'Does the student give a clear situation, describe specific actions they took, and finish with a concrete result, keeping it honest and under about two minutes?',
          after: 'That is a story the interviewer will remember. Say it aloud three times before the day.',
        },
      },
    ],
    recap: [
      'Behavioral questions ask for evidence. Answer with a short STAR story: situation, task, action, result.',
      'Spend most of the time on what you did and what changed, and be honest about "I" and "we".',
      'Ask questions about the work, such as the first month and the hardest part of the role.',
      'Send a brief, specific thank-you within a day, and redirect unfair questions politely.',
    ],
    words: [
      { term: 'behavioral question', means: 'an interview question that asks about a past situation, such as "Tell me about a time…"' },
      { term: 'STAR', means: 'Situation, Task, Action, Result: a way to tell a short story as evidence' },
      { term: 'follow-up', means: 'a message sent after a meeting or interview to thank someone and restate interest' },
      { term: 'redirect', means: 'steer a question back toward the job without arguing' },
    ],
    homework: {
      deed: 'Write and say aloud two STAR stories from your own life',
      how: '1. Pick two real moments: one where you solved a problem and one where you helped someone. 2. For each, write the four parts in a short paragraph of about 100 to 150 words, with a result that has a number if you can. 3. Say each aloud and time it: aim for under two minutes. 4. Ask a friend to play interviewer and listen once. Save the written stories.',
      link: 'https://www.eeoc.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'comm201-12',
    title: 'Conflict, boundaries and saying no at work',
    minutes: 13,
    goals: [
      'Handle a coworker problem in a private conversation first',
      'Say no to extra work by offering a choice of trade-offs',
      'Know when to bring in a manager or HR instead of handling it alone',
    ],
    steps: [
      {
        say: 'Our case: Priya’s teammate presented her analysis without naming her. Then her manager adds a fourth task. Two problems, two skills.',
        board: {
          title: 'COMM 201 · Lesson 12: Conflict and no',
          lines: [
            'Case: credit taken, and a workload too big',
            'Private talk first, with facts and a request',
            'No with a choice: "A by Friday, or B?"',
            'Some things go straight to a manager or HR',
          ],
        },
      },
      { say: 'Start with the credit problem. Her first impulse is to confront the teammate in front of others or to vent in the group chat. Both usually backfire.' },
      {
        say: 'A better path is a private talk, with a soft start. Gather facts, speak to the person first and give them a chance to fix it.',
        board: {
          title: 'The private talk',
          lines: [
            'Pick a private moment, not a public one',
            'Open with the facts: date, meeting, what was said',
            'Say the impact and a clear request',
            'Listen: there may be a reason you do not know',
          ],
        },
      },
      { say: 'Facts matter more at work than at home. Keep a short log: the date, the meeting and what happened. Notes written the same day carry weight later.' },
      {
        check: {
          ask: 'What is the best opening for Priya’s talk with her teammate?',
          replies: [
            'You stole my work and everybody saw it.',
            'On Tuesday my analysis went up without my name. Can we credit each other?',
            'I guess some people need the spotlight.',
            'Never mind, it is fine.',
          ],
          right: 1,
          why: 'It states what happened and makes a clear request without accusing motive. The others accuse, mutter or give up the issue before it is discussed.',
        },
      },
      { say: 'Then listen. Maybe the teammate forgot or was rattled. If a fix is offered in good faith, accept it. If it keeps happening, go on.' },
      {
        say: 'There is a ladder. First, the person. Second, your manager, with your notes. Third, HR or a higher level. Some things skip the ladder entirely.',
        board: {
          title: 'When to go up',
          lines: [
            '1. Talk to the person, privately',
            '2. Tell your manager, with dates and facts',
            '3. HR or a higher manager if it continues',
            'Straight to HR or a manager: harassment, threats',
            'discrimination or anything unsafe',
          ],
        },
      },
      { say: 'In the U.S., retaliation for reporting harassment or discrimination is generally illegal. Check your employer’s handbook and your state’s rules.' },
      {
        check: {
          ask: 'A coworker keeps making remarks about your religion and keeps touching your shoulder after you said stop. What is the best step?',
          replies: [
            'Keep talking privately for months and hope it stops',
            'Write down dates and details, and report it to a manager or HR',
            'Confront the person in front of the team',
            'Quit without telling anyone',
          ],
          right: 1,
          why: 'Harassment skips the ladder. Dated notes and a report to a manager or HR protect you, and a private talk alone has already failed. Public confrontation or silent quitting leaves the problem in place.',
        },
      },
      { say: 'Make log entries plain: "Oct 3, 2 PM standup: Alex presented my slides as his and did not name me." No adjectives, no guesses about motive.' },
      { say: 'If your own manager is part of the problem, you may go to HR or to a higher manager directly. Check your employer’s handbook for who to ask.' },
      { say: 'Now the second problem. A fourth task lands on a full week. Yes to everything leads to late, rushed work. A flat no feels risky.' },
      {
        say: 'A third way works at most jobs: say what you can do, name the trade-off and let the manager choose. You stay helpful and honest about limits.',
        board: {
          title: 'No, with a choice',
          lines: [
            'State your current load: "I have A and B due Friday."',
            'Name the trade-off: "I can add C only if one moves."',
            'Offer a choice: "Which should come first?"',
            'Confirm in writing',
          ],
        },
      },
      {
        solve: {
          title: 'How overloaded?',
          prompt: 'You have 10 hours of work time left this week. Your manager has given you tasks that need 4 hours, 6 hours and 5 hours. How many hours over your time are you?',
          answer: 5,
          unit: 'hours',
          hints: [
            'Add the tasks first: 4 + 6 + 5.',
            'The tasks add to 15 hours. You have 10.',
          ],
          solution: '4 + 6 + 5 = 15 hours of work. You have 10 hours. 15 − 10 = 5 hours over.',
          after: 'Numbers make a conversation about workload factual. "I am 5 hours over" is easier to hear than "I am swamped."',
        },
      },
      {
        lab: {
          title: 'Say the no aloud',
          at: 1,
          intro: 'Come to the lectern. Say your reply to the manager aloud. A good no sounds calm, specific and helpful.',
          steps: [
            {
              do: 'Try a flat no',
              see: 'You say: "I cannot take that on." The silence afterward is awkward. Your manager looks irritated, and there is nothing to decide.',
            },
            {
              do: 'Try the no with a choice',
              ask: 'Which reply gives your manager something to decide?',
              replies: [
                'I am buried, so no.',
                'I can do it, but then the budget report slips to next Tuesday. Which would you prefer?',
                'I will just stay up all night and do all of it.',
              ],
              right: 1,
              why: 'It shows the trade-off and hands the decision to the person who owns the priorities. The others refuse without options or hide the cost until it breaks.',
            },
            {
              do: 'Hear the answer',
              see: 'Your manager says, "Keep the budget report on time and I will give the new task to Sam." The workload problem was a priorities question all along.',
            },
            {
              do: 'Send the confirmation',
              see: 'You write: "Confirming, I will keep the budget report due Friday, and Sam takes the new task." One short line makes sure everyone remembers the same thing.',
            },
          ],
          record: 'In your own words: when did you last say yes when the honest answer was "not without dropping something"?',
          after: 'A no with a choice protects your work and your relationship.',
        },
      },
      { say: 'Do not use these tools for tiny annoyances. Save the formal ladder for problems that matter, and let small things go or settle them with a light word.' },
      {
        explain: {
          ask: 'In your own words: why talk to the person privately before going to a manager, and why is "No, with a choice" better than a flat no?',
          look: ['private', 'chance', 'facts', 'choice', 'trade-off', 'priorit', 'manager'],
          model: 'Talking privately first gives the person a chance to fix it, and avoids public embarrassment. A no with a choice shows the trade-off and lets the manager decide the priority, so I stay helpful and honest about my limits.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'No, with a choice',
          kind: 'write',
          prompt: 'Your manager asks you to add a new report to a week that already holds a client presentation due Thursday. Write a three to five sentence reply that states your load, names the trade-off and offers a choice.',
          starter: 'I am too busy for that.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Names the current commitment (presentation, Thursday)', uses: "\\b(presentation|Thursday)\\b", flags: 'i' },
            { name: 'Names the trade-off (if, then, unless, would slip, would move)', uses: "\\b(if|unless|would slip|would move|would need|instead|then)\\b", flags: 'i' },
            { name: 'Offers a choice or asks which (which, would you prefer, what should)', uses: "\\b(which|would you prefer|what would you like|how would you like|what should)\\b", flags: 'i' },
            { name: 'No flat refusal', lacks: "\\b(I cannot|I can’t|I can't|too busy|no way)\\b", flags: 'i' },
          ],
          hints: [
            'Start with your load: "This week I have the client presentation due Thursday."',
            'Then the trade-off and the question: "I can add the report if the presentation prep moves. Which would you like first?"',
          ],
          solution: 'This week I have the client presentation due Thursday. I am glad to add the report, but then I would need to move the presentation prep or push the report to next Monday. Which would you like me to put first?',
          review: 'Does the student state the current commitment, name the trade-off honestly and hand the choice to the manager, without a flat refusal or complaint?',
          after: 'That reply is helpful and honest at once. Many managers say yes to a no like that.',
        },
      },
    ],
    recap: [
      'Talk to the person privately first, with dates, facts and a clear request.',
      'Keep a short log. If it continues, tell your manager with facts. Harassment or danger goes straight up.',
      'Say no with a choice: your current load, the trade-off and "which should come first?"',
      'Confirm agreements in writing so everyone remembers the same thing.',
    ],
    words: [
      { term: 'boundary', means: 'a limit you state about your time, work or treatment' },
      { term: 'trade-off', means: 'what you give up in order to take on something else' },
      { term: 'escalate', means: 'take a problem to someone with more authority to fix it' },
      { term: 'retaliation', means: 'punishing someone for speaking up or reporting a problem' },
      { term: 'documentation', means: 'dated notes of facts that you can show later' },
    ],
    homework: {
      deed: 'Write a "no with a choice" and a dated log entry',
      how: '1. Think of a real request from a boss, teacher, club or friend that you have said yes to but cannot do well. 2. Write a short reply with your current load, the trade-off and a question about which should come first. Send it or practice it aloud with a friend. 3. Start a small log in a note: date, what happened, what you said. Keep it factual. 4. Keep both.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'comm201-13',
    title: 'Project: plan a conversation that matters',
    minutes: 13,
    goals: [
      'Choose one real, safe conversation to hold as your project',
      'Fill in a one-page plan with purpose, facts, opening and request',
      'Set how you will know the conversation went well',
    ],
    steps: [
      {
        say: 'Welcome to unit four. For four lessons you carry one project from start to finish: a real hard conversation, planned, held, reviewed and kept.',
        board: {
          title: 'COMM 201 · Lesson 13: Plan it',
          lines: [
            'Project: your hard-conversation playbook',
            '13 plan it · 14 hold it · 15 review it · 16 show it',
            'Today: choose the talk and fill in a one-page plan',
            'The deliverable is one page you can reuse',
          ],
        },
      },
      { say: 'Why a project? Skills you only read about fade in a week. A real talk makes them stick, and you end with something you can show.' },
      { say: 'Choose a talk that matters but is not a crisis: feedback from a boss, a schedule change, a chore split, or something hard to tell a friend.' },
      {
        say: 'Here is a quick test for a good project talk. Run your idea through these four questions before you commit.',
        board: {
          title: 'Is it a good project talk?',
          lines: [
            'Real: it is a conversation you actually need to have',
            'Safe: the other person has never frightened you',
            'Small enough: it can be done in one sitting',
            'Yours: you can change your part of it',
          ],
        },
      },
      { say: 'Safety first. If you ever feel unsafe with someone, do not start a hard talk alone. Talk to a trusted adult or counselor. A skill is not worth a risk.' },
      {
        check: {
          ask: 'Which is the best choice for your project conversation?',
          replies: [
            'Confronting someone who has threatened you',
            'Asking your manager how to improve at one part of your work',
            'Telling off a stranger online',
            'A fight your whole family has avoided for ten years',
          ],
          right: 1,
          why: 'It is real, safe, small and yours to change. The others involve danger, a stranger you cannot hear back from or a conflict too big for one first project.',
        },
      },
      { say: 'Now the plan. You already know the five parts from lesson eight. For the project, we write them on one page, and we add three things.' },
      {
        say: 'The extra three: a sentence on what the other person might want, your own trigger and break plan, and a way to tell afterward whether it went well.',
        board: {
          title: 'The one-page plan',
          lines: [
            'Purpose · Facts · Soft start · Request · Their side',
            'Plus: what do they probably want?',
            'Plus: my trigger and my break plan',
            'Plus: how I will know it went well',
          ],
        },
      },
      { say: 'The last one matters most. Without a decided measure, you judge the talk by how you feel in the moment, and that is unreliable.' },
      {
        say: 'Good measures are small and checkable. Not "they agree I was right," but "we picked a next step" or "I kept my voice steady."',
        board: {
          title: 'Success you can check',
          lines: [
            'I said my main point in my own words',
            'I listened and reflected at least once',
            'We agreed on one next step with a date',
            'We both left able to talk again',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best success measure for a hard talk?',
          replies: [
            'The other person admits they were wrong',
            'I get everything I asked for',
            'We agree on one next step, and I kept my voice steady',
            'Nobody feels any discomfort',
          ],
          right: 2,
          why: 'It depends on what you can do and on a visible outcome. You cannot control an admission or other people’s comfort, and "everything" sets you up to feel you failed.',
        },
      },
      { say: 'Pick the setting and time: private, unhurried, not mid-conflict. Not by text for something heavy. In person or a call is best.' },
      { say: 'Write your own trigger on the plan in plain words, such as "being called dramatic". Knowing it ahead is half of handling it.' },
      { say: 'Ask for the talk in a way that lowers dread. "Could we find ten minutes this week to talk about the schedule?" is far gentler than "We need to talk."' },
      {
        solve: {
          title: 'Plan the time',
          prompt: 'You want to hold your talk on Thursday. You plan 10 minutes to talk, 5 minutes of buffer before and 15 minutes after to write your log. How many minutes should you block in total?',
          answer: 30,
          unit: 'minutes',
          hints: [
            'Add the three parts: 5 before, 10 for the talk, 15 after.',
            '5 + 10 + 15 = 30.',
          ],
          solution: '5 + 10 + 15 = 30 minutes. Blocking the whole thirty keeps the talk from being squeezed and gives you time to log it while it is fresh.',
          after: 'Blocking the log time ahead is what makes you actually write it.',
        },
      },
      {
        note: {
          prompt: 'Name the conversation you will hold as your project, who it is with, and the one thing you most want to come out of it.',
          example: 'Talk with my roommate about splitting chores. I want us to agree on a simple weekly schedule.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Draft your opening and request',
          kind: 'write',
          prompt: 'Write the opening of your project talk in three or four sentences: one specific fact, how it affects you, and one clear request. Use a real situation or a realistic one. No labels, "always" or "never".',
          starter: 'We need to talk. You always do this.',
          tests: [
            { name: 'Three or four sentences', sentences: [3, 4] },
            { name: 'Begins from your own side (I, my)', uses: "\\b(I|my|I’d|I’m)\\b", flags: '' },
            { name: 'Makes a clear request (could we, would you, can we)', uses: "\\b(could we|could you|would you|can we|can you|would it work|I would like|I’d like)\\b", flags: 'i' },
            { name: 'No blame words', lacks: "\\b(always|never|lazy|selfish|rude|careless|fault)\\b", flags: 'i' },
          ],
          hints: [
            'Start with one fact: "Last Tuesday and Friday the trash was left over the weekend."',
            'Say how it affects you, then ask: "I felt stressed. Could we agree who takes it out on which days?"',
          ],
          solution: 'Last Tuesday and Friday the trash stayed in the kitchen until Sunday. I felt stressed because the smell was hard to ignore. Could we agree who takes it out on which days?',
          review: 'Does the student open with a specific fact, own the effect with "I", and make a clear, small request without blame words or absolutes?',
          after: 'That opening is the heart of your plan. Say it aloud before the real thing.',
        },
      },
    ],
    recap: [
      'The project is one real, safe conversation, carried through plan, hold, review and show.',
      'A good project talk is real, safe, small enough for one sitting and yours to change.',
      'The one-page plan has purpose, facts, opening, request, their side, your trigger and break plan, and success.',
      'Decide ahead how you will know it went well, with measures you control.',
    ],
    words: [
      { term: 'playbook', means: 'a short page of steps and phrases you reuse for a kind of situation' },
      { term: 'success measure', means: 'a small, checkable sign that the talk went well, set before it starts' },
      { term: 'trigger', means: 'what tends to push you into anger, shutdown or defense in a talk' },
      { term: 'buffer', means: 'spare time before and after a talk so it is not rushed' },
    ],
    homework: {
      deed: 'Choose your conversation and fill in the one-page plan',
      how: '1. Run three candidate talks through the four questions: real, safe, small, yours. Pick one. 2. On one page write: purpose, three dated facts, your opening sentences, one request, what the other person probably wants, your trigger and break plan, the time and place, and three success measures. 3. Say your opening aloud twice. 4. Ask for the talk, if you have not yet, in a message like "Could we find ten minutes this week to talk about X?" Save the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'comm201-14',
    title: 'Project: hold the conversation',
    minutes: 13,
    goals: [
      'Rehearse your opening and your listening before the real talk',
      'Use pauses, reflection and a break while the talk is happening',
      'Log the conversation within an hour while it is fresh',
    ],
    steps: [
      {
        say: 'Today is the doing lesson. You hold the conversation you planned. First we rehearse, then we go through what to do in the room, then the log.',
        board: {
          title: 'COMM 201 · Lesson 14: Hold it',
          lines: [
            'Rehearse: aloud, with a friend or a mirror',
            'In the room: soft start, listen, pause, one request',
            'If it heats up: name it and take a break',
            'Log it within an hour',
          ],
        },
      },
      { say: 'Rehearsal first. Say your opening aloud twice. Then ask a friend to play the other person and push back a little, so you practice the hard part.' },
      {
        lab: {
          title: 'Rehearse with pushback',
          at: 1,
          intro: 'Come to the lectern. You will say your opening, hear a likely reply, and practice answering without getting hot.',
          steps: [
            {
              do: 'Say your opening aloud',
              see: 'You say: "Last Tuesday and Friday the trash stayed until Sunday. I felt stressed. Could we agree who takes it out on which days?" Your voice is steady.',
            },
            {
              do: 'Hear a defensive reply',
              see: 'The practice partner says: "I take it out all the time. You are exaggerating." You feel your face get warm. This is the exact moment the plan is for.',
            },
            {
              do: 'Choose your response',
              ask: 'What is the best next move?',
              replies: [
                'Say "No, you do not," and list every miss',
                'Say "It sounds like you feel I am being unfair. Tell me how it looks to you."',
                'Say nothing and drop it',
              ],
              right: 1,
              why: 'It reflects the feeling, invites their view and keeps you in the talk. Arguing the count escalates, and dropping it leaves the problem untouched.',
            },
            {
              do: 'Return to your request',
              see: 'After they speak you say: "Thanks for telling me. Could we still pick days so neither of us has to guess?" They nod. The request survived the pushback.',
            },
          ],
          record: 'In your own words: what was the first thing in the pushback that made you feel defensive?',
          after: 'You will not use your script word for word, and that is fine. The practice teaches your voice to stay level.',
        },
      },
      {
        say: 'In the real talk, begin with a short, warm line. Then your soft start. Then stop talking and let them respond.',
        board: {
          title: 'The first minute',
          lines: [
            'Warm line: "Thanks for making time."',
            'Soft start: one fact, my feeling, one request',
            'Then stop and let them answer',
          ],
        },
      },
      { say: 'End the talk by thanking them and repeating the agreement. Leave the details alone until you have written your log.' },
      {
        say: 'During the talk, keep to a few moves. They are all from this course, and you can keep them on a card in your pocket.',
        board: {
          title: 'In the room',
          lines: [
            'Soft start: one fact, my feeling, one request',
            'Listen: paraphrase, reflect, ask one open question',
            'Slow down: breathe, pause before you reply',
            'One topic at a time',
            'Break if flooded: name a return time',
          ],
        },
      },
      { say: 'Keep your phone away and out of sight. A buzzing screen tells the other person they are second, and it breaks your own focus.' },
      { say: 'Watch for your own signs of flooding: a hot face, a fast heart, wanting to interrupt. If they show up, say so calmly and name a time to return.' },
      {
        check: {
          ask: 'Partway through, you feel flooded and are about to snap. What is the best move?',
          replies: [
            'Say your sharpest line quickly, before you lose the chance',
            'Say "I need a short break. Can we pick this up at 4:30?" and take it',
            'Leave without a word and ignore their messages',
            'Agree to everything to end it',
          ],
          right: 1,
          why: 'A named break protects the talk and the relationship. A sharp line damages trust, silence turns the break into avoidance, and agreeing to everything gives up your point.',
        },
      },
      {
        check: {
          ask: 'Which opening line starts your real talk best?',
          replies: [
            'We need to talk. You know what this is about.',
            'Thanks for making time. Last week the trash sat until Sunday. Could we plan days?',
            'I am sick of how you act.',
            'Do not get defensive, but you are wrong.',
          ],
          right: 1,
          why: 'It thanks, gives one specific fact and asks for something small. The others are vague threats, a label or a command not to react, which invite the very defense you want to avoid.',
        },
      },
      { say: 'If the talk goes badly, that is information, not failure. You can say, "This is not going well. Can we try again tomorrow?"' },
      { say: 'If they say no to your request, ask what part they could do. A smaller yes often beats a big no. If it feels unsafe, stop and get help.' },
      { say: 'Do not record anyone without their knowledge. In many places that is illegal, and it breaks trust. Use notes written afterward.' },
      {
        solve: {
          title: 'Count your moves',
          prompt: 'In a 12-minute talk you paraphrase 3 times, reflect a feeling 2 times and ask 4 open questions. How many listening moves is that in all?',
          answer: 9,
          hints: [
            'Add the three kinds of listening move together.',
            '3 + 2 + 4 = 9.',
          ],
          solution: '3 paraphrases + 2 reflections + 4 open questions = 9 listening moves in 12 minutes, about one every minute and a quarter.',
          after: 'Counting moves is one way to check you listened. Keep the number for your log.',
        },
      },
      { say: 'After the talk, write the log within an hour. Memory blurs fast, and feelings rewrite events by tomorrow. Facts first, feelings second.' },
      {
        say: 'Keep the log short and plain, with five lines. You will use it in the next lesson to review what worked.',
        board: {
          title: 'The conversation log',
          lines: [
            'Date, who, where, how long',
            'What I said first (the actual words)',
            'What they said back, in their words',
            'What we agreed, and my moves (counts)',
            'How I felt, and one thing to change',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: why rehearse with pushback, and why write the log within an hour?',
          look: ['rehearse', 'pushback', 'defens', 'calm', 'memory', 'fresh', 'log'],
          model: 'Pushback is the hard part, so practicing it teaches me to stay level when it really happens. Writing the log within an hour keeps the facts fresh before memory and feelings change what I recall.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write the log entry',
          kind: 'write',
          prompt: 'Imagine your talk happened. Write a log entry of four or five sentences: when and who, what you said first, what they said, what you agreed and one thing you would change. Use a real or realistic talk.',
          starter: 'It went fine, I guess.',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Names when or who (a day, a time, a name or a role)', uses: "\\b(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|today|yesterday|tonight|evening|morning|roommate|manager|friend|sister|brother|coworker)\\b", flags: 'i' },
            { name: 'Records what you agreed', uses: "\\b(agreed|decided|we will|we’ll|next step|plan)\\b", flags: 'i' },
            { name: 'Names something to change', uses: "\\b(next time|change|improve|try|instead|differently)\\b", flags: 'i' },
          ],
          hints: [
            'Start with the facts: "Thursday evening I talked with my roommate for twelve minutes in the kitchen."',
            'Then what was said and agreed, and end with "Next time I will..."',
          ],
          solution: 'Thursday evening I talked with my roommate for twelve minutes in the kitchen. I opened with the trash staying until Sunday and asked if we could pick days. She said she felt I was exaggerating, and I reflected that and asked how it looked to her. We agreed she takes it out Tuesday and Friday, and we check in Sunday. Next time I will slow down before I answer the first pushback.',
          review: 'Does the student record when and with whom, what was said, what was agreed, and one specific change for next time, in plain facts?',
          after: 'A log like that is what makes the next lesson possible. You can only improve what you wrote down.',
        },
      },
    ],
    recap: [
      'Rehearse aloud with a little pushback, so the hard moment is not the first time you meet it.',
      'In the room: soft start, listen, one topic, breathe and take a named break if you are flooded.',
      'A smaller yes is better than a large no, and a talk that goes badly is information.',
      'Log it within an hour: the words used, what was agreed, your listening moves and one thing to change.',
    ],
    words: [
      { term: 'pushback', means: 'a defensive or opposing reply that you practice answering ahead of time' },
      { term: 'log', means: 'a short dated record of what happened in a conversation' },
      { term: 'listening moves', means: 'paraphrases, reflections and open questions you used in a talk' },
      { term: 'follow-up', means: 'a later check on whether an agreement is being kept' },
    ],
    homework: {
      deed: 'Hold your planned conversation and log it within an hour',
      how: '1. Rehearse your opening aloud twice, ideally with a friend who pushes back a little. 2. Hold your conversation at the time you planned. If the real talk cannot happen yet, hold a smaller version: a friend playing the part, or a different, lower-stakes talk. 3. Take no recording without permission. 4. Within an hour, write the five-line log and count your paraphrases, reflections and open questions. Keep it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'comm201-15',
    title: 'Project: review and improve it',
    minutes: 13,
    goals: [
      'Compare what happened with your plan and your success measures',
      'Ask the other person or a trusted friend for feedback on how you did',
      'Revise your plan with two changes you would make next time',
    ],
    steps: [
      {
        say: 'You have a log. Now you improve. A skill grows when you look at what happened without flinching or self-blame, and then change one thing.',
        board: {
          title: 'COMM 201 · Lesson 15: Review it',
          lines: [
            'Check the log against your success measures',
            'Ask for feedback on your part',
            'Find one thing to keep and two to change',
            'Revise the plan and try again, small',
          ],
        },
      },
      { say: 'Start with your success measures from lesson thirteen. Go down the list and mark each one yes, partly or no. Use the log, not your mood.' },
      {
        say: 'Here is a scorecard. Mark each line and add a note of one fact from the log that supports it. A mark with no fact behind it is just a feeling.',
        board: {
          title: 'The scorecard',
          lines: [
            'Main point said in my own words: yes / partly / no',
            'Reflected or paraphrased at least once',
            'Agreed a next step with a date',
            'Kept my voice steady, or took a break',
            'Both of us able to talk again',
          ],
        },
      },
      {
        solve: {
          title: 'Score the review',
          prompt: 'A scorecard has 5 lines. You marked 3 yes, 1 partly and 1 no. Counting only the yes marks, what percent of the lines did you meet? Round to a whole number.',
          answer: 60,
          tolerance: 1,
          unit: 'percent',
          accept: ['60%', '60 percent'],
          hints: [
            'Only the three yes marks count: 3 out of 5.',
            '3 ÷ 5 = 0.6, or 60 percent.',
          ],
          solution: '3 yes out of 5 lines is 3 ÷ 5 = 0.60, which is 60 percent. A partly is not a miss, and not yet a yes, which is why it is worth a note.',
          after: 'A number is a place to start. What matters is which line you work on next.',
        },
      },
      { say: 'A scorecard keeps you honest in both directions. It stops a bad feeling from erasing what went well, and a good one from hiding what did not.' },
      { say: 'Next, find what worked. People skip this and only list faults. Name one thing you did that you want to repeat, with the specific words or moment.' },
      { say: 'Be fair to yourself. A talk can be a good attempt even if the other person did not change. You control your part, not theirs.' },
      { say: 'Then the gap between plan and reality. Plans rarely survive contact. Find where it broke: a surprise reply, a trigger, a time that ran short.' },
      {
        check: {
          ask: 'Your log says: "She said I was exaggerating, and I snapped back." What is the most useful lesson to draw?',
          replies: [
            'I am bad at hard talks and should not try again',
            'She is unreasonable, so nothing can be done',
            'Pushback is my trigger, so I will rehearse a calm reply and plan a break for it',
            'I should always avoid conflict',
          ],
          right: 2,
          why: 'It turns a miss into a specific plan. The others blame yourself, blame the other person or give up the skill, and none of them changes what you do next time.',
        },
      },
      {
        say: 'Now get an outside view. Ask the other person, or a trusted friend, a narrow question. You have practiced receiving feedback, so use it.',
        board: {
          title: 'Ask for feedback on your part',
          lines: [
            '"What was it like to hear that?"',
            '"What is one thing I did that helped?"',
            '"What is one thing I could say differently?"',
            'Listen, thank them, ask for an example',
          ],
        },
      },
      { say: 'Ask the other person only if the talk ended on decent terms. If it ended badly, ask a friend, and let a few days pass first.' },
      {
        lab: {
          title: 'Review the log',
          at: 0,
          intro: 'Come to the demonstration table. A sample log lies open, and we will read it the way you will read yours: for facts first.',
          steps: [
            {
              do: 'Read the sample log',
              see: 'It says: "Opened with the trash, she said I was exaggerating, I raised my voice, we agreed to try Tuesday and Friday, and we ended tense." Facts and feelings are mixed together.',
            },
            {
              do: 'Find what worked',
              ask: 'Which line is a thing to keep?',
              replies: [
                'Raised my voice',
                'Agreed to try Tuesday and Friday',
                'Ended tense',
              ],
              right: 1,
              why: 'An agreed next step with specifics is the kind of result you wanted. Raising the voice and ending tense are the lines to change.',
            },
            {
              do: 'Find the break point',
              see: 'You circle the moment she said "exaggerating". The voice went up right after. That is the trigger to prepare for, and you write it at the top of the page.',
            },
            {
              do: 'Write one change',
              see: 'You write: "When I hear \'exaggerating\', I will breathe, reflect her feeling and ask for her view before I answer." It is concrete enough to rehearse.',
            },
          ],
          record: 'In your own words: what is the break point in your own log?',
          after: 'One specific change you can rehearse is worth more than a list of vague resolutions.',
        },
      },
      {
        check: {
          ask: 'A friend reviewing your talk says, "You seemed tense at the start." What is the best reply?',
          replies: [
            'Thanks. What showed it, my voice or my posture?',
            'I was not tense at all.',
            'You were not even there, so you cannot know.',
            'Never mind, forget I asked.',
          ],
          right: 0,
          why: 'Thanking and asking for the specific sign turns a comment into something you can work on. Denying, attacking or backing off ends the feedback.',
        },
      },
      { say: 'Rehearse each change once aloud today. A change that has only been thought about usually vanishes under stress.' },
      {
        say: 'Pick two changes, not ten: one about what you say, one about your body or timing. Write each as "If she says X, I will do Y."',
        board: {
          title: 'Two if-then changes',
          lines: [
            'Words: "If she says I am exaggerating, I will reflect first."',
            'Body: "If my face gets warm, I will name a break."',
            'Small, specific, rehearsable',
          ],
        },
      },
      { say: 'Follow up if you agreed to something. A short check-in like "How is the Tuesday-Friday plan working?" shows you meant it.' },
      {
        explain: {
          ask: 'In your own words: why mark your scorecard from the log and not from how you felt, and why choose only two changes?',
          look: ['log', 'fact', 'feeling', 'two', 'rehears', 'specific', 'trigger'],
          model: 'Feelings after a talk are unreliable and can rewrite what happened, so I check the log for facts. Two specific if-then changes are small enough to rehearse, where a long list would not be remembered or practiced.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write two if-then changes',
          kind: 'write',
          prompt: 'Based on a real or realistic talk, write two if-then changes for next time, each a sentence starting with "If". One about what you will say, one about what you will do with your body or timing.',
          starter: 'Next time I will just try harder to be calm.',
          tests: [
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: 'Two "If" plans', count: "\\bIf\\b", min: 2, flags: '' },
            { name: 'Each says what you will do (I will)', count: "\\bI will\\b", min: 2, flags: 'i' },
            { name: 'No vague promises (try harder, be better)', lacks: "\\b(try harder|be better|do better|be more calm|just be)\\b", flags: 'i' },
          ],
          hints: [
            'Say what you will do with your voice or words: "If she says I am exaggerating, I will reflect her feeling before I reply."',
            'Add a body or timing plan: "If my face gets warm, I will ask for a break and name a time."',
          ],
          solution: 'If she says I am exaggerating, I will reflect her feeling and ask how it looks to her before I answer. If my face gets warm, I will say I need a short break and name a time to return.',
          review: 'Does the student give two concrete if-then plans, one about words and one about body or timing, avoiding vague promises like "try harder"?',
          after: 'Those are changes you can rehearse. A vague promise cannot be practiced.',
        },
      },
    ],
    recap: [
      'Review from your log, not from your mood. Mark each success measure with a fact behind it.',
      'Name what worked first, then the break point where the plan and reality parted.',
      'Ask the other person, if it ended well, or a trusted friend, a narrow question about your part.',
      'Choose two specific if-then changes and rehearse them, then follow up on any agreement.',
    ],
    words: [
      { term: 'scorecard', means: 'a short list of success measures marked from the facts in your log' },
      { term: 'break point', means: 'the moment in a talk where your plan and the real conversation parted' },
      { term: 'if-then plan', means: 'a rule for next time written as "If X happens, I will do Y"' },
      { term: 'debrief', means: 'a calm look back at what happened and what to change' },
    ],
    homework: {
      deed: 'Review your log, get feedback and write two if-then changes',
      how: '1. Mark your scorecard from your log: yes, partly or no for each success measure, with one fact each. 2. Circle the break point in the log. 3. Ask one person, the other party if it ended on decent terms or a trusted friend, "What is one thing I did that helped, and one thing I could say differently?" Listen, thank them and ask for an example. 4. Write two if-then changes and say each aloud. If you agreed on a next step, check in on it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'comm201-16',
    title: 'Project: finish it and show it',
    minutes: 13,
    goals: [
      'Turn your project into a one-page playbook you can reuse',
      'Describe the project honestly on a résumé and in an interview',
      'Choose what to learn next in communication',
    ],
    steps: [
      {
        say: 'This is the last lesson. You planned, held and reviewed a real conversation. Now you finish the project and learn to show it truthfully.',
        board: {
          title: 'COMM 201 · Lesson 16: Show it',
          lines: [
            'Finish: a one-page playbook you will really use',
            'Show: a résumé line, a STAR story, a portfolio note',
            'Keep other people’s privacy',
            'Next: what to learn after this class',
          ],
        },
      },
      { say: 'A playbook is a short page of steps and phrases for one kind of situation. Pilots, nurses and sports teams use them. Yours is for hard talks.' },
      {
        say: 'Fill it from your own project, not from the textbook. Use the phrases that worked for you and the break point you found. One page, no more.',
        board: {
          title: 'Your one-page playbook',
          lines: [
            'Before: purpose, three facts, my opening, my request',
            'During: my listening moves, my break phrase',
            'My trigger and my if-then plans',
            'After: log in an hour, check in on the agreement',
            'My three best phrases',
          ],
        },
      },
      { say: 'The best playbook is written in your voice. "I need a short break. Can we pick this up at 4:30?" works because you would really say it.' },
      {
        check: {
          ask: 'Which item belongs on your one-page playbook?',
          replies: [
            'A transcript of the whole conversation with the other person',
            'The phrases and if-then plans that worked for you, and your break point',
            'A list of the other person’s faults',
            'A rule that you will never argue again',
          ],
          right: 1,
          why: 'A playbook records what you will do and say, so you can reuse it. Transcripts expose another person, fault lists invite blame and "never" is a promise no one keeps.',
        },
      },
      { say: 'Now showing it. Privacy first: do not name the other person, quote them or share details that could identify them.' },
      { say: 'Keep it about you: your plan, your skills, your changes. "I practiced with a roommate" is fine. Their words and business are theirs.' },
      {
        say: 'On a résumé, be exact and modest. Name the skill and the work you actually did. Never claim a result you did not get, or a job title you do not hold.',
        board: {
          title: 'On a résumé, honestly',
          lines: [
            'Weak: "Excellent communication skills"',
            'Better: "Completed a self-directed interpersonal-communication',
            '   project: planned, held and reviewed a hard conversation',
            '   using SBI feedback, active listening and written logs."',
          ],
        },
      },
      { say: 'Do not inflate. If the talk only half worked, say what you tried and learned. Employers trust honest and specific over polished and vague.' },
      { say: 'The résumé line only opens the door. In an interview, the STAR story is where it comes alive. Your project is an excellent source of one.' },
      {
        lab: {
          title: 'Tell the project story',
          at: 1,
          intro: 'Come to the lectern. You will tell the story of your project in about ninety seconds, in four parts, with the speaker’s clock beside you.',
          steps: [
            {
              do: 'Say the situation and task',
              see: 'You say: "As part of a communication class I needed to handle a real disagreement with a roommate about chores. My task was to plan and hold the talk well." Two sentences.',
            },
            {
              do: 'Say the action',
              see: 'You say: "I wrote a one-page plan, rehearsed my opening aloud, used a soft start, reflected her feelings, took a short break when I got heated and logged it afterward."',
            },
            {
              do: 'Choose the best result line',
              ask: 'Which is the best ending?',
              replies: [
                'It went great and I am an expert now.',
                'We agreed on a Tuesday and Friday schedule, and it has held for three weeks.',
                'It was kind of okay.',
              ],
              right: 1,
              why: 'It states a concrete outcome you can verify and does not oversell. The others claim too much or say nothing a listener can check.',
            },
            {
              do: 'Add what you learned',
              see: 'You finish: "What I learned is that my trigger is being called dramatic, and I now plan a break for that moment." The clock shows one minute fifteen. Green.',
            },
          ],
          record: 'In your own words: what is the one sentence about your project that you are proudest of?',
          after: 'A true story with a real result and one lesson beats ten claims about being a good communicator.',
        },
      },
      { say: 'Whatever you keep, date it. A dated page shows growth later, and it is the easiest thing to look back on before an interview.' },
      { say: 'A portfolio can hold this too: your playbook, a before-and-after of your opening sentence and a paragraph on what you learned.' },
      {
        say: 'Where next? Practice on small things every week, and read more. Three well-known books are listed here. Check your library.',
        board: {
          title: 'What to learn next',
          lines: [
            'COMM 202 (teams), COMM 203 (persuasion)',
            'Books: "Difficult Conversations" (Stone, Patton, Heen)',
            '"Crucial Conversations" (Patterson et al.)',
            '"Nonviolent Communication" (Rosenberg)',
            'Practice: one small hard talk a month',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks about your communication skills. What is the best answer?',
          replies: [
            'Say you are the best communicator you know',
            'Tell the short STAR story of your project, with the real result and what you learned',
            'Read your résumé line aloud',
            'Say communication is not that hard',
          ],
          right: 1,
          why: 'A true story gives evidence and shows reflection. Claiming to be the best, reading the page aloud or brushing it off gives the interviewer nothing to remember.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a true, specific story better than "I communicate well," and what do you leave out when you show your project?',
          look: ['story', 'evidence', 'specific', 'true', 'private', 'other person', 'name'],
          model: 'A true, specific story is evidence an interviewer can picture and check, where a claim is just words. I leave out the other person’s name, their words and private details, and keep it about my own plan and changes.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write your résumé line and story opener',
          kind: 'write',
          prompt: 'Write two or three sentences for your project: a résumé-style line that names the skills and what you did, and one sentence that opens your STAR story. Be honest and keep other people out of it.',
          starter: 'I have excellent communication skills.',
          tests: [
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: 'Says what you did (planned, held, reviewed, practiced, wrote, rehearsed)', uses: "\\b(planned|held|reviewed|practiced|practiced|wrote|rehearsed|logged|completed|led)\\b", flags: 'i' },
            { name: 'Names a skill (listening, feedback, conflict, conversation)', uses: "\\b(listening|feedback|conflict|conversation|SBI|soft start)\\b", flags: 'i' },
            { name: 'No empty claims', lacks: "\\b(excellent|expert|best|perfect|great communicator)\\b", flags: 'i' },
          ],
          hints: [
            'Start with what you did: "Planned, held and reviewed a hard conversation using active listening and a written log."',
            'Then open the story: "In my communication class I needed to handle a real disagreement."',
          ],
          solution: 'Planned, held and reviewed a hard conversation, using active listening, SBI feedback and a written log. In my communication class I needed to handle a real disagreement about chores, and my task was to plan the talk and hold it calmly.',
          review: 'Does the student state what they actually did and which skills they used, open a story with a situation and task, and avoid inflated claims or naming other people?',
          after: 'Plain and true is what an employer trusts. Put it in your notes and use it.',
        },
      },
    ],
    recap: [
      'Finish with a one-page playbook in your own words: your phrases, your trigger, your if-then plans.',
      'When you show the project, protect the other person: no names, quotes or private details.',
      'On a résumé say exactly what you did and which skills you used. In an interview tell it as a STAR story.',
      'Keep practicing with one small hard talk a month, and read on, or take COMM 202 and 203.',
    ],
    words: [
      { term: 'portfolio', means: 'a small collection of work you can show to others' },
      { term: 'résumé line', means: 'a short, truthful bullet that says what you did and what skill it used' },
      { term: 'privacy', means: 'keeping other people’s names and personal details out of what you share' },
      { term: 'reflection', means: 'looking back at what you did to learn what to repeat and change' },
    ],
    homework: {
      deed: 'Finish your one-page playbook, résumé line and STAR story',
      how: '1. Write your one-page playbook: before, during, trigger and if-then plans, after, and your three best phrases. 2. Write one honest résumé bullet and a 90-second STAR story about the project, with no names or private details. 3. Say the story aloud once and time it. 4. Save all three in a folder called "Communication project" so you can find them in a job search.',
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
  {
    ask: 'Your friend says, "I stayed up all night on my paper and my professor wrote only \'needs work.\'" Which reply reflects the feeling as a guess and invites more?',
    replies: [
      'It sounds like you put in a lot and feel let down. Am I close?',
      'At least you finished it.',
      'You should email the professor for details.',
      'Professors are always vague.',
    ],
    right: 0,
    why: 'It names the effort and the feeling as a guess and leaves room for correction. The others minimize, jump to fixing or wave the feeling away.',
  },
  {
    ask: 'In a practice talk you spoke for 2 minutes and your partner spoke for 8 minutes. What percent of the talking time was yours?',
    replies: ['10 percent', '20 percent', '25 percent', '80 percent'],
    right: 1,
    why: 'The total is 10 minutes. Your 2 minutes is 2 ÷ 10, or 20 percent, which is a healthy share when your job is to listen.',
  },
  {
    ask: 'A coworker has missed three handoff meetings. Which feedback follows SBI and ends with a request?',
    replies: [
      'You are always late and it is ruining the team.',
      'I think you do not care about the handoffs.',
      'Please be more professional about meetings.',
      'At Monday’s 9 AM handoff you came at 9:20, so I started without your notes. Could you arrive by 9 or text me?',
    ],
    right: 3,
    why: 'It names the situation, a behavior a camera could record, the impact and a clear request. The others are labels, guesses about motive or abstract hopes.',
  },
  {
    ask: 'A manager gives you feedback that surprises you and you disagree. What is the best first move?',
    replies: [
      'Explain why they are wrong, right away',
      'Thank them, ask for an example and decide later what to do',
      'Say "fine" and stop listening',
      'Tell your coworkers how unfair it was',
    ],
    right: 1,
    why: 'Thanking and asking for an example keeps you curious and gives you something to judge when the sting has passed. Defending, shutting down and venting all close the door.',
  },
  {
    ask: 'Which is a true I-statement?',
    replies: [
      'I feel that you are being selfish.',
      'I feel you should know better.',
      'I feel worried when the rent is late because fees add up. Could we set a reminder?',
      'I feel like you never listen.',
    ],
    right: 2,
    why: 'It uses a real feeling word, a fact, a reason and a request. The others put "I feel" in front of a judgment about the other person.',
  },
  {
    ask: 'It is 5:40 PM and a talk has left you both flooded. You agree to a 30-minute break. What do you say?',
    replies: [
      'I need a break. I will let you know.',
      'Forget it, we are done talking.',
      'Let us pick this up at 6:10.',
      'I will come find you later tonight.',
    ],
    right: 2,
    why: 'Naming a clock time makes the break a pause and not an exit. 5:40 plus 30 minutes is 6:10. A vague "later" is how a break turns into avoidance.',
  },
  {
    ask: 'A customer says, "This is the second time my order is wrong." What is the best acknowledgment?',
    replies: [
      'That is not possible, our system is accurate.',
      'Calm down and I will check.',
      'I am sorry. Twice is frustrating, and I want to get this right today.',
      'You will have to talk to another department.',
    ],
    right: 2,
    why: 'It owns the repeated problem and signals action without blaming anyone. The others deny, dismiss or deflect, which usually raises the temperature.',
  },
  {
    ask: 'In a behavioral interview you tell a STAR story. Which part should get the most time?',
    replies: [
      'The situation, in great detail',
      'The action you took and the result',
      'A list of your strengths',
      'The history of the company',
    ],
    right: 1,
    why: 'The action is evidence of what you do, and the result shows that it mattered. The setting should be a sentence or two.',
  },
  {
    ask: 'Your manager adds a task to a full week. What is the best reply?',
    replies: [
      'I cannot do that.',
      'Sure, I will do it all.',
      'I have A and B due Friday. I can add this if one of them moves. Which should come first?',
      'I will just do the new one and let the others slide.',
    ],
    right: 2,
    why: 'It states your load, names the trade-off and hands the priority choice to the manager. A flat no gives nothing to decide, and yes to everything leads to late work.',
  },
  {
    ask: 'For your project you finished a hard conversation. What goes into a résumé or portfolio about it?',
    replies: [
      'The other person’s name and what they said',
      'What you planned and did, the skills you used and what you learned, without private details of others',
      'A claim that you are an excellent communicator',
      'A promise that you will never have conflict again',
    ],
    right: 1,
    why: 'It is specific, honest and protects the other person’s privacy. Names and quotes are theirs to share, and big claims or promises give an employer nothing to check.',
  },
];
