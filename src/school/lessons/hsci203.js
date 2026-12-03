// HSCI 203 — Health Research & Statistics. Professor Ingrid Halvorsen, the Word
// Room in the Hall of Anatomy at Heartsease (stations: the demonstration table,
// the word wall; Dev the first-year student). How health evidence is made and
// judged: the parts and designs of a clinical study, the 2x2 table (sensitivity,
// specificity, predictive value, risk), confidence intervals and p-values, and
// appraising evidence for practice. Introductory level; U.S. practice. The shape
// of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'hsci203-1',
    title: 'Reading a clinical study',
    minutes: 12,
    goals: [
      'Find the question, the people, the method and the result in a study',
      'Name the main study designs and what each can and cannot show',
      'Explain why randomization and blinding protect a result',
    ],
    steps: [
      {
        say: 'Welcome to HSCI 203. I’m Professor Halvorsen. Today you learn to open a study and know where to look. Sit down; the paper is on the table.',
        board: {
          title: 'HSCI 203 · Lesson 1: Reading a Clinical Study',
          lines: [
            'The parts of a paper: IMRaD',
            'The question: PICO',
            'Study designs, from case report to trial',
            'Why we randomize and blind',
          ],
        },
      },
      { say: 'A headline says, “Coffee drinkers live longer.” Before you believe or doubt it, ask one thing: what kind of study was it?' },
      { say: 'Because the design decides what the study can prove. The same result means something different from different designs.' },
      {
        say: 'Almost every research paper follows one plan. It is called IMRaD, and once you know it you can find anything fast.',
        board: {
          title: 'IMRaD: the plan of a paper',
          lines: [
            'Introduction: what is the question, and why ask it?',
            'Methods: who was studied, and exactly what was done?',
            'Results: what was found? (the tables and numbers)',
            'and Discussion: what it means, and its limits',
            'Read the abstract first. Then jump to Methods.',
          ],
        },
      },
      { say: 'Most readers jump to the conclusion. Experts jump to Methods. If the method is weak, the conclusion does not matter.' },
      {
        say: 'A clear clinical question has four parts. Clinicians use the letters PICO.',
        board: {
          title: 'PICO: the question in four parts',
          lines: [
            'P: Patients. Who? (adults over 65 with high blood pressure)',
            'I: Intervention or exposure. What? (a new pill)',
            'C: Comparison. Compared with what? (placebo or usual care)',
            'O: Outcome. What was measured? (strokes in five years)',
          ],
        },
      },
      {
        check: {
          ask: 'A study gives vitamin D to older adults and compares them with older adults given a sugar pill, counting broken hips. What is the “C” in PICO?',
          replies: ['The older adults', 'The sugar pill', 'The broken hips', 'The vitamin D'],
          right: 1,
          why: 'C is the comparison: what the treatment is measured against. Here that is the sugar pill (placebo). The adults are P, vitamin D is I, broken hips are O.',
        },
      },
      {
        lab: {
          title: 'Opening a paper at the table',
          at: 0,
          intro: 'Come over to the demonstration table. A real-looking trial is open to the abstract. Let’s read it the way you should: Methods first.',
          steps: [
            {
              do: 'Read the Methods paragraph',
              see: '“We randomly assigned 400 adults with knee pain to a daily supplement or an identical placebo for 12 weeks. Neither patients nor assessors knew the assignment.”',
            },
            {
              do: 'Find the PICO',
              ask: 'What is the outcome being measured? The abstract says “pain on a 0–10 scale at week 12.” Which PICO letter is that?',
              replies: ['P', 'I', 'C', 'O'],
              right: 3,
              why: 'The outcome is what was measured at the end: pain at week 12. The 400 adults are P, the supplement I, the placebo C.',
            },
            {
              do: 'Check how people were assigned',
              ask: 'The words “randomly assigned” appear. What does that protect against?',
              replies: ['Sicker people ending up mostly in one group', 'The placebo being too expensive', 'People forgetting to take the pill'],
              right: 0,
              why: 'Random assignment spreads known and unknown differences between people evenly across the groups, so the groups start out alike.',
            },
            {
              do: 'Look for who knew what',
              see: '“Neither patients nor assessors knew the assignment” means double blind: a hopeful patient or a hopeful researcher cannot nudge the pain scores.',
            },
            {
              do: 'Read the Results',
              see: 'Pain fell 2.0 points on the supplement and 1.9 on placebo. The authors write “a difference of 0.1.” The abstract’s first line, though, said “effective.”',
            },
          ],
          record: 'In your own words: what in this abstract should make you doubt the word “effective”?',
          after: 'That is the habit. Read Methods and the real numbers, then compare them with what the headline and the abstract’s own wording claim.',
        },
      },
      {
        say: 'Now designs. They form a ladder by how well they can show cause and effect. A case report describes one patient. It raises ideas but proves nothing.',
        board: {
          title: 'Study designs',
          lines: [
            'Case report/series: one or a few patients described',
            'Cross-sectional: a snapshot of a group at one time',
            'Case-control: start with the sick, look back at exposures',
            'Cohort: follow exposed and unexposed forward in time',
            'Randomized controlled trial (RCT): researchers assign',
          ],
        },
      },
      { say: 'In observational studies, nature assigns the exposure and researchers watch. Case-control and cohort studies are observational.' },
      { say: 'In an experiment, researchers assign it. An RCT flips a coin, in effect, to decide who gets the treatment. That is its power.' },
      {
        say: 'Why is that power? Because of confounding. A confounder is something tied to both the exposure and the outcome that muddles the result.',
        board: {
          title: 'Confounding',
          lines: [
            'Coffee drinkers may differ in smoking, diet and income',
            'Smoking changes lifespan too',
            'So “coffee → longer life” may really be one of those',
            'Randomization balances confounders, even unknown ones',
          ],
        },
      },
      {
        check: {
          ask: 'Researchers watch 5,000 people for ten years and record who exercises and who has a heart attack. What design is this?',
          replies: ['A randomized controlled trial', 'A case report', 'A cohort study', 'A case-control study'],
          right: 2,
          why: 'They followed a group forward in time and compared those who exercised with those who did not. Nobody was assigned to exercise, so it is observational: a cohort study.',
        },
      },
      { say: 'Blinding handles a different problem: expectations. If you know you got the real drug, you may feel better. If I know, I may rate you better.' },
      { say: 'One more word for trials: intention to treat. People are analyzed in the group they were assigned to, even if they stopped the drug.' },
      {
        solve: {
          title: 'Who is in the analysis?',
          prompt: 'A trial randomizes 200 adults: 100 to a drug, 100 to placebo. Twelve in the drug group stop taking it. In an intention-to-treat analysis, how many people are analyzed in the drug group?',
          answer: 100,
          unit: 'people',
          hints: [
            'Intention to treat means analyzed as assigned, not as taken.',
            'Look at how many were randomized to the drug group, not how many stayed on it.',
            'Everyone randomized to the drug group counts, including the twelve who stopped.',
          ],
          solution: 'Intention to treat keeps everyone in the group they were randomized to. 100 were assigned to the drug, so all 100 are analyzed in that group, including the 12 who stopped taking it.',
          after: 'It feels odd to count people who quit. But dropping them would let the drug look better than it is in real life.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A friend says, “That study found coffee drinkers live longer, so coffee extends life.” What would you ask or tell them?',
          look: ['observational', 'confound', 'randomized', 'cause'],
          model: 'It sounds observational, so I would ask what else differs between coffee drinkers and others. Confounders like smoking or income could explain the link. A randomized trial is the best way to show cause.',
        },
      },
      { say: 'Next time: sensitivity, specificity and risk, the arithmetic of tests and treatments. Bring a calculator or a pencil.' },
    ],
    recap: [
      'A paper follows IMRaD. Read the abstract, then go straight to Methods and the real numbers.',
      'PICO makes a question clear: patients, intervention, comparison, outcome.',
      'An RCT can show cause because random assignment balances confounders; observational designs show association.',
      'Blinding guards against expectations; intention to treat keeps the groups fair.',
    ],
    words: [
      { term: 'IMRaD', means: 'the usual paper plan: Introduction, Methods, Results and Discussion' },
      { term: 'PICO', means: 'patients, intervention, comparison, outcome: the parts of a clinical question' },
      { term: 'randomized controlled trial', means: 'an experiment in which chance decides who gets which treatment' },
      { term: 'cohort study', means: 'an observational study following exposed and unexposed groups forward in time' },
      { term: 'case-control study', means: 'an observational study that compares people with a disease to people without it' },
      { term: 'confounder', means: 'something linked to both exposure and outcome that can distort the result' },
      { term: 'blinding', means: 'keeping participants and/or researchers from knowing who got which treatment' },
      { term: 'intention to treat', means: 'analyzing people in the groups they were randomized to' },
    ],
    homework: {
      deed: 'Pick a health news story and find the actual study behind it',
      how: 'Choose a story from the past month. Find the study (the story or PubMed usually names it). Read the abstract. Write down its design, its PICO and one reason the headline might overstate it. About twenty minutes.',
      link: 'https://pubmed.ncbi.nlm.nih.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'hsci203-2',
    title: 'Sensitivity, specificity and risk',
    minutes: 14,
    goals: [
      'Fill in a 2x2 table and find sensitivity and specificity',
      'Explain why predictive value changes with how common a disease is',
      'Calculate absolute risk reduction, relative risk and number needed to treat',
    ],
    steps: [
      {
        say: 'Welcome back. Today is arithmetic, and it is arithmetic that clinicians use daily. Every number here starts with one little box of four cells.',
        board: {
          title: 'HSCI 203 · Lesson 2: Tests and Risk',
          lines: [
            'The 2x2 table',
            'Sensitivity and specificity',
            'Positive predictive value and how common the disease is',
            'Risk, relative risk and number needed to treat',
          ],
        },
      },
      { say: 'A test is never perfect. It misses some people who are sick, and it flags some who are well. The 2x2 table keeps all four outcomes straight.' },
      {
        say: 'Say 1,000 people are tested. 100 truly have the disease. The test finds 90 of them and flags 45 of the healthy.',
        board: {
          title: 'A 2x2 table (1,000 people)',
          lines: [
            '              Disease    No disease',
            'Test +        TP = 90    FP = 45',
            'Test −        FN = 10    TN = 855',
            'Totals        100        900',
          ],
        },
      },
      { say: 'TP, true positive: sick, and the test says so. FN, false negative: sick, and the test misses it. FP and TN are the same for the healthy.' },
      {
        say: 'Sensitivity asks: of the people who have the disease, how many does the test catch? Specificity: of the people without it, how many does it clear?',
        board: {
          title: 'The two properties of a test',
          lines: [
            'Sensitivity = TP ÷ (TP + FN) = 90 ÷ 100 = 90%',
            'Specificity = TN ÷ (TN + FP) = 855 ÷ 900 = 95%',
            'Sensitivity uses the disease column only',
            'Specificity uses the no-disease column only',
          ],
        },
      },
      { say: 'A trick: a highly sensitive test, when negative, rules the disease out. A highly specific test, when positive, rules it in.' },
      {
        check: {
          ask: 'A screening test catches 98 of 100 people who have a disease, but also flags many healthy people. Which is high?',
          replies: ['Sensitivity', 'Specificity', 'Both', 'Neither'],
          right: 0,
          why: 'Catching 98 of 100 people who have the disease is a sensitivity of 98%. Flagging many healthy people means the specificity is lower.',
        },
      },
      {
        solve: {
          title: 'Find the sensitivity',
          prompt: 'A rapid test is run on 100 people who truly have the infection. It is positive in 80 and negative in 20. What is its sensitivity, in percent?',
          answer: 80,
          unit: '%',
          hints: [
            'Sensitivity uses only the people who truly have the disease.',
            'Sensitivity = true positives ÷ everyone with the disease.',
            '80 true positives out of 100 sick people.',
          ],
          solution: 'Sensitivity = TP ÷ (TP + FN). Here TP = 80 and FN = 20, so 80 ÷ 100 = 80%.',
        },
      },
      { say: 'But a patient with a positive result asks a different question: “Given that I tested positive, how likely is it that I have it?”' },
      {
        say: 'That is the positive predictive value, PPV. It uses the test’s row, not the disease column. From our table, 90 of the 135 positives are real.',
        board: {
          title: 'Predictive values (same table)',
          lines: [
            'PPV = TP ÷ (TP + FP) = 90 ÷ 135 = 67%',
            'NPV = TN ÷ (TN + FN) = 855 ÷ 865 = 99%',
            'PPV answers: “I tested positive. Do I have it?”',
          ],
        },
      },
      { say: 'Here is the surprise. PPV depends on how common the disease is, its prevalence. Sensitivity and specificity belong to the test. PPV does not.' },
      {
        solve: {
          title: 'A rare disease',
          prompt: 'A test has 90% sensitivity and 95% specificity. Test 10,000 people where 1% have the disease. Among all who test positive, what percent truly have it? (PPV, to one decimal place)',
          answer: 15.4,
          tolerance: 0.2,
          unit: '%',
          hints: [
            '1% of 10,000 is 100 sick and 9,900 healthy. Find true positives and false positives.',
            'True positives: 90% of 100 = 90. False positives: 5% of 9,900 = 495.',
            'PPV = 90 ÷ (90 + 495).',
          ],
          solution: 'Sick: 100, so TP = 90. Healthy: 9,900, so FP = 5% × 9,900 = 495. All positives = 90 + 495 = 585. PPV = 90 ÷ 585 = 15.4%.',
          after: 'A good test, and still six of seven positives are false when the disease is rare. That is why screening needs a follow-up test.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Now treatments. Risk is just the chance of an event: the people who had it divided by the people in the group.',
        board: {
          title: 'Risk and what we compare',
          lines: [
            'Risk = events ÷ people in the group',
            'Control 10 of 100 = 10%.  Treatment 6 of 100 = 6%.',
            'ARR (absolute risk reduction) = 10% − 6% = 4 points',
            'RR (relative risk) = 6% ÷ 10% = 0.6',
            'RRR = 1 − RR = 40%.   NNT = 1 ÷ ARR = 1 ÷ 0.04 = 25',
          ],
        },
      },
      { say: 'Same trial, different words. “Cuts risk by 40%” sounds large. “4 fewer events per 100 people” is the honest size. NNT says treat 25 to prevent one.' },
      {
        check: {
          ask: 'Control group risk: 20%. Treatment group risk: 10%. What is the relative risk (RR)?',
          replies: ['10 points', '0.5', '2.0', '10%'],
          right: 1,
          why: 'RR = treatment risk ÷ control risk = 10% ÷ 20% = 0.5. The 10-point gap is the absolute risk reduction, not the RR.',
        },
      },
      {
        lab: {
          title: 'Fill in the table',
          at: 0,
          intro: 'Come back to the demonstration table. A blank 2x2 and a trial summary lie on it. Let’s turn the story into numbers.',
          steps: [
            {
              do: 'Read the trial summary',
              see: '“Of 500 patients on the new drug, 25 had a stroke. Of 500 on usual care, 50 had a stroke.” You write 25 and 50 in the “event” column.',
            },
            {
              do: 'Work out the risks',
              ask: 'What is the risk of stroke on usual care?',
              replies: ['5%', '10%', '50%'],
              right: 1,
              why: '50 strokes among 500 people is 50 ÷ 500 = 0.10, or 10%. The drug group’s risk is 25 ÷ 500 = 5%.',
            },
            {
              do: 'Find the absolute risk reduction',
              ask: 'Subtract the drug group’s risk from usual care’s. What is the ARR?',
              replies: ['5 percentage points', '50%', '2 points'],
              right: 0,
              why: '10% − 5% = 5 percentage points. The relative reduction is 50%, but the absolute reduction is 5 points.',
            },
            {
              do: 'Find the number needed to treat',
              ask: 'NNT = 1 ÷ ARR. With ARR = 0.05, how many patients must be treated for the length of the trial to prevent one stroke?',
              replies: ['5', '20', '50'],
              right: 1,
              why: '1 ÷ 0.05 = 20. Treat 20 people and, on average, one avoids a stroke.',
            },
          ],
          record: 'In your own words: why is the NNT easier to picture than “a 50% reduction”?',
          after: 'Notice the same trial said “halved the risk” and “20 treated per stroke avoided.” Both are true. Ask which one you are being told.',
        },
      },
      { say: 'One more ratio: the odds ratio, which compares odds, not risks. Case-control studies report it. For a rare event it is close to relative risk.' },
      {
        explain: {
          ask: 'A friend tested positive on a test that is “95% accurate” for a rare disease and panics. What would you say to calm and inform them?',
          look: ['rare', 'false positive', 'predictive', 'confirm'],
          model: 'Accuracy of a test is not the chance I have the disease. If the disease is rare, most positives are false positives, so the positive predictive value is low. A confirming test is the next step.',
        },
      },
      { say: 'Next time: how sure can we be of a number like 4 points? Confidence intervals and p-values.' },
    ],
    recap: [
      'Sensitivity = TP ÷ (TP + FN), from the diseased. Specificity = TN ÷ (TN + FP), from the healthy.',
      'PPV = TP ÷ (TP + FP). It falls when the disease is rare, even for a good test.',
      'Risk = events ÷ people. ARR is the difference, RR the ratio, NNT = 1 ÷ ARR.',
      'A relative number alone can make a small benefit sound large; ask for the absolute one.',
    ],
    words: [
      { term: 'sensitivity', means: 'the share of people with the disease whom the test correctly flags' },
      { term: 'specificity', means: 'the share of people without the disease whom the test correctly clears' },
      { term: 'positive predictive value', means: 'the chance that a person with a positive test truly has the disease' },
      { term: 'prevalence', means: 'how common a disease is in a group at a given time' },
      { term: 'absolute risk reduction', means: 'the risk in the control group minus the risk in the treated group' },
      { term: 'relative risk', means: 'the risk in one group divided by the risk in another' },
      { term: 'number needed to treat', means: 'how many people must be treated to prevent one event: 1 ÷ ARR' },
      { term: 'odds ratio', means: 'the ratio of the odds of an event in two groups, reported by case-control studies' },
    ],
    homework: {
      deed: 'Work a 2x2 table from a real test or trial result',
      how: 'Find a trial or screening test with its numbers (a medical news story or the CDC’s pages). Draw the 2x2, then compute sensitivity and specificity, or risk, ARR and NNT. Check your answer against the source. About twenty minutes.',
      link: 'https://www.cdc.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'hsci203-3',
    title: 'Confidence intervals and p-values',
    minutes: 13,
    goals: [
      'Explain why a study result is an estimate with some uncertainty',
      'Read a 95% confidence interval and tell if it includes “no effect”',
      'Say what a p-value is, and what it is not',
    ],
    steps: [
      {
        say: 'Welcome back. Last time you computed 4 points. Today the question is how much to trust that 4. Studies use samples, and samples wobble.',
        board: {
          title: 'HSCI 203 · Lesson 3: How Sure Are We?',
          lines: [
            'A sample gives an estimate, not the truth',
            'Confidence intervals',
            'p-values and what they mean',
            'Statistical vs. clinical importance',
          ],
        },
      },
      { say: 'Suppose a hospital wants to know how many patients are satisfied. It asks 100 patients, and 50 say yes. Is the true figure exactly 50%?' },
      { say: 'No. Ask a different 100 and you might get 46 or 55. That wobble is sampling variation, and every study has it.' },
      { say: 'Statisticians call the figure from one sample an estimate. The true figure for all patients is hidden, and we try to bound it.' },
      {
        say: 'A confidence interval puts a range around the estimate. The wobble shrinks as the sample grows.',
        board: {
          title: 'Margin of error for a proportion',
          lines: [
            'SE = √( p × (1 − p) ÷ n )',
            '95% interval ≈ estimate ± 1.96 × SE',
            'n = 100, p = 0.5: SE = 0.05',
            'margin ≈ 1.96 × 0.05 ≈ 0.098 → about ±10 points',
            '95% CI ≈ 40% to 60%',
          ],
        },
      },
      { say: 'Read it this way. If we repeated the whole study many times, about 95 of every 100 such intervals would contain the true value.' },
      { say: 'It does not mean there is a 95% chance the true value is in this one interval. The interval either caught it or it did not. It is a long-run claim.' },
      {
        solve: {
          title: 'A bigger sample',
          prompt: 'The hospital asks 400 patients and 50% say they are satisfied. Using margin = 1.96 × √(0.5 × 0.5 ÷ 400), what is the margin of error in percentage points? (one decimal)',
          answer: 4.9,
          tolerance: 0.1,
          unit: 'points',
          hints: [
            '0.5 × 0.5 = 0.25. Divide by 400, then take the square root.',
            '0.25 ÷ 400 = 0.000625, and its square root is 0.025.',
            '1.96 × 0.025 = 0.049, which is 4.9 points.',
          ],
          solution: '0.5 × 0.5 = 0.25. 0.25 ÷ 400 = 0.000625. √0.000625 = 0.025. 1.96 × 0.025 = 0.049, so about ±4.9 percentage points.',
          after: 'Four times as many people, and the margin is half as big. Precision is expensive: halving the margin costs four times the sample.',
        },
      },
      {
        check: {
          ask: 'Study A: 20 patients, 50% improved. Study B: 2,000 patients, 50% improved. Which has the narrower confidence interval?',
          replies: ['Study A, because it is smaller', 'Study B, because the sample is larger', 'They are the same', 'Neither can have one'],
          right: 1,
          why: 'A larger sample varies less from the truth, so the interval is narrower. A small study gives a wide, unsure range.',
        },
      },
      {
        say: 'Intervals also answer a yes-or-no question. For a ratio like relative risk, “no effect” is 1.0. If the interval includes 1, the data fit no effect.',
        board: {
          title: 'Reading an interval for a ratio',
          lines: [
            'RR 0.60 (95% CI 0.45 to 0.80): excludes 1 → an effect is likely',
            'RR 0.80 (95% CI 0.60 to 1.05): includes 1 → unclear',
            'For a difference (ARR), “no effect” is 0',
            'A wide interval says the study is imprecise',
          ],
        },
      },
      { say: 'The second result is not “no effect.” It is “we can’t tell.” The data fit a 40% reduction or a small increase.' },
      {
        say: 'Now the p-value. It is the most misread number in medicine. Here is the plain definition.',
        board: {
          title: 'The p-value',
          lines: [
            'Assume there is truly NO effect (the null hypothesis)',
            'p = how likely results at least this extreme would be',
            'p < 0.05 is the common cutoff for “statistically significant”',
            'It is NOT the chance the result is wrong',
            'It does NOT measure how big or important an effect is',
          ],
        },
      },
      {
        lab: {
          title: 'Is this coin fair?',
          at: 0,
          intro: 'Come to the demonstration table. Here is a plain coin. Is it fair? We will use a p-value and no instruments but chance.',
          steps: [
            {
              do: 'Flip it ten times',
              see: 'Heads, heads, tails, heads, heads, heads, tails, heads, heads, heads. Eight heads, two tails. A fair coin would give five and five on average.',
            },
            {
              do: 'Count the ways',
              ask: 'Of the 1,024 equally likely sequences of 10 flips, 56 have 8 or more heads. What is that as a probability?',
              replies: ['About 5%: 56 ÷ 1,024', 'About 50%', 'About 80%'],
              right: 0,
              why: '56 ÷ 1,024 = 0.055, about 5.5%. A fair coin gives 8 or more heads about one time in eighteen.',
            },
            {
              do: 'Count both ends of the result',
              see: 'Eight or more heads and eight or more tails are equally surprising, so a two-sided p-value doubles it: about 0.11.',
            },
            {
              do: 'Decide',
              ask: 'With p = 0.11, do you call the coin unfair at the usual 0.05 cutoff?',
              replies: ['Yes, p is above 0.05, so it is unfair', 'No. The result is not surprising enough to rule out a fair coin', 'The coin is proven fair'],
              right: 1,
              why: 'p above 0.05 means such results are not rare for a fair coin. It does not prove the coin fair; ten flips is simply too few to tell.',
            },
          ],
          record: 'In your own words: why does “not significant” not mean “no effect”?',
          after: 'That is a p-value: how surprised we would be if nothing were going on. Never a probability that the coin, or the drug, is good.',
        },
      },
      {
        solve: {
          title: 'More extreme',
          prompt: 'Of the 1,024 equally likely sequences of 10 fair flips, how many have 9 or more heads?',
          answer: 11,
          unit: 'sequences',
          hints: [
            'Count the sequences with exactly 10 heads, then exactly 9 heads.',
            'Exactly 10 heads can happen one way. Exactly 9 heads: choose which one flip is tails.',
            '1 + 10.',
          ],
          solution: 'Ten heads: 1 sequence. Nine heads: one tail in any of 10 places, so 10 sequences. 1 + 10 = 11, and 11 ÷ 1,024 is about 1.1%.',
        },
      },
      { say: 'A p-value below 0.05 and a confidence interval that excludes “no effect” usually go together. They are two views of the same data.' },
      { say: 'Finally, “significant” is a statistics word, not praise. A huge trial can make a one-hour shorter stay significant. Is it clinically important?' },
      { pause: PAUSE },
      {
        check: {
          ask: 'A drug lowers blood pressure by 1 mmHg on average (p = 0.001, a trial of 50,000). What is the fair summary?',
          replies: ['Strong evidence of a large benefit', 'The effect is probably real but tiny; clinical importance is doubtful', 'The effect is not real, since 1 mmHg is small', 'The drug is proven safe'],
          right: 1,
          why: 'A small p-value says chance alone is unlikely to explain it; it says nothing about size. One mmHg is too small to matter much to a patient.',
        },
      },
      {
        explain: {
          ask: 'A study reports “p = 0.03.” Explain in your own words what that does and does not tell you.',
          look: ['no effect', 'chance', 'surprising', 'not'],
          model: 'If there were truly no effect, results this extreme would show up about 3 times in 100. That makes chance a weaker explanation. It does not say the result is 97% likely true, or that the effect is large.',
        },
      },
      { say: 'Next time we put it together: how do you judge whether a body of evidence should change what a clinician does?' },
    ],
    recap: [
      'A study result is an estimate; sampling variation means another sample would differ.',
      'A 95% confidence interval is a range that reflects that uncertainty; narrower with a bigger sample.',
      'If the interval for a ratio includes 1 (or a difference includes 0), the data fit no effect.',
      'A p-value is how surprising the results would be if there were no effect; it is not the chance you are wrong, and not size.',
    ],
    words: [
      { term: 'sampling variation', means: 'the way a result differs from sample to sample by chance' },
      { term: 'confidence interval', means: 'a range around an estimate that shows how uncertain it is' },
      { term: 'standard error', means: 'a measure of how much an estimate typically varies from sample to sample' },
      { term: 'margin of error', means: 'half the width of a confidence interval' },
      { term: 'null hypothesis', means: 'the assumption that there is no effect or difference' },
      { term: 'p-value', means: 'the probability of results at least this extreme if the null hypothesis is true' },
      { term: 'statistical significance', means: 'a result with a p-value below a chosen cutoff, usually 0.05' },
      { term: 'clinical significance', means: 'a difference large enough to matter to patients' },
    ],
    homework: {
      deed: 'Find a confidence interval in a real study and interpret it',
      how: 'Open any recent trial abstract on PubMed that gives a relative risk or hazard ratio with a 95% CI. Write: the estimate, the interval, whether it includes 1, and one sentence saying what the trial can and cannot conclude. About fifteen minutes.',
      link: 'https://pubmed.ncbi.nlm.nih.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'hsci203-4',
    title: 'Appraising evidence for practice',
    minutes: 13,
    goals: [
      'Rank kinds of evidence and say why a systematic review is strong',
      'Spot common biases and misleading ways of reporting results',
      'Decide whether a finding should change practice for a given patient',
    ],
    steps: [
      {
        say: 'Last lesson. You can now read a design, a risk and an interval. Today we use all that to answer the real question: should this change what we do?',
        board: {
          title: 'HSCI 203 · Lesson 4: Appraising Evidence',
          lines: [
            'The evidence ladder and systematic reviews',
            'Bias: how studies go wrong',
            'Headlines, relative risk and surrogate outcomes',
            'Evidence, expertise and the patient',
          ],
        },
      },
      { say: 'Not all evidence is equal. One small study can be wrong. Many good studies pointing the same way are much harder to fool.' },
      {
        say: 'Here is the usual ladder, strongest design for a treatment question at the top. It is a guide, not a law.',
        board: {
          title: 'The evidence ladder (treatment questions)',
          lines: [
            'Systematic review and meta-analysis of RCTs',
            'A single well-run RCT',
            'Cohort and case-control studies',
            'Case series, case reports',
            'Expert opinion and mechanism alone: weakest',
          ],
        },
      },
      { say: 'A systematic review searches for every study on a question by a set plan, judges their quality, and combines them. A meta-analysis pools the numbers.' },
      { say: 'The ladder bends. A badly run RCT can be weaker than a careful cohort. And for harms that trials are too small to catch, observation matters.' },
      {
        check: {
          ask: 'Which gives the strongest evidence that a drug works, assuming each was done well?',
          replies: ['A case report of one dramatic recovery', 'A systematic review of several RCTs', 'An expert’s strong opinion', 'A lab study showing the drug kills cells'],
          right: 1,
          why: 'Several good randomized trials, combined by a careful plan, give the most reliable answer. A single case, an opinion, or a cell result tells you much less about patients.',
        },
      },
      {
        say: 'Now bias. Bias is a systematic push in one direction, not random error. Learn its common faces.',
        board: {
          title: 'Common biases',
          lines: [
            'Selection: the groups were not alike to begin with',
            'Performance/detection: people who knew, acted differently',
            'Attrition: many dropped out, and not at random',
            'Publication: positive studies get published more often',
            'Funding: check who paid and who wrote the paper',
          ],
        },
      },
      { say: 'Publication bias is why a review must hunt for unpublished studies. If only the positive trials appear, the pooled result looks better than the truth.' },
      { say: 'A funder is not proof of a flawed study. But a result that the funder wanted deserves a second, harder look at the method.' },
      {
        lab: {
          title: 'Two headlines, one trial',
          at: 0,
          intro: 'Come to the demonstration table. Two press releases about the same trial lie side by side. Let’s see what each is leaving out.',
          steps: [
            {
              do: 'Read the first headline',
              see: '“New drug cuts heart attacks by 50%!” The small print: 2 heart attacks per 1,000 people on placebo, 1 per 1,000 on the drug, over five years.',
            },
            {
              do: 'Find the absolute change',
              ask: 'Risk fell from 2 per 1,000 to 1 per 1,000. What is the absolute risk reduction?',
              replies: ['50%', '0.1 percentage points (1 in 1,000)', '2 percentage points'],
              right: 1,
              why: '2 per 1,000 is 0.2%; 1 per 1,000 is 0.1%. The difference is 0.1 percentage points. The “50%” is the relative reduction.',
            },
            {
              do: 'Read the second headline',
              see: '“Drug prevents 1 heart attack for every 1,000 people treated for five years, with a risk of stomach bleeding in a few.” Same facts, calmer tone, and a harm mentioned.',
            },
            {
              do: 'Weigh benefit and harm',
              ask: 'Suppose 1 in 1,000 avoids a heart attack and 3 in 1,000 have serious bleeding, each about as harmful as a heart attack. What is the fair summary?',
              replies: ['The drug is clearly worth it', 'More people are harmed than helped, so the trade looks poor', 'Bleeding does not count'],
              right: 1,
              why: 'Benefit has to be set against harm, and how serious each is. Here harm is three times as common as benefit, so the trade looks poor for most patients.',
            },
          ],
          record: 'In your own words: what two questions would you ask of any “cuts risk by X%” claim?',
          after: 'Ask: relative to what baseline, and what does it cost? Almost every misleading headline is missing one of those.',
        },
      },
      {
        solve: {
          title: 'From “halves the risk” to NNT',
          prompt: 'A drug “halves the risk of a fracture.” Without it, 4 in 1,000 people have a fracture over five years. How many people must be treated for five years to prevent one fracture?',
          answer: 500,
          unit: 'people',
          hints: [
            'Halving 4 per 1,000 gives 2 per 1,000. Find the absolute risk reduction.',
            'ARR = 0.004 − 0.002 = 0.002.',
            'NNT = 1 ÷ 0.002.',
          ],
          solution: 'Risk without the drug is 4 per 1,000 = 0.004. Halved: 0.002. ARR = 0.002. NNT = 1 ÷ 0.002 = 500. Treat 500 for five years to prevent one fracture.',
        },
      },
      { say: 'Another trap: surrogate outcomes. A drug may lower a lab value, like cholesterol or blood sugar, without proof that patients live better or longer.' },
      { say: 'Sometimes the lab value does track real outcomes. But the careful question is: was it shown that patients had fewer strokes, not only better numbers?' },
      { pause: PAUSE },
      {
        say: 'Last piece. Evidence does not make decisions alone. Evidence-based practice joins three things.',
        board: {
          title: 'Evidence-based practice',
          lines: [
            'Best available evidence (as you now can appraise it)',
            'Clinical expertise and the setting',
            'The patient’s values and preferences',
            'Ask: does this apply to THIS patient?',
          ],
        },
      },
      {
        check: {
          ask: 'A trial of adults 40–60 showed a clear benefit. Your patient is 88, frail and takes eleven medicines. What is the right move?',
          replies: ['Apply the result exactly; trials are the best evidence', 'Ignore it, since trials do not matter in real patients', 'Ask whether the trial’s patients resemble this one, then decide with the patient', 'Wait for a perfect trial of 88-year-olds'],
          right: 2,
          why: 'Evidence has to be applied to the person in front of you. If the trial left out people like this patient, the result may not transfer. Weigh it with expertise and the patient’s goals.',
        },
      },
      {
        explain: {
          ask: 'In your own words, how would you decide whether to trust a new study that says a treatment works?',
          look: ['design', 'bias', 'absolute', 'patient'],
          model: 'I would check the design and whether it was randomized and blinded, look for bias and dropouts, find the absolute effect and its interval, see if it fits my patient, and compare it with other studies.',
        },
      },
      {
        code: {
          title: 'Appraise a headline',
          kind: 'write',
          prompt: 'A headline says: “Study shows a daily vitamin cuts cancer risk by 30%.” In 3 to 6 sentences, say what you would check before believing it: the design, the absolute numbers, and any bias.',
          starter: 'The headline sounds great, so people should start taking the vitamin.',
          tests: [
            { name: 'Between 3 and 6 sentences', sentences: [3, 6] },
            { name: 'Names the design (randomized, observational, cohort, trial)', uses: 'randomi[sz]ed|observational|cohort|trial|design', flags: 'i' },
            { name: 'Asks for the absolute risk or baseline', uses: 'absolute|baseline|how many|per 1,?000|per 100', flags: 'i' },
            { name: 'Mentions bias, a confounder or who paid', uses: 'bias|confound|funded|funding|dropout|sponsor', flags: 'i' },
            { name: 'Does not treat the headline as settled', lacks: 'definitely|for sure|is proven|must be true', flags: 'i' },
          ],
          hints: [
            'Start with the question: was this a randomized trial, or people simply asked about their habits?',
            'A 30% relative cut is meaningless without the baseline. How many people out of 1,000 get cancer without the vitamin?',
            'Add one source of bias or confounding, such as healthier people choosing vitamins, or who funded the study.',
          ],
          solution: 'First I would check the design: was this a randomized trial, or an observational study where vitamin takers may simply be healthier? Then I would look for the absolute numbers. A 30% relative cut could be from 10 in 1,000 to 7 in 1,000, or from 2 to 1.4. Finally I would check for bias, such as dropouts or who funded it.',
          review: 'Look for: the design named, absolute vs relative effect, a source of bias or confounding, and a cautious conclusion.',
          after: 'That is an appraisal in a paragraph. Use it on every claim that someone wants you to act on.',
        },
      },
      { say: 'That is the whole class. You read a paper, handled the numbers, judged their certainty and weighed them for a person. That is evidence-based practice.' },
    ],
    recap: [
      'Systematic reviews of good RCTs sit at the top of the ladder for treatment questions; case reports and opinion sit at the bottom.',
      'Look for selection, performance, attrition, publication and funding bias.',
      'Convert “cuts risk by X%” into absolute risk and NNT, and set benefit against harm; beware surrogate outcomes.',
      'Evidence-based practice joins the best evidence, clinical expertise and the patient’s values.',
    ],
    words: [
      { term: 'systematic review', means: 'a study that finds and judges all the research on a question by a set plan' },
      { term: 'meta-analysis', means: 'a statistical pooling of the results of several studies' },
      { term: 'bias', means: 'a systematic push in one direction that distorts a result' },
      { term: 'publication bias', means: 'the tendency for studies with positive results to be published more often' },
      { term: 'surrogate outcome', means: 'a lab or test result used in place of an outcome that matters to patients' },
      { term: 'evidence-based practice', means: 'joining the best evidence, clinical expertise and patient values in care' },
      { term: 'applicability', means: 'how well a study’s patients and setting match the patient in front of you' },
    ],
    homework: {
      deed: 'Appraise one health claim in a page, using this class',
      how: 'Pick a health claim you have heard (a supplement, a diet, a screening test). Find the best study or review on it. Write one page: design, PICO, absolute effect, bias risks and what you would tell a patient. About thirty minutes.',
      link: 'https://www.cochranelibrary.com/',
    },
  },
];

export const EXAM = [
  {
    ask: 'A study follows 3,000 people for years and compares heart attacks between those who eat nuts daily and those who do not. What kind of study is this?',
    replies: ['A cohort study', 'A randomized controlled trial', 'A case report', 'A cross-sectional survey'],
    right: 0,
    why: 'Researchers followed groups forward in time and did not assign the exposure. That is an observational cohort study, so confounding is a concern.',
  },
  {
    ask: 'Why does random assignment make a trial stronger than an observational study for showing cause?',
    replies: ['It makes the sample larger', 'It guarantees the drug works', 'It removes the need for a comparison group', 'It balances confounders, known and unknown, across the groups'],
    right: 3,
    why: 'Chance decides who gets the treatment, so the groups start out alike apart from the treatment. Size and results are separate matters.',
  },
  {
    ask: 'A test is positive in 45 of 50 people who have a disease. What is its sensitivity?',
    replies: ['5%', '45%', '50%', '90%'],
    right: 3,
    why: 'Sensitivity = true positives ÷ all who have the disease = 45 ÷ 50 = 90%.',
  },
  {
    ask: 'A test has 95% specificity. Out of 200 healthy people, about how many will it wrongly call positive?',
    replies: ['5', '10', '20', '190'],
    right: 1,
    why: 'A specificity of 95% means 5% of healthy people test positive: 5% of 200 is 10 false positives. The other 190 are cleared.',
  },
  {
    ask: 'Why is a positive result on a good screening test often a false alarm when the disease is very rare?',
    replies: ['The test stops working in rare diseases', 'Rare diseases cannot be tested', 'Healthy people greatly outnumber sick ones, so even a few false positives outnumber the true ones', 'Sensitivity falls to zero'],
    right: 2,
    why: 'A small false positive rate applied to a very large healthy group gives many false positives, while true positives come from a tiny sick group. PPV falls.',
  },
  {
    ask: 'Event risk is 8% on usual care and 6% on a new treatment. What is the number needed to treat?',
    replies: ['2', '25', '50', '75'],
    right: 2,
    why: 'ARR = 8% − 6% = 2 percentage points = 0.02. NNT = 1 ÷ 0.02 = 50.',
  },
  {
    ask: 'A trial reports a relative risk of 0.85 with a 95% confidence interval of 0.70 to 1.04. What is the fair reading?',
    replies: ['The data fit both a benefit and no effect; the result is unclear', 'The treatment clearly works', 'The treatment clearly harms', 'The p-value must be zero'],
    right: 0,
    why: 'The interval includes 1.0, which means no effect. The best estimate is a 15% reduction, but the data are compatible with no benefit or a small harm.',
  },
  {
    ask: 'A study reports p = 0.04. Which statement is correct?',
    replies: ['There is a 96% chance the treatment works', 'The effect must be large', 'If there were truly no effect, results this extreme would occur about 4% of the time', 'The study cannot be biased'],
    right: 2,
    why: 'A p-value assumes no effect and says how surprising the data would be. It is not the chance the finding is true, not a measure of size, and bias can still be present.',
  },
  {
    ask: 'Which change would make a study’s confidence interval narrower, other things equal?',
    replies: ['Studying fewer people', 'Studying more people', 'Using a more famous journal', 'Reporting a lower p-value only'],
    right: 1,
    why: 'A larger sample varies less from the truth, so the interval narrows. Margin shrinks with the square root of the sample, so four times the people halves it.',
  },
  {
    ask: 'A drug lowers a lab value in a short trial, but no trial has shown fewer deaths or strokes. What is this lab value called, and what is the caution?',
    replies: ['A confounder: it proves harm', 'A placebo: it should be ignored', 'A blinded result: it is the strongest evidence', 'A surrogate outcome: it may not mean patients do better'],
    right: 3,
    why: 'A surrogate outcome stands in for what patients care about. It sometimes predicts real outcomes and sometimes does not, so look for proof that real outcomes changed.',
  },
];
