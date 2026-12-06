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

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'nurs303-5',
    title: 'Practice: hard conversations, written down',
    minutes: 13,
    goals: [
      'Write a short process recording of a talk and label each reply',
      'Answer anger, testing and requests for secrets without losing the relationship',
      'Catch your own blockers and rewrite them',
    ],
    steps: [
      {
        say: 'Welcome to Unit 2. In Unit 1 you learned the skills. Now you practice them on harder talks, and you learn to check your own work.',
        board: {
          title: 'NURS 303 · Lesson 5: Hard conversations',
          lines: [
            'Unit 2: Practice, until the skills are sure',
            'The process recording: your talk on paper',
            'Anger, testing and “don’t tell anyone”',
            'Catching your own blockers',
          ],
        },
      },
      { say: 'Nursing students have long used one tool for this: the process recording. You write a talk down, as close to word for word as you can, then study it.' },
      {
        say: 'Four columns. The fourth is where you learn. Write it soon after the talk, while the words are fresh, and leave out anything that identifies him.',
        board: {
          title: 'A process recording',
          lines: [
            'Column 1: what the patient said and did',
            'Column 2: what you said and did',
            'Column 3: the name of your technique',
            'Column 4: what worked, and a better reply',
            'No names: it is a learning record, not the chart',
          ],
        },
      },
      { say: 'Be honest in it. A recording full of perfect replies teaches nothing. The one blocker you caught is worth more than ten good lines.' },
      {
        check: {
          ask: 'You are writing a process recording after a talk with a patient. Which belongs in it?',
          replies: [
            'His full name and room number, so your teacher can find him',
            'His words and yours, as close to exact as you can, with nothing that identifies him',
            'Only the replies that went well',
          ],
          right: 1,
          why: 'It is a learning tool, so it needs the real words, good and bad, and it must protect his privacy. Names and room numbers never go in.',
        },
      },
      {
        say: 'Here are three moments that throw new nurses. Each is a test, often not on purpose: will you stay calm, kind and honest?',
        board: {
          title: 'Three hard moments',
          lines: [
            'Anger: “You people don’t care about anyone.”',
            'Testing: “You’re the only nurse who gets me.”',
            'A secret: “Promise you won’t tell anyone.”',
            'Each one asks: will you stay steady?',
          ],
        },
      },
      { say: 'With anger, do not defend yourself or the hospital. Name what you see: “You’re angry, and it sounds like you feel ignored. Tell me what happened.”' },
      { say: 'With “You’re the only one who gets me,” thank him and widen it: “I’m glad our talks help. The whole team is here for you, too.”' },
      { say: 'Splitting is when a patient sorts staff into all good and all bad. Accept the praise and the team can split. Tell the team; keep the same rules.' },
      {
        check: {
          ask: 'A patient says, “I’ll tell you something, but promise you won’t tell anyone.” What do you say?',
          replies: [
            '“I promise. You can trust me.”',
            '“Then don’t tell me. I don’t want to know.”',
            '“I can’t promise. If it’s about safety, I must tell the team. I do want to hear it.”',
            '“I’ll decide after you tell me.”',
          ],
          right: 2,
          why: 'Never promise a secret you might have to break. Say the limit plainly before he speaks, and still welcome him to talk. A broken promise later costs far more trust.',
        },
      },
      {
        say: 'Here is your self-check. Read it after every talk you record. Most of us find the same one or two habits again and again. Find yours.',
        board: {
          title: 'Catch yourself',
          lines: [
            'Did I give advice he did not ask for?',
            'Did I reassure where I could not know?',
            'Did I ask “why”?',
            'Did I talk more than he did?',
            'Did I change the subject when it got hard?',
          ],
        },
      },
      {
        lab: {
          title: 'Mr. Alder is angry today',
          at: 1,
          intro: 'Come to the patient bed. Mr. Alder missed a call from his daughter, and he is angry at the staff. Use what you know.',
          steps: [
            {
              do: 'Sit down with him',
              see: 'You sit a little to his side, the door clear. He snaps: “You people don’t care. Nobody told me she called. This place is a joke.” His fists are tight on the blanket.',
            },
            {
              do: 'Choose your first reply',
              ask: 'What do you say first?',
              replies: [
                '“That’s not fair. We work very hard here.”',
                '“You’re angry no one told you she called. That matters. Tell me what happened.”',
                '“Calm down, or I’ll have to leave.”',
              ],
              right: 1,
              why: 'Naming the feeling and its cause tells him he was heard. Defending the staff starts an argument, and a threat to leave feels like punishment.',
            },
            {
              do: 'Listen',
              see: 'His hands open. “She only calls on Sundays. I waited all day.” He looks at the floor. The anger is turning into sadness.',
            },
            {
              do: 'Respond to the sadness',
              ask: 'What now?',
              replies: [
                '“You waited all day for her. Would it help to call her back now? I can bring the phone.”',
                '“At least she called.”',
                '“Why didn’t you ask the desk?”',
              ],
              right: 0,
              why: 'You reflect, then offer a real, small action. “At least” minimizes, and “why” sounds like blame.',
            },
            {
              do: 'Write the recording',
              see: 'Afterward you fill in four columns. In the fourth you write: “My first thought was to defend the night shift. I didn’t say it. Next time, check the message log at the start of my shift.”',
            },
          ],
          record: 'In your own words: what changed when you named his anger instead of answering it?',
          after: 'Anger is often hurt underneath. You named it, he softened, and you fixed a real problem. That is the skill.',
        },
      },
      { say: 'Now you analyze one line on paper, the way you would fill in the fourth column of a recording.' },
      {
        code: {
          title: 'Analyze one line of a process recording',
          kind: 'write',
          prompt: 'The patient said, “Nothing will ever change.” The nurse said, “Don’t worry, things will get better soon.” In 3 to 6 sentences: name the blocker, say why it does harm, and write a better reply.',
          starter: 'The nurse was nice. It was fine.',
          tests: [
            { name: 'Between 3 and 6 sentences', sentences: [3, 6] },
            { name: 'Names the blocker (false reassurance)', uses: 'reassur', flags: 'i' },
            { name: 'Says why it does harm', uses: '\\b(because|since|so)\\b', flags: 'i' },
            { name: 'The better reply reflects the feeling', uses: "(sounds like|you feel|you['’]re feeling|you seem|feels like)", flags: 'i' },
            { name: 'The better reply invites more', uses: "(tell me more|say more|what happened|what['’]s been happening|help me understand)", flags: 'i' },
          ],
          hints: [
            'The nurse promised something she cannot know. What is that blocker called?',
            'Then write a reply that starts “It sounds like…” and ends “Tell me more…”.',
          ],
          solution: 'The nurse used false reassurance. It does harm because she cannot know that things will get better, so the patient may feel unheard and stop talking. A better reply is: “It sounds like you feel stuck, as if nothing will ever change. Tell me more about what’s been happening.”',
          review: 'The professor looks for the blocker named correctly, a reason that is about the patient’s experience, and a better reply that reflects and invites more without arguing.',
          after: 'Named, explained, rewritten. That is how a process recording makes you better.',
        },
      },
      { say: 'Notice what you just did. You did not grade the nurse as bad. You named the habit, said why, and wrote the better line. That is how you grow.' },
      {
        note: {
          prompt: 'Which blocker do you think you use most? Write a time you used it, and the better reply.',
          example: 'I give advice too fast. My friend said she was tired, and I said, “Go to bed earlier.” Better: “Tired how? Tell me more.”',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: the mental status exam, the way a psychiatric nurse describes a mind on paper, so the next shift sees what you saw.' },
    ],
    recap: [
      'A process recording puts a talk on paper in four columns: his words, yours, your technique, and a better reply. No names.',
      'Meet anger by naming it, not defending. Meet “you’re the only one” by widening it to the team.',
      'Never promise a secret. State the safety limit before he speaks, and still invite him to talk.',
      'After every talk, check for advice, false comfort, “why”, talking too much and changing the subject.',
    ],
    words: [
      { term: 'process recording', means: 'a written record of a conversation, close to word for word, with the techniques used and better replies, kept for learning' },
      { term: 'blocker', means: 'a reply that shuts a conversation down, such as advice, false reassurance or a “why” question' },
      { term: 'splitting', means: 'seeing people as all good or all bad, which can divide a care team if staff take sides' },
      { term: 'self-check', means: 'reviewing your own words after a talk to find habits to change' },
    ],
    homework: {
      deed: 'Write a process recording of an everyday talk and find one blocker',
      how: '1. Ask a friend or family member if you may practice listening while they talk for ten minutes about something on their mind.\n2. Right after, write a four-column process recording of the five most important exchanges: what they said, what you said, the technique, a better reply.\n3. Use no names.\n4. Keep it to an everyday topic. If they mention hurting themselves, stop practicing and help them reach 988 or a doctor.\n5. Circle the one blocker you caught, and write the better line beside it. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'nurs303-6',
    title: 'Practice: the mental status exam',
    minutes: 13,
    goals: [
      'Name the parts of a mental status exam in order',
      'Describe what you observe in objective words, not labels',
      'Write a short mental status note a coworker can trust',
    ],
    steps: [
      {
        say: 'Today you learn to describe a mind the way you describe a wound: carefully, in order, in words anyone can check.',
        board: {
          title: 'NURS 303 · Lesson 6: The mental status exam',
          lines: [
            'A snapshot of a mind, today',
            'From appearance to judgment, in order',
            'Describe, do not label',
            'A short note the next shift can use',
          ],
        },
      },
      { say: 'The mental status exam is a snapshot. It says how he is right now, not his diagnosis. Two hours later it may differ, and that change matters.' },
      {
        say: 'Learn the order. You do most of it by watching and listening while you talk. Only a few parts need direct questions.',
        board: {
          title: 'The parts, in order',
          lines: [
            'Appearance and behavior: dress, hygiene, eye contact',
            'Speech: rate, volume, amount',
            'Mood (his words) and affect (what you see)',
            'Thought process, thought content, perception',
            'Cognition, insight and judgment',
          ],
        },
      },
      { say: 'Mood is what he says, in his words: “I feel empty.” Affect is what you see: flat, tearful, bright. Write both. They may not match.' },
      { say: 'Thought process is how he thinks: logical, or jumping from topic to topic. Thought content is what he thinks about: fears, delusions, suicide.' },
      { say: 'Perception means hallucinations: hearing, seeing or feeling things others do not. Cognition is orientation, attention and memory.' },
      {
        check: {
          ask: 'A patient says, “I’m fine, really,” while crying and looking at the floor. How do you document mood and affect?',
          replies: [
            'Mood: fine. Affect: normal.',
            'Mood: “I’m fine, really.” Affect: tearful, downcast, does not match the stated mood.',
            'Mood: depressed. Affect: depressed.',
            'Leave both blank until he tells the truth',
          ],
          right: 1,
          why: 'Mood is his own words, in quotes. Affect is what you observe. Saying the two do not match is an important finding, not a judgment.',
        },
      },
      {
        say: 'A label is your conclusion. A description is the evidence. The next nurse can judge a description. A label only passes on your opinion.',
        board: {
          title: 'Describe, do not label',
          lines: [
            'Not “bizarre”: “wearing three coats indoors in July”',
            'Not “paranoid”: “states staff are poisoning his food”',
            'Not “uncooperative”: “declined to answer questions”',
            'Not “manic”: “talked fast, could not be interrupted”',
            'Quote him when you can',
          ],
        },
      },
      { say: 'Labels also follow a patient for years. “Difficult” in a chart can change how every new nurse walks into the room. Write what you saw and heard.' },
      {
        lab: {
          title: 'A mental status exam with Mr. Alder',
          at: 1,
          intro: 'Come to the patient bed. Mr. Alder has been here three days. Do a mental status exam as you talk, then pick the words for your note.',
          steps: [
            {
              do: 'Observe as you sit down',
              see: 'He is in a hospital gown, hair uncombed, unshaven. He looks at you briefly, then at the window. He moves slowly. His speech is quiet and slow, with long pauses.',
            },
            {
              do: 'Ask about his mood',
              see: '“How would you describe your mood?” He says, “Gray. Like everything’s gray.” His face barely moves, even when he talks about his grandson.',
            },
            {
              do: 'Pick the word for his affect',
              ask: 'Which describes his affect best?',
              replies: [
                'Flat: little change in his face, even on a happy topic',
                'Labile: quick swings from crying to laughing',
                'Bright and full',
              ],
              right: 0,
              why: 'Little or no change in expression, even when the topic changes, is a flat or blunted affect. Labile means fast, large swings.',
            },
            {
              do: 'Check orientation and thinking',
              see: 'He knows his name, the hospital, the date and why he is here. His answers are slow but logical. He denies voices. Asked about suicide, he says, “I think about not waking up, but I have no plan.”',
            },
            {
              do: 'Choose the line for your note',
              ask: 'Which line belongs in your note?',
              replies: [
                'Pt very depressed and a sad case.',
                'Pt states “I think about not waking up, but I have no plan.” Reported to charge RN.',
                'Pt is suicidal.',
              ],
              right: 1,
              why: 'His exact words, plus what you did, let anyone judge the risk. “Suicidal” alone is a label, and “sad case” is an opinion.',
            },
          ],
          record: 'In your own words: what was the difference between his mood and his affect today?',
          after: 'You watched, asked a few questions, and wrote evidence instead of labels. That is a mental status exam.',
        },
      },
      {
        say: 'Insight is whether he sees that he is ill. Judgment is whether he makes safe choices. Give an example of each in your note, not just “poor.”',
        board: {
          title: 'Insight and judgment',
          lines: [
            'Insight: does he see that he is ill?',
            'Judgment: does he make safe choices?',
            'Write an example, not just “good” or “poor”',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best way to document a patient’s judgment?',
          replies: [
            'Judgment: poor.',
            'Judgment: impaired; walked into traffic yesterday “to test if the cars would stop.”',
            'Judgment: crazy.',
          ],
          right: 1,
          why: 'An example tells the next nurse how impaired and in what way. “Poor” alone cannot be checked, and “crazy” is a label with no place in a chart.',
        },
      },
      { say: 'Now write one. You have the facts. Turn them into a short note, in order, with a quote, and no labels.' },
      {
        code: {
          title: 'Write a short mental status note',
          kind: 'write',
          prompt: 'Facts: Ms. Lane, 34, neatly dressed, talks fast and loud, hard to interrupt, says “I’ve never felt better, I don’t need sleep,” smiling, jumps between topics, no voices, knows the date and place. Write a 4 to 8 sentence note, in order, with no labels.',
          starter: 'Pt is manic and bizarre.',
          tests: [
            { name: 'Between 4 and 8 sentences', sentences: [4, 8] },
            { name: 'Describes appearance', uses: '(dress|groom|hygiene|appear)', flags: 'i' },
            { name: 'Describes speech', uses: '(speech|talk|spoke|speak)', flags: 'i' },
            { name: 'Quotes her mood', uses: '[“"][^”"]{5,}[”"]' },
            { name: 'Names her affect', uses: 'affect', flags: 'i' },
            { name: 'Describes her thinking', uses: '(thought|topic)', flags: 'i' },
            { name: 'Notes orientation', uses: '(orient|date and place)', flags: 'i' },
            { name: 'No labels', lacks: '\\b(manic|bizarre|crazy|psycho|difficult)\\b', flags: 'i' },
          ],
          hints: [
            'Go in order: appearance, speech, mood in quotes, affect, thought, perception, cognition.',
            'Write “Mood:” and then her own words in quotation marks. Describe the fast talk instead of calling it manic.',
          ],
          solution: 'Ms. Lane is a 34-year-old woman, neatly dressed and groomed. Her speech is rapid and loud, and she is hard to interrupt. Mood: “I’ve never felt better, I don’t need sleep.” Affect: smiling and bright. Thought process: she jumps quickly from topic to topic. She denies hearing voices. She is oriented to the date and place.',
          review: 'The professor looks for the parts in order, her mood in her own words, observed details in place of labels, and nothing a coworker could not check.',
          after: 'You never wrote “manic.” The provider may diagnose it. Your job is to give the evidence so clearly that the diagnosis is easy to check.',
        },
      },
      {
        explain: {
          ask: 'Why is “Pt is paranoid” a weaker line in a chart than a quote of what he said?',
          look: ['label', 'evidence', 'quote', 'next nurse'],
          model: '“Paranoid” is a conclusion. A quote is the evidence, so the next nurse can judge it herself and see whether it changes. Labels can also bias everyone who reads the chart later.',
        },
      },
      { pause: PAUSE },
      { say: 'Repeat the exam each shift. A change, like new voices or a sudden calm, is often the first sign that something has shifted.' },
      { say: 'Next time: medicines. You practice catching the side effects that matter most, some of them emergencies.' },
    ],
    recap: [
      'The MSE is a snapshot, in order: appearance and behavior, speech, mood and affect, thought, perception, cognition, insight and judgment.',
      'Mood is his words, in quotes. Affect is what you see. Note when the two do not match.',
      'Describe, do not label: write what you saw and heard, quote him, and give an example for insight and judgment.',
    ],
    words: [
      { term: 'mental status exam', means: 'an ordered description of how a person looks, speaks, feels and thinks right now' },
      { term: 'mood', means: 'how the person says he feels, recorded in his own words' },
      { term: 'affect', means: 'the feeling you observe in his face, voice and body, such as flat, tearful or bright' },
      { term: 'thought process', means: 'how a person’s thoughts connect: logical, or jumping between topics' },
      { term: 'thought content', means: 'what a person is thinking about, such as fears, delusions or suicide' },
      { term: 'insight', means: 'how well a person understands that he is ill and needs care' },
      { term: 'judgment', means: 'a person’s ability to make safe, sensible choices' },
    ],
    homework: {
      deed: 'Write a practice mental status note about a character in a film or show',
      how: '1. Pick a ten-minute scene from a film or TV show in which a character is under strain.\n2. Watch it once for the story, then again with your notebook.\n3. Write a note in order: appearance, behavior, speech, mood (a quote), affect, thought, perception, cognition, insight and judgment, with no labels.\n4. Underline any word that is a conclusion, and rewrite it as what you saw. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'nurs303-7',
    title: 'Practice: side effects you must catch',
    minutes: 14,
    goals: [
      'Tell the early movement side effects of antipsychotics from tardive dyskinesia',
      'Tell neuroleptic malignant syndrome from serotonin syndrome, and act',
      'Name the checks for second-generation antipsychotics and clozapine',
    ],
    steps: [
      {
        say: 'In Unit 1 you met the main drug groups. Today you practice spotting the side effects a nurse sees first, on harder cases.',
        board: {
          title: 'NURS 303 · Lesson 7: Side effects to catch',
          lines: [
            'Movement side effects, early and late',
            'Two emergencies that look alike',
            'The slow harms: weight, sugar, lipids',
            'Clozapine: the blood count',
          ],
        },
      },
      {
        say: 'These are extrapyramidal side effects, or EPS. They come from blocking dopamine, more often with first-generation drugs like haloperidol.',
        board: {
          title: 'Movement side effects (EPS)',
          lines: [
            'Acute dystonia: hours to days; neck, eye or jaw spasm',
            'Akathisia: inner restlessness, cannot sit still',
            'Parkinsonism: stiff, slow, shuffling, tremor',
            'Tardive dyskinesia: months to years; lips, tongue',
          ],
        },
      },
      { say: 'Acute dystonia is scary and can block the airway if it reaches the throat. Report it now. It often eases fast with benztropine or diphenhydramine.' },
      { say: 'Akathisia is often mistaken for anxiety or agitation. Ask, “Do you feel restless inside?” More antipsychotic can make it worse.' },
      { say: 'Tardive dyskinesia may not go away. Nurses screen for it with the AIMS, a short movement exam, at regular times while a patient takes these drugs.' },
      {
        check: {
          ask: 'Two days after starting haloperidol, a patient’s neck twists to one side and his eyes roll up. He is scared. What is this?',
          replies: [
            'Tardive dyskinesia',
            'Acute dystonia',
            'A seizure he is faking',
            'Normal adjustment to the drug',
          ],
          right: 1,
          why: 'Sudden spasms of the neck, eyes or jaw in the first days are acute dystonia. Report it now; it usually eases fast with the ordered medicine. TD comes after months.',
        },
      },
      {
        say: 'Neuroleptic malignant syndrome and serotonin syndrome both bring fever and confusion. The clues are the drug, the speed and the muscles.',
        board: {
          title: 'Two emergencies',
          lines: [
            'NMS: an antipsychotic; builds over days',
            'NMS: “lead-pipe” rigidity, high fever, high CK',
            'Serotonin syndrome: serotonin drugs; within hours',
            'SS: agitation, jerking reflexes (clonus), diarrhea',
            'Both: hold the drug, call now, cool, support',
          ],
        },
      },
      { say: 'In NMS the muscles are stiff like a lead pipe. In serotonin syndrome they twitch and jerk, often most in the legs. Both can kill.' },
      {
        lab: {
          title: 'A fever on the unit',
          at: 2,
          intro: 'Come to the medication cart. Caleb is about to give a dose of haloperidol, but his patient has a fever. Help him decide.',
          steps: [
            {
              do: 'Read the chart',
              see: 'Haloperidol was started four days ago and raised yesterday. Today: temperature 39.8 °C (103.6 °F), blood pressure swinging from 160/100 to 110/70, sweating, confused, arms stiff when you move them.',
            },
            {
              do: 'Name the problem',
              ask: 'What does this look like?',
              replies: ['Neuroleptic malignant syndrome', 'Serotonin syndrome', 'A simple cold'],
              right: 0,
              why: 'A new or raised antipsychotic, fever, rigid muscles, confusion and unstable blood pressure point to NMS. Serotonin syndrome follows serotonin drugs, with jerking reflexes.',
            },
            {
              do: 'Decide about the dose',
              ask: 'What does Caleb do with the haloperidol?',
              replies: ['Give it to calm the patient', 'Hold it and call the provider now', 'Give half the dose'],
              right: 1,
              why: 'The drug is the likely cause. Hold it, call the provider right away, and call a rapid response if he is unstable. Minutes matter.',
            },
            {
              do: 'Support the patient',
              see: 'You stay with him. The provider orders a CK level, IV fluids and cooling. Caleb checks vital signs often and writes exact times and numbers. The CK comes back very high.',
            },
          ],
          record: 'In your own words: which findings made you think NMS and not serotonin syndrome?',
          after: 'You held the dose and called. With NMS, stopping the cause is the first treatment.',
        },
      },
      { say: 'Now the slow harms. Many second-generation antipsychotics, like olanzapine, raise weight, blood sugar and cholesterol. Over years these shorten lives.' },
      {
        say: 'People with serious mental illness die years earlier than others on average, much of it from heart disease. Your measurements help catch it.',
        board: {
          title: 'Checks on second-generation drugs',
          lines: [
            'Weight and BMI: at the start, then often early on',
            'Waist and blood pressure',
            'Fasting glucose or A1c, and a lipid panel',
            'Ask about diet, activity and smoking',
          ],
        },
      },
      {
        solve: {
          title: 'Weight gain on olanzapine',
          prompt: 'A patient weighed 80 kg when olanzapine was started. Twelve weeks later he weighs 86 kg. What percent of his starting weight has he gained? A gain of 5 percent or more is a common point to talk with the provider.',
          answer: 7.5,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'Find the gain first: 86 − 80.',
            '6 kg out of a starting weight of 80 kg.',
            '6 ÷ 80 = 0.075, which is 7.5 percent.',
          ],
          solution: '86 − 80 = 6 kg gained. 6 ÷ 80 = 0.075 = 7.5 percent. That is above 5 percent, so you report it, and the team talks with him about food, activity or a different drug.',
          after: 'A number turns “he looks heavier” into a finding the team acts on.',
        },
      },
      { say: 'Clozapine helps when other drugs fail, but it can drop the white cells called neutrophils. The absolute neutrophil count is checked on a set schedule.' },
      {
        check: {
          ask: 'A patient on clozapine says he has a sore throat and a fever. What do you do?',
          replies: [
            'Tell him it is just a cold',
            'Report it now; he may need a blood count to check his neutrophils',
            'Give the next dose with extra fluids',
            'Wait a week and see',
          ],
          right: 1,
          why: 'Fever or a sore throat may be an infection from low neutrophils, a known danger of clozapine. Report it so the provider can check his count today.',
        },
      },
      {
        note: {
          prompt: 'Make a pocket card in your own words: three differences between NMS and serotonin syndrome.',
          example: 'NMS: antipsychotic, days, stiff. SS: serotonin drug, hours, jerky reflexes. Both: hold the drug and call.',
        },
      },
      { pause: PAUSE },
      { say: 'Side effects are a big reason people stop their medicine. Ask about them every day, take them seriously, and he is more likely to keep going.' },
      { say: 'Next time: scoring withdrawal and suicide risk with the tools units use every day.' },
    ],
    recap: [
      'EPS: acute dystonia in days, akathisia and parkinsonism; tardive dyskinesia after months. Screen with the AIMS.',
      'NMS: antipsychotic, days, lead-pipe rigidity, high fever, high CK. Serotonin syndrome: hours, clonus, agitation. Hold the drug and call.',
      'Second-generation drugs need weight, waist, blood pressure, glucose and lipids checked. On clozapine, report fever or sore throat at once.',
    ],
    words: [
      { term: 'extrapyramidal side effects (EPS)', means: 'movement problems from dopamine-blocking drugs: dystonia, akathisia, parkinsonism' },
      { term: 'akathisia', means: 'a strong inner restlessness, an urge to keep moving' },
      { term: 'tardive dyskinesia', means: 'late, often lasting involuntary movements of the mouth, tongue or limbs' },
      { term: 'AIMS', means: 'the Abnormal Involuntary Movement Scale, a short exam to screen for tardive dyskinesia' },
      { term: 'neuroleptic malignant syndrome', means: 'a rare, dangerous reaction to antipsychotics: fever, rigid muscles, confusion, unstable vital signs' },
      { term: 'serotonin syndrome', means: 'a dangerous excess of serotonin: agitation, jerking reflexes, fever, often within hours of a drug change' },
      { term: 'absolute neutrophil count', means: 'the number of infection-fighting neutrophils in the blood, checked often on clozapine' },
    ],
    homework: {
      deed: 'Make a one-page side effect card from a real drug label',
      how: '1. Go to DailyMed, a free site of the U.S. National Library of Medicine, and open the label for one antipsychotic, such as olanzapine or haloperidol.\n2. Find its boxed warning and its warnings on NMS, tardive dyskinesia and metabolic changes.\n3. Make a one-page card in your own words: what to watch for, what to measure, and when to call the provider.\n4. Write the label’s date at the bottom and keep the card.',
      link: 'https://dailymed.nlm.nih.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'nurs303-8',
    title: 'Practice: scoring withdrawal and suicide risk',
    minutes: 14,
    goals: [
      'Score a CIWA-Ar and say what the score means for care',
      'Use the COWS to time a buprenorphine start safely',
      'Ask the Columbia screener questions and tell when the answers mean high risk',
    ],
    steps: [
      {
        say: 'Units do not guess. They score. Today you practice three tools you will meet on almost every psychiatric and medical unit in the U.S.',
        board: {
          title: 'NURS 303 · Lesson 8: Scoring tools',
          lines: [
            'CIWA-Ar: alcohol withdrawal',
            'COWS: opioid withdrawal',
            'Columbia screener: suicide risk',
            'A score guides care; your eyes still count',
          ],
        },
      },
      {
        say: 'The CIWA-Ar scores alcohol withdrawal. Many units give a benzodiazepine by the score, called symptom-triggered dosing. The protocol sets the cutoffs.',
        board: {
          title: 'CIWA-Ar',
          lines: [
            'Nausea, tremor, sweats, anxiety, agitation',
            'Touch, hearing and sight changes, headache',
            'Nine items 0–7, orientation 0–4: top score 67',
            'Often: under 8–10 mild; over 15 severe',
            'Your unit’s protocol sets the numbers',
          ],
        },
      },
      { say: 'It only works if the patient can answer. If he is too sleepy or confused to talk, the score is not reliable. Tell the provider.' },
      {
        solve: {
          title: 'Score a CIWA-Ar',
          prompt: 'Your patient scores: nausea 2, tremor 3, sweats 2, anxiety 3, agitation 2, touch changes 1, hearing changes 0, visual changes 1, headache 1, orientation 0. What is his total?',
          answer: 15,
          hints: [
            'Add all ten numbers.',
            'The first five: 2 + 3 + 2 + 3 + 2 = 12.',
            '12 + 1 + 0 + 1 + 1 + 0 = 15.',
          ],
          solution: '2 + 3 + 2 + 3 + 2 + 1 + 0 + 1 + 1 + 0 = 15. On many protocols that is moderate withdrawal and calls for medicine and closer checks. Follow your unit’s protocol.',
          after: 'A clear number you can hand off. Rescore on schedule, and sooner if he changes.',
        },
      },
      {
        say: 'The COWS scores opioid withdrawal. One key use: buprenorphine is started only once a patient is in enough withdrawal.',
        board: {
          title: 'COWS',
          lines: [
            'Eleven signs: pulse, sweats, restlessness, pupils',
            'Aches, runny nose, stomach upset, tremor, yawning',
            'Anxiety, gooseflesh skin',
            '5–12 mild · 13–24 moderate · 25–36 moderately severe',
            'Over 36 severe',
          ],
        },
      },
      { say: 'Started too early, buprenorphine can make withdrawal suddenly much worse. That is precipitated withdrawal. The prescriber sets the starting score.' },
      { say: 'Pupils are large in withdrawal and small after recent opioid use. Look and measure; do not guess.' },
      {
        check: {
          ask: 'A patient’s COWS is 6, and the order says to start buprenorphine at a COWS of 12 or more. What do you do?',
          replies: [
            'Give it now, since he wants it',
            'Wait, rescore as ordered, and give it when the score reaches the ordered level',
            'Give a double dose later',
            'Ignore the order',
          ],
          right: 1,
          why: 'Given too early, buprenorphine can cause precipitated withdrawal. Follow the order, rescore on time, and keep him as comfortable as the orders allow meanwhile.',
        },
      },
      {
        say: 'The Columbia Suicide Severity Rating Scale has a short screener. Read the questions as written. Plain words, no softening.',
        board: {
          title: 'Columbia screener (C-SSRS)',
          lines: [
            '1 Wished you were dead? 2 Thoughts of killing yourself?',
            '3 Thought about how? 4 Any intention to act?',
            '5 Worked out a plan, and intend to carry it out?',
            '6 Ever done or prepared anything to end your life?',
            'Yes to 4 or 5, or 6 in the past 3 months: high risk',
          ],
        },
      },
      { say: 'Questions 1 to 5 ask about the past month. If he says no to question 2, skip to question 6. Question 6 asks about ever, then the past three months.' },
      { say: 'In the U.S., The Joint Commission asks hospitals to screen patients treated mainly for behavioral health with a validated tool. This is a common one.' },
      {
        lab: {
          title: 'The Columbia screener with Mr. Alder',
          at: 1,
          intro: 'Come to the patient bed. It is Mr. Alder’s fourth day. Read him the screener as written, and we will score it together.',
          steps: [
            {
              do: 'Ask questions 1 and 2',
              see: '“In the past month, have you wished you were dead or could go to sleep and not wake up?” “Yes.” “Have you had any actual thoughts of killing yourself?” A long pause. “Yes. Some nights.”',
            },
            {
              do: 'Ask questions 3 to 5',
              see: '“Have you thought about how?” “Pills, maybe.” “Any intention of acting on it?” “No. My grandson.” “Have you worked out the details of a plan?” “No.”',
            },
            {
              do: 'Ask question 6',
              see: '“Have you ever done anything, started to do anything, or prepared to do anything to end your life?” “No. Never.”',
            },
            {
              do: 'Judge the risk',
              ask: 'Yes to 1, 2 and 3; no to 4, 5 and 6. What level does the screener show?',
              replies: [
                'None: no follow-up needed',
                'Moderate: report it today and follow the unit’s precautions',
                'High: he said yes to 4 or 5',
              ],
              right: 1,
              why: 'Yes to question 3 with no intent, plan or recent behavior is usually rated moderate. Report it, follow the precautions, and note his reason to live: his grandson.',
            },
            {
              do: 'Act on what he said',
              see: 'You tell the charge nurse and the provider, chart his answers in his words, and ask for his room to be checked for things he could use, as the unit’s policy says.',
            },
          ],
          record: 'In your own words: why read the questions as written, instead of softening them?',
          after: 'You asked plainly, scored it and acted. Note what keeps him going, too. It belongs in his safety plan.',
        },
      },
      { say: 'A tool helps; it does not decide for you. A sudden calm after deep despair is a warning even when the score is low. Trust what you see, too.' },
      {
        check: {
          ask: 'A patient’s risk went from moderate to “no risk” overnight. He is suddenly calm and giving away his things. What do you do?',
          replies: [
            'Lower his precautions because the score is low',
            'Treat it as a warning sign and report it now',
            'Congratulate him on his progress',
            'Rescore next week',
          ],
          right: 1,
          why: 'A sudden calm after despair, and giving away belongings, can mean he has made a decision. Report it at once. Your judgment counts as much as a single score.',
        },
      },
      {
        explain: {
          ask: 'Why do units use scored tools like the CIWA-Ar and the Columbia screener instead of just each nurse’s impression?',
          look: ['consistent', 'compare', 'shift', 'protocol'],
          model: 'A score is the same from nurse to nurse and shift to shift, so a change stands out and the protocol can act on it. Impressions vary. Still, a score adds to judgment; it does not replace it.',
        },
      },
      { pause: PAUSE },
      { say: 'Score honestly. Round a score up to get a patient medicine sooner, or down to avoid a call, and the whole system fails him.' },
      { say: 'That ends Unit 2. You can steady a hard talk, write an MSE, catch side effects and score risk. Next unit: the job itself, case by case.' },
    ],
    recap: [
      'The CIWA-Ar scores alcohol withdrawal on ten items, up to 67. Your unit’s protocol sets which score gets medicine.',
      'The COWS scores opioid withdrawal on eleven signs. Buprenorphine waits for the ordered score, to avoid precipitated withdrawal.',
      'Read the Columbia screener as written. Yes to 4 or 5, or 6 in the past three months, is high risk. A score adds to judgment, never replaces it.',
    ],
    words: [
      { term: 'CIWA-Ar', means: 'the Clinical Institute Withdrawal Assessment for Alcohol, revised: a ten-item withdrawal score' },
      { term: 'symptom-triggered dosing', means: 'giving medicine based on a measured score instead of on a fixed schedule' },
      { term: 'COWS', means: 'the Clinical Opiate Withdrawal Scale: eleven signs scored to measure opioid withdrawal' },
      { term: 'precipitated withdrawal', means: 'sudden, severe withdrawal caused by starting buprenorphine too soon after other opioids' },
      { term: 'Columbia screener (C-SSRS)', means: 'a short, validated set of questions about suicidal thoughts and behavior' },
    ],
    homework: {
      deed: 'Score two practice CIWA-Ar cases and read the Columbia screener aloud',
      how: '1. Find a copy of the CIWA-Ar form online.\n2. Make up two patients on paper, one mild and one severe, score every item, and write each total.\n3. Open the Columbia screener on the Columbia Lighthouse Project site.\n4. Read its six questions aloud three times, as written, until they sound natural in your voice.\n5. Save your two scored cases with the date.',
      link: 'https://cssrs.columbia.edu',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'nurs303-9',
    title: 'On the job: admission day on the unit',
    minutes: 14,
    goals: [
      'Explain voluntary and involuntary admission, and the rights a patient keeps',
      'Check a patient’s belongings for safety, with respect',
      'Give a clear SBAR handoff at the end of an admission',
    ],
    steps: [
      {
        say: 'Welcome to Unit 3. For four lessons we work real cases the way nurses are paid to. Today: admitting a patient to an inpatient psychiatric unit.',
        board: {
          title: 'NURS 303 · Lesson 9: Admission day',
          lines: [
            'Unit 3: On the Job',
            'A real admission, from the door to the handoff',
            'Voluntary or involuntary, and her rights',
            'The safety check, observation level, SBAR',
          ],
        },
      },
      { say: 'Meet Ms. Reyes, 27. Her sister brought her to the emergency department after she stopped eating and wrote goodbye letters. She is coming to our unit.' },
      {
        say: 'Every state has its own law. Many allow an emergency hold of about 72 hours for evaluation, then a court hearing for longer. Learn your state’s rules.',
        board: {
          title: 'How people are admitted (U.S.)',
          lines: [
            'Voluntary: she signs herself in',
            'Involuntary: a legal hold for danger to self or others',
            'In many states, also for being unable to care for herself',
            'Who, how long and what next differ: check your state',
            'A hold does not take away all her rights',
          ],
        },
      },
      { say: 'Patients keep rights: to be told them in writing, to talk with a lawyer, to have calls and visitors unless limited for safety, and to humane care.' },
      { say: 'Most can refuse medicine, too, except in an emergency or under a court order. When a right is limited, the reason goes in the chart.' },
      {
        check: {
          ask: 'Ms. Reyes is on an involuntary hold. She asks to call a lawyer. What do you do?',
          replies: [
            'Refuse, because she is on a hold',
            'Help her make the call; patients on holds keep the right to a lawyer',
            'Tell her she must wait until discharge',
            'Call the lawyer for her and tell him her history',
          ],
          right: 1,
          why: 'A hold limits leaving, not her right to a lawyer. Help her call in private. Never share her health information without her consent or a legal reason.',
        },
      },
      { say: 'Milieu means the unit itself as a place of care: routine, groups, meals and calm rules. You help keep it safe and predictable for everyone.' },
      {
        say: 'Units remove things that can be used for hanging, cutting or burning. Hanging is the most common way patients die by suicide in hospitals.',
        board: {
          title: 'The safety check',
          lines: [
            'Explain why, ask for her help, two staff present',
            'A belongings list: what is kept, stored or sent home',
            'Store cords, belts, laces, sharps, glass, lighters',
            'Check gifts and deliveries later, too',
            'Dignity and privacy throughout',
          ],
        },
      },
      { say: 'Tell her why first: “We check everyone’s things to keep the unit safe. Can you go through them with me?” Searching in silence feels like blame.' },
      {
        lab: {
          title: 'Admitting Ms. Reyes',
          at: 1,
          intro: 'Come to the patient bed. Today the mannequin is Ms. Reyes. She sits with her bag in her lap and will not look up. Admit her with me.',
          steps: [
            {
              do: 'Introduce yourself and the unit',
              see: 'You sit and say your name, then: “This is a locked unit, and you’re safe here. I’ll show you around and help you settle in.” She whispers, “I just want to sleep.”',
            },
            {
              do: 'Start the belongings check',
              ask: 'How do you start?',
              replies: [
                'Take the bag and look through it',
                'Say every patient’s things are checked for safety, and ask her to do it with you',
                'Skip it, because she is quiet',
              ],
              right: 1,
              why: 'Explaining and asking for her help keeps her dignity and trust. Quiet patients are not low risk; every bag is checked.',
            },
            {
              do: 'Go through the bag together',
              see: 'Inside: a phone charger, a scarf, a razor, a framed photo of a dog and a notebook. You list each item. The charger, scarf, razor and frame go to storage. The photo comes out of the frame for her room.',
            },
            {
              do: 'Do a 15-minute check',
              ask: 'The provider orders checks every 15 minutes. What does each one involve?',
              replies: [
                'A glance at the door window',
                'Seeing her, seeing she is safe and breathing, and logging the time and place',
                'A check only at night',
              ],
              right: 1,
              why: 'Each check must actually see her and her safety, logged with the time, place and behavior. Vary the timing a little so the pattern is not predictable.',
            },
            {
              do: 'Ask what matters to her',
              see: 'You ask what helps her. “My dog. And my sister.” You write both in her care plan and tell her when visiting hours are.',
            },
          ],
          record: 'In your own words: how did you keep her dignity during the belongings check?',
          after: 'Safe, explained and respectful. She will remember how her first hour felt.',
        },
      },
      { say: 'At the end of your shift you hand her off. Use SBAR: Situation, Background, Assessment, Recommendation. Short, in order, and complete.' },
      {
        say: 'The handoff names the hold, the risk, the precautions and what comes next. The night nurse can act on it without asking twice.',
        board: {
          title: 'SBAR for Ms. Reyes',
          lines: [
            'S: 27-year-old woman admitted today on a hold',
            'B: stopped eating, wrote goodbye letters',
            'A: quiet, flat; high risk on screener; 15-min checks',
            'R: keep checks; offer food; sister visits at 6',
          ],
        },
      },
      {
        check: {
          ask: 'Which line belongs in the Assessment part of an SBAR handoff?',
          replies: [
            '“She’s a nice girl, just sad.”',
            '“High risk on the Columbia screener at 14:00; 15-minute checks; ate a quarter of dinner.”',
            '“Her sister lives on Pine Street.”',
          ],
          right: 1,
          why: 'Assessment is your findings as facts and numbers: the risk, the precautions, what you observed. Opinions and stray details do not help the next nurse.',
        },
      },
      {
        code: {
          title: 'Write the SBAR handoff',
          kind: 'write',
          prompt: 'Write an SBAR handoff for Ms. Reyes in 4 to 8 sentences, using the facts from the lab and the board. Start each part with S, B, A or R and a colon.',
          starter: 'She is fine, nothing to report.',
          tests: [
            { name: 'Between 4 and 8 sentences', sentences: [4, 8] },
            { name: 'Has an S: part', uses: '\\bS:' },
            { name: 'Has a B: part', uses: '\\bB:' },
            { name: 'Has an A: part', uses: '\\bA:' },
            { name: 'Has an R: part', uses: '\\bR:' },
            { name: 'Names the observation level', uses: '(15[- ]minute|observation|checks)', flags: 'i' },
            { name: 'Names the risk', uses: '(risk|suicid|screen)', flags: 'i' },
          ],
          hints: [
            'S is who she is and why she is here. B is what led up to it.',
            'A is your findings: affect, the screener result, the checks, what she ate. R is what the next nurse should do.',
          ],
          solution: 'S: Ms. Reyes is a 27-year-old woman admitted today on an involuntary hold. B: She stopped eating and wrote goodbye letters before her sister brought her in. A: She is quiet with a flat affect, she was high risk on the Columbia screener, and she is on 15-minute checks. She ate a quarter of her dinner. R: Please keep the checks, offer food and fluids, and expect her sister at six this evening.',
          review: 'The professor looks for all four parts in order, the hold, the risk level, the observation level and clear next steps, with facts in place of opinions.',
          after: 'A night nurse could take over from that without a single question. That is a good handoff.',
        },
      },
      {
        note: {
          prompt: 'Write the rights a patient on a hold keeps, as you would explain them to her in plain words.',
          example: 'You can call a lawyer. You get your rights in writing. You can have calls and visitors unless it is unsafe.',
        },
      },
      { pause: PAUSE },
      { say: 'The first days after admission, and the weeks after discharge, are high-risk times. A locked door does not make her safe. Your checks do.' },
      { say: 'Next time: mental health outside the psychiatric unit, on a medical floor at two in the morning.' },
    ],
    recap: [
      'Admission is voluntary or a legal hold, and the rules differ by state. Patients keep rights, in writing, including a lawyer.',
      'Check belongings with two staff, explained and respectful. Store cords, belts, sharps, glass and lighters, and list everything.',
      'Each observation check sees the patient and her safety, logged with the time. Hand off with SBAR: hold, risk, precautions, next steps.',
    ],
    words: [
      { term: 'voluntary admission', means: 'a patient agrees to be admitted and signs herself in' },
      { term: 'involuntary hold', means: 'a legal order keeping a person in a hospital for evaluation because of danger; rules differ by state' },
      { term: 'milieu', means: 'the unit as a whole, its people, routine and rules, used as part of care' },
      { term: 'observation level', means: 'how often staff must see a patient, such as every 15 minutes or one-to-one' },
      { term: 'ligature risk', means: 'anything that could be used for hanging, such as a cord, belt or fixed hook' },
      { term: 'SBAR', means: 'Situation, Background, Assessment, Recommendation: an ordered way to hand off or report' },
    ],
    homework: {
      deed: 'Look up your state’s psychiatric hold law and write a plain summary',
      how: '1. Search your state’s name with “involuntary psychiatric hold law” and find the official statute or a state agency page, not a blog.\n2. Write a half-page summary in plain words: who can start a hold, how long it lasts, what must happen next, and what rights the patient keeps.\n3. Note the source and the date.\n4. Write a sample SBAR handoff for an imaginary patient under those rules.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'nurs303-10',
    title: 'On the job: confusion on a medical floor',
    minutes: 14,
    goals: [
      'Tell delirium from dementia and depression',
      'Screen for delirium with the CAM and look for its cause',
      'Call the provider with a clear SBAR report',
    ],
    steps: [
      {
        say: 'Most patients with mental health needs are not on a psychiatric unit. They are on medical floors, in clinics and in the ED. Today we go there.',
        board: {
          title: 'NURS 303 · Lesson 10: On a medical floor',
          lines: [
            'Mental health is part of every unit',
            'Delirium, dementia or depression?',
            'The CAM: a short check at the bedside',
            'Finding the cause, and calling it in',
          ],
        },
      },
      { say: 'Meet Mr. Okafor, 78. He had hip surgery two days ago. Yesterday he chatted about his garden. Tonight he pulls at his IV and does not know where he is.' },
      {
        say: 'Delirium comes on fast and rises and falls through the day. It means something in the body is wrong. It is common after surgery in older adults.',
        board: {
          title: 'The three Ds',
          lines: [
            'Delirium: sudden, hours to days; attention comes and goes',
            'Dementia: slow, months to years; attention fine early',
            'Depression: weeks; sad, slowed, “I don’t know” answers',
            'Delirium is an emergency: find the cause',
            'They can occur together',
          ],
        },
      },
      { say: 'Delirium can be hyperactive, like Mr. Okafor, or hypoactive: quiet and sleepy. The quiet kind is missed most, because a quiet patient seems fine.' },
      {
        check: {
          ask: 'Which history points most to delirium rather than dementia?',
          replies: [
            'Memory slowly worse over three years',
            'Sudden confusion since last night that comes and goes, in a man clear yesterday',
            'Lifelong shyness',
            'Sad for two months since his wife died',
          ],
          right: 1,
          why: 'A sudden start and a course that rises and falls mark delirium. Dementia creeps over months or years. A slow change is worth reporting too, but it is not the same emergency.',
        },
      },
      {
        say: 'The Confusion Assessment Method, or CAM, takes a few minutes. Many hospitals have nurses screen older and ICU patients with a CAM tool each shift.',
        board: {
          title: 'The CAM',
          lines: [
            '1 Sudden onset or a fluctuating course, AND',
            '2 Inattention: loses track, cannot count back, AND',
            '3 Disorganized thinking, OR',
            '4 An altered level of consciousness',
            '1 + 2 + (3 or 4): delirium is likely',
          ],
        },
      },
      { say: 'Then look for causes. Infection, pain, low oxygen, a full bladder, constipation, dehydration, withdrawal and medicines are the usual list.' },
      { say: 'Common drug triggers in older adults: sleepy antihistamines like diphenhydramine, benzodiazepines and opioids. The Beers Criteria list them.' },
      {
        lab: {
          title: 'Mr. Okafor at two in the morning',
          at: 1,
          intro: 'Come to the bed. Tonight the mannequin is Mr. Okafor. It is two in the morning and he is trying to climb out of bed. Work it with me.',
          steps: [
            {
              do: 'Make him safe and calm',
              see: 'You lower the bed, turn on a soft light, and say slowly, “Mr. Okafor, I’m your nurse. You’re in the hospital. You had surgery on your hip.” He looks at you and stops pulling.',
            },
            {
              do: 'Check his attention',
              ask: 'He cannot say the months backward and drifts off mid-task. He was clear yesterday. What does the CAM show?',
              replies: [
                'Delirium is likely: sudden onset, inattention and disorganized thinking',
                'Dementia',
                'Nothing; it is night',
              ],
              right: 0,
              why: 'A sudden change plus inattention, with disorganized thinking, meets the CAM. Night does not explain it away. Report it.',
            },
            {
              do: 'Look for causes',
              see: 'His oxygen saturation is 89 percent. He has had no bowel movement in three days, and a bladder scan shows 700 mL. He was given diphenhydramine at 22:00 to help him sleep.',
            },
            {
              do: 'Choose your call',
              ask: 'What do you do now?',
              replies: [
                'Ask for a sedative and restraints',
                'Call the provider with the CAM, the oxygen, the bladder scan and the drug',
                'Wait for the day team',
              ],
              right: 1,
              why: 'Each finding is a likely cause the provider can treat. Sedatives and restraints can make delirium worse; they are a last resort.',
            },
            {
              do: 'Add care without drugs',
              see: 'You put on his glasses and hearing aids, write the date on his whiteboard and plan to call his daughter in the morning. The team bundles care so he can sleep.',
            },
          ],
          record: 'In your own words: which three findings were possible causes of his delirium?',
          after: 'Low oxygen, a full bladder and a risky drug. Fix the causes, and the confusion often clears.',
        },
      },
      {
        say: 'Now tell someone. Use SBAR again, and lead with the change: “He was clear yesterday; tonight the CAM is positive.”',
        board: {
          title: 'Calling the provider',
          lines: [
            'S: new confusion, CAM positive at 02:00',
            'B: 78, day 2 after hip repair, clear yesterday',
            'A: SpO2 89%, bladder 700 mL, no BM in 3 days',
            'A: diphenhydramine at 22:00',
            'R: please assess; oxygen, bladder, medicine review?',
          ],
        },
      },
      {
        check: {
          ask: 'A patient with delirium keeps pulling at his IV. What should come first?',
          replies: [
            'Wrist restraints right away',
            'Treat the cause, reorient him calmly, and protect the line with a sleeve or a sitter',
            'Turn off the lights and leave',
            'Give diphenhydramine to help him sleep',
          ],
          right: 1,
          why: 'Restraints and sleepy drugs can worsen delirium and cause harm. Treat the cause, reorient, and protect lines in less restrictive ways first.',
        },
      },
      { say: 'Delirium frightens families. Tell them it is common, that it often clears when the cause is treated, and that a familiar voice helps.' },
      { say: 'Depression on a medical floor is common too, and often missed. A short screen, the PHQ-2, then the PHQ-9, finds it.' },
      { say: 'Ask. Most patients are glad someone noticed. And a patient on any unit who talks of suicide gets the same direct questions you learned in lesson 4.' },
      {
        explain: {
          ask: 'Why is quiet, hypoactive delirium more dangerous to miss than the loud kind?',
          look: ['quiet', 'missed', 'cause', 'sleepy'],
          model: 'A quiet, sleepy patient looks like he is resting, so no one checks his attention. Its cause, like an infection or low oxygen, goes untreated longer. That is why units screen every shift.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: when less restrictive steps fail. Restraint and seclusion, the strict rules for them, and how to talk afterward.' },
    ],
    recap: [
      'Delirium is sudden and fluctuating; dementia is slow; depression can look like both. Delirium is an emergency with a cause to find.',
      'Screen with the CAM: sudden or fluctuating, plus inattention, plus disorganized thinking or altered alertness.',
      'Look for infection, low oxygen, retention, constipation, pain, withdrawal and drugs like diphenhydramine. Avoid restraints and sedatives.',
    ],
    words: [
      { term: 'delirium', means: 'a sudden, fluctuating disturbance of attention and thinking caused by a medical problem' },
      { term: 'hypoactive delirium', means: 'delirium in which the person is quiet and sleepy, easily missed' },
      { term: 'Confusion Assessment Method (CAM)', means: 'a short bedside screen for delirium' },
      { term: 'Beers Criteria', means: 'a list from the American Geriatrics Society of medicines that are often risky for older adults' },
      { term: 'reorientation', means: 'calmly telling a confused person where he is, the date and what is happening' },
    ],
    homework: {
      deed: 'Make a one-page family handout on delirium in the hospital',
      how: '1. Read the MedlinePlus page on delirium.\n2. Write a one-page handout for families, in plain words: what delirium is, that it is common and often clears, signs to tell the nurse about, and five ways a family can help (glasses, hearing aids, a familiar voice, photos, the date).\n3. Paste it into a free readability checker and aim for about a sixth- to eighth-grade level.\n4. Save the handout with the date.',
      link: 'https://medlineplus.gov/ency/article/000740.htm',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'nurs303-11',
    title: 'On the job: restraint, seclusion and the debrief',
    minutes: 14,
    goals: [
      'State when restraint or seclusion is allowed, and the U.S. rules around it',
      'Watch a restrained patient safely and release him as soon as he is safe',
      'Document the event and debrief with the patient and the team',
    ],
    steps: [
      {
        say: 'In lesson 4 you learned the ladder of least restriction. Today is its top rung, used rarely: restraint and seclusion, and the strict rules for them.',
        board: {
          title: 'NURS 303 · Lesson 11: When de-escalation fails',
          lines: [
            'Restraint and seclusion: the last step',
            'The U.S. rules, by the clock',
            'Watching a person who is restrained',
            'The debrief: with him and with the team',
          ],
        },
      },
      { say: 'Mr. Dale, 32, has psychosis. Staff talked with him for twenty minutes and offered a quiet room and medicine.' },
      { say: 'It did not work. He punched the wall, then swung at a nurse. Now someone may be hurt in the next minute. This is when restraint may be used.' },
      {
        say: 'These come from the federal Medicare rules most U.S. hospitals follow. Your state and hospital may add more. Learn your policy before you need it.',
        board: {
          title: 'The rules (U.S. hospitals, CMS)',
          lines: [
            'Only for immediate danger to self or others',
            'Never as punishment or for staff convenience',
            'An order each time; no “as needed” orders',
            'Order limits: 4 h adults, 2 h ages 9–17, 1 h under 9',
            'Seen face to face within 1 hour',
          ],
        },
      },
      { say: 'Release him as soon as he is safe, even if the order has time left. The order sets the longest allowed, not the amount to use.' },
      {
        check: {
          ask: 'An adult’s restraint order was written at 15:00. At 15:40 he is calm, talking clearly and agrees to stay safe. What do you do?',
          replies: [
            'Keep him restrained until 19:00',
            'Begin release per policy; restraint ends when the danger ends',
            'Add seclusion as well',
            'Wait for the next shift',
          ],
          right: 1,
          why: 'Restraint lasts only as long as the danger. Release follows your policy, often a step at a time with enough staff, and you document the time and his behavior.',
        },
      },
      {
        say: 'People have died in restraint, often from breathing problems in face-down holds. Watch his breathing above all. If he can’t breathe, act at once.',
        board: {
          title: 'While he is restrained',
          lines: [
            'Continuous watching, as your policy requires',
            'Breathing, circulation, skin and position',
            'Fluids, food, toilet and range of motion',
            'No face-down holds; no weight on the back or neck',
            'Document every check and the reason to continue',
          ],
        },
      },
      { say: 'If restraint and seclusion are used together, CMS requires continuous monitoring: in person, or by trained staff with audio and video close by.' },
      { say: 'A drug given to control behavior, not as standard treatment at a standard dose, can count as a chemical restraint. The same rules apply.' },
      {
        lab: {
          title: 'Watching Mr. Dale, then the debrief',
          at: 1,
          intro: 'Come to the patient bed. Mr. Dale is in four-point restraints, lying on his back. You are his one-to-one nurse for this hour.',
          steps: [
            {
              do: 'Check him every few minutes',
              see: 'You watch his chest rise, check his color and fingers, and ask, “How is your breathing?” “Fine. Get these off me.” His hands are pink, with a finger’s width under each cuff.',
            },
            {
              do: 'Offer care',
              ask: 'It has been 45 minutes. What do you offer?',
              replies: [
                'Nothing until he is released',
                'Water, the toilet, and moving each limb in turn, with enough staff',
                'Food passed through the door only',
              ],
              right: 1,
              why: 'Basic needs are rights, even in restraint. With enough staff, you offer fluids, toileting and range of motion, one limb at a time.',
            },
            {
              do: 'Look for readiness',
              see: 'His voice is quiet now. “I’m sorry about the nurse. The voices were screaming.” He can tell you where he is and agrees to go to his room.',
            },
            {
              do: 'Decide',
              ask: 'The order runs three more hours. What next?',
              replies: [
                'Keep the restraints on, to be safe',
                'Tell the charge nurse he meets release criteria and begin release per policy',
                'Make him promise never to do it again first',
              ],
              right: 1,
              why: 'He is calm and oriented, so the danger has passed. Release follows policy, and you document the time and what you saw.',
            },
            {
              do: 'Debrief with him',
              see: 'Later you sit with him. “What happened before it got that bad? What could we do sooner next time?” He says, “The TV room was too loud. Let me go to my room sooner.” You add it to his care plan.',
            },
          ],
          record: 'In your own words: what did Mr. Dale tell you that could prevent the next restraint?',
          after: 'The debrief turns a bad hour into a better plan. Units that debrief well use restraint less.',
        },
      },
      {
        say: 'The team debriefs too, as soon as it can. Staff who were hurt, and the patient, both need care and a report.',
        board: {
          title: 'The debrief',
          lines: [
            'With him: what led up to it, what would help sooner',
            'With the team: what worked, what to change',
            'Check everyone for injuries',
            'Update the care plan the same day',
          ],
        },
      },
      { say: 'Many psychiatric patients have lived through trauma. Being held down can feel like that trauma again. Trauma-informed care works to prevent it.' },
      { say: 'Use only the holds your hospital trained you in. Hospitals must report deaths linked to restraint or seclusion, as the CMS rule spells out.' },
      {
        check: {
          ask: 'Which is a proper reason for seclusion?',
          replies: [
            'He refused to go to group',
            'The unit is short-staffed tonight',
            'He is hitting staff and less restrictive steps have failed',
            'He swore at a nurse',
          ],
          right: 2,
          why: 'Only immediate danger to himself or others, when less restrictive steps have failed, justifies it. Refusing, staffing and swearing never do.',
        },
      },
      {
        code: {
          title: 'Document the restraint',
          kind: 'write',
          prompt: 'Write a 4 to 8 sentence restraint note for Mr. Dale, using 24-hour times: the behavior that required it, the less restrictive steps tried first, the times, your checks, and the release.',
          starter: 'Pt was restrained for being difficult.',
          tests: [
            { name: 'Between 4 and 8 sentences', sentences: [4, 8] },
            { name: 'Gives at least two times', count: '\\b\\d{1,2}:\\d{2}\\b', min: 2 },
            { name: 'Names the behavior', uses: '(hit|swung|punch|struck|kick)', flags: 'i' },
            { name: 'Names the less restrictive steps tried', uses: '(less restrictive|talked|quiet room|offered|de-?escalat)', flags: 'i' },
            { name: 'Records your checks', uses: '(breath|circulation|skin|monitor)', flags: 'i' },
            { name: 'Records the release', uses: 'releas', flags: 'i' },
            { name: 'No labels', lacks: '\\b(difficult|noncompliant|manipulative|bad)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the time and exactly what he did, then what staff tried first.',
            'Then the time restraints went on, the face-to-face check, your checks of breathing and skin, and the time of release.',
          ],
          solution: 'At 14:40 Mr. Dale punched the wall and swung at a nurse, saying the voices were screaming. Staff had talked with him for twenty minutes and offered a quiet room and oral medicine first. Four-point restraints were applied at 15:00 under a provider’s order, and he was seen face to face at 15:35. His breathing, circulation and skin were monitored continuously and stayed normal, and he was offered water and the toilet at 15:45. At 15:55 he was calm and oriented, and he was released per policy at 16:05.',
          review: 'The professor looks for exact times, the behavior described, the less restrictive steps tried first, the monitoring, and the release, with no labels.',
          after: 'Anyone reading that can see why it was needed, that it was done safely, and that it ended as soon as it could.',
        },
      },
      {
        note: {
          prompt: 'Write three questions you would ask a patient in a debrief after a restraint.',
          example: 'What was happening for you before it started? What helped, even a little? What should we do sooner next time?',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: the other end of the stay. Discharge, follow-up, family, and the community care that keeps people well.' },
    ],
    recap: [
      'Restraint and seclusion are only for immediate danger after less restrictive steps fail, never for punishment or convenience.',
      'U.S. hospital rules: an order each time, limits of 4, 2 or 1 hours by age, a face-to-face check within 1 hour, release when safe.',
      'Watch breathing, circulation and skin; offer fluids, toilet and movement. Debrief with him and the team, and update the plan.',
    ],
    words: [
      { term: 'restraint', means: 'any method that restricts a person’s free movement, such as cuffs or a hold' },
      { term: 'seclusion', means: 'keeping a person alone in a room he is not allowed to leave' },
      { term: 'chemical restraint', means: 'a drug used to control behavior that is not a standard treatment or dose for his condition' },
      { term: 'face-to-face evaluation', means: 'the in-person check, within one hour, by a provider or trained nurse after restraint or seclusion begins' },
      { term: 'debrief', means: 'a talk after an event about what led to it and what to do differently' },
      { term: 'trauma-informed care', means: 'care that assumes a person may have lived through trauma and avoids repeating it' },
    ],
    homework: {
      deed: 'Read the federal restraint rule and make a one-page clock card',
      how: '1. Open the CMS rule on patient rights (42 CFR 482.13) on the eCFR site.\n2. Find the parts on orders, time limits, the one-hour face-to-face evaluation and monitoring.\n3. Make a one-page card in your own words: when it is allowed, the time limits by age, what you check, and how release and the debrief work.\n4. Write the source and the date at the bottom.',
      link: 'https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-G/part-482/subpart-B/section-482.13',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'nurs303-12',
    title: 'On the job: discharge and the road home',
    minutes: 14,
    goals: [
      'Build a discharge plan that bridges the risky first weeks home',
      'Help a patient write a safety plan, including lethal means safety',
      'Teach back medicines, include family with consent, and hand off clearly',
    ],
    steps: [
      {
        say: 'Ms. Reyes is going home after nine days. Today you plan her discharge. In mental health, how a person leaves matters as much as how she arrives.',
        board: {
          title: 'NURS 303 · Lesson 12: Discharge',
          lines: [
            'Planning starts on day one',
            'The weeks after discharge are high risk',
            'A safety plan she wrote herself',
            'Follow-up within 7 days, and who to call',
          ],
        },
      },
      { say: 'The first weeks after a psychiatric discharge carry a high risk of suicide. A good plan builds the bridge between the unit and the next visit.' },
      { say: 'Plan from day one. Housing, insurance, transportation, work and who is at home all decide whether the plan can work.' },
      {
        say: 'A safety plan is written with her, in her words, not handed to her. A “no-suicide contract” is not a safety plan, and it is not recommended.',
        board: {
          title: 'A safety plan (Stanley and Brown)',
          lines: [
            '1 My warning signs · 2 Ways I can cope on my own',
            '3 People and places that take my mind off things',
            '4 People I can ask for help',
            '5 Professionals, and 988 by call or text',
            '6 Making my surroundings safe · My reasons to live',
          ],
        },
      },
      { say: 'Step 6 is lethal means safety. Ask about firearms and stored medicines. Storing guns away from home, or locked, saves lives.' },
      { say: 'Ask plainly and without judgment: “Is there a gun in your home?” Most families are willing to store one away for a while when they hear why.' },
      {
        check: {
          ask: 'Ms. Reyes says her husband keeps a handgun at home. What is the best response?',
          replies: [
            'Say nothing; it is his legal right',
            'Talk with her and the team about storing it away or locked for now, and add it to the plan',
            'Report her husband to the police',
            'Tell her she cannot go home',
          ],
          right: 1,
          why: 'Lethal means safety is a core part of the plan. Storing a gun outside the home, or locked with the ammunition apart, lowers risk. It is a safety talk, not a legal threat.',
        },
      },
      {
        say: 'Book the appointment before she leaves, with a date and time. A list of clinics to call is far weaker. Quality measures track follow-up within 7 days.',
        board: {
          title: 'Before she leaves',
          lines: [
            'An appointment booked within 7 days: date, time, place',
            'Medicines: what, why, side effects, refills',
            'Her safety plan, on paper and in her phone',
            'Family taught, with her consent',
            '988, call or text, any hour',
          ],
        },
      },
      { say: 'Teach the medicines again, short and plain, and ask her to say it back. That is teach-back. If she cannot say it, you have not taught it yet.' },
      {
        lab: {
          title: 'Discharge teaching with Ms. Reyes',
          at: 1,
          intro: 'Come to the patient bed. Ms. Reyes is packed, and her sister is here. Go over her plan with both of them.',
          steps: [
            {
              do: 'Ask before including her sister',
              see: '“Is it all right if your sister hears this?” She nods. “Yes. I want her to know.” You chart her consent.',
            },
            {
              do: 'Review her warning signs',
              see: 'She reads from her plan, in her own handwriting: “When I stop answering texts and sleep all day.” Her sister says, “I’ve seen that.” They agree her sister will check in if she goes quiet.',
            },
            {
              do: 'Teach back the medicine',
              ask: 'She says, “If I feel better, I can stop the sertraline.” What do you do?',
              replies: [
                'Agree; she knows her body',
                'Teach again: keep taking it, ask the prescriber before a change, and have her say it back',
                'Tell her sister to hide the pills',
              ],
              right: 1,
              why: 'Stopping suddenly risks relapse and discontinuation symptoms. Teach it again, then use teach-back until she says it correctly.',
            },
            {
              do: 'Check the follow-up',
              ask: 'Which is the strongest follow-up plan?',
              replies: [
                '“Call a clinic when you get home.”',
                'An appointment Tuesday at 10 at the Elm Street clinic, on paper and in her phone',
                '“See someone if it gets bad.”',
              ],
              right: 1,
              why: 'A booked appointment within 7 days, with a date, time and place, is far more likely to happen than a number to call.',
            },
            {
              do: 'Save the numbers',
              see: 'She saves 988 in her phone, and her sister does too. You hand her the plan and a medicine list. She says, “I feel like I know what to do now.”',
            },
          ],
          record: 'In your own words: why include her sister, and why only with her consent?',
          after: 'A plan in her words, an appointment booked, and a sister who knows the signs. That is a bridge home.',
        },
      },
      {
        say: 'Then hand off to the outpatient team with a discharge summary. Gaps between teams are where people fall.',
        board: {
          title: 'The handoff to outpatient care',
          lines: [
            'Diagnosis and the reason for admission',
            'Medicines, with any changes made here',
            'Risk level and the safety plan',
            'The appointment, and who to call with questions',
          ],
        },
      },
      { say: 'Some units make caring contacts: a call or a short note in the days after discharge. Brief contacts like these have been linked to lower suicide risk.' },
      { say: 'Tell families about free supports. In the U.S., NAMI runs classes and groups for families, and peer support specialists bring lived experience.' },
      {
        check: {
          ask: 'Which discharge plan best protects Ms. Reyes in her first week home?',
          replies: [
            'A pamphlet and a list of clinics',
            'A safety plan she wrote, lethal means addressed, and an appointment within 7 days',
            'A promise not to hurt herself',
            'Twice her usual supply of medicine',
          ],
          right: 1,
          why: 'Her own safety plan, safer surroundings and a booked follow-up together protect her. A promise does not, and a large supply of medicine adds risk.',
        },
      },
      {
        code: {
          title: 'Write the follow-up call',
          kind: 'write',
          prompt: 'Write what you would say on a caring call to Ms. Reyes two days after discharge, in 4 to 8 sentences: greet her, ask how she is, check her appointment and medicine, ask about safety, and remind her of 988.',
          starter: 'Hi. Bye.',
          tests: [
            { name: 'Between 4 and 8 sentences', sentences: [4, 8] },
            { name: 'Asks how she is', uses: '(how (are|have) you|how is it going|how are things|how have)', flags: 'i' },
            { name: 'Checks the appointment', uses: '(appointment|visit)', flags: 'i' },
            { name: 'Checks the medicine', uses: '(medic|sertraline|pill)', flags: 'i' },
            { name: 'Asks about safety', uses: '(safe|suicid|hurt(ing)? yourself)', flags: 'i' },
            { name: 'Reminds her of 988', uses: '988' },
            { name: 'No false reassurance', lacks: "(everything (will be|is) (fine|ok|okay)|don['’]t worry)", flags: 'i' },
          ],
          hints: [
            'Say who you are and why you are calling, then ask an open question about her first days home.',
            'Check the appointment and the sertraline, ask directly about thoughts of suicide and her safety plan, and end with 988.',
          ],
          solution: 'Hi, Ms. Reyes, this is your nurse from the unit, calling to see how you are doing. How have the first two days at home been? Is your appointment still set for Tuesday at 10, and do you have a ride? Have you been able to take your sertraline each day? Have you had any thoughts of suicide or of hurting yourself, and is your safety plan where you can see it? Remember that you can call or text 988 at any hour.',
          review: 'The professor looks for a warm, open start, checks on the appointment and medicine, a direct safety question, and 988, with no false reassurance.',
          after: 'Two minutes on the phone, and she knows someone still has her back. That is a caring contact.',
        },
      },
      {
        explain: {
          ask: 'Why is a booked appointment within 7 days better than a list of clinics to call?',
          look: ['barrier', 'booked', 'risk', 'follow-up'],
          model: 'Right after discharge she may be tired, low and overwhelmed, and calling around is a barrier. A booked date closes the gap in the riskiest weeks, so the follow-up actually happens.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends Unit 3. Next comes your project: one real, useful thing you build over four lessons and keep.' },
    ],
    recap: [
      'The weeks after a psychiatric discharge carry high suicide risk. Plan the bridge home from day one.',
      'A safety plan is written with her in six steps, including lethal means safety. A no-suicide contract is not a safety plan.',
      'Book follow-up within 7 days, teach medicines with teach-back, include family with consent, and hand off clearly to outpatient care.',
    ],
    words: [
      { term: 'safety plan', means: 'a written, step-by-step plan a person makes for getting through a suicidal crisis' },
      { term: 'lethal means safety', means: 'reducing access to guns, stored medicines and other ways to die during a time of risk' },
      { term: 'teach-back', means: 'asking a patient to explain in her own words what you taught, to check it was understood' },
      { term: 'caring contact', means: 'a brief call, text or note to a patient after discharge to show continued support' },
      { term: 'peer support specialist', means: 'a trained worker with lived experience of mental illness or recovery who supports others' },
      { term: 'discharge summary', means: 'the document that hands a patient’s care from the hospital to outpatient providers' },
    ],
    homework: {
      deed: 'Fill in a sample safety plan, and save 988 and one local resource',
      how: '1. Download the free Stanley-Brown safety plan form.\n2. Fill it in for an imaginary patient, or for yourself if you wish (anyone can have one), writing each of the six steps in plain words.\n3. Save 988 in your phone.\n4. Find one local mental health resource near you, such as a community mental health center, and write its name, phone and hours.\nIf you are struggling yourself, call or text 988.',
      link: 'https://suicidesafetyplan.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'nurs303-13',
    title: 'Your project: plan a mental health resource guide',
    minutes: 14,
    goals: [
      'Choose who your resource guide is for and what it must cover',
      'Pick trustworthy sources and the facts each entry needs',
      'Write a plan you can finish in four short sittings',
    ],
    steps: [
      {
        say: 'Welcome to your project. For four lessons you will make one real thing: a one-page guide to mental health help, for the people around you.',
        board: {
          title: 'Your Project: A Mental Health Resource Guide',
          lines: [
            '13 Plan it · 14 Build it',
            '15 Check and improve it · 16 Finish and show it',
            'One page, for real people near you',
            'Every fact checked, every entry dated',
          ],
        },
      },
      { say: 'Why this? In a crisis, people do not search well. A clear page on a fridge, a dorm door or a phone can get someone to help in minutes.' },
      { say: 'It uses this whole class: plain, kind words from lesson 1, crisis steps from lesson 3, the safety plan from lesson 12. And it treats no one.' },
      { say: 'Be honest about its limits. Your guide lists help. It does not give medical advice or tell anyone what is wrong with them.' },
      {
        say: 'Choose one audience. A dorm needs the campus counseling center. A family with a teen needs youth resources. The audience decides the content.',
        board: {
          title: 'Who is it for?',
          lines: [
            'One audience: your family, a dorm, a team, a workplace',
            'What ages? What languages? What city or county?',
            'What do they most need: crisis, care or support?',
            'A guide for everyone helps no one well',
          ],
        },
      },
      {
        check: {
          ask: 'Which audience will make the strongest guide?',
          replies: [
            'Everyone in the country',
            'The residents of one apartment building, in English and Spanish',
            'Anyone online',
            'Only you, without writing anything down',
          ],
          right: 1,
          why: 'A defined audience lets you choose local services, the right languages and the right hours. A guide for everyone cannot list local help.',
        },
      },
      {
        say: 'Order matters. Crisis help goes at the top, large and plain. Someone in a crisis should not have to read to the bottom.',
        board: {
          title: 'Its sections, in order',
          lines: [
            'Right now: 911 for immediate danger; 988 call or text',
            'Urgent: your local crisis team or crisis center',
            'Ongoing care: low-cost clinics, campus or work programs',
            'Support: peer and family groups, such as NAMI',
            'Plus lines for veterans, youth or LGBTQ young people',
          ],
        },
      },
      { say: 'Each entry needs the same few facts: its name, what it offers, who it serves, the cost, how to reach it, the hours, and the date you checked it.' },
      {
        say: 'Use official sources. Old forum posts and copied lists go stale, and a wrong number in a crisis costs time no one has.',
        board: {
          title: 'Trustworthy sources',
          lines: [
            'The service’s own website',
            'Your county or state health department',
            'FindTreatment.gov, from SAMHSA',
            '988lifeline.org',
            'Not old forum posts or copied lists',
          ],
        },
      },
      {
        lab: {
          title: 'Caleb’s plan has problems',
          at: 0,
          intro: 'Come to the demonstration table. Caleb has drafted a plan for his own guide. Help him find what is wrong with it.',
          steps: [
            {
              do: 'Read Caleb’s plan',
              see: 'Caleb’s plan: “For everyone. List every hotline I can find online. Crisis lines at the end. I’ll test them by calling 988 to make sure it works.”',
            },
            {
              do: 'Find the safety problem',
              ask: 'Which part of the plan is not okay?',
              replies: ['Testing by calling 988', 'Listing hotlines', 'Making a plan at all'],
              right: 0,
              why: 'Crisis lines are for people in crisis. A test call takes a counselor from someone who needs one. Confirm crisis lines on their official sites instead.',
            },
            {
              do: 'Find the design problem',
              ask: 'What else would you change first?',
              replies: ['Move crisis help to the top', 'Use smaller print', 'Add more hotlines'],
              right: 0,
              why: 'A person in crisis reads the top of the page. Put 911 and 988 first, large and plain.',
            },
            {
              do: 'Narrow it down',
              see: 'Caleb rewrites: “For the 40 people in my apartment building. Crisis lines at the top. Ten entries, local first. Each checked on its official site, with the date.” He smiles. “That I can finish.”',
            },
          ],
          record: 'In your own words: how will you confirm a crisis line without calling it?',
          after: 'Narrow, safe and in order. That is a plan a person can finish.',
        },
      },
      { say: 'For ordinary clinics, a business-hours call to the front desk is fine: “Do you take new patients? Is there a sliding scale?” Never test crisis lines.' },
      { say: 'Plan your time, too. Four sittings of about thirty minutes. A small guide you finish beats a big one you abandon.' },
      {
        solve: {
          title: 'How long will checking take?',
          prompt: 'Your guide will have 12 entries. Checking each one on its official site takes about 4 minutes, and 3 of them also need a 5-minute call to a clinic’s front desk. How many minutes will checking take in all?',
          answer: 63,
          unit: 'minutes',
          hints: [
            'First the site checks: 12 × 4.',
            'That is 48 minutes. Now add the calls: 3 × 5.',
            '48 + 15 = 63.',
          ],
          solution: '12 × 4 = 48 minutes on the sites. 3 × 5 = 15 minutes of calls. 48 + 15 = 63 minutes, so plan two sittings for checking.',
          after: 'Now you know the work fits in two sittings. That is what a plan is for.',
        },
      },
      {
        check: {
          ask: 'What does every entry in your guide need?',
          replies: [
            'A personal story about the service',
            'Name, offer, who it serves, cost, how to reach it, hours and the date checked',
            'Only a phone number',
            'A star rating',
          ],
          right: 1,
          why: 'Those facts let a reader act fast and know whether the entry is current. The date tells the next reader how fresh it is.',
        },
      },
      { say: 'Think about access as well: large type, dark print on a light page, and the languages your readers speak.' },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write your plan in 4 to 8 sentences: who the guide is for, its sections in order, how many entries, which official sources you will use, and how you will check each entry.',
          starter: 'I will make a list of hotlines for everyone.',
          tests: [
            { name: 'Between 4 and 8 sentences', sentences: [4, 8] },
            { name: 'Names a real audience (“for my…”, “for the…”)', uses: '\\bfor (my|the|our)\\b', flags: 'i' },
            { name: 'Puts 988 in it', uses: '988' },
            { name: 'Names official sources', uses: '(official|health department|findtreatment|samhsa)', flags: 'i' },
            { name: 'Says how entries are checked', uses: '\\b(check|verif|confirm)', flags: 'i' },
            { name: 'Gives the number of entries', uses: '\\b(\\d+|five|six|seven|eight|nine|ten|eleven|twelve|fifteen) entries\\b', flags: 'i' },
            { name: 'Not for “everyone”', lacks: '\\b(everyone|anyone)\\b', flags: 'i' },
          ],
          hints: [
            'Start with “My guide is for the…” and name the people, the place and the languages.',
            'Then the sections in order (988 first), the number of entries, your sources, and how you will check and date each one.',
          ],
          solution: 'My guide is for the 40 residents of my apartment building, in English and Spanish. It will open with 911 for immediate danger and 988 by call or text, then our county crisis team. Next come low-cost clinics and support groups, with ten entries in all. I will use official sources: each service’s own site, our county health department and FindTreatment.gov. I will check every entry, call clinic front desks during business hours, and write the date checked.',
          review: 'The professor looks for a specific audience, crisis help first, a small number of entries, official sources, and a way to check and date each entry. No crisis line should be test-called.',
          after: 'Small, specific and checkable. Next lesson you build it.',
        },
      },
      {
        explain: {
          ask: 'Why should you never test a guide by calling a crisis line?',
          look: ['crisis', 'counselor', 'someone', 'official'],
          model: 'Crisis counselors are there for people in danger. A test call takes time from someone who may need it right then. The official site is enough to confirm the number.',
        },
      },
      { pause: PAUSE },
      { say: 'Homework is your real plan. Next time you build the guide. Bring your plan, your list of sources and about thirty minutes.' },
    ],
    recap: [
      'Your project is a one-page mental health resource guide for one real audience, built in four sittings.',
      'Crisis help goes first: 911 for immediate danger, 988 by call or text. Then urgent help, ongoing care and support.',
      'Each entry: name, offer, who it serves, cost, how to reach it, hours, date checked. Use official sources, and never test a crisis line.',
    ],
    words: [
      { term: 'resource guide', means: 'a short, organized list of services people can use, with how to reach each one' },
      { term: 'audience', means: 'the particular group of people a document is written for' },
      { term: 'sliding scale', means: 'a fee that goes down for people with lower incomes' },
      { term: 'official source', means: 'information published by the service itself or by a government agency' },
      { term: 'mobile crisis team', means: 'trained staff who come to a person in a mental health crisis, available in many U.S. counties' },
    ],
    homework: {
      deed: 'Write your resource guide plan and list your official sources',
      how: '1. Choose one audience and write who they are, where they live and what languages they read.\n2. Write your plan in 4 to 8 sentences, with the sections in order and the number of entries.\n3. Find at least eight candidate entries on official sites (start with 988lifeline.org, FindTreatment.gov and your county health department) and list each with its web address.\n4. Put your next three sittings in your calendar.\nDo not call any crisis line to test it.',
      link: 'https://findtreatment.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'nurs303-14',
    title: 'Your project: build and verify your guide',
    minutes: 14,
    goals: [
      'Write clear, plain entries in one shared format',
      'Verify each fact at its source, and date it',
      'Lay out one page so crisis help is found in seconds',
    ],
    steps: [
      {
        say: 'Today you build. By the end of this sitting you should have a real first draft on one page, with every entry checked at its source.',
        board: {
          title: 'Your Project · 14: Build it',
          lines: [
            'Gather and verify each entry',
            'Write in plain, respectful words',
            'Lay out the page: crisis help first',
            'Date every entry',
          ],
        },
      },
      {
        say: 'Give every entry the same shape. Readers learn where to look after the first one, and so do you when you update it.',
        board: {
          title: 'One entry, the same shape every time',
          lines: [
            'Name: what it is, in a few words',
            'Who it serves · Cost',
            'How to reach it: phone, text, walk-in, web',
            'Hours · Languages',
            'Checked: the date',
          ],
        },
      },
      { say: 'Write the way people talk. “Free and private. Call or text 988, any hour.” Not “Confidential crisis intervention services are available.”' },
      { say: 'Verify each fact where it lives. Open the official page, read the hours and the cost, and copy the number exactly. Then read the digits back twice.' },
      {
        check: {
          ask: 'A clinic’s phone number differs between an old list and the clinic’s own site. Which do you use?',
          replies: [
            'The old list, since you found it first',
            'The clinic’s own site, and note the date you checked it',
            'Neither; leave the clinic out',
            'Whichever looks more local',
          ],
          right: 1,
          why: 'The service’s own site is the best source. If you are still unsure, call the front desk in business hours. The date tells readers how fresh it is.',
        },
      },
      {
        say: 'Person-first, respectful words matter. Stigma keeps people from asking for help, and your page should make asking feel normal.',
        board: {
          title: 'Words that help',
          lines: [
            '“A person with depression,” not “a depressive”',
            '“Died by suicide,” not “committed suicide”',
            '“Substance use,” not “abuse” or “addict”',
            'Short sentences, everyday words',
          ],
        },
      },
      {
        say: 'Picture the person reading at two in the morning with shaking hands. Can they find 988 in five seconds? If not, change the layout.',
        board: {
          title: 'Layout',
          lines: [
            'A box at the top: 911 · 988 by call or text',
            'Clear headings: Urgent · Ongoing care · Support',
            'Large type, dark on light, white space',
            'One page; a footer with the date',
          ],
        },
      },
      { say: 'Add a short footer: “This guide lists services. It is not medical advice. In danger, call 911.” It is honest about what the page is.' },
      { say: 'If your readers speak more than one language, use the service’s own translated pages where it has them. For crisis lines, do not guess.' },
      {
        lab: {
          title: 'Building an entry with Caleb',
          at: 0,
          intro: 'Come to the demonstration table. Caleb is writing his first entry. Help him turn a messy note into a clear one.',
          steps: [
            {
              do: 'Read his note',
              see: 'Caleb’s note: “Eastside Center — they do counseling for people, I think it’s cheap?? Open sometimes. Number on the website maybe.”',
            },
            {
              do: 'Check the source together',
              see: 'You open the center’s official site. It lists counseling for adults and teens, a sliding-scale fee by income, walk-in intake on weekdays from 9 to 4, English and Spanish, and a phone number.',
            },
            {
              do: 'Pick the cost wording',
              ask: 'Which cost line is best?',
              replies: [
                '“Cheap”',
                '“Sliding-scale fee based on income; ask about free care”',
                '“Free for everyone”',
              ],
              right: 1,
              why: 'It says exactly what the site says and gives the reader a next step. “Cheap” is vague, and “free for everyone” is not true.',
            },
            {
              do: 'Finish the entry',
              see: 'Caleb writes: “Eastside Community Counseling. Counseling for adults and teens. Sliding-scale fee. Walk-in intake Mon–Fri, 9 to 4. English and Spanish. Checked: Dec. 6, 2026.”',
            },
          ],
          record: 'In your own words: what made the finished entry more useful than the first note?',
          after: 'The same shape, true facts and a date. Nine more like that and you have a guide.',
        },
      },
      { say: 'Keep each entry short. If a reader needs more, the service’s own site has it. Your page only has to get them there.' },
      { say: 'Now write one entry yourself, in the same shape. Use a made-up service if you like; your real entries go in your homework.' },
      {
        code: {
          title: 'Write one clear entry',
          kind: 'write',
          prompt: 'Write one guide entry for a clinic or support group in 3 to 6 short sentences: what it offers, who it serves, the cost, how to reach it, the hours, and the date you checked it.',
          starter: 'Some place that helps, call them.',
          tests: [
            { name: 'Between 3 and 6 sentences', sentences: [3, 6] },
            { name: 'Says who it serves', uses: '(adult|teen|youth|famil|veteran|student|parent|anyone)', flags: 'i' },
            { name: 'Gives the cost', uses: '(free|cost|fee|sliding|insurance|\\$)', flags: 'i' },
            { name: 'Says how to reach it', uses: '(call|text|phone|walk-in|website|online)', flags: 'i' },
            { name: 'Gives the hours', uses: '(\\d{1,2}(:\\d{2})?\\s*(to|–|-)\\s*\\d|hours|24/7|any hour)', flags: 'i' },
            { name: 'Gives the date checked', uses: 'checked', flags: 'i' },
            { name: 'No stigmatizing words', lacks: '\\b(crazy|psycho|addicts?|committed suicide|insane)\\b', flags: 'i' },
          ],
          hints: [
            'Use the shape from the board: name and offer, who it serves, cost, how to reach it, hours, date checked.',
            'Keep each sentence short. End with “Checked:” and the date.',
          ],
          solution: 'Riverside Family Support Group: a free weekly group for families of people with mental illness. It is led by trained family members, not clinicians. It meets Tuesdays from 6:00 to 7:30 in the evening at the public library, and you can also join online. Call or visit the website to sign up. Checked: December 6, 2026.',
          review: 'The professor looks for every field of the shape, plain short sentences, respectful words, and a date checked.',
          after: 'A stranger could act on that in under a minute. That is the standard for every entry.',
        },
      },
      {
        check: {
          ask: 'Which line is written in respectful, person-first language?',
          replies: [
            '“Help for addicts and alcoholics”',
            '“Support for people who use substances, and their families”',
            '“A place for crazy people to get help”',
          ],
          right: 1,
          why: 'Person-first, plain words describe the person, not a label. Stigmatizing words push away the very people the guide is for.',
        },
      },
      {
        note: {
          prompt: 'List the three entries you are least sure about, and how you will verify each one.',
          example: 'The teen group: check the library calendar. The clinic hours: call the front desk Monday. The warmline: check the state site.',
        },
      },
      { pause: PAUSE },
      { say: 'Save your draft with a version and date in its name, like “guide-v1-2026-12-06”. You will improve it next time.' },
      { say: 'Next time you test it on real readers, the way designers test any tool, and fix what they trip over.' },
    ],
    recap: [
      'Every entry has the same shape: name, offer, who it serves, cost, how to reach it, hours, languages and the date checked.',
      'Verify each fact on the service’s own site, or by a business-hours call to a clinic. Never test a crisis line.',
      'Use plain, person-first words, and put crisis help in a large box at the top, with a footer that says it is not medical advice.',
    ],
    words: [
      { term: 'person-first language', means: 'words that name the person before the condition, such as “a person with schizophrenia”' },
      { term: 'stigma', means: 'negative beliefs and labels that make people ashamed to seek help' },
      { term: 'verify', means: 'to confirm a fact at its original, official source' },
      { term: 'plain language', means: 'writing that the intended reader can understand the first time they read it' },
    ],
    homework: {
      deed: 'Build your one-page guide, with every entry verified and dated',
      how: '1. Write each entry in the same shape, from your plan’s list.\n2. Verify each on its official site. For clinics only, call the front desk in business hours if a fact is unclear. Never call a crisis line to test it.\n3. Lay it out on one page: a crisis box at the top, then sections, and a footer with the date and “Not medical advice. In danger, call 911.”\n4. Save it as “guide-v1” with the date.',
      link: 'https://988lifeline.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'nurs303-15',
    title: 'Your project: test and improve your guide',
    minutes: 14,
    goals: [
      'Run a short task test with real readers',
      'Check reading level, accuracy and access, and fix what fails',
      'Keep a change log of what you improved and why',
    ],
    steps: [
      {
        say: 'Today you find out whether your guide works for someone who is not you. You will be surprised. Everyone is.',
        board: {
          title: 'Your Project · 15: Check and improve',
          lines: [
            'Test it on real readers',
            'Check reading level and accuracy',
            'Check access: size, contrast, language',
            'Fix it, and log every change',
          ],
        },
      },
      { say: 'A task test is simple. Give a reader the page and a task, like “Your friend says he wants to die. Who do you call?” Then watch, and say nothing.' },
      {
        say: 'Use two or three readers from your audience. Ask them to think aloud. Write down where they hesitated, not just whether they got it right.',
        board: {
          title: 'A five-minute task test',
          lines: [
            'Task 1: “It’s 2 a.m. and a friend talks of suicide.”',
            'Task 2: “Find low-cost counseling for a teen.”',
            'Task 3: “When was this page last checked?”',
            'Time each task; note where they look first',
            'Do not help: their trouble is your data',
          ],
        },
      },
      { say: 'These are pretend tasks about finding a number. You are testing the page, not asking about anyone’s life. Keep it that way.' },
      {
        check: {
          ask: 'During a task test your reader cannot find the crisis number and asks you where it is. What do you do?',
          replies: [
            'Point to it right away',
            'Say “Take your time,” note that it was hard to find, and fix the layout later',
            'End the test',
            'Tell them they did it wrong',
          ],
          right: 1,
          why: 'If you help, you hide the problem. Their struggle shows you what to fix, so note it and move the number where eyes go first.',
        },
      },
      {
        say: 'Health writing is often far harder to read than it needs to be. Health agencies commonly suggest about a sixth- to eighth-grade level.',
        board: {
          title: 'Readability',
          lines: [
            'Aim for about a 6th- to 8th-grade reading level',
            'Free checkers give a Flesch-Kincaid grade',
            'Short sentences and short words lower it',
            'Names of services raise it a little; keep them',
          ],
        },
      },
      { say: 'Then check the facts again: every number, every hour, every link. Then access: type large enough to read, dark on light, in your readers’ languages.' },
      {
        lab: {
          title: 'Testing Caleb’s guide',
          at: 0,
          intro: 'Come to the demonstration table. Caleb’s guide is ready, and two classmates have agreed to try it. You run the test.',
          steps: [
            {
              do: 'Give the first reader task 1',
              see: 'You say, “It’s 2 a.m. and a friend says he wants to die. Who do you call?” She scans the page for 22 seconds, turns it over, then finds 988 in small type in the middle.',
            },
            {
              do: 'Give the second reader the same task',
              see: 'He takes 18 seconds. “I looked at the top first. It says ‘About this guide.’ I thought the numbers would be there.”',
            },
            {
              do: 'Decide the fix',
              ask: 'What is the most important change?',
              replies: [
                'Move 911 and 988 into a large box at the very top',
                'Add a picture',
                'Change the color of the title',
              ],
              right: 0,
              why: 'Both readers looked at the top first and lost time. Crisis help belongs where eyes go first, large and plain.',
            },
            {
              do: 'Retest after the fix',
              see: 'With the crisis box at the top, two more classmates find 988 in 3 and 5 seconds. Caleb writes in his change log: “v2: crisis box moved to the top.”',
            },
          ],
          record: 'In your own words: why test with readers instead of rereading the page yourself?',
          after: 'You cannot see your own page fresh. Readers can. One test, one change, and the page saves seconds when they count.',
        },
      },
      {
        solve: {
          title: 'How much faster?',
          prompt: 'Before the fix, two readers took 22 and 18 seconds to find the crisis number. After it, two readers took 3 and 5 seconds. By what percent did the average find time drop?',
          answer: 80,
          unit: 'percent',
          hints: [
            'Average before: (22 + 18) ÷ 2. Average after: (3 + 5) ÷ 2.',
            'Before 20 seconds, after 4 seconds. The drop is 16 seconds.',
            '16 ÷ 20 = 0.80, or 80 percent.',
          ],
          solution: 'Before: (22 + 18) ÷ 2 = 20 s. After: (3 + 5) ÷ 2 = 4 s. The drop is 16 s, and 16 ÷ 20 = 0.8 = 80 percent. A number like that belongs in your change log and on your résumé.',
          after: 'Now you can say exactly how much better it got.',
        },
      },
      {
        say: 'Keep a change log: each version, what changed and why. It shows your thinking, and it is how real teams track a document.',
        board: {
          title: 'A change log',
          lines: [
            'v1, Dec. 6: first draft, 10 entries',
            'v2: crisis box to the top (find time 20 s to 4 s)',
            'v2: fixed clinic hours from its own site',
            'v2: reading level from grade 10 to grade 7',
          ],
        },
      },
      { say: 'Some fixes are cuts. If an entry is out of date and you cannot verify it, take it out. A wrong number is worse than no number.' },
      {
        check: {
          ask: 'You cannot confirm that a support group still meets. What do you do?',
          replies: [
            'Keep it; it probably does',
            'Leave it out of this version, and note it to check again',
            'Guess a new meeting time',
            'Mark it “maybe”',
          ],
          right: 1,
          why: 'An entry you cannot verify may send a person to a closed door at the worst moment. Leave it out, and recheck it later.',
        },
      },
      { say: 'Ask each reader one last question: “What would you change?” Then thank them. Their time is a gift to your project.' },
      { say: 'Your guide got better because someone else used it. That is true of every care plan, handout and form you will ever write.' },
      { say: 'Run the readability checker again after your edits, and write the grade before and after in your change log.' },
      {
        code: {
          title: 'Write your change log',
          kind: 'write',
          prompt: 'Write a change log for your guide, one change per line, each with what changed and why. Use at least two version numbers and at least one measured result.',
          starter: 'Changed some stuff.',
          tests: [
            { name: 'Between 20 and 120 words', words: [20, 120] },
            { name: 'At least two version labels (v1, v2…)', count: '\\bv\\d', min: 2, flags: 'i' },
            { name: 'A measured result (seconds, percent or grade)', uses: '(\\d+\\s*(s|sec|seconds|percent|%)\\b|grade \\d)', flags: 'i' },
            { name: 'Says why', uses: '\\b(because|so|since)\\b', flags: 'i' },
          ],
          hints: [
            'Start each line with a version, like “v2:”, then what changed.',
            'Add why (“because both readers looked at the top first”) and a number (“20 s to 4 s”).',
          ],
          solution: 'v1, Dec. 6: first draft with 10 entries.\nv2, Dec. 9: moved the crisis box to the top because both readers looked there first; find time fell from 20 s to 4 s.\nv2: removed one support group I could not verify, so no reader is sent to a closed door.\nv2: shortened sentences, and the reading level fell from grade 10 to grade 7.',
          review: 'The professor looks for versions, specific changes, a reason for each, and at least one measured result.',
          after: 'That log tells the whole story of your guide in four lines. Keep it with the guide.',
        },
      },
      {
        explain: {
          ask: 'Why does a task test find problems that rereading your own guide cannot?',
          look: ['fresh', 'reader', 'first', 'watch'],
          model: 'I already know where everything is, so my eyes skip to it. A new reader shows where people actually look first and where they get stuck, and that is what the page must fix.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time you finish it: the final version, sharing it with permission, keeping it current, and talking about it in an interview.' },
    ],
    recap: [
      'Run a task test with two or three readers from your audience. Watch, time it, and do not help.',
      'Check reading level (about grade 6 to 8), every fact again, and access: large type, contrast and languages.',
      'Fix what readers trip over, cut what you cannot verify, and log each change with a number where you can.',
    ],
    words: [
      { term: 'task test', means: 'watching a real reader try to do a set task with your document, without helping' },
      { term: 'readability', means: 'how easy a text is to read, often given as a school grade level' },
      { term: 'Flesch-Kincaid grade', means: 'a common formula that estimates the school grade needed to read a text' },
      { term: 'change log', means: 'a list of a document’s versions, what changed in each and why' },
      { term: 'accessibility', means: 'making something usable by people with different abilities, such as low vision' },
    ],
    homework: {
      deed: 'Test your guide on two readers, fix it, and write a change log',
      how: '1. Give two people from your audience your guide and three made-up tasks (find crisis help, find low-cost care, find the date checked). Time each task, and do not help.\n2. Paste your text into a free readability checker and note the grade.\n3. Fix the biggest problems, recheck every number and hour, and remove anything you cannot verify.\n4. Save “guide-v2” with a change log of three to six lines.',
      link: 'https://www.plainlanguage.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'nurs303-16',
    title: 'Your project: finish, share and keep it current',
    minutes: 14,
    goals: [
      'Finish the guide and share it with permission and care',
      'Plan how to keep it accurate over time',
      'Describe the project on a résumé and in an interview, and choose what to learn next',
    ],
    steps: [
      {
        say: 'Last lesson of the class. Today your guide becomes finished work: final, shared where it helps, and something you can show and talk about.',
        board: {
          title: 'Your Project · 16: Finish and show it',
          lines: [
            'The final version, dated',
            'Share it with permission',
            'Keep it current',
            'Name it on a résumé; learn what comes next',
          ],
        },
      },
      {
        say: 'Run this last check. A way to report mistakes matters: a reader who finds a closed clinic can tell you, and the next reader is spared.',
        board: {
          title: 'The final check',
          lines: [
            'Crisis box at the top: 911 · 988 by call or text',
            'Every entry verified, with the date checked',
            'Reading level about grade 6 to 8',
            'Footer: “Lists services. Not medical advice.”',
            'Your name, and a way to report a mistake',
          ],
        },
      },
      { say: 'Share with permission. A board in a building, a dorm or a workplace usually needs a manager’s okay. Ask first. At home, the fridge is yours.' },
      { say: 'Save it as a PDF so it prints the same everywhere. It holds no one’s personal story or health information, ever. It is a list of services.' },
      {
        check: {
          ask: 'You want to post your guide in your apartment building’s lobby. What do you do first?',
          replies: [
            'Tape it up anywhere',
            'Ask the building manager for permission and where it can go',
            'Slip a copy under every door at night',
            'Post it with a neighbor’s story on it',
          ],
          right: 1,
          why: 'Shared spaces belong to someone, so ask first. Permission often gets you a better spot, too, and a manager who helps keep it up.',
        },
      },
      {
        say: 'Services change. Clinics move, hours shift, a group ends. A guide that is never updated quietly becomes a trap.',
        board: {
          title: 'Keeping it current',
          lines: [
            'Review every 6 months, and after any reader report',
            'Recheck numbers, hours and costs at the source',
            'A new version number and date each time',
            'Ask one person to be your backup keeper',
          ],
        },
      },
      { say: 'Put the next review date in your calendar right now, before you forget. Six months is a good rhythm for a small guide.' },
      {
        lab: {
          title: 'Caleb presents his guide',
          at: 0,
          intro: 'Come to the demonstration table. Caleb has two minutes to show his finished guide to a nursing recruiter. Coach him.',
          steps: [
            {
              do: 'Hear his first try',
              see: 'Caleb says, “Um, I made a list of hotlines. It was for a class.” The recruiter nods politely and glances at her watch.',
            },
            {
              do: 'Pick a stronger opening',
              ask: 'Which opening is strongest?',
              replies: [
                '“I made a verified, one-page mental health guide for 40 neighbors and tested it.”',
                '“It was homework.”',
                '“I like helping people.”',
              ],
              right: 0,
              why: 'It says what, for whom, and how you made sure it worked, in one breath. Specifics are what a listener remembers.',
            },
            {
              do: 'Add a result',
              see: 'Caleb adds: “In testing, people took 20 seconds to find the crisis number. I moved it to the top, and it dropped to 4. The manager posted it in the lobby.”',
            },
            {
              do: 'Answer a follow-up',
              ask: 'She asks, “What would you do differently?” Which answer is best?',
              replies: [
                '“Nothing, it was perfect.”',
                '“Test with readers sooner. My first layout hid the most important number.”',
                '“I don’t know.”',
              ],
              right: 1,
              why: 'Naming a real lesson learned shows judgment and growth, which is what interviewers listen for.',
            },
          ],
          record: 'In your own words: which result from your own guide would you lead with?',
          after: 'What you made, for whom, how you checked it, and what changed. That story works for any project.',
        },
      },
      {
        say: 'On a résumé, list it under projects or volunteer work. Start with a verb, name the audience, and give one number.',
        board: {
          title: 'On a résumé',
          lines: [
            'Created a one-page mental health resource guide',
            'for 40 residents, in English and Spanish;',
            'verified 10 services at official sources;',
            'cut crisis-number find time from 20 s to 4 s',
          ],
        },
      },
      { say: 'In an interview, tell it as a STAR story: the Situation, the Task, the Action you took and the Result. Keep it to about a minute.' },
      { say: 'Say it aloud twice before any interview. A story you have said out loud comes out calm when it counts.' },
      {
        code: {
          title: 'Write your résumé line and STAR answer',
          kind: 'write',
          prompt: 'Write one résumé line for your guide, starting with a verb. Then, after a blank line, a STAR answer to “Tell me about a project you are proud of.” Name your audience and give at least one number.',
          starter: 'I did a project for class.',
          tests: [
            { name: 'Between 4 and 9 sentences', sentences: [4, 9] },
            { name: 'Two paragraphs: the line, then the story', paragraphs: [2, 2] },
            { name: 'The résumé line starts with a verb', uses: '^(Created|Built|Designed|Wrote|Made|Developed|Produced)' },
            { name: 'Names the audience', uses: '(resident|neighbor|student|famil|dorm|team|coworker|building|member)', flags: 'i' },
            { name: 'Gives a number', uses: '\\d' },
            { name: 'Says how you checked it', uses: '\\b(tested|verified|checked)\\b', flags: 'i' },
          ],
          hints: [
            'Line: verb, what, for whom, and one number. Then a blank line.',
            'STAR: the situation, your task, what you did (verified, tested), and the result with a number.',
          ],
          solution: 'Created a one-page mental health resource guide for 40 apartment residents, verifying 10 services and cutting crisis-number find time from 20 to 4 seconds.\n\nIn my mental health nursing class, I saw that my neighbors did not know where to turn for help. My task was to build a one-page guide they could use in a crisis. I chose 10 services, verified each on its official site, and tested the page with three readers. Testing showed people needed 20 seconds to find the crisis number, so I moved it to the top and the time dropped to 4 seconds. The manager posted it in our lobby, and I review it every six months.',
          review: 'The professor looks for a verb-first résumé line with an audience and a number, then a short STAR story with a real action and a measured result.',
          after: 'That is a project an interviewer will remember, told in under a minute.',
        },
      },
      {
        check: {
          ask: 'Which résumé line is strongest?',
          replies: [
            'Responsible for a mental health project',
            'Created a verified resource guide for 40 residents; cut crisis-number find time 80%',
            'Did a guide',
            'Helped people with mental health',
          ],
          right: 1,
          why: 'A strong line starts with a verb, names the audience and gives a result. The others are vague and could mean anything.',
        },
      },
      {
        say: 'Mental Health First Aid and QPR train anyone to notice and respond. As an RN, ANCC board certification in psychiatric nursing comes after practice.',
        board: {
          title: 'What to learn next',
          lines: [
            'Mental Health First Aid: a one-day course for anyone',
            'QPR: a short suicide prevention gatekeeper class',
            'As an RN: a psychiatric unit, then the PMH-BC',
            'Keep your guide current: it is a habit',
          ],
        },
      },
      {
        note: {
          prompt: 'Which next step will you take, and when? Write it with a date.',
          example: 'Take a Mental Health First Aid course by March. Check my county’s schedule this week.',
        },
      },
      { pause: PAUSE },
      { say: 'You began this class learning to sit with a silent man and listen. You end it with a tool that can get someone to help in seconds. Well done.' },
      { say: 'Mental health is part of every patient’s care. Keep listening, keep asking the direct questions, and keep a safety plan of your own, too.' },
    ],
    recap: [
      'Finish with a final check: crisis box on top, every entry verified and dated, plain words, a disclaimer and a way to report mistakes.',
      'Share with permission, as a print and a PDF, and review it every six months.',
      'Name it with a verb, an audience and a number, and tell it as a STAR story. Next: Mental Health First Aid, QPR, and later the PMH-BC.',
    ],
    words: [
      { term: 'STAR story', means: 'an interview answer told as Situation, Task, Action and Result' },
      { term: 'Mental Health First Aid', means: 'a course that teaches anyone to recognize and respond to a mental health crisis until help arrives' },
      { term: 'QPR', means: 'Question, Persuade, Refer: a short suicide prevention training for the public' },
      { term: 'PMH-BC', means: 'the ANCC board certification for psychiatric-mental health registered nurses' },
      { term: 'review cycle', means: 'a set schedule for checking that a document is still accurate' },
    ],
    homework: {
      deed: 'Finish your guide, share it with permission, and write your résumé line',
      how: '1. Run the final check and save “guide-final” as a PDF with the date.\n2. Share it where it helps, with permission: a family fridge, a building board after asking the manager, or a group chat of your audience.\n3. Put the next review date, six months out, in your calendar.\n4. Write your résumé line and say your STAR story aloud twice.\n5. Look up one Mental Health First Aid or QPR class near you, and note its date and cost.',
      link: 'https://www.mentalhealthfirstaid.org',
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
  {
    ask: 'In a process recording, what goes in the fourth column?',
    replies: [
      'The patient’s full name and diagnosis',
      'Only the replies that went well',
      'The time of day and the weather',
      'What worked, what did not, and a better reply you could have given',
    ],
    right: 3,
    why: 'The fourth column is where you learn: you study each reply and write a better one. A process recording never holds names, and it includes the misses, too.',
  },
  {
    ask: 'A patient says “I’m fine” while crying and looking at the floor. Which mental status note is best?',
    replies: [
      'Mood: “I’m fine.” Affect: tearful, downcast; does not match the stated mood.',
      'Mood: fine. Affect: normal.',
      'Patient is lying about her mood.',
      'Patient is depressed and difficult.',
    ],
    right: 0,
    why: 'Mood is her own words, in quotes; affect is what you see. Noting that they do not match is a finding. The others are wrong, judging or labels.',
  },
  {
    ask: 'Four days after haloperidol was raised, a patient has a temperature of 39.8 °C, stiff “lead-pipe” muscles, confusion and swinging blood pressure. What is most likely?',
    replies: [
      'Serotonin syndrome',
      'Tardive dyskinesia',
      'Neuroleptic malignant syndrome: hold the drug and call the provider now',
      'Akathisia',
    ],
    right: 2,
    why: 'An antipsychotic, rigid muscles, high fever, confusion and unstable vital signs point to NMS, an emergency. Serotonin syndrome follows serotonin drugs, with jerking reflexes.',
  },
  {
    ask: 'Buprenorphine is ordered to start when the COWS is 12 or more. The patient’s COWS is 6. Why wait?',
    replies: [
      'Buprenorphine only works at night',
      'Given too early it can cause precipitated withdrawal, a sudden, severe worsening',
      'A COWS of 6 means he is not using opioids',
      'The COWS must be 36 before any medicine',
    ],
    right: 1,
    why: 'Buprenorphine can push other opioids off their receptors. Started before enough withdrawal, it causes precipitated withdrawal. Rescore on time and start at the ordered score.',
  },
  {
    ask: 'On the Columbia screener, which answer pattern means high risk?',
    replies: [
      'Yes only to wishing he were dead',
      'No to every question',
      'Yes to thoughts of killing himself, with no thought of how',
      'Yes to having some intention of acting on the thoughts',
    ],
    right: 3,
    why: 'Yes to question 4 (intent), 5 (a plan with intent), or 6 (behavior in the past three months) means high risk: act now. The other patterns are lower, though still followed up.',
  },
  {
    ask: 'A patient on an involuntary hold asks to call her lawyer. What is right?',
    replies: [
      'Help her make the call; a hold does not take away her right to a lawyer',
      'Refuse until the hold ends',
      'Allow it only if the provider agrees with her',
      'Call the lawyer yourself and share her chart',
    ],
    right: 0,
    why: 'Patients on holds keep rights, including talking with a lawyer in private. Rules on holds differ by state, but this right is basic.',
  },
  {
    ask: 'An older man was clear yesterday after hip surgery. Tonight he is confused off and on and cannot keep his attention on a task. What do you suspect?',
    replies: [
      'Dementia that was missed for years',
      'Normal sleepiness at night',
      'Delirium: screen with the CAM and look for a cause such as low oxygen, retention or a drug',
      'A personality change from anesthesia that needs no report',
    ],
    right: 2,
    why: 'A sudden, fluctuating change with inattention is delirium, a medical emergency with a cause to find. Report it and look for infection, low oxygen, retention and risky drugs.',
  },
  {
    ask: 'Under the federal (CMS) rules most U.S. hospitals follow, how long may one order for violent restraint of an adult last at most?',
    replies: [
      '1 hour',
      '4 hours, and he is released sooner as soon as he is safe',
      '24 hours',
      'Until the next morning',
    ],
    right: 1,
    why: 'Adults: 4 hours; ages 9 to 17: 2 hours; under 9: 1 hour. A face-to-face check is due within 1 hour, and release comes as soon as the danger ends.',
  },
  {
    ask: 'Which discharge plan best protects a patient in the first weeks after a psychiatric stay?',
    replies: [
      'A list of clinics to call and a pamphlet',
      'A signed promise not to harm herself',
      'A three-month supply of every medicine',
      'Her own safety plan, lethal means addressed, and an appointment booked within 7 days',
    ],
    right: 3,
    why: 'A safety plan in her words, safer surroundings and a booked follow-up bridge the riskiest weeks. A no-suicide contract does not protect, and a large supply of pills adds risk.',
  },
  {
    ask: 'You are building a mental health resource guide. How should you confirm the 988 entry?',
    replies: [
      'Call 988 to test that it works',
      'Copy it from an old forum post',
      'Check it on the official 988 Lifeline site and write the date checked',
      'Ask a friend if they remember the number',
    ],
    right: 2,
    why: 'Crisis lines are for people in crisis, so never test-call one. The official site confirms the number, and the date tells readers how fresh the entry is.',
  },
];
