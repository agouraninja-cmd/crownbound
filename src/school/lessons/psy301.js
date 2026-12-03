// PSY 301 — Abnormal Psychology. Professor Luz Echeverri, the Community Room in
// the Agora (stations: the demonstration table, the survey wall; Priyanka the
// graduate assistant). How disorders are defined and diagnosed; anxiety, mood
// and trauma disorders; psychosis, personality and other conditions; and
// treatments and how they are tested. Written to the DSM-5-TR and to U.S.
// practice, with people-first language throughout. The shape of a lesson is in
// ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'psy301-1',
    title: 'What counts as a disorder, and who decides',
    minutes: 12,
    goals: [
      'State the working definition of a mental disorder and test a case against it',
      'Describe how a clinician reaches a diagnosis, step by step',
      'Explain the biopsychosocial model and talk about diagnosis without stigma',
    ],
    steps: [
      {
        say: 'Welcome to the Community Room and PSY 301. I’m Professor Echeverri. Hold two ideas at once: take suffering seriously, and be careful with labels.',
        board: {
          title: 'PSY 301 · Lesson 1: What Counts as a Disorder',
          lines: [
            'The working definition of a mental disorder',
            'How a diagnosis is reached',
            'Why the line moves, and who moves it',
            'Talking about it without stigma',
          ],
        },
      },
      { say: 'Start with two friends. The first is sad for two weeks after her father dies. Is she ill? Almost everyone says no. Ordinary grief is not a disorder.' },
      { say: 'The second has been sad for two weeks and nothing happened. She can’t get out of bed and has stopped answering texts. Different. Hold on to why.' },
      {
        say: 'Clinicians need a way to tell the ordinary pain of life from a condition that needs care. Here is the manual’s idea, in short.',
        board: {
          title: 'The definition, in short',
          lines: [
            'A pattern of disturbed thinking, emotion or behavior',
            'that causes significant distress or impairment,',
            'that is more than an expected reaction to a stressor,',
            'and is not just unusual or in conflict with society.',
            'Source: DSM-5-TR (American Psychiatric Association)',
          ],
        },
      },
      { say: 'DSM stands for the Diagnostic and Statistical Manual of Mental Disorders. The current edition is the DSM-5-TR, from 2022.' },
      { say: 'The World Health Organization’s ICD is the other big system. Its chapter on mental disorders is used in much of the world.' },
      {
        say: 'Students remember the idea with four Ds. They are a memory aid, not a test. Rarely does one D alone make a disorder.',
        board: {
          title: 'Four Ds — a memory aid',
          lines: [
            'Deviance: unusual for the person’s culture and setting',
            'Distress: the person is suffering',
            'Dysfunction: work, school or relationships break down',
            'Danger: risk to self or others',
            'Distress or dysfunction usually carries the weight',
          ],
        },
      },
      {
        check: {
          ask: 'A woman believes the dead can speak to the living, as everyone in her religious community does. She is well, working and content. Is this a symptom?',
          replies: [
            'Yes, because the belief is rare in the wider country',
            'Not by itself: the belief fits her community and she is functioning well',
            'Yes, if a professional personally disagrees with the belief',
            'Only if she is under thirty',
          ],
          right: 1,
          why: 'Unusual is not the same as disordered. Her belief is shared in her culture, and there is no distress or impairment. Context decides what is a symptom.',
        },
      },
      {
        lab: {
          title: 'Four case cards: disorder or not?',
          at: 0,
          intro: 'Come to the demonstration table. Priyanka has laid out four case cards. Test each one against the definition.',
          steps: [
            {
              do: 'Read card one: Maya',
              ask: 'Maya’s father died two weeks ago. She cries, sleeps badly and can’t focus, but she works and leans on family. Disorder?',
              replies: ['Probably not: grief is an expected reaction to a loss', 'Yes: crying and poor sleep are symptoms', 'Yes: she cannot focus'],
              right: 0,
              why: 'The definition excludes an expected response to a stressor. Maya hurts, but her pain fits the loss. If it deepened and did not ease, a clinician would look again.',
            },
            {
              do: 'Read card two: Sam',
              ask: 'For eight months Sam has worried almost daily, can’t relax, sleeps badly and missed two weeks of work. Which part of the definition fits best?',
              replies: ['Deviance: his worries are rare', 'Distress and impairment far beyond a normal reaction', 'Danger to others'],
              right: 1,
              why: 'Eight months of near-daily worry with missed work is distress and impairment that last. Worry itself is common, so rarity is not the point.',
            },
            {
              do: 'Read card three: Ines',
              see: 'Ines fasts and prays twice a year, as her whole family does. She feels at peace, and her doctor finds her healthy. Unusual to some, normal in her community, no distress. Not a disorder.',
            },
            {
              do: 'Read card four: Leo',
              ask: 'Leo hasn’t slept in four nights, is sure neighbors are broadcasting his thoughts, and has stopped eating. What should happen first?',
              replies: ['Wait a month; it will pass', 'A prompt evaluation by a professional, with a medical check', 'Tell him the belief is silly'],
              right: 1,
              why: 'Danger to his health and a break from reality call for fast help. A medical check comes too, since illness, drugs and lack of sleep can cause such symptoms.',
            },
          ],
          record: 'In your own words: what separates ordinary pain from a disorder?',
          after: 'You just did what clinicians do: set a case against the criteria, and notice context.',
        },
      },
      { say: 'Definitions change. Homosexuality was listed as a mental disorder until 1973, when the American Psychiatric Association removed it.' },
      { say: 'Research had shown it caused no impairment by itself. The line between ordinary and disordered moves with the evidence.' },
      { say: 'Who decides? Committees of clinicians and researchers weigh the evidence. They are human, so culture seeps in. A diagnosis is a best current judgment.' },
      {
        say: 'In practice, a diagnosis is reached in steps.',
        board: {
          title: 'How a diagnosis is reached',
          lines: [
            'Interview and history: what, since when, how bad',
            'Criteria: how many symptoms, for how long',
            'Impairment: what has the person stopped doing?',
            'Rule out other causes: illness, medication, substances',
            'Culture and context are taken into account',
          ],
        },
      },
      { say: 'Psychiatrists are medical doctors and can prescribe medication.' },
      { say: 'In most states psychologists, counselors and social workers diagnose and do therapy within their licenses. Check your state.' },
      {
        check: {
          ask: 'A patient reports a racing heart, sweating and constant worry. What should come before an anxiety diagnosis?',
          replies: [
            'Nothing: these symptoms always mean an anxiety disorder',
            'Asking the patient to try harder to relax',
            'A check for medical causes, such as thyroid trouble, medication or too much caffeine',
            'Waiting a year to see what happens',
          ],
          right: 2,
          why: 'An overactive thyroid, some medicines, caffeine and drugs can all look like anxiety. Ruling them out is a standard step before diagnosing.',
        },
      },
      {
        say: 'How do we explain a disorder? Old answers blamed spirits or weak character. Today’s mainstream view is the biopsychosocial model.',
        board: {
          title: 'The biopsychosocial model',
          lines: [
            'Biological: genes, brain chemistry, illness, sleep',
            'Psychological: thoughts, coping, what was learned',
            'Social: poverty, loneliness, trauma, culture',
            'Diathesis–stress: a vulnerability plus enough stress',
            'Rarely one cause. Usually several, together.',
          ],
        },
      },
      { say: 'Language matters: “a person with schizophrenia,” not “a schizophrenic”; “died by suicide,” not “committed.” People are more than a diagnosis.' },
      { say: 'You are not apart from this. National surveys find roughly one in five U.S. adults has a mental illness in a year. Someone you know does. Maybe you.' },
      { note: { prompt: 'Write down a phrase about mental illness you have heard that stigmatizes, and a respectful way to say it.', example: '“He’s psycho” becomes “He’s having a hard time with anger.”' } },
      { pause: PAUSE },
      {
        code: {
          title: 'Does the definition fit Jordan?',
          kind: 'write',
          prompt: 'Jordan, 20, has felt heavy sadness for three weeks since a breakup. He still goes to class, sees friends and sleeps fine. In 3 to 6 sentences, say whether the definition clearly fits and what a clinician would ask.',
          starter: 'Jordan is crazy.',
          tests: [
            { name: 'Mentions distress or suffering', uses: 'distress|suffer|hurt|pain', flags: 'i' },
            { name: 'Mentions functioning or impairment', uses: 'function|impair|class|daily|school|life', flags: 'i' },
            { name: 'Notes it may be an expected reaction', uses: 'understandable|expected|response|reaction|normal', flags: 'i' },
            { name: 'Names what a clinician would ask or look at', uses: 'clinician|professional|evaluat|assess|ask', flags: 'i' },
            { name: 'No stigmatizing words', lacks: 'crazy|insane|psycho|nuts', flags: 'i' },
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: '35 to 130 words', words: [35, 130] },
          ],
          hints: [
            'Weigh two things: is this more than a normal reaction to a breakup, and is it stopping him from living his life?',
            'Say it does not clearly fit yet, but that he may be hurting, and that a clinician would ask how long it lasts, what other symptoms he has and whether it interferes.',
          ],
          solution: 'Jordan’s sadness is an understandable reaction to a breakup, and he is still functioning in class and with friends, so the definition does not clearly fit. He may be suffering, though, and that matters. A clinician would ask how long it lasts, whether he has other symptoms and whether it is getting in the way of his life. If it deepens or begins to interfere, an evaluation would be worth it.',
          review: 'A good answer applies the definition (distress, impairment, expected reaction) instead of guessing, avoids labels, and names what more a clinician needs to know. It is fine to say “not clear yet.”',
          after: 'Good. “Not clear yet” is an honest answer, and clinicians give it often.',
        },
      },
      { say: 'Next time: the most common conditions of all, anxiety, mood and trauma, and what they look like from the inside.' },
    ],
    recap: [
      'A disorder is disturbed thinking, emotion or behavior with significant distress or impairment, beyond an expected reaction or a cultural difference.',
      'A diagnosis comes from an interview, criteria (how many, how long, how much impairment) and ruling out medical and other causes.',
      'The biopsychosocial model: biology, mind and surroundings together. Use language that sees the person first.',
    ],
    words: [
      { term: 'mental disorder', means: 'a pattern of disturbed thinking, emotion or behavior causing significant distress or impairment' },
      { term: 'DSM-5-TR', means: 'the American Psychiatric Association’s manual of diagnostic criteria, text revision of 2022' },
      { term: 'ICD', means: 'the World Health Organization’s International Classification of Diseases' },
      { term: 'impairment', means: 'trouble doing the things of daily life: work, school, relationships, self-care' },
      { term: 'biopsychosocial model', means: 'the view that biology, psychology and social setting together shape a disorder' },
      { term: 'diathesis–stress', means: 'the idea that a built-in vulnerability becomes a disorder when enough stress comes' },
      { term: 'stigma', means: 'shame and unfair judgment attached to a group, here people with mental illness' },
    ],
    homework: {
      deed: 'Rewrite five stigmatizing phrases about mental illness in respectful words',
      how: 'Collect five phrases you have heard (from friends, jokes, news, shows). Write each one, then a respectful, accurate version, such as “a person with bipolar disorder.” Then read the NIMH page on mental illness and add one fact that surprised you.',
      link: 'https://www.nimh.nih.gov/health/statistics/mental-illness',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'psy301-2',
    title: 'Anxiety, mood and trauma disorders',
    minutes: 13,
    goals: [
      'Tell generalized anxiety, panic disorder, depression and bipolar disorder apart',
      'Count the symptoms of a major depressive episode against its criteria',
      'Describe PTSD, and know where to turn in a crisis',
    ],
    steps: [
      {
        say: 'Last time we learned the definition. Today the three groups you will meet most: anxiety, mood and trauma.',
        board: {
          title: 'Lesson 2: Anxiety, Mood and Trauma',
          lines: [
            'Anxiety: the alarm that will not turn off',
            'Mood: depression and bipolar disorder',
            'Trauma: PTSD',
            'What each looks like, and how long it must last',
          ],
        },
      },
      { say: 'Fear is a useful alarm. Anxiety is the alarm sounding for danger that might come. A disorder is when it is too loud, too often, and runs your life.' },
      {
        say: 'Here are the main anxiety disorders.',
        board: {
          title: 'Anxiety disorders',
          lines: [
            'Generalized anxiety: worry on most days for 6+ months',
            'Panic disorder: sudden attacks, then fear of the next',
            'Social anxiety: fear of being judged or embarrassed',
            'Specific phobia: intense fear of one object or place',
            'Avoidance keeps all of them going',
          ],
        },
      },
      { say: 'Avoidance feels like relief, and relief rewards it. The fear is never tested, so it never shrinks. That is why facing fears is the heart of treatment.' },
      { say: 'A panic attack peaks within minutes: pounding heart, short breath, dizziness, a sense of doom.' },
      { say: 'The first one deserves a medical check. Panic disorder is the fear of the next one.' },
      {
        lab: {
          title: 'A panic attack, minute by minute',
          at: 0,
          intro: 'Come to the demonstration table. Priyanka has charted one panic attack from a patient’s diary. Follow it.',
          steps: [
            {
              do: 'Read minute zero',
              see: 'Dana stands in a grocery line. With no warning her heart pounds, her hands tingle and she feels she can’t breathe. She thinks: “Something is terribly wrong.”',
            },
            {
              do: 'Follow the next ten minutes',
              ask: 'If Dana stays put, what happens to the fear?',
              replies: ['It rises without end', 'It peaks within minutes, then fades on its own', 'It stays exactly the same'],
              right: 1,
              why: 'Panic peaks fast and passes, even though it feels endless. Knowing this is one of the most useful things a person with panic can learn.',
            },
            {
              do: 'Watch her leave the store',
              see: 'Dana drops her basket and rushes outside. The fear fades. Her brain files a lesson: leaving made me safe.',
            },
            {
              do: 'Read the next week',
              ask: 'Dana now avoids that store. What does the avoidance teach her?',
              replies: ['That the store was dangerous, and escape worked', 'That panic is harmless', 'Nothing at all'],
              right: 0,
              why: 'Escape gets credit for the fear fading. The next trip feels more dangerous, and her world shrinks one place at a time.',
            },
            {
              do: 'Read the two-month ledger',
              see: 'Two more attacks. No highways, no gym. The fear of another attack now arranges her days. That is how a few attacks become panic disorder: worry of more, for a month or longer.',
            },
          ],
          record: 'In your own words: how does avoiding a feared place make the fear grow?',
          after: 'That loop, fear, escape, relief, avoid, is the same in phobias and social anxiety. Break the loop and the fear fades.',
        },
      },
      {
        check: {
          ask: 'After a few sudden attacks, Dana has spent two months avoiding highways and the gym, afraid of another. Which condition fits best?',
          replies: ['Specific phobia of highways', 'Panic disorder', 'Generalized anxiety disorder', 'Social anxiety disorder'],
          right: 1,
          why: 'Recurrent unexpected attacks followed by a month or more of fear of more attacks and avoidance is panic disorder. A phobia would have a single trigger from the start.',
        },
      },
      { say: 'Now mood. Everyone has low days. A major depressive episode is something else: at least two weeks, nearly every day.' },
      { say: 'It needs five or more of nine symptoms, and one must be low mood or loss of interest.' },
      {
        say: 'Here are the nine, grouped.',
        board: {
          title: 'Major depressive episode: 5+ of 9, for 2+ weeks',
          lines: [
            'Low mood · loss of interest (at least one is required)',
            'Sleep too little or too much · appetite or weight change',
            'Slowed down or restless · tired, low energy',
            'Feeling worthless or guilty · trouble concentrating',
            'Thoughts of death or suicide',
          ],
        },
      },
      {
        solve: {
          title: 'Count Marcus’s symptoms',
          prompt: 'For three weeks, nearly every day, Marcus has had: low mood most of the day, no interest in basketball, trouble falling asleep, constant tiredness, feeling worthless, and trouble concentrating. How many of the nine symptoms does he have?',
          answer: 6,
          hints: [
            'Go down his list one at a time and match each to the nine. Count each match once.',
            'Low mood, lost interest, sleep trouble, tiredness, worthlessness, concentration trouble. That is six items.',
          ],
          solution: 'Low mood (1), loss of interest (2), sleep trouble (3), tiredness (4), feeling worthless (5), poor concentration (6). Six of nine, including low mood, for over two weeks: the count a clinician looks for. The diagnosis is theirs to make, after ruling out other causes.',
          after: 'Six, with low mood among them, past two weeks. That is why Marcus should talk to someone.',
        },
      },
      {
        say: 'Bipolar disorder adds highs. Mania is a week or more of unusually high or irritable mood, with big energy, little sleep and risky choices.',
        board: {
          title: 'Depression vs. bipolar disorder',
          lines: [
            'Depressive disorder: the lows only',
            'Bipolar I: at least one manic episode (a week, or hospital)',
            'Bipolar II: hypomania (4 days, milder) plus depression',
            'Always ask about past highs before treating the lows',
          ],
        },
      },
      { say: 'Depression can bring thoughts of suicide. Asking someone directly does not plant the idea. It often brings relief.' },
      { say: 'In the U.S., call or text 988 any time for the Suicide & Crisis Lifeline. It is free and open all day and night.' },
      {
        say: 'Finally, trauma. PTSD can follow a terrifying event, and it has four kinds of symptoms.',
        board: {
          title: 'PTSD: symptoms lasting more than a month',
          lines: [
            'Exposure: death, serious injury or sexual violence',
            'Intrusion: flashbacks, nightmares, unwanted memories',
            'Avoidance: reminders, places, talking about it',
            'Mood and thinking: guilt, numbness, feeling detached',
            'Arousal: jumpy, on guard, poor sleep, anger',
          ],
        },
      },
      { say: 'Most people who live through trauma do not develop PTSD; many recover in weeks. Similar symptoms in the first month may be acute stress disorder.' },
      {
        check: {
          ask: 'Two weeks after a car crash, Alan has nightmares and jumps at traffic noise. What is the fairest reading?',
          replies: [
            'He has PTSD, since he has nightmares',
            'Too early for PTSD, which needs over a month; many recover, but support is open now',
            'He has generalized anxiety disorder',
            'Nothing is wrong, so he should not tell anyone',
          ],
          right: 1,
          why: 'PTSD requires symptoms lasting more than a month. Two weeks of such reactions is common and often fades, but help is available if it does not.',
        },
      },
      {
        explain: {
          ask: 'A friend says, “Everyone gets depressed sometimes.” How could you answer kindly and accurately?',
          look: ['sadness', 'two weeks', 'five', 'daily life', 'help'],
          model: 'Sadness is normal. A major depressive episode is different: five or more symptoms, nearly every day for at least two weeks, with real trouble in daily life. It is a medical condition, not weakness, and treatment helps.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Anxiety disorders are an alarm that is too loud and too frequent. Avoidance keeps them alive; panic disorder is the fear of the next attack.',
      'Major depression needs five of nine symptoms (one low mood or lost interest) for two weeks. Bipolar disorder adds manic or hypomanic highs.',
      'PTSD needs more than a month of intrusion, avoidance, changes in mood and thinking, and arousal. In a crisis in the U.S., call or text 988.',
    ],
    words: [
      { term: 'generalized anxiety disorder', means: 'excessive worry on most days for six months or more' },
      { term: 'panic disorder', means: 'repeated unexpected panic attacks and a month or more of fear of more' },
      { term: 'avoidance', means: 'steering clear of what is feared, which brings relief but keeps the fear alive' },
      { term: 'major depressive episode', means: 'two weeks or more with five or more of nine listed symptoms' },
      { term: 'mania', means: 'a week or more of unusually high or irritable mood and energy' },
      { term: 'PTSD', means: 'post-traumatic stress disorder: symptoms for over a month after a terrifying event' },
      { term: '988', means: 'the U.S. Suicide & Crisis Lifeline, by call or text, at any hour' },
    ],
    homework: {
      deed: 'Save 988 in your phone and find your campus counseling center',
      how: 'Put 988 in your contacts as “Crisis Lifeline.” Look up your school’s counseling center: its hours, phone number and whether it is free. Write down who you would call if a friend needed help tonight.',
      link: 'https://988lifeline.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'psy301-3',
    title: 'Psychosis, personality and other conditions',
    minutes: 13,
    goals: [
      'Name the symptom groups of schizophrenia and separate fact from myth',
      'Describe personality disorders and the three clusters',
      'Count the criteria of a substance use disorder to judge its severity',
    ],
    steps: [
      {
        say: 'These are the conditions people fear most and understand least. Movies get them wrong. Today we get them right.',
        board: {
          title: 'Lesson 3: Psychosis, Personality, Others',
          lines: [
            'Psychosis and schizophrenia',
            'Personality disorders: a lasting pattern',
            'Eating, attention, compulsion and substance conditions',
          ],
        },
      },
      { say: 'Psychosis means losing touch with shared reality for a time. Its main signs are hallucinations, delusions and disorganized thinking.' },
      {
        say: 'Schizophrenia is the best-known psychotic disorder. It is not a split personality. Here are its symptom groups.',
        board: {
          title: 'Schizophrenia: symptom groups',
          lines: [
            'Delusions: fixed false beliefs, such as being watched',
            'Hallucinations: sensing what is not there, often voices',
            'Disorganized speech or behavior',
            'Negative symptoms: flat feeling, little speech or drive',
            'Two or more; some signs last at least 6 months',
          ],
        },
      },
      { say: 'Positive and negative do not mean good and bad. Positive means added: voices, beliefs. Negative means taken away: motivation, expression.' },
      { say: 'It usually starts between the late teens and early thirties, and affects less than one percent of people. Genes and environment both play a part.' },
      { say: 'Most people with schizophrenia are never violent. They are more likely to be victims of violence than to cause it. The movie villain is a myth.' },
      {
        lab: {
          title: 'Sorting the symptom cards',
          at: 0,
          intro: 'Come to the demonstration table. Priyanka has six cards: four symptoms and two myths. Sort them out.',
          steps: [
            {
              do: 'Pick up card one',
              ask: '“She hears a voice commenting on everything she does.” Which kind of symptom?',
              replies: ['A delusion', 'A hallucination', 'A negative symptom'],
              right: 1,
              why: 'Hearing what no one else hears is a hallucination, a false perception. Voices are the most common kind.',
            },
            {
              do: 'Pick up card two',
              ask: '“He is certain a government agency has implanted a device in his tooth, and nothing will change his mind.” Which kind?',
              replies: ['A delusion', 'A hallucination', 'A negative symptom'],
              right: 0,
              why: 'A fixed false belief that evidence cannot shake is a delusion. A hallucination is a perception; a delusion is a belief.',
            },
            {
              do: 'Pick up card three',
              ask: '“For months she has barely spoken, shows little expression and has stopped caring for herself.” Which kind?',
              replies: ['A delusion', 'A hallucination', 'A negative symptom'],
              right: 2,
              why: 'A loss of speech, expression and drive is a negative symptom. These are often harder to treat than voices and can hurt daily life the most.',
            },
            {
              do: 'Read the last three cards',
              see: 'Card four: speech that jumps topics until it can’t be followed. Card five: “People with it are all dangerous.” Card six: “Treatment can’t help.” The first is disorganized speech. The last two are myths.',
            },
          ],
          record: 'In your own words: what is the difference between a hallucination and a delusion?',
          after: 'Sensing versus believing. Keep that pair straight and you will read any case history correctly.',
        },
      },
      {
        check: {
          ask: 'A man says a TV newscaster is sending him secret messages that only he can decode, and he cannot be talked out of it. This is best called…',
          replies: ['A hallucination', 'A negative symptom', 'A delusion', 'A panic attack'],
          right: 2,
          why: 'It is a belief that is fixed and false despite evidence. A hallucination would be hearing or seeing something that is not there.',
        },
      },
      { say: 'Now personality. A personality disorder is a lasting, rigid pattern of inner experience and behavior.' },
      { say: 'It begins by early adulthood, shows up in many settings and causes real trouble.' },
      {
        say: 'Ten personality disorders are grouped in three clusters by their feel.',
        board: {
          title: 'Three clusters',
          lines: [
            'A, odd or eccentric: paranoid, schizoid, schizotypal',
            'B, dramatic or erratic: antisocial, borderline,',
            '   histrionic, narcissistic',
            'C, anxious: avoidant, dependent, obsessive-compulsive',
            'A lasting pattern, not a bad week or a hard boss',
          ],
        },
      },
      { say: 'Borderline personality disorder means intense swings in mood, relationships and self-image, with a deep fear of abandonment.' },
      { say: 'Dialectical behavior therapy, DBT, was built for it, and many people improve with it.' },
      { say: 'Be careful with these words. Calling a difficult boss a narcissist is not a diagnosis. That takes a clinician and a long, steady pattern.' },
      {
        say: 'There are other conditions you will meet. Each has its own criteria.',
        board: {
          title: 'Others you will meet',
          lines: [
            'Eating disorders: anorexia, bulimia, binge eating',
            'ADHD and autism: neurodevelopmental, begin in childhood',
            'OCD: unwanted thoughts and rituals to relieve them',
            'Substance use disorders: harmful use that continues',
            'Several at once is common (comorbidity)',
          ],
        },
      },
      { say: 'Substance use disorder is judged by counting up to eleven criteria over a year. Two or three is mild, four or five moderate, six or more severe.' },
      {
        solve: {
          title: 'Count Kai’s criteria',
          prompt: 'Over the past year Kai used more than he intended, tried and failed to cut down, craved it, skipped classes because of use, kept using despite relationship trouble, and needed more to get the same effect. How many criteria does he meet?',
          answer: 6,
          hints: [
            'Count each thing on Kai’s list as one criterion: six phrases, six items, if none repeats.',
            'More than intended (1), failed to cut down (2), craving (3), skipped classes (4), kept using despite trouble (5), tolerance (6).',
          ],
          solution: 'Used more than intended (1), failed to cut down (2), craving (3), missed classes (4), continued despite relationship problems (5), tolerance (6). Six or more criteria means severe.',
          after: 'Six: severe. A count is a guide for care, and a reason to talk with a professional, not a judgment of Kai.',
        },
      },
      {
        check: {
          ask: 'Which statement about personality disorders is most accurate?',
          replies: [
            'A lasting, rigid pattern from early adulthood that causes trouble in many settings',
            'They are the same as having a bad day or a difficult temper',
            'They cannot be treated at all',
            'They are rare in everyone and appear suddenly in middle age',
          ],
          right: 0,
          why: 'A diagnosis needs an enduring pattern that began early and shows across settings. Many people improve with the right therapy.',
        },
      },
      {
        explain: {
          ask: 'A classmate says, “Schizophrenics are dangerous.” What is wrong with that, and what would you say?',
          look: ['myth', 'violent', 'victims', 'person', 'treatment'],
          model: 'Most people with schizophrenia are never violent and are more often victims of violence. The label also reduces a person to an illness, and treatment helps many people live well. I would say “a person with schizophrenia.”',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Schizophrenia: delusions, hallucinations, disorganized speech and negative symptoms. Most people with it are not violent, and treatment helps.',
      'A personality disorder is a lasting, rigid pattern from early adulthood in three clusters: odd, dramatic and anxious. It is not a bad week.',
      'Substance use disorder is judged by counting criteria: 2–3 mild, 4–5 moderate, 6 or more severe. Several conditions often occur together.',
    ],
    words: [
      { term: 'psychosis', means: 'a loss of contact with shared reality, with hallucinations, delusions or disorganized thinking' },
      { term: 'hallucination', means: 'a false perception, such as hearing voices no one else hears' },
      { term: 'delusion', means: 'a fixed false belief that evidence cannot change' },
      { term: 'negative symptoms', means: 'lost speech, expression, motivation or pleasure' },
      { term: 'personality disorder', means: 'an enduring, rigid pattern of inner life and behavior that begins by early adulthood and causes trouble' },
      { term: 'comorbidity', means: 'having two or more conditions at the same time' },
    ],
    homework: {
      deed: 'Check one movie or news portrayal of mental illness against the facts',
      how: 'Pick a recent film, show or news story with a character who has a mental illness. Read the NIMH page on that condition. Write three things the portrayal got right or wrong, and one way it might change how viewers treat real people.',
      link: 'https://www.nimh.nih.gov/health/topics/schizophrenia',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'psy301-4',
    title: 'Treatments and how they are tested',
    minutes: 14,
    goals: [
      'Compare psychotherapy, medication and combined care',
      'Explain why a randomized controlled trial with a comparison group is the best test',
      'Compute a number needed to treat from a trial’s results',
    ],
    steps: [
      {
        say: 'We have learned what the conditions are. Now the question that matters most: what helps, and how do we know?',
        board: {
          title: 'Lesson 4: Treatments and How They Are Tested',
          lines: [
            'Therapy, medication, and both together',
            'The randomized controlled trial',
            'Reading results: improvement and NNT',
          ],
        },
      },
      { say: 'Care comes in three forms: psychotherapy, medication, and both together. Sleep, exercise and community support all of them.' },
      {
        say: 'Start with talk treatments that have good evidence.',
        board: {
          title: 'Psychotherapy with evidence',
          lines: [
            'CBT: change unhelpful thoughts and behaviors',
            'Exposure therapy: face fears in small steps',
            'Trauma-focused: prolonged exposure, cognitive processing',
            'DBT: skills for intense emotions',
            'Behavioral activation: schedule activity to lift mood',
          ],
        },
      },
      { say: 'For anxiety, OCD and PTSD, exposure-based therapy is among the best-supported treatments.' },
      { say: 'For mild to moderate depression, CBT and medication often work about equally well.' },
      {
        say: 'Now medication. It helps many people, and it has limits.',
        board: {
          title: 'Medications: what and how',
          lines: [
            'SSRIs (antidepressants): depression, anxiety, OCD',
            'Antipsychotics: lessen psychosis symptoms',
            'Lithium and others: even out bipolar mood swings',
            'Benzodiazepines: fast relief, but short-term only',
            'Prescribed by a doctor. Never stop suddenly on your own.',
          ],
        },
      },
      { say: 'SSRIs usually take several weeks to work, often four to six, and side effects can come first.' },
      { say: 'People who quit at week two miss the benefit. A prescriber can adjust the dose or the drug.' },
      { say: 'Medication works on the brain; therapy builds skills. For severe or lasting problems, both together often fit best. The person’s preference counts.' },
      {
        check: {
          ask: 'Ruth starts an SSRI, feels only side effects at week two, and wants to stop. What is the best advice?',
          replies: [
            'Stop now; it clearly is not working',
            'Double the dose to speed it up',
            'Call the prescriber before changing anything; it often takes weeks',
            'Switch to a friend’s pills',
          ],
          right: 2,
          why: 'Benefits often take four to six weeks, and stopping suddenly can cause problems. The prescriber can adjust the plan, so never change or share medication on your own.',
        },
      },
      { say: 'How do we know any of this? We test it. The strongest design is the randomized controlled trial, or RCT.' },
      {
        say: 'An RCT is built to answer one question: did the treatment cause the improvement?',
        board: {
          title: 'The randomized controlled trial',
          lines: [
            'Recruit people with the condition',
            'Assign by chance to treatment or comparison group',
            'Comparison: placebo, waiting list or usual care',
            'Blind: raters (and patients, if possible) do not know',
            'Compare results. Then repeat in other studies.',
          ],
        },
      },
      { say: 'Why a comparison group? Many people improve with time, or because they expect help. In depression trials the placebo response is large.' },
      {
        lab: {
          title: 'Reading a trial on the survey wall',
          at: 1,
          intro: 'Come to the survey wall. A made-up trial of a therapy for panic is pinned up. Read it like a scientist.',
          steps: [
            {
              do: 'Read the setup',
              see: '200 adults with panic disorder were assigned by lottery to 12 weeks of CBT or to a waiting list. Raters who did not know the groups scored everyone before and after.',
            },
            {
              do: 'Check the assignment',
              ask: 'Why assign people by lottery?',
              replies: ['So the groups are alike on average except for the treatment', 'So no one drops out', 'So the therapists feel it is fair'],
              right: 0,
              why: 'Random assignment spreads age, severity and motivation evenly, so a difference in results can be credited to the treatment.',
            },
            {
              do: 'Read the results',
              see: 'After 12 weeks, 56 of 100 in the CBT group were free of panic attacks, compared with 21 of 100 on the waiting list.',
            },
            {
              do: 'Judge the claim',
              ask: 'A headline says “CBT cures panic.” What is the fairest reading?',
              replies: ['CBT helped many more people than waiting did, but not everyone', 'CBT works for everyone', 'The trial proves nothing'],
              right: 0,
              why: 'Fifty-six percent versus twenty-one is a big, real gap. It still leaves many without relief, so “cures” overstates it.',
            },
            {
              do: 'Spot the limit',
              ask: 'What can this trial NOT tell you?',
              replies: ['Whether CBT beats another active treatment', 'Whether anyone improved', 'Whether the groups started alike'],
              right: 0,
              why: 'A waiting list shows CBT beats doing nothing. To say it beats another treatment, you need a trial that compares the two.',
            },
          ],
          record: 'In your own words: why is a comparison group needed before saying a treatment works?',
          after: 'That is how evidence is read. Look at who was compared, how they were assigned and how big the gap is.',
        },
      },
      {
        say: 'One more tool. Number needed to treat, NNT, says how many people you must treat for one extra person to improve.',
        board: {
          title: 'Number needed to treat (NNT)',
          lines: [
            'Treatment group improved: 60 of 100 = 0.60',
            'Comparison group improved: 40 of 100 = 0.40',
            'Difference: 0.60 − 0.40 = 0.20',
            'NNT = 1 ÷ 0.20 = 5',
            'Treat 5 people to get 1 extra improvement',
          ],
        },
      },
      {
        solve: {
          title: 'Find the NNT',
          prompt: 'In a made-up trial, 35 of 100 people given a new therapy improved, and 25 of 100 on a waiting list improved. What is the number needed to treat?',
          answer: 10,
          hints: [
            'Turn each group into a fraction: 35 of 100 is 0.35, and 25 of 100 is 0.25. Subtract.',
            'The difference is 0.10. NNT is 1 divided by that difference.',
          ],
          solution: '0.35 − 0.25 = 0.10. NNT = 1 ÷ 0.10 = 10. You treat ten people for one extra to improve who would not have on the waiting list.',
          after: 'Ten. A lower NNT means a stronger effect, so ten is a modest one. It also shows what a bare percentage can hide.',
        },
      },
      { say: 'Be wary of one small study, of results funded by the maker and never repeated, and of headlines. Look for reviews that pool many trials.' },
      {
        check: {
          ask: 'A news story says a supplement “reduced anxiety” in a study of 12 people with no comparison group. What is the main problem?',
          replies: [
            'Twelve is always too many people',
            'Without a comparison group, the improvement could be time or expectation',
            'Supplements can never be tested',
            'Anxiety cannot be measured',
          ],
          right: 1,
          why: 'Small studies can be useful, but with no comparison group you cannot tell treatment from time, expectation or chance. A randomized comparison is the fix.',
        },
      },
      { say: 'Treatment helps many people who get it, and recovery is common. You hold the thread now: define, recognize, treat, test. Be the friend who knows it.' },
      { note: { prompt: 'Write one question you would ask before trusting a news story that says a new treatment works.', example: 'Was there a comparison group, and how many people were in the study?' } },
      { pause: PAUSE },
    ],
    recap: [
      'Therapy (CBT, exposure, DBT), medication (SSRIs take weeks) and both together all help; the best fit depends on condition, severity and person.',
      'An RCT assigns people by chance to treatment or a comparison group, with blinding, so a difference can be credited to the treatment.',
      'NNT = 1 ÷ (improvement in the treatment group − improvement in the comparison group). Be wary of one small study.',
    ],
    words: [
      { term: 'CBT', means: 'cognitive-behavioral therapy: changing unhelpful thoughts and behaviors' },
      { term: 'exposure therapy', means: 'facing a feared thing in small, planned steps until the fear fades' },
      { term: 'SSRI', means: 'selective serotonin reuptake inhibitor, a common antidepressant' },
      { term: 'placebo', means: 'a look-alike treatment with no active ingredient, used as a comparison' },
      { term: 'randomized controlled trial', means: 'a study that assigns people by chance to a treatment or comparison group' },
      { term: 'number needed to treat', means: 'how many people must be treated for one extra to improve' },
    ],
    homework: {
      deed: 'Trace one health headline back to the study behind it',
      how: 'Find a news story claiming a treatment helps a mental health condition. Search PubMed for the original study. Write down: how many people, whether there was a comparison group, how they were assigned, and who paid for it. Then rewrite the headline more honestly.',
      link: 'https://pubmed.ncbi.nlm.nih.gov/',
    },
  },
];

export const EXAM = [
  {
    ask: 'A man is deeply devoted to an unusual religious practice shared by his whole community. He is happy and works well. By the usual definition of a mental disorder, he…',
    replies: [
      'has a disorder, because the practice is unusual',
      'does not, because there is no distress or impairment and the practice fits his culture',
      'has a disorder if a doctor dislikes the practice',
      'has a disorder because he is not like most people',
    ],
    right: 1,
    why: 'Unusual alone is not disordered. The definition needs distress or impairment, and a pattern shared by a culture is not a symptom.',
  },
  {
    ask: 'Researchers assign people to a treatment group or a comparison group by lottery. What is the main reason for using a lottery?',
    replies: [
      'To make sure no one drops out',
      'To make the trial cheaper to run',
      'To keep the therapists happy',
      'So the groups are alike on average, and a difference can be credited to the treatment',
    ],
    right: 3,
    why: 'Random assignment spreads age, severity and motivation evenly across the groups. A gap in results can then be credited to the treatment.',
  },
  {
    ask: 'Which description fits a personality disorder?',
    replies: [
      'A lasting, rigid pattern beginning by early adulthood that causes trouble in many settings',
      'A bad week after losing a job',
      'A single panic attack during exams',
      'A mood that is low for three days',
    ],
    right: 0,
    why: 'Personality disorders are enduring patterns that start early and show across settings. A reaction to an event or a short low is not one.',
  },
  {
    ask: 'For four weeks, nearly every day, Priya has had low mood, no interest in friends, poor sleep and trouble concentrating, and nothing else. Does she meet the count for a major depressive episode?',
    replies: [
      'Yes: low mood alone is enough',
      'Yes: four weeks is long enough',
      'No: that is four of the nine symptoms, and five are needed',
      'No: a diagnosis needs three months',
    ],
    right: 2,
    why: 'Five or more of nine are needed, with low mood or lost interest among them, for two weeks. Priya has four, so she falls just short, though she may still deserve help.',
  },
  {
    ask: 'After one panic attack in a movie theater, Leah avoids theaters, then malls, then driving, to prevent another. Why does the avoidance make her anxiety worse?',
    replies: [
      'It exposes her to too much danger',
      'It brings relief, so her fear is never tested and keeps growing',
      'It makes her heart stronger',
      'It has no effect on anxiety',
    ],
    right: 1,
    why: 'Escape is rewarded with relief, and the brain never learns that the place was safe. Avoidance shrinks life and strengthens fear.',
  },
  {
    ask: 'Three weeks after a violent assault, a woman has nightmares and flashbacks and avoids the street. What is the fairest statement?',
    replies: [
      'She certainly has PTSD',
      'She is overreacting and should be ignored',
      'She has bipolar disorder',
      'It is too early for PTSD (over a month is required), but support is warranted and many recover',
    ],
    right: 3,
    why: 'PTSD needs symptoms beyond a month. Early reactions are common, deserve support, and often fade, though some people need treatment.',
  },
  {
    ask: 'Which pattern marks mania rather than ordinary good mood?',
    replies: [
      'A week or more of unusually high or irritable mood with big energy, little sleep and risky choices',
      'One happy afternoon after good news',
      'Feeling energetic after a workout',
      'Being cheerful for an hour',
    ],
    right: 0,
    why: 'Mania is a week-long, marked change that impairs judgment and function. Normal happiness is short, tied to events and does not cost sleep and sense.',
  },
  {
    ask: 'A man has barely spoken for months, shows little expression and has stopped caring for himself. In schizophrenia these are called…',
    replies: [
      'hallucinations',
      'delusions',
      'negative symptoms',
      'manic symptoms',
    ],
    right: 2,
    why: 'Loss of speech, emotion and drive are negative symptoms. They can be the hardest part of the illness to treat.',
  },
  {
    ask: 'Ruth has taken an SSRI for two weeks and feels only side effects. What is the best advice?',
    replies: [
      'Stop at once',
      'Talk to her prescriber before changing anything: benefits often take four to six weeks',
      'Take double the dose',
      'Share it with a friend who needs it more',
    ],
    right: 1,
    why: 'SSRIs often need weeks to work. Stopping suddenly or changing dose alone can be harmful; the prescriber can adjust the plan.',
  },
  {
    ask: 'In a trial, 55 of 100 people on a new treatment improved and 30 of 100 on a waiting list improved. What is the number needed to treat?',
    replies: ['4', '25', '2.5', '0.25'],
    right: 0,
    why: 'The difference is 0.55 − 0.30 = 0.25. NNT = 1 ÷ 0.25 = 4: treat four people for one extra improvement.',
  },
];
