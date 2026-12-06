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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'psy301-5',
    title: 'Reading a case: from story to criteria',
    minutes: 13,
    goals: [
      'Work a case through six steps without jumping to a label',
      'Spot the common mistakes of case reading: anchoring, skipped causes, missing duration',
      'Write a case summary that says what is known, unknown and still to rule out',
    ],
    steps: [
      {
        say: 'Welcome back. In the first unit you learned the definitions. Now you practice, because reading a case well is a skill, and skills come from doing.',
        board: {
          title: 'Unit 2 · Lesson 5: Reading a Case',
          lines: [
            'Six steps from story to criteria',
            'Same symptoms, different causes',
            'The mistakes everyone makes first',
            'Writing a case summary',
          ],
        },
      },
      { say: 'A case arrives as a story, not a checklist. Your job is to turn the story into facts: what, since when, how bad, and what else could explain it.' },
      {
        say: 'Here is the method. Use it in the same order every time, and it will keep you honest.',
        board: {
          title: 'Six steps for any case',
          lines: [
            '1 Timeline · 2 Symptoms in the person’s own words',
            '3 Count and duration: against the criteria',
            '4 Impairment: what has the person stopped doing?',
            '5 Rule out: illness, medicines, substances, grief',
            '6 Unknown: say what you cannot know yet',
          ],
        },
      },
      { say: 'Picture a clinic waiting room. Each person there has a story, and the story always arrives a little tangled, in the wrong order.' },
      { say: 'Step six is the one students forget: say what you cannot know yet. A good case reader ends with questions as well as answers.' },
      { say: 'Watch the order. Notice that the label comes last, after the counting. Most mistakes come from reaching for a label in the first thirty seconds.' },
      {
        say: 'First common mistake: anchoring. You grab the first diagnosis that comes to mind and then read every detail as proof for it.',
        board: {
          title: 'Four mistakes to catch in yourself',
          lines: [
            'Anchoring: the first label sticks, the rest is bent to fit',
            'Counting without duration: five symptoms for three days',
            'Skipping causes: caffeine, medicine, thyroid, no sleep',
            'Pathologizing: calling a normal reaction a disorder',
            'Fix: follow the six steps, in order, every time',
          ],
        },
      },
      {
        lab: {
          title: 'Same symptoms, different causes',
          at: 0,
          intro: 'Come to the demonstration table. Priyanka has four cases where the symptoms look alike. Find the step that matters in each.',
          steps: [
            {
              do: 'Read card one: Ben',
              ask: 'Ben has a racing heart and shaky hands every afternoon. He drinks five large coffees and two energy drinks a day. What comes first?',
              replies: ['Cut back caffeine and have a doctor check; it may be the cause', 'Diagnose panic disorder', 'Tell him to relax'],
              right: 0,
              why: 'Caffeine can cause every symptom Ben has. Ruling out a substance is step five, and it comes before any anxiety label.',
            },
            {
              do: 'Read card two: Rosa',
              ask: 'Rosa has felt low and tearful for ten days since losing her job, but she still sees friends and applies for work. Does it meet depression’s duration?',
              replies: ['No: ten days is under the two weeks required', 'Yes: any low mood is depression', 'Yes: job loss always causes depression'],
              right: 0,
              why: 'A major depressive episode needs two weeks. Her low mood also fits a loss. The sensible plan is to watch it, support her and check again if it lasts.',
            },
            {
              do: 'Read card three: Walt',
              see: 'Walt, 58, says that now and then, just as he falls asleep, he hears someone say his name. It is rare, it does not bother him, and he is otherwise well. Such experiences at the edge of sleep are common. No disorder.',
            },
            {
              do: 'Read card four: Nia',
              ask: 'Nia is tired, slow and low for a month. Her recent blood test showed an underactive thyroid. What does this change?',
              replies: ['A medical cause may explain the mood, so treat and recheck', 'Nothing; mood problems are never medical', 'She should stop all medicine'],
              right: 0,
              why: 'An underactive thyroid can look like depression. Treating it may lift her mood, and a clinician would recheck before diagnosing anything else.',
            },
          ],
          record: 'In your own words: which of the six steps would have caught the coffee drinker’s mistake?',
          after: 'Four cases, four different catches. A checklist of symptoms is only the start of a diagnosis.',
        },
      },
      {
        check: {
          ask: 'A reader sees “nervous, can’t sleep, racing thoughts” and writes “anxiety disorder” in the first minute. Which mistake is this?',
          replies: ['Anchoring on the first label', 'Checking duration too carefully', 'Ruling out medical causes', 'Asking about impairment'],
          right: 0,
          why: 'Grabbing a label before the timeline, the count and the other causes is anchoring. Every later detail then gets bent to fit that first guess.',
        },
      },
      { say: 'Now count with duration. A symptom list means little until you set it against time. Generalized anxiety needs six months, depression two weeks.' },
      {
        solve: {
          title: 'How much longer?',
          prompt: 'Mia has had five depression symptoms, low mood among them, nearly every day for 10 days. For a major depressive episode they must last at least 14 days. At least how many more days must they continue?',
          answer: 4,
          hints: [
            'The requirement is 14 days, and she has 10. Subtract.',
            '14 minus 10 is the number of days still needed.',
          ],
          solution: '14 − 10 = 4. If the symptoms continue four more days, the duration is met. Until then she is a person to watch and support, and a clinician would ask her again.',
          after: 'Four more days. Time is part of the criteria, and a case can be close without qualifying.',
        },
      },
      { say: 'Step four, impairment, is where the person’s life shows. Ask what they have stopped doing: school, work, friends, meals, sleep, self-care.' },
      { say: 'Ask it gently: “What has been hard to do lately that used to be easy?” People often answer that when a list of symptoms gets nowhere.' },
      { say: 'Impairment is also the fairest test of whether to worry. Two people can share symptoms and need very different amounts of help.' },
      {
        check: {
          ask: 'A man has all the symptoms of social anxiety, but he runs a busy business, has many friends and is not troubled. What does the definition say?',
          replies: [
            'It is still a disorder, since he has the symptoms',
            'It is not a disorder unless there is real distress or impairment',
            'It is a disorder because his shyness is rare',
            'It is a disorder only if he is young',
          ],
          right: 1,
          why: 'A pattern counts as a disorder only with significant distress or impairment. Traits and symptoms alone, without a cost to the person, are not enough.',
        },
      },
      {
        say: 'Last, write like a clinician. A good case summary is short, plain and honest about what is not yet known.',
        board: {
          title: 'A case summary says',
          lines: [
            'What the person reports, in plain words',
            'How long, and how much it gets in the way',
            'What it could be, as a possibility, not a verdict',
            'What must be ruled out or asked next',
          ],
        },
      },
      {
        code: {
          title: 'Summarize Tomas without labeling him',
          kind: 'write',
          prompt: 'Tomas, 21, has felt keyed up for ten days. He sleeps three hours a night, talks fast and started five projects. He says he feels great. He drinks two energy drinks a day and began a new medicine last month. In 4 to 7 sentences, say what is known, what is unknown and what must be ruled out. Do not give a diagnosis.',
          starter: 'Tomas is bipolar.',
          tests: [
            { name: 'Mentions how long it has lasted', uses: 'how long|ten days|days|duration|weeks', flags: 'i' },
            { name: 'Names something to rule out (caffeine, a medicine, a substance)', uses: 'energy drink|caffeine|medicine|medication|substance', flags: 'i' },
            { name: 'Says what a clinician would check or ask', uses: 'rule out|check|medical|doctor|clinician|ask', flags: 'i' },
            { name: 'Gives no verdict', lacks: 'is bipolar|has bipolar|is manic|clearly has|definitely|for sure', flags: 'i' },
            { name: '4 to 7 sentences', sentences: [4, 7] },
            { name: '40 to 130 words', words: [40, 130] },
          ],
          hints: [
            'Start with what he reports and how long. Then name what else could explain it: the energy drinks and the new medicine.',
            'End with what a clinician would do next: ask about past lows and impairment, and check for medical and substance causes first.',
          ],
          solution: 'Tomas has had ten days of high energy, little sleep, fast talking and many new projects, and he feels great. That pattern could fit a manic or hypomanic episode, but one story is not enough to say. A clinician would ask about past lows, family history and whether it is getting in the way of his life. They would also rule out his energy drinks, the new medicine and any substances, which can look the same. A medical check comes first, and a diagnosis is not mine to make.',
          review: 'A good answer states the facts and the duration, names the other causes to rule out, says what to ask next, and refuses to hand out a label from a short story.',
          after: 'That is the habit: facts, questions, and the courage to say “not yet.”',
        },
      },
      { note: { prompt: 'Which of the four mistakes do you think you are most likely to make? Write one thing you will do to catch it.', example: 'Anchoring. I will write the timeline before I think of any label.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Work every case in order: timeline, symptoms, count and duration, impairment, rule out other causes, and say what is unknown.',
      'The four traps are anchoring, counting without duration, skipping other causes and calling a normal reaction a disorder.',
      'A good case summary states facts, offers possibilities instead of verdicts, and names what to ask or rule out next.',
    ],
    words: [
      { term: 'anchoring', means: 'sticking to the first idea that comes to mind and bending later facts to fit it' },
      { term: 'rule out', means: 'check for and set aside other possible causes before settling on one' },
      { term: 'duration', means: 'how long a pattern has lasted, which many criteria require' },
      { term: 'case summary', means: 'a short, plain account of what is known, unknown and still to check' },
      { term: 'pathologizing', means: 'treating an ordinary reaction as if it were a disorder' },
    ],
    homework: {
      deed: 'Write a six-step reading of one fictional case study',
      how: '1. Find a short, fictional or published practice case of a person with a mental health problem (a textbook case, or a case from the NIMH or a university psychology site). 2. Make six headings: timeline, symptoms, count and duration, impairment, ruled out, unknown. 3. Fill each in from the case. 4. Finish with one sentence beginning “I would still want to know…”. Do not apply it to any real person you know.',
      link: 'https://www.nimh.nih.gov/health/topics',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'psy301-6',
    title: 'Screening tools: scoring the PHQ-9 and GAD-7',
    minutes: 12,
    goals: [
      'Explain the difference between a screening score and a diagnosis',
      'Score a PHQ-9 and a GAD-7 correctly and name the severity band',
      'Respond correctly to a nonzero answer on the PHQ-9’s ninth question',
    ],
    steps: [
      {
        say: 'Clinics often start with a short questionnaire. Today you learn to score the two most used ones, and to read the results sensibly.',
        board: {
          title: 'Lesson 6: Screening Tools',
          lines: [
            'The PHQ-9 for depression, the GAD-7 for anxiety',
            'Adding the items, finding the band',
            'A screen is not a diagnosis',
            'The ninth question on the PHQ-9',
          ],
        },
      },
      { say: 'A screening tool is a quick, standard set of questions. It does not diagnose. It shows who needs a closer look, and can be repeated.' },
      {
        say: 'The PHQ-9 has nine questions, one for each symptom of a major depressive episode. Each is scored from 0 to 3.',
        board: {
          title: 'The PHQ-9: nine items, last two weeks',
          lines: [
            '0 not at all · 1 several days',
            '2 more than half the days · 3 nearly every day',
            'Add the nine answers: the total runs from 0 to 27',
            '0–4 minimal · 5–9 mild · 10–14 moderate',
            '15–19 moderately severe · 20–27 severe',
          ],
        },
      },
      { say: 'The GAD-7 works the same way with seven items about worry and tension, scored 0 to 3 for the last two weeks. Its total runs from 0 to 21.' },
      {
        say: 'Here are the GAD-7 bands. A total of 10 or more is the usual point at which a clinician looks more closely.',
        board: {
          title: 'The GAD-7: seven items, total 0–21',
          lines: [
            '0–4 minimal',
            '5–9 mild',
            '10–14 moderate',
            '15–21 severe',
            'Both tools: a score guides the next step, nothing more',
          ],
        },
      },
      {
        lab: {
          title: 'Scoring three sheets',
          at: 1,
          intro: 'Come to the survey wall. Three practice sheets, filled in by made-up people, are pinned up. Score each one carefully.',
          steps: [
            {
              do: 'Add up sheet one',
              ask: 'PHQ-9 answers: 1, 1, 0, 2, 1, 1, 0, 0, 0. What is the total?',
              replies: ['5', '6', '7'],
              right: 1,
              why: 'Add them in order: 1+1=2, +0=2, +2=4, +1=5, +1=6, and the zeros add nothing. The total is 6, in the mild band.',
            },
            {
              do: 'Find the band for sheet one',
              ask: 'A PHQ-9 total of 6 falls in which band?',
              replies: ['Minimal', 'Mild', 'Moderate'],
              right: 1,
              why: 'Mild runs from 5 to 9. Mild still calls for a conversation, but it is not a diagnosis of depression.',
            },
            {
              do: 'Check sheet two',
              see: 'This sheet has eight answers filled in and one left blank. A blank item means the total cannot be trusted. The right move is to go back and ask for the missing answer.',
            },
            {
              do: 'Read sheet three',
              ask: 'A PHQ-9 totals 4, but the ninth item (thoughts of being better off dead or of hurting yourself) is circled “1.” What happens?',
              replies: ['Nothing; the total is minimal', 'It needs a direct, caring follow-up the same day, whatever the total', 'The person is diagnosed with depression'],
              right: 1,
              why: 'Any answer above 0 on the ninth item calls for a follow-up conversation about safety, even when the total is low. Totals never cancel it.',
            },
          ],
          record: 'In your own words: why is the ninth item handled separately from the total?',
          after: 'Careful adding, an eye for blanks, and a separate watch on item nine. That is what clinics train staff to do.',
        },
      },
      {
        check: {
          ask: 'A student scores 14 on the PHQ-9. A friend says, “So you have depression.” What is the fairest reply?',
          replies: [
            'Yes; the score is the diagnosis',
            'It shows moderate symptoms worth a clinician’s look; a screen does not diagnose',
            'The score is meaningless',
            'It proves the student needs medication',
          ],
          right: 1,
          why: 'Screens flag who needs a fuller evaluation. A clinician decides, using an interview, history and the other steps you practiced last time.',
        },
      },
      {
        solve: {
          title: 'Score the PHQ-9',
          prompt: 'A made-up client answers the nine PHQ-9 items: 2, 2, 1, 3, 1, 2, 1, 0, 0. What is the total score?',
          answer: 12,
          hints: [
            'Add the nine numbers from left to right. Keep a running total.',
            '2, 4, 5, 8, 9, 11, 12. The last two zeros change nothing.',
          ],
          solution: '2+2=4, +1=5, +3=8, +1=9, +2=11, +1=12, +0=12, +0=12. The total is 12, in the moderate band (10–14).',
          after: 'Twelve, moderate. A clinician would follow up with an interview, not just the number.',
        },
      },
      { say: 'Check your arithmetic twice. Scores are added by hand more often than you would think, and one slip moves a person into the wrong band.' },
      { say: 'Now anxiety. Same skill, different tool. Score it, then place it on the bands.' },
      {
        solve: {
          title: 'Score the GAD-7',
          prompt: 'A made-up client answers the seven GAD-7 items: 3, 1, 2, 2, 1, 1, 3. What is the total score?',
          answer: 13,
          hints: [
            'Add the seven numbers. There are only seven, so go slowly.',
            '3+1=4, then 2 more is 6, 2 more is 8, then 1, 1 and 3.',
          ],
          solution: '3+1=4, +2=6, +2=8, +1=9, +1=10, +3=13. The total is 13, in the moderate band (10–14), at or above the usual point for a closer look.',
          after: 'Thirteen: moderate. Over ten means a clinician should look more closely.',
        },
      },
      { say: 'Screens have limits. They rely on honest self-report, can miss people, and can flag people who are fine. A score is never the last word.',
        board: {
          title: 'What a screen can and cannot do',
          lines: [
            'Can: flag who needs a closer look, fast and cheaply',
            'Can: track change when repeated at each visit',
            'Cannot: diagnose, find causes or judge safety alone',
            'Item 9 above 0: follow up the same day',
            'The score opens a conversation. It does not end one.',
          ],
        },
      },
      { say: 'Think of a smoke alarm. It tells you to look for a fire. It does not tell you whether the toast burned or the house is burning.' },
      { say: 'Who gives the screen matters too. Offered with warmth and a clear reason, people answer honestly. Handed over coldly, they may not.' },
      { say: 'They also depend on how the person reads the questions. Language, culture and mood on the day all matter, so treat a score as one clue.' },
      {
        check: {
          ask: 'A clinic repeats the PHQ-9 at every visit. What is the main value of doing so?',
          replies: [
            'To catch the patient out',
            'To see whether symptoms are improving, staying the same or getting worse',
            'To replace the clinician’s judgment',
            'To make the visit longer',
          ],
          right: 1,
          why: 'Repeating the same tool gives a trend over time. We will use that trend later to judge whether a treatment is helping.',
        },
      },
      { say: 'If someone shows you a high score or a nonzero ninth item, you do not fix it alone. You stay calm, listen, and help them reach a professional or 988.' },
      {
        explain: {
          ask: 'A friend scores 11 on a PHQ-9 they found online and says, “I guess I am depressed.” What would you tell them?',
          look: ['screen', 'diagnosis', 'moderate', 'clinician', 'help'],
          model: 'The score suggests moderate symptoms worth taking seriously, but a screen is not a diagnosis. A clinician can sit down with you, ask more and rule out other causes. It is a good reason to talk to someone, and help works.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'A screen is a short, standard questionnaire that flags who needs a closer look. It never diagnoses; a clinician does that.',
      'The PHQ-9 adds nine items to 0–27 (bands at 5, 10, 15 and 20); the GAD-7 adds seven to 0–21 (bands at 5, 10 and 15).',
      'Any answer above 0 on the PHQ-9’s ninth item needs a caring follow-up about safety, whatever the total. In the U.S., 988 is open at any hour.',
    ],
    words: [
      { term: 'screening', means: 'a quick, standard check that flags who needs a closer look' },
      { term: 'PHQ-9', means: 'a nine-item questionnaire about the symptoms of depression, scored 0 to 27' },
      { term: 'GAD-7', means: 'a seven-item questionnaire about anxiety, scored 0 to 21' },
      { term: 'severity band', means: 'the range of scores, such as mild or moderate, that a total falls in' },
      { term: 'self-report', means: 'information a person gives about their own feelings and behavior' },
    ],
    homework: {
      deed: 'Score a practice PHQ-9 and GAD-7 and write what each score means',
      how: '1. Open the free PHQ-9 and GAD-7 forms from the page linked here (they are public forms for clinics). 2. Invent a fictional person and fill both in with answers you make up. 3. Add each total on paper and mark its band. 4. Write three sentences: what the scores suggest, what they cannot tell you, and the next step you would suggest. Do not fill in a form for a real person.',
      link: 'https://www.phqscreeners.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'psy301-7',
    title: 'Reading research: risk, bias and what a number hides',
    minutes: 13,
    goals: [
      'Tell relative risk reduction from absolute risk reduction',
      'Compute and round a number needed to treat from percentages',
      'Name three reasons a result may mislead: confounding, small samples and bias',
    ],
    steps: [
      {
        say: 'You learned the randomized trial and the number needed to treat. Now you use them on harder claims, the kind you will meet in the news and at work.',
        board: {
          title: 'Lesson 7: Reading Research',
          lines: [
            'Relative and absolute change',
            'Number needed to treat, with rounding',
            'Correlation is not cause',
            'Small samples, bias and what to ask',
          ],
        },
      },
      { say: 'Headlines love relative numbers. “Cuts relapse by half!” sounds huge. But half of what? You have to ask for the starting number.' },
      {
        say: 'Here is the difference, on one example.',
        board: {
          title: 'Relative vs. absolute',
          lines: [
            'Relapse: placebo 20 of 100, drug 10 of 100',
            'Absolute reduction: 20% − 10% = 10 points',
            'Relative reduction: 10 ÷ 20 = 50% less',
            'NNT = 1 ÷ 0.10 = 10',
            'Same result, two stories. Ask for both.',
          ],
        },
      },
      { say: 'Now a trap. If relapse falls from 2 in 100 to 1 in 100, that is also “cut in half.” But the absolute change is one person in a hundred.' },
      {
        solve: {
          title: 'Relative reduction',
          prompt: 'In a made-up trial, 20% of the comparison group relapsed and 15% of the treated group relapsed. By what percent did the treatment reduce relapse, relative to the comparison group?',
          answer: 25,
          unit: '%',
          hints: [
            'First find the absolute change: 20 minus 15 is 5 points.',
            'Relative reduction is that change divided by the comparison group’s 20.',
          ],
          solution: 'Absolute change: 20% − 15% = 5 points. Relative reduction: 5 ÷ 20 = 0.25, which is 25% less relapse. In absolute terms, 5 fewer people in every 100.',
          after: '25% relative, 5 points absolute. Both are true, and the second is easier to picture.',
        },
      },
      {
        say: 'Keep this short list beside you whenever you read a claim about a treatment.',
        board: {
          title: 'Reading a claim: four questions',
          lines: [
            'Compared with what? A waiting list, a placebo, another treatment',
            'How many people, and how were they chosen?',
            'What is the absolute change, not just the relative one?',
            'Who paid, and has anyone repeated it?',
          ],
        },
      },
      { say: 'Notice how few of these need math. Most of them are just the habit of asking before you believe.' },
      { say: 'Next, NNT with real, messy numbers. It rarely comes out whole. Because you cannot treat part of a person, you always round up.' },
      {
        solve: {
          title: 'NNT with rounding',
          prompt: 'In a made-up trial, 30 of 100 people improved on treatment and 24 of 100 improved on placebo. Find the number needed to treat, rounded up to a whole person.',
          answer: 17,
          hints: [
            'Subtract: 0.30 minus 0.24 is the absolute difference.',
            '1 divided by 0.06 is 16.67. Round up to the next whole person.',
          ],
          solution: '0.30 − 0.24 = 0.06. NNT = 1 ÷ 0.06 = 16.67. Round up to 17: about 17 people must be treated for one extra to improve.',
          after: 'Seventeen. Rounding up is the habit, since 16.67 people is not a thing.',
        },
      },
      { say: 'Three reasons a result can mislead. First, confounding: a third thing explains both. Ice cream sales and sunburn rise together; the sun explains both.' },
      {
        say: 'Here are the three, with the question that catches each.',
        board: {
          title: 'Three ways a result misleads',
          lines: [
            'Confounding: a third factor drives both. Ask: what else?',
            'Small sample: chance can look like a result. Ask: how many?',
            'Bias: who paid, who chose, who was left out? Ask: who?',
            'Dropouts: if the unhappy leave, the rest look better',
            'Randomizing handles confounding; larger samples, chance',
          ],
        },
      },
      {
        check: {
          ask: 'A study finds people who exercise report less depression. A headline says “Exercise cures depression.” What is the main flaw?',
          replies: [
            'Correlation alone shows no cause; the link may run the other way or have a third factor',
            'Exercise is never useful',
            'Studies of mood are impossible',
            'The headline is correct because the study was published',
          ],
          right: 0,
          why: 'Two things moving together do not prove one causes the other. The cause may run the other way, or a third factor, such as sleep or income, may drive both.',
        },
      },
      { say: 'A fair number can still mislead. A “moderate” effect in a group of volunteers does not promise that same effect for you.' },
      { say: 'Bias also hides in who is studied. A trial run only on college students may not tell you much about retirees. “Who was left out?” is a fair question.' },
      { say: 'Be wary of studies reported only when they succeed. If failed trials sit in a drawer, published ones look better than truth. That is publication bias.' },
      {
        check: {
          ask: 'Which is the strongest sign that a treatment really works?',
          replies: [
            'A single excited news story',
            'One small study that nobody repeated',
            'Several randomized trials, and reviews that pool them, pointing the same way',
            'A company’s own advertisement',
          ],
          right: 2,
          why: 'One result can be chance. Many randomized trials that agree, pooled in a systematic review, are the best evidence we have.',
        },
      },
      {
        code: {
          title: 'Rewrite the headline honestly',
          kind: 'write',
          prompt: 'A headline says: “New therapy cuts panic in half!” The study: 20 of 100 on the waiting list and 10 of 100 in therapy still had panic after 12 weeks. In 3 to 5 sentences, explain the honest picture with both the relative and absolute change.',
          starter: 'The therapy cuts panic in half, so it works.',
          tests: [
            { name: 'Gives the absolute change (10 points, or 10 in 100)', uses: '10 points|10 percentage|10 in 100|10 people in 100|10 fewer|ten fewer|ten points', flags: 'i' },
            { name: 'Gives the relative change (half, 50%)', uses: 'half|50%|50 percent|fifty percent', flags: 'i' },
            { name: 'Mentions the comparison group or waiting list', uses: 'waiting list|comparison|control', flags: 'i' },
            { name: 'Does not say “cures”', lacks: 'cures|miracle|proves', flags: 'i' },
            { name: '3 to 5 sentences', sentences: [3, 5] },
            { name: '35 to 110 words', words: [35, 110] },
          ],
          hints: [
            'State the two numbers: 20 of 100 against 10 of 100. The relative change is half; the absolute change is 10 points.',
            'Add one honest limit: it is one study, and many still had panic.',
          ],
          solution: 'In this study, 20 of 100 people on the waiting list still had panic after 12 weeks, compared with 10 of 100 who had therapy. That is half as many, but in absolute terms it is 10 fewer people in every 100. Therapy beat waiting, which is good news, but many people still had panic, and one study is a starting point, not a proof.',
          review: 'A good answer gives both the relative and absolute numbers, names the comparison group and avoids overclaiming.',
          after: 'That version tells the reader what the number means, not just that it sounds big.',
        },
      },
      { note: { prompt: 'Write three questions you will ask whenever you read “a study shows…”.', example: 'How many people? Was there a comparison group? Who paid for it?' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Relative change (“half as many”) hides the starting number; absolute change (“10 fewer in 100”) shows it. Ask for both.',
      'NNT = 1 ÷ absolute difference, always rounded up to a whole person.',
      'Ask about confounders, sample size, bias and who was left out. Trust results that repeat across randomized trials and reviews.',
    ],
    words: [
      { term: 'relative risk reduction', means: 'the drop in risk as a share of the comparison group’s risk' },
      { term: 'absolute risk reduction', means: 'the plain difference in risk between the groups, in percentage points' },
      { term: 'confounding', means: 'a third factor that explains an apparent link between two things' },
      { term: 'publication bias', means: 'the tendency for successful studies to be published more than unsuccessful ones' },
      { term: 'systematic review', means: 'a study that gathers and pools all the good trials on a question' },
    ],
    homework: {
      deed: 'Find a health claim and work out its absolute numbers',
      how: '1. Find a news story or ad that gives a relative claim about a mental health treatment (“cuts risk by 40%”). 2. Search for the original study and find the starting numbers (how many in each group, how many improved). 3. Work out the absolute difference and the NNT, rounded up. 4. Write one honest sentence that replaces the headline.',
      link: 'https://pubmed.ncbi.nlm.nih.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'psy301-8',
    title: 'Supporting someone who is struggling',
    minutes: 13,
    goals: [
      'Use a simple five-step plan for supporting someone in distress',
      'Choose supportive, non-stigmatizing words over unhelpful ones',
      'Ask about suicide directly and know when to call 988 or 911',
    ],
    steps: [
      {
        say: 'Most support comes from friends, family and coworkers, not professionals. Today you practice being that person, and knowing where your part ends.',
        board: {
          title: 'Lesson 8: Supporting Someone',
          lines: [
            'A five-step plan',
            'What helps to say, and what does not',
            'Asking about suicide',
            'Where your part ends',
          ],
        },
      },
      { say: 'You are not a therapist and do not need to be. You need to notice, listen, stay steady and point toward help. That alone changes outcomes.' },
      {
        say: 'Mental Health First Aid, a widely used course, teaches an action plan with five letters. You can keep it in your head.',
        board: {
          title: 'The five steps (ALGEE)',
          lines: [
            'Assess for risk of suicide or harm',
            'Listen without judging',
            'Give reassurance and information',
            'Encourage professional help',
            'Encourage self-help and other supports',
          ],
        },
      },
      { say: 'The order matters. First check for danger, because safety comes first. Only then do you listen, comfort and guide.' },
      { say: 'Listening is the hard part. Let them talk. Do not fix, argue or compare. Say things like “That sounds really hard,” and then wait.' },
      {
        lab: {
          title: 'Helpful or not helpful?',
          at: 0,
          intro: 'Come to the demonstration table. Priyanka has cards with things people say to a friend who is down. Sort the helpful from the unhelpful.',
          steps: [
            {
              do: 'Read card one',
              ask: '“Just snap out of it. Everyone gets sad.” Helpful?',
              replies: ['No: it dismisses the pain and shames the person', 'Yes: it is honest', 'Yes: it shows confidence'],
              right: 0,
              why: 'It tells the person their suffering is weak or a choice. People stop talking when they hear it.',
            },
            {
              do: 'Read card two',
              ask: '“I’ve noticed you seem down lately. I’m worried about you. Want to talk?” Helpful?',
              replies: ['Yes: it is specific, caring and offers an opening', 'No: it is intrusive', 'No: it is too vague'],
              right: 0,
              why: 'Naming what you noticed, saying you care and offering a choice shows concern without forcing. It is a good model.',
            },
            {
              do: 'Read card three',
              ask: '“At least it’s not as bad as what happened to Sam.” Helpful?',
              replies: ['No: comparing pain makes people feel unheard', 'Yes: it gives perspective', 'Yes: it is a gentle joke'],
              right: 0,
              why: 'Comparisons turn the conversation away from them. “That sounds painful” keeps the focus where it belongs.',
            },
            {
              do: 'Read card four',
              ask: '“Thank you for telling me. You aren’t alone, and I think a counselor could really help. I can sit with you while you call.” Helpful?',
              replies: ['Yes: it thanks, reassures and offers real help', 'No: it pushes too hard', 'No: it says too little'],
              right: 0,
              why: 'It values their trust, reassures them and makes the next step easier. Offering to sit alongside is powerful.',
            },
          ],
          record: 'In your own words: why do comparisons and cheering up usually fail?',
          after: 'Listening and warmth first, a nudge toward help second. That is the whole craft.',
        },
      },
      {
        check: {
          ask: 'A friend says, “Sometimes I think everyone would be better off without me.” What should you do first?',
          replies: [
            'Change the subject so the friend feels better',
            'Ask directly, calmly and caringly, whether they are thinking of suicide',
            'Promise never to tell anyone',
            'Tell them to be grateful for what they have',
          ],
          right: 1,
          why: 'Asking directly does not plant the idea; it opens the door and often brings relief. Never promise secrecy, since you may need to get them help.',
        },
      },
      { say: 'How to ask: “Are you thinking about suicide?” Plain words, calm voice, no judgment. Vague phrases like “you won’t do anything silly” invite a no.' },
      { say: 'If the answer is yes, stay with them. Do not leave them alone. Ask whether they have a plan, and whether they have the means nearby.' },
      {
        say: 'Here is what to do, depending on how urgent it is.',
        board: {
          title: 'Danger, and what to do (U.S.)',
          lines: [
            'Immediate danger: stay with them, call 911',
            'Thoughts of suicide, no immediate plan: call or text 988',
            'You can call 988 together, or on their behalf for advice',
            'Then help them reach a clinician or counselor',
            'Check in again the next day. Follow-up matters.',
          ],
        },
      },
      {
        say: 'Before you speak, a short reminder of what keeps a talk safe and kind.',
        board: {
          title: 'In the moment',
          lines: [
            'Find a private, quiet place; turn off your phone',
            'Ask. Then listen longer than feels natural',
            'Do not argue, diagnose or promise to keep it secret',
            'Stay with them if there is any danger',
          ],
        },
      },
      { say: 'Your own calm is a gift. Slow breaths, an even voice and patience tell them it is safe to say the hard thing.' },
      { say: 'Do not promise to keep it secret. Say, “I care about you too much to keep this just between us. I want you safe.”' },
      { say: 'And look after yourself. Supporting someone is heavy. Tell a trusted adult, a counselor or 988 about your own load too.' },
      {
        check: {
          ask: 'A friend tells you they have a plan to end their life tonight and have the means with them. What is right?',
          replies: [
            'Wait and see how they feel tomorrow',
            'Stay with them and call 911 or 988 right away',
            'Promise to keep it secret and leave them to sleep',
            'Post about it to your friends',
          ],
          right: 1,
          why: 'A plan, means and a time are immediate danger. Stay, call 911 or 988 and get a professional involved. Their safety matters more than a secret.',
        },
      },
      {
        code: {
          title: 'Write the text you would send',
          kind: 'write',
          prompt: 'A friend has stopped replying and skipped class all week. In 4 to 7 sentences, write the message you would send them: say what you noticed, that you care, invite them to talk, and mention a way to get help.',
          starter: 'Just cheer up, everyone feels sad.',
          tests: [
            { name: 'Says what you noticed or that you are worried', uses: 'noticed|worried|miss you|been quiet|haven’t heard|havent heard', flags: 'i' },
            { name: 'Says you care or are there', uses: 'care|here for you|there for you|with you', flags: 'i' },
            { name: 'Mentions help (counselor, doctor, 988)', uses: 'counselor|therapist|doctor|988|professional', flags: 'i' },
            { name: 'No dismissive phrases', lacks: 'cheer up|snap out|get over it|overreact|man up|for attention|attention-seeking', flags: 'i' },
            { name: '4 to 7 sentences', sentences: [4, 7] },
            { name: '40 to 120 words', words: [40, 120] },
          ],
          hints: [
            'Open with what you noticed, then say you care. Avoid advice like “cheer up.”',
            'End with an invitation: “Want to talk, or want me to come over?” and mention that a counselor or 988 is there.',
          ],
          solution: 'Hey, I’ve noticed you’ve been quiet this week and missed class, and I’m worried about you. I care about you, and you don’t have to explain anything. If you want to talk, I’m here, and I can come over or call. If things feel heavy, a counselor can really help, and I can sit with you while you reach out. And if you ever think about hurting yourself, call or text 988. I’ll check in with you tomorrow.',
          review: 'A good message names what you noticed without blame, says you care, invites a conversation and mentions real help. It does not diagnose or lecture.',
          after: 'Warm, specific and not pushy. That is a message a person might actually answer.',
        },
      },
      { note: { prompt: 'Write the one sentence you could say to a friend who is struggling that you would be comfortable saying.', example: 'I’ve noticed you seem down, and I’m here if you want to talk.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'ALGEE: Assess for risk, Listen without judging, Give reassurance and information, Encourage professional help, Encourage self-help and other supports.',
      'Name what you noticed, say you care and listen. Avoid “cheer up,” comparisons and promises of secrecy.',
      'Ask about suicide directly. Immediate danger: stay with them and call 911. Thoughts of suicide: call or text 988, then follow up.',
    ],
    words: [
      { term: 'ALGEE', means: 'a five-step action plan for supporting someone in distress, from Mental Health First Aid' },
      { term: 'nonjudgmental listening', means: 'hearing someone out without arguing, fixing or criticizing' },
      { term: 'means', means: 'the tools or objects a person could use to harm themselves' },
      { term: 'warm handoff', means: 'helping someone reach help in person or on a call, instead of just giving a number' },
      { term: 'follow-up', means: 'checking in again later, which makes support much more effective' },
    ],
    homework: {
      deed: 'Write and save your own support plan: who you would call, and what you would say',
      how: '1. Write the names and numbers of three people you could ask for help if you were struggling, plus 988. 2. Write your school or workplace counseling contact and its hours. 3. Write three sentences you would like a friend to say to you on a bad day. 4. Save the page where you can find it (a notes app or paper in your wallet). Share it with one trusted person if you wish.',
      link: 'https://988lifeline.org/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'psy301-9',
    title: 'The intake: paperwork, interview and mental status',
    minutes: 13,
    goals: [
      'Describe what happens at a clinic intake, from consent to the first interview',
      'Sort observations into the domains of a mental status exam',
      'Write an objective handoff note that describes without judging',
    ],
    steps: [
      {
        say: 'Welcome to Unit 3, where we follow the work as people are paid to do it. Today a new client walks into a community clinic. What happens first?',
        board: {
          title: 'Unit 3 · Lesson 9: The Intake',
          lines: [
            'The paperwork: consent and privacy',
            'The first interview',
            'The mental status exam',
            'A note a colleague can use',
          ],
        },
      },
      { say: 'Meet Carla, 34. She walked in without an appointment, and the front desk gave her a clipboard. Her first hour will shape everything after it.' },
      {
        say: 'Before any questions, the clinic gives her papers. She should understand each one, and a good intake worker takes time to explain.',
        board: {
          title: 'Intake paperwork',
          lines: [
            'Informed consent: what care involves, and her right to say no',
            'Privacy notice: how her information is protected (HIPAA)',
            'Limits of confidentiality: when the clinic must tell',
            'Contact details and an emergency contact',
            'Questionnaires such as the PHQ-9 and GAD-7',
          ],
        },
      },
      { say: 'HIPAA is the U.S. federal law that protects health information. Clinics must explain how they keep it private and who may see it.' },
      {
        say: 'Honesty about limits builds trust. Clinics tell clients up front when confidentiality ends. These are the usual exceptions.',
        board: {
          title: 'Limits of confidentiality (U.S.)',
          lines: [
            'Serious risk of harm to self or to others',
            'Suspected abuse or neglect of a child',
            'In many states, abuse of an elder or dependent adult',
            'A court order. Rules vary: check your state.',
            'Most other sharing needs her written consent',
          ],
        },
      },
      { say: 'Then the interview. The worker starts open: “What brings you in today?” and lets Carla tell it her way before asking about specifics.' },
      { say: 'Good interviewers ask what, when and how much. They also ask about sleep, appetite, substances, safety and supports, and they never rush.' },
      {
        say: 'Throughout, the clinician watches and listens. They record what they see in a standard frame called the mental status exam, the MSE.',
        board: {
          title: 'The mental status exam',
          lines: [
            'Appearance · behavior · speech',
            'Mood (what she says) · affect (what you see)',
            'Thought process (how) · thought content (what)',
            'Perception: voices or visions? · cognition: attention, memory',
            'Insight (understands the problem?) · judgment',
          ],
        },
      },
      { say: 'The MSE is a snapshot of the person right now, not a diagnosis. It also says what you saw and heard, not what you guessed.' },
      { say: 'Mood is what the person reports: “I feel numb.” Affect is what you observe: flat, tearful, bright. They can differ, and that matters.' },
      {
        lab: {
          title: 'Which part of the MSE?',
          at: 0,
          intro: 'Come to the demonstration table. Priyanka has cards of things a clinician noticed about Carla. Match each to its domain.',
          steps: [
            {
              do: 'Read card one',
              ask: '“Wearing a stained coat in warm weather; hair uncombed.” Which domain?',
              replies: ['Appearance', 'Mood', 'Insight'],
              right: 0,
              why: 'How a person looks, dresses and is groomed is appearance. It is recorded without judgment, as a fact that might matter.',
            },
            {
              do: 'Read card two',
              ask: '“Carla says, ‘I feel numb.’ She is dry-eyed and her face barely moves.” What is “numb” here, and what is the face?',
              replies: ['Numb is mood; the still face is affect', 'Numb is affect; the face is mood', 'Both are speech'],
              right: 0,
              why: 'Mood is the feeling she names. Affect is the expression you can see. Here they match, which is useful to note.',
            },
            {
              do: 'Read card three',
              ask: '“Her answers are clear and in order, but she says her phone broadcasts her thoughts.” The belief belongs under…',
              replies: ['Thought content', 'Thought process', 'Appearance'],
              right: 0,
              why: 'What a person thinks about, including false beliefs, is thought content. Thought process is how ideas connect: clear, scattered or jumbled.',
            },
            {
              do: 'Read card four',
              ask: '“She says nothing is wrong and she does not need to be here.” Which domain?',
              replies: ['Insight', 'Cognition', 'Speech'],
              right: 0,
              why: 'Insight is how well the person sees that there is a problem. Limited insight is a finding to record, not a flaw to scold.',
            },
          ],
          record: 'In your own words: why record what you saw instead of what you think it means?',
          after: 'Sorting observations into domains turns a messy hour into something a colleague can read in two minutes.',
        },
      },
      {
        check: {
          ask: 'Which sentence belongs in a mental status note?',
          replies: [
            'Carla is a manipulative drama queen',
            'Carla speaks softly and slowly, with long pauses before answering',
            'Carla is obviously faking',
            'Carla is lazy and does not try',
          ],
          right: 1,
          why: 'A good note describes what is observable. Labels like “manipulative” or “lazy” are judgments, and they bias the next person who reads the chart.',
        },
      },
      { say: 'Notice what the MSE leaves out. It does not say why Carla is this way, or what she has. Those questions come later, from many pieces together.' },
      { say: 'Everything you write may be read by Carla, by a colleague and by a lawyer. Write as if she were reading over your shoulder.' },
      {
        check: {
          ask: 'During intake, a client says she has been hitting her young son. What does the worker have to do?',
          replies: [
            'Keep it private and say nothing',
            'Follow the duty to report suspected child abuse, as the client was told at the start',
            'Tell the client’s employer',
            'Post a warning online',
          ],
          right: 1,
          why: 'Suspected child abuse is a standard limit of confidentiality, and clinicians are mandated reporters. The client should hear this limit at the start, not after.',
        },
      },
      {
        code: {
          title: 'Write the handoff note on Carla',
          kind: 'write',
          prompt: 'Observations: Carla, 34, walked in without an appointment. She was dressed neatly, spoke softly and slowly, said, “I feel numb,” and had a flat face. She answered clearly, denied hearing voices, and said she could not sleep for three weeks. In 4 to 7 sentences write an objective note for the next clinician. Describe, do not label.',
          starter: 'Carla seems dramatic and probably lazy.',
          tests: [
            { name: 'Mentions her speech or how she spoke', uses: 'speech|spoke|softly|slowly', flags: 'i' },
            { name: 'Mentions mood or affect', uses: 'mood|affect|numb|flat', flags: 'i' },
            { name: 'Mentions sleep or the three weeks', uses: 'sleep|three weeks|3 weeks', flags: 'i' },
            { name: 'Mentions perception or denied voices', uses: 'voices|hallucinat|perception', flags: 'i' },
            { name: 'No labels or judgments', lacks: 'lazy|dramatic|manipulat|crazy|faking|attention-seeking', flags: 'i' },
            { name: '4 to 7 sentences', sentences: [4, 7] },
            { name: '40 to 130 words', words: [40, 130] },
          ],
          hints: [
            'Write only what you saw and heard: how she was dressed, how she spoke, what she said about her mood, and what her face showed.',
            'Add the facts that matter next: no sleep for three weeks, and that she denied hearing voices. Leave out guesses.',
          ],
          solution: 'Carla, 34, came in without an appointment. She was neatly dressed, spoke softly and slowly, and said, “I feel numb.” Her affect was flat. Her thinking was clear and organized, and she denied hearing voices. She reports she has not been sleeping for three weeks. She was cooperative throughout, and I recommend a full evaluation and a safety check at her next visit.',
          review: 'A good note records observations in the MSE’s terms, includes the facts that matter to the next clinician (sleep, perception, safety), and avoids labels and guesses.',
          after: 'Clear, factual and kind. A colleague could pick up Carla’s care from that.',
        },
      },
      { note: { prompt: 'Write two observations about a stranger in a cafe, as facts only, with no guesses about how they feel.', example: 'A man sits alone, arms folded, looking at the door.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'An intake starts with consent, privacy and the limits of confidentiality: risk of harm, child abuse and, in many states, elder abuse.',
      'The mental status exam records appearance, behavior, speech, mood and affect, thought, perception, cognition, insight and judgment.',
      'Write what you observed, not what you assumed. Notes may be read by the client, colleagues and lawyers.',
    ],
    words: [
      { term: 'intake', means: 'the first meeting at a clinic, with paperwork, questions and an initial plan' },
      { term: 'informed consent', means: 'a person’s agreement to care after they understand what it involves' },
      { term: 'HIPAA', means: 'the U.S. federal law that protects the privacy of health information' },
      { term: 'mandated reporter', means: 'a professional required by law to report suspected abuse or neglect' },
      { term: 'mental status exam', means: 'a structured record of what a clinician sees and hears of a person’s mind right now' },
      { term: 'affect', means: 'the emotion a person visibly shows, as opposed to the mood they report' },
    ],
    homework: {
      deed: 'Write a six-line mental status description of a character from a story',
      how: '1. Pick a character from a book, film or show you know well. 2. Using only things the story shows, write six lines: appearance and behavior, speech, mood and affect, thought process and content, perception, insight. 3. Put each line under its MSE heading. 4. Circle any line where you slipped in a guess instead of an observation and rewrite it. Use a fictional character only, never a real person.',
      link: 'https://www.nimh.nih.gov/health/topics',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'psy301-10',
    title: 'Screening, safety plans and warm handoffs',
    minutes: 13,
    goals: [
      'Say what a non-clinician does and does not do when a screen is positive',
      'Name the six parts of a safety plan',
      'Write a short, respectful referral message that carries the key facts',
    ],
    steps: [
      {
        say: 'Today’s case: a resident advisor, a school nurse or a front-desk worker. Anyone can be the first person to see a worrying result.',
        board: {
          title: 'Lesson 10: Screens, Safety Plans, Handoffs',
          lines: [
            'What your role is, and what it is not',
            'Asking about safety',
            'A written safety plan',
            'A warm handoff to a professional',
          ],
        },
      },
      { say: 'Say a student, Jamal, hands you a PHQ-9 at a campus health fair. His total is 16, and he marked the ninth item with a “1.” What now?' },
      { say: 'First, your role. You are not diagnosing, treating or promising a cure. You are the person who notices, asks, stays calm and connects.' },
      { say: 'That is scope of practice: every role has limits on what it may do. Staying within yours protects Jamal and you.' },
      {
        say: 'Here is the order of work.',
        board: {
          title: 'A positive screen: what to do',
          lines: [
            'Stay calm. Thank him for trusting you',
            'Ask about safety directly and kindly',
            'Listen. Do not argue or promise secrecy',
            'Connect him to a professional the same day',
            'Write down what happened, and follow up',
          ],
        },
      },
      { say: 'Asking about safety means asking directly: “You marked that you have had thoughts of hurting yourself. Are you thinking about suicide?”' },
      { say: 'Clinics also use short standard question sets for this. Two well-known ones are the ASQ, from NIMH, and the Columbia screener. Both are free.' },
      { say: 'If he says yes, a professional sits down with him. They ask about plans, means, past attempts and protections, and may build a safety plan.' },
      {
        say: 'The safety plan is a written set of steps, made with the person, to use when thoughts of suicide return. It has six parts.',
        board: {
          title: 'A safety plan has six parts',
          lines: [
            '1 My warning signs',
            '2 Things I can do on my own to cope',
            '3 People and places that distract me',
            '4 People I can ask for help',
            '5 Professionals and crisis lines (988) · 6 Making it safer',
          ],
        },
      },
      { say: 'Part six, a safer environment, means distance between the person and what they might use. A trusted person can hold medicines or a firearm.' },
      {
        lab: {
          title: 'Build the plan with Jamal',
          at: 1,
          intro: 'Come to the survey wall. A safety plan form is pinned up with Jamal’s answers half filled in. Help finish it.',
          steps: [
            {
              do: 'Fill in part one',
              ask: 'Jamal says he gets worst late at night after skipping meals and scrolling alone. Which belongs under “warning signs”?',
              replies: ['Late nights alone, skipped meals, hopeless thoughts', 'His favorite team', 'The name of his professor'],
              right: 0,
              why: 'Warning signs are the situations, thoughts and feelings that come before a crisis. Spotting them early is what lets a plan work.',
            },
            {
              do: 'Fill in part two',
              ask: 'Which belongs under “things I can do on my own”?',
              replies: ['A walk, a shower, music, breathing slowly', 'Ignoring it', 'Staying up all night'],
              right: 0,
              why: 'Part two lists simple, healthy actions he can take alone, chosen by him. They buy time for the feeling to ease.',
            },
            {
              do: 'Fill in part five',
              see: 'Jamal writes the campus counseling number, his doctor’s office, and 988, which he saves in his phone. He also lists his sister and his roommate for part four.',
            },
            {
              do: 'Check part six',
              ask: 'Jamal keeps pills in his room. What helps most for part six?',
              replies: ['Ask his roommate or sister to hold them for now', 'Hide them under the bed', 'Do nothing'],
              right: 0,
              why: 'Distance and delay save lives. Moving a means out of reach makes an impulse harder to act on, and the hard moment usually passes.',
            },
          ],
          record: 'In your own words: why does a safety plan need the person’s own words and choices?',
          after: 'A plan he wrote himself is a plan he will use. That is the heart of the method.',
        },
      },
      {
        check: {
          ask: 'A student with a positive screen says, “Don’t tell anyone, please.” What is the best reply?',
          replies: [
            'Promise secrecy, since that builds trust',
            'Say you care too much to keep it secret, and will help him reach someone',
            'Tell him to stop being dramatic',
            'Say nothing and hope it passes',
          ],
          right: 1,
          why: 'Never promise secrecy when safety is at stake. Be honest and warm: you will bring in the right people with him, not behind his back.',
        },
      },
      {
        say: 'A cold referral hands someone a phone number. A warm handoff walks them there: you introduce them, sit beside them or call with them.',
        board: {
          title: 'Cold referral vs. warm handoff',
          lines: [
            'Cold: “Here is a number. Call when you are ready.”',
            'Warm: “I’ll walk you over and stay while you check in.”',
            'Warm: call together, with the speaker on',
            'Warm: tell the next helper the key facts, with his consent',
            'The hardest step is the first one. Make it lighter.',
          ],
        },
      },
      { say: 'Warm handoffs work far better, because the hardest step is often the first call. Offering to be there removes that barrier.' },
      {
        check: {
          ask: 'Which is a warm handoff?',
          replies: [
            'Here is the number; call when you feel ready',
            'Email the counseling center’s link and say good luck',
            'I’ll walk with you to the counseling center now and introduce you',
            'Tell him to look it up online',
          ],
          right: 2,
          why: 'Going with him, or calling with him, makes the first step far easier than a number on paper. That is what warm means.',
        },
      },
      {
        code: {
          title: 'Write the message to the counseling center',
          kind: 'write',
          prompt: 'You are a resident advisor. Jamal has agreed to be referred. Write a short message of 4 to 7 sentences to the campus counseling center: his PHQ-9 total (16) and the nonzero item 9, that he gave permission, that you are bringing him today, and one respectful request for a quick appointment.',
          starter: 'Jamal is depressed. Fix him.',
          tests: [
            { name: 'Gives the PHQ-9 score', uses: 'PHQ-9', flags: 'i' },
            { name: 'Gives the number 16', uses: '\\b16\\b' },
            { name: 'Says he agreed or gave permission', uses: 'permission|consent|agreed|OK with', flags: 'i' },
            { name: 'Says you are bringing or walking him', uses: 'bring|walk|accompany|coming|today', flags: 'i' },
            { name: 'Asks politely for an appointment', uses: 'please|thank|appreciate|appointment|urgent', flags: 'i' },
            { name: 'No diagnosis or labels', lacks: 'is depressed|has depression|fix him|crazy|diagnos', flags: 'i' },
            { name: '4 to 7 sentences', sentences: [4, 7] },
            { name: '40 to 130 words', words: [40, 130] },
          ],
          hints: [
            'Lead with who and why: a student with a PHQ-9 total of 16 and a nonzero answer to item 9.',
            'Say he agreed to the referral, that you are walking him over today, and thank them. Do not diagnose.',
          ],
          solution: 'Hello, I’m a resident advisor writing about a student, Jamal, who wants to see someone. At a health fair his PHQ-9 total was 16, and he marked a 1 on item 9. He has given me permission to share this. I am bringing him to your office today. Could you please see him as soon as possible? Thank you for your help.',
          review: 'A good referral gives the key facts (score, item 9), notes consent, says what you are doing, is polite and brief, and does not diagnose.',
          after: 'Short, factual, and kind to both Jamal and the clinician who reads it.',
        },
      },
      {
        solve: {
          title: 'The band for a PHQ-9 total',
          prompt: 'On the PHQ-9, what is the lowest total score that falls in the “severe” band? (Remember the bands: 0–4, 5–9, 10–14, 15–19 and up to 27.)',
          answer: 20,
          hints: [
            'The severe band begins just after the moderately severe band ends at 19.',
            'So the first severe score is 19 plus 1.',
          ],
          solution: 'Minimal 0–4, mild 5–9, moderate 10–14, moderately severe 15–19, severe 20–27. The lowest severe total is 20. Jamal’s 16 is moderately severe, and item 9 matters whatever his total.',
          after: 'Twenty. And remember Jamal’s 16 needs prompt follow-up either way.',
        },
      },
      { note: { prompt: 'Write the three people or places you would put in part four and five of your own safety plan, as practice.', example: 'My sister, my roommate; the counseling center and 988.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'If a screen is positive, stay within your role: stay calm, ask directly about safety, listen, connect the person to a professional and follow up.',
      'A safety plan has six parts: warning signs, own coping steps, distractions, people to ask, professionals and 988, and making the environment safer.',
      'Use a warm handoff, not just a number, and keep any message factual, respectful and brief. Never promise secrecy when safety is at stake.',
    ],
    words: [
      { term: 'scope of practice', means: 'what a role is trained and allowed to do, and what it must leave to others' },
      { term: 'safety plan', means: 'a written set of steps, made with the person, to use when thoughts of suicide return' },
      { term: 'warm handoff', means: 'introducing or accompanying someone to the next helper instead of only giving a number' },
      { term: 'means restriction', means: 'putting distance between a person in crisis and something they could use to harm themselves' },
      { term: 'referral', means: 'sending a person to another professional or service better suited to help' },
    ],
    homework: {
      deed: 'Fill in a six-part safety plan form for yourself, as practice',
      how: '1. Download the free six-part safety plan template from the page linked here. 2. Fill it in about a bad-day situation of your own, or a made-up person’s if you prefer. 3. Add real numbers: your campus or workplace counseling line and 988. 4. Keep a copy on your phone or on paper, and tell one trusted person where it is. If you are in crisis right now, skip the form and call or text 988 (or call 911 if you are in immediate danger).',
      link: 'https://suicidesafetyplan.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'psy301-11',
    title: 'Care plans, progress notes and measuring change',
    minutes: 13,
    goals: [
      'Write a progress note in the four parts of a SOAP note',
      'Set a treatment goal that is specific and measurable',
      'Judge a client’s PHQ-9 trend as response, remission or neither',
    ],
    steps: [
      {
        say: 'Our client Carla has started treatment. Twelve weeks on, how does anyone know it is working? Clinics answer with a plan, notes and numbers.',
        board: {
          title: 'Lesson 11: Plans, Notes and Numbers',
          lines: [
            'A treatment plan with measurable goals',
            'The progress note (SOAP)',
            'Measuring change with the PHQ-9',
            'Keeping records private',
          ],
        },
      },
      { say: 'A treatment plan is written with the client, not for them. It says what they want, what the clinic will do and how both will tell it is working.' },
      {
        say: 'Good goals are specific and measurable. “Feel better” is a hope. These make it checkable.',
        board: {
          title: 'A measurable goal',
          lines: [
            'Weak: “Feel less sad”',
            'Better: “Lower my PHQ-9 from 18 to under 10 in 12 weeks”',
            'And: “Walk for 20 minutes on four days a week”',
            'Specific, measurable, time-limited, and the client’s own',
            'Review the plan every few weeks and change it if needed',
          ],
        },
      },
      { say: 'Write goals in the client’s own words where you can. “I want to enjoy cooking again” tells you more than a clinic’s phrase ever will.' },
      { say: 'A goal Carla picks herself, like seeing a friend each Sunday, will be kept far more often than one handed down.' },
      {
        say: 'After each session the clinician writes a progress note. A common format is SOAP, four short parts.',
        board: {
          title: 'The SOAP note',
          lines: [
            'S, Subjective: what the client says, in her words',
            'O, Objective: what you observe, scores, facts',
            'A, Assessment: your reading of progress',
            'P, Plan: what happens next, and when',
            'Brief, factual, free of judgment',
          ],
        },
      },
      { say: 'Subjective is “Client reports sleeping four hours.” Objective is “PHQ-9 of 14; speech slow.” Assessment weighs them. Plan says what comes next.' },
      { say: 'Wording matters. “Client reports” is neutral. “Client claims” or “admits” hints you doubt her. Keep to the facts.' },
      {
        check: {
          ask: 'Which belongs under “O, Objective” in a SOAP note?',
          replies: [
            '“Client says she feels hopeless.”',
            '“PHQ-9 total this visit: 14, down from 18.”',
            '“Continue weekly sessions.”',
            '“Client seems to be improving, I think.”',
          ],
          right: 1,
          why: 'Scores and observations are objective. What the client says is subjective, your reading is assessment, and next steps are the plan.',
        },
      },
      { say: 'Now numbers. Clinics repeat the PHQ-9 at each visit and look at the line. Doing so is called measurement-based care.' },
      {
        say: 'Two terms help you read the trend. Both compare to the starting score, the baseline.',
        board: {
          title: 'Reading a PHQ-9 trend',
          lines: [
            'Baseline: the first score, before treatment',
            'Response: at least a 50% drop from baseline',
            'Remission: a score under 5',
            'A 5-point change is often used as a meaningful one',
            'A trend over visits beats any single score',
          ],
        },
      },
      {
        solve: {
          title: 'Is it a response?',
          prompt: 'Carla’s PHQ-9 total was 20 at baseline and 9 at week 12. By what percent did it fall from baseline?',
          answer: 55,
          unit: '%',
          hints: [
            'First find the drop in points: 20 minus 9.',
            'Divide that drop by the baseline of 20, then multiply by 100.',
          ],
          solution: 'The drop is 20 − 9 = 11 points. 11 ÷ 20 = 0.55, which is 55%. That is more than 50%, so it counts as a response.',
          after: 'Fifty-five percent: a response. Not yet remission, but real progress.',
        },
      },
      {
        solve: {
          title: 'How far from remission?',
          prompt: 'Remission means a PHQ-9 under 5, so the highest score that counts is 4. Carla is at 9. At least how many more points must she drop to reach remission?',
          answer: 5,
          hints: [
            'The highest remission score is 4, and she is at 9.',
            '9 minus 4 is the drop she still needs.',
          ],
          solution: '9 − 4 = 5. She needs to fall at least five more points, to 4 or lower, to reach remission. Her next sessions will aim at that.',
          after: 'Five more points. A clear target keeps both of them working toward something real.',
        },
      },
      {
        check: {
          ask: 'A client’s PHQ-9 goes 18, 16, 17, 12, 11 over five visits. What is the fairest summary?',
          replies: [
            'No change',
            'A general improvement with small bumps, and a drop of 7 points from baseline',
            'It got worse',
            'Scores cannot be compared',
          ],
          right: 1,
          why: 'One score can bounce, and the line is what counts. From 18 to 11 is a 7-point fall, more than the 5 points often seen as meaningful, though not yet a 50% response.',
        },
      },
      { say: 'Numbers change the plan too. If the line stays flat for weeks, the team asks whether to change the treatment, not whether the client is trying.' },
      { say: 'Last, privacy. Notes go in the secure record, not in text messages or personal email. Share only the minimum another person needs.' },
      {
        code: {
          title: 'Write a SOAP note',
          kind: 'write',
          prompt: 'Session facts: Carla says she slept about six hours most nights and went for two walks, but still feels tired. Her PHQ-9 is 11, down from 14. She seemed more alert and spoke more quickly. She denied thoughts of self-harm. The plan is weekly sessions, one more walk a week, and a repeat PHQ-9 in two weeks. Write a SOAP note in four short paragraphs, each starting with S:, O:, A: or P:.',
          starter: 'Client was lazy and refused to try.',
          tests: [
            { name: 'Has a Subjective part', uses: '(^|\\n)\\s*(S:|Subjective)', flags: 'i' },
            { name: 'Has an Objective part', uses: '(^|\\n)\\s*(O:|Objective)', flags: 'i' },
            { name: 'Has an Assessment part', uses: '(^|\\n)\\s*(A:|Assessment)', flags: 'i' },
            { name: 'Has a Plan part', uses: '(^|\\n)\\s*(P:|Plan)', flags: 'i' },
            { name: 'Gives the PHQ-9 score', uses: '\\b11\\b' },
            { name: 'No judgmental wording', lacks: 'lazy|refuses|refused|claims|admits|complains|crazy', flags: 'i' },
            { name: 'Four paragraphs', paragraphs: [4, 4] },
            { name: '50 to 140 words', words: [50, 140] },
          ],
          hints: [
            'Put what she said under S, the scores and what you saw under O, your reading of progress under A, and next steps under P.',
            'Begin each paragraph with its letter and a colon, and leave a blank line between them.',
          ],
          solution: 'S: Client reports sleeping about six hours most nights and two walks this week. She says she still feels tired.\n\nO: PHQ-9 is 11, down from 14. She appeared more alert and spoke more quickly. She denied thoughts of self-harm.\n\nA: Mood symptoms are improving, with better sleep and activity. Fatigue remains.\n\nP: Continue weekly sessions. Add one more walk each week. Repeat the PHQ-9 in two weeks.',
          review: 'A good note keeps client words under S and facts under O, weighs progress in A, gives clear next steps in P, and uses neutral wording.',
          after: 'Four short parts, all factual. Any colleague could take over from that note.',
        },
      },
      { note: { prompt: 'Write one measurable goal you could set for yourself for the next month, with a number and a date.', example: 'Walk 20 minutes on four days a week until the end of next month.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'A treatment plan is written with the client, with goals that are specific, measurable and time-limited, reviewed every few weeks.',
      'A SOAP note has Subjective (what the client says), Objective (what you measure), Assessment (your reading) and Plan (next steps), in neutral words.',
      'Compare PHQ-9 scores to baseline: a 50% drop is a response, a score under 5 is remission, and a trend beats a single number.',
    ],
    words: [
      { term: 'treatment plan', means: 'a written plan, made with the client, of goals, methods and how progress will be judged' },
      { term: 'SOAP note', means: 'a progress note with Subjective, Objective, Assessment and Plan parts' },
      { term: 'measurement-based care', means: 'using repeated scores, such as the PHQ-9, to guide treatment' },
      { term: 'baseline', means: 'the first measurement, taken before treatment, that later ones are compared with' },
      { term: 'response', means: 'a drop of at least half in symptom score from baseline' },
      { term: 'remission', means: 'symptoms low enough to count as essentially gone, such as a PHQ-9 under 5' },
    ],
    homework: {
      deed: 'Set one measurable goal and log it for a week',
      how: '1. Pick one small habit of your own, such as walking, sleep time or a study block. 2. Write a goal with a number and a date. 3. Make a one-week log with a line per day: what you did and a 0–10 mood or energy rating. 4. At the end, write a four-line SOAP note on your own week (S, O, A, P). Keep it for yourself, in a private notebook or file.',
      link: 'https://www.cdc.gov/mental-health/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'psy301-12',
    title: 'Work, rights and accommodations',
    minutes: 13,
    goals: [
      'Describe the main U.S. protections for employees with a mental health condition',
      'Explain how an accommodation request works and what a manager should and should not do',
      'Write a clear accommodation request that does not disclose a diagnosis',
    ],
    steps: [
      {
        say: 'Mental health does not stay at home. Today’s case is a workplace: an employee, Dana, struggling with anxiety, and a manager unsure what to do.',
        board: {
          title: 'Lesson 12: Work, Rights, Accommodations',
          lines: [
            'The ADA and reasonable accommodations',
            'Asking: how, and what to say',
            'What a good manager does',
            'Time off: the FMLA',
          ],
        },
      },
      { say: 'This is not legal advice, and details vary by employer and state. It is a map, so that you know what exists and who to ask.' },
      {
        say: 'In the U.S., the Americans with Disabilities Act, the ADA, protects many workers. A mental health condition may qualify if it limits a major activity.',
        board: {
          title: 'The ADA at work (U.S.)',
          lines: [
            'Covers employers with 15 or more employees',
            'A condition may qualify if it limits a major life activity',
            '   such as concentrating, sleeping, or working',
            'Employers must give reasonable accommodations',
            'unless it causes undue hardship',
          ],
        },
      },
      { say: 'A reasonable accommodation is a change that lets a person do the job. It is not a favor, and it is not lowering the job’s standards.' },
      {
        say: 'Examples are modest. Most cost little or nothing.',
        board: {
          title: 'Common accommodations',
          lines: [
            'A flexible start time or schedule',
            'Time for appointments',
            'A quieter workspace or headphones',
            'Instructions or deadlines in writing',
            'Remote days, or breaks during the day',
          ],
        },
      },
      { say: 'Dana does not have to say her diagnosis in the first request. She can say she has a health condition and describe what would help.' },
      { say: 'If the need is not obvious, the employer may ask for a note from her provider. They must keep that information confidential and separate.' },
      { say: 'Dana can also ask in writing, which creates a record. A short email to HR or her manager is a normal, professional way to begin.' },
      { say: 'The process is a conversation, sometimes called the interactive process. Dana and the employer look for something that works for both.' },
      {
        lab: {
          title: 'The manager’s desk',
          at: 1,
          intro: 'Come to the survey wall. Four situations from a manager’s week are pinned up. Choose the best response to each.',
          steps: [
            {
              do: 'Read situation one',
              ask: 'Dana’s work has slipped for a month and she seems anxious. What should her manager talk about?',
              replies: ['The specific work issues, and what support is available', 'Whether she has an anxiety disorder', 'Her personal life'],
              right: 0,
              why: 'Managers talk about performance and offer support. They do not diagnose or ask about medical conditions. Naming the employee assistance program is a good move.',
            },
            {
              do: 'Read situation two',
              ask: 'Dana asks for 9:30 starts, saying only she has a health condition. What is the right first step?',
              replies: ['Begin the conversation, and send her to HR for the process', 'Demand her diagnosis', 'Say no without talking'],
              right: 0,
              why: 'An accommodation request starts a process. The employer works it out with her, and may ask for documentation only if the need is not obvious.',
            },
            {
              do: 'Read situation three',
              ask: 'A coworker asks the manager why Dana is coming in later. What should the manager say?',
              replies: ['That schedules are not something he can discuss about others', 'The whole story', 'A guess about her health'],
              right: 0,
              why: 'Medical information is confidential. A good manager says nothing about it, even to well-meaning coworkers.',
            },
            {
              do: 'Read situation four',
              see: 'Dana’s company offers an Employee Assistance Program, an EAP: a free, confidential counseling line paid for by the employer. Her manager mentions it without any pressure, and Dana makes an appointment.',
            },
          ],
          record: 'In your own words: why do managers discuss performance rather than health?',
          after: 'Focus on work, offer support, protect privacy. That is what good management looks like.',
        },
      },
      {
        check: {
          ask: 'A manager notices that an employee seems depressed. Which action is best?',
          replies: [
            'Ask whether she has depression',
            'Tell the team to keep an eye on her',
            'Describe the specific work concerns, offer support and the EAP, and keep it private',
            'Ignore it and wait for her to quit',
          ],
          right: 2,
          why: 'Managers cannot diagnose and should not ask about a condition. They can raise work concerns, offer resources and keep it private.',
        },
      },
      {
        check: {
          ask: 'Dana wants to ask for a later start. What must her first message include?',
          replies: [
            'Her full diagnosis and medical records',
            'A request for the change, and that it relates to a health condition',
            'A resignation letter',
            'A note from her coworkers',
          ],
          right: 1,
          why: 'She can name the change she needs and say it is health related. Details come later, only as needed and only if the need is not obvious.',
        },
      },
      {
        say: 'Sometimes a person needs real time off. The Family and Medical Leave Act, the FMLA, can give it.',
        board: {
          title: 'The FMLA (U.S.)',
          lines: [
            'Up to 12 weeks of unpaid, job-protected leave in a year',
            'For a serious health condition, including some mental health',
            'Employer with 50 or more employees within 75 miles',
            'Employee: 12 months of work, 1,250 hours in the past year',
            'Ask HR, or check the Department of Labor’s website',
          ],
        },
      },
      {
        solve: {
          title: 'Is Dana eligible?',
          prompt: 'Dana has worked for her employer for over a year. In the past 12 months she worked 1,180 hours. The FMLA requires 1,250 hours. How many hours short is she?',
          answer: 70,
          unit: 'hours',
          hints: [
            'The requirement is 1,250 and she has 1,180. Subtract.',
            '1,250 minus 1,180 is the shortfall.',
          ],
          solution: '1,250 − 1,180 = 70. She is 70 hours short of the FMLA’s hours test, so she would not be eligible yet. HR can explain other options, such as an employer’s own leave policy.',
          after: 'Seventy hours short. Rules have edges, which is why asking HR matters.',
        },
      },
      { say: 'Stigma at work is real, and so is the law against discrimination. A worker treated unfairly can contact the EEOC, the federal agency.' },
      { say: 'Other options exist too: an employer’s own leave policy, short-term disability insurance and state laws. Always ask what is available.' },
      {
        code: {
          title: 'Write the accommodation request',
          kind: 'write',
          prompt: 'You are Dana. In 4 to 8 sentences, write an email to HR requesting a 9:30 start time and one afternoon a week for appointments. Say it is for a health condition, but do not name a diagnosis. Be clear, brief and polite.',
          starter: 'I have depression so I need Fridays off.',
          tests: [
            { name: 'Asks for an accommodation or adjustment', uses: 'accommodation|adjust|request', flags: 'i' },
            { name: 'Names the schedule change (9:30 start)', uses: '9:30|start time|later start', flags: 'i' },
            { name: 'Mentions appointments', uses: 'appointment', flags: 'i' },
            { name: 'Mentions a health condition', uses: 'health condition|medical|health', flags: 'i' },
            { name: 'Is polite', uses: 'thank|appreciate|please', flags: 'i' },
            { name: 'Does not disclose a diagnosis', lacks: 'depress|anxiety|bipolar|disorder|diagnos|PTSD', flags: 'i' },
            { name: '4 to 8 sentences', sentences: [4, 8] },
            { name: '50 to 130 words', words: [50, 130] },
          ],
          hints: [
            'Say what you need: a 9:30 start and an afternoon a week for appointments. Say it is for a health condition, and stop there.',
            'Offer to talk through details and give a provider’s note if they need one. Thank them.',
          ],
          solution: 'Hello, I am writing to request a workplace accommodation for a health condition. I would like to start at 9:30 instead of 9:00, and to have one afternoon a week free for medical appointments. I will keep my work on schedule and make up any hours as we agree. I am happy to talk through details, and I can provide a note from my provider if you need one. Thank you for your help.',
          review: 'A good request names the specific changes, says it is health-related without a diagnosis, offers to cooperate and is polite.',
          after: 'Clear, specific and respectful. That is the kind of request that gets a quick yes.',
        },
      },
      { note: { prompt: 'Write one thing a good manager can do, and one thing they must not do, when an employee seems to be struggling.', example: 'Do: offer the EAP. Do not: ask for a diagnosis.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'In the U.S., the ADA (15 or more employees) requires reasonable accommodations for qualifying conditions, such as a changed schedule.',
      'An employee can request an accommodation without naming a diagnosis. Managers talk about work, offer the EAP, and keep health information private.',
      'The FMLA can give up to 12 weeks of unpaid, job-protected leave, with eligibility rules for employer size and hours worked. Ask HR.',
    ],
    words: [
      { term: 'ADA', means: 'the Americans with Disabilities Act, a U.S. law against disability discrimination' },
      { term: 'reasonable accommodation', means: 'a change to a job or workplace that lets a person with a disability do the work' },
      { term: 'interactive process', means: 'the back-and-forth conversation between employee and employer to find an accommodation' },
      { term: 'EAP', means: 'employee assistance program: free, confidential counseling paid for by an employer' },
      { term: 'FMLA', means: 'the Family and Medical Leave Act, giving unpaid, job-protected leave to eligible workers' },
    ],
    homework: {
      deed: 'Read your school or workplace policy and write down three resources',
      how: '1. Find the accommodation or disability services page of your school or employer (or search the U.S. Job Accommodation Network for examples). 2. Write down three supports it offers and who to contact. 3. Look up whether an EAP or campus counseling service exists and write its hours. 4. Save the page as a list you could hand to a friend. You are only gathering information, not asking for anything.',
      link: 'https://askjan.org/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'psy301-13',
    title: 'Your project: plan a guide to helping a friend',
    minutes: 12,
    goals: [
      'State the project, its audience and its limits in a few clear sentences',
      'Choose trustworthy sources for a mental health guide',
      'Make an outline and a plain checklist for "done"',
    ],
    steps: [
      {
        say: 'This is Unit 4. For four lessons you will build one real thing and keep it: a short guide that helps people near you support a struggling friend.',
        board: {
          title: 'Unit 4 · Lesson 13: Plan the Project',
          lines: [
            'The project: a two-page guide, for a real group',
            'Audience, goal and limits',
            'Trustworthy sources',
            'An outline and a checklist for “done”',
          ],
        },
      },
      {
        say: 'Here is the whole project in one frame. Today you plan it, then you write it, then you check it, then you share it.',
        board: {
          title: 'The project at a glance',
          lines: [
            'Lesson 13: plan: audience, outline, sources',
            'Lesson 14: do: write the draft',
            'Lesson 15: check: facts, readability, real readers',
            'Lesson 16: finish: share it, and show what you did',
            'You keep a real guide that other people can use',
          ],
        },
      },
      { say: 'Why this one? Because everything you have learned points to it. Most people get help first from a friend, and most friends do not know what to say.' },
      { say: 'It also leaves something real. A good guide goes in a group chat, on a club’s page or on a dorm floor’s wall, and it can sit on your résumé.' },
      { say: 'Start with the audience. “Everyone” is no one. Pick a real group you belong to: a dorm floor, a team, a club, a family, a workplace.' },
      {
        check: {
          ask: 'Which is the best audience to name for your guide?',
          replies: [
            'Everyone in the world',
            'The residents of my dorm floor',
            'People who agree with me',
            'Whoever happens to read it',
          ],
          right: 1,
          why: 'A real, specific group lets you picture their questions and fears and use their words. A guide for everyone ends up helping no one.',
        },
      },
      { say: 'Ask what they already know and what they fear. A team may worry about looking weak. A family may worry about saying the wrong thing.' },
      {
        say: 'Now the limits. A good guide is clear about what it is not. Set these rules before you write a word.',
        board: {
          title: 'Ground rules for the guide',
          lines: [
            'Inform and encourage. Never diagnose anyone',
            'No advice about medicines or doses',
            'Crisis information first: 988 and 911',
            'People-first language, no stigma',
            'Every fact traced to a trustworthy source',
          ],
        },
      },
      { say: 'Those rules protect your readers and you. A guide that says “you have depression” or “stop your pills” can do real harm.' },
      {
        lab: {
          title: 'Which source would you trust?',
          at: 1,
          intro: 'Come to the survey wall. Four possible sources for your guide are pinned up. Judge each one the way a researcher would.',
          steps: [
            {
              do: 'Read source one',
              ask: 'A national health agency page, updated this year, with named authors, on how to help someone in crisis. Use it?',
              replies: ['Yes: authoritative, current and clear', 'No: government pages are always wrong', 'No: it has no pictures'],
              right: 0,
              why: 'Public health agencies and major nonprofits review their pages, name their sources and date them. That is what a good source looks like.',
            },
            {
              do: 'Read source two',
              ask: 'An anonymous blog post saying a herbal tea “cures anxiety,” selling the tea. Use it?',
              replies: ['No: no author, no evidence, and it is selling something', 'Yes: it is popular', 'Yes: tea is natural'],
              right: 0,
              why: 'A seller with no evidence has a reason to overclaim. “Cures” is also a warning word, because honest sources say “helps many people.”',
            },
            {
              do: 'Read source three',
              ask: 'A university counseling center’s page on supporting a friend, with its own contact details. Use it?',
              replies: ['Yes: written by professionals for students like your readers', 'No: universities are too slow', 'No: it only helps one school'],
              right: 0,
              why: 'It is written by professionals for your age group, and it shows real local resources. You can borrow its structure and cite it.',
            },
            {
              do: 'Read source four',
              see: 'A viral video of someone listing “signs of a disorder” with no sources. It is dramatic and widely shared, but nothing in it can be checked. Treat popularity as a reason to look, not to trust.',
            },
          ],
          record: 'In your own words: what makes a source worth trusting?',
          after: 'Author, date, evidence, purpose. Ask those four things of every source you use.',
        },
      },
      {
        check: {
          ask: 'You want a fact about when to call 988. Which source is best?',
          replies: [
            'The Lifeline’s own website, 988lifeline.org',
            'A comment under a video',
            'A friend’s memory of it',
            'An advertisement for a wellness app',
          ],
          right: 0,
          why: 'Go to the organization that runs the service. It is the most accurate and current source, and it is what your reader would find themselves.',
        },
      },
      { say: 'Keep your readers’ time in mind. A guide they finish in three minutes will be used. A guide that takes twenty will be saved and forgotten.' },
      { say: 'Aim for five or six sources. For each, write the title, the organization, the date you read it and the exact facts you will take from it.' },
      {
        say: 'Now the outline. Two pages is short, so every section must earn its space. Here is a plan that works.',
        board: {
          title: 'Outline for a two-page guide',
          lines: [
            'Box at top: In a crisis, call or text 988 · call 911',
            'What you might notice',
            'What to say, and what not to say',
            'Where to turn: your campus, clinic and hotline',
            'Myths and facts · Sources, with the date',
          ],
        },
      },
      {
        solve: {
          title: 'Fit it on two pages',
          prompt: 'A page holds about 400 words, so two pages hold 800. Your sections: noticing 150, what to say 200, what not to say 100, where to turn 150, myths and facts 100 and sources 60. How many words are left over?',
          answer: 40,
          unit: 'words',
          hints: [
            'Add the six section lengths first.',
            '150 + 200 + 100 + 150 + 100 + 60 is 760. Subtract that from 800.',
          ],
          solution: '150 + 200 + 100 + 150 + 100 + 60 = 760. 800 − 760 = 40 words to spare. Short is good: people read short guides, and the crisis box must not be buried.',
          after: 'Forty to spare. Writing to a budget forces you to cut what is not needed.',
        },
      },
      { say: 'Last, a checklist for “done.” Decide it now so you know when to stop: crisis box, no diagnosing, every fact sourced, read by two people.' },
      {
        code: {
          title: 'Write your project brief',
          kind: 'write',
          prompt: 'In 4 to 7 sentences, write your project brief: who the guide is for, what it will help them do, what it will include (name 988) and what it will not do (it will not diagnose or give medical advice).',
          starter: 'I will write a guide about mental health for everyone.',
          tests: [
            { name: 'Names a specific audience', uses: 'dorm|team|club|family|workplace|floor|friends|classmates|roommates|group', flags: 'i' },
            { name: 'Says what it helps them do', uses: 'help|support|talk|notice|know what to say', flags: 'i' },
            { name: 'Includes 988', uses: '988' },
            { name: 'Says it will not diagnose', uses: 'not diagnose|no diagnos|never diagnos|will not give medical|not medical advice|does not diagnose', flags: 'i' },
            { name: 'Mentions sources', uses: 'source|cite|NIMH|988lifeline|counseling center', flags: 'i' },
            { name: '4 to 7 sentences', sentences: [4, 7] },
            { name: '45 to 130 words', words: [45, 130] },
          ],
          hints: [
            'Name a real group, then say what you want its members to be able to do: notice, say something kind and find help.',
            'State the limits plainly: the guide will not diagnose or give medical advice, and it will put 988 at the top.',
          ],
          solution: 'My guide is for the residents of my dorm floor. It will help them notice when a friend is struggling, know what to say, and find help on campus. It will put 988 and 911 in a box at the top. Every fact will come from a trusted source, such as NIMH or the Lifeline, and I will list my sources at the end. The guide will not diagnose anyone or give medical advice. It will be two pages, written in plain, kind language.',
          review: 'A good brief names a real audience, says what readers will be able to do, includes crisis information and states the limits and the sourcing.',
          after: 'That brief is your compass. When you wonder what to include, reread it.',
        },
      },
      { note: { prompt: 'Write the name of the group you are writing for and one thing you think they most need to know.', example: 'My dorm floor: that it is okay to ask a friend directly if they are okay.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'The project is a two-page guide on supporting a friend, written for one real group, with crisis information first and no diagnosing or medical advice.',
      'Choose sources by author, date, evidence and purpose: agencies, major nonprofits and university centers, not sellers or viral posts.',
      'Plan with an outline, a word budget and a “done” checklist: crisis box, no diagnosing, every fact sourced, read by two people.',
    ],
    words: [
      { term: 'audience', means: 'the specific people a piece of writing is for' },
      { term: 'scope', means: 'what a project will and will not cover' },
      { term: 'primary source', means: 'the organization or study a fact originally comes from' },
      { term: 'outline', means: 'a short plan of a document’s sections, in order' },
      { term: 'checklist', means: 'a list of things that must all be true before the work counts as done' },
    ],
    homework: {
      deed: 'Write a one-page plan for your guide: audience, outline, sources, checklist',
      how: '1. Pick the real group the guide is for and write one sentence about what they most need. 2. Write your brief (who, what it helps them do, what it will not do). 3. Draw the outline from today’s board with a word budget per section. 4. List five or six trusted sources with the organization, title and date you read each. 5. Write a five-item “done” checklist. Save it as page one of your project folder.',
      link: 'https://www.nimh.nih.gov/health/find-help',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'psy301-14',
    title: 'Your project: write the draft in plain language',
    minutes: 13,
    goals: [
      'Write each section of the guide in plain, short, kind sentences',
      'Put crisis information where a frightened reader will see it',
      'Edit stigmatizing or overclaiming sentences into respectful, accurate ones',
    ],
    steps: [
      {
        say: 'You have a plan. Now you write. Do not wait for perfect. A rough, honest draft beats a perfect plan that stays in your head.',
        board: {
          title: 'Lesson 14: Write the Draft',
          lines: [
            'Plain language rules',
            'The crisis box, written first',
            'Writing each section',
            'Editing out stigma and overclaiming',
          ],
        },
      },
      { say: 'Write the crisis box first, before anything else. It is the most important thing in the guide, and it should never be left till last.' },
      { say: 'These numbers are the U.S. ones. If your readers live elsewhere, use their country’s crisis line and emergency number.' },
      {
        say: 'A good crisis box is short, bold and placed at the top. Include what someone can do right now.',
        board: {
          title: 'The crisis box',
          lines: [
            'In a crisis, you are not alone.',
            'Call or text 988 (Suicide & Crisis Lifeline), any hour',
            'Immediate danger: call 911',
            'Add one local number: campus counseling or a clinic',
            'Keep it to five lines or fewer',
          ],
        },
      },
      { say: 'Next, how to write. Your readers are busy and may be upset. Plain language is not talking down. It is respect.' },
      {
        say: 'Here are the habits of plain writing, the kind public agencies use.',
        board: {
          title: 'Plain language habits',
          lines: [
            'Short sentences: about 15 words on average',
            'Common words: “help,” not “facilitate”',
            'Active voice: “Ask them,” not “They should be asked”',
            'Headings and short lists readers can scan',
            'Speak to “you,” and be warm',
          ],
        },
      },
      { say: 'Use people-first language. “A person with depression,” not “a depressed person.” “Died by suicide,” not “committed suicide.”' },
      { say: 'Be honest about uncertainty. Say “can,” “often” and “many people,” not “always” or “cures.” Overclaiming is a way of losing trust.' },
      { say: 'Write the “what to say” section as real sentences a person could say out loud. Readers do not remember advice. They remember words.' },
      {
        lab: {
          title: 'Edit three sentences',
          at: 0,
          intro: 'Come to the demonstration table. Priyanka has three draft sentences from a student’s guide. Pick the best edit of each.',
          steps: [
            {
              do: 'Read draft one',
              ask: '“Depressives are lazy and need to try harder.” Which edit is best?',
              replies: ['“A person with depression may have little energy; it is a health condition, not laziness.”', '“Depressives are sad people.”', '“Depression is not real.”'],
              right: 0,
              why: 'It uses people-first language, corrects the myth and says what is true. Fixing a sentence means making it kinder and more accurate at once.',
            },
            {
              do: 'Read draft two',
              ask: '“Therapy will cure your anxiety in six weeks.” Which edit is best?',
              replies: ['“Therapy helps many people feel better, though how long it takes varies.”', '“Therapy never works.”', '“Therapy cures all anxiety.”'],
              right: 0,
              why: 'It keeps the encouragement and drops the promise. Evidence supports “helps many people,” not a guarantee or a timetable.',
            },
            {
              do: 'Read draft three',
              ask: '“If your friend talks about suicide, do not mention it, as it may give them ideas.” Which edit is best?',
              replies: ['“Ask directly and calmly: ‘Are you thinking about suicide?’ It does not plant the idea.”', '“Ignore it and hope it passes.”', '“Tell their parents at once and leave.”'],
              right: 0,
              why: 'The old advice is a myth and could cost a life. Asking directly, calmly and caringly is what trained helpers recommend.',
            },
          ],
          record: 'In your own words: what are two signs that a sentence needs editing?',
          after: 'Three edits, three fixes: respectful, honest and accurate. Your guide should read like the second halves.',
        },
      },
      {
        check: {
          ask: 'Which sentence is the best plain-language version for a guide?',
          replies: [
            'It is incumbent upon individuals to facilitate the utilization of professional resources.',
            'Help your friend reach a counselor, and offer to go with them.',
            'Individuals experiencing difficulty should be encouraged to seek assistance.',
            'One must refer the aforementioned person onward.',
          ],
          right: 1,
          why: 'Short, direct and warm, with real actions. Plain writing uses common words and speaks to the reader as “you.”',
        },
      },
      {
        say: 'Here is a model for the “what to say” section: a few real openings, and a few phrases to leave out.',
        board: {
          title: 'What to say, and what to skip',
          lines: [
            'Say: “I’ve noticed you seem down. I’m worried about you.”',
            'Say: “That sounds really hard. I’m here.”',
            'Say: “Would you like help finding someone to talk to?”',
            'Skip: “Cheer up” · “Others have it worse” · “Be strong”',
            'Skip: “I know exactly how you feel”',
          ],
        },
      },
      {
        check: {
          ask: 'Where should the crisis box go in a two-page guide?',
          replies: [
            'At the very end, after the sources',
            'At the top of page one, where a frightened reader sees it first',
            'In a footnote',
            'Only on page two, in small type',
          ],
          right: 1,
          why: 'Someone in distress may read only the first few lines. The crisis box must be the first thing they see, not the last.',
        },
      },
      { say: 'Write each section in the same order as your outline. Do not stop to polish. When you are stuck, write the sentence you would say to a friend.' },
      { say: 'Cite as you go. After each fact, add a short tag like “(NIMH)” so that nothing has to be hunted down later. It saves hours.' },
      {
        code: {
          title: 'Write the “Where to turn” box',
          kind: 'write',
          prompt: 'Write the “Where to turn” section of your guide in 4 to 7 plain sentences: 988 for any hour, 911 for immediate danger, your campus or local counseling or clinic, and a trusted person. Be warm and clear. Do not promise outcomes.',
          starter: 'Therapy will cure everyone, so just go.',
          tests: [
            { name: 'Includes 988', uses: '988' },
            { name: 'Includes 911', uses: '911' },
            { name: 'Mentions a counselor, clinic or doctor', uses: 'counsel|clinic|doctor|therapist|health center', flags: 'i' },
            { name: 'Mentions a trusted person', uses: 'trusted|friend|family|someone you trust|adult', flags: 'i' },
            { name: 'No promises or stigma', lacks: 'cure|guarantee|always works|crazy|insane|never fails', flags: 'i' },
            { name: '4 to 7 sentences', sentences: [4, 7] },
            { name: '40 to 110 words', words: [40, 110] },
          ],
          hints: [
            'Start with the crisis lines: 988 any hour, and 911 if there is immediate danger.',
            'Then add local help (a counseling center or clinic) and a trusted person. End with something warm, not a promise.',
          ],
          solution: 'If you or a friend need help right now, call or text 988 at any hour. If someone is in immediate danger, call 911. Your campus counseling center or a local clinic can set up regular support, and many offer free or low-cost visits. A doctor can also help. You do not have to do this alone, so tell a person you trust, too. Reaching out is a strong thing to do.',
          review: 'A good section gives both numbers, names ongoing local help, encourages reaching out and promises nothing it cannot deliver.',
          after: 'Clear, warm and complete. Someone frightened could use that.',
        },
      },
      { say: 'Do not diagnose anyone in the guide, and do not name conditions as a way of labelling people. Describe behavior: “has stopped answering messages.”' },
      { note: { prompt: 'Write one sentence from your own draft that you want to edit to be kinder or more accurate, and the edit.', example: 'Before: “Depressed people are lazy.” After: “Depression can drain a person’s energy.”' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Write the crisis box first: 988, 911 and one local number, at the top, in five lines or fewer.',
      'Use plain language: short sentences, common words, active voice, “you,” people-first words, and “many people” instead of “always” or “cures.”',
      'Write real sentences a person could say, cite as you go, describe behavior instead of diagnosing, and edit out stigma and overclaiming.',
    ],
    words: [
      { term: 'plain language', means: 'writing with short sentences and everyday words, so most readers understand it the first time' },
      { term: 'people-first language', means: 'wording that puts the person before the condition, such as “a person with depression”' },
      { term: 'overclaiming', means: 'saying more than the evidence supports, for example “cures” or “always”' },
      { term: 'active voice', means: 'sentences where the doer comes first: “Ask them,” not “They should be asked”' },
      { term: 'citation', means: 'a short note saying where a fact came from' },
    ],
    homework: {
      deed: 'Write the full first draft of your two-page guide',
      how: '1. Open a document and write the crisis box first. 2. Write each section of your outline in order, using plain sentences and a source tag after each fact. 3. Keep to your word budget. 4. Write the “what to say” section as real sentences a person could say out loud. 5. Do not stop to polish: finish a whole draft, then save it as “Draft 1” in your project folder.',
      link: 'https://www.plainlanguage.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'psy301-15',
    title: 'Your project: check, test with readers and improve',
    minutes: 13,
    goals: [
      'Fact-check each claim in the draft against its source',
      'Measure the reading level and tighten the writing',
      'Test the guide with two real readers and make changes from what they say',
    ],
    steps: [
      {
        say: 'A draft is not finished. Professionals check work three ways: against the facts, against the reader and against the rules. Today you do all three.',
        board: {
          title: 'Lesson 15: Check and Improve',
          lines: [
            'Fact-check every claim',
            'Measure how easy it is to read',
            'Test it with two real readers',
            'Revise from what you learn',
          ],
        },
      },
      { say: 'Start with facts, because errors in a mental health guide can hurt people. Go through your draft one claim at a time.' },
      {
        say: 'Use a fact-check sheet. It is a simple table, and it is how editors work.',
        board: {
          title: 'The fact-check sheet',
          lines: [
            'Column 1: the claim, copied from your draft',
            'Column 2: the source and the date you read it',
            'Column 3: what the source says, in its own words',
            'Column 4: match? Yes, no, or reword',
            'Anything you cannot source comes out',
          ],
        },
      },
      { say: 'Check the numbers and names most carefully: 988 works by call or text, and 911 is for immediate danger. Test each link and number yourself.' },
      { say: 'If a source says “many people” and your draft says “most people,” change your draft, not the source. Your guide may only say what the source says.' },
      {
        lab: {
          title: 'Fact-check three claims',
          at: 1,
          intro: 'Come to the survey wall. Three claims from a student’s draft are pinned next to what their sources say. Decide what to do with each.',
          steps: [
            {
              do: 'Read claim one',
              ask: 'Draft: “Everyone with depression needs medication.” Source: “Treatment can include therapy, medication or both.” What now?',
              replies: ['Reword to match: treatment can include therapy, medication or both', 'Keep it', 'Delete the whole guide'],
              right: 0,
              why: 'The draft says more than the source does, and it gives medical advice. Reword it to match the source exactly.',
            },
            {
              do: 'Read claim two',
              ask: 'Draft: “Call or text 988 any hour.” Source: the Lifeline’s site says the same. What now?',
              replies: ['Keep it: it matches the source', 'Remove it', 'Change “text” to “email”'],
              right: 0,
              why: 'It matches an authoritative source. Mark it checked, with the date, and move on.',
            },
            {
              do: 'Read claim three',
              ask: 'Draft: “Most people with anxiety get over it in a month.” No source is found. What now?',
              replies: ['Remove it, or find a source that supports it', 'Keep it because it sounds nice', 'Make it stronger'],
              right: 0,
              why: 'A claim with no source comes out. Wishful numbers can make a person feel like a failure for taking longer.',
            },
          ],
          record: 'In your own words: why does a guide have to match its sources exactly?',
          after: 'Match it, keep it or cut it. Those are the only three outcomes of a fact-check.',
        },
      },
      {
        check: {
          ask: 'A claim in your guide has no source, and you cannot find one after trying. What should you do?',
          replies: [
            'Leave it in; it is probably right',
            'Cut it, or reword it into something your sources do support',
            'Add “experts say” in front of it',
            'Move it to the end so nobody notices',
          ],
          right: 1,
          why: 'If you cannot source it, you cannot stand behind it. “Experts say” without a name is just a way to hide the gap.',
        },
      },
      { say: 'Keep your fact-check table. If a reader ever asks “where did you get that?” you can answer in seconds, and you will be glad you can.' },
      { say: 'Next, readability. Many guides are written well above their readers. Public health writers aim for about an eighth-grade level or lower.' },
      {
        say: 'A common measure is the Flesch–Kincaid grade level. Word processors compute it for you, and you can do it by hand.',
        board: {
          title: 'Flesch–Kincaid grade level',
          lines: [
            'Grade = 0.39 × (words ÷ sentences)',
            '      + 11.8 × (syllables ÷ words) − 15.59',
            'Shorter sentences and shorter words lower it',
            'Aim for grade 8 or lower for a public guide',
            'It is a rough guide, not a verdict',
          ],
        },
      },
      {
        solve: {
          title: 'Find the grade level',
          prompt: 'A passage of your guide has 100 words, 8 sentences and 140 syllables. Using Grade = 0.39 × (words ÷ sentences) + 11.8 × (syllables ÷ words) − 15.59, what is the grade level, to one decimal?',
          answer: 5.8,
          tolerance: 0.1,
          hints: [
            'Words per sentence is 100 ÷ 8 = 12.5. Syllables per word is 140 ÷ 100 = 1.4.',
            '0.39 × 12.5 = 4.875 and 11.8 × 1.4 = 16.52. Add them and subtract 15.59.',
          ],
          solution: '100 ÷ 8 = 12.5; 140 ÷ 100 = 1.4. Grade = 0.39 × 12.5 + 11.8 × 1.4 − 15.59 = 4.875 + 16.52 − 15.59 = 5.805, about 5.8. That is easy to read, well under grade 8.',
          after: 'Grade 5.8: very readable. Short sentences and short words are doing the work.',
        },
      },
      { say: 'Reading level is only half the work. A short sentence can still be cold, and a long one can be warm. Read yours aloud and listen for the tone.' },
      { say: 'Now the most valuable test: real readers. Give your draft to two people in your audience, and watch them read it. Do not explain.' },
      {
        say: 'Ask them to do three things. Their answers tell you more than your own rereading ever will.',
        board: {
          title: 'Testing with a reader',
          lines: [
            'Ask: “What is this guide for?” in their own words',
            'Ask: “What would you do if a friend said they felt hopeless?”',
            'Ask: “What is unclear, or what would you change?”',
            'Do not defend or explain. Just write down what they say',
            'Two readers who say the same thing: change it',
          ],
        },
      },
      {
        check: {
          ask: 'Both readers say they did not notice the 988 box until the end. What should you do?',
          replies: [
            'Nothing: they read badly',
            'Move the crisis box to the top and make it stand out',
            'Delete the box',
            'Explain it to them again out loud',
          ],
          right: 1,
          why: 'If readers miss it, the design failed, not the readers. Moving the crisis box to the top and setting it apart is a quick fix that matters a lot.',
        },
      },
      { say: 'Ask one reader for a sensitivity read, too: does anything sound judging, blaming or like a label? Someone with lived experience helps most.' },
      {
        explain: {
          ask: 'In your own words, why is testing with real readers better than only rereading your own draft?',
          look: ['readers', 'blind spots', 'confusing', 'real', 'changes'],
          model: 'I know what I meant, so I cannot see what is confusing. Real readers show me blind spots, such as a missed crisis box or an unclear sentence, and their reactions tell me what to change.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Fact-check every claim in a table: claim, source and date, what the source says, match or reword. Cut anything you cannot source.',
      'Measure reading level (Grade = 0.39 × words per sentence + 11.8 × syllables per word − 15.59) and aim for grade 8 or lower.',
      'Test with two real readers, without explaining, and add a sensitivity read. If readers miss something, change the guide.',
    ],
    words: [
      { term: 'fact-check', means: 'comparing each claim with its source to be sure they match' },
      { term: 'readability', means: 'how easily the intended readers can read and understand a text' },
      { term: 'Flesch–Kincaid grade level', means: 'a formula that estimates the school grade needed to read a text, from sentence and word length' },
      { term: 'sensitivity read', means: 'a review by someone checking for wording that could hurt, blame or stereotype' },
      { term: 'revision', means: 'changing a draft after checking it, to make it more accurate and clear' },
    ],
    homework: {
      deed: 'Fact-check your draft, test it with two readers and write Draft 2',
      how: '1. Make a fact-check table for every claim in Draft 1 and fix or cut anything that does not match its source. 2. Check the reading level in your word processor (or by hand) and shorten the longest sentences. 3. Ask two people in your audience to read it, using the three questions from class, and write down what they say. 4. Make the changes at least two readers suggested. 5. Save the result as “Draft 2” and keep your fact-check table.',
      link: 'https://988lifeline.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'psy301-16',
    title: 'Your project: finish it, share it and show it',
    minutes: 12,
    goals: [
      'Finish the guide with a title, date, sources and a plain note on its limits',
      'Share it responsibly with the group it was made for',
      'Describe the project honestly on a résumé and in an interview, and choose what to learn next',
    ],
    steps: [
      {
        say: 'You have a checked draft. Today you finish it, get it into people’s hands and learn to tell the story of what you made, truthfully.',
        board: {
          title: 'Lesson 16: Finish, Share and Show',
          lines: [
            'Finishing touches',
            'Sharing it responsibly',
            'Your résumé and your interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Finishing is a list of small, careful things. Do each one, because they are what make a guide trustworthy.',
        board: {
          title: 'The finishing list',
          lines: [
            'A clear title and your name, so readers know who made it',
            'The date, and a “check again by” date',
            'Sources listed at the end, with links',
            '“This guide is for information, not medical advice.”',
            'Crisis box at the top. Test every number once more',
          ],
        },
      },
      { say: 'The “check again by” date matters. Phone numbers, names of services and guidance change, so mark when the guide should be reviewed.' },
      { say: 'Keep the format simple: a document that prints well on two pages and also reads on a phone. Save a PDF copy as well as the editable file.' },
      { say: 'Sharing comes next. Pick the places your audience already is: a group chat, a club newsletter, a dorm bulletin board, a family email.' },
      { say: 'Ask permission before posting in a group or on a wall, and never include the name or story of a real person who has not agreed.' },
      {
        check: {
          ask: 'You want to add a true story about a friend’s struggle to make the guide more powerful. What should you do?',
          replies: [
            'Include it with their name, since it helps others',
            'Leave it out, or use it only if they freely agree, without identifying details',
            'Change a few details and hope they will not notice',
            'Post it first and ask afterward',
          ],
          right: 1,
          why: 'Someone’s mental health story is theirs to tell. Use stories only with real, freely given permission, and protect their identity.',
        },
      },
      { say: 'When you share, include one line inviting feedback and corrections. A guide that can be corrected stays good over time.' },
      {
        lab: {
          title: 'The share-or-fix table',
          at: 0,
          intro: 'Come to the demonstration table. Four ready-to-share guides are laid out, each with one flaw. Decide what to do before sharing.',
          steps: [
            {
              do: 'Read guide one',
              ask: 'The crisis box is on page two, in small type. What now?',
              replies: ['Move it to the top and make it larger before sharing', 'Share it as it is', 'Delete it'],
              right: 0,
              why: 'The crisis box is the most important part. A reader in trouble may read only the first lines, so it must lead.',
            },
            {
              do: 'Read guide two',
              ask: 'No date and no list of sources. What now?',
              replies: ['Add both before sharing', 'Share it as it is', 'Add “experts agree”'],
              right: 0,
              why: 'A date and sources let readers judge how current and trustworthy it is. Their absence is a reason to wait.',
            },
            {
              do: 'Read guide three',
              ask: 'It says, “If you feel this way you have depression.” What now?',
              replies: ['Reword it so it does not diagnose, and suggest talking to a professional', 'Share it; it is helpful', 'Add a scarier warning'],
              right: 0,
              why: 'A guide cannot diagnose its readers. Say what a sign can mean and point them to a clinician for answers.',
            },
            {
              do: 'Read guide four',
              see: 'Crisis box on top, a date, sources, a plain note on limits, people-first language, and two readers’ feedback made. Ready to share. Nothing is perfect, but this one is honest, clear and useful.',
            },
          ],
          record: 'In your own words: which one finishing step would you never skip, and why?',
          after: 'Guide four is not flashy. It is trustworthy, and that is what the job demands.',
        },
      },
      {
        say: 'Now show it. This project is real work, and it can go on a résumé or in a portfolio. The skill is describing it honestly and with numbers.',
        board: {
          title: 'A résumé bullet, in three parts',
          lines: [
            'Start with a strong verb: Wrote, Designed, Produced',
            'Say what you made and for whom',
            'Add a real number or result: pages, readers, sources',
            'Weak: “Responsible for helping with mental health.”',
            'Better: “Wrote a 2-page support guide for 40 residents.”',
          ],
        },
      },
      { say: 'Be exact about your role. You wrote a guide. You did not “provide counseling.” Never imply a license, certificate or clinical work you do not have.' },
      { say: 'In an interview, tell it as a short story: the problem, what you did, what you checked, and what happened. About a minute is enough.' },
      {
        check: {
          ask: 'Which résumé bullet is the most honest and useful?',
          replies: [
            'Counseled students about mental health',
            'Helped with a mental health project',
            'Wrote and fact-checked a two-page guide to supporting a friend; shared with 40 residents',
            'Expert in psychology and therapy',
          ],
          right: 2,
          why: 'It uses a strong verb, says what was made and for whom, and gives real numbers. The others overclaim or say nothing specific.',
        },
      },
      {
        code: {
          title: 'Write two résumé bullets',
          kind: 'write',
          prompt: 'Write two résumé bullets about your guide, each in its own paragraph with a blank line between them. Start each with a strong verb, say what you made and for whom, and include a real number. Do not claim counseling or a license.',
          starter: 'Responsible for helping with a mental health thing.',
          tests: [
            { name: 'Uses a strong action verb', uses: 'Wrote|Created|Designed|Researched|Produced|Developed|Tested|Fact-checked', flags: 'i' },
            { name: 'Includes a real number', uses: '\\d' },
            { name: 'Says what it was for (guide, resource, sources)', uses: 'guide|resource|handout|sources|readers', flags: 'i' },
            { name: 'No vague or overclaiming words', lacks: 'responsible for|helped with|worked on|counsel|therapist|expert', flags: 'i' },
            { name: 'Two bullets (two paragraphs)', paragraphs: [2, 2] },
            { name: '25 to 80 words', words: [25, 80] },
          ],
          hints: [
            'Each bullet: a strong verb, what you made, who it was for, and a number such as pages, sources or readers.',
            'Leave a blank line between the two. Avoid “responsible for” and anything that sounds like clinical work.',
          ],
          solution: 'Wrote and fact-checked a two-page guide to supporting a friend in distress, using six sources from federal and nonprofit organizations.\n\nDesigned the guide for 40 residents of a dorm floor, tested it with two readers and revised it, putting the 988 and 911 crisis box at the top.',
          review: 'Good bullets begin with a strong verb, state exactly what was made and for whom, include real numbers and make no claim of clinical work or credentials.',
          after: 'Specific, honest and strong. An employer could picture exactly what you did.',
        },
      },
      { say: 'Where next? If this work called to you, there are real paths: courses, volunteering and further study. Each starts with learning, within your role.' },
      {
        say: 'Here are good next steps, from small to large.',
        board: {
          title: 'What to learn next',
          lines: [
            'A Mental Health First Aid course, for a certificate',
            'PSY 304 here: Counseling & Community Psychology',
            'SOC 203 here: Social Research Methods',
            'Volunteer training with a crisis or peer-support group',
            'Study toward a license (counselor, psychologist, social worker)',
          ],
        },
      },
      { note: { prompt: 'Write which next step you would take, one reason, and the first small action you will take this week.', example: 'A Mental Health First Aid course. I will look up dates near me this week.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Finish with a title, your name, a date and a “check again by” date, sources, a note that it is not medical advice, and the crisis box on top.',
      'Share it where your audience already is, with permission; never use a real person’s story without their free consent; invite corrections.',
      'On a résumé: strong verb, what you made, for whom, and a real number. Be exact about your role, and plan a next step.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of real work that shows what you can do' },
      { term: 'review date', means: 'the date by which a document should be checked again to keep it current' },
      { term: 'informed permission', means: 'someone’s free, clear agreement, given after knowing how their story will be used' },
      { term: 'action verb', means: 'a strong verb, such as wrote or designed, that begins a résumé bullet' },
      { term: 'peer support', means: 'help given by people with shared experience or in the same community, not by licensed clinicians' },
    ],
    homework: {
      deed: 'Finish your guide, share it with a real group and write two résumé bullets',
      how: '1. Add the finishing touches: title, your name, the date, a “check again by” date, sources with links, the not-medical-advice note and the crisis box on top. 2. Test every phone number and link. 3. Save a PDF and share it with the group it was made for (with permission), inviting feedback. 4. Write two résumé bullets and a one-minute story about the project. 5. Choose one next step and write down when you will take it.',
      link: 'https://www.mentalhealthfirstaid.org/',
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
  {
    ask: 'A man has a racing heart and shaky hands every afternoon. He drinks five coffees and two energy drinks a day. What is the right first step?',
    replies: [
      'Diagnose panic disorder at once',
      'Tell him to stop worrying',
      'Cut back caffeine and get a medical check, since a substance may explain it',
      'Prescribe an antidepressant',
    ],
    right: 2,
    why: 'Caffeine can cause every symptom he has. Ruling out substances, medicines and illness comes before an anxiety label.',
  },
  {
    ask: 'A student’s PHQ-9 totals 3, but she circled “2” on the ninth item (thoughts of being better off dead or of self-harm). What should happen?',
    replies: [
      'A prompt, caring follow-up about safety, whatever the low total',
      'Nothing, since the total is minimal',
      'A diagnosis of major depression',
      'Waiting to see if it repeats next month',
    ],
    right: 0,
    why: 'Any answer above 0 on item 9 needs a same-day, caring conversation about safety. A low total never cancels it.',
  },
  {
    ask: 'A headline says a therapy “cuts relapse by half.” In the study, relapse fell from 4 in 100 to 2 in 100. What is the fairest summary?',
    replies: [
      'It was 50 points lower',
      'It did nothing at all',
      'It cut relapse by 100%',
      'It halved the relative risk, but the absolute change is 2 people in 100',
    ],
    right: 3,
    why: 'Half of a small number is still small. Relative change sounds big; the absolute difference, 2 in 100, shows the true size.',
  },
  {
    ask: 'In a trial, 25 of 100 on a new therapy improved and 20 of 100 on a waiting list improved. What is the number needed to treat?',
    replies: ['5', '20', '0.05', '25'],
    right: 1,
    why: 'The difference is 0.25 − 0.20 = 0.05. NNT = 1 ÷ 0.05 = 20: treat twenty people for one extra improvement.',
  },
  {
    ask: 'A clinician writes: “Client believes her phone is broadcasting her thoughts.” In a mental status exam, this belongs under…',
    replies: ['Appearance', 'Mood', 'Thought content', 'Thought process'],
    right: 2,
    why: 'What a person thinks about, including false beliefs, is thought content. Thought process is how ideas are linked together.',
  },
  {
    ask: 'A student agrees to see a counselor but says he is too nervous to call. Which response is a warm handoff?',
    replies: [
      '“I’ll sit with you while you call, or walk with you to the center.”',
      '“Here is the number. Call when you are ready.”',
      '“You should just do it.”',
      '“Email them and hope for the best.”',
    ],
    right: 0,
    why: 'Going with him removes the hardest barrier, the first step. A cold referral leaves the person alone with it.',
  },
  {
    ask: 'A client’s PHQ-9 was 16 at baseline and is 7 now. Which statement is accurate?',
    replies: [
      'It is not a response, because it is not 0',
      'It is remission, because it is below 10',
      'It is a response (a drop of over 50%) but not yet remission (under 5)',
      'The numbers cannot be compared',
    ],
    right: 2,
    why: '16 to 7 is a drop of 9 points, 56%. That is above 50%, so a response. Remission needs a score under 5.',
  },
  {
    ask: 'An employee wants a later start time because of a health condition. What can her first request include?',
    replies: [
      'Her full diagnosis and medical records',
      'The change she needs and that it relates to a health condition, with no diagnosis required at first',
      'A promise to resign',
      'Nothing; the law gives no such right',
    ],
    right: 1,
    why: 'She can name the change and say it is health related. The employer may ask for documentation only if the need is not obvious, and must keep it private.',
  },
  {
    ask: 'You are choosing a source for facts in your support guide. Which is best?',
    replies: [
      'A viral video with no named author',
      'A supplement seller’s page that says its tea “cures anxiety”',
      'A friend’s recollection of an article',
      'A national health agency page with named authors and a recent date',
    ],
    right: 3,
    why: 'Look at author, date, evidence and purpose. An agency page passes all four; a seller, a video or a memory does not.',
  },
  {
    ask: 'Two readers of your draft guide both missed the 988 box, which sat at the bottom of page two. What should you do?',
    replies: [
      'Move the crisis box to the top of page one and make it stand out',
      'Tell readers to look harder',
      'Remove the box',
      'Leave it, since they were distracted',
    ],
    right: 0,
    why: 'If readers miss something important, the design failed, not them. The crisis box is the most important part, so it leads.',
  },
];
