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
];
