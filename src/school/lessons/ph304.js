// PH 304 — Health Promotion & Behavior Change. Professor Ingrid Halvorsrud, the
// Outbreak Room (the Commonweal Hall, Heartsease). Why people act as they do
// (the Health Belief Model, stages of change, the social ecological model),
// planning a program with a logic model, writing messages at a plain reading
// level, and measuring whether a program worked. Its stations: 0 the
// demonstration table (the logic model laid out in pieces), 1 the outbreak map
// (Lupe: where the safe-sleep program would go), 2 the survey desk (Amir: the
// interview, the leaflet, the before-and-after survey). The shape of a lesson is
// in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'ph304-1',
    title: 'Why people act: health behavior models',
    minutes: 13,
    goals: [
      'Use the Health Belief Model to explain why someone skips a health step',
      'Place a person on the stages of change and pick a fitting next step',
      'Say why a habit is shaped by more than one person’s choices',
    ],
    steps: [
      {
        say: "Welcome back to the Outbreak Room. I'm Professor Halvorsrud. Knowing what is healthy is not the same as doing it. Today: why people act.",
        board: {
          title: 'PH 304 · Lesson 1: Why people act',
          lines: [
            'Knowing is not doing',
            'The Health Belief Model',
            'Stages of change',
            'The social ecological model',
          ],
        },
      },
      { say: 'Ask any smoker whether smoking is harmful. Nearly all will say yes. If knowledge were enough, public health would be easy.' },
      { say: 'So health educators use models: simple pictures of what moves a person. A model is not the truth. It is a list of questions worth asking.' },
      {
        say: 'The oldest is the Health Belief Model. It was built in the 1950s to understand why people skipped a free screening. It has six parts.',
        board: {
          title: 'The Health Belief Model',
          lines: [
            'Susceptibility: "Could this happen to me?"',
            'Severity: "Would it be serious?"',
            'Benefits: "Will the action help?"',
            'Barriers: "What does it cost me: money, time, fear?"',
            'Cue to action: a reminder. Self-efficacy: "I can do it."',
          ],
        },
      },
      { say: 'A person acts when the threat feels real and serious, the action looks worth it, the barriers feel small and they believe they can manage it.' },
      {
        check: {
          ask: 'A man says, "Flu shots work, and flu is dangerous. But the clinic closes before I get off work." Which part of the model is that?',
          replies: ['A barrier', 'Low perceived severity', 'A cue to action', 'Low susceptibility'],
          right: 0,
          why: 'He believes the shot helps and flu is serious, so benefit and severity are high. The closed clinic is a barrier. Fix the barrier and he will probably go.',
        },
      },
      { say: 'The model tells you which question to ask. Do not lecture about severity when the real problem is the clinic hours.' },
      {
        say: 'Second idea: people are not simply yes or no. They sit at stages. The Transtheoretical Model describes five stages of change.',
        board: {
          title: 'Stages of change',
          lines: [
            'Precontemplation: not thinking about changing',
            'Contemplation: thinking about it, not yet ready',
            'Preparation: getting ready, planning to start soon',
            'Action: has changed, for less than about six months',
            'Maintenance: has kept it up for six months or more',
          ],
        },
      },
      { say: 'Match the help to the stage. A quit-smoking kit for someone in precontemplation is like handing out umbrellas to someone sure it will never rain.' },
      {
        check: {
          ask: 'A woman says, "I know I should walk more, and I might start after the holidays, I am just not sure yet." Her stage, and the best next step?',
          replies: [
            'Action: give her a medal',
            'Precontemplation: argue the risks harder',
            'Contemplation: help her weigh pros and cons and set a small first step',
            'Maintenance: remind her to keep going',
          ],
          right: 2,
          why: 'She is thinking about it but not committed: contemplation. Help her see her own reasons and pick one small first step, such as a ten-minute walk after lunch.',
        },
      },
      { say: 'One more model, and it is the one that stops us from blaming individuals. People live inside layers.' },
      {
        say: 'The social ecological model puts a person at the center and draws rings around them. A habit is held in place by every ring.',
        board: {
          title: 'The social ecological model',
          lines: [
            'Individual: knowledge, beliefs, skills',
            'Interpersonal: family, friends, coworkers',
            'Organizational: school, workplace, clinic',
            'Community: neighborhood, culture, stores, parks',
            'Policy: laws and rules, such as taxes and zoning',
          ],
        },
      },
      { say: 'A teen vapes. It is his choice. It is also his friends, a shop that sells to minors, the ads, the laws. Change one ring and the habit can move.' },
      {
        lab: {
          title: 'The interview: reading a barrier',
          at: 2,
          intro: 'Come over to the survey desk. Amir will play a patient, and you listen for which part of the model he is talking about.',
          steps: [
            {
              do: 'Ask: "Have you had your flu shot?"',
              see: 'Amir, as a patient: "No. Last time my arm swelled up for two days. I missed work. I would rather risk the flu."',
            },
            {
              do: 'Name what you heard',
              ask: 'Which belief is keeping him from the shot?',
              replies: ['Barriers: the arm and the missed work', 'Low severity of flu', 'He has no cue to action'],
              right: 0,
              why: 'He is weighing the cost: a sore arm and a lost shift. That is a barrier. It was also a past experience, which matters, because it is a real memory and worth respecting.',
            },
            {
              do: 'Ask: "How serious do you think flu is?"',
              see: 'Amir: "Oh, it can put you in the hospital. My uncle was in for a week." He believes flu is serious, so severity is not the problem.',
            },
            {
              do: 'Choose your next step',
              ask: 'What would help most?',
              replies: [
                'Explain that flu is serious, again',
                'Talk through the arm: it is common, mild and passes; offer a Saturday clinic',
                'Tell him he is wrong to worry',
              ],
              right: 1,
              why: 'The barrier is the problem, so work on it. Explain that a sore arm is common and short, and remove the lost-shift problem with a weekend slot. You respect the experience instead of correcting it.',
            },
          ],
          record: 'In your own words: how does listening for the model change what you say?',
          after: 'The best educators ask first and talk second. That one habit improves almost every program.',
        },
      },
      {
        solve: {
          title: 'Name the part of the model',
          prompt: 'A young mother says, "My baby could get sick, the shots are safe, and the clinic is next door. But I have never stuck with anything. I do not think I can do it." Which Health Belief Model part is weak? Name it in one or two words.',
          answer: 'self-efficacy',
          accept: ['self efficacy', 'selfefficacy', 'efficacy'],
          hints: [
            'She believes the threat is real, the shots safe and the clinic close. The missing piece is in her.',
            'Is it about cost and time, or about believing she can do it?',
          ],
          solution: 'Her doubt is whether she can follow through. That is self-efficacy, confidence in one’s ability to take the action. A fitting step: small goals she can meet, a reminder text and a nurse she can call.',
        },
      },
      {
        explain: {
          ask: 'Tell me in your own words what a health behavior model is for, and name one you learned today.',
          look: ['barrier', 'stage', 'question', 'Health Belief Model', 'stages of change'],
          model: 'A model is a set of questions that helps you see what is holding a habit in place. The Health Belief Model asks about risk, benefits, barriers and confidence; stages of change shows how ready someone is, so you match the help.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: you know what moves people. How do you turn that into a program? It starts with a plan on one page.' },
    ],
    recap: [
      'Knowing is not doing. A model is a list of questions about what holds a habit in place.',
      'The Health Belief Model: susceptibility, severity, benefits, barriers, cues to action and self-efficacy.',
      'Stages of change run from precontemplation through contemplation, preparation and action to maintenance; match help to the stage.',
      'The social ecological model shows habits held in place by every ring: person, family, organization, community and policy.',
    ],
    words: [
      { term: 'Health Belief Model', means: 'a model that explains health action by risk, severity, benefits, barriers, cues and confidence' },
      { term: 'barrier', means: 'anything that makes a healthy action costly or hard: money, time, fear, distance' },
      { term: 'self-efficacy', means: 'a person’s belief that they can carry out an action' },
      { term: 'stages of change', means: 'the five stages from not thinking about change to keeping it up' },
      { term: 'social ecological model', means: 'a model of a person inside rings of family, organizations, community and policy' },
    ],
    homework: {
      deed: 'Pick a habit of yours and name what keeps it in place',
      how: 'Choose a habit you want to change, such as sleep, water or exercise. On paper, write one line for each Health Belief Model part. Mark your stage of change. Then name one thing in each ring (family, school or work, neighborhood, policy) that helps or hinders.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'ph304-2',
    title: 'Planning a program with a logic model',
    minutes: 13,
    goals: [
      'Lay out a program as a logic model, from inputs to impact',
      'Tell an output from an outcome',
      'Write a measurable objective with a number and a date',
    ],
    steps: [
      {
        say: 'Lupe and I are planning a safe-sleep program for new parents. We will do it the way professionals do: on one page, before spending a dollar.',
        board: {
          title: 'PH 304 · Lesson 2: Planning a program',
          lines: [
            'Start with the need',
            'The logic model, one page',
            'Outputs vs. outcomes',
            'Objectives you can measure',
          ],
        },
      },
      { say: 'The first step is not a poster. It is a needs assessment: who has the problem, how big, and what do they say would help?' },
      { say: 'For safe sleep, the problem is that some babies die suddenly and unexpectedly in sleep. The safest setup is simple and well known.' },
      {
        say: 'The American Academy of Pediatrics advice is short. Learn it, because we will build the program on it.',
        board: {
          title: 'Safe sleep for babies',
          lines: [
            'Back: always place a baby on the back to sleep',
            'Alone: in the baby’s own sleep space, not in an adult bed',
            'Firm, flat surface with a fitted sheet',
            'Nothing else in the crib: no pillows, bumpers, loose blankets',
          ],
        },
      },
      { say: 'Even with clear advice, the habit does not always follow. People are tired, grandmothers differ, cribs cost money. That is why we plan.' },
      {
        say: 'A logic model is a map of cause and effect. It reads left to right: what you put in, what you do, what you produce and what changes.',
        board: {
          title: 'The logic model',
          lines: [
            'INPUTS: staff, money, partners, space',
            'ACTIVITIES: what we do (classes, home visits, cribs)',
            'OUTPUTS: what we produce, counted (classes held, cribs given)',
            'OUTCOMES: changes in people (first knowledge, then behavior)',
            'IMPACT: the long-term change (fewer infant deaths)',
          ],
        },
      },
      { say: 'If we do these activities, we expect these outputs, which should lead to these outcomes. Each arrow is a guess you can test.' },
      { say: 'Outputs are things you can count. Outcomes are changes in people, first in knowledge, then in behavior. They are harder to see. Keep them apart.' },
      {
        check: {
          ask: 'Which of these is an outcome, not an output?',
          replies: [
            'We held 12 classes for new parents',
            'We handed out 200 portable cribs',
            'The share of babies put to sleep on their backs went from 60% to 80%',
            'Our nurses made 150 home visits',
          ],
          right: 2,
          why: 'Classes held, cribs handed out and visits made are outputs: things the program did and can count. A change in what babies and families actually do is an outcome.',
        },
      },
      { say: 'Funders ask how it went. "We held 12 classes" says you were busy. "Back sleeping rose 20 points" says it worked.' },
      {
        lab: {
          title: 'Building the logic model',
          at: 0,
          intro: 'Come to the demonstration table. Lupe has laid out cards, and you will put them in their places on a blank logic model.',
          steps: [
            {
              do: 'Place the inputs',
              see: 'You set down: two public health nurses, a $60,000 grant, a partnership with the children’s hospital and a room at the community center. These are what the program has to work with.',
            },
            {
              do: 'Place the activities',
              see: 'You add: a one-hour safe-sleep class, a home visit within two weeks of birth and a portable crib for any family that needs one.',
            },
            {
              do: 'Sort the cards: output or outcome?',
              ask: 'The card reads "Parents who correctly name the safest sleep position after class." Where does it go?',
              replies: ['Outputs', 'Short-term outcomes', 'Impact'],
              right: 1,
              why: 'It is a change in what parents know after the class, a short-term outcome. Outputs count what the program did. Impact is the final goal, fewer infant deaths.',
            },
            {
              do: 'Place the medium-term outcome',
              ask: 'Which card belongs next, after parents know and have a crib?',
              replies: ['More babies actually sleep on their backs, alone, in a crib', 'More posters on hospital walls', 'More nurses hired'],
              right: 0,
              why: 'Medium-term outcomes are changes in behavior. Knowing leads to doing only when the barriers are gone, and the crib is there to remove one.',
            },
            {
              do: 'Trace the arrows left to right',
              see: 'You read it back: nurses and money, so classes, visits and cribs, so parents trained and cribs delivered, so they know and are able, so babies sleep safely, so fewer die. Each arrow is a bet.',
            },
          ],
          record: 'In your own words: which arrow in your logic model are you least sure of, and how would you find out?',
          after: 'A good logic model shows where the plan could be wrong. That is its job.',
        },
      },
      { say: 'Next, you need a target. A vague goal such as "improve safe sleep" cannot be checked. A good objective has a number, a group and a date.' },
      {
        say: 'Many people use SMART: specific, measurable, achievable, relevant, time-bound. What matters most is the number and the date.',
        board: {
          title: 'A measurable objective',
          lines: [
            'Weak: "Improve safe sleep among new parents."',
            'Strong: "By next June, raise back-sleeping among enrolled',
            'families from 60% to 80%."',
            'It names who, what, how much, by when.',
          ],
        },
      },
      {
        check: {
          ask: 'Which objective is best?',
          replies: [
            'Teach parents about sleep',
            'Be the best safe-sleep program in the state',
            'By next June, 90% of enrolled families will have a crib and put babies on their backs',
            'Increase awareness of infant sleep as much as possible',
          ],
          right: 2,
          why: 'It names the group, the measure, the amount and the date. The others cannot be checked: you could never say whether you met them.',
        },
      },
      {
        solve: {
          title: 'How big is the change?',
          prompt: 'Enrolled families who put babies on their backs: 60% at the start. The objective is 80% by the end of the year. How many percentage points must it rise?',
          answer: 20,
          unit: 'percentage points',
          hints: [
            'Subtract the starting percent from the goal.',
            '80 − 60 = ?',
          ],
          solution: 'The change is 80% − 60% = 20 percentage points. As a relative change it is 20 ÷ 60, about 33% more. Say which one you mean; "percent" alone is confusing.',
          after: 'Percentage points are the difference in two percentages. Relative change is that difference divided by the start.',
        },
      },
      {
        note: {
          prompt: 'Think of a habit you would like to change in your school or your family. Write one measurable objective for it, with a number, a group and a date.',
          example: 'By the end of May, 8 of my 10 housemates will be doing a 10-minute stretch break during study sessions at least 3 days a week.',
        },
      },
      { pause: PAUSE },
      { say: 'Next: you have a plan. How do you word the message, so that real people hear it and can act on it?' },
    ],
    recap: [
      'Start with a needs assessment, then draw a logic model: inputs, activities, outputs, outcomes, impact.',
      'Outputs count what the program did; outcomes are changes in people. Funders and communities care most about outcomes.',
      'Each arrow in a logic model is an assumption you can test.',
      'A good objective names who, what, how much and by when.',
    ],
    words: [
      { term: 'needs assessment', means: 'finding out who has a problem, how big it is, and what people say would help' },
      { term: 'logic model', means: 'a one-page map from inputs and activities to outputs, outcomes and impact' },
      { term: 'output', means: 'something a program does or produces that can be counted, such as classes held' },
      { term: 'outcome', means: 'a change in people’s knowledge, behavior or health that the program aims for' },
      { term: 'impact', means: 'the long-term change a program is working toward, such as fewer deaths' },
      { term: 'SMART objective', means: 'a goal that is specific, measurable, achievable, relevant and time-bound' },
    ],
    homework: {
      deed: 'Draw a one-page logic model for a small program of your own',
      how: 'Pick a small program you could run, such as a walking group, a sleep challenge or a handwashing poster. On one page draw five columns: inputs, activities, outputs, outcomes, impact. Fill in at least two items in each, and write one measurable objective at the bottom.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'ph304-3',
    title: 'Messages, communication and health literacy',
    minutes: 13,
    goals: [
      'Define health literacy and say who it affects',
      'Rewrite a message at a plain reading level',
      'Compute a reading grade level and use teach-back',
    ],
    steps: [
      {
        say: 'Amir has a stack of leaflets on the survey desk. Some of them, I am sorry to say, are almost unreadable. Today: how to say it so it lands.',
        board: {
          title: 'PH 304 · Lesson 3: Messages',
          lines: [
            'Health literacy',
            'Plain language',
            'Measuring reading level',
            'Teach-back: did it land?',
          ],
        },
      },
      { say: 'Health literacy is how well a person can find, understand and use health information to make decisions. It is not about intelligence.' },
      { say: 'Every one of us has low health literacy in a crisis: frightened, in pain, on a new medicine, in a hospital gown. Design for that person.' },
      {
        say: 'Estimates put the average U.S. adult near an eighth-grade reading level, yet health materials often run far above it. We can close that gap.',
        board: {
          title: 'Plain language, the rules',
          lines: [
            'Short sentences, short words',
            'The action first, the reason second',
            'Use "you"; speak to one person',
            'Say what to do, not only what to avoid',
            'Use a picture or a number only if it helps',
          ],
        },
      },
      { say: 'Aim for about a sixth- to eighth-grade level. That is not talking down. Good doctors say "high blood pressure" when it counts.' },
      {
        check: {
          ask: 'Which sentence is best for a leaflet?',
          replies: [
            'Individuals experiencing hypertension should utilize prescribed medication',
            'Take your blood pressure pill every day, even if you feel fine',
            'Medication adherence is essential to long-term cardiovascular outcomes',
            'Do not skip your pills',
          ],
          right: 1,
          why: 'It uses short common words, says exactly what to do and gives the one detail people get wrong, taking it even when they feel fine. The last one only says what not to do.',
        },
      },
      { say: 'You can measure reading level. One common formula is the Flesch-Kincaid grade level. It looks at sentence length and word length.' },
      {
        say: 'The longer your sentences and the longer your words, the higher the grade. Most word processors will calculate it for you.',
        board: {
          title: 'Flesch-Kincaid grade level',
          lines: [
            'Grade = 0.39 × (words ÷ sentences)',
            '      + 11.8 × (syllables ÷ words) − 15.59',
            'Example: 100 words, 5 sentences, 150 syllables',
            '0.39 × 20 + 11.8 × 1.5 − 15.59 = 7.8 + 17.7 − 15.59 = 9.91',
          ],
        },
      },
      { say: 'To lower the grade, split long sentences and swap long words for short ones. Do not delete the facts that matter.' },
      {
        check: {
          ask: 'A paragraph scores grade 12. You split its long sentences in half and keep every word the same. What happens to the grade?',
          replies: ['It drops, because words per sentence fell', 'It rises, because there are more sentences', 'It stays exactly the same', 'It drops only if you remove facts'],
          right: 0,
          why: 'The first term of the formula uses words per sentence. Shorter sentences lower it, and the facts stay. Shorter words would lower the other term too.',
        },
      },
      {
        solve: {
          title: 'A leaflet’s grade level',
          prompt: 'A leaflet paragraph has 100 words, 10 sentences and 130 syllables. Use Grade = 0.39 × (words ÷ sentences) + 11.8 × (syllables ÷ words) − 15.59. What is the grade level, to the nearest tenth?',
          answer: 3.7,
          tolerance: 0.1,
          unit: 'grade',
          hints: [
            'Words per sentence = 100 ÷ 10 = 10. Syllables per word = 130 ÷ 100 = 1.3.',
            '0.39 × 10 = 3.9, and 11.8 × 1.3 = 15.34, so 3.9 + 15.34 − 15.59 = ?',
          ],
          solution: '0.39 × 10 = 3.9. 11.8 × 1.3 = 15.34. 3.9 + 15.34 = 19.24. 19.24 − 15.59 = 3.65, about grade 3.7. Short sentences and short words keep the grade low.',
          after: 'A 3.7 would be too low for some topics. The goal is clear, not childish.',
        },
      },
      {
        say: 'A message is more than words. Think about who says it, where, and in what language. A trusted neighbor can reach a person a poster never will.',
        board: {
          title: 'A message that works',
          lines: [
            'Right messenger: someone the audience trusts',
            'Right words: plain, in the language they use at home',
            'Right place: where they already are',
            'A clear next step: one thing, easy to do',
          ],
        },
      },
      { say: 'Here is a trap. Scare tactics often backfire. If you frighten people and give no way to act, they tune out. Pair every risk with an action.' },
      {
        lab: {
          title: 'The teach-back at the survey desk',
          at: 2,
          intro: 'Come over to the survey desk. Amir will play a new parent. Your job is to explain one safe-sleep rule, then check that it landed.',
          steps: [
            {
              do: 'Give the rule in one plain sentence',
              see: 'You say: "Put your baby to sleep on their back, in their own crib, with nothing else in it." Amir nods politely, which tells you very little.',
            },
            {
              do: 'Ask him to say it back',
              see: 'You say: "Just so I explained it clearly, how will you set up the crib tonight?" Amir: "On her back, in the crib. And, uh, I will put in some soft bumpers so she does not bump her head."',
            },
            {
              do: 'Spot the gap',
              ask: 'What did the teach-back reveal?',
              replies: [
                'He understood everything',
                'He missed that nothing else in the crib includes bumpers',
                'He is not interested in the topic',
              ],
              right: 1,
              why: 'He heard "on her back" and "in the crib" but not "nothing else", and bumpers are a common mistake. Without asking him to say it back, you would never have known.',
            },
            {
              do: 'Re-explain, without blame',
              ask: 'Which re-explanation is best?',
              replies: [
                'I told you already. Bumpers are not allowed',
                'My fault, I was not clear. The safest crib is bare: a firm mattress and a fitted sheet',
                'You should have been listening',
              ],
              right: 1,
              why: 'Teach-back puts the burden of clarity on you, not on the parent. Taking that responsibility keeps people willing to tell you what they actually understood.',
            },
          ],
          record: 'In your own words: what did you learn about asking "do you understand?" versus teach-back?',
          after: '"Do you understand?" almost always gets a yes. Teach-back shows you what the person really took away.',
        },
      },
      {
        code: {
          title: 'Rewrite a leaflet line',
          kind: 'write',
          prompt: 'Rewrite this for new parents in plain language, in 2 to 4 short sentences, with the action first: "Caregivers are advised to utilize a supine sleeping position and to eliminate extraneous soft bedding from the infant sleep environment."',
          starter: 'Caregivers are advised to utilize a supine sleeping position and to eliminate extraneous soft bedding from the infant sleep environment.',
          tests: [
            { name: 'Uses 18 to 45 words', words: [18, 45] },
            { name: 'Uses 2 to 4 sentences', sentences: [2, 4] },
            { name: 'Names the back position', uses: '\\bback\\b' },
            { name: 'Says what to leave out of the crib', uses: '\\b(blankets?|pillows?|bumpers?|toys?)\\b' },
            { name: 'Avoids the jargon', lacks: 'caregivers?|utilize|supine|infant|environment|eliminate|extraneous' },
            { name: 'Speaks to the reader with "you" or "your"', uses: '\\byour?\\b' },
          ],
          hints: [
            'Start with what to do: put your baby to sleep on the back. Then a second sentence about what stays out of the crib.',
            'Swap "supine" for "on the back", "infant" for "baby", and "soft bedding" for blankets, pillows and bumpers.',
          ],
          solution: 'Always put your baby to sleep on the back. Keep the crib bare, with just a firm mattress and a fitted sheet. Leave out pillows, blankets and bumpers, even if they look cozy.',
          review: 'Look for plain words, the action first, "you" language and the specific items to leave out. A good answer keeps every fact and drops the jargon.',
          after: 'Every fact survived, and a tired parent at 3 a.m. can read it. That is the job.',
        },
      },
      {
        explain: {
          ask: 'Explain why "Do you understand?" is a weak question and what to ask instead.',
          look: ['yes', 'teach-back', 'say it back', 'own words', 'clear'],
          model: 'Almost everyone answers "yes" to "Do you understand?", even when confused. Teach-back asks the person to explain in their own words, so you see what landed and fix what did not, and the burden of clarity stays on you.',
        },
      },
      { pause: PAUSE },
      { say: 'The program ran and the message went out. Did anything change? That is the hardest question, and the most honest one.' },
      { say: 'We will take it next time, in the last lesson of the class.' },
    ],
    recap: [
      'Health literacy is the ability to find, understand and use health information. Everyone has less of it under stress.',
      'Plain language: short sentences and words, the action first, "you", and a clear next step. Aim for about grade 6 to 8.',
      'The Flesch-Kincaid formula estimates reading grade from sentence length and word length.',
      'Teach-back asks the person to say it back, so you learn what they really understood.',
    ],
    words: [
      { term: 'health literacy', means: 'how well a person can find, understand and use health information to make decisions' },
      { term: 'plain language', means: 'writing with short sentences and common words so readers can act on it' },
      { term: 'reading grade level', means: 'an estimate of the school grade needed to read a text, such as by Flesch-Kincaid' },
      { term: 'teach-back', means: 'asking a person to explain in their own words what you told them, to check that it was clear' },
      { term: 'jargon', means: 'specialist words that outsiders do not know' },
    ],
    homework: {
      deed: 'Rewrite a real health leaflet in plain language',
      how: 'Find a real health handout: from a pharmacy, a clinic or the CDC. Pick one paragraph. Count its words and sentences, and rewrite it with short sentences and common words. Read the new version aloud to a friend and ask them to say back the main action. Note what they missed.',
      link: 'https://www.cdc.gov/health-literacy/php/develop-materials/plain-language.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'ph304-4',
    title: 'Measuring whether a program worked',
    minutes: 13,
    goals: [
      'Tell a process measure from an outcome measure',
      'Explain why a before-and-after number alone can mislead',
      'Compute a change beyond a comparison group',
    ],
    steps: [
      {
        say: 'Here is the question that separates good programs from busy ones: how do you know it worked? Today we measure.',
        board: {
          title: 'PH 304 · Lesson 4: Did it work?',
          lines: [
            'Process: did we do what we planned?',
            'Outcome: did anything change?',
            'Before and after',
            'A comparison group',
          ],
        },
      },
      { say: 'Evaluation is not a final exam you take at the end. It begins on day one, with the same objective you wrote in the plan.' },
      {
        say: 'There are two basic questions. Did we do the work, and did the work do any good? They need different measures.',
        board: {
          title: 'Process vs. outcome evaluation',
          lines: [
            'PROCESS: Did we do it? How many came? Was it done well?',
            'e.g. 12 classes, 180 families, 90% got a crib',
            'OUTCOME: Did people change?',
            'e.g. back-sleeping rose from 60% to 80%',
          ],
        },
      },
      { say: 'Process evaluation helps you improve as you go. If only five families came, you do not need an outcome study. You need to find out why.' },
      {
        check: {
          ask: 'A smoking program reports: "250 people attended and 95% finished all six sessions." What kind of evidence is that?',
          replies: [
            'Outcome evidence that quitting went up',
            'Process evidence about participation',
            'Evidence of impact on lung cancer',
            'It is not evidence of anything',
          ],
          right: 1,
          why: 'It counts attendance and completion: process. It does not say anyone quit. A well-attended program could still fail to change the behavior.',
        },
      },
      { say: 'For outcomes, you need a baseline: a measurement before the program. Then you measure again after, using the very same questions.' },
      {
        say: 'Before and after is the simplest design. It is better than nothing, but it has a trap: other things change over time too.',
        board: {
          title: 'The trap of before and after',
          lines: [
            'Smoking in a town fell from 30% to 24% after our program',
            'But smoking was falling everywhere that year',
            'A new tax, a new law, a bad winter, people just aging',
            'We cannot tell how much was our program',
          ],
        },
      },
      { say: 'The fix is a comparison group: similar people who did not get the program. If they changed too, that part is not our credit.' },
      { say: 'The gold standard is a randomized trial: chance decides who gets the program. If that is not possible, a matched comparison group is next best.' },
      {
        say: 'The calculation is simple. Take the change in the program group, subtract the change in the comparison group. What is left is the extra.',
        board: {
          title: 'Change beyond the comparison group',
          lines: [
            'Program group: 30% → 24%, a change of −6 points',
            'Comparison group: 30% → 28%, a change of −2 points',
            'Extra change: −6 − (−2) = −4 points',
            '4 percentage points fewer smokers than expected',
          ],
        },
      },
      {
        lab: {
          title: 'Reading the before-and-after survey',
          at: 2,
          intro: 'Come to the survey desk. Amir has two clipboards, one for families in our safe-sleep program and one for a similar neighborhood without it.',
          steps: [
            {
              do: 'Read the program families’ results',
              see: 'Amir: "Before the program, 60 of 100 families put babies on their backs. A year later, 80 of 100 did." That is a 20-point rise.',
            },
            {
              do: 'Read the comparison families’ results',
              see: 'Amir: "In the nearby neighborhood, no program. 58 of 100 at the start, 68 of 100 a year later." The comparison group rose 10 points, with no help from us.',
            },
            {
              do: 'Work out what the program added',
              ask: 'How many percentage points did our program add beyond the comparison?',
              replies: ['20', '10', '30'],
              right: 1,
              why: 'The program group rose 20 points and the comparison group rose 10 anyway, perhaps from a public campaign. Our extra effect is 20 − 10 = 10 points, not the full 20.',
            },
            {
              do: 'Ask what might still be wrong',
              ask: 'Which caution is fair?',
              replies: [
                'The families who joined may have been more motivated to begin with',
                'There is no reason to doubt the result',
                'A comparison group makes the result certain',
              ],
              right: 0,
              why: 'Families who sign up may differ from those who do not, so even a comparison group is not perfect. Honest evaluators report the number and the limits.',
            },
          ],
          record: 'In your own words: why would it have been misleading to report only the 20-point rise?',
          after: 'Half of the rise would have happened anyway. Reporting the true half is what earns trust.',
        },
      },
      {
        solve: {
          title: 'Extra change beyond the comparison',
          prompt: 'A walking program: 40% of participants were active at baseline, 55% a year later. In a comparison group: 40% at baseline, 46% a year later. How many percentage points did the program add beyond the comparison?',
          answer: 9,
          unit: 'percentage points',
          hints: [
            'Program change: 55 − 40. Comparison change: 46 − 40.',
            '15 − 6 = ?',
          ],
          solution: 'The program group rose 55 − 40 = 15 points. The comparison group rose 46 − 40 = 6 points. The extra change is 15 − 6 = 9 percentage points.',
          after: 'Six of those fifteen points would have happened anyway.',
        },
      },
      { say: 'Numbers are not the whole story. Ask participants too. A short interview can tell you why the numbers moved, or did not.' },
      { say: 'And be honest. If a program did not work, say so. A finding that something failed is worth as much as a success. It saves the next team years.' },
      {
        check: {
          ask: 'A town runs a program, and teens’ vaping falls 10 points. A neighboring town with no program also falls 10 points. What is the best conclusion?',
          replies: [
            'The program worked, since vaping fell',
            'The program added nothing beyond what happened anyway',
            'The comparison town must have copied the program',
            'The program made things worse',
          ],
          right: 1,
          why: 'Both fell by the same amount, so the extra change is zero. Something else, such as a state law or a trend, probably explains the drop in both.',
        },
      },
      {
        note: {
          prompt: 'Think of a program you know. Write one process measure and one outcome measure you would ask for, and what a fair comparison group would be.',
          example: 'School breakfast program. Process: how many students ate each day. Outcome: attendance and morning headaches. Comparison: a similar school without the program.',
        },
      },
      { pause: PAUSE },
      { say: 'That is Health Promotion. Understand the person, plan on one page, speak plainly, and measure honestly. Go and try one on a small scale.' },
    ],
    recap: [
      'Process evaluation asks whether you did what you planned; outcome evaluation asks whether people changed.',
      'Measure a baseline first, and use the same questions afterward.',
      'A before-and-after number can mislead because other things change over time; a comparison group shows how much would have happened anyway.',
      'Extra change = change in the program group minus change in the comparison group. Report limits honestly.',
    ],
    words: [
      { term: 'process evaluation', means: 'checking whether a program was carried out as planned and who it reached' },
      { term: 'outcome evaluation', means: 'checking whether the people a program served changed' },
      { term: 'baseline', means: 'the measurement taken before a program starts' },
      { term: 'comparison group', means: 'a similar group that does not get the program, used to show what would have happened anyway' },
      { term: 'randomized trial', means: 'a study in which chance decides who gets the program' },
      { term: 'percentage points', means: 'the plain difference between two percentages, such as 60% to 80% = 20 points' },
    ],
    homework: {
      deed: 'Design a before-and-after survey for a tiny program',
      how: 'Choose a small change you could encourage among friends or family, such as drinking water or a walk after dinner. Write three short survey questions. Ask them now (baseline) and write down when you will ask again. Name one comparison group and one reason the results might mislead.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'ph304-5',
    title: 'Practice: diagnosing a habit with the models',
    minutes: 13,
    goals: [
      'Sort what a person says into the parts of the Health Belief Model',
      'Combine the model, the stage and the rings into one diagnosis',
      'Pick the single target most likely to move the habit',
    ],
    steps: [
      {
        say: 'Unit one taught you the models. Unit two is practice. Today you use all three at once, on real-sounding people, until it feels natural.',
        board: {
          title: 'PH 304 · Lesson 5: Diagnosing a habit',
          lines: [
            'One worked example together',
            'One you do with help',
            'One you do on your own',
            'The mistakes people really make',
          ],
        },
      },
      { say: 'Professionals follow a routine so they do not jump to a fix. Listen first, sort what you hear, then choose one target.' },
      {
        say: 'Here is the routine. Five short moves. You will use it for the rest of this class, and in your project.',
        board: {
          title: 'A diagnosis in five moves',
          lines: [
            '1. Listen: what does the person say, in their words?',
            '2. Sort: which model part does each reason fit?',
            '3. Stage: how ready is the person right now?',
            '4. Rings: what outside the person holds it in place?',
            '5. Target: the one thing that would move it most',
          ],
        },
      },
      { say: 'Worked example. Dana is 52 and has never been screened for colon cancer. In the U.S., screening is advised for most adults from 45 to 75.' },
      { say: 'Dana says: "Nobody in my family had it. The prep sounds awful. I keep meaning to call, and I never do. My clinic has never mentioned it."' },
      {
        say: 'Now sort each sentence. Notice that every reason lands in a different place, and only one of them is about the risk itself.',
        board: {
          title: 'Dana, sorted',
          lines: [
            '"Nobody in my family had it" → low susceptibility',
            '"The prep sounds awful" → a barrier',
            '"I keep meaning to call" → contemplation; needs a cue',
            '"My clinic never mentioned it" → organizational ring',
          ],
        },
      },
      { say: 'The target: the prep. A home stool test, called a FIT, needs no prep at all. Mail one, with a reminder text, and two problems shrink at once.' },
      { say: 'Notice what we did not do. We did not lecture Dana about how deadly cancer is. Her problem was never severity.' },
      {
        check: {
          ask: 'Marcus, 30: "I want to quit vaping. I tried twice and caved both times. Everyone at work vapes on breaks." What would you target?',
          replies: [
            'His confidence after two tries, and the coworkers on breaks',
            'How serious lung disease is',
            'Whether he knows vaping is risky',
            'Nothing, since he is not ready',
          ],
          right: 0,
          why: 'He wants to quit, so he is ready. Two failures have hurt his self-efficacy, and the break crowd is the interpersonal ring. Small wins and a new break routine fit.',
        },
      },
      {
        say: 'Now the mistakes. These are the ones I see in real programs, run by kind, well-trained people, again and again.',
        board: {
          title: 'Mistakes people really make',
          lines: [
            'Guessing the barrier instead of asking',
            'Lecturing on risk when the problem is a barrier',
            'Treating "not ready yet" as "never"',
            'Blaming the person and ignoring the rings',
            'Trying to fix five things at once',
          ],
        },
      },
      { say: 'The first one is the worst. We assume people do not know. Usually they know very well. Ask an open question, such as "What gets in the way?"' },
      {
        lab: {
          title: 'The interview: a vaccine he keeps putting off',
          at: 2,
          intro: 'Come to the survey desk. Amir will play Mr. Okafor, 67, who has not had the shingles vaccine. You do the five moves on your own.',
          steps: [
            {
              do: 'Ask: "What gets in the way of the shot?"',
              see: 'Amir, as Mr. Okafor: "My neighbor said it knocked him flat for a day. And I heard it costs a fortune. I would get it if it were not so much."',
            },
            {
              do: 'Sort what you heard',
              ask: 'Which parts of the model is he talking about?',
              replies: ['Barriers: side effects and cost', 'Low severity of shingles', 'Low susceptibility'],
              right: 0,
              why: 'Both reasons are costs he expects to pay: a bad day and a big bill. He never says shingles is mild or unlikely.',
            },
            {
              do: 'Place him on the stages',
              ask: '"I would get it if it were not so much." Which stage fits best?',
              replies: ['Precontemplation', 'Contemplation, close to preparation', 'Maintenance'],
              right: 1,
              why: 'He is open to it and names the one condition. Remove that barrier and he may act soon.',
            },
            {
              do: 'Check the facts on cost',
              see: 'You look it up. Since 2023, Medicare drug plans in the U.S. must cover vaccines that CDC advisers recommend, such as this one, with no copay.',
            },
            {
              do: 'Choose your one target',
              ask: 'What do you say next?',
              replies: [
                'Shingles can be very painful, you know',
                'Share the no-copay fact, say a sore arm or a tired day is common, and suggest his pharmacy',
                'Tell him his neighbor exaggerated',
              ],
              right: 1,
              why: 'The cost was a misperception, so a plain fact removes it. Being honest about a day of side effects keeps his trust, and his pharmacist can answer the rest.',
            },
          ],
          record: 'In your own words: how did sorting his reasons change what you said?',
          after: 'Good. One of his barriers was not even real. A myth can be a barrier too, and a calm fact with a source can clear it.',
        },
      },
      { say: 'Notice where you stopped. You gave a fact and pointed him to his pharmacist. Questions about his own health belong to his clinician.' },
      {
        solve: {
          title: 'How common is the barrier?',
          prompt: 'A health department surveys 240 adults over 50 who have not had the shingles vaccine. 84 of them name cost as the main reason. What percent is that?',
          answer: 35,
          unit: '%',
          hints: [
            'Percent = part ÷ whole × 100.',
            '84 ÷ 240 = 0.35. Multiply by 100.',
          ],
          solution: '84 ÷ 240 = 0.35, and 0.35 × 100 = 35%. More than a third name cost, so a program that spreads the no-copay fact could reach many people at once.',
          after: 'Counting barriers across many people tells you where one message can do the most.',
        },
      },
      {
        check: {
          ask: 'A 17-year-old says: "Sunscreen is a hassle, and skin cancer is something old people get." Which belief is weakest for him?',
          replies: ['Severity', 'Self-efficacy', 'Perceived susceptibility', 'Cue to action'],
          right: 2,
          why: '"Something old people get" means he does not think it could happen to him. Sunburns in youth raise later skin cancer risk. The hassle is a barrier too, so a spray he keeps in his bag helps.',
        },
      },
      {
        note: {
          prompt: 'Write the five moves of a diagnosis in your own words, and the one mistake you think you are most likely to make.',
          example: 'Listen, sort, stage, rings, one target. My mistake: I would jump to giving facts before asking what gets in the way.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we take a target and turn it into an objective and a logic model that hold up when someone tests them.' },
    ],
    recap: [
      'A diagnosis has five moves: listen, sort into the model, place the stage, look at the rings, pick one target.',
      'Ask an open question first. Guessing the barrier is the most common mistake.',
      'A myth can be a barrier. Clear it with a calm fact and a source, and send health questions to a clinician.',
      'Counting how many people share a barrier shows where one message can do the most.',
    ],
    words: [
      { term: 'open question', means: 'a question that cannot be answered yes or no, such as "What gets in the way?"' },
      { term: 'target', means: 'the one belief, barrier or ring a program chooses to work on' },
      { term: 'FIT', means: 'fecal immunochemical test: a home stool test for colon cancer screening that needs no prep' },
      { term: 'misperception', means: 'a belief that is not true, such as thinking a free vaccine is costly' },
    ],
    homework: {
      deed: 'Diagnose one real habit with the five moves, on one page',
      how: '1. Pick a health habit you want to change, or ask a willing friend about one they want to change. 2. Ask open questions and only listen: give no medical advice. 3. On one page write their words, sort each reason into a Health Belief Model part, name the stage and one ring. 4. Circle the one target you would pick and say why. 5. Leave names off the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'ph304-6',
    title: 'Practice: objectives and logic models that hold up',
    minutes: 13,
    goals: [
      'Write objectives at the process, learning and behavior levels',
      'Tell a target in percentage points from one in percent',
      'Test a logic model by reading each arrow as "if… then"',
    ],
    steps: [
      {
        say: 'In Lesson 2 you met the logic model and the measurable objective. Today we stress-test both, the way a funder’s reviewer will.',
        board: {
          title: 'PH 304 · Lesson 6: Plans that hold up',
          lines: [
            'Objectives at three levels',
            'Points or percent?',
            'The if-then test of a logic model',
            'Rewrite a weak objective',
          ],
        },
      },
      { say: 'A real plan has more than one objective. It has one for the work, one for what people learn, and one for what they do.' },
      {
        say: 'Here they are for the safe-sleep program. Notice that each has a group, a number and a date, and each matches one column of the logic model.',
        board: {
          title: 'Objectives at three levels',
          lines: [
            'Process: 20 classes, 400 families, by June 30, 2027',
            'Learning: 90% name 3 safe-sleep rules after class',
            'Behavior: back sleeping from 60% to 80% by June 2028',
            'Impact: sleep deaths, tracked by the county over years',
          ],
        },
      },
      { say: 'The impact line is not your objective to meet alone. Deaths are rare and slow to change. You track it, but you are judged on the first three.' },
      {
        say: 'Now a trap that catches professionals. "Raise it by 10 percent" can mean two different numbers. Always say which one.',
        board: {
          title: 'Points or percent?',
          lines: [
            'Start: 40% of parents',
            '"Up 10 percentage points" → 50%',
            '"Up 10 percent" (relative) → 44%, since 10% of 40 is 4',
            'Fix: write the target number itself: "to 50%"',
          ],
        },
      },
      {
        check: {
          ask: 'A plan says: "Increase screening by 20%." The baseline is 30%. What should you do?',
          replies: [
            'Assume it means 50%',
            'Ask which is meant, then write the target number: 36% or 50%',
            'Assume it means 36%',
            'Leave it; reviewers will understand',
          ],
          right: 1,
          why: 'A 20% relative rise from 30% is 36%. A 20-point rise is 50%. Those are very different programs. Writing the target number itself ends the argument.',
        },
      },
      {
        solve: {
          title: 'A relative target',
          prompt: 'In a clinic, 45% of eligible adults are up to date on colon cancer screening. The board wants a 20 percent relative rise in one year. What percent should the objective name as the target?',
          answer: 54,
          unit: '%',
          hints: [
            'A relative rise is a share of the starting number: 20% of 45.',
            '0.20 × 45 = 9. Add it to 45.',
          ],
          solution: '20% of 45 is 0.20 × 45 = 9 points. 45 + 9 = 54%. The objective should read: "from 45% to 54% by" a named date.',
          after: 'Now nobody can argue later about what the board meant.',
        },
      },
      { say: 'Next, the logic model. Each arrow is a guess. Read it aloud as "if we do this, then that will happen." Weak links show up fast.' },
      {
        say: 'Here is a weak one, from a real kind of plan. Read the arrows aloud and listen for the jump.',
        board: {
          title: 'Testing the arrows',
          lines: [
            'Activity: hang asthma posters in the school',
            '→ Outcome: fewer asthma visits to the emergency room',
            'If posters, then … fewer ER visits?',
            'Missing: who reads them, what they learn, what they do',
          ],
        },
      },
      { say: 'The gap is huge. Between a poster and an ER visit sit a dozen steps: an action plan, inhaler use, triggers at home. Fill the middle or drop the claim.' },
      {
        check: {
          ask: 'Which logic model chain has no big jump in it?',
          replies: [
            'Flyers → fewer heart attacks',
            'One health fair → lower county obesity',
            'Text reminders → more parents book the shot visit → more babies vaccinated on time',
            'A website → longer lives',
          ],
          right: 2,
          why: 'Each arrow is one small, believable step, and each step can be counted. The others leap from a small activity to a big impact with nothing in between.',
        },
      },
      { say: 'A useful habit: after you draw a model, hand it to someone else and ask them to read the arrows aloud. They will hear the jumps you cannot.' },
      { say: 'Your turn to write. Take a vague objective and make it one an evaluator could check.' },
      { say: 'Use a measure the program can really change, and a date far enough away for the change to happen.' },
      {
        code: {
          title: 'Rewrite a weak objective',
          kind: 'write',
          prompt: 'Rewrite "Help teens sleep better" as one measurable objective: name the group, the measure, a starting number, a target number and a date.',
          starter: 'Help teens sleep better.',
          tests: [
            { name: 'Between 15 and 60 words', words: [15, 60] },
            { name: 'Names a group', uses: 'student|teen|grade|school|adolescent', flags: 'i' },
            { name: 'Gives at least two numbers (start and target)', count: '\\d+\\s*%|\\d+\\s*percent|\\d+(\\.\\d+)?\\s*hours', min: 2, flags: 'i' },
            { name: 'Has a date', uses: '(by|before)\\s+(\\w+\\s+)?(\\d{1,2},\\s+)?20\\d\\d', flags: 'i' },
          ],
          hints: [
            'Start with the group: "Among 9th graders at…"',
            'Name the measure and both numbers: "raise the share who sleep 8 hours or more on school nights from 30% to 40%".',
            'Finish with a date, such as "by May 2028".',
          ],
          solution: 'Among 9th graders at Lincoln High School, raise the share who report sleeping 8 hours or more on school nights from 30% to 40% by May 2028, measured with the same survey question in the fall and the spring.',
          review: 'The professor looks for a real group, one measure, a start and a target, and a date, with a measure the program could change.',
          after: 'That one could be checked by anyone with the two surveys. That is the whole point.',
        },
      },
      {
        explain: {
          ask: 'Explain the difference between "up 10 percentage points" and "up 10 percent", with a number of your own.',
          look: ['points', 'relative', 'baseline', 'target'],
          model: 'Points are a plain difference: 40% up 10 points is 50%. Percent is relative to the start: 40% up 10 percent is 44%, because 10% of 40 is 4. Write the target number to avoid confusion.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we practice the message itself: editing a real leaflet and testing it on a reader.' },
    ],
    recap: [
      'A plan has objectives for the work (process), for learning and for behavior, each with a group, a number and a date.',
      'Percentage points and percent are different. Write the target number itself.',
      'Read each logic-model arrow as "if… then". A big jump needs the missing steps filled in.',
      'Impact is tracked over years; a program is judged mostly on its process and outcome objectives.',
    ],
    words: [
      { term: 'process objective', means: 'a target for the work itself, such as classes held or people reached' },
      { term: 'behavior objective', means: 'a target for what people do, with a start, a target and a date' },
      { term: 'relative change', means: 'a change stated as a share of the starting value' },
      { term: 'if-then test', means: 'reading each arrow of a logic model as "if we do this, then that happens"' },
    ],
    homework: {
      deed: 'Rewrite a real Healthy People objective as a local plan',
      how: '1. Open Healthy People 2030 and pick one objective you care about. 2. Write down its baseline, its target and its data source. 3. Write one process, one learning and one behavior objective for a small local program on it, each with a number and a date. 4. Draw the logic model and read each arrow aloud as "if… then". 5. Save the page.',
      link: 'https://odphp.health.gov/healthypeople',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'ph304-7',
    title: 'Practice: editing a leaflet and testing it',
    minutes: 13,
    goals: [
      'Edit a dense health paragraph to a plain reading level without losing facts',
      'Present risk as natural frequencies people understand',
      'Test a message with a reader, not just a formula',
    ],
    steps: [
      {
        say: 'In Lesson 3 you learned the rules of plain language. Today you edit a real-style leaflet, measure it, and then test it on a reader.',
        board: {
          title: 'PH 304 · Lesson 7: Edit and test',
          lines: [
            'Edit: one message, the action first',
            'Measure: the grade level, before and after',
            'Numbers people can picture',
            'Test it on a real reader',
          ],
        },
      },
      { say: 'Leaflets are often hard to read. The writer was not careless. Experts write the way they were trained to talk to each other.' },
      { say: 'Editing for the public is a separate skill. Next comes a sentence from a typical leaflet. Count how many ideas it carries at once.' },
      {
        say: 'This one sentence is 30 words long and carries four ideas. A tired parent will lose it by the second comma.',
        board: {
          title: 'Before',
          lines: [
            '"Prior to administration of the medication, it is',
            'imperative that patients consult the enclosed dosing',
            'chart, as exceeding the recommended dosage may result',
            'in adverse hepatic outcomes, particularly in children."',
          ],
        },
      },
      {
        say: 'Here is the edit. Action first, one idea a sentence, common words. Every fact is still there.',
        board: {
          title: 'After',
          lines: [
            'Check the dose chart before each dose.',
            'Give only the amount the chart shows.',
            'Too much can harm the liver.',
            'This matters most for children.',
          ],
        },
      },
      {
        solve: {
          title: 'Grade level after the edit',
          prompt: 'A leaflet section was 120 words in 4 sentences with 204 syllables. After editing it is 120 words in 10 sentences with 168 syllables. Using Grade = 0.39 × (words ÷ sentences) + 11.8 × (syllables ÷ words) − 15.59, what is the new grade, to the nearest tenth?',
          answer: 5.6,
          tolerance: 0.1,
          unit: 'grade',
          hints: [
            'Words per sentence = 120 ÷ 10 = 12. Syllables per word = 168 ÷ 120 = 1.4.',
            '0.39 × 12 = 4.68 and 11.8 × 1.4 = 16.52. Add them and subtract 15.59.',
          ],
          solution: '0.39 × 12 = 4.68. 11.8 × 1.4 = 16.52. 4.68 + 16.52 = 21.20, and 21.20 − 15.59 = 5.61, about grade 5.6. The old version was 0.39 × 30 + 11.8 × 1.7 − 15.59 = 16.2, a college level.',
          after: 'From grade 16 to grade 6, with every fact kept. That is a good morning’s work.',
        },
      },
      { say: 'A formula only counts lengths. It cannot tell you whether a word is confusing.' },
      { say: 'So an editor also watches for words that mean one thing in the clinic and another to the public.' },
      {
        say: 'These words trip up readers all the time. Each one means something different in the clinic than at the kitchen table.',
        board: {
          title: 'Words that mislead',
          lines: [
            '"Negative" test: good news, but sounds bad',
            '"Positive" test: may be bad news, but sounds good',
            '"Chronic": means long-lasting, not severe',
            '"Take with food": with a meal, or just a snack?',
          ],
        },
      },
      {
        check: {
          ask: 'A clinic text says: "Your test was negative." Many patients read this as bad news. What is the clearer version?',
          replies: [
            '"Your test was negative, as expected."',
            '"Your test results are within normal limits."',
            '"Your test did not find the infection. No treatment is needed."',
            '"Please see the attached lab report."',
          ],
          right: 2,
          why: 'It says what was found in plain words and tells the person what happens next. "Within normal limits" is still clinic talk.',
        },
      },
      {
        say: 'Numbers need editing too. People picture "1 in 10" far better than "10%", and "4 out of 1,000" better than "0.4%". These are natural frequencies.',
        board: {
          title: 'Numbers people can picture',
          lines: [
            'Use "out of": 4 out of 1,000 people',
            'Keep the same base: 4 out of 1,000 vs. 2 out of 1,000',
            'Give the absolute risk, not only "cut risk in half"',
            'Round, and say what the number means for the reader',
          ],
        },
      },
      { say: 'A risk "cut in half" sounds huge. If it fell from 4 in 1,000 to 2 in 1,000, it is real but small. Honest messages give both numbers.' },
      {
        check: {
          ask: 'Which way of giving a risk is clearest and most honest for the public?',
          replies: [
            '"This lowers your risk by 50%."',
            '"Without it, about 4 out of 1,000 people get sick. With it, about 2 out of 1,000 do."',
            '"Risk reduction: 0.2 percentage points."',
            '"It works great."',
          ],
          right: 1,
          why: 'Natural frequencies with the same base let a reader see both the size of the risk and the size of the change. "50%" alone hides how small the starting risk was.',
        },
      },
      {
        lab: {
          title: 'The reader test at the survey desk',
          at: 2,
          intro: 'Come to the survey desk. Amir will be our reader. A leaflet is tested by giving a reader a task, not by asking whether they like it.',
          steps: [
            {
              do: 'Hand him the old version and a task',
              see: 'You ask: "Your child weighs 30 pounds. How much would you give?" Amir reads for a long time, turns the page twice, then guesses.',
            },
            {
              do: 'Hand him the new version, same task',
              see: 'Amir finds the chart in seconds, runs a finger to 30 pounds and reads the dose aloud correctly.',
            },
            {
              do: 'Ask what he would do if a dose was missed',
              ask: 'Amir says, "I would give two next time to catch up." What does that tell you?',
              replies: [
                'The leaflet works fine',
                'Missed doses are not covered clearly; the leaflet needs a plain line on them',
                'Amir is a poor reader',
              ],
              right: 1,
              why: 'A wrong answer from a reader is a finding about the leaflet, not the reader. Add one plain line on missed doses and test again.',
            },
            {
              do: 'Decide how many readers you need',
              ask: 'How many readers is a fair small test before printing?',
              replies: ['One is enough', 'About five to ten from the real audience', 'At least a thousand'],
              right: 1,
              why: 'A handful of readers from the people you serve finds most big problems. Test, fix, and test again with new readers.',
            },
          ],
          record: 'In your own words: what did the reader test find that the grade-level formula could not?',
          after: 'The formula said grade 6. Only a reader could show the missed-dose gap. You need both.',
        },
      },
      { say: 'CDC has a free tool for this, the Clear Communication Index. It scores a material from 0 to 100, and 90 or above is the goal.' },
      { say: 'Use all three together: the formula, the checklist and the reader. Each one catches what the others miss.' },
      {
        explain: {
          ask: 'Explain why a leaflet can score a low grade level and still fail its readers.',
          look: ['formula', 'reader', 'task', 'words', 'test'],
          model: 'The formula only counts sentence and word length. A short leaflet can still use misleading words like "negative", leave out a key step, or bury the action. Only a reader with a task shows that.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: the other end of the program. Writing survey questions that give you numbers you can trust.' },
    ],
    recap: [
      'Edit for one idea a sentence, the action first and common words, keeping every fact.',
      'Watch for words that mean something else to the public, such as "negative" and "chronic".',
      'Give risk as natural frequencies with the same base, and give the absolute numbers, not only "cut in half".',
      'Test with five to ten real readers and a task. A wrong answer is a finding about the leaflet.',
    ],
    words: [
      { term: 'natural frequency', means: 'a number given as "4 out of 1,000" rather than as a percent' },
      { term: 'absolute risk', means: 'the actual chance of something happening, such as 4 in 1,000' },
      { term: 'relative risk reduction', means: 'how much a risk falls as a share of where it started, such as "cut in half"' },
      { term: 'reader test', means: 'giving real readers a task with a material to see if they can use it' },
      { term: 'Clear Communication Index', means: 'a free CDC tool that scores health materials from 0 to 100' },
    ],
    homework: {
      deed: 'Edit a real health handout and measure it before and after',
      how: '1. Find a real health handout or medicine leaflet. 2. Copy one paragraph of about 100 words into a document. 3. Get its grade level with a free readability checker (Word and Google Docs add-ons can do it). 4. Rewrite it: action first, one idea a sentence, natural frequencies for numbers. 5. Measure again and save both versions with the two grades.',
      link: 'https://www.cdc.gov/ccindex/index.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'ph304-8',
    title: 'Practice: survey questions you can trust',
    minutes: 13,
    goals: [
      'Spot and fix leading, double-barreled and vague survey questions',
      'Work out a response rate and say why it matters',
      'Report a change both in points and in relative terms',
    ],
    steps: [
      {
        say: 'Lesson 4 taught you to measure before and after. But a measure is only as good as its questions. Today we practice writing them.',
        board: {
          title: 'PH 304 · Lesson 8: Survey questions',
          lines: [
            'One idea a question',
            'No hints at the "right" answer',
            'A clear time frame',
            'Who answered, and who did not',
          ],
        },
      },
      { say: 'A bad question gives you a number that looks precise and means nothing. You cannot fix it later. You can only fix it before you ask.' },
      {
        say: 'These are the faults I find in nearly every first draft. Learn to spot them in your own work first.',
        board: {
          title: 'Faults in survey questions',
          lines: [
            'Double-barreled: two questions in one',
            'Leading: hints at the answer you want',
            'Vague time: "Do you exercise regularly?"',
            'Jargon: "Do you engage in moderate physical activity?"',
            'Missing options: no "I don’t know" or "other"',
          ],
        },
      },
      {
        check: {
          ask: 'Which question is double-barreled?',
          replies: [
            'In the past 7 days, on how many days did you eat breakfast?',
            'How many hours did you sleep last night?',
            'Do you eat fruit and vegetables every day?',
            'Did you get a flu shot since last August?',
          ],
          right: 2,
          why: 'Someone who eats fruit daily but never vegetables cannot answer. Split it into two questions, each with a clear time frame.',
        },
      },
      {
        say: 'A good fix gives a time frame and a count. "In the past 7 days, on how many days were you active for at least 30 minutes?" Anyone can answer that.',
      },
      { say: 'You do not have to invent every question. CDC’s Behavioral Risk Factor Surveillance System, called BRFSS, publishes its tested questions for free.' },
      { say: 'Borrowing a tested question has a second gift: you can compare your group with your state, because the question is the same.' },
      { say: 'Before any survey goes out, try it on one or two real people. Ask them to answer aloud and say what they are thinking as they go.' },
      {
        lab: {
          title: 'Fixing the safe-sleep survey',
          at: 2,
          intro: 'Come to the survey desk. Amir drafted our follow-up survey last night. Let us find the faults before a single parent sees it.',
          steps: [
            {
              do: 'Read question 1',
              see: '"You know that babies should sleep on their backs, right?" Amir winces. Every parent will say yes, whatever they do at home.',
            },
            {
              do: 'Name the fault',
              ask: 'What is wrong with question 1?',
              replies: ['It is leading', 'It is too long', 'It has no answer options'],
              right: 0,
              why: 'It tells the parent the right answer and asks them to agree. A neutral version: "Last night, in what position did you put your baby down to sleep?"',
            },
            {
              do: 'Read question 2',
              see: '"Does your baby sleep in a crib and without blankets?" A parent with a crib and a blanket does not know whether to say yes or no.',
            },
            {
              do: 'Fix question 2',
              ask: 'What is the best fix?',
              replies: [
                'Add "please answer honestly"',
                'Split it: one question on where the baby sleeps, one on what is in the crib',
                'Remove it',
              ],
              right: 1,
              why: 'One idea a question. Two short questions give two clean numbers, and you learn which part of the habit needs work.',
            },
            {
              do: 'Try both on a real parent first',
              see: 'Amir reads the new questions to a parent and asks her to think aloud. She stops at "crib": hers is a bassinet. You add "crib or bassinet."',
            },
          ],
          record: 'In your own words: what did the think-aloud test catch that you and Amir missed?',
          after: 'That last step is a cognitive interview. Five minutes with one real person saves a whole survey.',
        },
      },
      {
        say: 'Now, who answered. If only the keenest parents return the survey, the results look rosier than the truth. That is nonresponse bias.',
        board: {
          title: 'Response rate',
          lines: [
            'Response rate = returned ÷ handed out × 100',
            'Low rate: those who answered may differ',
            'Report the rate beside every result',
            'Raise it: short survey, a reminder, a small thank-you',
          ],
        },
      },
      {
        solve: {
          title: 'The response rate',
          prompt: 'The safe-sleep team handed out 300 follow-up surveys. 132 came back. What is the response rate, in percent?',
          answer: 44,
          unit: '%',
          hints: [
            'Response rate = returned ÷ handed out × 100.',
            '132 ÷ 300 = 0.44.',
          ],
          solution: '132 ÷ 300 = 0.44, and 0.44 × 100 = 44%. More than half did not answer, so the report should say so and ask whether they might differ.',
        },
      },
      {
        say: 'Last, reporting a change. Give it two ways. Smoking from 20% to 15% is down 5 points, and also down 25% relative to where it started.',
        board: {
          title: 'One change, two ways',
          lines: [
            'Absolute: 20% → 15% = down 5 points',
            'Relative: 5 ÷ 20 = down 25%',
            'Give both, and say which is which',
          ],
        },
      },
      {
        solve: {
          title: 'A relative change',
          prompt: 'Among adults in a county, the share who report no physical activity in the past month falls from 32% to 24%. By what percent did it fall, relative to the start?',
          answer: 25,
          unit: '%',
          hints: [
            'First the drop in points: 32 − 24.',
            'Relative change = drop ÷ start = 8 ÷ 32.',
          ],
          solution: 'The drop is 32 − 24 = 8 points. Relative to the start: 8 ÷ 32 = 0.25, a 25% fall. Report it as "down 8 points, a 25% relative drop."',
        },
      },
      {
        check: {
          ask: 'A press release says only: "Our program cut inactivity by 25%!" What should a careful reader ask first?',
          replies: [
            'What were the actual starting and ending numbers?',
            'Who designed the logo?',
            'Was the program popular?',
            'Nothing; 25% is clear',
          ],
          right: 0,
          why: 'A 25% relative drop could be 32% to 24%, or 4% to 3%. Only the real numbers, and a comparison group, show how much it means.',
        },
      },
      {
        note: {
          prompt: 'Write one bad survey question you have seen or could imagine, then your fixed version, and name the fault.',
          example: 'Bad: "Do you drink enough water and sleep well?" Double-barreled. Fixed: "Yesterday, about how many glasses of water did you drink?"',
        },
      },
      { pause: PAUSE },
      { say: 'Good numbers start with good questions, a decent response rate and honest reporting. Miss one and the whole result wobbles.' },
      { say: 'And keep surveys short. Every extra question costs you answers. Ask only what you will actually use.' },
      { say: 'That ends unit two. Next unit, you go to work: real cases, real tools, and results you must explain to someone else.' },
    ],
    recap: [
      'Each question asks one thing, without hinting, with a clear time frame and plain words.',
      'Borrow tested questions, such as those from BRFSS, and try new ones on a real person first.',
      'Report the response rate; people who do not answer may differ from those who do.',
      'Give a change both in points and in relative terms, and say which is which.',
    ],
    words: [
      { term: 'double-barreled question', means: 'a survey question that asks two things at once' },
      { term: 'leading question', means: 'a question worded to push toward one answer' },
      { term: 'BRFSS', means: 'the Behavioral Risk Factor Surveillance System, CDC’s yearly state health survey of adults' },
      { term: 'cognitive interview', means: 'asking a person to think aloud while answering, to find confusing questions' },
      { term: 'response rate', means: 'the share of people asked who actually answered' },
      { term: 'nonresponse bias', means: 'a distortion when the people who do not answer differ from those who do' },
    ],
    homework: {
      deed: 'Write a five-question survey and test it with a think-aloud',
      how: '1. Pick a habit you want to measure, such as sleep, water or screen time. 2. Write five questions with clear time frames and answer options; borrow BRFSS wording where you can. 3. Check each for the five faults. 4. Ask one willing person to answer aloud and say what they are thinking. 5. Fix what confused them and save both versions.',
      link: 'https://www.cdc.gov/brfss/questionnaires/index.htm',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'ph304-9',
    title: 'On the job: the community health needs assessment',
    minutes: 14,
    goals: [
      'Say what a community health needs assessment is and who must do one',
      'Pull local numbers from free public sources and turn counts into rates',
      'Rank health needs with clear criteria and tell a manager why',
    ],
    steps: [
      {
        say: 'Unit three is on the job. Each lesson is a real kind of request, done the way paid health educators do it. Here is the first.',
        board: {
          title: 'PH 304 · Lesson 9: The needs assessment',
          lines: [
            'The request: "Which needs should we work on?"',
            'The data: free public sources',
            'The voices: people who live there',
            'The ranking, and a memo to the manager',
          ],
        },
      },
      { say: 'The email comes from Lupe, who now manages community benefit at a nonprofit hospital: "Our needs assessment is due. Where do we start?"' },
      {
        say: 'Some background. In the U.S., the Affordable Care Act requires tax-exempt hospitals to do a needs assessment every three years.',
        board: {
          title: 'The community health needs assessment',
          lines: [
            'Called a CHNA; required of nonprofit hospitals',
            'Done every 3 years, with input from the community',
            'Published, then followed by an implementation strategy',
            'Health departments do a similar one: a CHA',
          ],
        },
      },
      { say: 'This is where a whole year of programs starts. Pick the wrong needs and good work goes to the wrong place.' },
      {
        say: 'You start with numbers that already exist. These are free, public and used in real assessments every day.',
        board: {
          title: 'Where the numbers come from',
          lines: [
            'County Health Rankings & Roadmaps: county snapshots',
            'CDC PLACES: estimates down to the census tract',
            'BRFSS: the state survey of adult health habits',
            'Vital records: births and deaths, from the state',
            'Hospital and ER data: what brings people in',
          ],
        },
      },
      { say: 'Counts alone mislead. A big county will always have more cases. To compare places, turn each count into a rate per 100,000 people.' },
      {
        solve: {
          title: 'A rate per 100,000',
          prompt: 'In the hospital’s county of 230,000 people, 46 people died of diabetes-related causes last year. What is the rate per 100,000 people?',
          answer: 20,
          unit: 'per 100,000',
          hints: [
            'Rate = count ÷ population × 100,000.',
            '46 ÷ 230,000 = 0.0002. Multiply by 100,000.',
          ],
          solution: '46 ÷ 230,000 = 0.0002. 0.0002 × 100,000 = 20 deaths per 100,000 people. Now you can set it beside the state rate and see whether the county is higher.',
          after: 'Rates let a small town and a big city sit on the same chart.',
        },
      },
      { say: 'Numbers tell you how much. They do not tell you why, or what people want. For that you talk with them: focus groups, interviews, listening sessions.' },
      {
        lab: {
          title: 'The map: where the need sits',
          at: 1,
          intro: 'Come to the outbreak map. Lupe has pinned diabetes estimates for each neighborhood, and the county’s grocery stores and clinics.',
          steps: [
            {
              do: 'Look at the colors by neighborhood',
              see: 'Most of the county is pale. Three neighborhoods on the east side are dark red: adult diabetes estimated near 17%, against about 10% for the county.',
            },
            {
              do: 'Look at the pins',
              see: 'The east side has two clinics and no full grocery store. There are six convenience stores and a bus line that stops running at 7 p.m.',
            },
            {
              do: 'Read the rings',
              ask: 'Which ring of the social ecological model does the map add to the story?',
              replies: ['Only the individual', 'Community: stores, transit and clinics', 'None; maps show only numbers'],
              right: 1,
              why: 'The map shows the community ring: where food, care and buses are. A class on healthy eating will not fix the lack of a grocery store.',
            },
            {
              do: 'Read Lupe’s listening-session notes',
              see: 'East-side residents said: "We know what to eat. We cannot get it here, and the clinic is full for weeks." It matches the map.',
            },
            {
              do: 'Decide what to do with the finding',
              ask: 'What belongs in the report?',
              replies: [
                'Both the rates and the residents’ words, with the map',
                'Only the rates, since words are not data',
                'Only the stories, since rates are cold',
              ],
              right: 0,
              why: 'Numbers show size and place; voices show cause and what would help. A good assessment puts them side by side.',
            },
          ],
          record: 'In your own words: what did the map and the voices tell you that the county rate alone hid?',
          after: 'The county average hid the east side. That is why we look at small areas and talk with people.',
        },
      },
      {
        say: 'Then you rank. Teams score each need on the same few criteria, often 1 to 3, and add them up. It keeps the choice honest and explainable.',
        board: {
          title: 'Ranking needs',
          lines: [
            'Size: how many people are affected?',
            'Seriousness: how much harm, how early a death?',
            'Gap: is it worse here than in the state, or in one group?',
            'Can we help? Are there proven programs and partners?',
            'Does the community name it as a priority?',
          ],
        },
      },
      {
        check: {
          ask: 'Two needs tie on size and seriousness. One has a proven program and willing partners; the other has neither. Which should rank higher, and why?',
          replies: [
            'The one with no program, since it is harder',
            'Neither; pick by coin toss',
            'Whichever the hospital board likes',
            'The one with a proven program and partners, since the hospital can actually help',
          ],
          right: 3,
          why: 'Feasibility is a real criterion. Work where you can make a difference, and note the other need for partners who can act on it.',
        },
      },
      { say: 'A word on ethics. Describe neighborhoods by their needs and their strengths: churches, schools, leaders. Never only as a list of problems.' },
      { say: 'Done well, the assessment names two or three priorities, not twelve. A hospital that tries to fix everything fixes nothing.' },
      { say: 'And involve residents in the ranking itself, not just in a survey. The law asks for community input, and it also makes the plan better.' },
      {
        check: {
          ask: 'Lupe asks for a short summary to the hospital’s leaders. Which opening line serves them best?',
          replies: [
            '"Attached are 42 tables of data for your review."',
            '"Top need: diabetes on the east side, 17% of adults against 10% countywide."',
            '"Health is complex and has many causes."',
            '"We surveyed people and they had many opinions."',
          ],
          right: 1,
          why: 'It gives the finding, the number, the comparison and the place in one line. The missing grocery store comes next. Leaders read the first line; put your answer there and the tables after.',
        },
      },
      {
        note: {
          prompt: 'Write the five ranking criteria in your own words, and which you think matters most for your own county.',
          example: 'Size, seriousness, the gap, whether we can help, and what residents say. For my county I would weigh the gap, since one area is far worse.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: the need is chosen. Your manager asks, "What program should we run?" You answer with evidence, not a hunch.' },
    ],
    recap: [
      'Nonprofit hospitals in the U.S. must do a community health needs assessment every three years; health departments do a similar one.',
      'Use free public data, such as County Health Rankings and CDC PLACES, and turn counts into rates per 100,000.',
      'Pair the numbers with residents’ own words, and look at small areas: an average can hide a neighborhood.',
      'Rank needs on clear criteria and lead your summary with the finding and its number.',
    ],
    words: [
      { term: 'CHNA', means: 'community health needs assessment: a hospital’s study of local health needs, required every three years' },
      { term: 'rate per 100,000', means: 'a count divided by the population and multiplied by 100,000, so places can be compared' },
      { term: 'CDC PLACES', means: 'a free CDC data set that estimates health measures for small areas such as census tracts' },
      { term: 'listening session', means: 'a meeting where residents speak and the program staff mostly listen' },
      { term: 'implementation strategy', means: 'the plan a hospital adopts to act on the needs its assessment found' },
    ],
    homework: {
      deed: 'Look up your county’s health data and write a one-paragraph priority memo',
      how: '1. Open County Health Rankings and find your county. 2. Write down three measures where it does worse than the state, with both numbers. 3. Score each on size, seriousness, gap and whether a program could help (1 to 3). 4. Write a five-sentence memo to an imagined hospital manager naming the top need, its number and the source. 5. Save it.',
      link: 'https://www.countyhealthrankings.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'ph304-10',
    title: 'On the job: choosing a program that works',
    minutes: 13,
    goals: [
      'Find an evidence-based intervention in The Community Guide',
      'Adapt a program to a new place without breaking its core',
      'Work out the cost per extra person reached and explain it to a manager',
    ],
    steps: [
      {
        say: 'Today’s request comes from a clinic manager. She does not want a new idea. She wants something that has already been shown to work.',
        board: {
          title: 'PH 304 · Lesson 10: Choosing a program',
          lines: [
            'The request: raise colon cancer screening',
            'Where proven programs are listed',
            'Adapting without breaking the core',
            'Cost per extra person screened',
          ],
        },
      },
      { say: 'The clinic is a community health center. Only 38% of its eligible patients are up to date on colon cancer screening. She wants it higher this year.' },
      { say: 'Health centers in the U.S. report this rate to the federal government every year, so it is watched. The manager needs a plan she can defend.' },
      {
        say: 'You do not start from scratch. You start from reviews of what has worked. The best-known free source is The Community Guide.',
        board: {
          title: 'Where proven programs are listed',
          lines: [
            'The Community Guide: CDC-supported reviews of evidence',
            'Verdicts: recommended, against, or not enough evidence',
            'USPSTF: who should be screened, and how often',
            'Your state health department’s program toolkits',
          ],
        },
      },
      { say: '"Recommended against" means the evidence shows it fails or harms. "Not enough evidence" does not mean it fails.' },
      { say: 'It means nobody has shown it works yet. Spend scarce money on the recommended ones first.' },
      {
        say: 'For cancer screening, the Guide recommends several approaches. Notice how they match the Health Belief Model and the rings you know.',
        board: {
          title: 'Recommended for cancer screening',
          lines: [
            'Patient reminders: letters, texts, calls (a cue)',
            'Reducing structural barriers: mailed home tests, hours',
            'Provider reminders: a flag in the health record',
            'One-on-one education and patient navigators',
          ],
        },
      },
      {
        check: {
          ask: 'Which plan best fits the evidence for this clinic?',
          replies: [
            'A health fair with a guest speaker',
            'A billboard about how deadly colon cancer is',
            'Mailed home FIT kits with a reminder text, plus a flag in the record for doctors',
            'A pamphlet in the waiting room',
          ],
          right: 2,
          why: 'It combines three recommended pieces: a barrier removed (no trip, no prep), a patient reminder and a provider reminder. A pamphlet alone helps little; fairs and fear ads lack evidence.',
        },
      },
      {
        say: 'Now adapt it to your clinic. Every proven program has core elements that make it work, and parts you can change to fit.',
        board: {
          title: 'Adapting a proven program',
          lines: [
            'Keep the core: the kit, the reminder, the follow-up',
            'Change the surface: language, wording, who calls',
            'Test the changes with a few patients first',
            'Write down every change you make',
          ],
        },
      },
      { say: 'Cutting the reminder to save money breaks the core. Translating the letter into Vietnamese for your patients keeps it. That is the difference.' },
      {
        lab: {
          title: 'Building the outreach plan',
          at: 0,
          intro: 'Come to the demonstration table. I have laid out the pieces of a mailed-kit program on cards. Build the version this clinic will run.',
          steps: [
            {
              do: 'Pick up the first card: the patient list',
              see: 'The list is patients 45 to 75 who are due. You remove those with a recent colonoscopy and those whose doctors flag higher risk, who need a different test.',
            },
            {
              do: 'Pick up the kit card',
              ask: 'What must go in the envelope?',
              replies: [
                'The kit, plain picture steps in the patient’s language, and a prepaid return envelope',
                'The kit alone',
                'A long letter on cancer statistics',
              ],
              right: 0,
              why: 'Every extra step a patient must take loses people. Plain picture steps and paid return postage remove barriers.',
            },
            {
              do: 'Pick up the follow-up card',
              see: 'A text two weeks later, then a call from a medical assistant. Any abnormal result is sent to a doctor for a follow-up colonoscopy.',
            },
            {
              do: 'Check the follow-up step',
              ask: 'Why is the abnormal-result step part of the core?',
              replies: [
                'It is optional paperwork',
                'Without it, a positive test helps no one: the colonoscopy finds and removes problems',
                'It raises the screening rate',
              ],
              right: 1,
              why: 'A home test is only the first step. A program that mails kits but does not make sure abnormal results get a colonoscopy can do harm.',
            },
          ],
          record: 'In your own words: which piece of this program would you never cut, and why?',
          after: 'That is a real outreach program. Health centers across the U.S. run versions of it every year.',
        },
      },
      { say: 'Write the plan down as a short protocol: who is mailed, what goes in the envelope, who calls, and what happens to each result.' },
      { say: 'Your manager will ask about money. The useful number is not the total cost. It is the cost for each extra person screened because of you.' },
      {
        solve: {
          title: 'Cost per extra person screened',
          prompt: 'The clinic mails 1,000 kits at a total cost of $20,000. 250 patients return a kit. Without the program, the clinic expects about 100 of them would have been screened anyway. What is the cost per extra person screened?',
          answer: 133.33,
          tolerance: 1,
          unit: 'dollars',
          hints: [
            'Extra people = returned minus those expected anyway: 250 − 100.',
            '$20,000 ÷ 150 = ?',
          ],
          solution: 'Extra people screened: 250 − 100 = 150. Cost per extra person: $20,000 ÷ 150 = about $133.33. Dividing by all 250 would make the program look cheaper than it is.',
          after: 'That is the honest number. It lets your manager compare this program with any other.',
        },
      },
      {
        check: {
          ask: 'To save money, a staff member suggests dropping the reminder text and mailing kits only. What is your best reply?',
          replies: [
            'Agree; the kit is the main thing',
            'The reminder is a core element; cut printing costs instead, and track returns',
            'Cut the follow-up calls instead',
            'Stop the program',
          ],
          right: 1,
          why: 'The reminder is part of what made the program work in studies. Trim the surface, such as printing, and keep the core. Then watch the return rate.',
        },
      },
      {
        explain: {
          ask: 'Explain to your manager, in two or three sentences, why you chose this program and what it will cost per extra person screened.',
          look: ['Community Guide', 'recommended', 'core', 'cost per', 'reminder'],
          model: 'Mailed kits with reminders are recommended by The Community Guide for raising screening. We keep the core: kit, reminder, follow-up. In our numbers it costs about $133 for each extra patient screened.',
        },
      },
      { say: 'Then promise to check. Track kits returned each month, and the share of abnormal results that reach a colonoscopy.' },
      { pause: PAUSE },
      { say: 'Next time: a health department asks for a campaign. You will write, translate and test a message in a community that is not your own.' },
    ],
    recap: [
      'Start from proven programs: The Community Guide lists recommended interventions; USPSTF says who should be screened.',
      'Keep a program’s core elements; adapt the surface, such as language and wording, and write down every change.',
      'Cost per extra person = total cost ÷ (people reached minus those expected anyway).',
      'Tell a manager the choice, the evidence and the cost in two or three sentences.',
    ],
    words: [
      { term: 'evidence-based intervention', means: 'a program shown by good studies to change behavior or health' },
      { term: 'The Community Guide', means: 'a free collection of reviews of what works in community health, supported by CDC' },
      { term: 'core element', means: 'a part of a program that makes it work and must not be cut' },
      { term: 'adaptation', means: 'changing a program’s surface to fit a new place while keeping its core' },
      { term: 'patient navigator', means: 'a staff member who guides patients through the steps of getting care' },
    ],
    homework: {
      deed: 'Find a proven program in The Community Guide and pitch it in an email',
      how: '1. Open The Community Guide and pick a topic you care about, such as vaccination or physical activity. 2. Find one intervention marked "recommended". 3. Write down its core elements and one way you would adapt it to your town. 4. Write a 150-word email to an imagined manager: the need, the program, the evidence and one cost question. 5. Save the email.',
      link: 'https://www.thecommunityguide.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'ph304-11',
    title: 'On the job: a campaign the community trusts',
    minutes: 14,
    goals: [
      'Plan a message with the right messenger, channel and language',
      'Pretest a message and respond to a myth without spreading it',
      'Work out a click-through rate and say what it does and does not show',
    ],
    steps: [
      {
        say: 'Today the county health department calls. Flu shots are low among adults in one neighborhood, and they want a campaign before winter.',
        board: {
          title: 'PH 304 · Lesson 11: A campaign',
          lines: [
            'Know the audience before you write',
            'The right messenger and channel',
            'Language, done properly',
            'Pretest, then measure',
          ],
        },
      },
      { say: 'Most adults in the neighborhood speak Spanish at home. Many work two jobs. A third say they do not trust government health ads.' },
      { say: 'You already know the moves from unit one: listen first. So the first step is not a poster. It is talking with people who live there.' },
      {
        say: 'Then you plan the message around them. These four questions shape every campaign a health department runs.',
        board: {
          title: 'Planning the message',
          lines: [
            'Who: the exact audience, and what they believe now',
            'Messenger: who they trust, such as a promotora or pastor',
            'Channel: where they already are: church, WhatsApp, radio',
            'Ask: one action, with a place, a time and the cost',
          ],
        },
      },
      { say: 'Promotoras, or community health workers, are trusted neighbors trained to share health information. In many programs they reach people no ad can.' },
      {
        say: 'Language matters, and machine translation alone is not enough for health. There is a federal standard for this, the National CLAS Standards.',
        board: {
          title: 'Language, done properly',
          lines: [
            'National CLAS Standards: culturally and linguistically',
            'appropriate services, from HHS',
            'Use a qualified translator, not just an app',
            'Have native speakers from the audience review it',
            'Free interpreters for anyone who needs one',
          ],
        },
      },
      {
        check: {
          ask: 'The department wants to save time by running the English poster through a free translation app and printing it. What do you advise?',
          replies: [
            'Fine, apps are accurate now',
            'Skip Spanish; most people read some English',
            'Use a qualified translator and have a few residents review it before printing',
            'Translate only the headline',
          ],
          right: 2,
          why: 'Health words translate badly by machine, and a mistake can cost trust or cause harm. A qualified translator plus a review by people from the audience is the standard.',
        },
      },
      {
        lab: {
          title: 'Pretesting two posters',
          at: 2,
          intro: 'Come to the survey desk. Amir has two draft posters and has invited three neighborhood residents to look at them with us.',
          steps: [
            {
              do: 'Show poster A',
              see: 'Poster A: a hospital bed and the words "Flu can kill." One resident frowns: "Scary. But where do I go? I work until 8."',
            },
            {
              do: 'Show poster B',
              see: 'Poster B: a local promotora smiling. "Free flu shots, Saturday 9 to 2, at San José church. No ID or insurance needed."',
            },
            {
              do: 'Ask: "What is this asking you to do?"',
              ask: 'Which poster passed the test?',
              replies: ['Poster A', 'Poster B', 'Neither'],
              right: 1,
              why: 'All three residents could say the action for poster B: where, when and that it is free. Poster A raised fear and gave no way to act.',
            },
            {
              do: 'Ask what would stop them going',
              see: 'One resident: "My cousin says the shot gives you the flu." Two others nod. A myth is a barrier, and now you know it is common here.',
            },
            {
              do: 'Decide how to answer the myth',
              ask: 'What is the best way to answer it?',
              replies: [
                'Put "Myth: the flu shot gives you flu" in big letters',
                'Lead with the fact, say why people believe the myth, then repeat the fact',
                'Ignore it',
              ],
              right: 1,
              why: 'Repeating a myth in a headline can spread it. Lead with the fact (the shot cannot give you flu), explain the sore arm or tired day, and end on the fact.',
            },
          ],
          record: 'In your own words: what did the three residents teach you that the team could not see?',
          after: 'Ten minutes of pretesting changed the whole campaign. Never print before you test.',
        },
      },
      { say: 'Notice the residents found two things the team never would: the hours problem and the myth. That is what pretesting is for.' },
      { say: 'Some ethics. A campaign may persuade, but never shame, frighten without a way to act, or bend a fact. Trust is the only thing you are spending.' },
      {
        say: 'On social media you will see numbers. Know what each one means before you report it.',
        board: {
          title: 'Reading campaign numbers',
          lines: [
            'Impressions: times the post was shown',
            'Reach: different people who saw it',
            'Click-through rate = clicks ÷ impressions × 100',
            'None of these is a shot in an arm',
          ],
        },
      },
      {
        solve: {
          title: 'Click-through rate',
          prompt: 'The campaign’s post was shown 18,000 times and got 270 clicks to the clinic sign-up page. What is the click-through rate, in percent?',
          answer: 1.5,
          tolerance: 0.01,
          unit: '%',
          hints: [
            'Click-through rate = clicks ÷ impressions × 100.',
            '270 ÷ 18,000 = 0.015.',
          ],
          solution: '270 ÷ 18,000 = 0.015, and 0.015 × 100 = 1.5%. It shows interest, not action: the real outcome is how many people got a shot.',
        },
      },
      {
        code: {
          title: 'Write the campaign post',
          kind: 'write',
          prompt: 'Write a short social media post for the flu clinic: speak to the reader as "you", give one action with a place and a time, and say it is free.',
          starter: 'Influenza immunization is strongly recommended for all eligible individuals.',
          tests: [
            { name: 'Between 20 and 60 words', words: [20, 60] },
            { name: 'Speaks to the reader as "you"', uses: '\\byou', flags: 'i' },
            { name: 'Says it is free', uses: 'free|no cost', flags: 'i' },
            { name: 'Gives a time', uses: '\\d\\s*(a\\.?m|p\\.?m)|\\d:\\d\\d|\\d\\s*(to|-|–)\\s*\\d', flags: 'i' },
            { name: 'Avoids clinic jargon', lacks: 'immunization|individuals|eligible|administer', flags: 'i' },
          ],
          hints: [
            'Start with the action: "Get your free flu shot this Saturday…"',
            'Add the place and the hours, such as "9 to 2 at San José church", and one line that removes a barrier.',
          ],
          solution: 'Get your free flu shot this Saturday, 9 to 2, at San José church on Pine Street. No ID or insurance needed, and you can bring the whole family. It takes about 15 minutes. Questions? Ask Rosa, our promotora, at the door.',
          review: 'The professor looks for one clear action, a place and a time, a barrier removed, and plain, warm words.',
          after: 'Short, plain and easy to act on. Now pretest it with three people before you post.',
        },
      },
      { say: 'And measure the outcome, not just the clicks: shots given at the clinic compared with last year, and with a similar neighborhood.' },
      {
        check: {
          ask: 'The post got thousands of likes, but shots at the clinic were the same as last year. What should the report say?',
          replies: [
            'The campaign was a big success',
            'The post drew attention, but the outcome, shots given, did not change; find out why',
            'Likes are the same as shots',
            'Report only the likes',
          ],
          right: 1,
          why: 'Attention is an output. The outcome is the behavior. Ask residents what still got in the way, such as hours, and adjust the next round.',
        },
      },
      { say: 'Report both honestly, and the next campaign will be better for it.' },
      {
        note: {
          prompt: 'Write the four planning questions (who, messenger, channel, ask) for a health campaign you would like to run, with your answers.',
          example: 'Who: parents at my kids’ school. Messenger: the school nurse. Channel: the class group chat. Ask: book the free vision screening on the 12th.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: the year is over. You report what happened to a funder and a board, honestly and without exposing anyone’s private information.' },
    ],
    recap: [
      'Plan every message around the audience: who they trust, where they are, and one clear action with a place and time.',
      'Use qualified translators and reviewers from the audience; the National CLAS Standards set the expectation.',
      'Pretest with real people. Answer a myth by leading and ending with the fact.',
      'Clicks and impressions show interest; the outcome is the behavior itself, such as shots given.',
    ],
    words: [
      { term: 'promotora', means: 'a community health worker, often in Spanish-speaking communities, who shares health information with neighbors' },
      { term: 'National CLAS Standards', means: 'federal standards for culturally and linguistically appropriate health services' },
      { term: 'pretest', means: 'trying a message on people from the audience before it goes out' },
      { term: 'impressions', means: 'the number of times a post or ad was shown' },
      { term: 'click-through rate', means: 'clicks divided by impressions, as a percent' },
    ],
    homework: {
      deed: 'Write a health message and pretest it with two real people',
      how: '1. Pick a health action you care about, such as a free screening or a blood drive near you. 2. Answer the four planning questions on paper. 3. Write a post or a small poster: one action, a place, a time, a barrier removed. 4. Show it to two people and ask only, "What is this asking you to do?" 5. Revise and save both versions with their answers.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'ph304-12',
    title: 'On the job: reporting results and working ethically',
    minutes: 13,
    goals: [
      'Write a short results summary for a funder or a board',
      'Protect participants’ privacy when you share data',
      'Know when an evaluation needs ethics review and what professional paths exist',
    ],
    steps: [
      {
        say: 'The program year is over. The funder wants a report, and the board wants one page. Today you write it, honestly.',
        board: {
          title: 'PH 304 · Lesson 12: Reporting results',
          lines: [
            'The shape of a results summary',
            'Honest numbers, honest limits',
            'Privacy: protect every participant',
            'Ethics review, and the profession',
          ],
        },
      },
      { say: 'Busy readers read the top and skip the rest. So the answer goes first, and the details follow for those who want them.' },
      {
        say: 'This is the shape most funders expect. It works for an email, a page or a three-minute talk.',
        board: {
          title: 'A results summary',
          lines: [
            '1. What we did: reach and activities (process)',
            '2. What changed: outcomes, against the comparison',
            '3. What we learned, including what did not work',
            '4. Limits of the data',
            '5. What we will do next, and what we ask for',
          ],
        },
      },
      { say: 'Report against the objectives you set at the start. If you aimed for 400 families and reached 310, say so plainly, and say why.' },
      {
        solve: {
          title: 'Reach against the objective',
          prompt: 'The safe-sleep program’s process objective was to reach 400 families this year. It reached 310. What percent of the objective did it meet, to the nearest tenth?',
          answer: 77.5,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'Percent met = reached ÷ target × 100.',
            '310 ÷ 400 = 0.775.',
          ],
          solution: '310 ÷ 400 = 0.775, and 0.775 × 100 = 77.5%. Report it plainly: "We reached 310 of our 400-family goal (77.5%)," then give the reason and the fix.',
        },
      },
      { say: 'Missing a target is not a scandal. Hiding it is. Funders trust teams that report shortfalls and show what they learned from them.' },
      {
        say: 'Now privacy. You hold sensitive facts about real people. Share only what the reader needs, and never in a way that points to one person.',
        board: {
          title: 'Protecting participants',
          lines: [
            'Remove names, addresses, birth dates: de-identify',
            'Do not report tiny counts that could point to one person',
            'Many agencies hide counts under 10 or 11: check yours',
            'HIPAA covers clinics, health plans and their partners',
            'Store data locked; share it only with those who need it',
          ],
        },
      },
      {
        check: {
          ask: 'A table shows that in one small town, 2 teen mothers joined the program. Why is that a problem to publish?',
          replies: [
            'The number is too large',
            'In a small town, readers may be able to tell who those two people are',
            'Teen mothers are not part of public health',
            'Tables should only show percents',
          ],
          right: 1,
          why: 'A very small count in a small place can identify people. Combine the town with others or suppress the cell, following your agency’s rule.',
        },
      },
      { say: 'In the U.S., HIPAA is the federal privacy rule for clinics, health plans and the businesses working for them. Many health programs fall under it.' },
      {
        say: 'One more line to know. Checking your own program for your own use is evaluation. Gathering data to publish general knowledge is research.',
        board: {
          title: 'Evaluation or research?',
          lines: [
            'Evaluation: improve and report on your own program',
            'Research: build general knowledge, often to publish',
            'Research with people: IRB review and informed consent',
            'Not sure? Ask the IRB before you collect data',
          ],
        },
      },
      { say: 'Research with people needs review by an ethics board, called an IRB, before it starts, and informed consent. If in doubt, ask the IRB early.' },
      {
        check: {
          ask: 'Your team plans to publish its safe-sleep survey results in a journal as new knowledge. What must happen first?',
          replies: [
            'Nothing; it is only a survey',
            'Ask the funder to approve the article',
            'Delete the data first',
            'Have an IRB review the plan, including how participants give informed consent',
          ],
          right: 3,
          why: 'Publishing to build general knowledge counts as research with people. An IRB reviews it before data are collected and decides how consent must be asked.',
        },
      },
      {
        code: {
          title: 'Email the results to the board chair',
          kind: 'write',
          prompt: 'Write a five-to-eight sentence email to the board chair: what the program did, what changed against the comparison, one limit, and what you ask for next year.',
          starter: 'Hi. The program went well. Thanks.',
          tests: [
            { name: 'Five to eight sentences', sentences: [5, 8] },
            { name: 'Gives at least two numbers', count: '\\d', min: 2 },
            { name: 'Mentions the comparison group', uses: 'compar', flags: 'i' },
            { name: 'Names a limit', uses: 'limit|caution|may not|might not|small|response rate|bias', flags: 'i' },
            { name: 'Makes a request for next year', uses: 'next year|ask|request|propose|recommend', flags: 'i' },
          ],
          hints: [
            'Open with the answer: "This year we reached 310 families and back sleeping rose…"',
            'Add the comparison: "…10 points more than in a similar neighborhood without the program."',
            'End with one limit and your ask: "Only 44% returned surveys, so… Next year we ask for…"',
          ],
          solution: 'Dear Ms. Reyes, this year the safe-sleep program reached 310 of our 400-family goal. Back sleeping rose from 60% to 80% among participants. A comparison neighborhood without the program rose 10 points, so our program added about 10 points. One limit: only 44% of families returned the follow-up survey, so results may look better than the truth. Next year we ask for funds to add home visits by a community health worker, which families said would help most.',
          review: 'The professor looks for the answer first, honest numbers with the comparison, a real limit and a clear ask.',
          after: 'That is a board-ready email. Short, honest and with a clear next step.',
        },
      },
      { say: 'This is a real profession. Health education specialists and community health workers do this work in health departments, hospitals and nonprofits.' },
      { say: 'Many health educators earn the CHES credential from a national board, NCHEC. Community health worker certification varies: check your state.' },
      {
        explain: {
          ask: 'Explain how you would report a program that missed its reach target, without hiding it and without exposing anyone.',
          look: ['objective', 'honest', 'limit', 'de-identify', 'small counts'],
          model: 'Report the number against the objective plainly, say why it fell short and what we will change. Use only de-identified data, combine or hide very small counts, and keep the raw data locked.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends unit three. In unit four you run a program of your own, start to finish, and leave with something to show.' },
    ],
    recap: [
      'Lead with the answer: what you did, what changed against the comparison, what you learned, limits and next steps.',
      'Report results against the objectives you set, including shortfalls.',
      'De-identify data and hide tiny counts; HIPAA protects health information held by clinics and health plans in the U.S.',
      'Research meant to publish general knowledge needs IRB review and informed consent.',
    ],
    words: [
      { term: 'de-identify', means: 'remove details, such as names and birth dates, that could show who a person is' },
      { term: 'small-cell suppression', means: 'hiding counts so small they could point to one person' },
      { term: 'HIPAA', means: 'the U.S. federal law that protects health information held by clinics, health plans and their partners' },
      { term: 'IRB', means: 'institutional review board: an ethics committee that reviews research with people' },
      { term: 'CHES', means: 'Certified Health Education Specialist, a national credential from NCHEC' },
    ],
    homework: {
      deed: 'Turn a real public health report into a five-sentence board email',
      how: '1. Find a short real program evaluation or report, for example on your state health department’s site or in CDC’s MMWR. 2. Note what was done, what changed, and any comparison. 3. Find one limit the authors admit. 4. Write a five-sentence email to an imagined board chair in the shape from today. 5. Save the email with a link to the source.',
      link: 'https://www.cdc.gov/mmwr/index.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'ph304-13',
    title: 'Project: plan your own behavior change program',
    minutes: 14,
    goals: [
      'Choose one safe habit of your own and diagnose it with the models',
      'Write a measurable objective and a one-page logic model for it',
      'Set up a tracking log and take a baseline week',
    ],
    steps: [
      {
        say: 'Unit four is yours. You will run a real program for four weeks, with one participant: you. Professionals pilot this way all the time.',
        board: {
          title: 'PH 304 · Lesson 13: Plan your program',
          lines: [
            '13. Plan: habit, diagnosis, objective, logic model',
            '14. Do: launch it and track it every day',
            '15. Check and improve: read the data, change one thing',
            '16. Finish and show: a one-page report',
          ],
        },
      },
      { say: 'Each lesson’s homework is that step, done in real life. At the end you will have a report you can show in a portfolio or an interview.' },
      {
        say: 'First, choose the habit. Keep it small, safe and countable. These are good ones to choose from.',
        board: {
          title: 'Good habits to choose from',
          lines: [
            'Sleep: a set bedtime, or phone off 30 minutes before',
            'Movement: daily steps, or a 10-minute walk after lunch',
            'Food and drink: water, or fruit and vegetables a day',
            'Screens: social media minutes, from your phone’s report',
            'Stress: five minutes of breathing or a short journal',
          ],
        },
      },
      { say: 'Stay within your fitness. No crash diets or fasting. If you have a health condition or take medicine, ask your doctor before a big change.' },
      {
        check: {
          ask: 'Which is the best habit for a four-week personal program?',
          replies: [
            'Walk 10 minutes after lunch on weekdays, tracked with my phone',
            'Get healthy',
            'Lose 20 pounds in a month',
            'Never eat sugar again',
          ],
          right: 0,
          why: 'It is small, safe and easy to count. "Get healthy" cannot be measured, and the other two are extreme and likely to fail or harm.',
        },
      },
      { say: 'Next, diagnose yourself with the five moves from Lesson 5. Be as honest with yourself as you would want a client to be with you.' },
      { say: 'Name your barriers, your stage and one ring around you. If friends stay up late, that is your interpersonal ring, and the plan must deal with it.' },
      {
        say: 'Then choose your tools. These behavior change techniques have good evidence behind them, and each one maps to something you already know.',
        board: {
          title: 'Behavior change techniques',
          lines: [
            'Self-monitoring: log it every day',
            'If-then plan: "When I finish lunch, I will walk"',
            'Change the setting: water bottle on the desk',
            'Cues and reminders: a phone alarm',
            'Support: tell one person, or do it together',
          ],
        },
      },
      { say: 'The if-then plan, or implementation intention, is the one most people skip. Tie the new habit to something you already do every day.' },
      {
        check: {
          ask: 'Which is a real if-then plan?',
          replies: [
            'I will try to drink more water',
            'Water is important for health',
            'When I sit down at my desk in the morning, I will fill my bottle and drink half of it',
            'I should probably hydrate',
          ],
          right: 2,
          why: 'It names the moment (sitting down at the desk) and the exact action. The others are wishes with no time, place or cue.',
        },
      },
      { say: 'Pick two or three techniques, not all five. A plan you can keep beats a perfect plan you drop by Wednesday.' },
      {
        say: 'Be patient. In one well-known study, new habits took a median of 66 days to feel automatic, with a huge range. Four weeks is a strong start.',
      },
      {
        say: 'Before you change anything, you need a starting point. That is your baseline week, and it works the same way as a program baseline.',
        board: {
          title: 'Your baseline week',
          lines: [
            'Track the habit for 7 days before you change anything',
            'Same measure you will use later, same time each day',
            'Average the 7 days: that is your baseline',
            'Then write the objective: from baseline to target',
          ],
        },
      },
      {
        solve: {
          title: 'A baseline average',
          prompt: 'Your phone shows these daily steps for your baseline week: 5,200, 6,100, 4,800, 7,300, 5,600, 9,000 and 4,400. What is your baseline average, to the nearest whole step?',
          answer: 6057,
          tolerance: 1,
          unit: 'steps',
          hints: [
            'Add all seven days, then divide by 7.',
            'The total is 42,400. 42,400 ÷ 7 = ?',
          ],
          solution: '5,200 + 6,100 + 4,800 + 7,300 + 5,600 + 9,000 + 4,400 = 42,400. 42,400 ÷ 7 = 6,057.1, about 6,057 steps a day.',
          after: 'Notice how much the days vary. That is why you average a whole week.',
        },
      },
      {
        lab: {
          title: 'Laying out your logic model',
          at: 0,
          intro: 'Come to the demonstration table. The logic model cards are out. Lay out a program for yourself, the way you did for the safe-sleep program.',
          steps: [
            {
              do: 'Place the inputs card',
              see: 'You write: my time, 10 minutes a day; my phone’s step counter; a pair of shoes at work; one friend to check in with.',
            },
            {
              do: 'Place the activities and outputs',
              see: 'Activity: a walk after lunch on weekdays, with an alarm at 12:45. Output: the number of days walked, from the log.',
            },
            {
              do: 'Place the outcome card',
              ask: 'Which is the right outcome for this program?',
              replies: [
                'Number of alarms set',
                'Average daily steps rise from about 6,000 to 7,500 by the end of week 4',
                'Live to 100',
              ],
              right: 1,
              why: 'It is a change in behavior with a start, a target and a date. Alarms are a process measure, and living to 100 is far beyond what four weeks can show.',
            },
            {
              do: 'Read the arrows aloud',
              see: 'If the alarm rings and the shoes are there, then I walk. If I walk most days, then my average rises. Each step is small and believable.',
            },
          ],
          record: 'In your own words: which arrow in your own model is the weakest, and what could hold it up?',
          after: 'That is a complete plan on one page. Most real programs are not planned this clearly.',
        },
      },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write your plan in 60 to 160 words: the habit, your main barrier, your if-then plan, how you will track it, and your objective with a baseline, a target and a date.',
          starter: 'I will try to be healthier.',
          tests: [
            { name: 'Between 60 and 160 words', words: [60, 160] },
            { name: 'Names a barrier', uses: 'barrier|get in the way|hard|because', flags: 'i' },
            { name: 'Has an if-then plan', uses: '\\b(if|when)\\b[^.]*\\b(then|I will)\\b', flags: 'i' },
            { name: 'Says how you will track it', uses: 'log|track|record|app|count', flags: 'i' },
            { name: 'Mentions the baseline', uses: 'baseline', flags: 'i' },
            { name: 'Gives a date or a week', uses: 'by\\s+\\w+|week\\s*\\d', flags: 'i' },
          ],
          hints: [
            'Start with the habit and why: "My habit is a walk after lunch because…"',
            'Add your if-then plan: "When I finish lunch, I will walk for 10 minutes."',
            'Finish with: "I will track it in my phone log. My baseline is… and my target is… by…"',
          ],
          solution: 'My habit is a 10-minute walk after lunch on weekdays. My main barrier is that I go straight back to my desk because I feel behind on work. My if-then plan: when I finish lunch, I will put on the shoes I keep under my desk and walk around the block. I will set an alarm for 12:45, tell my friend Sam, and log each walk in a notes file. I will track my daily steps with my phone. My baseline is about 6,000 steps a day, and my objective is an average of 7,500 steps a day by the end of week 4.',
          review: 'The professor looks for a small, safe habit, an honest barrier, a real if-then plan tied to an existing routine, and a measurable objective.',
          after: 'That is a plan you can actually carry out. Now take your baseline week.',
        },
      },
      {
        note: {
          prompt: 'Write your habit, your stage of change, and the one ring around you that will make it hardest.',
          example: 'Bedtime by 11. Preparation: I have tried and want to start. Hardest ring: my roommates watch shows until 1 a.m.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework is the plan, written, and the first days of your baseline log. Do not change the habit yet. Just watch it.' },
      { say: 'Watching alone may nudge the habit a little. That is normal. Note it, and keep the same measure all the way through.' },
    ],
    recap: [
      'Choose one small, safe, countable habit; stay within your fitness and ask a doctor first if you have a condition.',
      'Diagnose yourself with the five moves, then pick techniques: self-monitoring, an if-then plan, setting, cues and support.',
      'Track a baseline week before changing anything, and average it.',
      'Write the objective from baseline to target with a date, and lay out a one-page logic model.',
    ],
    words: [
      { term: 'pilot', means: 'a small first run of a program to learn before doing it bigger' },
      { term: 'self-monitoring', means: 'keeping a regular record of your own behavior' },
      { term: 'implementation intention', means: 'an if-then plan that ties a new habit to a set time, place or routine' },
      { term: 'behavior change technique', means: 'a specific, tested method for changing behavior, such as a reminder or a log' },
    ],
    homework: {
      deed: 'Write your program plan and start your baseline log',
      how: '1. Pick one small, safe habit from the board. 2. On one page write your five-move diagnosis, your if-then plan and your logic model. 3. Make a log: a paper chart, a notes file or a spreadsheet with a row for each day. 4. Record the habit today without changing it, and keep going for 7 days. 5. After 7 days, average it and write your objective.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'ph304-14',
    title: 'Project: launch it and track it',
    minutes: 13,
    goals: [
      'Launch your program with cues, setting changes and support in place',
      'Keep a process log and work out your adherence',
      'Plan for slips with coping plans instead of starting over',
    ],
    steps: [
      {
        say: 'Your baseline week is done and your objective is written. Today you launch, and you learn to track the program, not just the result.',
        board: {
          title: 'PH 304 · Lesson 14: Launch and track',
          lines: [
            'Set the stage before day one',
            'Two logs: did I do it, and how much?',
            'Adherence: the process measure',
            'Slips happen; plan for them',
          ],
        },
      },
      { say: 'Before day one, set the stage. Put the cue in place, change the setting, and tell your support person the start date.' },
      { say: 'Shoes under the desk. Water bottle filled the night before. Phone charging outside the bedroom. Make the healthy choice the easy one.' },
      { say: 'Keep the log where you will see it: on your phone’s home screen, or a paper chart on the fridge. A log you have to hunt for gets skipped.' },
      {
        say: 'Keep two kinds of record, just as a real program does. One for the work, one for the result.',
        board: {
          title: 'Two logs',
          lines: [
            'Process: did I do the planned action today? Yes or no',
            'Outcome: the measure itself, such as steps or bedtime',
            'Notes: what helped or got in the way, one line',
            'Same time every day, even on bad days',
          ],
        },
      },
      { say: 'The notes line is your listening session with yourself. In Lesson 15, those notes will tell you why the numbers moved, or did not.' },
      {
        check: {
          ask: 'You walked every day, but your step average barely rose. What do the two logs let you see?',
          replies: [
            'That the program is a failure',
            'That the logs are wrong',
            'That walking does not count',
            'The plan was carried out, so the action may be too small to move the average',
          ],
          right: 3,
          why: 'High adherence with little change points to the dose: a 10-minute walk may add too few steps. Without the process log you could not tell that from not doing it.',
        },
      },
      {
        say: 'Adherence is your process measure: the share of planned days on which you did the action.',
        board: {
          title: 'Adherence',
          lines: [
            'Adherence = days done ÷ days planned × 100',
            'Low adherence: fix the barrier or the cue',
            'High adherence, little change: raise the dose',
            'Write it in your log every week',
          ],
        },
      },
      {
        solve: {
          title: 'Your adherence',
          prompt: 'Your plan called for the walk on 14 days in the first two weeks. Your log shows you did it on 11 of them. What is your adherence, to the nearest tenth of a percent?',
          answer: 78.6,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'Adherence = days done ÷ days planned × 100.',
            '11 ÷ 14 = 0.7857…',
          ],
          solution: '11 ÷ 14 = 0.7857, and 0.7857 × 100 = 78.6%. Then read your notes for the three missed days to find out what got in the way.',
          after: 'Almost four days in five. That is a good start for a new habit.',
        },
      },
      { say: 'Now the slips. You will miss a day. Everyone does. In the habit study I mentioned, missing a single day did not undo progress.' },
      { say: 'What hurts is the story after: "I blew it, so why bother?" A slip, or lapse, is one day. A relapse is giving up. Do not let one become the other.' },
      {
        say: 'So plan for the slip before it happens. A coping plan is an if-then plan for an obstacle.',
        board: {
          title: 'Coping plans',
          lines: [
            'If it rains at lunch, then I walk the stairs inside',
            'If I miss a day, then I walk the very next day',
            'If friends are up late, then I wear earplugs at 11',
            'Write two for your own program',
          ],
        },
      },
      {
        check: {
          ask: 'You miss three days in a row during a busy week. What is the best next step?',
          replies: [
            'Start the whole program over from day one',
            'Quit; it is not working',
            'Restart the next day, note what got in the way, and add a coping plan for busy weeks',
            'Make the target much bigger to catch up',
          ],
          right: 2,
          why: 'Treat the slip as data. Restart at once, write down the cause, and plan for it next time. Catching up with a bigger target usually leads to another slip.',
        },
      },
      {
        explain: {
          ask: 'Explain the difference between your process log and your outcome log, and what each one would tell you if the numbers did not move.',
          look: ['process', 'outcome', 'adherence', 'dose', 'barrier'],
          model: 'The process log shows whether I did the planned action. The outcome log shows whether the measure changed. If adherence was low, the barrier or cue needs work. If it was high, the dose may be too small.',
        },
      },
      { pause: PAUSE },
      { say: 'One more thing. Do not judge the program on day three. Early days are noisy. Keep logging and wait for the data.' },
      { say: 'Your homework: launch, log every day, and write two coping plans. In Lesson 15 we read your data together.' },
    ],
    recap: [
      'Before day one, set the cue, change the setting and tell your support person.',
      'Keep a process log (did I do it?), an outcome log (the measure) and a one-line note each day.',
      'Adherence = days done ÷ days planned × 100. Low adherence: fix the barrier; high with no change: raise the dose.',
      'A slip is one day. Plan for it with coping plans and restart the next day.',
    ],
    words: [
      { term: 'adherence', means: 'the share of planned times a person actually did the planned action' },
      { term: 'dose', means: 'how much of an action a program delivers, such as minutes walked a day' },
      { term: 'coping plan', means: 'an if-then plan for getting past a known obstacle' },
      { term: 'lapse', means: 'a short slip back into an old habit, as opposed to giving up' },
    ],
    homework: {
      deed: 'Launch your program, log three days and write two coping plans',
      how: '1. Set up your cue, your setting change and your support person. 2. Start the program and fill in the process log, the outcome log and a one-line note each day. 3. Write two coping plans for the obstacles you expect most. 4. After three days, write a short note on what has helped and what has got in the way. 5. Keep logging every day until Lesson 15.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'ph304-15',
    title: 'Project: check your data and improve it',
    minutes: 13,
    goals: [
      'Chart your logs and compare them with your baseline',
      'Read your results with the limits of one-person data in mind',
      'Run one Plan-Do-Study-Act cycle to improve the program',
    ],
    steps: [
      {
        say: 'You have two weeks of logs. Today you read them like an evaluator, and then you make the program better, on purpose.',
        board: {
          title: 'PH 304 · Lesson 15: Check and improve',
          lines: [
            'Chart it: one point a day',
            'Compare with the baseline',
            'Know the limits of one person',
            'One change, tested: Plan-Do-Study-Act',
          ],
        },
      },
      { say: 'First, chart it. A simple line chart, one point a day, with a flat line at your baseline. A spreadsheet will draw it in a minute.' },
      { say: 'Look at the shape before the average. Is it rising, flat, or up and down with the days of the week?' },
      { say: 'Then read the notes beside the low days. The numbers say when the habit slipped. The notes say why.' },
      {
        lab: {
          title: 'Reading your chart',
          at: 0,
          intro: 'Come to the demonstration table. I have pinned up a sample two-week chart from last year’s student. Read it the way you will read yours.',
          steps: [
            {
              do: 'Look at the weekdays',
              see: 'On most weekdays the line sits well above the baseline line: 7,500 to 8,500 steps. The lunch walk is clearly happening.',
            },
            {
              do: 'Look at the weekends',
              see: 'On Saturdays and Sundays the line drops to near baseline, around 5,500. The notes say: "No lunch break routine at home."',
            },
            {
              do: 'Diagnose the pattern',
              ask: 'What does the pattern tell you?',
              replies: [
                'The program does not work',
                'The cue is tied to the workday, so weekends need their own if-then plan',
                'The step counter is broken on weekends',
              ],
              right: 1,
              why: 'The habit lives where its cue lives. On weekends the cue is gone, so the action goes too. A weekend plan, such as a walk after breakfast, fills the gap.',
            },
            {
              do: 'Check the notes for the low weekday',
              see: 'One Wednesday dips to 4,900. The note says: "Rain, and a lunch meeting." The coping plan was the stairs, but there was no time.',
            },
          ],
          record: 'In your own words: what did the daily chart show that a single two-week average would have hidden?',
          after: 'Averages hide patterns. Charts and notes show them. That is the same lesson as the county map, at the size of one person.',
        },
      },
      {
        say: 'Then compare with the baseline, both ways, as you learned in Lesson 8: the change itself, and the change relative to the start.',
        board: {
          title: 'Compare with the baseline',
          lines: [
            'Change = recent average − baseline average',
            'Relative change = change ÷ baseline × 100',
            'Progress to target = change ÷ planned change',
          ],
        },
      },
      {
        solve: {
          title: 'Change from baseline',
          prompt: 'Your baseline average was 6,057 steps a day. Your average for week 2 is 7,420. By what percent has it risen relative to the baseline, to the nearest tenth?',
          answer: 22.5,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'The change is 7,420 − 6,057.',
            '1,363 ÷ 6,057 = 0.225…',
          ],
          solution: 'Change: 7,420 − 6,057 = 1,363 steps. Relative change: 1,363 ÷ 6,057 = 0.2250, about 22.5%. That is real progress toward a target of 7,500.',
        },
      },
      {
        say: 'Now be honest about limits. One person over a few weeks is not a study. Other things change too, just like the before-and-after trap in Lesson 4.',
        board: {
          title: 'Limits of one-person data',
          lines: [
            'Weather, season, a busy week, an illness',
            'The novelty effect: new things feel easy at first',
            'You are watching yourself, which changes behavior',
            'So: say "my steps rose," not "this works for everyone"',
          ],
        },
      },
      {
        check: {
          ask: 'Your steps rose in week 2, and it was also the first sunny week of spring. What is the honest conclusion?',
          replies: [
            'The program alone caused all of the rise',
            'The weather explains all of it',
            'Nothing can be learned',
            'Steps rose; the program likely helped, but the weather may account for part of it',
          ],
          right: 3,
          why: 'With one person and no comparison, you cannot separate the two. Say what you saw, name the other cause, and keep watching as the weather changes.',
        },
      },
      {
        say: 'Now improve. Quality improvement teams in health care use a simple cycle called Plan-Do-Study-Act, or PDSA.',
        board: {
          title: 'Plan-Do-Study-Act',
          lines: [
            'Plan: one change, and what you predict will happen',
            'Do: try it for a few days',
            'Study: compare the result with your prediction',
            'Act: keep it, adjust it, or drop it',
          ],
        },
      },
      { say: 'You already know the logic: it is the if-then test of your logic model, run as a small experiment.' },
      { say: 'Change only one thing at a time. If you add a weekend walk and a new alarm and a friend all at once, you will not know which one worked.' },
      {
        check: {
          ask: 'Your weekday adherence is 90%, but weekends are near baseline. What is the best PDSA change?',
          replies: [
            'Add a weekend if-then plan, predict weekend steps will rise, and test it for two weekends',
            'Double the weekday walk',
            'Change the habit to something else',
            'Stop tracking weekends',
          ],
          right: 0,
          why: 'It targets the gap the data showed, changes one thing, and makes a prediction you can check. The others ignore the pattern or hide it.',
        },
      },
      { say: 'You may also ask one person to look at your chart and your plan. Ask, "What do you notice?" Fresh eyes see patterns you have stopped seeing.' },
      {
        note: {
          prompt: 'Write your PDSA cycle: the one change, your prediction, how you will test it, and how you will decide to keep it.',
          example: 'Plan: a walk after Saturday and Sunday breakfast. Predict: weekend steps over 7,000. Do: two weekends. Act: keep it if both weekends beat 7,000.',
        },
      },
      { pause: PAUSE },
      { say: 'Keep logging the same way while you test the change, so the new days can be compared fairly with the old ones.' },
      { say: 'Next time is the last lesson: you finish the program, write it up on one page, and learn to talk about it.' },
    ],
    recap: [
      'Chart your daily data against the baseline; look at the shape before the average.',
      'Report the change and the relative change, and how far you are toward the target.',
      'One person over a few weeks has limits: weather, novelty and being watched. Say what you saw, not that it works for all.',
      'Improve with Plan-Do-Study-Act: one change, a prediction, a test and a decision.',
    ],
    words: [
      { term: 'line chart', means: 'a chart that shows a measure day by day, joined by a line' },
      { term: 'novelty effect', means: 'the boost people often get from something new, which fades with time' },
      { term: 'PDSA cycle', means: 'Plan-Do-Study-Act: a small, tested change used in quality improvement' },
      { term: 'quality improvement', means: 'steady, measured changes to make a program or service work better' },
    ],
    homework: {
      deed: 'Chart your two weeks and write one Plan-Do-Study-Act cycle',
      how: '1. Put your daily outcome log into a spreadsheet and make a line chart with a baseline line. 2. Work out your adherence, the change and the relative change from baseline. 3. Read your notes and name one pattern. 4. Write one PDSA cycle with one change and a prediction, and start it. 5. Save the chart and the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'ph304-16',
    title: 'Project: finish, show it and what comes next',
    minutes: 14,
    goals: [
      'Judge your program against its objective and write a one-page report',
      'Describe the project on a résumé and in an interview',
      'Name your next steps in health promotion',
    ],
    steps: [
      {
        say: 'This is the last lesson of PH 304. Your four weeks are done. Today you judge the program, write it up, and learn to talk about it.',
        board: {
          title: 'PH 304 · Lesson 16: Finish and show',
          lines: [
            'Did you meet the objective?',
            'A one-page report',
            'A résumé line and an interview story',
            'What to learn next',
          ],
        },
      },
      { say: 'Go back to the objective you wrote in Lesson 13. That sentence is your yardstick. Judge the program by it, not by how you feel.' },
      {
        solve: {
          title: 'Against the objective',
          prompt: 'Your objective was an average of 7,500 steps a day in week 4. Your week 4 average was 7,780. What percent of the target did you reach, to the nearest tenth?',
          answer: 103.7,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'Percent of target = result ÷ target × 100.',
            '7,780 ÷ 7,500 = 1.0373…',
          ],
          solution: '7,780 ÷ 7,500 = 1.0373, and 1.0373 × 100 = 103.7%. The objective was met, with a little to spare. Say it plainly in the report.',
          after: 'Met. And if you had not met it, the report would be just as valuable.',
        },
      },
      {
        say: 'Your report uses the same shape as the board email in Lesson 12. One page. A chart. Plain words.',
        board: {
          title: 'Your one-page report',
          lines: [
            'Need and diagnosis: the habit, barriers, stage, rings',
            'Plan: objective, logic model, techniques used',
            'Process: adherence; what you changed with PDSA',
            'Outcome: baseline vs. week 4, with the chart',
            'Limits and next steps',
          ],
        },
      },
      { say: 'Keep it honest. If the weekend plan did not work, say so, and say what you would try next. That is what makes it credible.' },
      {
        check: {
          ask: 'Which sentence belongs in the limits section of your report?',
          replies: [
            'This program will work for anyone',
            'With one participant and no comparison, the spring weather may explain part of the rise',
            'I worked very hard',
            'Walking is good for you',
          ],
          right: 1,
          why: 'A limit names what could make the result look better or worse than the truth. The first overclaims, and the last two are not about the data.',
        },
      },
      {
        say: 'Now, how to name it. On a résumé, start with an action verb, say what you did with the tools of the field, and give a number.',
        board: {
          title: 'On a résumé',
          lines: [
            'Designed and ran a 4-week behavior change pilot',
            'using a logic model, SMART objective and daily logs;',
            'raised average daily steps 28% over baseline',
            'and improved it with a Plan-Do-Study-Act cycle',
          ],
        },
      },
      { say: 'Check the numbers you put on a résumé. From 6,057 to 7,780 is a rise of 1,723 steps, which is about 28% of the baseline.' },
      {
        say: 'In an interview, tell it as a short story: the situation, the task, what you did, and the result. Many interviewers call this STAR.',
        board: {
          title: 'The interview story (STAR)',
          lines: [
            'Situation: I wanted a habit I kept dropping',
            'Task: design and test a program, using real methods',
            'Action: baseline, if-then plan, logs, one PDSA change',
            'Result: objective met; weekends were the lesson',
          ],
        },
      },
      {
        code: {
          title: 'Write your résumé line and your summary',
          kind: 'write',
          prompt: 'Write two to four sentences for a portfolio: what you designed, the methods you used, the result with a number, and one thing you learned.',
          starter: 'I did a health project.',
          tests: [
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: 'Starts with an action verb', uses: '^\\s*(Designed|Planned|Ran|Led|Created|Built|Developed|Tested)', flags: 'i' },
            { name: 'Names at least two methods', count: 'logic model|objective|baseline|log|PDSA|Plan-Do-Study-Act|if-then', min: 2, flags: 'i' },
            { name: 'Gives a number', uses: '\\d' },
            { name: 'Says what you learned', uses: 'learn|found|discovered|showed', flags: 'i' },
          ],
          hints: [
            'Start with a verb: "Designed and ran a four-week…"',
            'Name your methods, such as a baseline week, an objective and daily logs, then give the result with a number.',
            'End with: "I learned that…"',
          ],
          solution: 'Designed and ran a four-week behavior change pilot on daily walking, using a baseline week, a measurable objective, a logic model and daily process and outcome logs. Average steps rose from 6,057 to 7,780 a day, meeting the target of 7,500. I learned that a habit depends on its cue: weekends needed their own plan, which I tested with a Plan-Do-Study-Act cycle.',
          review: 'The professor looks for an action verb, the real methods of the field, an honest number and a genuine lesson.',
          after: 'That is a portfolio entry you can stand behind in any interview.',
        },
      },
      { say: 'Where next? If you liked this, there is a real career here: health education specialist, community health worker, program coordinator.' },
      {
        say: 'Here is what to learn next, and the credentials people in the field hold.',
        board: {
          title: 'What to learn next',
          lines: [
            'Epidemiology (PH 301) and program evaluation',
            'Motivational interviewing: a counseling style',
            'CHES: the health education credential, from NCHEC',
            'Community health worker training: check your state',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks, "Tell me about a program you ran." Which answer is strongest?',
          replies: [
            '"I did a health project for a class. It went well."',
            '"I like helping people be healthy."',
            '"I read a lot about behavior change."',
            '"I ran a four-week pilot from a baseline, met my target and fixed a gap with PDSA."',
          ],
          right: 3,
          why: 'It follows STAR in one breath: what you did, with the field’s methods, an honest number and what you improved. The others give the interviewer nothing to check.',
        },
      },
      { say: 'Many health educators learn motivational interviewing in short workshops. It turns the open questions you practiced into a real skill.' },
      { say: 'And keep the habit going. Four weeks is a start, not the finish line. Keep a light log for another month, and watch it become automatic.' },
      {
        note: {
          prompt: 'Write the one thing from this class you will use first, at work or in your own life, and when you will use it.',
          example: 'The five moves. Next week at the clinic I will ask "What gets in the way?" before I hand anyone a leaflet.',
        },
      },
      { pause: PAUSE },
      { say: 'That is PH 304. Understand the person, plan on one page, speak plainly, measure honestly, and improve. Thank you. Go and help people change.' },
    ],
    recap: [
      'Judge the program against the objective you wrote: result ÷ target × 100.',
      'A one-page report: need, plan, process, outcome with a chart, limits and next steps.',
      'A résumé line starts with an action verb, names the methods and gives an honest number; an interview story follows STAR.',
      'Next steps: evaluation, motivational interviewing, and the CHES or community health worker paths.',
    ],
    words: [
      { term: 'one-page report', means: 'a short summary of a program’s need, plan, process, outcome and limits' },
      { term: 'STAR', means: 'situation, task, action, result: a way to tell a work story in an interview' },
      { term: 'motivational interviewing', means: 'a counseling style that helps people find their own reasons to change' },
      { term: 'health education specialist', means: 'a professional who plans, runs and evaluates health promotion programs' },
    ],
    homework: {
      deed: 'Finish your one-page program report and share it with one person',
      how: '1. Average your last week and compare it with your baseline and your objective. 2. Write a one-page report in the five parts on the board, with your chart. 3. Write your résumé line and a short STAR story. 4. Share the report with one person you trust and ask what they would want to know more about. 5. Save the report in your portfolio.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A man agrees that diabetes is serious and that screening helps, but says the clinic’s hours and a long wait put him off. Which Health Belief Model part is that?',
    replies: ['Low severity', 'A barrier', 'A cue to action', 'High susceptibility'],
    right: 1,
    why: 'He believes the benefit and severity are real. The hours and wait are barriers, which the program can change.',
  },
  {
    ask: 'A woman who smokes says she is not planning to quit, ever. Which stage is she in, and what suits her best?',
    replies: [
      'Action: celebrate her progress',
      'Maintenance: help her avoid relapse',
      'Preparation: give her a quit date',
      'Precontemplation: respect her, share information gently and keep the door open',
    ],
    right: 3,
    why: 'She is not thinking about changing, which is precontemplation. Pressure usually backfires; respect, gentle information and an open door work better.',
  },
  {
    ask: 'Why does the social ecological model matter for a program on teen vaping?',
    replies: [
      'It shows that only the teen’s knowledge matters',
      'It says the teen alone is to blame',
      'It shows that friends, shops, schools and laws also hold the habit in place',
      'It tells you how many teens vape',
    ],
    right: 2,
    why: 'The model shows layers around a person. A program that works on several of them, such as stores that sell to minors and school rules, can do more than a lecture alone.',
  },
  {
    ask: 'In a logic model, which one is an output rather than an outcome?',
    replies: [
      'Fewer babies die from unsafe sleep',
      'More parents place babies on their backs',
      'Parents understand safe sleep after class',
      '180 families attended a safe-sleep class',
    ],
    right: 3,
    why: 'Outputs count what the program did, such as families who attended. Knowledge and behavior changes are outcomes, and fewer deaths is the long-term impact.',
  },
  {
    ask: 'Which objective can an evaluator check?',
    replies: [
      'Raise walking among adults at the center from 35% to 50% by December',
      'Improve community fitness',
      'Offer walking events',
      'Encourage healthy habits among adults',
    ],
    right: 0,
    why: 'It names the group, the measure, the starting point, the target and the date. The others have no number or deadline to check.',
  },
  {
    ask: 'A pharmacy leaflet reads at grade 14. Which change helps most for the general public?',
    replies: [
      'Make the type bigger and leave the words',
      'Use long sentences so each idea is complete',
      'Add more technical terms to be exact',
      'Use shorter sentences and common words, and put the action first',
    ],
    right: 3,
    why: 'Bigger type does not change the reading level. Short sentences, plain words and the action first lower it without dropping the facts.',
  },
  {
    ask: 'A nurse asks a patient, "Can you tell me how you will take this medicine at home?" What is she doing, and why?',
    replies: [
      'Teach-back, to check that her explanation was clear',
      'Testing his memory, to catch him out',
      'Teach-back, to shift the blame for confusion onto him',
      'A baseline survey for the clinic',
    ],
    right: 0,
    why: 'Teach-back asks a person to say it in their own words. It puts the burden of clarity on the explainer and shows what the person really understood.',
  },
  {
    ask: 'A program reports: "We held 40 classes and gave out 900 pamphlets." What does this tell you?',
    replies: [
      'That behavior changed',
      'That health improved',
      'What the program did, which is process, not whether it worked',
      'That the program beat the comparison group',
    ],
    right: 2,
    why: 'Classes and pamphlets are outputs and process measures. They show activity but say nothing yet about changes in the people.',
  },
  {
    ask: 'A program group rises from 50% to 70% on a healthy habit. A comparison group rises from 50% to 60%. How much did the program add?',
    replies: ['20 percentage points', '10 percentage points', '30 percentage points', '0 percentage points'],
    right: 1,
    why: 'The program group changed by 20 points and the comparison group by 10 on its own. The extra change is 20 − 10 = 10 points.',
  },
  {
    ask: 'Why is a comparison group useful when judging a program?',
    replies: [
      'It makes the program cheaper',
      'It shows what would have happened anyway, so the extra effect can be seen',
      'It guarantees that every participant improves',
      'It replaces the need for a baseline',
    ],
    right: 1,
    why: 'Other things change over time. A comparison group shows how much change came without the program, so you can credit the program only with the extra.',
  },
  {
    ask: 'A woman says: "Nobody in my family had colon cancer, and the prep sounds awful." Which two Health Belief Model parts are weak?',
    replies: [
      'Perceived susceptibility, and a barrier',
      'Severity and self-efficacy',
      'Benefits and cue to action',
      'Self-efficacy and benefits',
    ],
    right: 0,
    why: '"Nobody in my family had it" means she thinks it will not happen to her: low susceptibility. The prep is a barrier, and a home FIT test removes it.',
  },
  {
    ask: 'A plan says "raise screening by 20%" and the baseline is 40%. What is the best way to fix the objective?',
    replies: [
      'Leave it; everyone knows what it means',
      'Write the target number itself, such as "from 40% to 48%", with a date',
      'Remove the number',
      'Change it to "improve screening"',
    ],
    right: 1,
    why: 'A 20% relative rise is 48%; a 20-point rise is 60%. Writing the target number and a date ends the confusion.',
  },
  {
    ask: 'Which survey question is double-barreled?',
    replies: [
      'In the past 7 days, on how many days did you walk for 30 minutes?',
      'Last night, in what position did you put your baby to sleep?',
      'Do you get enough sleep and exercise?',
      'Have you had a flu shot since last August?',
    ],
    right: 2,
    why: 'It asks two things at once, so a person who sleeps well but never exercises cannot answer. Split it into two questions with clear time frames.',
  },
  {
    ask: 'Which is the clearest, most honest way to give a risk to the public?',
    replies: [
      '"This cuts your risk in half."',
      '"Relative risk reduction: 50%."',
      '"It is very effective."',
      '"Without it, about 4 out of 1,000 people get sick; with it, about 2 out of 1,000."',
    ],
    right: 3,
    why: 'Natural frequencies with the same base show both the size of the risk and the size of the change. "Cut in half" alone hides how small the risk was.',
  },
  {
    ask: 'A county of 150,000 people had 30 deaths from a cause last year. What is the rate per 100,000?',
    replies: ['30', '20', '45', '5'],
    right: 1,
    why: '30 ÷ 150,000 × 100,000 = 20 per 100,000. Rates let you compare places of different sizes.',
  },
  {
    ask: 'A clinic manager wants to raise cancer screening and asks what to try first. Where should you look?',
    replies: [
      'A new idea from a brainstorm',
      'Whatever a nearby clinic did last year',
      'The Community Guide’s recommended interventions, such as reminders and mailed home tests',
      'A celebrity ad campaign',
    ],
    right: 2,
    why: 'The Community Guide reviews the evidence and marks what is recommended. Start with proven programs, then adapt the surface to your clinic.',
  },
  {
    ask: 'To save money, a team proposes dropping the follow-up for abnormal results from a mailed home-test program. Why is that a mistake?',
    replies: [
      'The follow-up is a core element: without a colonoscopy, a positive test helps no one',
      'Follow-up is only paperwork',
      'It would raise the screening rate too much',
      'There is no mistake',
    ],
    right: 0,
    why: 'Core elements are what make a program work and keep it safe. Adapt language and wording, but never cut the step that gets people to care.',
  },
  {
    ask: 'A health department needs a flu-shot poster in Spanish. What is the right way?',
    replies: [
      'Run it through a free translation app',
      'Use a qualified translator, then have residents from the audience review and pretest it',
      'Print it in English only',
      'Translate only the headline',
    ],
    right: 1,
    why: 'Health words translate badly by machine. The National CLAS Standards call for qualified language help, and pretesting with the audience catches the rest.',
  },
  {
    ask: 'A program report would show that 2 people in one small town took part. What should you do?',
    replies: [
      'Publish it; numbers are numbers',
      'Add their names for clarity',
      'Round it up to 10',
      'Combine the town with others or suppress the count, following your agency’s rule',
    ],
    right: 3,
    why: 'Very small counts in small places can identify people. De-identify, and combine or hide tiny cells to protect participants.',
  },
  {
    ask: 'In a personal program, you did the planned walk on 13 of 14 days, but your step average barely rose. What does that suggest?',
    replies: [
      'The plan was carried out, so the dose may be too small',
      'You did not really walk',
      'Tracking does not work',
      'Adherence was low',
    ],
    right: 0,
    why: 'Adherence was high (13 of 14 is about 93%), so the action happened. If the outcome did not move, the action may be too small; raise the dose with a PDSA cycle.',
  },
];
