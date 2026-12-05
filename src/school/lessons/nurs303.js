// NURS 303 — Mental Health Nursing. Professor Meera Tiwari, the Nursing Ward
// (the Teaching Infirmary at Heartsease). Therapeutic communication; depression,
// anxiety and bipolar disorder; psychosis, substance use and crisis; suicide risk
// and safe de-escalation — the nursing care of people with mental illness, as it
// is practiced in the U.S. today. Its stations: 0 the demonstration table, 1 the
// patient bed (Mr. Alder, the mannequin: the talks about burden, voices and
// suicide), 2 the medication cart (Caleb: a lithium level). Medicines and ranges
// here teach the idea; a nurse always follows the order, a drug reference and the
// hospital’s policy, and laws on holds and restraint differ by state. The shape
// of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'nurs303-1',
    title: 'Therapeutic communication',
    minutes: 13,
    goals: [
      'Tell a therapeutic relationship from a friendship, and name its phases',
      'Use listening, reflection and open questions, and avoid the blockers',
      'Respond to a patient’s hard words without arguing or false comfort',
    ],
    steps: [
      {
        say: 'Welcome back to the Nursing Ward. In mental health nursing, your voice is the main tool you carry. Today you learn how to use it on purpose.',
        board: {
          title: 'NURS 303 · Lesson 1: Therapeutic communication',
          lines: [
            'A helping relationship, not a friendship',
            'Skills that open people up',
            'Replies that shut people down',
            'Sitting, silence and the body’s message',
          ],
        },
      },
      { say: 'I once spent forty minutes with a man who would not speak. All I did was sit with him. At the end he said, “Thanks for staying.” That was the care.' },
      {
        say: 'A therapeutic relationship is purposeful. It exists to help the patient, and it is about him, not you. That is what separates it from a friendship.',
        board: {
          title: 'Therapeutic relationship vs. friendship',
          lines: [
            'Goal: the patient’s health, not mutual enjoyment',
            'Focus: on him. You share little about yourself',
            'Boundaries: clear, kept, and yours to protect',
            'It ends when care ends. You do not exchange gifts or favors',
            'No secrets about safety',
          ],
        },
      },
      { say: 'Hildegard Peplau, a pioneer of psychiatric nursing, mapped how the relationship grows. Texts teach three phases: orientation, working, termination.' },
      { say: 'Orientation is meeting and setting terms. Working is the real work together. In termination you say goodbye honestly. Do not vanish on a patient.' },
      { say: 'Never promise to keep secrets. Say: “What you tell me stays private, unless I worry about your safety. Then I must tell the team.”' },
      {
        check: {
          ask: 'A patient asks, “Are you married? Do you have kids? Where do you live?” What is the best response?',
          replies: [
            'Answer fully, because sharing builds trust faster',
            'Say sharply, “That’s none of your business”',
            'Kindly turn it back: “Let’s keep our time on you. How has today been?”',
          ],
          right: 2,
          why: 'A brief, warm redirect protects the boundary and keeps the focus on him. A long answer shifts attention to you, and a sharp one damages trust.',
        },
      },
      {
        say: 'Now the skills. Each of these invites a person to say more. You will use them every day on every unit, not just in a psychiatric ward.',
        board: {
          title: 'Skills that open people up',
          lines: [
            'Active listening: eyes, nods, no interrupting',
            'Open-ended question: “How have things been for you?”',
            'Reflection: “It sounds like you feel left out.”',
            'Clarifying: “Do you mean you stopped sleeping?”',
            'Summarizing: “So the main points are…”',
          ],
        },
      },
      { say: 'Silence is a skill too. Many people need a moment to find words. If you rush to fill it, you may take the hardest sentence out of their mouth.' },
      { say: 'Reflection names the feeling, and empathy is trying to feel with him. Sympathy is feeling sorry for him. Empathy helps more.' },
      {
        say: 'Now the blockers. These feel natural and kind, and they are the replies you will catch yourself saying. Learn their names so you can stop.',
        board: {
          title: 'Replies that shut people down',
          lines: [
            'False reassurance: “Everything will be fine.”',
            'Advice: “What you should do is…”',
            'Minimizing: “Other people have it worse.”',
            'Approving or judging: “That was a good/bad choice.”',
            'A “why” question: it sounds like blame',
          ],
        },
      },
      { say: 'Why does “why” hurt? “Why did you stop your pills?” sounds like an accusation. Try “What was it like when you took them?” It asks for the same story.' },
      {
        check: {
          ask: 'A patient says, “I don’t think I’ll ever get over losing my mom.” Which is the best reply?',
          replies: [
            'Time heals all wounds. You’ll feel better soon.',
            'It sounds like the grief feels like it will never ease. Tell me about her.',
            'You should join a bereavement group.',
            'Why do you think you can’t get over it?',
          ],
          right: 1,
          why: 'It reflects the feeling and invites more. The first is false reassurance, the third is advice that ends the talk, and “why” can sound critical.',
        },
      },
      {
        say: 'Your body speaks before you do. Sit if you can, at his eye level, a little to one side, not squared off, at about an arm’s length.',
        board: {
          title: 'The body’s message',
          lines: [
            'Sit at eye level; stand and you loom',
            'Open posture, hands visible, no crossed arms',
            'Keep about an arm’s length, and ask before touching',
            'Eye contact means different things in different cultures',
            'Keep the door clear for him and for you',
          ],
        },
      },
      { say: 'Do not sit between him and the door, and do not let him block yours. A person who feels trapped may panic, and so may you.' },
      {
        lab: {
          title: 'A first talk with Mr. Alder',
          at: 1,
          intro: 'Come to the patient bed. Mr. Alder came to the unit last night and has said very little. Sit down with him. Use your skills.',
          steps: [
            {
              do: 'Sit and introduce yourself',
              see: 'You sit at eye level, a little to his side, an arm’s length away, with the door clear. “I’m your nurse today. I’ll be here until seven tonight.” He nods, eyes on the floor.',
            },
            {
              do: 'Open the conversation',
              ask: 'Which opening works best?',
              replies: [
                'Why did they bring you here?',
                'How have things been for you lately?',
                'You’re feeling better today, aren’t you?',
              ],
              right: 1,
              why: 'An open question lets him choose what to say. “Why” sounds like blame, and a leading question puts the answer in his mouth.',
            },
            {
              do: 'Listen to his answer',
              see: 'After a pause: “I don’t sleep. Nobody at home understands. I’m just a burden on everyone.” You keep still, and keep looking at him.',
            },
            {
              do: 'Respond to what he said',
              ask: 'What do you say?',
              replies: [
                'You’re not a burden. Everyone loves you.',
                'Why do you feel like a burden?',
                'You’re not sleeping, and it feels like no one at home understands. Tell me more.',
              ],
              right: 2,
              why: 'This reflects what he said, in his words, and invites him to go on. Arguing with a feeling does not remove it, and he stops talking.',
            },
            {
              do: 'Notice the word “burden”',
              ask: 'What should you do with the word “burden”?',
              replies: [
                'Nothing: he did not mention hurting himself',
                'Take it seriously, write his exact words, and tell the team',
                'Tell him he is wrong to think that',
              ],
              right: 1,
              why: 'Feeling like a burden is linked to suicide risk. You write his own words, report them, and in lesson 4 you will learn to ask the direct question.',
            },
            {
              do: 'End the visit well',
              see: 'You summarize: “So the main things are that sleep won’t come and you feel like a burden. I’ll tell the team, and I’ll come back at 2.” At 2 o’clock, you are there.',
            },
          ],
          record: 'In your own words: what did you do in this visit that was not advice?',
          after: 'Sit, ask openly, reflect, and keep your word. That is therapeutic communication.',
        },
      },
      {
        check: {
          ask: 'A patient starts, “The night he left, I—” and stops, eyes wet, and says nothing. What do you do?',
          replies: [
            'Stay with him quietly for a moment, then say “Take your time”',
            'Change the subject to something lighter',
            'Say “Cheer up, it’s over now”',
          ],
          right: 0,
          why: 'Silence gives him room to find the words. Changing the subject or cheering him up tells him this is too much for you.',
        },
      },
      {
        code: {
          title: 'Rewrite a reply that shuts him down',
          kind: 'write',
          prompt: 'A patient says, “I’m so stupid. I can’t do anything right.” The reply in the box is not therapeutic. Rewrite it: reflect the feeling, invite more, and do not argue or ask “why”.',
          starter: 'Don’t say that, you’re not stupid! Why would you think that?',
          tests: [
            { name: 'Between 12 and 50 words', words: [12, 50] },
            { name: 'No “why” question', lacks: '\\bwhy\\b', flags: 'i' },
            { name: 'Does not argue or falsely reassure', lacks: "(you['’]re not|don['’]t say|everything (will be|is) (fine|ok|okay)|don['’]t worry)", flags: 'i' },
            { name: 'Reflects the feeling (“It sounds like…”)', uses: "(sounds like|you feel|you['’]re feeling|you seem|feels like)", flags: 'i' },
            { name: 'Invites him to say more', uses: "(tell me more|say more|what happened|what['’]s that like|help me understand)", flags: 'i' },
          ],
          hints: [
            'Name the feeling in your own words, starting with “It sounds like…” or “You seem…”.',
            'Then invite more: “Tell me more about what happened today.” No “why”, no “you’re not”.',
          ],
          solution: 'It sounds like you feel you can’t do anything right, and that really hurts. Tell me more about what happened today.',
          review: 'The professor looks for a reflection that names the feeling in his words, an invitation to say more, and the absence of arguing, false reassurance or a “why” question.',
          after: 'Reflect, then invite. Fewer words than the first reply, and far more helpful.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how is a therapeutic relationship different from a friendship?',
          look: ['patient', 'goal', 'boundaries', 'focus'],
          model: 'A therapeutic relationship exists for the patient’s health and the focus stays on him. The nurse keeps boundaries, shares little about herself, and the relationship ends when care ends. A friendship is mutual.',
        },
      },
      { pause: PAUSE },
      { say: 'Good talk is quiet, steady and patient. Next time we use it on the illnesses you will meet most often: depression, anxiety and bipolar disorder.' },
    ],
    recap: [
      'A therapeutic relationship is for the patient and focused on him, with firm boundaries. It has three phases: orientation, working and termination.',
      'Never promise secrets. Say you must tell the team if you worry about his safety.',
      'Use listening, silence, open questions and reflection. Avoid false reassurance, advice, minimizing, judging and “why”.',
      'Sit at eye level, an arm’s length away, with the door clear. Report concerning words like “burden” and write them down exactly.',
    ],
    words: [
      { term: 'therapeutic relationship', means: 'a purposeful, boundaried relationship between nurse and patient that exists to help the patient' },
      { term: 'active listening', means: 'giving full attention with eyes, posture and silence, without interrupting' },
      { term: 'open-ended question', means: 'a question that cannot be answered yes or no and lets the person choose what to say' },
      { term: 'reflection', means: 'repeating back the feeling or meaning of what a person said, in your own words' },
      { term: 'boundary', means: 'the limit that keeps a professional relationship safe and focused on the patient' },
      { term: 'false reassurance', means: 'a comforting promise you cannot know is true, such as “Everything will be fine”' },
      { term: 'empathy', means: 'trying to understand and feel with the person, as opposed to feeling sorry for him' },
    ],
    homework: {
      deed: 'Practice listening and reflecting for ten minutes, with no advice',
      how: 'Ask a friend or family member to talk for ten minutes about a stressful week. Use only silence, reflections like “It sounds like…” and open questions like “What was that like?”. No advice, no “why”, no “at least”. Afterward, ask how it felt to be listened to, and write down the three moments you most wanted to give advice.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'nurs303-2',
    title: 'Depression, anxiety and bipolar disorder',
    minutes: 14,
    goals: [
      'Recognize depression and score a screening tool, and act on item 9',
      'Care for a person with severe anxiety or panic',
      'Recognize mania and teach about lithium safely',
    ],
    steps: [
      {
        say: 'These three conditions fill clinics, wards and every hospital unit in the building. Today you learn to recognize them and care for them well.',
        board: {
          title: 'NURS 303 · Lesson 2: Mood and anxiety',
          lines: [
            'Depression: signs, screening, medicine',
            'Anxiety: levels, panic, medicine',
            'Bipolar disorder: mania and lithium',
            'All of them are medical conditions, not weakness',
          ],
        },
      },
      {
        say: 'Major depression is more than a bad week. It is five or more of nine symptoms, nearly every day, for two weeks, including low mood or lost interest.',
        board: {
          title: 'Depression: SIG E CAPS',
          lines: [
            'Sleep · Interest lost · Guilt · Energy · Concentration',
            'Appetite · Psychomotor change · Suicidal thoughts',
            '5 of 9 symptoms, nearly every day, for 2 weeks',
            'At least one: low mood or loss of interest',
            'It must hurt daily life. Rule out medical causes',
          ],
        },
      },
      { say: 'Thyroid trouble, low vitamin B12, some medicines and heavy drinking can look like depression. Never assume. Report it so the cause is checked.' },
      { say: 'A common screen is the PHQ-9: nine questions scored 0 to 3. Totals: 0–4 minimal, 5–9 mild, 10–14 moderate, 15–19 moderately severe, 20–27 severe.' },
      {
        solve: {
          title: 'Score a PHQ-9',
          prompt: 'A patient’s nine answers are scored 2, 2, 1, 3, 2, 1, 2, 1 and 1. What is the PHQ-9 total score?',
          answer: 15,
          unit: 'points',
          hints: [
            'Add all nine numbers, one at a time: 2 + 2 = 4, then add 1.',
            '4 + 1 = 5, then + 3 = 8, + 2 = 10, + 1 = 11, + 2 = 13, + 1 = 14, and the last 1.',
          ],
          solution: '2 + 2 + 1 + 3 + 2 + 1 + 2 + 1 + 1 = 15. A score of 15 to 19 is moderately severe depression, so the provider will want to know today.',
          after: 'The number is a screen, not a diagnosis. But now you can tell the provider exactly how severe it looked.',
        },
      },
      {
        check: {
          ask: 'A patient’s PHQ-9 total is only 6, but she answered “several days” on item 9, about thoughts of being better off dead. What do you do?',
          replies: [
            'Nothing: 6 is a mild score',
            'Ask her directly about thoughts of suicide and report it to the provider that day',
            'Wait for her next screening',
            'Tell her to think of something happy',
          ],
          right: 1,
          why: 'Item 9 is the one that matters no matter what the total is. Any answer above “not at all” needs a direct follow-up conversation and a report right away.',
        },
      },
      {
        say: 'The first-line medicines are SSRIs, such as sertraline, fluoxetine and escitalopram. Teach these points clearly, because patients often stop too soon.',
        board: {
          title: 'SSRIs: what to teach',
          lines: [
            'Full effect takes 4 to 6 weeks. Keep taking it',
            'Early side effects: nausea, headache, sleep change',
            'Never stop suddenly: dizziness, irritability',
            'Under age 25: watch closely for new suicidal thoughts',
            'Serotonin syndrome: agitation, fever, sweating, tremor',
          ],
        },
      },
      { say: 'A hard truth: energy often returns before mood does. A patient may then have the energy to act on dark thoughts, so watch most closely early on.' },
      { say: 'Nursing care is simple and hard. Be present. Help with small tasks like a shower and a meal. Keep a routine, ask about safety, and do not cheerlead.' },
      {
        say: 'Anxiety lives on a scale. The level tells you what a patient can take in, and what to do. Your teaching only works at the lower levels.',
        board: {
          title: 'Four levels of anxiety',
          lines: [
            'Mild: alert, learning is sharper',
            'Moderate: narrowed focus; needs prompting to learn',
            'Severe: can’t think it through; scattered; pounding heart',
            'Panic: overwhelmed, disorganized, may feel they will die',
            'Teach at mild and moderate, never at severe or panic',
          ],
        },
      },
      {
        check: {
          ask: 'A patient with severe anxiety paces, grips the bed rail and speaks in fragments. What is your best response?',
          replies: [
            'Stay close and speak calmly in short, simple sentences; reduce noise and stimulation',
            'Give her a pamphlet on coping skills',
            'Tell her to calm down',
            'Leave her alone until she settles',
          ],
          right: 0,
          why: 'At this level a person cannot take in teaching. Your calm presence, simple words and a quieter room help her come down. “Calm down” never works.',
        },
      },
      { say: 'A panic attack is a surge of fear peaking in minutes: pounding heart, short breath, chest pain. Rule out a heart or lung cause first.' },
      { say: 'Slow breathing helps, and so does grounding: name five things you see, four you feel, three you hear. Long-term, SSRIs and talk therapy work best.' },
      { say: 'Benzodiazepines like lorazepam calm fast, but only short term. They cause sleepiness, can be habit-forming, and are dangerous with alcohol or opioids.' },
      {
        say: 'Bipolar disorder swings between depression and mania. Mania means days of high energy, little need for sleep, racing talk and risky choices.',
        board: {
          title: 'Mania: DIG FAST',
          lines: [
            'Distractible · Indiscretion (risky choices) · Grandiose',
            'Flight of ideas · Activity up · Sleep need down',
            'Talkative: pressured speech',
            'Bipolar I: at least one full manic episode',
            'Bipolar II: milder hypomania plus depression',
          ],
        },
      },
      {
        check: {
          ask: 'A patient in mania paces and talks constantly and has barely eaten. What helps most?',
          replies: [
            'A sit-down tray he is told to finish',
            'Cut his calories because he is overactive',
            'Leave it: he will eat when hungry',
            'High-calorie finger foods he can eat while moving',
          ],
          right: 3,
          why: 'He burns many calories and cannot sit still. Finger foods fit his pace. Lower stimulation, short calm talks and firm kind limits help too.',
        },
      },
      { say: 'Do not argue with grandiose claims, and do not join them. Set limits calmly and the same way every time. Protect his sleep, his money and his dignity.' },
      {
        say: 'The classic medicine is lithium. Its safe range is narrow. Too little does nothing, a little too much poisons. So the blood level matters.',
        board: {
          title: 'Lithium: what to know',
          lines: [
            'Usual blood level: about 0.6 to 1.2 mEq/L',
            'Level drawn 12 hours after the last dose',
            'Toxic signs: coarse tremor, vomiting, diarrhea, confusion',
            'Raised by: dehydration, low salt, ibuprofen and similar',
            'Steady fluids and salt. Never stop it suddenly',
          ],
        },
      },
      {
        lab: {
          title: 'A lithium level comes back high',
          at: 2,
          intro: 'Come to the medication cart. Caleb is about to give a morning lithium dose, and the lab result just came back. Read it with him.',
          steps: [
            {
              do: 'Read the order and the lab',
              see: 'Order: lithium carbonate 300 mg by mouth three times a day. The level, drawn 12 hours after his last dose, reads 1.7 mEq/L. The usual range is about 0.6 to 1.2.',
            },
            {
              do: 'Interpret the number',
              ask: 'What does 1.7 mean?',
              replies: ['Within range', 'Above range: possible toxicity', 'Below range: he needs more'],
              right: 1,
              why: '1.7 is above the usual range, and levels above about 1.5 are in the toxic zone. Look at the patient, not only the number.',
            },
            {
              do: 'Check on the patient',
              see: 'Mr. Vega has had two days of vomiting and diarrhea and is eating little. He has a coarse tremor in both hands, he is unsteady on his feet and a bit confused today.',
            },
            {
              do: 'Decide about the 8 AM dose',
              ask: 'What do you do with the morning dose?',
              replies: [
                'Hold it and call the provider right away',
                'Give it, because he must not miss doses',
                'Give half and recheck tomorrow',
              ],
              right: 0,
              why: 'A high level with tremor, vomiting and confusion means toxicity. You hold the dose, stay with him, and report now. A missed dose is far safer than another.',
            },
            {
              do: 'Work out why it happened',
              ask: 'Why did two days of vomiting and diarrhea push his level up?',
              replies: [
                'The kidneys clear lithium, and with less salt and water the body holds on to it',
                'Vomiting makes each pill stronger',
                'Lithium is made in the stomach',
              ],
              right: 0,
              why: 'Lithium leaves the body through the kidneys. When he loses fluid and salt, the kidneys hold lithium back and the level climbs.',
            },
            {
              do: 'Plan the teaching',
              see: 'You will teach him: steady fluids as his provider advises, normal salt in his food, a call whenever he is vomiting or has diarrhea, no ibuprofen unless told, and never stopping the medicine on his own.',
            },
          ],
          record: 'In your own words: why is a blood level checked for lithium and not for most other medicines?',
          after: 'A narrow safe range makes the nurse the safety net. Read the level, look at the patient, and speak up.',
        },
      },
      {
        note: {
          prompt: 'Write one safety point you would teach about each: SSRIs, benzodiazepines and lithium.',
          example: 'SSRIs: do not stop suddenly. Benzodiazepines: never with alcohol or opioids. Lithium: keep drinking fluids, and call if vomiting or diarrhea.',
        },
      },
      { pause: PAUSE },
      { say: 'Depression, anxiety and bipolar disorder: all of them are treatable. Your job is to notice, to keep people safe, and to be a steady presence.' },
    ],
    recap: [
      'Depression is five or more of nine symptoms for two weeks. On the PHQ-9, any answer on item 9 needs a direct follow-up, whatever the total.',
      'SSRIs take 4 to 6 weeks, must not be stopped suddenly, and need close watching for new suicidal thoughts in young people.',
      'Severe anxiety and panic: stay close, use calm short words, lower stimulation. Teach only at mild and moderate levels.',
      'In mania use finger foods, low stimulation and firm kind limits. Lithium is narrow: hold the dose and report toxic signs.',
    ],
    words: [
      { term: 'anhedonia', means: 'loss of interest or pleasure in things once enjoyed, a core sign of depression' },
      { term: 'PHQ-9', means: 'a nine-question depression screen scored 0 to 27; item 9 asks about thoughts of death or self-harm' },
      { term: 'SSRI', means: 'selective serotonin reuptake inhibitor: a first-line antidepressant such as sertraline' },
      { term: 'serotonin syndrome', means: 'a dangerous reaction to too much serotonin: agitation, fever, sweating, tremor, fast heart rate' },
      { term: 'panic attack', means: 'a sudden surge of intense fear that peaks within minutes, with pounding heart and short breath' },
      { term: 'mania', means: 'days of high energy, racing talk, little sleep and risky choices, seen in bipolar disorder' },
      { term: 'lithium toxicity', means: 'poisoning from too much lithium: coarse tremor, vomiting, diarrhea, confusion, unsteady walking' },
    ],
    homework: {
      deed: 'Score three sample PHQ-9s and save the crisis number',
      how: 'Open the free PHQ-9 form and write three made-up sets of answers for imaginary patients, one low, one in the middle and one with item 9 answered. Add each total, name its band, and write what you would do. Then save 988, the U.S. Suicide & Crisis Lifeline, in your phone, and read the item 9 follow-up out loud once.',
      link: 'https://www.phqscreeners.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'nurs303-3',
    title: 'Psychosis, substance use and crisis',
    minutes: 14,
    goals: [
      'Describe psychosis, and respond to voices and delusions without arguing',
      'Recognize alcohol and opioid emergencies and the first steps',
      'Use the steps of crisis intervention with a person at the edge',
    ],
    steps: [
      {
        say: 'Today is the hardest material in the class, and some of the most important. A person in psychosis, in withdrawal or in crisis needs a calm nurse most.',
        board: {
          title: 'NURS 303 · Lesson 3: Psychosis, substances, crisis',
          lines: [
            'Psychosis: what it is and how to respond',
            'Antipsychotic medicines and their dangers',
            'Alcohol and opioids: withdrawal and overdose',
            'Crisis: steps to steady a person',
          ],
        },
      },
      { say: 'Psychosis means losing touch with shared reality. He is not lying or acting. What he hears, sees or believes is as real to him as this room is to you.' },
      {
        say: 'Psychosis has several signs. Doctors group them as positive, which adds something, and negative, which takes something away.',
        board: {
          title: 'Signs of psychosis',
          lines: [
            'Hallucination: sensing what is not there (often voices)',
            'Delusion: a fixed false belief (“I am being followed”)',
            'Disorganized speech and behavior',
            'Negative signs: flat face, few words, no drive',
            'Schizophrenia: 2+ signs for a month, trouble for 6 months',
          ],
        },
      },
      { say: 'Psychosis has many causes: schizophrenia, severe mood episodes, drugs, illness. Sudden onset, especially in an older or ill patient, may be delirium.' },
      { say: 'Delirium is an emergency. It comes fast, shifts through the day, and often follows infection, new medicines or low oxygen. Call the provider.' },
      { say: 'With voices and delusions, do not argue and do not agree. Say what you perceive and what he feels: “I don’t hear voices, but I see this scares you.”' },
      { say: 'Always ask what the voices say. Command hallucinations, voices that order him to hurt himself or someone else, are a safety emergency.' },
      {
        lab: {
          title: 'A talk with Mr. Alder about voices',
          at: 1,
          intro: 'Come to the patient bed. Mr. Alder has been hearing voices since last week. He is afraid. Stay calm, and talk with him.',
          steps: [
            {
              do: 'Approach him',
              see: 'Mr. Alder sits on the bed’s edge, head tilted as if listening, whispering. You stop about two arm lengths away, off to one side, not between him and the door, say your name, and speak slowly.',
            },
            {
              do: 'Respond to what he tells you',
              ask: 'He says, “They’re telling me you’re poisoning my food.” What do you say?',
              replies: [
                'Nobody is talking, and no one is poisoning you.',
                'Yes, I hear them too, and I’ll check the food.',
                'I don’t hear them, but I can tell they’re real and scary to you. I’ll stay with you.',
              ],
              right: 2,
              why: 'You neither argue with his experience nor join it. You tell him honestly what you perceive and how he feels, and you offer safety.',
            },
            {
              do: 'Ask the key safety question',
              ask: 'What is the most urgent thing to find out next?',
              replies: [
                'Whether he has eaten breakfast',
                'Whether the voices tell him to hurt himself or anyone else',
                'How long he has heard them',
              ],
              right: 1,
              why: 'Command voices to harm are an emergency, so you ask this before anything else. The other questions matter too, but not first.',
            },
            {
              do: 'Listen to his answer',
              see: 'He says, “No. They only say it’s poison.” His shoulders loosen a little as you sit near him. You offer a quiet room away from the noise of the hall.',
            },
            {
              do: 'Deal with the food',
              ask: 'He refuses lunch, afraid of poison. What helps?',
              replies: [
                'Offer a sealed container he can open himself, and let him choose',
                'Tell him the voices are only in his head',
                'Insist that he eat or you will tell the doctor',
              ],
              right: 0,
              why: 'A sealed container he opens himself takes away the fear without a fight. Calling the voices “only in his head” or threatening him raises the fear.',
            },
          ],
          record: 'In your own words: what did you say that neither argued with him nor agreed with the voices?',
          after: 'Honest, calm, and on his side. You can disagree with a belief and still respect the person.',
        },
      },
      {
        say: 'Antipsychotics help, but they have side effects you must know: movement problems, metabolic changes, and one rare emergency.',
        board: {
          title: 'Antipsychotics: what to watch',
          lines: [
            'Dystonia: sudden muscle spasm of neck, jaw or eyes',
            'Akathisia: cannot sit still; Parkinsonism: stiffness',
            'Tardive dyskinesia: tongue and face movements; may stay',
            'Metabolic: weight, blood sugar and lipids rise',
            'NMS: high fever, rigid muscles, confusion → emergency',
          ],
        },
      },
      { say: 'Acute dystonia looks frightening but is treatable fast. Call the provider promptly: an anticholinergic such as benztropine is often ordered.' },
      { say: 'Problem drug use is a medical condition, called a “disorder.” Criteria are counted: 2 to 3 is mild, 4 to 5 moderate, 6 or more severe.' },
      {
        solve: {
          title: 'Count the standard drinks',
          prompt: 'A patient drinks three 12-ounce beers every weekday evening, and six beers on Saturday and six on Sunday. A 12-ounce beer is one standard drink. How many standard drinks in a week?',
          answer: 27,
          unit: 'drinks',
          hints: [
            'Weekdays first: 3 beers a night for 5 nights.',
            '3 × 5 = 15 for the weekdays, plus 6 on Saturday and 6 on Sunday.',
          ],
          solution: '3 × 5 = 15 on weekdays. 6 + 6 = 12 on the weekend. 15 + 12 = 27 standard drinks a week. The NIAAA’s low-risk limit for men is no more than 14 a week, so he drinks nearly twice that.',
          after: 'A standard drink holds about 14 grams of alcohol: a 12 oz beer, 5 oz of wine, or 1.5 oz of spirits. Patients often undercount.',
        },
      },
      {
        say: 'Alcohol withdrawal can kill. It follows a timetable, so the hours since the last drink tell you what to watch for.',
        board: {
          title: 'Alcohol withdrawal timeline',
          lines: [
            '6 to 24 hours: tremor, sweating, anxiety, nausea',
            '12 to 48 hours: seizures are possible',
            '48 to 96 hours: delirium tremens (DTs)',
            'DTs: confusion, hallucinations, fever, fast pulse, high BP',
            'CIWA scores guide medicine; thiamine with or before glucose',
          ],
        },
      },
      {
        check: {
          ask: 'His last drink was 60 hours ago. He now sees bugs on the wall, with pulse 124, BP 168/98, temperature 100.8 °F and confusion. What is this?',
          replies: [
            'Delirium tremens: a medical emergency; call the provider now',
            'Ordinary nerves',
            'Mild withdrawal: a snack and rest will help',
            'An allergic reaction',
          ],
          right: 0,
          why: 'Confusion, hallucinations, fever, fast pulse and high blood pressure two to three days after the last drink are DTs. It can be fatal without prompt treatment.',
        },
      },
      {
        say: 'Opioids work differently. An overdose slows the breathing and can stop it. Withdrawal is miserable, but rarely deadly.',
        board: {
          title: 'Opioids: overdose and withdrawal',
          lines: [
            'Overdose: very slow breathing, pinpoint pupils, sleepy',
            '   Support breathing, give naloxone, call for help',
            'Naloxone wears off in 30 to 90 minutes; watch, repeat',
            'Withdrawal: yawning, runny nose, sweat, cramps, diarrhea',
            'Buprenorphine and methadone treat the disorder',
          ],
        },
      },
      {
        check: {
          ask: 'You find a patient slumped and hard to wake. His breathing is 6 a minute and his pupils are pinpoint. What do you do?',
          replies: [
            'Let him sleep it off and recheck in an hour',
            'Call for help, open his airway, support his breathing and give naloxone',
            'Give him coffee and walk him',
            'Wait for his pupils to widen',
          ],
          right: 1,
          why: 'Slow breathing and pinpoint pupils point to an opioid overdose. He needs air and naloxone now. Naloxone can wear off before the opioid, so keep watching.',
        },
      },
      { say: 'Language matters. Say “a person with opioid use disorder,” not “an addict,” and “not using,” not “clean.” Respected people come back for care.' },
      {
        say: 'Crisis is a temporary state when a person’s usual coping fails. It is sharp and short, often easing within weeks. Your steps are simple and in order.',
        board: {
          title: 'Steps in a crisis',
          lines: [
            '1. Safety first: is he a danger to himself or others?',
            '2. Listen: let him tell it, briefly',
            '3. Name the problem as it is right now',
            '4. What has helped before? Who can help today?',
            '5. One small plan, then follow up',
          ],
        },
      },
      { say: 'In the U.S., anyone can call or text 988 for the Suicide & Crisis Lifeline. For an immediate danger, call 911. Teach those numbers to every patient.' },
      {
        explain: {
          ask: 'In your own words: why should you not argue with a person’s delusion, and what do you do instead?',
          look: ['argue', 'real', 'feelings', 'safety'],
          model: 'Arguing does not change a belief that feels real to him, and it breaks trust. Instead you say what you perceive honestly, acknowledge how frightening it is for him, and ask about safety.',
        },
      },
      { pause: PAUSE },
      { say: 'Psychosis, withdrawal and crisis frighten everyone in the room. Stay calm and stay honest, and your steadiness helps more than any single word.' },
    ],
    recap: [
      'Do not argue with delusions or agree with them. Say what you perceive, name his feeling, and ask whether the voices tell him to hurt anyone.',
      'Antipsychotics can cause dystonia, tardive dyskinesia, metabolic changes and, rarely, NMS (fever, rigid muscles, confusion).',
      'Alcohol withdrawal peaks in days. DTs at 48 to 96 hours are an emergency. Opioid overdose needs breathing support and naloxone.',
      'In crisis: safety first, listen, name the problem, find coping, make one small plan, follow up. Teach 988.',
    ],
    words: [
      { term: 'hallucination', means: 'seeing, hearing or feeling something that is not there; hearing voices is the most common kind' },
      { term: 'delusion', means: 'a fixed false belief that does not change with evidence' },
      { term: 'delirium', means: 'a sudden, fluctuating confusion from a medical cause; an emergency' },
      { term: 'tardive dyskinesia', means: 'involuntary movements of the face and tongue after long antipsychotic use' },
      { term: 'delirium tremens', means: 'severe alcohol withdrawal at 48 to 96 hours: confusion, hallucinations, fever, fast pulse' },
      { term: 'naloxone', means: 'a medicine that quickly reverses an opioid overdose; it can wear off before the opioid does' },
      { term: 'crisis', means: 'a short period when a person’s usual ways of coping fail and distress is overwhelming' },
    ],
    homework: {
      deed: 'Make a card of crisis numbers and reword three stigmatizing phrases',
      how: 'On one card write 988, 911, your local crisis line, Poison Control (1-800-222-1222) and the nearest emergency department with psychiatric care. Then rewrite “he’s an addict,” “she’s crazy” and “they’re a schizophrenic” in person-first language, and say each new version out loud once.',
      link: 'https://988lifeline.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'nurs303-4',
    title: 'Suicide risk and safe de-escalation',
    minutes: 14,
    goals: [
      'Ask directly about suicide and judge the risk from a plan, means and intent',
      'Keep a patient at risk safe with a plan, not a promise',
      'De-escalate an agitated patient and know when a stronger step is the last resort',
    ],
    steps: [
      {
        say: 'This is the lesson I most want you to carry out of this room. Any nurse, on any unit, may be the one person a patient tells. Be ready.',
        board: {
          title: 'NURS 303 · Lesson 4: Suicide risk and de-escalation',
          lines: [
            'Ask directly: how and why',
            'Judging risk and keeping a patient safe',
            'De-escalating an angry or frightened patient',
            'Seclusion and restraint: the last resort',
          ],
        },
      },
      { say: 'Suicide is among the leading causes of death in the U.S., close to fifty thousand a year recently. Asking, and acting on the answer, can prevent it.' },
      { say: 'The biggest myth is that asking about suicide plants the idea. Research does not show that. Asking often brings relief. Silence does the harm.' },
      {
        say: 'Know the risk factors, so you know whom to ask. The strongest single one is a past attempt. No list is a prediction, but a pile of them is a warning.',
        board: {
          title: 'Risk factors',
          lines: [
            'A past attempt (strongest) or a family history',
            'Depression, psychosis, substance use, hopelessness',
            'A recent loss, job loss, diagnosis or discharge',
            'Pain, serious illness, isolation',
            'Access to means: firearms, a stockpile of pills',
          ],
        },
      },
      { say: 'Warning signs: talk of wanting to die or being a burden, giving things away, goodbyes, and sudden calm after despair. That calm can mean a decision.' },
      { say: 'Protective factors count too: people who care, reasons for living, treatment, and fewer means close at hand. Ask about them, and build on them.' },
      {
        say: 'Ask plainly, in order. Each answer tells you how high the risk is and what to do next. Do not soften it into a euphemism.',
        board: {
          title: 'Asking, step by step',
          lines: [
            '1. “Are you having thoughts of killing yourself?”',
            '2. “Do you have a plan? How, when, where?”',
            '3. “Do you have what you would need?” (means)',
            '4. “Do you intend to act on it?” and “Have you tried before?”',
            'A specific plan with means at hand = highest risk',
          ],
        },
      },
      {
        check: {
          ask: 'Which question is the best way to ask a patient about suicide?',
          replies: [
            'You aren’t thinking of doing anything foolish, are you?',
            'Are you thinking about killing yourself?',
            'Do you ever feel a little down?',
            'Why would you say a thing like that?',
          ],
          right: 1,
          why: 'Direct, plain words are the safest way. A question that expects “no,” or that hides the topic, invites “no.” A “why” sounds like blame.',
        },
      },
      {
        lab: {
          title: 'Asking Mr. Alder about suicide',
          at: 1,
          intro: 'Come to the patient bed. Mr. Alder told his daughter she would “be better off without him,” and she called the unit. Sit with him.',
          steps: [
            {
              do: 'Sit down and ask',
              ask: 'What do you say?',
              replies: [
                'Are you having thoughts of killing yourself?',
                'You wouldn’t do anything silly, would you?',
                'Why would you say that to your daughter?',
              ],
              right: 0,
              why: 'Plain words are the most respectful. The second hides the question, and the third blames him for his own pain.',
            },
            {
              do: 'Listen to his answer',
              see: 'He is quiet, then: “Yes. Every night since Margaret died.” You do not flinch or argue. “Thank you for telling me,” you say. “I’m glad you did.”',
            },
            {
              do: 'Ask about the plan',
              ask: 'Which questions come next?',
              replies: [
                'Have you tried talking to a friend?',
                'Do you really think you could?',
                'Do you have a plan, the means to do it, and do you intend to act?',
              ],
              right: 2,
              why: 'A plan, access to means and intent are what separate a passing thought from a danger tonight.',
            },
            {
              do: 'Hear what he tells you',
              see: '“Pills. All my heart pills in the cabinet at home. Maybe this weekend.” That is a specific plan, with means at hand and a time. This is high risk.',
            },
            {
              do: 'Decide what to do now',
              ask: 'What do you do next?',
              replies: [
                'Have him sign a promise not to hurt himself, then let him rest',
                'Stay with him, keep him in sight, and call the provider and charge nurse now',
                'Promise to keep it secret and check back in an hour',
              ],
              right: 1,
              why: 'High risk means someone stays with him, in sight, until the team decides. A written promise has not been shown to protect him, and a secret leaves him alone with it.',
            },
            {
              do: 'Make the room safe',
              see: 'A colleague sits with him. You remove cords, belts, razors and glass from the room, following the unit’s safety checks. Medicines stay at the nurses’ station, and you check that he swallows each dose.',
            },
          ],
          record: 'In your own words: what did you do after he said yes, and why did you not leave?',
          after: 'Ask plainly, listen without flinching, and do not leave. Those three steps are the heart of it.',
        },
      },
      {
        check: {
          ask: 'A patient has been deeply despairing for weeks. Today he is suddenly calm and cheerful, and he gives away his watch. What does this suggest?',
          replies: [
            'He is better: celebrate it',
            'A warning sign: ask directly about suicide and report it',
            'Nothing: moods change',
            'He needs a new roommate',
          ],
          right: 1,
          why: 'A sudden calm after despair, with giving things away, can mean a decision has been made. Ask directly and tell the team at once.',
        },
      },
      { say: 'Many units once had patients sign a “no-harm contract.” No evidence shows it protects anyone. A written safety plan, made together, has evidence.' },
      { say: 'A safety plan lists his warning signs, what he can do himself, people and places for distraction, people to ask for help, 988, and a safer space.' },
      { say: 'Document his own words in quotation marks, your risk questions and his answers, the observation level, and who you told and when. Facts, not guesses.' },
      {
        say: 'Now a different emergency: a person who is escalating. Anger often hides fear, pain or loss of control. Your calm is the first intervention.',
        board: {
          title: 'De-escalation: how you approach',
          lines: [
            'Stay calm; slow, quiet voice; one speaker only',
            'Stand at an angle, two arm lengths away, exit clear',
            'Hands open and visible. Do not touch him',
            'Acknowledge the feeling. Ask: “What would help?”',
            'Set limits kindly and clearly. Offer choices',
          ],
        },
      },
      { say: 'Never say “calm down”; it sounds like an order. Say, “I can hear you’re upset. I want to help.” Then the limit: “I can’t help while we shout.”' },
      { say: 'Get help early, before things reach a fight. A team in the room is a calm show of help, not a threat. Remove the crowd and lower the noise.' },
      {
        check: {
          ask: 'A patient is pacing and shouting at the nurses’ station, fists clenched, saying he has waited too long. What is the best first step?',
          replies: [
            'Stand close and tell him to calm down',
            'Ignore him until he stops',
            'Tell him he will get no care unless he lowers his voice',
            'Stand at an angle, two arm lengths off, and say “I hear you’re frustrated. I want to help”',
          ],
          right: 3,
          why: 'Space, a low voice and acknowledging his feeling lower the heat. Closeness, ignoring and threats raise it.',
        },
      },
      {
        say: 'If words are not enough, and only then, there are stronger steps. Always the least restrictive one that keeps everyone safe.',
        board: {
          title: 'The ladder of least restriction',
          lines: [
            '1. Words, space, choices, a quiet room',
            '2. Offered medicine by mouth, if he will take it',
            '3. Seclusion or restraint: only for immediate danger',
            'Needs a provider’s order and a face-to-face check within 1 hour',
            'After: debrief him and the staff, review what to change',
          ],
        },
      },
      { say: 'Federal rules limit an order: 4 hours for adults, 2 for ages 9 to 17, 1 for younger children, with constant watching. Release when he is safe.' },
      {
        code: {
          title: 'What would you say to an escalating patient?',
          kind: 'write',
          prompt: 'A patient is shouting at the nurses’ station that he has waited two hours. Write what you would say: acknowledge his feeling, offer help, and state one limit calmly.',
          starter: 'Calm down, sir. You need to stop yelling or I will call security.',
          tests: [
            { name: 'Between 20 and 70 words', words: [20, 70] },
            { name: 'Does not say “calm down”', lacks: 'calm down', flags: 'i' },
            { name: 'Does not order (“you need to / have to / must”)', lacks: '\\byou (need to|have to|must)\\b', flags: 'i' },
            { name: 'Acknowledges the feeling (“I can hear…”)', uses: "(sounds like|I can (see|hear)|I hear|I understand|you['’]re (upset|angry|frustrated))", flags: 'i' },
            { name: 'Offers help', uses: "(I want to help|I['’]m here to help|let me help|let['’]s|I will|I['’]ll)", flags: 'i' },
            { name: 'States a limit calmly', uses: "(can['’]t|cannot|won['’]t)", flags: 'i' },
          ],
          hints: [
            'Start with the feeling: “I can hear that you are frustrated, and two hours is a long time to wait.”',
            'Then offer help and name one limit: “I want to help. I can’t help while we are both shouting, so let’s step over here.”',
          ],
          solution: 'I can hear that you are frustrated, and two hours is a long time to wait. I want to help you. I can’t help if we are both raising our voices, so let’s step over here where it is quiet and I’ll find out what is happening with your care.',
          review: 'The professor looks for the feeling named first, an offer of help, one clear and calm limit, and no “calm down” and no commands.',
          after: 'Feeling, help, limit. Say it quietly, and watch how much of the heat goes out of the room.',
        },
      },
      {
        note: {
          prompt: 'Write the exact words you would use to ask someone about suicide, so they are ready when you need them.',
          example: 'I want to ask you something directly. Are you having thoughts of killing yourself?',
        },
      },
      { pause: PAUSE },
      { say: 'That is Mental Health Nursing. Ask directly, stay near, speak calmly. These are small acts, and they are how people live through their worst days.' },
    ],
    recap: [
      'Ask about suicide directly. Asking does not plant the idea. A specific plan with means at hand is the highest risk.',
      'A promise has not been shown to keep anyone safe. Stay with a high-risk patient, remove hazards, report, and build a written safety plan.',
      'De-escalate with calm, space, an angle, an open exit, acknowledgment, choices and clear limits. Never say “calm down.”',
      'Seclusion and restraint are a last resort for immediate danger, with an order, a one-hour face-to-face check and a debrief.',
    ],
    words: [
      { term: 'suicidal ideation', means: 'thoughts of ending one’s own life, from passing wishes to a detailed plan' },
      { term: 'means', means: 'the things a person could use to harm himself, such as pills or a firearm; reducing access saves lives' },
      { term: 'safety plan', means: 'a written plan made with the patient: warning signs, coping steps, people to call, and a safer space' },
      { term: 'one-to-one observation', means: 'a staff member stays with a high-risk patient, in sight, at all times' },
      { term: 'de-escalation', means: 'using calm words, space and choices to lower a person’s agitation before it becomes violence' },
      { term: 'least restrictive', means: 'choosing the gentlest step that keeps everyone safe, with restraint last' },
      { term: '988', means: 'the U.S. Suicide & Crisis Lifeline: call or text 988, any hour' },
    ],
    homework: {
      deed: 'Write a personal safety plan template and role-play asking',
      how: 'Look up a safety plan template from the Suicide Prevention Lifeline and fill it in for an imaginary patient so you know every part. Then, with a friend, role-play a short scene in which one of you says “I feel like I can’t go on,” and the other asks the direct question in the words you wrote in your notes. Trade roles, then talk about how each of you felt.',
      link: 'https://988lifeline.org',
    },
  },
];

export const EXAM = [
  {
    ask: 'A patient says, “I feel like nothing I do matters anymore.” Which is the best therapeutic reply?',
    replies: [
      'You are wrong, your life matters a great deal.',
      'It sounds like you feel nothing you do makes a difference. Tell me more about that.',
      'Why would you think nothing matters?',
      'Everything will look better in the morning.',
    ],
    right: 1,
    why: 'It reflects the feeling in his words and invites him to go on. The others argue, ask “why,” or offer false reassurance, and each closes the door.',
  },
  {
    ask: 'A 19-year-old started sertraline two weeks ago and says, “It isn’t working, I’m going to stop.” What do you teach?',
    replies: [
      'Stopping suddenly is fine if he feels no benefit',
      'Double the dose to speed it up',
      'Antidepressants work only when taken with alcohol',
      'It takes 4 to 6 weeks to work. Do not stop alone; call the provider and report any new dark thoughts',
    ],
    right: 3,
    why: 'Full effect takes weeks, stopping suddenly causes problems, and young people need close watching for new suicidal thoughts early in treatment.',
  },
  {
    ask: 'A patient’s PHQ-9 totals 4, but she marked “nearly every day” on item 9. What is the right action?',
    replies: [
      'Ask her directly about thoughts of suicide and report it to the provider the same day',
      'Do nothing, because 4 is a minimal score',
      'Repeat the screen next year',
      'Tell her to keep a gratitude journal',
    ],
    right: 0,
    why: 'Item 9 asks about thoughts of death or self-harm, and any answer above “not at all” needs follow-up regardless of the total score.',
  },
  {
    ask: 'A patient with severe anxiety is pacing and cannot follow a conversation. Which action is best?',
    replies: [
      'Start teaching her the breathing exercises on a handout',
      'Tell her to calm down and sit',
      'Stay near her and use a calm voice and short, simple sentences in a quieter place',
      'Leave her alone until she settles',
    ],
    right: 2,
    why: 'At severe anxiety she cannot learn. Your steady presence, few words and less stimulation help her settle. Teaching waits until she is milder.',
  },
  {
    ask: 'A patient on lithium has vomited for two days and now has a coarse hand tremor, unsteady walking and a level of 1.8 mEq/L. What do you do first?',
    replies: [
      'Give the next dose with extra salt',
      'Hold the dose and call the provider right away',
      'Give the dose and recheck tomorrow',
      'Tell him to drink only water',
    ],
    right: 1,
    why: 'These are signs of lithium toxicity, made worse by fluid loss. Hold the dose, stay with him, and report now.',
  },
  {
    ask: 'A patient in mania has not sat down all day and has eaten almost nothing. What helps most?',
    replies: [
      'Insist he sit and finish a full tray',
      'Withhold snacks until he settles',
      'Wait for him to ask for food',
      'Offer high-calorie finger foods and drinks he can take while moving',
    ],
    right: 3,
    why: 'He burns many calories and cannot sit still. Finger foods fit the way he moves. A calm voice and fewer stimuli help as well.',
  },
  {
    ask: 'A patient says the voices tell him the staff plan to harm him. What is the best response?',
    replies: [
      'Tell him the voices are not real',
      'Agree that the staff are dangerous',
      'Say you do not hear the voices, but that you see his fear, and ask whether they tell him to hurt anyone',
      'Change the subject to the weather',
    ],
    right: 2,
    why: 'You neither argue nor agree. You state your own perception, acknowledge his fear, and check for command hallucinations, which are a safety emergency.',
  },
  {
    ask: 'A patient’s last drink was 3 days ago. Now she is confused, sees insects, and has a fever, a fast pulse and high blood pressure. What is this?',
    replies: [
      'Delirium tremens: call for help right away',
      'A normal hangover',
      'Anxiety that needs a pamphlet',
      'An allergic reaction to food',
    ],
    right: 0,
    why: 'Confusion, hallucinations, fever and a racing pulse at 48 to 96 hours after the last drink are DTs, a life-threatening emergency.',
  },
  {
    ask: 'A patient has told you he wants to die. Which question is next?',
    replies: [
      'Do you think your family would be sad?',
      'Do you have a plan, and do you have the means to carry it out?',
      'Have you tried yoga?',
      'Why would you want that?',
    ],
    right: 1,
    why: 'A plan, access to means and intent tell you how high the risk is, and they decide what you do. The other questions miss the point or blame him.',
  },
  {
    ask: 'A man is shouting and pacing in the hallway. What is the best way to approach him?',
    replies: [
      'Stand close and tell him to calm down',
      'Block the exit so he cannot leave',
      'Stand at an angle about two arm lengths away with an open exit, speak quietly and say you want to help',
      'Touch his arm to settle him',
    ],
    right: 2,
    why: 'Space, an angle, an open exit and a quiet voice help him de-escalate and keep you safe. Closeness, blocking and touching raise the heat.',
  },
];
