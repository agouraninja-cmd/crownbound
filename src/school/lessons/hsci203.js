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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'hsci203-5',
    title: 'Worked 2x2 tables with fresh numbers',
    minutes: 13,
    goals: [
      'Build a 2x2 table from prevalence, sensitivity and specificity',
      'Find the predictive values and see how prevalence moves them',
      'Catch the usual slips before you trust a table',
    ],
    steps: [
      {
        say: 'Welcome to unit two: practice. In unit one you met the 2x2 table. Today you run it on new numbers until it feels like plain arithmetic.',
        board: {
          title: 'Unit 2 · Lesson 5: Tables Until They’re Easy',
          lines: [
            'Start from 1,000 people, never from percentages',
            'Prevalence gives the sick and the healthy',
            'Sensitivity and specificity fill the four cells',
            'Then read off what you were asked',
          ],
        },
      },
      { say: 'Here is the whole trick. Percentages are slippery, but people are not. “Twenty out of a thousand” is easier to hold than “two percent.”' },
      {
        say: 'Worked case. A screen for a condition: 2% of the group has it. The test catches 90% of the sick and clears 95% of the healthy. Build the table.',
        board: {
          title: 'Worked case: 1,000 people',
          lines: [
            'Sick: 2% of 1,000 = 20.   Healthy: 980',
            'Sensitivity 90%: true positives 18, false negatives 2',
            'Specificity 95%: true negatives 931, false positives 49',
            'Check: 18 + 2 + 931 + 49 = 1,000',
          ],
        },
      },
      { say: 'Now ask what a patient would ask: I tested positive, so how likely is it that I have it? That is the positive predictive value, the PPV.' },
      {
        say: 'Count the positives: 18 true plus 49 false is 67. Of those 67, 18 are sick. So the PPV is 18 over 67, about 27%.',
        board: {
          title: 'Reading the table',
          lines: [
            'PPV = TP ÷ (TP + FP) = 18 ÷ 67 ≈ 27%',
            'NPV = TN ÷ (TN + FN) = 931 ÷ 933 ≈ 99.8%',
            'A good test, a rare condition: most positives are false',
            'A negative here is very reassuring',
          ],
        },
      },
      { say: 'Sensitivity looks from the sick toward the test. PPV looks from the test result back toward the person. Same table, opposite directions.' },
      {
        check: {
          ask: 'Same test (sensitivity 90%, specificity 95%), but now 10% of the group is sick. Out of 1,000 people, about what is the PPV?',
          replies: ['About 67%', 'About 27%', 'About 90%', 'About 95%'],
          right: 0,
          why: 'Sick: 100, so 90 true positives. Healthy: 900, so 45 false positives. PPV = 90 ÷ 135 ≈ 67%. The test did not change; the group did.',
        },
      },
      { say: 'The test is identical, yet the PPV jumped from 27% to 67%. That is why a test that is useful in a clinic can mislead when used on a whole crowd.' },
      { say: 'Your turn. Same recipe: a thousand people, sick and healthy, four cells. Paper is fine. Take your time.' },
      {
        solve: {
          title: 'PPV on a fresh case',
          prompt: 'A test has sensitivity 80% and specificity 90%. In a group of 1,000 people, 5% have the condition. What is the PPV, as a percent?',
          answer: 29.6,
          tolerance: 0.3,
          unit: '%',
          hints: [
            'Sick: 5% of 1,000 = 50. Healthy: 950. Work out the true positives and the false positives.',
            'True positives = 80% of 50 = 40. False positives = 10% of 950 = 95.',
            'PPV = 40 ÷ (40 + 95).',
          ],
          solution: 'Sick 50, healthy 950. TP = 0.8 × 50 = 40. FP = 0.1 × 950 = 95. PPV = 40 ÷ 135 = 0.296, so about 29.6%.',
          after: 'Good. Most positives there are false alarms, even though the test looks decent.',
        },
      },
      {
        say: 'Now the mistakes people really make with tables. Learn their faces: you will see them in other people’s work and in your own.',
        board: {
          title: 'Five common slips',
          lines: [
            'Dividing by the wrong row or column',
            'Mixing up “percent sick” and “percent positive”',
            'Swapping false positives and false negatives',
            'Forgetting prevalence when judging a positive',
            'Calling the PPV “accuracy”',
          ],
        },
      },
      {
        check: {
          ask: 'A student finds “sensitivity” by dividing true positives by all the positive tests. What did she actually calculate?',
          replies: ['The specificity', 'The prevalence', 'The negative predictive value', 'The positive predictive value'],
          right: 3,
          why: 'TP ÷ all positives is the PPV. Sensitivity divides by everyone who is sick: TP ÷ (TP + FN).',
        },
      },
      {
        say: 'Check your own work with a few habits. The four cells must add back to the group, and the sick row must equal prevalence times the group.',
        board: {
          title: 'Check your own table',
          lines: [
            'Cells add to the group size',
            'Sick row = prevalence × group',
            'TP ÷ sick row equals the stated sensitivity',
            'Low prevalence: PPV well below sensitivity',
          ],
        },
      },
      {
        lab: {
          title: 'Rebuild a table from a report',
          at: 0,
          intro: 'Come to the demonstration table. A short report is open, with raw counts and no percentages. Let’s work back to the numbers that matter.',
          steps: [
            {
              do: 'Read the report',
              see: '“Of 200 people with the condition, 170 tested positive. Of 800 people without it, 760 tested negative.” You write 170 and 760 into the table.',
            },
            {
              do: 'Find the sensitivity',
              ask: 'Of the 200 sick people, 170 tested positive. What is the sensitivity?',
              replies: ['76%', '85%', '95%'],
              right: 1,
              why: '170 ÷ 200 = 0.85, or 85%. It divides by the sick row only.',
            },
            {
              do: 'Count the false positives',
              ask: 'Of the 800 healthy people, 760 tested negative. How many tested positive by mistake?',
              replies: ['760', '30', '40'],
              right: 2,
              why: '800 − 760 = 40 false positives. The specificity is 760 ÷ 800 = 95%.',
            },
            {
              do: 'Find the PPV',
              ask: 'Positives are 170 true plus 40 false. What is the PPV?',
              replies: ['About 95%', 'About 85%', 'About 81%'],
              right: 2,
              why: '170 ÷ 210 ≈ 0.81. One person in five was sick in this group, so a positive is fairly convincing.',
            },
          ],
          record: 'In your own words: why did the PPV here come out so much higher than in the 2% screening example?',
          after: 'Right. Here one person in five was sick. The more common the condition, the more a positive result means.',
        },
      },
      { say: 'Notice that you needed no new formula. Counts in, counts out, and a check at the end. That is real statistics at the bedside.' },
      {
        note: {
          prompt: 'Write your own three-step recipe for any test question: what you start from, what you fill in, what you check.',
          example: 'Start with 1,000 people. Fill in sick and healthy, then TP, FN, TN, FP. Check that the cells add to 1,000.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: the same practice with risk, ratios and the number needed to treat, where baseline risk changes everything.' },
    ],
    recap: [
      'Build the table from 1,000 people: prevalence splits sick from healthy, then sensitivity and specificity fill the cells.',
      'PPV = TP ÷ (TP + FP) changes with prevalence even when the test does not.',
      'Check that cells add to the group and that TP ÷ sick row matches the sensitivity.',
      'Dividing by the wrong row or column is the commonest slip.',
    ],
    words: [
      { term: 'natural frequencies', means: 'counts of people, like 18 out of 1,000, used in place of percentages' },
      { term: 'negative predictive value', means: 'the chance that a person with a negative test truly does not have the condition' },
      { term: 'false alarm', means: 'a positive test in a person who does not have the condition (a false positive)' },
      { term: 'screening', means: 'testing people who have no symptoms to find a condition early' },
    ],
    homework: {
      deed: 'Make and check a 2x2 table with made-up numbers',
      how: '1. Invent a test: choose a prevalence, a sensitivity and a specificity. 2. Build the table for 1,000 people on paper. 3. Find sensitivity, specificity, PPV and NPV. 4. Run the three checks from class. 5. Change the prevalence and redo only the PPV. Photograph the page. About 20 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'hsci203-6',
    title: 'Risk, ratios and NNT on fresh cases',
    minutes: 13,
    goals: [
      'Work ARR, RR, RRR and NNT from trial counts',
      'See how baseline risk changes who benefits',
      'Weigh a benefit against a harm with NNT and NNH',
    ],
    steps: [
      {
        say: 'Last time you practiced tests. Today you practice treatments: the risk numbers from unit one, on new trials, until you can do them in your head.',
        board: {
          title: 'Lesson 6: Risk Numbers Until They’re Sure',
          lines: [
            'Risk = events ÷ people',
            'ARR = control risk − treatment risk',
            'RR = treatment risk ÷ control risk',
            'NNT = 1 ÷ ARR',
          ],
        },
      },
      {
        say: 'Worked case. Of 1,000 people on usual care, 80 have a heart attack. Of 1,000 on the new drug, 60 do. Find every number.',
        board: {
          title: 'Worked case',
          lines: [
            'Control risk 80 ÷ 1,000 = 8%.  Drug risk 60 ÷ 1,000 = 6%',
            'ARR = 8% − 6% = 2 percentage points (0.02)',
            'RR = 6 ÷ 8 = 0.75.   RRR = 1 − 0.75 = 25%',
            'NNT = 1 ÷ 0.02 = 50',
          ],
        },
      },
      { say: 'Say it three ways. A quarter fewer attacks. Two fewer per hundred. Treat fifty people for the study’s length to prevent one attack.' },
      { say: 'Always give the time frame too. “Fifty treated” means fifty treated for as long as the trial followed people, perhaps five years.' },
      { say: 'Notice “percentage points.” The gap between 8% and 6% is 2 points, not 2%. Mixing the two is one of the most common errors in health news.' },
      {
        say: 'Now the idea that trips people up: baseline risk. The same relative reduction does very different amounts of good in different people.',
        board: {
          title: 'Same RRR, different baseline',
          lines: [
            'Drug cuts risk by 25% (RR 0.75)',
            'Baseline 20%: ARR = 5 points, NNT = 20',
            'Baseline 2%: ARR = 0.5 points, NNT = 200',
            'ARR = baseline risk × RRR',
          ],
        },
      },
      {
        check: {
          ask: 'A drug cuts risk by 25% (RR 0.75). A patient group has a baseline risk of 2%. What is the NNT?',
          replies: ['200', '4', '40', '25'],
          right: 0,
          why: 'ARR = 2% × 0.25 = 0.5 points, or 0.005. NNT = 1 ÷ 0.005 = 200. A big-sounding cut helps little when the baseline risk is small.',
        },
      },
      { say: 'Your turn. A fresh trial, counts only. Work the risks first, then the ARR, then the NNT.' },
      {
        solve: {
          title: 'NNT from raw counts',
          prompt: 'In a trial, 40 of 400 people on placebo had the event. 30 of 400 people on the drug had it. What is the NNT?',
          answer: 40,
          unit: 'people',
          hints: [
            'Placebo risk = 40 ÷ 400. Drug risk = 30 ÷ 400. Write both as decimals.',
            'Placebo risk 0.10, drug risk 0.075. ARR = 0.10 − 0.075.',
            'ARR = 0.025. NNT = 1 ÷ 0.025.',
          ],
          solution: 'Placebo risk 40 ÷ 400 = 0.10. Drug risk 30 ÷ 400 = 0.075. ARR = 0.025. NNT = 1 ÷ 0.025 = 40.',
          after: 'Yes. Forty people treated for the length of the trial to prevent one event.',
        },
      },
      { say: 'Round the NNT up, because you cannot treat a fraction of a person. A computed 33.3 is reported as 34.' },
      { say: 'Treatments also do harm. The same arithmetic gives the number needed to harm, NNH: one over the absolute risk increase.' },
      {
        say: 'Example: bleeding happens in 1% on placebo and 3% on the drug. The increase is 2 points, so the NNH is 50. Now weigh it against the NNT.',
        board: {
          title: 'Benefit against harm',
          lines: [
            'NNT 25 to prevent one stroke',
            'NNH 50 to cause one serious bleed',
            'Per 100 treated: 4 strokes avoided, 2 bleeds caused',
            'Are the events equally serious? Judgment, not arithmetic',
          ],
        },
      },
      {
        check: {
          ask: 'A drug raises a side effect from 2% to 6%. What is the NNH?',
          replies: ['4', '50', '33', '25'],
          right: 3,
          why: 'The absolute increase is 6% − 2% = 4 points, or 0.04. NNH = 1 ÷ 0.04 = 25. One extra side effect for every 25 people treated.',
        },
      },
      {
        say: 'Mistakes to catch: dividing control by treatment for RR, using 4 instead of 0.04 in the NNT, and quoting a ratio with no baseline.',
        board: {
          title: 'Check your own numbers',
          lines: [
            'RR below 1 means fewer events in the treated group',
            'NNT is a whole number of people; round up',
            'Convert percent to decimal before 1 ÷ ARR',
            'Always ask: what was the baseline, and over how long?',
          ],
        },
      },
      {
        lab: {
          title: 'One drug, two patients',
          at: 0,
          intro: 'Come to the demonstration table. A drug cuts the risk of a heart attack by 30% over five years. Two people are described. Let’s see who it helps more.',
          steps: [
            {
              do: 'Read patient A',
              see: 'Patient A has a five-year baseline risk of 1%. Patient B has a five-year baseline risk of 20%. The drug’s RRR is 30% for both.',
            },
            {
              do: 'Work patient A',
              ask: 'Patient A: ARR = 1% × 0.30 = 0.3 points. About what is the NNT?',
              replies: ['3', '33', '333'],
              right: 2,
              why: '1 ÷ 0.003 ≈ 333 (334 if you round up). Treat about 333 low-risk people for five years to prevent one heart attack.',
            },
            {
              do: 'Work patient B',
              ask: 'Patient B: ARR = 20% × 0.30 = 6 points. About what is the NNT?',
              replies: ['17', '6', '170'],
              right: 0,
              why: '1 ÷ 0.06 ≈ 16.7, which rounds up to 17. The same drug helps B about twenty times more than A.',
            },
          ],
          record: 'In your own words: why does a doctor need the patient’s baseline risk, not only the drug’s RRR?',
          after: 'Exactly. Relative reduction is a property of the drug. Absolute benefit depends on the person.',
        },
      },
      {
        explain: {
          ask: 'A news story says a drug “cuts your risk by 30%.” What two questions would you ask before deciding it matters to you?',
          look: ['baseline', 'absolute', 'how long', 'harm'],
          model: 'I would ask what the baseline risk is, since a 30% cut of a tiny risk is tiny in absolute terms. I would also ask over what time and what harms it causes.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: intervals and p-values on fresh cases, and what they can and cannot tell you.' },
    ],
    recap: [
      'Work risks from counts, then ARR, RR, RRR and NNT = 1 ÷ ARR.',
      'ARR = baseline risk × RRR, so the same drug helps high-risk people more.',
      'NNH is 1 ÷ the absolute risk increase; weigh it against the NNT.',
      'Convert percent to decimal, round NNT up, and always ask for baseline and time.',
    ],
    words: [
      { term: 'baseline risk', means: 'the chance of the event without the treatment, in the group in question' },
      { term: 'percentage points', means: 'the difference between two percentages, such as 8% to 6% is 2 points' },
      { term: 'number needed to harm', means: 'how many people must be treated for one to be harmed: 1 ÷ absolute risk increase' },
      { term: 'absolute risk increase', means: 'the risk in the treated group minus the risk in the control group, for a harm' },
    ],
    homework: {
      deed: 'Turn one trial’s counts into ARR, RR and NNT',
      how: '1. Find a trial abstract that gives event counts for each group (search PubMed for “randomized controlled trial” plus a topic you like). 2. Compute both risks, ARR, RR, RRR and NNT by hand. 3. Note the follow-up time. 4. Write one sentence in plain words. 5. Compare with the abstract’s own numbers. About 25 minutes.',
      link: 'https://pubmed.ncbi.nlm.nih.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'hsci203-7',
    title: 'Intervals and p-values on fresh cases',
    minutes: 13,
    goals: [
      'Compute a margin of error and a 95% interval for a proportion',
      'Read an interval for a ratio and say what it rules out',
      'Avoid the usual p-value misreadings',
    ],
    steps: [
      {
        say: 'Today is practice with uncertainty. Every study number is an estimate; the interval says how far off it could be. You compute one and read several.',
        board: {
          title: 'Lesson 7: Uncertainty in Practice',
          lines: [
            'Margin ≈ 1.96 × √( p(1−p) ÷ n ) for a proportion',
            'A ratio’s interval that includes 1: no clear effect',
            'p-value: how surprising the data are if nothing is going on',
            'Size matters as much as p',
          ],
        },
      },
      {
        say: 'Worked case. In a sample of 400 patients, 30% improved. The standard error is the square root of 0.3 times 0.7 over 400, about 0.023.',
        board: {
          title: 'Worked case: 30% of 400',
          lines: [
            'SE = √(0.3 × 0.7 ÷ 400) = √0.000525 ≈ 0.023',
            'Margin = 1.96 × 0.023 ≈ 0.045, or 4.5 points',
            '95% CI: 30% ± 4.5 = 25.5% to 34.5%',
            'Plain words: the true rate is probably in that range',
          ],
        },
      },
      { say: 'This is the textbook method for a proportion, and it works best when the sample is fairly large and the percentage is not near 0 or 100.' },
      { say: 'Your turn. Same recipe, new numbers. Work the standard error first, then the margin. A calculator is fine.' },
      {
        solve: {
          title: 'Margin of error',
          prompt: 'In a sample of 300 patients, 25% improved. Using 1.96 × √(p(1 − p) ÷ n), what is the margin of error, in percentage points?',
          answer: 4.9,
          tolerance: 0.1,
          unit: 'points',
          hints: [
            'p = 0.25, so p(1 − p) = 0.25 × 0.75 = 0.1875. Divide by 300.',
            '0.1875 ÷ 300 = 0.000625. Its square root is 0.025.',
            'Margin = 1.96 × 0.025 = 0.049.',
          ],
          solution: 'p(1 − p) = 0.25 × 0.75 = 0.1875. ÷ 300 = 0.000625. √ = 0.025. × 1.96 = 0.049, so 4.9 percentage points.',
          after: 'Good. So 25% ± 4.9 points: about 20% to 30%.',
        },
      },
      { say: 'Look at what the formula says. The margin depends on the sample size under a square root, so precision is expensive to buy.' },
      {
        check: {
          ask: 'The same 25% result comes from a sample of 1,200 instead of 300 (four times larger). What happens to the margin of error?',
          replies: ['It stays the same', 'It quarters', 'It doubles', 'It halves'],
          right: 3,
          why: 'The sample size sits under a square root. Four times the people halves the margin: from 4.9 points to about 2.4.',
        },
      },
      {
        say: 'Now ratios. A trial reports a relative risk of 0.80 with a 95% interval of 0.60 to 1.05. The interval includes 1, the value for “no difference.”',
        board: {
          title: 'Reading a ratio’s interval',
          lines: [
            'RR 0.80 (0.60 to 1.05): includes 1',
            'Compatible with a benefit, no effect or a small harm',
            'RR 0.80 (0.70 to 0.92): excludes 1',
            'Compatible with a benefit; how big is the open question',
          ],
        },
      },
      { say: 'Read both ends of the interval, not just the middle. The middle is the best single guess, but the ends are values the data cannot rule out.' },
      { say: 'An interval for a ratio is read against 1, not against 0, because a ratio of 1 means the two groups did equally well.' },
      {
        say: 'Now the p-value, and its three most common misreadings. p equals 0.03 does not mean a 3% chance the drug fails, or a 97% chance it works.',
        board: {
          title: 'What a p-value is and is not',
          lines: [
            'Is: chance of data this extreme if there were no true effect',
            'Not: the chance the result is a fluke',
            'Not: the size or importance of the effect',
            'p above 0.05 does not prove no effect',
          ],
        },
      },
      {
        check: {
          ask: 'A huge trial finds blood pressure 0.2 mmHg lower on a drug, p < 0.001. What is the best reading?',
          replies: ['Clearly unlikely to be chance, but too small to matter clinically', 'The drug works wonderfully', 'The result must be a mistake', 'The drug has no effect'],
          right: 0,
          why: 'A very large sample can make a tiny difference statistically significant. Statistical significance is not clinical importance; ask how big the effect is.',
        },
      },
      {
        say: 'One more trap: many comparisons. Test ten outcomes at the 0.05 level when nothing is going on, and about 40% of the time one looks “significant.”',
        board: {
          title: 'Many tests, one lucky result',
          lines: [
            'One test at 0.05: 5% chance of a false alarm',
            'Chance of no false alarm in n tests = 0.95ⁿ',
            'Ten tests: 0.95¹⁰ ≈ 0.60, so about 40% at least one',
            'Ask: was this the planned main outcome?',
          ],
        },
      },
      {
        solve: {
          title: 'Many tests',
          prompt: 'A team tests 10 unrelated outcomes, each at the 0.05 level, and nothing is truly going on. About what percent chance is there that at least one looks significant?',
          answer: 40,
          tolerance: 1,
          unit: '%',
          hints: [
            'The chance that one test raises no false alarm is 0.95.',
            'For ten tests, multiply: 0.95 to the power of 10, about 0.60.',
            'At least one false alarm = 1 − 0.60.',
          ],
          solution: 'No false alarm in one test: 0.95. In ten: 0.95¹⁰ ≈ 0.599. At least one: 1 − 0.599 ≈ 0.401, so about 40%.',
          after: 'That is why a single surprising result among many outcomes deserves suspicion.',
        },
      },
      { say: 'Let’s put all of this to work on three real-looking results. Read the interval first, then the p-value, then the size of the effect.' },
      {
        lab: {
          title: 'Read three results',
          at: 0,
          intro: 'Come to the demonstration table. Three trial lines lie open. For each, tell me what the interval and the p-value let you say.',
          steps: [
            {
              do: 'Read result one',
              see: 'Trial A: relative risk 0.85, 95% CI 0.70 to 1.04, p = 0.11. The abstract says the treatment “did not work.”',
            },
            {
              do: 'Judge the claim',
              ask: 'What is the fairest reading of Trial A?',
              replies: ['It proved the treatment is useless', 'It could not rule out a modest benefit or no effect', 'It proved the treatment works'],
              right: 1,
              why: 'The interval runs from a 30% reduction to a 4% increase. The trial is inconclusive, not proof of no effect.',
            },
            {
              do: 'Read result two',
              see: 'Trial B: relative risk 0.60, 95% CI 0.45 to 0.80, p = 0.0004, with 2,000 people per group.',
            },
            {
              do: 'Judge the claim',
              ask: 'What does Trial B’s interval say?',
              replies: ['A benefit is likely and the whole interval is below 1', 'The effect is certain to be exactly 40%', 'The result is probably chance'],
              right: 0,
              why: 'The whole interval is below 1, so no effect is unlikely. The estimate of 40% is a best guess with a range of about 20% to 55%.',
            },
          ],
          record: 'In your own words: why is “not significant” different from “no effect”?',
          after: 'Right. Absence of evidence is not evidence of absence, especially in a small trial.',
        },
      },
      {
        note: {
          prompt: 'Write one sentence in plain words that correctly states what a p-value of 0.03 means.',
          example: 'If there were really no effect, data this extreme would turn up about 3 times in 100 studies.',
        },
      },
      { say: 'Remember the order: the estimate, its interval, then the p-value. A good reader never starts with the p-value alone.' },
      { pause: PAUSE },
      { say: 'Next time: bias and confounding in short cases, and a checklist for weak evidence.' },
    ],
    recap: [
      'Margin ≈ 1.96 × √(p(1−p)÷n); four times the sample halves it.',
      'For a ratio, check whether the interval includes 1 and read both ends.',
      'A p-value is not the chance of a fluke and says nothing of effect size.',
      'Many tests make a lucky “significant” result likely; ask what was planned.',
    ],
    words: [
      { term: 'standard error', means: 'a measure of how much an estimate would vary from sample to sample' },
      { term: 'margin of error', means: 'about 1.96 standard errors: the plus-or-minus around an estimate' },
      { term: 'clinical significance', means: 'whether an effect is large enough to matter to patients' },
      { term: 'multiple comparisons', means: 'testing many outcomes, which raises the chance of a false alarm' },
    ],
    homework: {
      deed: 'Compute one interval and read one ratio’s interval',
      how: '1. Invent a sample: n = 500 with 40% improved. Compute the margin and the 95% interval by hand. 2. Then redo it with n = 2,000. 3. Find one real abstract with a relative risk or hazard ratio and a 95% CI; write whether it includes 1 and one sentence on what it rules out. Save both on one page. About 25 minutes.',
      link: 'https://pubmed.ncbi.nlm.nih.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'hsci203-8',
    title: 'Bias, confounding and weak evidence',
    minutes: 13,
    goals: [
      'Name the common biases in a short study description',
      'Spot a confounder and say how it could distort a result',
      'Run a five-question check on any study before trusting it',
    ],
    steps: [
      {
        say: 'Statistics tell you how precise a number is. They do not tell you whether it is the right number. For that you hunt for bias, and today you practice.',
        board: {
          title: 'Lesson 8: Hunting for Bias',
          lines: [
            'Bias: a systematic push in one direction',
            'Confounding: a third factor muddles cause and effect',
            'Chance is random; bias is not fixed by a bigger sample',
            'Ask five questions of every study',
          ],
        },
      },
      { say: 'Here is the key difference. A bigger sample shrinks chance. It does nothing to bias. A million biased people give you a precise wrong answer.' },
      {
        say: 'Meet the usual suspects. Selection bias: the people studied differ from the people you care about. Recall bias: sick people remember differently.',
        board: {
          title: 'The usual suspects',
          lines: [
            'Selection bias: who got in, and who was left out',
            'Recall bias: memories shaped by the outcome',
            'Healthy-user bias: careful people do everything better',
            'Attrition bias: dropouts differ from stayers',
            'Publication bias: only good results get printed',
          ],
        },
      },
      {
        check: {
          ask: 'People who take vitamins have fewer heart attacks, but they also exercise more and smoke less. What is the problem?',
          replies: ['Recall bias', 'Publication bias', 'Confounding by lifestyle', 'Too small a sample'],
          right: 2,
          why: 'Lifestyle is tied to both vitamin use and heart attacks, so it can create or hide an apparent effect. Randomization is what balances it, on average, even for things nobody measured.',
        },
      },
      { say: 'Confounding is the biggest worry in observational studies, because nobody assigned the exposure. People chose it, and people differ.' },
      { say: 'When you suspect confounding, ask which way it pushes. If the confounder makes the treatment look better, the true effect may be smaller, or nothing.' },
      {
        say: 'Now attrition, with numbers. A trial starts with 100 people per group. Dropouts change the answer, and how they are counted decides the result.',
        board: {
          title: 'Counting dropouts',
          lines: [
            'Drug: 100 randomized, 30 stopped (side effects), 70 stayed',
            'Of the 70, 35 improved. Of 100 on placebo, 45 improved',
            'Completers only: 35 ÷ 70 = 50% vs 45%',
            'Everyone randomized (intention to treat): 35 ÷ 100 = 35% vs 45%',
          ],
        },
      },
      { say: 'Attrition matters when many leave, or when they leave for different reasons in the two groups. Always find the flow of people.' },
      { say: 'Same trial, opposite stories. Counting everyone randomized keeps groups honest. Here dropouts count as not improved, a simple stand-in.' },
      {
        solve: {
          title: 'Intention to treat',
          prompt: 'A trial randomizes 200 people to a drug. 50 stop taking it. Of the 150 who stay, 90 improve. Counting everyone randomized (intention to treat), what percent improved?',
          answer: 45,
          unit: '%',
          hints: [
            'Intention to treat keeps all 200 in the denominator.',
            'Only 90 are known to have improved; the dropouts count as not improved.',
            'Percent = 90 ÷ 200.',
          ],
          solution: 'Intention to treat divides by everyone randomized: 200. Improved: 90. 90 ÷ 200 = 0.45, or 45%. Counting only completers would give 90 ÷ 150 = 60%.',
          after: 'Yes. The completers-only number would flatter the drug by fifteen points.',
        },
      },
      {
        check: {
          ask: 'A paper reports only the outcomes that came out significant, and leaves out three it also measured. What worry does that raise?',
          replies: ['Attrition bias', 'Selective reporting of results', 'Recall bias', 'Healthy-user bias'],
          right: 1,
          why: 'Reporting only the favorable outcomes hides the rest. A good trial registers its main outcome in advance so readers can check it was reported.',
        },
      },
      {
        say: 'Also check the outcome. A surrogate outcome, like a lab value, is not what patients live by: a better lab value may not mean fewer heart attacks.',
        board: {
          title: 'Five questions for any study',
          lines: [
            'Who was studied, and are they like my patients?',
            'How were people assigned, and who knew?',
            'Who dropped out, and how were they counted?',
            'Was the outcome one patients care about?',
            'Who paid, and was the main outcome registered?',
          ],
        },
      },
      { say: 'Let’s practice naming biases in short stories. Naming the problem is the first step to knowing how much it matters.' },
      {
        lab: {
          title: 'Name the bias',
          at: 0,
          intro: 'Come to the demonstration table. Three short vignettes lie open. For each, name what could be going wrong.',
          steps: [
            {
              do: 'Read vignette one',
              see: 'A survey of patients in one clinic’s waiting room finds most are happy with their care. Those who left the clinic are not in it.',
            },
            {
              do: 'Name the problem',
              ask: 'What is the main threat to this survey’s conclusion?',
              replies: ['Selection bias: unhappy people are missing', 'Recall bias', 'Too many outcomes tested'],
              right: 0,
              why: 'The people who left, perhaps unhappily, are not in the sample, so the picture is rosier than the truth.',
            },
            {
              do: 'Read vignette two',
              see: 'A case-control study asks mothers of babies with a defect, and mothers of healthy babies, what they ate in pregnancy. Mothers of affected babies search their memories harder.',
            },
            {
              do: 'Name the problem',
              ask: 'What is the main threat here?',
              replies: ['Publication bias', 'Recall bias', 'Attrition bias'],
              right: 1,
              why: 'Mothers of affected babies may recall and report exposures differently. That is recall bias, a classic problem of case-control studies.',
            },
          ],
          record: 'In your own words: which of these biases would a randomized trial remove, and which would it not?',
          after: 'Randomization defeats confounding, but selection, attrition and reporting problems can still creep into a trial.',
        },
      },
      {
        explain: {
          ask: 'A friend sends a story: “People who drink red wine live longer.” In your own words, what would you check before believing it?',
          look: ['confound', 'healthy', 'randomized', 'design'],
          model: 'I would ask what kind of study it was. If it was observational, wine drinkers may differ in income, diet and health habits, so confounding could explain it. A randomized trial would be stronger evidence.',
        },
      },
      { say: 'Run the five questions on every study you meet. Most weak studies fail one of them in the first two minutes.' },
      { pause: PAUSE },
      { say: 'That ends practice. In unit three you leave the classroom: how people paid to read evidence actually do it at work.' },
    ],
    recap: [
      'A bigger sample cures chance, never bias.',
      'Know the suspects: selection, recall, healthy-user, attrition, publication, selective reporting.',
      'Count everyone you randomized (intention to treat) to keep dropouts honest.',
      'Ask five questions: who, how assigned, who dropped out, which outcome, who paid.',
    ],
    words: [
      { term: 'selection bias', means: 'a flaw from who is chosen for, or lost from, a study' },
      { term: 'recall bias', means: 'a flaw from sick and healthy people remembering the past differently' },
      { term: 'surrogate outcome', means: 'a lab or test measure used in place of an outcome patients feel, such as cholesterol for heart attacks' },
      { term: 'publication bias', means: 'the tendency for studies with exciting results to be printed more often' },
      { term: 'attrition', means: 'people leaving a study before it ends' },
    ],
    homework: {
      deed: 'Find the biases in one real study and rate it',
      how: '1. Pick one study from a health news story (PubMed or the story usually links it). 2. Read the abstract and the Methods if you can get them. 3. Answer the five questions from class in two lines each. 4. Name one bias or confounder you suspect and which way it pushes. 5. Rate your trust: low, medium or high. Keep the page. About 30 minutes.',
      link: 'https://pubmed.ncbi.nlm.nih.gov/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'hsci203-9',
    title: 'From a ward question to a PubMed search',
    minutes: 13,
    goals: [
      'Turn a workplace question into PICO and a search string',
      'Use AND, OR and filters to find trials and reviews in PubMed',
      'Report what you searched and found to a manager',
    ],
    steps: [
      {
        say: 'Welcome to unit three: on the job. Today’s case. Dana, a nurse manager on a surgical ward, asks you a question and wants an answer by Friday.',
        board: {
          title: 'Unit 3 · Lesson 9: The Ward Question',
          lines: [
            'Dana asks: does daily chlorhexidine bathing lower',
            'bloodstream infections in intensive care patients?',
            'Your job: find the best evidence, fast, and say how',
            'Tools: PICO, PubMed, filters, a short note back',
          ],
        },
      },
      { say: 'Notice she did not hand you a paper. She handed you a question. Most evidence work starts there, and a vague question gets you a vague pile of papers.' },
      {
        say: 'First, sharpen it with PICO from unit one. Who are the patients, what is done, compared with what, and what outcome counts?',
        board: {
          title: 'Dana’s question as PICO',
          lines: [
            'P: adults in an intensive care unit',
            'I: daily chlorhexidine bathing',
            'C: ordinary soap-and-water bathing',
            'O: bloodstream infections',
          ],
        },
      },
      { say: 'Next, turn each part into search words. One idea has many names, so list synonyms: “bloodstream infection,” “bacteremia,” “sepsis.”' },
      {
        say: 'In PubMed, join synonyms with OR and join different ideas with AND. Write the operators in capitals. Use quotes around phrases.',
        board: {
          title: 'A search string',
          lines: [
            '"chlorhexidine"',
            'AND ("bloodstream infection" OR bacteremia OR sepsis)',
            'AND ("intensive care" OR "critical care")',
            'OR widens a search. AND narrows it.',
          ],
        },
      },
      {
        check: {
          ask: 'Your search returns 40,000 papers. Which change is most likely to narrow it?',
          replies: ['Add another idea joined with AND', 'Add more synonyms joined with OR', 'Remove the quotation marks', 'Search for one word only'],
          right: 0,
          why: 'AND requires a paper to match every idea, so each AND shrinks the list. OR and fewer quotes widen it.',
        },
      },
      { say: 'Now use filters. After you search, the sidebar lets you limit by article type, such as randomized controlled trial or systematic review, and by date.' },
      {
        say: 'Where to look matters too. PubMed indexes abstracts for free, Cochrane holds systematic reviews, and ClinicalTrials.gov lists registered trials.',
        board: {
          title: 'Where evidence lives',
          lines: [
            'PubMed: free index of abstracts (pubmed.ncbi.nlm.nih.gov)',
            'PubMed Central: some free full text',
            'Cochrane Library: systematic reviews',
            'ClinicalTrials.gov: registered trials, even unfinished',
            'Your library: full text through interlibrary loan',
          ],
        },
      },
      { say: 'Start at the top of the evidence ladder. A good systematic review has already searched and appraised the trials. Find one first, then read its trials.' },
      {
        check: {
          ask: 'For Dana’s treatment question, which kind of paper should you look for first?',
          replies: ['A single case report', 'A news article about hospitals', 'A manufacturer’s brochure', 'A recent systematic review of trials'],
          right: 3,
          why: 'A systematic review gathers and appraises many trials, so it sits near the top for treatment questions. A case report, news story or brochure cannot answer it.',
        },
      },
      { say: 'Be careful with abstracts. The authors write them, and they can lean favorable. Use one to decide whether to read on, then read Methods.' },
      { say: 'Keep a record: the date, the database, the exact string and how many results. If Dana asks how you know, you can repeat the search.' },
      { say: 'Also note what you did not find. “I found no trial in ICU adults” is a real answer. Never leave out a result because you dislike it.' },
      {
        note: {
          prompt: 'In your own words: why do you join synonyms with OR but different ideas with AND?',
          example: 'Synonyms mean the same idea, so any one should count (OR). Different ideas must all be present, so I need AND.',
        },
      },
      {
        code: {
          title: 'Reply to Dana',
          kind: 'write',
          prompt: 'Write your note back to Dana in 70 to 150 words. Give the question as PICO, your PubMed search string using AND and OR, and say you will start with a systematic review.',
          starter: 'Hi Dana, I will look into this and get back to you.',
          tests: [
            { name: 'Between 70 and 150 words', words: [70, 150] },
            { name: 'Uses AND in a search string', uses: '\\bAND\\b' },
            { name: 'Uses OR in a search string', uses: '\\bOR\\b' },
            { name: 'Names chlorhexidine', uses: 'chlorhexidine', flags: 'i' },
            { name: 'Mentions a systematic review', uses: 'systematic review', flags: 'i' },
            { name: 'Gives the PICO', uses: 'PICO|patients|population', flags: 'i' },
          ],
          hints: [
            'Open with the question in your own words, then list who, what, compared with what, and the outcome.',
            'Write the search on its own line: "chlorhexidine" AND ("bloodstream infection" OR bacteremia) AND ("intensive care" OR "critical care").',
            'Close with what you will do next and when you will report back.',
          ],
          solution: 'Hi Dana, here is how I will answer your question. In PICO terms: patients are adults in intensive care, the intervention is daily chlorhexidine bathing, the comparison is soap-and-water bathing, and the outcome is bloodstream infections. My PubMed search is: "chlorhexidine" AND ("bloodstream infection" OR bacteremia OR sepsis) AND ("intensive care" OR "critical care"). I will filter for randomized trials and start with a systematic review, then read the Methods of the trials it relies on. I will send you a short summary and my search record by Friday.',
          review: 'A good reply states the question as PICO, shows a search string that joins synonyms with OR and ideas with AND, says it will start with a systematic review, and promises a clear next step and a date.',
          after: 'That is a note a manager can use: the question, the method and the plan, in one short message.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time Dana brings you an actual trial and asks whether she can trust it. You will use a checklist.' },
    ],
    recap: [
      'Turn the question into PICO, then list synonyms for each part.',
      'Join synonyms with OR and different ideas with AND; filters narrow by design and date.',
      'Look first for a systematic review; read Methods, not only the abstract.',
      'Record the date, database and exact search, and report what you did not find.',
    ],
    words: [
      { term: 'Boolean operators', means: 'the words AND, OR and NOT that combine search terms' },
      { term: 'systematic review', means: 'a review that searches for and appraises all the studies on a question by stated methods' },
      { term: 'filter', means: 'a search limit such as article type or date range' },
      { term: 'ClinicalTrials.gov', means: 'a free U.S. registry of clinical trials, including ongoing ones' },
    ],
    homework: {
      deed: 'Write a PICO and run a real PubMed search',
      how: '1. Choose a health question that matters to you (not about treating anyone). 2. Write it as PICO. 3. List synonyms and build a search string with AND and OR. 4. Run it in PubMed and apply the systematic review or randomized trial filter. 5. Save the string, the date, the result count and the links to your top three papers in a note. About 30 minutes.',
      link: 'https://pubmed.ncbi.nlm.nih.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'hsci203-10',
    title: 'Appraising a trial with a checklist',
    minutes: 14,
    goals: [
      'Walk a trial through an appraisal checklist, question by question',
      'Spot red flags: registration mismatch, dropouts and funding',
      'Report your appraisal to a manager in a short email',
    ],
    steps: [
      {
        say: 'Today’s case. A sales representative leaves a brochure for a new wound dressing, citing one trial. Your manager asks: should we take this seriously?',
        board: {
          title: 'Lesson 10: Appraising a Trial',
          lines: [
            'The claim: faster healing with the new dressing',
            'The paper: one randomized trial, 300 patients',
            'Your tools: a checklist, the registry, the flow diagram',
            'Your product: a short email with a verdict',
          ],
        },
      },
      { say: 'You do not need a statistician. You need a checklist and the habit of reading the Methods. People paid to appraise evidence use exactly that.' },
      {
        say: 'Three real tools. CONSORT sets how trials are reported, with a flow diagram of every person. CASP has free checklists. Cochrane has a bias tool.',
        board: {
          title: 'The appraiser’s kit',
          lines: [
            'CONSORT flow diagram: who entered, left and was analyzed',
            'ClinicalTrials.gov: what was planned, in advance',
            'CASP checklists: free, question by question',
            'Cochrane risk of bias: random sequence, concealment, blinding',
          ],
        },
      },
      { say: 'Now the questions. Was assignment truly random? Was it concealed, so the staff could not steer a patient into a group? Who was blinded?' },
      {
        say: 'Then: were all the people accounted for? Was the main outcome the one registered before the trial began? And who paid for it?',
        board: {
          title: 'Appraisal checklist',
          lines: [
            'Random sequence? Allocation concealed?',
            'Who was blinded: patients, staff, assessors?',
            'Everyone accounted for, and analyzed as randomized?',
            'Main outcome the same as the registered one?',
            'Who funded it, and what ties do the authors have?',
          ],
        },
      },
      {
        check: {
          ask: 'Staff enrolling patients can see the next group assignment on a posted list. What is the problem?',
          replies: ['No problem: the sample is large', 'Recall bias', 'Concealment of allocation has failed', 'It violates the p-value rule'],
          right: 2,
          why: 'If staff can see the next assignment they can steer patients, which breaks randomization. Concealment keeps the sequence hidden until each patient is enrolled.',
        },
      },
      { say: 'A checklist is only useful if you answer it from the paper itself. Not from the brochure, the press release or the abstract’s summary.' },
      {
        lab: {
          title: 'Appraise the dressing trial',
          at: 0,
          intro: 'Come to the demonstration table. The dressing trial is open. Let’s go down the checklist, with the registry entry beside it.',
          steps: [
            {
              do: 'Check the randomization',
              see: 'Methods: “A computer-generated sequence was held centrally; clinics phoned for each assignment.” That is sound random sequence and concealed allocation.',
            },
            {
              do: 'Check the blinding',
              ask: 'A dressing is visible, so patients and nurses knew which they had. What could still be blinded?',
              replies: ['The person judging healing from photographs', 'The dressing’s color', 'Nothing can be blinded'],
              right: 0,
              why: 'Even when treatment cannot be hidden, the outcome assessor can be blinded, for example by judging photographs without knowing the group.',
            },
            {
              do: 'Read the flow diagram',
              see: 'Randomized 150 per group. Lost to follow-up: 20 in the new-dressing group and 10 in standard care. Both groups are analyzed as randomized, with those lost counted as not healed.',
            },
            {
              do: 'Compare with the registry',
              see: 'The registry lists the main outcome as “healed at 8 weeks.” The paper’s headline outcome is “healed at 4 weeks,” which looks better. The paper’s funding line names the manufacturer.',
            },
            {
              do: 'Judge the red flag',
              ask: 'What is the biggest worry from the registry entry?',
              replies: ['The outcome was switched after the fact', 'The sample is too large', 'The dressing is expensive'],
              right: 0,
              why: 'Reporting a different main outcome than the one registered suggests the authors picked the best-looking result. That is selective reporting.',
            },
          ],
          record: 'In your own words: list the two strengths and the two weaknesses you found in this trial.',
          after: 'Good appraisal is balanced: sound randomization is a real strength, and a switched outcome plus company funding are real reasons for caution.',
        },
      },
      { say: 'Notice what that appraisal gave you: strengths and weaknesses side by side. Real appraisals are rarely “all good” or “all bad.”' },
      { say: 'Funding is not proof of bias, but it is a reason to look harder. Company-funded trials tend to favor the product, so check the registry.' },
      { say: 'Now look at size. Even a sound trial is only useful if the effect is big enough to matter. Use the numbers from the paper.' },
      {
        solve: {
          title: 'Size of the effect',
          prompt: 'In the dressing trial, 90 of 150 healed at 4 weeks with the new dressing, and 75 of 150 healed with standard care. How many patients must use the new dressing for one extra to heal?',
          answer: 10,
          unit: 'patients',
          hints: [
            'Healing rate new = 90 ÷ 150. Standard = 75 ÷ 150.',
            'New 0.60, standard 0.50. The difference is 0.10.',
            'Number needed to treat = 1 ÷ 0.10.',
          ],
          solution: 'New dressing: 90 ÷ 150 = 0.60. Standard: 75 ÷ 150 = 0.50. Difference 0.10. NNT = 1 ÷ 0.10 = 10.',
          after: 'Ten patients for one extra healed, at 4 weeks. Useful, but only if the result holds at the registered 8 weeks.',
        },
      },
      {
        check: {
          ask: 'In the flow diagram, 20 people left the new-dressing group and 10 left standard care. Why should you care?',
          replies: ['Unequal dropouts can hint at a side effect or biased analysis', 'It proves the dressing is harmful', 'Dropouts never matter in a randomized trial', 'It makes the p-value invalid'],
          right: 0,
          why: 'Unequal losses between groups may signal a problem with the treatment or with how people were analyzed. It does not prove harm, but it is worth asking why.',
        },
      },
      {
        say: 'Now tell your manager. A good appraisal email gives a verdict first, then the reasons, then the next step. Keep it to a few sentences.',
        board: {
          title: 'The appraisal email',
          lines: [
            'Verdict: promising, but not enough to switch yet',
            'Strengths: sound randomization, concealed allocation',
            'Concerns: switched outcome, unequal dropouts, funding',
            'Next step: ask the company for the registered 8-week result',
          ],
        },
      },
      { say: 'Say what you know and what you do not. “Not enough to switch yet” is a decision your manager can act on. Do not bury it in statistics.' },
      {
        note: {
          prompt: 'In your own words: why is a switched main outcome a bigger worry than a small sample?',
          example: 'A switched outcome suggests the authors picked the result that looked best, so the headline may be luck chosen after the fact.',
        },
      },
      {
        code: {
          title: 'Email your manager',
          kind: 'write',
          prompt: 'Write a 70 to 150 word email to your manager giving your verdict on the dressing trial. Name the registry mismatch, the manufacturer funding and a next step.',
          starter: 'The trial looks fine to me.',
          tests: [
            { name: 'Between 70 and 150 words', words: [70, 150] },
            { name: 'Mentions the registry or registered outcome', uses: 'registry|registered', flags: 'i' },
            { name: 'Mentions funding or the manufacturer', uses: 'funded|funding|manufacturer', flags: 'i' },
            { name: 'Mentions randomization', uses: 'random', flags: 'i' },
            { name: 'Gives a next step', uses: 'next step|I recommend|I suggest|ask the company', flags: 'i' },
            { name: 'Keeps to short paragraphs', paragraphs: [1, 3] },
          ],
          hints: [
            'Lead with the verdict in one sentence: promising, but not enough to switch yet.',
            'Give one strength (the randomization was sound) and the concerns (outcome switched from 8 to 4 weeks, manufacturer funded).',
            'End with a next step, such as asking the company for the 8-week result.',
          ],
          solution: 'Hi Maria, my verdict on the dressing trial: promising, but not enough to switch yet. The randomization was sound and the allocation was concealed, which are real strengths. My concerns are that the registry lists healing at 8 weeks as the main outcome while the paper reports 4 weeks, more patients left the new-dressing group than the standard group, and the manufacturer funded the study. A next step: I suggest we ask the company for the registered 8-week result before we decide. I will follow up when we hear back.',
          review: 'A good email leads with a clear verdict, names a genuine strength and the specific concerns (switched outcome, unequal dropouts, funding), and ends with a practical next step. It is brief and plain.',
          after: 'That is the email a manager wants: verdict, reasons and a next step.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: the patient in front of you, and how to explain these numbers to someone who is scared.' },
    ],
    recap: [
      'Use a checklist: random sequence, concealment, blinding, accounting for everyone, registered outcome, funding.',
      'Compare the paper’s main outcome with the registry entry; a switch is a red flag.',
      'Unequal dropouts and funding are reasons to look harder, not proof of bias.',
      'Report a verdict first, then reasons and a next step.',
    ],
    words: [
      { term: 'CONSORT', means: 'the standard for reporting a randomized trial, including a flow diagram of participants' },
      { term: 'allocation concealment', means: 'hiding the next assignment from staff so they cannot steer patients into a group' },
      { term: 'trial registration', means: 'listing a trial’s plan, including its main outcome, in a public registry before it starts' },
      { term: 'selective reporting', means: 'reporting only the favorable outcomes' },
    ],
    homework: {
      deed: 'Appraise one real trial with the five-question checklist',
      how: '1. Choose a randomized trial from PubMed (open access is easiest; check PubMed Central). 2. Look it up on ClinicalTrials.gov (if you cannot find a registration, note that: it is a finding) and compare the registered main outcome with the paper’s. 3. Answer: randomization, concealment, blinding, dropouts, funding. 4. Write a 4-sentence email to an imaginary manager with a verdict and a next step. Save it. About 40 minutes.',
      link: 'https://clinicaltrials.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'hsci203-11',
    title: 'Explaining test results to a patient',
    minutes: 13,
    goals: [
      'Turn percentages into counts a worried person can picture',
      'Explain a positive and a negative screening result honestly',
      'Stay within your role and protect privacy while you teach',
    ],
    steps: [
      {
        say: 'Today’s case. A clinic wants a handout for patients with a positive screening result. You write the words, because the numbers are scary.',
        board: {
          title: 'Lesson 11: Numbers for a Worried Person',
          lines: [
            'Patient: “My screen was positive. Do I have it?”',
            'Your job: say what the number means, plainly',
            'Your limit: you explain; the clinician advises',
            'Your tools: counts, pictures, teach-back',
          ],
        },
      },
      { say: 'Before any numbers, remember who is listening. Many adults find percentages hard, and fear makes it harder. That is not a flaw in them.' },
      { say: 'Start with the person, not the table. A positive result is frightening, and a person who is scared hears little. Short, calm sentences help most.' },
      {
        say: 'Use counts, not percentages. People understand “27 out of 100” much better than “a 27% positive predictive value.” You practiced this in lesson five.',
        board: {
          title: 'From percent to people',
          lines: [
            'Test: sensitivity 90%, specificity 95%, 2% have the condition',
            'Of 1,000 people: 67 test positive',
            '18 of the 67 really have it. 49 do not.',
            'Out of 100 positives, about 27 have it',
          ],
        },
      },
      { say: 'Say the second half too: about 73 of 100 positives do not have it. The honest message is “we need to look further,” not “you have it.”' },
      {
        check: {
          ask: 'Which sentence best explains a positive screen (PPV about 27%) to a patient?',
          replies: ['You have the condition.', 'The test is 95% accurate, so you are fine.', 'Out of 100 people with a result like yours, about 27 have it; we confirm next.', 'There is a 27% error in the machine.'],
          right: 2,
          why: 'It uses counts, is honest in both directions, and names the next step. The others either claim certainty, falsely reassure or misstate what the number means.',
        },
      },
      {
        solve: {
          title: 'False alarms in the handout',
          prompt: 'Sensitivity 90%, specificity 95%, and 2% of 1,000 people have the condition. How many of the 1,000 get a false positive, to put in your handout?',
          answer: 49,
          unit: 'people',
          hints: [
            'Healthy people: 98% of 1,000 = 980.',
            'The specificity is 95%, so 5% of the healthy test positive.',
            'False positives = 5% of 980.',
          ],
          solution: 'Healthy: 980. False positives = 5% × 980 = 49. So 49 of the 1,000 get a false alarm.',
          after: 'Forty-nine false alarms against eighteen true positives. That is exactly why a positive screen needs follow-up.',
        },
      },
      {
        say: 'Now the other side. A negative result can falsely reassure if the test misses many cases. Tell people what a negative does and does not rule out.',
        board: {
          title: 'A weaker test, a negative result',
          lines: [
            'Sensitivity 50%, specificity 95%, 10% have it (of 1,000)',
            'Sick 100: 50 caught, 50 missed',
            'Healthy 900: 855 negative, 45 false alarms',
            'Negatives: 905, of which 50 are sick (about 1 in 18)',
          ],
        },
      },
      { say: 'So a negative from a weak test is not “you are definitely fine.” The honest line: “this makes it less likely, and here is what to watch for.”' },
      {
        say: 'Three habits of good explaining. Big message first. Whole numbers out of 100 or 1,000. Then check understanding by asking them to say it back.',
        board: {
          title: 'Explaining well',
          lines: [
            'Big message first, then the numbers',
            'Same denominator every time (out of 100)',
            'Plain words, about an eighth-grade reading level',
            'Teach-back: “Tell me in your own words what we found”',
          ],
        },
      },
      { say: 'Teach-back is not a quiz for the patient. It checks how well you explained. If they cannot say it back, change your explanation, not their mind.' },
      {
        check: {
          ask: 'A patient says, “So I definitely have it.” After your explanation, what is the best response?',
          replies: ['Agree quietly to avoid an argument', 'Repeat the percentages faster', 'Say the explanation again a different way, with counts, and invite questions', 'Tell them not to worry'],
          right: 2,
          why: 'If a patient misses the point, try another explanation, with counts and pictures, and invite questions. Brushing them off or racing through numbers does not help.',
        },
      },
      { say: 'Know your limits. You explain what the numbers mean. Whether this patient needs a biopsy or treatment is for the clinician to decide with the patient.' },
      { say: 'Privacy matters too. In the United States, HIPAA protects patient information. Practice with made-up numbers, never a real person’s results.' },
      {
        note: {
          prompt: 'Write the single sentence you would say first to a scared person with a positive screen.',
          example: 'This result means we need one more test to find out; most people with a result like this turn out to be fine.',
        },
      },
      {
        code: {
          title: 'The handout paragraph',
          kind: 'write',
          prompt: 'Write a 60 to 130 word paragraph for a patient handout explaining a positive screening result where about 27 of 100 positives have the condition. Use "out of 100" and name the next step.',
          starter: 'Your test is positive. You may have the condition.',
          tests: [
            { name: 'Between 60 and 130 words', words: [60, 130] },
            { name: 'Uses "out of 100"', uses: 'out of 100', flags: 'i' },
            { name: 'Gives the number 27', uses: '\\b27\\b' },
            { name: 'Names a next step', uses: 'next step|confirm|follow-up|another test', flags: 'i' },
            { name: 'Invites questions', uses: 'question|ask', flags: 'i' },
            { name: 'Does not claim certainty', lacks: 'you (definitely|certainly) have|so you have it', flags: 'i' },
          ],
          hints: [
            'Open with the big message: a positive screen means we need to look further, not that you have the condition.',
            'Say it with counts: out of 100 people with a positive result, about 27 have the condition and about 73 do not.',
            'End with the next step, a confirming test, and invite questions.',
          ],
          solution: 'A positive screening result means we need to look further. It does not mean you have the condition. Out of 100 people with a positive result like yours, about 27 do have the condition, and about 73 do not. This test is designed to catch as many cases as possible, so it sometimes raises a false alarm. The next step is another, more exact test to confirm the result. Please ask your care team any questions you have. Many people with a result like this are well after the follow-up test.',
          review: 'A good paragraph leads with the big message, uses counts out of 100 in both directions, names the confirming test as the next step, avoids claiming certainty, and invites questions in a calm, plain voice.',
          after: 'That is what an honest, kind handout sounds like: clear numbers, clear next step, no false certainty.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: guidelines, certainty ratings and the one-page brief that ends this unit.' },
    ],
    recap: [
      'Turn percentages into counts out of 100 or 1,000, in both directions.',
      'A positive screen means follow-up, not a diagnosis; a negative does not rule everything out.',
      'Big message first, plain words, then teach-back to check your explanation.',
      'Explain what the numbers mean; the clinician advises; practice only with made-up numbers.',
    ],
    words: [
      { term: 'teach-back', means: 'asking a person to say in their own words what they understood, to check your explanation' },
      { term: 'false alarm', means: 'a positive test in a person who does not have the condition' },
      { term: 'decision aid', means: 'a tool that lays out options and numbers to help a patient choose' },
      { term: 'HIPAA', means: 'the U.S. law protecting the privacy of patients’ health information' },
    ],
    homework: {
      deed: 'Write and test a patient-style explanation on a friend',
      how: '1. Invent a screening test with a prevalence, sensitivity and specificity, and work the table for 1,000 people. 2. Write a four to six sentence explanation of a positive result using counts out of 100. 3. Read it to a friend or family member as a teaching exercise (no real results). 4. Ask them to say it back; note what they missed. 5. Rewrite once. Keep both versions. About 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'hsci203-12',
    title: 'Guidelines, GRADE and the evidence brief',
    minutes: 14,
    goals: [
      'Read a guideline’s grade and certainty rating correctly',
      'Weigh benefits against harms with numbers per 1,000 people',
      'Write a short evidence brief a team can act on',
    ],
    steps: [
      {
        say: 'Today’s case. Your unit director asks: should we start offering a screening that a national guideline mentions? She wants one page by Monday.',
        board: {
          title: 'Lesson 12: Guidelines and the Brief',
          lines: [
            'A guideline is a recommendation built on evidence',
            'Ask: how strong, how certain, how recent?',
            'Weigh benefit against harm in people per 1,000',
            'Deliver: one page with a bottom line',
          ],
        },
      },
      { say: 'A guideline is a group’s considered advice, built from reviews of evidence. It is useful, but it is not a law, and quality depends on how it was made.' },
      {
        say: 'In the United States, the Preventive Services Task Force, the USPSTF, grades its recommendations with letters. Learn what each letter says.',
        board: {
          title: 'USPSTF letter grades',
          lines: [
            'A: recommended, high certainty of substantial net benefit',
            'B: recommended, moderate or greater net benefit',
            'C: offer selectively; the net benefit is small',
            'D: recommended against',
            'I: not enough evidence to say',
          ],
        },
      },
      { say: 'Guidelines are not all alike. Some are made carefully from systematic reviews; others are opinion with a logo. Ask how it was made.' },
      { say: 'Notice grade I. It does not mean “does not work.” It means we do not know. Confusing “unknown” with “useless” is a classic error.' },
      {
        check: {
          ask: 'A guideline gives a screening test grade “I.” What does that mean?',
          replies: ['The test is harmful', 'The test is proven useless', 'Everyone should have it', 'There is not enough evidence to judge benefits and harms'],
          right: 3,
          why: 'Grade I means insufficient evidence. It is neither a green light nor a ban; it says the balance of benefit and harm cannot be judged yet.',
        },
      },
      {
        say: 'Next, certainty. GRADE is a common system that rates a body of evidence high, moderate, low or very low, and rates the recommendation separately.',
        board: {
          title: 'GRADE in one glance',
          lines: [
            'High: we are very sure the true effect is near the estimate',
            'Moderate: probably near, could differ',
            'Low: may well differ substantially',
            'Very low: we have little confidence',
            'Strong or conditional recommendation, set separately',
          ],
        },
      },
      { say: 'Certainty is about the evidence; strength is about the advice. They are rated separately, and they can sometimes differ.' },
      { say: 'Observational studies start at lower certainty and randomized trials at higher, then flaws like bias or imprecision move a rating down.' },
      {
        say: 'Now weigh benefit and harm in people. Invented numbers for practice: per 1,000 screened for ten years, 2 deaths avoided, 120 false positives.',
        board: {
          title: 'Practice numbers (invented)',
          lines: [
            'Per 1,000 screened over 10 years:',
            'Deaths avoided: 2',
            'False positives: 120',
            'Number needed to screen = 1,000 ÷ 2',
          ],
        },
      },
      {
        solve: {
          title: 'Number needed to screen',
          prompt: 'In the invented numbers, 2 deaths are avoided per 1,000 people screened for ten years. How many people must be screened for ten years to avoid one death?',
          answer: 500,
          unit: 'people',
          hints: [
            'It works like the NNT: people screened divided by events avoided.',
            '1,000 people avoid 2 deaths.',
            '1,000 ÷ 2.',
          ],
          solution: 'Number needed to screen = people screened ÷ deaths avoided = 1,000 ÷ 2 = 500.',
          after: 'Five hundred people screened for ten years to avoid one death. Remember what that costs in false alarms.',
        },
      },
      {
        check: {
          ask: 'With 120 false positives and 2 deaths avoided per 1,000 screened, about how many false positives for each death avoided?',
          replies: ['2', '120', '500', '60'],
          right: 3,
          why: '120 ÷ 2 = 60. For every death avoided, about 60 people get a false alarm and follow-up tests. That cost belongs in the brief next to the benefit.',
        },
      },
      { say: 'Check three things in a guideline: its date, because evidence moves; who wrote it and their conflicts of interest; and whether it fits your patients.' },
      {
        lab: {
          title: 'Read a guideline entry',
          at: 0,
          intro: 'Come to the demonstration table. A one-page guideline entry for a made-up screening test lies open. Read it like an appraiser.',
          steps: [
            {
              do: 'Read the grade',
              see: 'The entry reads: “Grade B. Moderate certainty. Written six years ago. Panel: no members reported ties to test makers.”',
            },
            {
              do: 'Interpret the grade',
              ask: 'What does grade B tell you?',
              replies: ['It is recommended, with at least moderate certainty of a net benefit', 'It is recommended against', 'The evidence is insufficient'],
              right: 0,
              why: 'Grade B is a recommendation with at least moderate certainty of a net benefit. It is not the top grade, and it is not a mandate.',
            },
            {
              do: 'Check the date',
              ask: 'The guideline is six years old. What should you do before relying on it?',
              replies: ['Nothing; guidelines never change', 'Check for a newer update or newer trials', 'Throw it out because it is old'],
              right: 1,
              why: 'Evidence changes. Check whether the guideline has been updated and whether important new trials have appeared, then decide.',
            },
          ],
          record: 'In your own words: what three facts about a guideline do you check before recommending it?',
          after: 'Grade, certainty and age, plus who wrote it. That takes five minutes and saves a lot of trouble.',
        },
      },
      { say: 'Keep that order for every guideline: the grade, the certainty, the date, then the authors. It takes five minutes.' },
      {
        say: 'Now the brief. A busy director wants the bottom line first. Use the same five parts every time so readers know where to look.',
        board: {
          title: 'The one-page evidence brief',
          lines: [
            'Question (PICO, one line)',
            'Bottom line (one or two sentences)',
            'The evidence: design, size, absolute numbers, certainty',
            'Limits and harms',
            'Recommendation and who decides',
          ],
        },
      },
      {
        explain: {
          ask: 'Why should the bottom line of a brief come first, and what must the numbers in it be?',
          look: ['bottom line', 'absolute', 'busy', 'harms'],
          model: 'A busy reader may only read the top, so the bottom line goes first. The numbers should be absolute, such as per 1,000 people, and include harms as well as benefits.',
        },
      },
      {
        code: {
          title: 'Write the bottom line',
          kind: 'write',
          prompt: 'Write the 50 to 120 word bottom-line paragraph of a brief on the invented screening, giving per-1,000 numbers for benefit and harm, the certainty, and your recommendation.',
          starter: 'We should probably do this screening.',
          tests: [
            { name: 'Between 50 and 120 words', words: [50, 120] },
            { name: 'Gives per-1,000 numbers', uses: '1,000|per thousand', flags: 'i' },
            { name: 'Names the benefit (2 deaths avoided)', uses: '\\b2\\b' },
            { name: 'Names the false positives (120)', uses: '\\b120\\b' },
            { name: 'States certainty', uses: 'certainty|confidence', flags: 'i' },
            { name: 'Makes a recommendation', uses: 'recommend', flags: 'i' },
          ],
          hints: [
            'Lead with the decision you recommend, then the numbers behind it.',
            'Say it per 1,000 people screened over ten years: 2 deaths avoided, 120 false positives.',
            'Say how sure the evidence is, and who makes the final choice.',
          ],
          solution: 'Bottom line: the evidence supports offering this screening only as an informed choice, not a routine default. Per 1,000 people screened over ten years, about 2 deaths are avoided and about 120 people get a false positive result that needs follow-up. Our certainty in these figures is moderate. I recommend that clinicians discuss both numbers with each patient and let the patient decide, and that we review the guideline again when it is updated.',
          review: 'A good bottom line leads with the recommendation, gives absolute per-1,000 numbers for both benefit and harm, states the certainty plainly, and names who decides.',
          after: 'That paragraph, with the other four parts, is a full brief. It is what evidence work looks like in a hospital, a clinic or a health department.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, unit four: your own project. You will fact-check a real health claim and write your own one-page brief.' },
    ],
    recap: [
      'Read a guideline’s letter grade and certainty; grade I means unknown, not useless.',
      'GRADE rates certainty high to very low; recommendation strength is set separately.',
      'Weigh benefit and harm per 1,000 people, and count the false positives.',
      'A brief puts the bottom line first, with absolute numbers, limits and who decides.',
    ],
    words: [
      { term: 'USPSTF', means: 'the U.S. Preventive Services Task Force, which grades preventive care recommendations A, B, C, D or I' },
      { term: 'GRADE', means: 'a system that rates certainty of evidence as high, moderate, low or very low' },
      { term: 'number needed to screen', means: 'how many people must be screened for one to benefit' },
      { term: 'conflict of interest', means: 'a tie, often financial, that could sway someone’s judgment' },
      { term: 'evidence brief', means: 'a short document giving a question, the bottom line, the evidence and a recommendation' },
    ],
    homework: {
      deed: 'Read one real guideline entry and summarize it in five lines',
      how: '1. Open the USPSTF website and pick one recommendation on a topic that interests you. 2. Write its letter grade and what it means. 3. Write its date and who wrote it. 4. Find one benefit number and one harm number if the statement gives them. 5. Write a three-sentence summary a busy person could read. Save it. About 30 minutes.',
      link: 'https://www.uspreventiveservicestaskforce.org/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'hsci203-13',
    title: 'Project: choose a claim and plan the check',
    minutes: 12,
    goals: [
      'Pick a health claim that can really be checked in four sittings',
      'Restate the claim as a testable question in PICO form',
      'Write a short plan for what evidence would convince you',
    ],
    steps: [
      {
        say: 'Welcome to unit four: your project. Over four lessons you fact-check one real health claim and write a one-page evidence brief. It is yours to keep.',
        board: {
          title: 'Unit 4 · Lesson 13: Plan the Check',
          lines: [
            'The project: fact-check one claim in a one-page brief',
            '13 plan it · 14 find the evidence',
            '15 check and improve it · 16 finish and show it',
            'Each lesson’s homework is that step, done in real life',
          ],
        },
      },
      { say: 'Why this project? Every skill in this class lands in it: PICO, searching, appraising, absolute numbers and plain explaining. Employers value all five.' },
      {
        say: 'First, choose the claim. Pick a sentence you have actually seen: a headline, a label, a post. It should be about groups of people, not one person.',
        board: {
          title: 'A good claim to check',
          lines: [
            'Seen in the wild: a headline, label or post',
            'About a treatment, habit or test and an outcome',
            'Specific enough to search ("X lowers colds")',
            'Not about a real individual’s health',
            'Not something you must act on for your own care',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best claim to choose for this project?',
          replies: ['“Vitamin C supplements shorten colds in adults.”', '“My neighbor got better after a tea.”', '“Natural things are always healthier.”', '“Doctors don’t want you to know the truth.”'],
          right: 0,
          why: 'It names a treatment, a group and an outcome, so it can be searched and checked. The others are an anecdote, a vague slogan and a conspiracy line with nothing to test.',
        },
      },
      { say: 'Be careful with claims that sell something. A label or ad has a reason to sound strong, and that is exactly why it is worth checking.' },
      { say: 'A vague claim cannot be checked, so sharpen it. Write exactly what the claim says, in your own words, and what number or outcome it promises.' },
      {
        say: 'Then put it into PICO. Who is it about, what is the intervention or exposure, compared with what, and which outcome is promised?',
        board: {
          title: 'Example: sharpening a claim',
          lines: [
            'Claim: “Vitamin C protects you from colds.”',
            'P: healthy adults.  I: daily vitamin C supplement',
            'C: placebo or nothing',
            'O: number of colds in a winter',
          ],
        },
      },
      {
        say: 'Next, decide in advance what would convince you: the kind of study you would trust and the size of effect that would matter. That keeps you honest.',
        board: {
          title: 'Your plan on one page',
          lines: [
            'Claim, in the exact words you saw, and where',
            'PICO',
            'Best evidence I hope to find (a systematic review?)',
            'What size of effect would matter?',
            'Four sittings: plan, find, check, finish',
          ],
        },
      },
      { say: 'Do not worry about being right about the claim yet. At this stage you are only choosing a question you can answer honestly.' },
      { say: 'Watch the scope. One claim, one page. If you pick a huge topic you will drown in papers. Pick something small and finish it.' },
      {
        solve: {
          title: 'What would the claim mean?',
          prompt: 'A label says a supplement “halves” your chance of catching a cold this winter. If 40 out of 100 people usually catch one, how many fewer colds per 100 would “halves” mean?',
          answer: 20,
          unit: 'fewer colds per 100',
          hints: [
            'Halving means cutting the risk in half.',
            'Half of 40 is the new count.',
            '40 − 20 = 20, so the difference is the answer.',
          ],
          solution: 'Baseline: 40 colds per 100. Halved: 20 per 100. So the claim means 20 fewer colds per 100 people. Now you know what the evidence must show.',
          after: 'Turning a claim into a number tells you what to look for. A real trial would need to show about that.',
        },
      },
      { say: 'Do this for your own claim: translate the words into a number, per 100 or per 1,000 people. Then you know what a convincing result would look like.' },
      {
        check: {
          ask: 'Why decide what would convince you before you search?',
          replies: ['It saves typing', 'It stops you from moving the goalposts after you see the results', 'Papers are easier to find that way', 'The library requires it'],
          right: 1,
          why: 'If you set your standard first, you cannot quietly lower it to match whatever you find. It is the same reason trials register their outcomes in advance.',
        },
      },
      { say: 'Set up a project folder: a document or notebook with the claim, the plan and a log. Date every entry. Your future self will thank you.' },
      {
        note: {
          prompt: 'In your own words: what claim will you check, and what result would convince you?',
          example: 'I will check whether vitamin C supplements reduce colds in healthy adults. A review of trials showing fewer colds per 100 would convince me.',
        },
      },
      {
        code: {
          title: 'Write your plan',
          kind: 'write',
          prompt: 'Write your project plan in 70 to 150 words: the claim and where you saw it, your PICO, and what evidence would convince you. Use your own claim, or the vitamin C example.',
          starter: 'I want to check a health claim.',
          tests: [
            { name: 'Between 70 and 150 words', words: [70, 150] },
            { name: 'States the claim', uses: 'claim', flags: 'i' },
            { name: 'Gives the intervention', uses: 'intervention|treatment|supplement|habit|exposure', flags: 'i' },
            { name: 'Gives a comparison', uses: 'compared|comparison|placebo|versus|vs\\.?', flags: 'i' },
            { name: 'Names the outcome', uses: 'outcome|measure', flags: 'i' },
            { name: 'Says what would convince you', uses: 'convince|enough|would show|would count', flags: 'i' },
          ],
          hints: [
            'Start with the claim in the words you saw, and where you saw it.',
            'Then list the patients, the intervention, the comparison and the outcome.',
            'End with the kind of evidence, and the size of effect, that would convince you.',
          ],
          solution: 'I will check a claim I saw on a supplement label: that vitamin C supplements protect adults from colds. In PICO terms, the patients are healthy adults, the intervention is a daily vitamin C supplement, the comparison is a placebo or no supplement, and the outcome is the number of colds in a winter. A systematic review of randomized trials would be the best evidence. I would be convinced if the treated group had clearly fewer colds per 100 people, and if the interval around the result ruled out no effect.',
          review: 'A good plan quotes the claim and its source, gives all four parts of PICO, names the best kind of evidence to look for, and says in advance what result would be enough to convince.',
          after: 'That is a plan. Save it in your project folder: lesson 14 starts from it.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time you search for the evidence and pull out the numbers. Bring your plan.' },
    ],
    recap: [
      'Choose a specific claim you have really seen, about groups of people, small enough to finish.',
      'Restate it in PICO and translate it into a number per 100 or 1,000.',
      'Decide in advance what evidence would convince you.',
      'Keep a dated project folder: claim, plan and log.',
    ],
    words: [
      { term: 'claim', means: 'a statement that something causes or prevents an outcome, which you can check against evidence' },
      { term: 'scope', means: 'how much a project tries to cover; small enough to finish' },
      { term: 'evidence brief', means: 'a one-page summary of the evidence on one question' },
    ],
    homework: {
      deed: 'Project step 1: pick a claim and write your plan',
      how: '1. Find one health claim in a headline, label or post that is about groups of people. 2. Copy its exact words and where you saw it. 3. Write its PICO. 4. Translate it into a number per 100 people. 5. Write what evidence would convince you. 6. Start a project folder (a document works) and save the page with today’s date. About 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'hsci203-14',
    title: 'Project: find the evidence and pull the numbers',
    minutes: 13,
    goals: [
      'Find the best available evidence on your claim',
      'Extract design, size, numbers, funding and registration into a table',
      'Compute an absolute effect and an NNT from what you find',
    ],
    steps: [
      {
        say: 'Today you gather evidence for your project. Bring your claim and your plan. We will search, pick the best paper and pull the numbers out of it.',
        board: {
          title: 'Unit 4 · Lesson 14: Find the Evidence',
          lines: [
            'Search PubMed with your PICO (AND, OR)',
            'Filter: systematic review or randomized trial',
            'Pick the best one or two sources',
            'Fill an extraction table with the numbers',
          ],
        },
      },
      { say: 'This lesson is the work itself. Some of it is slow, and that is normal: real evidence work is mostly careful reading and careful copying.' },
      { say: 'Start from your search skills. Build a string from your PICO, filter for systematic reviews and trials, and note the date and the number of results.' },
      {
        say: 'Do not read two hundred abstracts. Triage: sort by relevance, scan titles, open the best five, and look for a review or a good trial.',
        board: {
          title: 'Triage a search',
          lines: [
            'Sort by relevance; scan the titles',
            'Open the best five abstracts',
            'Keep: reviews and trials on your exact PICO',
            'Reject: wrong people, wrong outcome, no data',
            'Write down why you rejected each',
          ],
        },
      },
      {
        check: {
          ask: 'Your search finds one systematic review and eleven small observational studies. Which do you read first?',
          replies: ['The smallest observational study', 'The one with the most exciting title', 'Whichever is newest', 'The systematic review'],
          right: 3,
          why: 'A systematic review pools and appraises many studies, so it usually answers a treatment question best. The observational studies come after, for context.',
        },
      },
      {
        say: 'Once you have a paper, read the abstract, then go to Methods and Results. Pull out the same facts every time so papers can be compared.',
        board: {
          title: 'The extraction table',
          lines: [
            'Citation, year, design, number of people',
            'P, I, C, O as the paper defines them',
            'Result: counts or risks in each group',
            'Effect, 95% interval, follow-up time',
            'Funding, registration, main limits the authors admit',
          ],
        },
      },
      { say: 'No full text? Try PubMed Central, the journal’s open-access link or your library. An abstract alone is a weaker basis, so say so in your brief.' },
      {
        lab: {
          title: 'Fill an extraction table',
          at: 0,
          intro: 'Come to the demonstration table. A made-up trial of the vitamin C claim is open. Pull the numbers out, one row at a time.',
          steps: [
            {
              do: 'Read the design and the size',
              see: '“Randomized, double-blind, placebo-controlled trial of daily vitamin C in 1,200 healthy adults, 600 per group, followed through one winter.”',
            },
            {
              do: 'Read the result',
              see: 'People who caught at least one cold: 180 of 600 on vitamin C and 216 of 600 on placebo. Relative risk 0.83, 95% CI 0.71 to 0.98.',
            },
            {
              do: 'Find the absolute risks',
              ask: 'What were the cold risks in the two groups?',
              replies: ['83% and 100%', '30% on vitamin C and 36% on placebo', '18% and 21.6%'],
              right: 1,
              why: '180 ÷ 600 = 30% and 216 ÷ 600 = 36%. The relative risk 0.83 is 30 ÷ 36.',
            },
            {
              do: 'Read the interval',
              ask: 'The interval is 0.71 to 0.98. What does it say?',
              replies: ['It includes 1, so no clear effect', 'It excludes 1, but only just: a modest benefit is likely', 'The effect is exactly 17%'],
              right: 1,
              why: 'The upper end, 0.98, is close to 1. The data point to a benefit, but a very small one is not ruled out.',
            },
            {
              do: 'Note funding and registry',
              see: 'Funding: a university grant. Registered in advance; the paper’s main outcome matches the registry entry.',
            },
          ],
          record: 'In your own words: write one sentence describing this trial’s result with absolute numbers.',
          after: 'That is the shape of your table. Fill one like it, honestly, for each source you use.',
        },
      },
      {
        say: 'Now compute the effect in absolute terms. This is the step news stories skip. It turns “cuts colds by 17%” into “six fewer per 100 people.”',
        board: {
          title: 'From relative to absolute',
          lines: [
            'Risks: 180 ÷ 600 = 30%, 216 ÷ 600 = 36%',
            'RR = 30 ÷ 36 = 0.83; relative reduction about 17%',
            'ARR = 36% − 30% = 6 points = 6 per 100',
            'NNT = 1 ÷ 0.06 ≈ 17 (round up)',
          ],
        },
      },
      {
        solve: {
          title: 'Number needed to treat',
          prompt: 'In the made-up trial the cold risk was 30% on vitamin C and 36% on placebo. How many people must take vitamin C for a winter for one fewer cold? Round up to a whole number.',
          answer: 17,
          unit: 'people',
          hints: [
            'ARR = 36% − 30% = 6 percentage points, or 0.06.',
            'NNT = 1 ÷ 0.06.',
            '1 ÷ 0.06 = 16.7. Round up.',
          ],
          solution: 'ARR = 0.36 − 0.30 = 0.06. NNT = 1 ÷ 0.06 = 16.7, which rounds up to 17.',
          after: 'Seventeen people take vitamin C for a winter to prevent one cold, according to this made-up trial.',
        },
      },
      { say: 'The made-up trial reported its counts, which makes your job easy. Real papers sometimes hide them in a table, so look in the Results section.' },
      { say: 'Do the same on your real paper. Compute the ARR and NNT from the counts, and check them against the paper’s own numbers. If they differ, find out why.' },
      {
        check: {
          ask: 'A paper reports only “relative risk 0.80, p = 0.01” and no counts. What should you do?',
          replies: ['Report the result as is', 'Find the baseline risk in the paper or another source, then work out the absolute effect', 'Ignore the paper', 'Assume the baseline is 50%'],
          right: 1,
          why: 'A relative risk needs a baseline to become an absolute effect. Find the control group’s risk in the paper or a reliable source, and say where you got it.',
        },
      },
      { say: 'Write the numbers with their units and their time frame. “Six fewer colds per 100 people over one winter” is complete. “Six fewer” is not.' },
      { say: 'Keep notes on every source, including the ones you reject, and why. A short rejected list shows your reader that you did not cherry-pick.' },
      {
        explain: {
          ask: 'Explain in your own words why you pull the same facts from every paper into a table.',
          look: ['compare', 'same', 'consistent', 'missing'],
          model: 'Using the same fields for every paper lets me compare them fairly and shows me what is missing, such as funding or the baseline risk, so I do not overlook anything.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time you check your own work like a skeptic, before anyone else does.' },
    ],
    recap: [
      'Search with your PICO, filter for reviews and trials, and read the best one first.',
      'Extract the same facts from every source: design, size, numbers, interval, funding, registration.',
      'Compute the absolute effect and NNT from counts, and rounded NNT up.',
      'Keep a log of sources you rejected, and why.',
    ],
    words: [
      { term: 'extraction table', means: 'a table that records the same key facts from each study so they can be compared' },
      { term: 'open access', means: 'full text that anyone can read for free' },
      { term: 'follow-up time', means: 'how long people were watched in a study' },
    ],
    homework: {
      deed: 'Project step 2: find your evidence and fill the table',
      how: '1. Build a PubMed search from your PICO and note the date and the result count. 2. Filter for systematic reviews or randomized trials. 3. Pick the best one or two sources. 4. Fill the extraction table: design, size, PICO, counts, effect with interval, follow-up, funding, registration. 5. Compute the absolute effect and NNT from the counts. 6. Note any sources you rejected and why. About 45 minutes.',
      link: 'https://pubmed.ncbi.nlm.nih.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'hsci203-15',
    title: 'Project: check your work like a skeptic',
    minutes: 13,
    goals: [
      'Recompute your key numbers and compare them with the claim',
      'Run the five-question bias check on your main source',
      'Choose honest words for your verdict and test your explanation on a reader',
    ],
    steps: [
      {
        say: 'Today you turn skeptic on your own work. Good analysts attack their own draft before anyone else can. You will recompute, appraise and rewrite.',
        board: {
          title: 'Unit 4 · Lesson 15: Check and Improve',
          lines: [
            'Recompute your numbers from the counts',
            'Run the five bias questions on your source',
            'Look for a second source that agrees or does not',
            'Choose honest words, then test them on a reader',
          ],
        },
      },
      {
        say: 'Start with the numbers, where drafts go wrong. Recompute your absolute effect from the raw counts, not from the abstract’s summary.',
        board: {
          title: 'Recompute before you write',
          lines: [
            'Risk in each group from the counts',
            'ARR, RR and NNT, with time frame',
            'Compare with the headline’s number',
            'Write down any gap',
          ],
        },
      },
      {
        solve: {
          title: 'Is the claim overstated?',
          prompt: 'A press release about the made-up vitamin C trial says it “cuts colds by a third.” The trial found a cold risk of 30% on vitamin C and 36% on placebo. What was the real relative reduction, in percent?',
          answer: 16.7,
          tolerance: 0.3,
          unit: '%',
          hints: [
            'Relative risk = 30 ÷ 36.',
            'RR = 0.833. The relative reduction is 1 − RR.',
            '1 − 0.833 = 0.167.',
          ],
          solution: 'RR = 30 ÷ 36 = 0.833. Relative reduction = 1 − 0.833 = 0.167, or about 16.7%. That is about one sixth, not one third.',
          after: 'The press release doubled it. When you find a gap like this, put it in your brief.',
        },
      },
      {
        say: 'Next, run the five questions from lesson eight on your main source: who, how assigned, dropouts, which outcome, and who paid.',
        board: {
          title: 'The skeptic’s five',
          lines: [
            'Are the people like the ones the claim is about?',
            'Randomized and concealed, or only observed?',
            'Dropouts counted? Equal in both groups?',
            'Outcome that matters, and the registered one?',
            'Funding and conflicts: who gains from the result?',
          ],
        },
      },
      {
        check: {
          ask: 'Your best source is a well-run trial in young adults, but the claim is about people over 70. What is the issue?',
          replies: ['Recall bias', 'Publication bias', 'Attrition bias', 'The evidence may not apply to the people the claim is about'],
          right: 3,
          why: 'A good trial can still be the wrong evidence. Findings in one group may not carry over to another, so say so in your limits.',
        },
      },
      { say: 'Be fair, not only harsh. A skeptic who finds only faults is as biased as a salesman who finds only virtues. List strengths too.' },
      { say: 'Look for a second source. A single study can mislead. Does a review, another trial or a guideline say the same thing? Disagreement is worth reporting.' },
      {
        say: 'Now choose your verdict with care. Your words should match the strength of the evidence, no more and no less.',
        board: {
          title: 'Honest verdict words',
          lines: [
            'Supported: consistent, good-quality evidence',
            'Partly supported: real but smaller, or only in some people',
            'Not supported: good evidence of no effect',
            'Unclear: evidence too thin or too weak to say',
            'Avoid “proves” and “debunked” for single studies',
          ],
        },
      },
      { say: 'Say what the evidence cannot tell you, too. A good brief has one sentence beginning “This does not show…” and readers trust it more.' },
      { say: 'Beware the pull to be dramatic. “Myth busted” is catchy, but most real answers are “modest benefit, small for most people.” Say that.' },
      {
        lab: {
          title: 'Audit a draft brief',
          at: 0,
          intro: 'Come to the demonstration table. A classmate’s draft brief lies open. Find what a skeptic would find.',
          steps: [
            {
              do: 'Read the draft’s bottom line',
              see: '“Study proves vitamin C works. It cut colds by 17%, so everyone should take it.”',
            },
            {
              do: 'Find the overstatement',
              ask: 'Which word is the biggest problem?',
              replies: ['“Study”', '“proves”', '“colds”'],
              right: 1,
              why: 'One study cannot prove anything. “Suggests” fits one trial, and the interval showed the effect could be very small.',
            },
            {
              do: 'Find the missing number',
              ask: 'What would make “cut colds by 17%” more honest?',
              replies: ['A bolder headline', 'The absolute difference: 6 fewer colds per 100 people', 'A longer title'],
              right: 1,
              why: 'The absolute difference gives scale. Six fewer colds per 100 sounds modest, and that is the truth.',
            },
            {
              do: 'Find the missing limit',
              ask: 'The draft says nothing of the interval’s upper limit, 0.98. What should it add?',
              replies: ['That a very small benefit is not ruled out', 'That the trial was too large', 'That vitamin C is harmful'],
              right: 0,
              why: 'An upper limit near 1 means the true effect could be tiny. A fair brief says the benefit is modest and may be small.',
            },
          ],
          record: 'In your own words: rewrite the draft’s bottom line so it is true.',
          after: 'Better: “One trial suggests vitamin C modestly reduces colds, about 6 fewer per 100 people. Benefit may be small; more evidence is needed.”',
        },
      },
      { say: 'Wording is evidence too. Compare “reduces,” “is linked to” and “may reduce.” Each claims a different strength, so choose on purpose.' },
      { say: 'Now test your explanation on a real person. Read your draft to a friend, then ask them to say it back in their own words. That is teach-back.' },
      {
        check: {
          ask: 'Your friend says back the opposite of your bottom line. What is the most useful conclusion?',
          replies: ['Your friend is not paying attention', 'The numbers are wrong', 'Your wording is unclear, so rewrite it', 'The topic is too hard for friends'],
          right: 2,
          why: 'Teach-back tests your writing, not the listener. If the meaning does not come across, fix the words, then try again.',
        },
      },
      { say: 'Keep a note of what changed after the check: a number you fixed, a word you softened, a limit you added. That list is proof of careful work.' },
      {
        note: {
          prompt: 'Write the one change you made, or will make, to your draft after checking it, and why.',
          example: 'I changed “proves” to “suggests” and added the absolute difference, because one trial cannot prove anything.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time you finish the brief, show it, and learn how to put it on a résumé and in an interview.' },
    ],
    recap: [
      'Recompute from the counts; compare with what the headline or press release says.',
      'Run the five bias questions and look for a second source.',
      'Match your verdict’s words to the strength of the evidence; avoid “proves” and “debunked.”',
      'Test your draft on a reader with teach-back and fix unclear words.',
    ],
    words: [
      { term: 'overstatement', means: 'claiming more than the evidence shows' },
      { term: 'applicability', means: 'how well a study’s findings fit the people you care about' },
      { term: 'second source', means: 'an independent review, trial or guideline you compare with your main source' },
    ],
    homework: {
      deed: 'Project step 3: check your numbers, bias and wording',
      how: '1. Recompute your absolute effect and NNT from raw counts. 2. Compare with the claim and with any headline; write the gap. 3. Answer the five bias questions for your main source in two lines each. 4. Find one second source and note whether it agrees. 5. Pick your verdict word and write the bottom line. 6. Read it to a friend, ask them to say it back, and note one fix. About 45 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'hsci203-16',
    title: 'Project: finish the brief and show it',
    minutes: 13,
    goals: [
      'Assemble a clean one-page evidence brief',
      'Describe the project on a résumé and in an interview answer',
      'Name what to learn next in health research',
    ],
    steps: [
      {
        say: 'Today you finish your project and learn to show it. You have a claim, a source, checked numbers and an honest verdict. Now we package them.',
        board: {
          title: 'Unit 4 · Lesson 16: Finish and Show',
          lines: [
            'Assemble the one-page brief',
            'Check it once more, then share it',
            'Name it on a résumé and in an interview',
            'Choose what to learn next',
          ],
        },
      },
      {
        say: 'A brief has five parts, in this order. The bottom line comes first, because a busy reader may stop there.',
        board: {
          title: 'The one-page brief',
          lines: [
            'Claim and where you saw it',
            'Bottom line, with your verdict word',
            'Evidence: design, size, absolute numbers, certainty',
            'Limits and harms, with a second source',
            'What to do: usually “talk with a clinician”',
          ],
        },
      },
      { say: 'Keep it to one page, about 300 to 400 words. Short is a skill. If a sentence does not help the reader decide, cut it.' },
      { say: 'Use plain words and per-100 numbers. Write for a smart friend who is not a scientist. If they can follow it, an employer can too.' },
      {
        check: {
          ask: 'Which closing line fits an evidence brief best?',
          replies: ['“Take this supplement now.”', '“Not medical advice; discuss it with your clinician if you are considering it.”', '“Ignore your doctor.”', '“Science is always right.”'],
          right: 1,
          why: 'A brief informs; it does not prescribe. Pointing readers to their clinician for personal decisions is both honest and safe.',
        },
      },
      {
        solve: {
          title: 'A number for the brief',
          prompt: 'Your brief says risk fell from 8% to 5%. Out of 1,000 people treated, how many fewer events is that? Use this per-1,000 form in your brief.',
          answer: 30,
          unit: 'fewer events per 1,000',
          hints: [
            'The absolute difference is 8% − 5% = 3 percentage points.',
            '3% of 1,000 is the count.',
            '0.03 × 1,000.',
          ],
          solution: 'ARR = 8% − 5% = 3 points. 3% of 1,000 = 30. So 30 fewer events per 1,000 people treated.',
          after: 'That is the kind of sentence readers remember: thirty fewer per thousand.',
        },
      },
      { say: 'Do a last proofread. Read it aloud, check every number against your table, and make sure you wrote your sources and the date you looked.' },
      { say: 'Then share it. Send it to a friend, a family member or a teacher. Ask one question: what would you do differently after reading this?' },
      {
        say: 'Now to show it at work. On a résumé, describe what you did and what came of it, in one line that starts with a verb.',
        board: {
          title: 'On a résumé',
          lines: [
            'Appraised randomized trial and systematic review evidence',
            'on a consumer health claim; wrote a one-page brief with',
            'absolute risks, NNT and certainty; tested it on a reader',
            'Skills: PubMed, PICO, critical appraisal, plain-language writing',
          ],
        },
      },
      { say: 'Never claim more than you did. You are a student who completed a real project, and that is already worth saying. Be exact about it.' },
      {
        say: 'In an interview, tell the project as a short story: the situation, what you did, what you found and what you learned. Sixty to ninety seconds.',
        board: {
          title: 'The 60-second story',
          lines: [
            'Situation: a claim I saw and wanted to check',
            'Action: PICO, search, appraisal, absolute numbers',
            'Result: my verdict, with one number',
            'Learned: how I would do it faster next time',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks, “What did you find?” Which answer is best?',
          replies: ['“It was a myth, I busted it.”', '“It was complicated.”', '“I found a modest benefit: about 6 fewer colds per 100 people, from one good trial.”', '“I don’t remember the numbers.”'],
          right: 2,
          why: 'It gives a clear result with an absolute number and its source, in plain words. It shows you can communicate evidence, which is the point.',
        },
      },
      {
        say: 'What to learn next: a first biostatistics course, then epidemiology, the study of how disease spreads and what causes it.',
        board: {
          title: 'Where to go next',
          lines: [
            'Biostatistics: tests, regression, survival curves',
            'Epidemiology: designs, bias and causation in depth',
            'Systematic review methods (Cochrane training is free)',
            'Practice: read one trial a week and appraise it',
          ],
        },
      },
      { say: 'Evidence-based practice runs through nursing, public health, therapy and medicine, so this skill travels with you into any health field.' },
      {
        explain: {
          ask: 'In your own words, describe your project and what it taught you, as you would in an interview.',
          look: ['claim', 'evidence', 'number', 'learned'],
          model: 'I checked a health claim I saw. I wrote it as a question, searched PubMed, appraised the best study, turned the result into a number per 100 people and gave an honest verdict. I learned to be careful with words like proves.',
        },
      },
      {
        code: {
          title: 'Your interview answer',
          kind: 'write',
          prompt: 'Write your 70 to 140 word interview answer for your project: the claim, what you did, one number from your result, and what you learned. Use your own claim and numbers.',
          starter: 'I did a project about health.',
          tests: [
            { name: 'Between 70 and 140 words', words: [70, 140] },
            { name: 'Names the claim', uses: 'claim', flags: 'i' },
            { name: 'Says what you did (search, appraise or compare)', uses: 'search|appraise|checked|compared|read', flags: 'i' },
            { name: 'Gives a number', uses: '\\d' },
            { name: 'Says what you learned', uses: 'learned|learn', flags: 'i' },
            { name: 'Avoids overclaiming', lacks: 'prov(e|ed|es) (it|that|the)|busted|debunk', flags: 'i' },
          ],
          hints: [
            'Open with the situation: the claim you saw and why you wanted to check it.',
            'Say what you did in one sentence: searched PubMed, appraised the best study, worked out absolute numbers.',
            'End with your result, one number, and one thing you learned.',
          ],
          solution: 'I saw a supplement label claiming vitamin C protects adults from colds, and I wanted to check it. I wrote the claim as a PICO question, searched PubMed, and appraised the best trial I found, including whether its outcome matched its registry entry. I turned the result into absolute numbers: about 6 fewer colds per 100 people over a winter, with a small benefit possible at the low end. My verdict was partly supported. I learned to give absolute numbers and to avoid saying a single study proves anything.',
          review: 'A good answer tells a short story: the claim, the method in one sentence, one clear number, an honest verdict and a lesson. It avoids words like proved or busted.',
          after: 'That is a strong answer: specific, honest and short. Practice it aloud twice.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the unit and the class. You can now read a study, judge it and explain it, and you have a real piece of work to show. Well done.' },
    ],
    recap: [
      'A brief: claim, bottom line first, evidence with absolute numbers, limits and a second source, what to do.',
      'Keep it to one page, in plain words, and end by pointing personal decisions to a clinician.',
      'On a résumé and in an interview, say exactly what you did and give one real number.',
      'Next steps: biostatistics, epidemiology, systematic review methods and reading one trial a week.',
    ],
    words: [
      { term: 'bottom line', means: 'the main conclusion, placed first so a busy reader sees it' },
      { term: 'portfolio', means: 'a collection of your finished work that you can show to others' },
      { term: 'epidemiology', means: 'the study of how common diseases are and what causes them in populations' },
      { term: 'biostatistics', means: 'statistics applied to health and medicine' },
    ],
    homework: {
      deed: 'Project step 4: finish your brief and show it to someone',
      how: '1. Assemble the five-part brief on one page (300 to 400 words), bottom line first, with absolute numbers and your sources and dates. 2. Proofread aloud and check every number against your table. 3. Save it as a PDF or document you can keep. 4. Send it to a friend, relative or teacher and ask what they would do differently. 5. Write one résumé line and a 60-second interview answer. 6. Keep all of it in your project folder. About 45 minutes.',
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
  {
    ask: 'A screen is used on 1,000 people, 4% of whom have the condition. Sensitivity is 75% and specificity is 90%. About what is the positive predictive value?',
    replies: ['About 75%', 'About 90%', 'About 24%', 'About 50%'],
    right: 2,
    why: 'Sick: 40, so 30 true positives. Healthy: 960, so 96 false positives. PPV = 30 ÷ 126 ≈ 24%. Most positives are false alarms because the condition is uncommon.',
  },
  {
    ask: 'A drug has a relative risk of 0.80 for an event. The baseline risk without the drug is 5%. About what is the NNT?',
    replies: ['100', '20', '5', '500'],
    right: 0,
    why: 'ARR = 5% × 0.20 = 1 point, or 0.01. NNT = 1 ÷ 0.01 = 100. Dividing 1 by the baseline risk (20) would ignore the size of the effect.',
  },
  {
    ask: 'A side effect occurs in 3% on placebo and 7% on a drug. What is the number needed to harm?',
    replies: ['4', '7', '100', '25'],
    right: 3,
    why: 'The absolute increase is 7% − 3% = 4 points, or 0.04. NNH = 1 ÷ 0.04 = 25. One extra person is harmed for every 25 treated.',
  },
  {
    ask: 'A trial reports relative risk 0.90 with a 95% interval of 0.75 to 1.08. What is the fairest reading?',
    replies: ['It proves the treatment works', 'It is compatible with a benefit, no effect or a small harm', 'It proves there is no effect', 'The p-value must be below 0.05'],
    right: 1,
    why: 'The interval includes 1, so no effect is not ruled out, and its ends reach from a 25% reduction to an 8% increase. The trial is inconclusive.',
  },
  {
    ask: 'A trial of 400,000 people finds a cream clears blemishes 1 point more often than placebo (41% vs 40%), p < 0.001. What is the best reading?',
    replies: ['The cream is a breakthrough', 'Unlikely to be chance, but a tiny gain that may not matter to patients', 'The result must be an error', 'The cream has no effect'],
    right: 1,
    why: 'A very large sample can make a tiny difference statistically significant. Statistical significance is not clinical importance; look at the size of the effect.',
  },
  {
    ask: 'A team measures 20 outcomes, finds one with p = 0.03 and puts only that one in the headline. What should you suspect?',
    replies: ['Recall bias', 'Healthy-user bias', 'That the sample was too large', 'A chance finding from multiple comparisons'],
    right: 3,
    why: 'With many outcomes tested, one will often look significant by chance. Ask which outcome was planned and registered as the main one.',
  },
  {
    ask: 'Which PubMed search is the broadest?',
    replies: ['exercise OR yoga OR walking', 'exercise AND yoga AND walking', '"exercise" AND "back pain"', 'yoga AND "back pain" AND trial'],
    right: 0,
    why: 'OR accepts a paper that matches any term, so it widens the search. Each AND requires another match, which narrows it.',
  },
  {
    ask: 'A trial’s registry entry lists “healed at 8 weeks” as its main outcome, but the paper highlights “healed at 4 weeks.” What is the worry?',
    replies: ['The sample was too small', 'The dropouts were counted wrongly', 'Selective reporting: the outcome may have been switched to look better', 'The p-value was misread'],
    right: 2,
    why: 'Reporting a different main outcome than the one registered suggests the best-looking result was picked after the fact. Ask for the registered outcome.',
  },
  {
    ask: 'A patient’s screening test is positive and the PPV is about 30%. Which explanation is most helpful?',
    replies: ['“You have it.”', '“The test is 95% accurate, so you are fine.”', '“There is a 30% error in the machine.”', '“Out of 100 people with a result like yours, about 30 have it, so we need another test to find out.”'],
    right: 3,
    why: 'It uses counts out of 100, is honest in both directions and names the next step. The others claim certainty, falsely reassure or misstate the number.',
  },
  {
    ask: 'Your brief says a drug “cuts risk by 40%.” What must you add so a reader can judge it?',
    replies: ['The baseline risk and the absolute difference', 'A louder headline', 'The drug company’s name only', 'A picture of the pill'],
    right: 0,
    why: 'A relative reduction means little without the baseline. “From 5% to 3%, 2 fewer per 100” shows the real size, along with harms and limits.',
  },
];
