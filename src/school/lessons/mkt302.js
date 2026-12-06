// MKT 302 — Marketing Research. Professor Seraphina Okpabi, the Brand Studio
// (the Launch Yard). Designing a study and asking good questions; surveys,
// interviews and focus groups; sampling and reading results; turning findings
// into a recommendation. Its stations: 0 the demonstration table (a jar of
// beads; a table of reasons), 1 the mock-up wall, 2 the focus-group table
// (Kofi: question cards, a group with a loud voice). Uses the 95% margin of
// error for a proportion (BUS 201's ground); MKT 303 owns A/B tests and CAC.
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'mkt302-1',
    title: 'Designing a study and asking good questions',
    minutes: 13,
    goals: [
      'Turn a business worry into a research question that a study can answer',
      'Tell exploratory, descriptive and causal studies apart',
      'Spot and fix a badly worded question',
    ],
    steps: [
      {
        say: 'Welcome to Marketing Research. I will say something unfashionable: most research fails before a single person is asked. It fails in the design.',
        board: {
          title: 'MKT 302 · Lesson 1: Designing a study',
          lines: [
            'From a worry to a research question',
            'Three kinds of study',
            'Where the data comes from',
            'Questions that get honest answers',
          ],
        },
      },
      { say: 'Research is not magic and not a vote. It is a way to replace a guess with evidence, at a price smaller than the cost of being wrong.' },
      { say: 'A firm that tests on the wrong people, or asks a question no answer can change, buys expensive confidence. A cheap, well-aimed study buys the truth.' },
      {
        say: 'Start with the decision. A business problem is what worries the owner. A research question is what a study can actually find out.',
        board: {
          title: 'From problem to question',
          lines: [
            'Business problem: “Our cold brew sales fell.”',
            'Decision at stake: cut price, fix something, or relaunch?',
            'Research question: “Which customers stopped buying it,',
            'and what reasons do they give?”',
          ],
        },
      },
      { say: 'My test is one sentence. If the answer is X, we will do this. If it is Y, we will do that. If you cannot finish it, do not run the study yet.' },
      {
        check: {
          ask: 'A café owner says, “I want to know about customers.” What is the best next step?',
          replies: [
            'Survey every customer on everything',
            'Ask which decision the answer would change, then write the question around it',
            'Hire a focus group right away',
            'Buy a report on the coffee industry',
          ],
          right: 1,
          why: '“About customers” is too wide to answer. Name the decision first, such as whether to extend hours, and the question follows from it.',
        },
      },
      {
        say: 'Studies come in three kinds, by what they do. Pick the kind that fits the question.',
        board: {
          title: 'Three kinds of study',
          lines: [
            'Exploratory: find the right questions (a few interviews)',
            'Descriptive: measure what is true (how many, how often)',
            'Causal: test whether A causes B (an experiment)',
            'Often in that order: explore, describe, then test',
          ],
        },
      },
      {
        check: {
          ask: 'A shop gives a coupon to a random half of its customers and compares what each half spends. What kind of study is that?',
          replies: ['Causal: an experiment', 'Exploratory', 'Descriptive only', 'Secondary research'],
          right: 0,
          why: 'Only the random split lets you say the coupon caused any difference, because the two halves are otherwise alike. That is an experiment.',
        },
      },
      { say: 'Data is secondary if it already exists (sales records, reports, census data) and primary if you collect it fresh. Check secondary first. It is cheap.' },
      {
        say: 'Now the part that decides everything: the wording of the questions. A badly worded question gets a confident, useless answer.',
        board: {
          title: 'Four ways to ruin a question',
          lines: [
            'Leading: pushes the answer (“Don’t you agree…”)',
            'Double-barreled: asks two things at once',
            'Vague: “often,” “recently,” “good”',
            'Hypothetical: “Would you buy…?” (a guess about the future)',
          ],
        },
      },
      {
        lab: {
          title: 'Four question cards at the focus-group table',
          at: 2,
          intro: 'Come to the focus-group table. Kofi has four cards from a bad survey. Each has a flaw. Find it.',
          steps: [
            {
              do: 'Read card 1',
              ask: '“Don’t you agree our friendly staff gives excellent service?” What is the flaw?',
              replies: ['It is leading: it pushes the answer', 'It is vague', 'It is double-barreled'],
              right: 0,
              why: '“Don’t you agree” and “excellent” tell the person what to say. Many people go along, so the result flatters you and teaches you nothing.',
            },
            {
              do: 'Read card 2',
              ask: '“How satisfied are you with our price and our quality?” What is the flaw?',
              replies: ['It is hypothetical', 'It asks two things at once', 'It is too short'],
              right: 1,
              why: 'Someone happy with quality but not price cannot answer one rating. You also cannot tell later which one the score meant.',
            },
            {
              do: 'Read card 3',
              ask: '“Do you shop here often?” What is the flaw?',
              replies: ['Leading', 'Double-barreled', 'Vague: “often” means something different to each person'],
              right: 2,
              why: 'Once a month is often to one person and rare to another. Ask for something countable, like “How many times did you shop here in the past 30 days?”',
            },
            {
              do: 'Read card 4',
              ask: '“Would you buy a $9 sandwich from us?” Kofi prefers a different question. Which one?',
              replies: ['“Do you like sandwiches?”', '“What did you buy for lunch the last time you were out?”', '“Is $9 too much?”'],
              right: 1,
              why: 'People are poor at predicting their own behavior, and a polite “yes” costs them nothing. What they actually did last time is the better evidence.',
            },
          ],
          record: 'In your own words: pick one card and rewrite its question so that it works.',
          after: 'Good eye. Kofi calls this question hygiene. Wash your questions before you ask them.',
        },
      },
      { say: 'Watch also for the order of your questions. A question about how much a shopper likes your staff can color the very next one about the whole store.' },
      { say: 'Two more habits. Use plain words your customer would use. And ask one thing per question, so the answer can only mean one thing.' },
      {
        check: {
          ask: 'Which survey question is best?',
          replies: [
            'How good and how cheap is our coffee?',
            'Wouldn’t you say our coffee is great?',
            'How many cups of our coffee did you buy in the past 7 days?',
            'Do you drink coffee often?',
          ],
          right: 2,
          why: 'It asks one thing, is countable, and is about the past. The others are double-barreled, leading or vague.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is “What did you do last time?” better than “Would you buy this?”',
          look: ['behavior', 'guess', 'past', 'polite', 'predict'],
          model: 'People are bad at predicting what they will do and tend to say yes to be polite. What they did last time is a fact they can report, so it is closer to what they will really do.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Now you fix one. Here is a question that is leading and double-barreled at once. Rewrite it as two neutral questions.',
        board: {
          title: 'Your turn: rewrite',
          lines: [
            'Flawed: “Don’t you think our new flavors are delicious',
            'and a great value?”',
            'Make two questions: one on taste, one on price.',
            'No pushing words. A scale is fine.',
          ],
        },
      },
      {
        code: {
          title: 'Rewrite a flawed question',
          kind: 'write',
          prompt: 'Rewrite “Don’t you think our new flavors are delicious and a great value?” as two neutral questions, one about taste and one about price. Each should end with a question mark.',
          starter: '',
          tests: [
            { name: 'Two questions', count: '\\?', min: 2, max: 2 },
            { name: 'One asks about taste', uses: '\\btast(e|es|ing|y)\\b', flags: 'i' },
            { name: 'One asks about price', uses: '\\b(price|cost|prices)\\b', flags: 'i' },
            { name: 'No pushing words', lacks: 'delicious|great|don.t you|wouldn.t you|agree|excellent', flags: 'i' },
            { name: 'Between 12 and 50 words', words: [12, 50] },
          ],
          hints: [
            'One sentence for taste, one for price. Each one must be a question.',
            'A neutral scale works well: “How would you rate the taste of our new flavors, from very poor to very good?”',
          ],
          solution: 'How would you rate the taste of our new flavors, from very poor to very good? How would you rate the price of our new flavors, from very poor to very good?',
          review: 'The professor looks for two separate questions, neutral wording, no hint of the wanted answer, and a scale or a countable answer.',
          after: 'Two questions, two clean answers. That is the fix for a double-barreled question: split it.',
        },
      },
      { say: 'Today in one line: start from the decision, pick the right kind of study, and ask one plain, neutral question at a time.' },
    ],
    recap: [
      'Start with the decision the answer will change, then write a research question that can be answered.',
      'Exploratory studies find questions, descriptive ones measure, causal ones test cause with an experiment.',
      'Check secondary data before collecting primary data.',
      'Good questions are neutral, single, specific and about what people did, not what they would do.',
    ],
    words: [
      { term: 'research question', means: 'a specific question a study can answer, tied to a decision' },
      { term: 'exploratory research', means: 'a small, open study to learn what to ask or measure' },
      { term: 'descriptive research', means: 'a study that measures how many, how often or how much' },
      { term: 'causal research', means: 'an experiment that tests whether one thing causes another' },
      { term: 'primary data', means: 'information collected fresh for your own question' },
      { term: 'secondary data', means: 'information that already exists, such as sales records or reports' },
      { term: 'leading question', means: 'a question worded to push the answer' },
      { term: 'double-barreled question', means: 'a question that asks two things at once' },
    ],
    homework: {
      deed: 'Turn a worry into a research question and five clean questions',
      how: 'Pick a small business or club you know. Write one worry it has, then the decision it would change, then one research question. Write five survey questions for it. Check each against the four flaws: leading, double-barreled, vague, hypothetical. Fix any that fail and note what you changed.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'mkt302-2',
    title: 'Surveys, interviews and focus groups',
    minutes: 14,
    goals: [
      'Choose between a survey, an interview and a focus group',
      'Lay out a short survey in a sound order with a fair scale',
      'Compute a Net Promoter Score',
    ],
    steps: [
      {
        say: 'Three tools do most of the work in marketing research. Each one answers a different kind of question, and each fails in its own way.',
        board: {
          title: 'MKT 302 · Lesson 2: Surveys, interviews, groups',
          lines: [
            'Quantitative or qualitative?',
            'Building a survey',
            'Interviews and the art of the probe',
            'Focus groups, and what they cannot do',
          ],
        },
      },
      {
        say: 'Qualitative research asks why, in depth, with a few people. Quantitative asks how many, with numbers, from many. They work best as a pair.',
        board: {
          title: 'Two kinds of answers',
          lines: [
            'Qualitative: words, stories, reasons (few people)',
            'Quantitative: counts, rates, scores (many people)',
            'Interviews first: learn what matters and in whose words',
            'Survey next: measure how many feel that way',
          ],
        },
      },
      { say: 'A survey is a fixed list of questions asked of many people the same way. It counts well, but it only hears what you thought to ask.' },
      {
        say: 'A good survey follows an order, uses a fair scale and stays short. People quit long surveys, and what is left is a biased group.',
        board: {
          title: 'Building a survey',
          lines: [
            'Open with a screener: is this person in your target?',
            'Easy questions first; personal ones (income) last',
            'Use a balanced scale with a middle: 1 to 5',
            'Test it on five people before it goes out',
          ],
        },
      },
      { say: 'A common scale is the five-point Likert scale: strongly disagree to strongly agree. Label every point in words, not bare numbers.' },
      {
        check: {
          ask: 'A survey opens with “What is your household income?” and then asks about coffee habits. What is the problem?',
          replies: [
            'Nothing: income is the key question',
            'A sensitive question first can make people quit or round off',
            'Income cannot be asked in a survey',
            'The scale is unbalanced',
          ],
          right: 1,
          why: 'Put easy, interesting questions first so people settle in. Personal ones go last, after trust is built, and with “prefer not to say” offered.',
        },
      },
      { say: 'Surveys have known biases. People answer to look good, called social desirability. Many lean toward “agree.” Question order can steer later answers.' },
      { say: 'Another is nonresponse: the people who skip your survey may differ from those who finish it. Short surveys and a clear purpose help.' },
      {
        say: 'A popular survey question asks: “How likely are you to recommend us to a friend, 0 to 10?” You sort the answers into three groups.',
        board: {
          title: 'Net Promoter Score',
          lines: [
            'Promoters: 9 or 10 · Passives: 7 or 8 · Detractors: 0 to 6',
            'NPS = % promoters − % detractors',
            'Example: 100 answers: 60 promoters, 25 passives, 15 detractors',
            'NPS = 60% − 15% = 45',
          ],
        },
      },
      {
        solve: {
          title: 'Compute a Net Promoter Score',
          prompt: 'A café gets 200 answers to the 0–10 recommend question: 90 are promoters (9–10), 70 are passives (7–8) and 40 are detractors (0–6). What is the Net Promoter Score?',
          answer: 25,
          tolerance: 0.5,
          hints: [
            'Turn each group into a percent of 200. Promoters: 90 ÷ 200.',
            'Promoters are 45% and detractors are 20%. Passives do not count. Subtract.',
          ],
          solution: 'Promoters: 90 ÷ 200 = 45%. Detractors: 40 ÷ 200 = 20%. Passives are left out. NPS = 45 − 20 = 25. The score runs from −100 to +100.',
          after: 'Plus 25. A single score is only a start. Compare it over time and ask the detractors why.',
        },
      },
      {
        say: 'Interviews work the other way: one person, 30 to 60 minutes, a loose guide, open questions. You are there to understand, not to confirm your idea.',
        board: {
          title: 'The art of the interview',
          lines: [
            'Ask for stories: “Tell me about the last time you…”',
            'Probe: “Say more about that.” “What happened next?”',
            'Stay quiet. Silence invites the next sentence.',
            'Record with permission; do not lead or correct',
          ],
        },
      },
      { say: 'Kofi never asks “would you?” He asks “when did you last?” You get stories, and stories show the cue, the reason and the workaround.' },
      {
        say: 'A focus group seats six to ten people with a moderator for an hour or two. It is good for hearing how people talk and for reactions to ideas.',
        board: {
          title: 'The focus group',
          lines: [
            '6 to 10 people, one moderator, a written guide',
            'Good for: language, reactions, first impressions',
            'Not for: counts or percentages (too few, not random)',
            'Risks: one loud voice, groupthink, hard to speak up',
          ],
        },
      },
      {
        lab: {
          title: 'Moderating a group at the focus-group table',
          at: 2,
          intro: 'Come to the focus-group table. Kofi is running a group of eight about a new granola. You are the moderator. Watch the room.',
          steps: [
            {
              do: 'Open the discussion',
              see: 'Tom speaks first and at length: “It is too sweet, nobody will like it.” Three people nod. Two look at the table. Dina, in the corner, says nothing.',
            },
            {
              do: 'Spot the danger',
              ask: 'What risk is now showing in the room?',
              replies: ['The sample is too small to count', 'One loud voice is steering the group', 'The questions are too hypothetical'],
              right: 1,
              why: 'Tom spoke first and strongly, and others are nodding along. In a group, a dominant voice can silence different views and pull everyone to one opinion, a risk called groupthink.',
            },
            {
              do: 'Bring in the quiet voice',
              ask: 'Which moderator move works best?',
              replies: ['“Tom is right, let’s move on.”', '“Dina, the last time you had granola, what was it like?”', '“Everyone who agrees with Tom, raise a hand.”'],
              right: 1,
              why: 'It invites the quiet person without putting her on the spot, and it asks about her own experience. A show of hands pushes everyone toward the loud view.',
            },
            {
              do: 'Hear Dina',
              see: 'Dina: “I thought it was just right. I had the usual brand last week, and that one is too sugary.” Two others now say they agree with Dina. The group’s view splits.',
            },
            {
              do: 'Judge what you may claim',
              ask: 'Afterwards, which claim may the team make?',
              replies: ['“60% of customers will like this.”', '“Several people found it too sweet, and several found it right, so test the sweetness.”', '“Dina is right and Tom is wrong.”'],
              right: 1,
              why: 'A group of eight is not random and cannot give percentages. It can show what the reactions are, which a survey can then measure.',
            },
          ],
          record: 'In your own words: what should a moderator do when one person dominates?',
          after: 'Good. A quiet person’s opinion is worth the same. That is the moderator’s job.',
        },
      },
      {
        check: {
          ask: 'A brand wants to know what share of its customers would pay $2 more. Which tool fits?',
          replies: ['A focus group of eight', 'Three long interviews', 'A survey of a few hundred random customers', 'Asking the staff'],
          right: 2,
          why: 'Counting “how many” needs a large, randomly chosen group and the same question for all. Groups and interviews can suggest the idea but cannot give a share.',
        },
      },
      {
        note: {
          prompt: 'Write two questions you would ask in an interview with a friend about a purchase they made last month.',
          example: '“Tell me about the last time you bought headphones.” “What nearly stopped you from buying?”',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: interview to learn what matters, survey to count it, use groups to hear reactions, and never mistake one for another.' },
    ],
    recap: [
      'Qualitative research explains why with a few people. Quantitative counts how many.',
      'A survey starts easy, saves personal questions, uses a balanced labeled scale and is piloted first.',
      'NPS = % promoters (9–10) − % detractors (0–6).',
      'Interviews ask for stories. Focus groups give reactions, not percentages, and a moderator guards the quiet voice.',
    ],
    words: [
      { term: 'qualitative research', means: 'studying why people act as they do, through words and stories' },
      { term: 'quantitative research', means: 'measuring how many or how much with numbers' },
      { term: 'Likert scale', means: 'a labeled agree–disagree scale, usually five points' },
      { term: 'social desirability bias', means: 'answering in a way that makes you look good' },
      { term: 'Net Promoter Score', means: 'the percent of promoters (9–10) minus detractors (0–6)' },
      { term: 'probe', means: 'a follow-up that asks a person to say more' },
      { term: 'groupthink', means: 'a group drifting to one view because dissent feels hard' },
    ],
    homework: {
      deed: 'Interview one person about a recent purchase for 15 minutes',
      how: 'Ask a friend or family member if you can interview them about something they bought in the past month. Ask for the story from first thought to afterwards, and use three probes such as “Say more” and “What happened next?”. Do not suggest answers. Write down the cue, the alternatives they considered and one thing that surprised you.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'mkt302-3',
    title: 'Sampling and reading results',
    minutes: 14,
    goals: [
      'Tell a random sample from a convenient one and spot sampling bias',
      'Compute a 95% margin of error for a survey percentage',
      'Say when two results are really different',
    ],
    steps: [
      {
        say: 'You will never ask everyone. So you ask a few and speak for the many. Whether that is honest depends entirely on how you chose the few.',
        board: {
          title: 'MKT 302 · Lesson 3: Sampling, reading results',
          lines: [
            'Population and sample',
            'Random and convenient samples',
            'Bias and error: two different troubles',
            'The margin of error',
          ],
        },
      },
      {
        say: 'The population is everyone you want to learn about. The sample is the part you actually ask. The list you draw from is the sampling frame.',
        board: {
          title: 'Population and sample',
          lines: [
            'Population: all students at one college',
            'Frame: the registrar’s email list',
            'Sample: the 400 who are drawn and asked',
            'A good sample is a small copy of the population',
          ],
        },
      },
      { say: 'Online polls anyone can click are self-selected. The people who care most answer, so they tell you about the eager, not about everyone.' },
      { say: 'In a simple random sample, everyone in the frame has an equal chance of being picked. That lets you reason about error. Convenience samples cannot.' },
      {
        say: 'There are other fair ways to sample. Stratified sampling splits the population into groups, such as class years, and samples each group at random.',
        board: {
          title: 'Ways to sample',
          lines: [
            'Simple random: everyone has an equal chance',
            'Stratified: random within each group (first-years…)',
            'Convenience: whoever is easy to reach (risky)',
            'Self-selected: whoever chooses to answer (risky)',
          ],
        },
      },
      {
        check: {
          ask: 'To learn how all students feel about campus food, a researcher surveys people leaving the gym. What is wrong?',
          replies: [
            'The sample is too small',
            'It is a convenience sample, and gym-goers may differ from all students',
            'There is no survey scale',
            'Nothing: students go to the gym',
          ],
          right: 1,
          why: 'People at the gym may eat and think differently from students who do not go. Bias like this is not fixed by asking more gym-goers.',
        },
      },
      { say: 'Some error is also unavoidable. Even a perfect random sample will land a little off, which is why every honest poll reports a margin.' },
      { say: 'Here is the key distinction. Random error is luck: a sample can be a bit off by chance. Bias is a flaw in how you chose people, and it leans one way.' },
      { say: 'A bigger sample shrinks random error. It does nothing to bias. A million people from a biased list is a very precise wrong answer.' },
      {
        lab: {
          title: 'The jar of beads at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. A jar holds 1,000 beads, 300 of them red. You do not know that. You will estimate the share by drawing.',
          steps: [
            {
              do: 'Draw 10 beads, four times',
              see: 'Four draws of 10, putting them back each time: 1 red, 4 red, 2 red, 5 red. That is 10%, 40%, 20% and 50%. The jar never changed.',
            },
            {
              do: 'Judge those draws',
              ask: 'What do four draws of 10 show about a sample of 10?',
              replies: ['Estimates from 10 beads swing a lot by luck', 'The jar changed between draws', 'Red beads are rare'],
              right: 0,
              why: 'The same jar gave 10% to 50%. A small sample can land far from the truth by chance alone, which is random error.',
            },
            {
              do: 'Draw 100 beads, four times',
              see: 'Four draws of 100: 27 red, 33 red, 31 red, 25 red. That is 27%, 33%, 31% and 25%. Much tighter, and all close to the jar’s true 30%.',
            },
            {
              do: 'Compare the two sizes',
              ask: 'What did a bigger sample do?',
              replies: ['Moved the estimates away from the truth', 'Tightened the estimates around the truth', 'Removed all the error'],
              right: 1,
              why: 'Bigger samples cluster closer to the true value, though not exactly on it. That tightening is what the margin of error measures.',
            },
            {
              do: 'Rig the jar',
              ask: 'Someone only draws from the top of the jar, where red beads settled. Will 1,000 draws fix it?',
              replies: ['Yes: more draws fix everything', 'No: the draws are biased, so more of them repeat the bias', 'Yes, if the draws are quick'],
              right: 1,
              why: 'The top of the jar is not a fair copy of the whole jar. Every draw leans the same way, so more draws only make you more sure of a wrong answer.',
            },
          ],
          record: 'In your own words: what changes when the sample grows, and what does not?',
          after: 'That is the whole of sampling in a jar: size controls luck, and method controls bias.',
        },
      },
      {
        say: 'The margin of error says how far a sample percentage may sit from the truth by chance. At 95% confidence, for a percentage p from n random answers:',
        board: {
          title: 'Margin of error (95%)',
          lines: [
            'margin = 1.96 × √( p × (1 − p) ÷ n )',
            'Worst case is p = 50%: margin ≈ 98 ÷ √n points',
            'n = 400: √400 = 20, so 98 ÷ 20 = ±4.9 points',
            'Four times the sample halves the margin',
          ],
        },
      },
      { say: 'Confidence is a statement about the method. At 95%, about 19 in 20 samples drawn this way would land within the margin of the truth.' },
      { say: 'Say 52% prefer the new flavor, from 400 random answers. The true share is probably between about 47% and 57%. That is what the number really says.' },
      {
        solve: {
          title: 'Margin of error',
          prompt: 'A random survey of 900 people finds 30% prefer a brand. Using 1.96 × √(p(1−p)/n), what is the 95% margin of error, in percentage points?',
          answer: 3,
          tolerance: 0.1,
          unit: 'points',
          accept: ['±3', '3.0', '2.99'],
          hints: [
            'p = 0.30, so p(1 − p) = 0.30 × 0.70 = 0.21. Divide by 900.',
            '0.21 ÷ 900 = 0.000233. The square root is about 0.01528. Multiply by 1.96.',
          ],
          solution: 'p(1 − p) = 0.30 × 0.70 = 0.21. 0.21 ÷ 900 = 0.000233. √0.000233 = 0.01528. × 1.96 = 0.0299, about 3.0 percentage points. So the true share is likely between 27% and 33%.',
          after: 'Plus or minus three points. This is the margin you will see in news polls, and now you know where it comes from.',
        },
      },
      {
        check: {
          ask: 'A survey of 400 finds 52% prefer Flavor A and 48% Flavor B, margin ±4.9 points. What may the team say?',
          replies: [
            'A is the winner',
            'B is the winner',
            'The gap is inside the margin, so there is no clear winner yet',
            'Both are equally popular, exactly',
          ],
          right: 2,
          why: 'A 4-point gap is inside the ±4.9 margin, so chance could explain it. Call a winner only with a bigger sample or a gap well past the margin, roughly twice it.',
        },
      },
      {
        check: {
          ask: 'To cut a margin of error from ±4.9 points to about ±2.5 points, roughly how much bigger must the sample be?',
          replies: ['Twice as big', 'About four times as big', 'Ten times as big', 'The same, with a better question'],
          right: 1,
          why: 'The margin falls with the square root of n. To halve it you need four times the sample. Going from 400 to 1,600 does it, and each extra answer costs the same.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a bigger sample not fix a survey that only reached the easy-to-reach people?',
          look: ['bias', 'random', 'representative', 'same direction', 'method'],
          model: 'More answers shrink random luck, but a biased sample leans the same way every time. If the wrong people are being asked, more of them just make the wrong picture sharper.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: choose the sample fairly, size it for the precision you need, and report the answer with its margin.' },
    ],
    recap: [
      'The population is who you want to learn about. The sample is who you ask. A random sample gives everyone an equal chance.',
      'Random error is luck and shrinks with size. Bias is a flaw in method and does not.',
      'Margin of error at 95% ≈ 1.96 × √(p(1 − p) ÷ n). At p = 50% that is about 98 ÷ √n points.',
      'A gap smaller than the margin is not a clear difference. Four times the sample halves the margin.',
    ],
    words: [
      { term: 'population', means: 'everyone you want to learn about' },
      { term: 'sample', means: 'the part of the population you actually ask' },
      { term: 'sampling frame', means: 'the list you draw your sample from' },
      { term: 'random sample', means: 'a sample where everyone in the frame has an equal chance of being picked' },
      { term: 'sampling bias', means: 'a flaw in who is chosen that pushes results one way' },
      { term: 'margin of error', means: 'how far a sample result may sit from the truth by chance, at a stated confidence' },
      { term: 'confidence level', means: 'how often such a method would capture the truth; 95% is common' },
    ],
    homework: {
      deed: 'Find a news poll and check its margin of error',
      how: 'Find a recent poll (a news site, a Gallup or Pew report) that gives its sample size and margin of error. Write down both. Check the margin with 98 ÷ √n (it should be near, often a little below the poll’s own). Then write one sentence on whether any gap the poll reports between two groups is bigger than the margin, and what the poll’s sampling method was.',
      link: 'https://www.pewresearch.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'mkt302-4',
    title: 'Turning findings into a recommendation',
    minutes: 13,
    goals: [
      'Move from data to a finding, an insight and a recommendation',
      'Set a decision rule before the data comes in and apply it with a margin of error',
      'Write a short recommendation with its evidence and limits',
    ],
    steps: [
      {
        say: 'You have the data. Now comes the part clients actually pay for: what should we do? A study that ends in a table has not finished its job.',
        board: {
          title: 'MKT 302 · Lesson 4: From findings to a recommendation',
          lines: [
            'Data, finding, insight, recommendation',
            'Deciding the rule before the data',
            'Writing a one-page recommendation',
            'Honest limits',
          ],
        },
      },
      {
        say: 'Data is raw numbers. A finding says what the data show. An insight says why it matters. A recommendation says what to do.',
        board: {
          title: 'Four steps up',
          lines: [
            'Data: 41 of 100 lapsed customers cite late delivery',
            'Finding: late delivery is the top reason they gave for leaving',
            'Insight: price is not the main thing driving them away',
            'Recommendation: fix delivery windows before cutting price',
          ],
        },
      },
      {
        lab: {
          title: 'The reasons table at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. A meal-kit company asked 100 lapsed customers why they left. Kofi tabulated the answers. Let’s find the story.',
          steps: [
            {
              do: 'Read the table',
              see: 'Late delivery: 41. Price: 18. Quality: 12. Moved away: 14. Other: 15. Total: 100. Each person gave one main reason.',
            },
            {
              do: 'Write the finding',
              ask: 'Which sentence is a finding?',
              replies: ['Customers hate us', '41 of 100 lapsed customers named late delivery as their main reason', 'We should cut prices'],
              right: 1,
              why: 'A finding states what the data show, with the number. “Customers hate us” overreaches and “cut prices” is a recommendation.',
            },
            {
              do: 'Find the insight',
              ask: 'What insight does the table support?',
              replies: ['Price matters more than delivery', 'Delivery matters more than price to those who left', 'Quality is perfect'],
              right: 1,
              why: 'Delivery (41) is more than twice price (18). People who left cite lateness far more than cost, so a price cut would miss the main cause.',
            },
            {
              do: 'Check what the table cannot say',
              ask: 'What does the table NOT tell you?',
              replies: ['What the leavers said', 'Whether fixing delivery would actually win them back', 'How many answered'],
              right: 1,
              why: 'People tell you why they left, not what would bring them back. A recommendation should include a small test of that before a big spend.',
            },
          ],
          record: 'In your own words: write the finding, the insight and a recommendation for this table.',
          after: 'That is the climb: number, meaning, action, and a note on what is still unknown.',
        },
      },
      { say: 'Say the insight in words a customer would use. “They left because we were late” beats “a delivery-related attrition driver.”' },
      { say: 'This climb is where researchers go wrong, jumping from a number to a big claim. Each step up needs the one below it to support it.' },
      {
        say: 'Decide the rule before you see the data, or you will bend it to fit what you hoped. Say in advance what result means go and what means stop.',
        board: {
          title: 'A decision rule, set in advance',
          lines: [
            'Launch if at least 20% say “definitely would buy,”',
            'judged by the LOW end of the 95% margin.',
            'Example: n = 1,000, result 40%: margin 1.96 × √(.4 × .6 ÷ 1000)',
            '= ±3.0 points. Low end = 37.0%, so launch.',
          ],
        },
      },
      { say: 'The rule can be different for each decision. A cheap, reversible test needs a lower bar than a launch that costs a million dollars.' },
      { say: 'Use the low end, not the headline number. It is the cautious reading, and stated intent tends to run ahead of real buying.' },
      {
        solve: {
          title: 'Apply a decision rule',
          prompt: 'A concept test: 400 random target customers, 28% say they “definitely would buy.” The 95% margin is 1.96 × √(.28 × .72 ÷ 400). What is the low end of the range, in percent? (Rule: launch if the low end is at least 20%.)',
          answer: 23.6,
          tolerance: 0.1,
          unit: '%',
          accept: ['23.6%', '23.60'],
          hints: [
            'Margin: .28 × .72 = .2016. Divide by 400, take the square root, multiply by 1.96.',
            '√(.2016 ÷ 400) = √.000504 ≈ .02245. × 1.96 ≈ .044, so the margin is 4.4 points. Subtract it from 28.',
          ],
          solution: '.28 × .72 = .2016. .2016 ÷ 400 = .000504. √.000504 ≈ .02245. × 1.96 ≈ .0440 = 4.4 points. Low end = 28 − 4.4 = 23.6%. That is above 20%, so the rule says go.',
          after: '23.6, above the line. The rule says launch, and the number tells you how much room there is.',
        },
      },
      {
        check: {
          ask: 'The rule is “launch if the low end is at least 20%.” A test finds 22% with a margin of ±4 points. What does the rule say?',
          replies: ['Launch: 22 is above 20', 'Do not launch yet: the low end is 18%', 'Launch: the margin does not matter', 'The rule cannot be used'],
          right: 1,
          why: 'The low end is 22 − 4 = 18%, under the 20% bar. The rule was set to be cautious, so it says not yet. A larger sample might narrow the margin.',
        },
      },
      {
        say: 'Now the report. Busy people read the top and little else. So lead with the answer, support it, say how you know, and be honest about limits.',
        board: {
          title: 'A one-page recommendation',
          lines: [
            '1. The recommendation, in one sentence, first',
            '2. Two or three findings that support it, with numbers',
            '3. How you know: who, how many, when, margin',
            '4. The risk or what you do not know, and the next step',
          ],
        },
      },
      { say: 'One recommendation, not five. If you list five, the reader picks the easy one, and may pick the wrong one. Rank them and say which comes first.' },
      { say: 'Charts help if plain. Start bars at zero, label the axes, and title the chart with its message: “Late delivery is the top reason.”' },
      {
        check: {
          ask: 'Which opening line is best for a one-page report?',
          replies: [
            'This study surveyed 100 people in March using an online panel.',
            'We recommend fixing delivery first, because 41% of lapsed customers cited late delivery.',
            'Results are below.',
            'There are many interesting findings.',
          ],
          right: 1,
          why: 'It leads with the action and the strongest reason. Method belongs lower on the page, where those who care can check it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why should you set the decision rule before you see the results?',
          look: ['bias', 'bend', 'before', 'honest', 'rule'],
          model: 'Once you see the data you are tempted to pick a rule that gives the answer you hoped for. A rule written first keeps you honest and lets others check you.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Now you write one. You are the researcher. Use the table from the demonstration table and write the memo to the owner.',
        board: {
          title: 'Your turn: the memo',
          lines: [
            'Data: 100 lapsed customers: late delivery 41, price 18,',
            'quality 12, moved 14, other 15',
            'Say what to do, why, how sure, and what is next',
            'Short: 3 to 5 sentences',
          ],
        },
      },
      {
        code: {
          title: 'Write a recommendation memo',
          kind: 'write',
          prompt: 'Write 3 to 5 sentences to the owner. Lead with a recommendation. Give the evidence (late delivery 41 of 100, price 18 of 100), one limit, and a next step.',
          starter: 'I recommend ',
          tests: [
            { name: '3 to 5 sentences', sentences: [3, 5] },
            { name: 'Leads with a recommendation', uses: '\\brecommend', flags: 'i' },
            { name: 'Uses the numbers (41 and 18)', uses: '\\b41\\b[\\s\\S]*\\b18\\b|\\b18\\b[\\s\\S]*\\b41\\b' },
            { name: 'Gives the reason with “because”', uses: '\\bbecause\\b', flags: 'i' },
            { name: 'Names a limit or what is unknown', uses: '\\b(only|limit|limitation|unknown|not sure|cannot|can.t|did not|small|caveat|but)\\b', flags: 'i' },
            { name: 'Gives a next step', uses: '\\b(next|test|pilot|follow|then|before)\\b', flags: 'i' },
            { name: 'Between 40 and 110 words', words: [40, 110] },
          ],
          hints: [
            'Sentence one: what to do. Sentence two: the evidence with 41 and 18. Sentence three: a limit. Sentence four: the next step.',
            'A limit: these people told us why they left, not what would bring them back. A next step: pilot a delivery fix with a small group first.',
          ],
          solution: 'I recommend fixing delivery windows before cutting prices, because late delivery was the main reason for 41 of 100 lapsed customers. Price was named by only 18 of 100, so a price cut would miss the biggest cause. The limit is that they told us why they left, not what would win them back. The next step is to pilot a guaranteed delivery window with a small group and see how many return.',
          review: 'The professor looks for the action first, correct use of the numbers, a stated limit, and a concrete next step. One recommendation, not a list.',
          after: 'That memo could go to an owner today. It leads with the answer, shows its evidence and is honest about what it does not know.',
        },
      },
      { say: 'Today in one line: research ends in a decision, so lead with the action, back it with numbers, and tell the truth about what you do not know.' },
    ],
    recap: [
      'Climb from data to a finding, an insight and a recommendation, and let each step rest on the one below.',
      'Set a decision rule before the data comes in, and judge by the low end of the margin.',
      'A one-page report leads with one recommendation, then evidence, method and limits.',
      'Be honest about what the study cannot say, such as what people would do, not only what they said.',
    ],
    words: [
      { term: 'finding', means: 'a plain statement of what the data show, with the number' },
      { term: 'insight', means: 'what a finding means for the business and why it matters' },
      { term: 'recommendation', means: 'the action the researcher advises, based on the evidence' },
      { term: 'decision rule', means: 'a test, set before seeing data, that says which result means go and which means stop' },
      { term: 'stated intent', means: 'what people say they will do, which often exceeds what they do' },
      { term: 'pilot', means: 'a small trial run before a full launch' },
    ],
    homework: {
      deed: 'Write a one-page recommendation from a small survey you run',
      how: 'Ask 15 to 20 classmates one question about a campus or club idea, with a scale. Before looking at the answers, write a decision rule. Then tally, compute the percent who agree and the 95% margin (98 ÷ √n at worst), and apply the rule. Write a one-page memo: recommendation first, two findings, how many you asked, and one limit.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'mkt302-5',
    title: 'Fixing a survey before anyone sees it',
    minutes: 12,
    goals: [
      'Write answer choices that do not overlap and leave nobody out',
      'Build a balanced scale and cut questions that change no decision',
      'Run a three-person pretest and act on what it shows',
    ],
    steps: [
      {
        say: 'Welcome to the practice unit. In unit one you learned to word a question. Today we fix the answers people tick, where most surveys quietly break.',
        board: {
          title: 'MKT 302 · Lesson 5: Fixing a survey',
          lines: [
            'Answer choices that work',
            'Balanced scales',
            'Cutting questions that change nothing',
            'The three-person pretest',
          ],
        },
      },
      { say: 'A broken answer list does not announce itself. People tick something, the numbers look fine, and you act on a result that means nothing.' },
      {
        say: 'Here is a real-looking mistake. Read this age question the way a 25-year-old would, and then the way a 17-year-old would.',
        board: {
          title: 'A broken answer list',
          lines: [
            'How old are you?',
            '[ ] 18–25    [ ] 25–35    [ ] 35+',
            'A 25-year-old fits two boxes.',
            'A 17-year-old fits none.',
          ],
        },
      },
      { say: 'Two rules fix it. Choices must be mutually exclusive, so each person fits one box. And they must be exhaustive, so each person fits at least one.' },
      { say: 'For age, that gives 18–24, 25–34, 35–44, 45 and over. If you only want adults, say so in the question, or add “Under 18” and end the survey politely.' },
      {
        check: {
          ask: 'Which set of choices for “How many people live in your home?” follows both rules?',
          replies: ['1–2, 2–4, 4+', '1, 2, 3, 4 or more', '1, 2, 3, 4', 'Few, some, many'],
          right: 1,
          why: 'Each person fits exactly one box, and “4 or more” catches everyone else. The first set overlaps, the third leaves out larger homes, and the last is vague.',
        },
      },
      { say: 'When you cannot list every answer, add a way out: “Other (please specify)”, “None of these” or “Prefer not to say”. Without one, people guess.' },
      {
        say: 'Scales have a rule of their own: balance. The same number of choices on the happy side as on the unhappy side, with a middle if a middle makes sense.',
        board: {
          title: 'Balanced and unbalanced',
          lines: [
            'Balanced: Very dissatisfied · Dissatisfied · Neither ·',
            'Satisfied · Very satisfied',
            'Unbalanced: Poor · Fair · Good · Very good · Excellent',
            'One bad word, four good ones: the scale leans for you.',
          ],
        },
      },
      {
        check: {
          ask: 'Which scale is balanced?',
          replies: [
            'Terrible · Poor · Fair · Good · Excellent',
            'Bad · OK · Good · Great · Amazing',
            'Poor · Fair · Good · Very good · Excellent',
            'Very unlikely · Unlikely · Neither · Likely · Very likely',
          ],
          right: 3,
          why: 'Two choices on each side of a neutral middle, and the words are true opposites. The others lean toward the positive side.',
        },
      },
      {
        say: 'Now length. Every question you add costs you some people, who quit halfway. So make each question earn its place with one test.',
        board: {
          title: 'The cut test',
          lines: [
            'For each question ask:',
            '“What would I do differently, depending on the answer?”',
            'No difference? Cut it.',
            'One question per decision, plus a few on who answered',
          ],
        },
      },
      { say: 'Easy questions first, personal ones last. A survey that opens with income gets quit. “What did you last order?” gets answered.' },
      {
        say: 'Last, the cheapest quality check there is: the pretest. Before you send a survey to anyone real, watch three people take it.',
        board: {
          title: 'The three-person pretest',
          lines: [
            'Ask each to say aloud what every question means',
            'Say nothing, just watch where they pause',
            'Time the whole thing',
            'Fix it, then test with new people',
          ],
        },
      },
      {
        lab: {
          title: 'Three testers at the focus-group table',
          at: 2,
          intro: 'Come to the focus-group table. Kofi has just watched three people pretest a coffee survey. Let us read what he wrote down.',
          steps: [
            {
              do: 'Read tester A’s note',
              ask: 'A asked, “Does ‘ride-share’ include taxis?” What does that tell you?',
              replies: ['A is a poor reader', 'The term is unclear, so define it or use plain words', 'The survey is too short'],
              right: 1,
              why: 'If one tester stumbles on a word, many real respondents will, and each will guess differently. Define the term or replace it.',
            },
            {
              do: 'Read tester B’s note',
              see: 'B stopped at “How old are you? 18–25, 25–35, 35+” and said, “I’m 25. Which one?” She picked the first at random.',
            },
            {
              do: 'Check the clock',
              ask: 'You promised “2 minutes.” Testers took 6, 7 and 9. What is the honest fix?',
              replies: ['Leave the promise and hope', 'Cut questions until it fits, or promise what it really takes', 'Tell people to hurry'],
              right: 1,
              why: 'People forgive a long survey that said so, and resent one that lied. Cutting questions with the cut test also raises the share who finish.',
            },
            {
              do: 'Compare the three notes',
              see: 'All three testers misread the same question: “How often do you use delivery?” One thought food, one parcels, one groceries.',
            },
          ],
          record: 'In your own words: what would you change in this survey, in order?',
          after: 'Three people found in ten minutes what three hundred would have buried in the data. That is the pretest.',
        },
      },
      {
        check: {
          ask: 'Two of three testers misread the same question. What now?',
          replies: [
            'Send the survey anyway; two out of three is a majority',
            'Reword the question, then retest with new people',
            'Delete the testers’ answers',
            'Add a second question that means the same thing',
          ],
          right: 1,
          why: 'A shared misreading is a flaw in the question, not in the people. After rewording, test on fresh eyes, since the first testers now know what you meant.',
        },
      },
      {
        note: {
          prompt: 'Pick a survey you have taken or could write. Apply the cut test to two of its questions. Which would you keep, and which would you cut?',
          example: 'I would cut “What is your favorite color?” because the color changes no decision.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Now you fix one. This question has a vague scale with no way out for someone who never buys takeout coffee. Make the choices countable and clean.',
        board: {
          title: 'Your turn: rewrite the choices',
          lines: [
            'Flawed: “How often do you buy takeout coffee?”',
            'Rarely · Sometimes · Often · Very often',
            'Make it countable, with no overlap',
            'Include a choice for people who never buy it',
          ],
        },
      },
      {
        code: {
          title: 'Rewrite a question and its choices',
          kind: 'write',
          prompt: 'Rewrite “How often do you buy takeout coffee? Rarely, sometimes, often, very often” as one question about a typical week, with countable choices that do not overlap, including a choice for people who buy none.',
          starter: '',
          tests: [
            { name: 'It is a question', uses: '\\?' },
            { name: 'Asks about a typical week', uses: '\\bweek\\b', flags: 'i' },
            { name: 'Has at least two numeric ranges', count: '\\d+\\s*[–-]\\s*\\d+', min: 2 },
            { name: 'Has a choice for none', uses: '\\b(0|zero|none|never)\\b', flags: 'i' },
            { name: 'No vague words', lacks: '\\b(rarely|sometimes|often|occasionally|frequently)\\b', flags: 'i' },
            { name: 'Between 15 and 70 words', words: [15, 70] },
          ],
          hints: [
            'Ask for a count, like times in a typical week, and list ranges: 0, 1–2, and so on.',
            'Make the last choice open-ended, like “8 or more times”, so nobody is left out.',
          ],
          solution: 'In a typical week, how many times do you buy takeout coffee? 0 times; 1–2 times; 3–4 times; 5–7 times; 8 or more times.',
          review: 'The professor looks for a countable time frame, ranges that do not overlap, a choice for none, and an open-ended top choice.',
          after: 'Countable, no overlap, nobody left out. Two people can now answer the same way and mean the same thing.',
        },
      },
      { say: 'Today in one line: choices that do not overlap, scales that do not lean, questions that earn their place, and three people who test it first.' },
    ],
    recap: [
      'Answer choices must not overlap and must leave nobody out; add Other or Prefer not to say when you cannot list them all.',
      'A balanced scale has as many choices on the negative side as the positive, with true opposites.',
      'Cut any question whose answer would not change a decision.',
      'Pretest with three people, fix what they stumble on, and test again with new ones.',
    ],
    words: [
      { term: 'mutually exclusive', means: 'answer choices that never overlap, so each person fits one' },
      { term: 'exhaustive', means: 'answer choices that leave nobody out' },
      { term: 'balanced scale', means: 'a scale with equal numbers of positive and negative choices' },
      { term: 'pretest', means: 'a trial run of a survey with a few people before it is sent' },
      { term: 'drop-off', means: 'people who start a survey and quit before the end' },
    ],
    homework: {
      deed: 'Pretest a 6-question survey on three people and fix it',
      how: '1. Write six questions about a real choice you face (a club event, a menu, a schedule).\n2. Check every answer list for overlap and gaps, and every scale for balance.\n3. Ask three people to take it while saying aloud what each question means. Write down every pause and misreading.\n4. Time each person.\n5. Rewrite the questions they stumbled on and save the before and after.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'mkt302-6',
    title: 'Interviews: probing and finding the themes',
    minutes: 13,
    goals: [
      'Ask follow-up probes that keep a person talking without steering them',
      'Take notes that separate what was said from what you think it means',
      'Group notes from several interviews into themes',
    ],
    steps: [
      {
        say: 'In unit one you met the interview. Today: the two skills that make it worth doing, probing while you talk and finding themes after.',
        board: {
          title: 'MKT 302 · Lesson 6: Interviews that work',
          lines: [
            'Probes: follow-ups that dig',
            'Notes: said versus meant',
            'Themes: grouping what you heard',
            'Reporting counts honestly',
          ],
        },
      },
      { say: 'Most interviewees give a first answer that is short and polite. The useful part is the second and third answer, and you get it by probing.' },
      {
        say: 'A probe is a short follow-up that asks for more of what they already said. It points back at their words and adds none of your own.',
        board: {
          title: 'Good probes',
          lines: [
            '“Tell me more about that.”',
            '“Can you give me an example?”',
            '“What happened next?”',
            '“How did you feel then?”',
          ],
        },
      },
      { say: 'Silence is also a probe. After an answer, count to four in your head. People often fill the gap with the thing they really wanted to say.' },
      {
        check: {
          ask: 'A customer says, “The line was too long.” Which follow-up is the best probe?',
          replies: [
            'So you want us to hire more staff, right?',
            'Can you tell me about the last time that happened?',
            'Don’t you think the wait was acceptable?',
            'Would you come back if the line were shorter?',
          ],
          right: 1,
          why: 'It asks for a real story in the person’s own words. The others lead, push a solution or ask for a guess about the future.',
        },
      },
      { say: 'Do not rush to fill the quiet yourself. The pause feels long to you and short to them, and your own words can steer them without your noticing.' },
      { say: 'Avoid “why” when it can sound like blame. “Why did you leave?” puts people on defense. “What was going on when you decided to leave?” gets the story.' },
      {
        say: 'Now notes. Write what the person said in their own words, as close as you can. Keep your interpretation in a separate column.',
        board: {
          title: 'Two columns',
          lines: [
            'Said (quote): “I waited 15 minutes and gave up.”',
            'Meant (your guess): wait time, maybe at lunch rush',
            'Never mix them in one line',
            'Ask permission before you record audio',
          ],
        },
      },
      {
        check: {
          ask: 'Which belongs in the “Said” column?',
          replies: [
            'She is frustrated with the staff',
            'Wait time is the main problem',
            '“I waited 15 minutes and just left.”',
            'She probably will not return',
          ],
          right: 2,
          why: 'It is a direct quote. The rest are your interpretations, which you may keep, but in the other column where you can check them later.',
        },
      },
      {
        say: 'After six or eight interviews, find the themes. Put each idea on its own sticky note or row, then group the notes that say the same thing.',
        board: {
          title: 'Grouping into themes',
          lines: [
            '1. One idea per note or row',
            '2. Group notes about the same thing',
            '3. Name each group in plain words',
            '4. Count how many people each theme came from',
          ],
        },
      },
      { say: 'Count people, not mentions. Someone who complains five times is still one person. With small n, say “5 of 8 people”, not a percentage.' },
      { say: 'Also look for the exception. One person who loves the thing the others hate is worth a follow-up call. Sometimes the exception is a market of its own.' },
      {
        lab: {
          title: 'Practice with Kofi’s transcripts',
          at: 2,
          intro: 'Come to the focus-group table. Kofi pinned up notes from eight interviews with café customers. You will probe and then group.',
          steps: [
            {
              do: 'Read interview 3',
              see: 'Customer 3 says, “I stopped coming on weekdays.” The interviewer waits four seconds. Customer 3 adds, “Honestly, I could never find a seat.”',
            },
            {
              do: 'Choose the next probe',
              ask: 'Which probe fits best after “I could never find a seat”?',
              replies: ['“Would more tables fix it?”', '“What do you do now when you want coffee on a weekday?”', '“Why not come on weekends?”'],
              right: 1,
              why: 'It asks what the person actually does today, which shows real behavior and the real competitor, instead of testing your own idea.',
            },
            {
              do: 'Sort the eight notes',
              see: 'Seating: 4 people. Price: 2. Slow service: 3. Loved the cinnamon rolls: 1. Some people mentioned two things.',
            },
            {
              do: 'Write the finding',
              ask: 'Which sentence reports the seating theme correctly?',
              replies: ['50% of customers want more seats', '4 of 8 interviewed customers named seating as a problem', 'Seating is the café’s biggest problem'],
              right: 1,
              why: 'Eight non-random people cannot give a percentage of all customers. Stating the count of those you talked to is accurate and still persuasive.',
            },
          ],
          record: 'In your own words: how would you follow up with the one person who loved the cinnamon rolls?',
          after: 'Notice what you did: you probed for behavior, separated said from meant and counted people, not mentions.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you count people rather than mentions when you group interview notes?',
          look: ['person', 'people', 'once', 'repeat', 'one'],
          model: 'One person can say the same thing many times, which makes a theme look bigger than it is. Counting how many different people raised it shows how widely it is felt.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Your turn. A customer tells you, “The line was too long.” Write three probes you could use, none of which leads or pushes a fix.',
        board: {
          title: 'Your turn: three probes',
          lines: [
            'Answer: “The line was too long.”',
            'Write three follow-up questions',
            'Each asks for a story, an example or a number',
            'None pushes a solution or leads',
          ],
        },
      },
      {
        code: {
          title: 'Write three probes',
          kind: 'write',
          prompt: 'The customer said, “The line was too long.” Write three follow-up probes as three separate questions. Ask for a story, an example or a number. Do not suggest a fix or lead the answer.',
          starter: '',
          tests: [
            { name: 'Three questions', count: '\\?', min: 3, max: 3 },
            { name: 'Asks about the last time or an example', uses: '\\b(last time|example|tell me|what happened|walk me through)\\b', flags: 'i' },
            { name: 'No leading', lacks: 'don.t you|wouldn.t you|isn.t it|right\\?|would you come back', flags: 'i' },
            { name: 'No pushed fix', lacks: '\\b(hire|more staff|more cashiers|second register)\\b', flags: 'i' },
            { name: 'Between 18 and 70 words', words: [18, 70] },
          ],
          hints: [
            'Try: “Can you tell me about the last time that happened?”',
            'Two more: “What did you do next?” and “How long do you think you waited?”',
          ],
          solution: 'Can you tell me about the last time that happened? What did you do next? How long do you think you waited before you left?',
          review: 'The professor looks for three genuine probes that ask for a story, an example or a number and that never lead the person or suggest a solution.',
          after: 'Three probes, none of them steering. That is how you get the second answer, and the real one.',
        },
      },
      { say: 'Today in one line: probe with their own words, keep said and meant apart, and report how many people said it.' },
    ],
    recap: [
      'A probe asks for more of what the person already said: an example, a story or what happened next.',
      'Silence works as a probe, and “What was going on when…” beats “Why did you…” which can sound like blame.',
      'Write quotes in one column and your interpretation in another.',
      'Group notes into themes and report the count of people, such as 4 of 8, not a percentage.',
    ],
    words: [
      { term: 'probe', means: 'a follow-up that asks someone to say more about what they just said' },
      { term: 'verbatim', means: 'in the person’s exact words' },
      { term: 'theme', means: 'an idea that comes up across several interviews' },
      { term: 'affinity grouping', means: 'sorting notes into groups that say the same thing' },
      { term: 'interview guide', means: 'a short list of topics and questions that keeps an interview on track' },
    ],
    homework: {
      deed: 'Interview two people for 10 minutes and group your notes',
      how: '1. Pick a real question, such as how classmates choose where to eat lunch.\n2. Ask two adult volunteers for 10 minutes each and ask permission before recording or taking notes.\n3. Ask for the last time they did it, and probe at least three times each.\n4. Write notes in two columns: said and meant.\n5. Put each separate idea on its own line and group the lines into two or three themes. Save the page.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'mkt302-7',
    title: 'How many people, and who is left out',
    minutes: 12,
    goals: [
      'Estimate the sample size needed for a chosen margin of error',
      'Work out the margin for a subgroup',
      'Spot nonresponse bias and compute a response rate',
    ],
    steps: [
      {
        say: 'In unit one you learned the 95% margin of error. Today you use it for the question every manager asks: “How many people do we need?”',
        board: {
          title: 'MKT 302 · Lesson 7: How many, and who is missing',
          lines: [
            'Sample size for a target margin',
            'Subgroups have bigger margins',
            'Response rate and who did not answer',
            'When the margin does not apply',
          ],
        },
      },
      {
        say: 'Here is unit one’s quick formula, turned around. The margin is about 98 divided by the square root of n, in points, at the worst case of 50%.',
        board: {
          title: 'The quick formulas',
          lines: [
            'Margin ≈ 98 ÷ √n (points)',
            'n ≈ (98 ÷ margin)²',
            'Margin ±10 → n ≈ 96',
            'Margin ±5 → n ≈ 384',
          ],
        },
      },
      { say: 'Notice the shape. To halve the margin you need four times the people. Going from 400 to 1,600 responses halves it, at four times the cost.' },
      { say: 'So “as many as possible” is a poor plan. Ask what margin the decision needs. A small test might live with ±10. A big launch might want ±3.' },
      {
        solve: {
          title: 'People needed for ±5 points',
          prompt: 'Using n ≈ (98 ÷ margin)², about how many random responses do you need for a margin of ±5 points? Round to a whole number.',
          answer: 385,
          tolerance: 6,
          accept: ['384', '385', '390'],
          hints: [
            'Divide 98 by 5 first. Then square the result.',
            '98 ÷ 5 = 19.6. And 19.6 × 19.6 = 384.16.',
          ],
          solution: '98 ÷ 5 = 19.6. Squared, 19.6² = 384.16. So about 385 random responses give a margin of about ±5 points.',
          after: 'About 385. That is why you see national polls built on about a thousand people: it gets you to ±3.',
        },
      },
      {
        check: {
          ask: 'A team has 400 responses and a margin of ±5. They want ±2.5. About how many responses do they need?',
          replies: ['800', '1,200', '1,600', '2,500'],
          right: 2,
          why: 'Halving the margin needs four times the sample: 400 × 4 = 1,600. The margin shrinks with the square root of n, not with n itself.',
        },
      },
      {
        say: 'Now the trap in every report. Your margin is for the whole sample. A part of the sample is smaller, so its margin is larger, sometimes much larger.',
        board: {
          title: 'Subgroups',
          lines: [
            'Whole sample: 400 people → ±4.9',
            'Only the 100 under 25 → 98 ÷ √100 = ±9.8',
            'Only the 25 who live far away → ±19.6',
            'A bigger gap is needed before you believe a split',
          ],
        },
      },
      {
        solve: {
          title: 'Margin for a subgroup',
          prompt: 'A survey has 400 random respondents, and 100 of them are under 25. Using 98 ÷ √n, what is the margin of error, in points, for the under-25 group alone?',
          answer: 9.8,
          tolerance: 0.1,
          unit: 'points',
          accept: ['±9.8', '9.80'],
          hints: [
            'Use only the size of the subgroup, 100, in place of 400.',
            'The square root of 100 is 10, so the margin is 98 ÷ 10.',
          ],
          solution: 'The subgroup has n = 100. √100 = 10. Margin ≈ 98 ÷ 10 = 9.8 points. That is twice the margin of the whole sample.',
          after: '9.8. Slice a sample into small groups and you slice the confidence along with it.',
        },
      },
      { say: 'A cautious rule: if the gap between two groups is smaller than the larger of their two margins, call it no clear difference.' },
      {
        say: 'There is a second problem the margin never counts. Who actually answered? Margin of error covers chance. It does not cover bias in who replied.',
        board: {
          title: 'Response rate and nonresponse bias',
          lines: [
            'Response rate = replies ÷ people invited',
            '300 invited, 84 replied → 28%',
            'The 72% who did not reply may differ',
            'Unhappy, busy or bored people reply less',
          ],
        },
      },
      { say: 'A 28% response rate is common for email surveys. Not a failure, but add a line: “28% replied, so the happiest and angriest may be over-represented.”' },
      {
        check: {
          ask: 'A survey of 5,000 customers gets 600 replies, mostly from people who are very happy or very angry. What does a ±4 margin tell you?',
          replies: [
            'Nothing about the bias: it covers chance only, not who chose to reply',
            'That the result is accurate to within 4 points',
            'That nonresponse does not matter',
            'That the sample is random',
          ],
          right: 0,
          why: 'The margin assumes a random sample and covers chance only. People who self-select to answer can be off by much more than the margin, in a direction you cannot measure.',
        },
      },
      { say: 'What helps: a reminder after three days, a short survey that works on a phone, and a stated length. Each raises the response rate.' },
      { say: 'And if your sample was not random at all, such as people you caught outside the gym, treat the margin as a rough guide only, and say so in the report.' },
      {
        note: {
          prompt: 'Think of a survey you might run. Who might not answer it? Write one way those people might differ from those who do.',
          example: 'Busy members might skip it, so my results may lean toward members with free time.',
        },
      },
      { pause: PAUSE },
      {
        say: 'One more on your own. Work out a response rate. Then tell me in a line whether you would worry.',
        board: {
          title: 'Your turn: response rate',
          lines: [
            '200 members were emailed the survey',
            '50 replied',
            'Rate = replies ÷ invited, as a percent',
            'What one line would you add to the report?',
          ],
        },
      },
      {
        solve: {
          title: 'Compute a response rate',
          prompt: 'A club emailed a survey to 200 members and 50 replied. What was the response rate, in percent?',
          answer: 25,
          unit: '%',
          accept: ['25%', '25.0'],
          hints: [
            'Response rate is replies divided by people invited.',
            '50 ÷ 200 = 0.25. Multiply by 100.',
          ],
          solution: '50 ÷ 200 = 0.25, which is 25%. Three out of four members did not reply, so say so in the report.',
          after: '25%. Fine to report, as long as you say who may be missing.',
        },
      },
      { say: 'Today in one line: size the sample to the decision, expect bigger margins in subgroups, and always say who did not answer.' },
    ],
    recap: [
      'Margin ≈ 98 ÷ √n, so a margin of ±5 needs about 385 random responses, and halving a margin needs four times the people.',
      'A subgroup has its own, larger margin, found from the subgroup’s own n.',
      'Response rate is replies ÷ invited; low rates risk nonresponse bias that the margin does not count.',
      'Reminders, short surveys and phone-friendly forms raise the response rate; say honestly who may be missing.',
    ],
    words: [
      { term: 'response rate', means: 'the share of invited people who answered' },
      { term: 'nonresponse bias', means: 'error from the people who did not answer being different from those who did' },
      { term: 'subgroup', means: 'a part of the sample, such as the people under 25' },
      { term: 'self-selection', means: 'people choosing for themselves whether to take part' },
      { term: 'diminishing returns', means: 'each added response improves the result less than the last' },
    ],
    homework: {
      deed: 'Work out the margin and response rate for a sample you invent',
      how: '1. Pick a real group, such as your class, club or building, and decide how many people you could invite.\n2. Choose the margin you could live with and use n ≈ (98 ÷ margin)² to find the responses you need.\n3. Assume a 30% response rate and work out how many people you would need to invite.\n4. Pick one subgroup you would want to compare and compute its margin if it is a quarter of the sample.\n5. Write the result as five lines on one page.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'mkt302-8',
    title: 'Cleaning, counting and checking your numbers',
    minutes: 13,
    goals: [
      'Spot and handle duplicates, impossible values and careless answers',
      'Tally results in a spreadsheet with the right base',
      'Check your own results for mistakes and for false cause',
    ],
    steps: [
      {
        say: 'Surveys end in a spreadsheet, and spreadsheets lie quietly. Today you practice the habits that keep your numbers honest before anyone sees them.',
        board: {
          title: 'MKT 302 · Lesson 8: Cleaning and checking',
          lines: [
            'Keep the raw file, clean a copy',
            'What to remove, and what not to',
            'Counts, percents and the base',
            'Sanity checks, and false cause',
          ],
        },
      },
      { say: 'Rule one: never edit your only copy. Save the raw export as it came, then clean a duplicate. If you make a mistake, you can start again.' },
      {
        say: 'Rule two: decide what counts as bad data before you look at the results, so you do not drop answers because you dislike them.',
        board: {
          title: 'Common reasons to remove a response',
          lines: [
            'A duplicate: the same person twice',
            'Impossible: age 212 or a date in the future',
            'Speeder: finished a 5-minute survey in 40 seconds',
            'Straight-liner: picked the same box all the way down',
          ],
        },
      },
      { say: 'Write the rule down, apply it to everyone, and note how many you removed and why. “Removed 10 of 130 responses” is an honest report line.' },
      { say: 'What you do not do: delete an answer because it disagrees with you. An unpopular answer is data. A careless one is noise. Learn to tell them apart.' },
      {
        lab: {
          title: 'The dirty table',
          at: 0,
          intro: 'Come to the demonstration table. A small survey export is laid out, with a few rows that look wrong. Let us clean it.',
          steps: [
            {
              do: 'Read the first rows',
              see: 'Row 4 and row 9 have the same email and the same answers, a minute apart. Row 12 says the respondent is 212 years old.',
            },
            {
              do: 'Decide on row 12',
              ask: 'What should you do with the “212” age?',
              replies: ['Keep it; it is the respondent’s answer', 'Mark it as missing for age, and keep their other answers if they look careful', 'Change it to 21'],
              right: 1,
              why: 'It is impossible, so do not use it. But you cannot know the true age, so do not guess, and the rest of the answers may still be fine.',
            },
            {
              do: 'Check row 15’s timing',
              see: 'Row 15 took 38 seconds on a survey that testers needed five minutes for, and chose “3” on every scale question.',
            },
            {
              do: 'Decide on row 15',
              ask: 'What should you do with row 15?',
              replies: ['Remove it as a speeder and straight-liner, by the rule written beforehand', 'Keep it; more data is better', 'Keep it but count it twice'],
              right: 0,
              why: 'It fits two of your rules for careless answers, and the rule was set beforehand. Keep a note of how many you removed.',
            },
          ],
          record: 'In your own words: write the one line you would put in a report about the cleaning.',
          after: 'Clean data is not data that agrees with you. It is data you can defend, row by row.',
        },
      },
      {
        say: 'Now count. In a spreadsheet, COUNTIF tallies how many cells hold a given answer. The percent is that count divided by the people who answered.',
        board: {
          title: 'Count, then percent',
          lines: [
            'Count of “Yes” = COUNTIF(B2:B121, "Yes")',
            'Percent = count ÷ valid answers to that question',
            '78 of 120 valid answers → 65%',
            'Check: the options should add to 100%, ±1 for rounding',
          ],
        },
      },
      {
        check: {
          ask: '130 people started, 10 were removed as careless, and 120 answered this question. 78 said Yes. What is the right percent?',
          replies: ['78 ÷ 130 = 60%', '78 ÷ 120 = 65%', '78 ÷ 100 = 78%', '78 ÷ 10 = 780%'],
          right: 1,
          why: 'Divide by the valid answers to that question, which is the base. Dividing by everyone who started counts removed rows as “No”.',
        },
      },
      { say: 'Always show your base: “65% (n = 120)”. If a question was only asked of some people, its base is smaller, and the reader needs to know.' },
      {
        say: 'For rating scales, many reports show the top-two-box: the share who chose the top two answers, such as 4 or 5 on a five-point scale.',
        board: {
          title: 'Top-two-box',
          lines: [
            '5-point scale, 120 answers:',
            '5 → 36   4 → 42   3 → 24   2 → 12   1 → 6',
            'Top two = 36 + 42 = 78',
            '78 ÷ 120 = 65%',
          ],
        },
      },
      {
        solve: {
          title: 'Top-two-box',
          prompt: '120 customers rated a new flavor from 1 to 5. The counts were 5 → 36, 4 → 42, 3 → 24, 2 → 12, 1 → 6. What percent chose 4 or 5?',
          answer: 65,
          unit: '%',
          accept: ['65%', '65.0'],
          hints: [
            'Add the 5 and 4 counts first, then divide by all 120.',
            '36 + 42 = 78. Then 78 ÷ 120.',
          ],
          solution: '36 + 42 = 78. 78 ÷ 120 = 0.65, which is 65%. Check that all the counts add to 120: 36 + 42 + 24 + 12 + 6 = 120.',
          after: '65%. And you checked that the counts add up before you trusted it.',
        },
      },
      { say: 'Round numbers make a good check. If every percent in your report is exactly 50 or exactly 100, ask whether the data or the formula is wrong.' },
      { say: 'Three sanity checks before you share anything: do the counts add up, do the percents add to about 100, and does any number look too good to be true?' },
      {
        say: 'Last, a check on your thinking. Two things that move together are not necessarily cause and effect.',
        board: {
          title: 'Together is not because',
          lines: [
            'Finding: customers who use the app buy more',
            'Maybe the app causes buying…',
            'Or loyal customers install the app',
            'Only an experiment separates the two',
          ],
        },
      },
      {
        check: {
          ask: 'People who take the loyalty card survey spend 30% more. What can you safely say?',
          replies: [
            'The survey makes people spend more',
            'Loyalty cards cause higher spending',
            'Survey takers spend more, but this does not show why',
            'Everyone should be given the survey',
          ],
          right: 2,
          why: 'The data show a link, not a cause. Maybe happier customers answer surveys and also spend more. Only a randomized test could tell.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you decide your rules for removing bad responses before you look at the results?',
          look: ['bias', 'rule', 'before', 'honest', 'dislike'],
          model: 'If I decide after seeing the results, I might drop answers because I dislike them. A rule set beforehand applies to everyone alike and keeps the cleaning honest.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: keep the raw copy, clean by rules set first, count with the right base, check that it adds up, and never read cause into a link.' },
    ],
    recap: [
      'Keep the raw file and clean a copy, using removal rules set before you look at results.',
      'Remove duplicates, impossible values, speeders and straight-liners, and note how many you removed.',
      'Percent = count ÷ valid answers to that question, and always show the base, such as n = 120.',
      'Check that counts add up, and do not read cause into two things that merely move together.',
    ],
    words: [
      { term: 'raw data', means: 'the export exactly as it came, before any cleaning' },
      { term: 'speeder', means: 'a respondent who finishes far faster than a careful reader could' },
      { term: 'straight-lining', means: 'choosing the same answer all the way down a list' },
      { term: 'base', means: 'the number of people a percentage is out of' },
      { term: 'top-two-box', means: 'the share who chose the top two answers on a scale' },
      { term: 'correlation', means: 'two things moving together, which does not prove one causes the other' },
    ],
    homework: {
      deed: 'Clean and tally a small made-up or real survey in a spreadsheet',
      how: '1. Open Google Sheets or Excel and enter at least 20 rows of answers to three questions, from your own mini-survey or invented ones. Put in two duplicates and one impossible value on purpose.\n2. Save a copy named raw and work on a second copy.\n3. Write your removal rules above the data and apply them.\n4. Use COUNTIF to tally one question and divide by the valid answers.\n5. Write one line for a report: how many you removed, and the result with its n.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'mkt302-9',
    title: 'From a manager’s request to a research brief',
    minutes: 12,
    goals: [
      'Turn “can you run a survey?” into a decision the study will serve',
      'Fill in a one-page research brief',
      'Agree the scope, timeline and deliverable in writing before starting',
    ],
    steps: [
      {
        say: 'Welcome to the job unit. Here you work the way people paid to do research work. Our first case starts with a sentence you will hear many times.',
        board: {
          title: 'MKT 302 · Lesson 9: From request to brief',
          lines: [
            'A request is not a study',
            'The kickoff conversation',
            'The one-page brief',
            'Scope, timeline, and a yes in writing',
          ],
        },
      },
      { say: 'Dana owns a juice bar. She says, “Can you run a survey for me?” Notice what she named: a method. She did not name a decision.' },
      { say: 'Your first job is to turn the method into a decision. Skip that, and the study ends in an argument about what the results were supposed to show.' },
      {
        say: 'You do it in one short kickoff conversation, with five questions. Write the answers down as she gives them.',
        board: {
          title: 'The kickoff: five questions',
          lines: [
            '1. What decision will this help you make, and by when?',
            '2. Who else weighs in on it?',
            '3. What do you already know or believe?',
            '4. What result would change your mind?',
            '5. What are the budget and the deadline?',
          ],
        },
      },
      {
        check: {
          ask: 'Which kickoff question should come first?',
          replies: [
            'How many people do you want surveyed?',
            'What decision will this help you make, and by when?',
            'Which survey tool do you prefer?',
            'Can you send me last year’s sales?',
          ],
          right: 1,
          why: 'The decision shapes every other choice: who to ask, what to ask, how many, how fast. Method questions come after it.',
        },
      },
      { say: 'Dana answers. She is deciding whether to launch a $30-a-month smoothie subscription. She must order blenders by the first of next month.' },
      { say: 'Question four is the one people skip. Dana says, “If under four in ten regulars are interested, I won’t do it.” That is her decision rule.' },
      {
        say: 'Now you write it up on one page. Researchers call it a brief. It is short on purpose, so that the client will read it and sign off.',
        board: {
          title: 'The one-page brief',
          lines: [
            'Background · the decision and its deadline',
            'Objectives · two or three questions to answer',
            'Audience and method · who, and how many',
            'Timeline and budget · Deliverable · what is out of scope',
          ],
        },
      },
      { say: 'Objectives are questions the study will answer, not tasks. “Do a survey” is a task. “How many regulars would pay $30 a month?” is an objective.' },
      {
        check: {
          ask: 'Which is a research objective?',
          replies: [
            'Send a survey link to customers',
            'Find out how many regular customers would pay $30 a month for a subscription',
            'Use Google Forms',
            'Make a report with charts',
          ],
          right: 1,
          why: 'An objective is a question with an answer the client can use. The others are methods and outputs, which come later.',
        },
      },
      { say: 'Scope is what you will not do. Dana will ask for more once work begins. Writing “out of scope: logo, opening hours” now saves an awkward talk.' },
      {
        say: 'Work backward from the decision date, and the timeline almost writes itself. Leave a buffer; something always slips.',
        board: {
          title: 'Work backward from the deadline',
          lines: [
            'Decision and blender order: the 1st',
            'Readout to Dana: three days before',
            'Analysis: 3 days · Fielding: 10 days',
            'Design and pretest: 5 days · Start: 3 weeks earlier',
          ],
        },
      },
      { say: 'Money is usually small. Free tools such as Google Forms do the surveying, so the real cost is your time and any thank-you gift. Put it in writing.' },
      { say: 'Last step: email the brief back and ask for a yes. “Reply to confirm, or tell me what to change.” A written yes protects you both.' },
      {
        lab: {
          title: 'Three draft briefs at the mock-up wall',
          at: 1,
          intro: 'Come to the mock-up wall. Three draft briefs are pinned up, each with something missing. Let us find what.',
          steps: [
            {
              do: 'Read draft 1',
              ask: 'Draft 1 says: “Objective: run a survey of customers.” What is missing?',
              replies: ['The decision it will serve and its deadline', 'A logo', 'A longer title'],
              right: 0,
              why: 'Without a decision the survey has no target, so nobody can say afterward whether it worked.',
            },
            {
              do: 'Read draft 2',
              see: 'Draft 2 has a decision and objectives, but no deadline and no line saying what is out of scope. Dana’s next email asks for a logo test as well.',
            },
            {
              do: 'Choose the fix',
              ask: 'Which addition to draft 2 protects the project most?',
              replies: ['A list of out-of-scope items and the dates', 'More colors', 'A bigger budget'],
              right: 0,
              why: 'A stated scope and timeline let you say “that is a separate study” politely, and give the client dates to hold you to.',
            },
            {
              do: 'Read draft 3',
              see: 'Draft 3 has everything, and at the bottom: “Reply to confirm.” Dana replied the same day: “Yes. Start Monday.”',
            },
          ],
          record: 'In your own words: which two lines of a brief protect you most, and why?',
          after: 'A brief is short, but it is the contract of the project. Good researchers rarely start without one.',
        },
      },
      {
        check: {
          ask: 'Halfway through, Dana says, “Can you also test logo ideas?” Best reply?',
          replies: [
            'Sure, add it in, no problem',
            'Say no and finish the survey',
            'It is outside this brief; I can add it as a separate study with its own time and cost',
            'Ignore the request',
          ],
          right: 2,
          why: 'It is polite and clear: you are not refusing, you are pricing it. Quietly adding work harms the first study and your schedule.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why write a brief before you design any survey?',
          look: ['decision', 'scope', 'agree', 'deadline', 'argue'],
          model: 'The brief records the decision, what the study will answer, and what is out of scope. It makes sure the client and I agree before work starts, so we do not argue about it afterward.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Your turn. Write the top of Dana’s brief: the decision, and two objectives, in three to five sentences.',
        board: {
          title: 'Your turn: the top of the brief',
          lines: [
            'Dana: a $30-a-month smoothie subscription',
            'Blender order due on the 1st',
            'She will stop if under 4 in 10 regulars are interested',
            'Write the decision and two objectives',
          ],
        },
      },
      {
        code: {
          title: 'Write the top of a brief',
          kind: 'write',
          prompt: 'In 3 to 5 sentences, write the top of Dana’s brief. State the decision and its deadline, give two objectives, and say when she will not go ahead.',
          starter: '',
          tests: [
            { name: '3 to 5 sentences', sentences: [3, 5] },
            { name: 'States the decision', uses: '\\bdecid', flags: 'i' },
            { name: 'Mentions the subscription', uses: '\\bsubscription\\b', flags: 'i' },
            { name: 'Gives two objectives', count: '\\b(objective|find out|learn|measure)\\b', min: 2, flags: 'i' },
            { name: 'States the rule for stopping', uses: '\\b(under|fewer than|less than|below)\\b[^.]*\\b(4|four|40)\\b', flags: 'i' },
            { name: 'Between 40 and 110 words', words: [40, 110] },
          ],
          hints: [
            'Sentence one: the decision and the date. Then two sentences that each start with an objective. End with the rule.',
            'The rule is Dana’s own: she stops if fewer than four in ten regulars are interested.',
          ],
          solution: 'Dana must decide by the 1st whether to launch a $30-a-month smoothie subscription. Objective one is to find out how many regular customers would pay $30 a month. Objective two is to learn which drinks they would want in it. She will not go ahead if fewer than four in ten regulars are interested.',
          review: 'The professor looks for a clear decision with a date, two objectives phrased as questions the study can answer, and Dana’s decision rule stated plainly.',
          after: 'That is the top of a real brief. A client can read it in thirty seconds and say yes or no.',
        },
      },
      { say: 'Today in one line: get the decision, write it into a one-page brief, and get a yes in writing before you build anything.' },
    ],
    recap: [
      'A request names a method; a brief names a decision. Turn one into the other in a short kickoff conversation.',
      'A brief covers background, objectives, audience and method, timeline and budget, and what is out of scope.',
      'Objectives are questions the study can answer, not tasks like “run a survey”.',
      'Email the brief back and get a written yes; new requests become separate studies.',
    ],
    words: [
      { term: 'research brief', means: 'a one-page agreement on the decision, objectives, method, timeline and deliverable' },
      { term: 'stakeholder', means: 'someone who has a say in the decision or will use the results' },
      { term: 'objective', means: 'a question the study will answer' },
      { term: 'scope', means: 'what the project does and does not include' },
      { term: 'scope creep', means: 'extra requests that slowly grow a project past what was agreed' },
      { term: 'deliverable', means: 'the thing you hand over at the end, such as a report' },
    ],
    homework: {
      deed: 'Write a one-page research brief for a real question',
      how: '1. Pick a real small decision from a club, a friend’s business or your own life.\n2. Ask the person who will decide the five kickoff questions, in person or by message, and write down the answers.\n3. Fill a page with: background, the decision and its date, two or three objectives, audience, method, timeline, budget, deliverable and what is out of scope.\n4. Send it to them and ask for a reply that confirms or corrects it. Save the page and the reply.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'mkt302-10',
    title: 'Fielding a survey with Google Forms and Sheets',
    minutes: 13,
    goals: [
      'Build a short survey in a free form tool with a clear consent note',
      'Collect only the data you need and protect the people who answer',
      'Send, remind, close, and read the results in a spreadsheet',
    ],
    steps: [
      {
        say: 'Now the tools. Most surveys in small businesses and clubs are built in a free form tool and read in a spreadsheet. You will do exactly that.',
        board: {
          title: 'MKT 302 · Lesson 10: Fielding a survey',
          lines: [
            'Build it in a form tool',
            'Consent and privacy',
            'Send, remind, close',
            'Read it in a spreadsheet',
          ],
        },
      },
      { say: 'Our case: Mia leads a running club of sixty members. She must choose one weekday evening for the weekly run. A short survey will settle it.' },
      { say: 'Google Forms and Microsoft Forms are free. They give you a link, collect answers, and put them in a table. The same ideas work in any tool.' },
      {
        say: 'Pick the question type that fits the answer. The wrong type makes the data harder to use.',
        board: {
          title: 'Question types',
          lines: [
            'Multiple choice: one answer from a list',
            'Checkboxes: several answers allowed',
            'Linear scale: a rating from low to high',
            'Short answer: a few words in their own voice',
          ],
        },
      },
      { say: 'Mia asks, “Which evenings could you run?” That needs checkboxes, because a member may be free on several nights. Multiple choice would force one.' },
      { say: 'Mark only the key questions as required. If every question is required, people who skip one give up and you lose the whole response.' },
      {
        say: 'Open with a short consent note: who you are and why you ask. People deserve to know before they hand over any answers.',
        board: {
          title: 'The consent note',
          lines: [
            'Who is asking, and why',
            'How long it takes, and that it is voluntary',
            'What you will do with the answers',
            'How to reach you with questions',
          ],
        },
      },
      {
        say: 'Collect only what you need. Mia does not need names or emails, so she will not ask. Fewer details means more honest answers and less to protect.',
      },
      {
        check: {
          ask: 'Mia wants to know which evening suits members. Which setup collects more than she needs?',
          replies: [
            'Checkboxes for evenings, anonymous',
            'Required full name, email, phone, home address and age',
            'One scale question about the usual run time',
            'An optional comment box',
          ],
          right: 1,
          why: 'None of those details change which evening wins. Extra personal data adds risk and costs honest answers. Ask only what the decision needs.',
        },
      },
      { say: 'Keep to adults. For anything sensitive, anyone under 18, or work inside a school or employer, ask first: special rules often apply.' },
      { say: 'Professional groups such as AAPOR and the Insights Association publish ethics codes. Core points: be honest, be voluntary, protect answers.' },
      {
        lab: {
          title: 'A form mock-up at the mock-up wall',
          at: 1,
          intro: 'Come to the mock-up wall. Mia’s first form is printed out and pinned up. Let us see what it does right and wrong.',
          steps: [
            {
              do: 'Read the form’s top',
              see: 'It opens with “Run Club Survey” and nothing else. The first question asks for your full name and email, both required.',
            },
            {
              do: 'Choose the first fix',
              ask: 'Which fix comes first?',
              replies: ['Add a consent note and drop the required name and email', 'Change the font', 'Add five more questions'],
              right: 0,
              why: 'People should know who asks and why, and Mia does not need names. Both fixes build trust, which raises honest answers.',
            },
            {
              do: 'Check the evening question',
              ask: 'It is multiple choice: “Which evening is best?” Mia knows some members are free on two nights. What should she change?',
              replies: ['Use checkboxes so members can pick every evening they could run', 'Nothing', 'Make it short answer'],
              right: 0,
              why: 'Checkboxes record all the nights each member can do, which lets her find the night that works for the most people.',
            },
            {
              do: 'Send a test response',
              see: 'Mia submits it herself. A new row appears in the linked sheet with a time stamp and one column per question. It works.',
            },
          ],
          record: 'In your own words: what are the three first things to fix on a form before you send it?',
          after: 'Consent, minimum data, the right question type, and a test run. That is a form people will answer.',
        },
      },
      {
        say: 'Always send a test response yourself and look at the sheet. You will catch missing options and broken settings before sixty members do.',
      },
      {
        say: 'Then send it. Share the link where the group already talks, say how long it takes, and set a close date. One reminder after three days lifts replies.',
        board: {
          title: 'Sending',
          lines: [
            'Message: what it is, how long, and the close date',
            'One link, in the place people already read',
            'One reminder after about three days',
            'Close the form on the date and say thank you',
          ],
        },
      },
      {
        check: {
          ask: 'Mia sent her survey on Monday and got 18 of 60 replies. What is the best next move?',
          replies: [
            'Send a friendly reminder after a few days and say when it closes',
            'Send a new reminder every hour',
            'Close it and report 30%',
            'Start over with a new form',
          ],
          right: 0,
          why: 'One polite reminder with a close date reliably lifts replies. Hourly messages annoy people and lower goodwill.',
        },
      },
      {
        say: 'Answers land in a linked spreadsheet, one row per person. Keep a raw copy, then use COUNTIF or a pivot table to count each answer.',
        board: {
          title: 'In the sheet',
          lines: [
            'One row per respondent, one column per question',
            'Checkbox answers sit in one cell, separated by commas',
            'COUNTIF(C2:C61, "*Tuesday*") counts cells containing it',
            'Keep a raw copy; work on a second',
          ],
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Think of a small group you belong to. What one decision could a five-question form settle for it, and who would you ask?',
          example: 'My book club: which month to start the next book. I would ask all twelve members.',
        },
      },
      {
        say: 'Your turn. Write the consent note for Mia’s form. Be brief, honest and warm.',
        board: {
          title: 'Your turn: the consent note',
          lines: [
            'Who: Mia, the run club leader',
            'Why: to pick the best evening',
            'How long, and voluntary',
            'What happens to the answers, and how to reach her',
          ],
        },
      },
      {
        code: {
          title: 'Write a consent note',
          kind: 'write',
          prompt: 'Write the opening note for Mia’s form in 3 to 6 sentences. Say who is asking and why, how long it takes, that it is voluntary and anonymous, and how members can ask questions.',
          starter: '',
          tests: [
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: 'Says who is asking', uses: '\\b(I am|I.m|this is) Mia\\b|\\bMia\\b', flags: 'i' },
            { name: 'Says how long', uses: '\\b\\d+\\s*(minutes?|min)\\b|\\bminute', flags: 'i' },
            { name: 'Says it is voluntary', uses: '\\bvoluntary\\b|\\byou can skip\\b|\\bno obligation\\b', flags: 'i' },
            { name: 'Says answers are anonymous or private', uses: '\\banonymous\\b|\\bconfidential\\b|\\bprivate\\b', flags: 'i' },
            { name: 'Says how to ask questions', uses: '\\b(questions|contact|reach me|email me|message me)\\b', flags: 'i' },
            { name: 'Between 40 and 110 words', words: [40, 110] },
          ],
          hints: [
            'Start with who you are and why: “I am Mia, and I am choosing the best evening for our weekly run.”',
            'Then: it takes two minutes, it is voluntary and anonymous, and questions go to you.',
          ],
          solution: 'Hi, I am Mia, and I lead our running club. I am choosing the best evening for our weekly run, and your answers will help me decide. The survey takes about two minutes. It is voluntary and anonymous, so please do not put your name in any answer. I will only use the results to pick the night. If you have questions, message me any time.',
          review: 'The professor looks for who is asking and why, how long it takes, voluntary and anonymous participation, what the answers are for, and a way to ask questions.',
          after: 'Short, warm and honest. People who read that know exactly what they are agreeing to.',
        },
      },
      { say: 'Today in one line: build a lean form, ask for consent first, collect only what you need, send it with a reminder, and keep the raw sheet safe.' },
    ],
    recap: [
      'Pick the question type that fits the answer, such as checkboxes when more than one answer can be true.',
      'Open with a consent note: who asks, why, how long, voluntary, what happens to the answers and how to ask questions.',
      'Collect only the data the decision needs, and take extra care with sensitive topics and anyone under 18.',
      'Test it yourself, send once with a close date, remind once, then count in a sheet from a raw copy.',
    ],
    words: [
      { term: 'consent note', means: 'an opening note that says who is asking, why, and that taking part is voluntary' },
      { term: 'anonymous', means: 'collected with no way to tell who gave which answer' },
      { term: 'data minimization', means: 'collecting only the information the decision needs' },
      { term: 'pivot table', means: 'a spreadsheet summary that counts and groups rows for you' },
      { term: 'time stamp', means: 'the date and time a form response arrived' },
    ],
    homework: {
      deed: 'Build and test a 5-question form with a consent note',
      how: '1. Open Google Forms or Microsoft Forms with your own account.\n2. Pick a real small decision from a club, family or friends and write five questions, using at least one checkbox question and one scale.\n3. Write a consent note at the top, and ask for no names or emails unless the decision needs them.\n4. Submit a test response yourself and open the linked sheet to see the row arrive.\n5. Save a screenshot of the form and the sheet. Send it only to adult volunteers.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'mkt302-11',
    title: 'Using data that already exists',
    minutes: 12,
    goals: [
      'Judge a source by who made it, when, how and who paid',
      'Find free public data on a place or a topic',
      'Make a rough size estimate and label its assumptions',
    ],
    steps: [
      {
        say: 'Often the fastest research is no new survey. Before you ask anyone, find what is already known. It is cheap and sharpens your questions.',
        board: {
          title: 'MKT 302 · Lesson 11: Data that already exists',
          lines: [
            'Where to look',
            'How to judge a source',
            'Search interest and reviews',
            'A rough market estimate',
          ],
        },
      },
      { say: 'Our case: Joe roasts coffee and sells it at a farmers’ market. He wonders about a stand in the next town, about 30,000 people. Where to start?' },
      {
        say: 'He starts with free public data. In the U.S., the Census Bureau’s QuickFacts gives population, age mix, income and more for towns and counties.',
        board: {
          title: 'Where to look first',
          lines: [
            'Government data: Census QuickFacts for a place',
            'Trade associations: reports on an industry',
            'Search interest: Google Trends for a topic over time',
            'Competitors: their menus, prices, and customer reviews',
          ],
        },
      },
      { say: 'Google Trends is useful but easy to misread. It shows relative interest on a scale where 100 is the peak, not how many people searched.' },
      {
        check: {
          ask: 'Google Trends shows “cold brew” at 80 in January and 40 in July in one town. What can you say?',
          replies: [
            'Sales of cold brew fell by half',
            'Searches for cold brew dropped by 40 people',
            'Search interest in July was about half of January’s level',
            'Cold brew is no longer popular',
          ],
          right: 2,
          why: 'The score is relative to the highest point, not a count. It shows interest moved, not sales or any number of people.',
        },
      },
      { say: 'Public reviews of competitors are a fair shortcut. Read them for themes, as with interviews, and follow the site’s rules: no copying, no names.' },
      {
        say: 'Now judge what you find. Not every source deserves trust. Ask four things every time.',
        board: {
          title: 'Judging a source',
          lines: [
            'Who made it, and who paid for it?',
            'When was it made?',
            'How was the data collected? How many people?',
            'Does it show its method, or only its conclusion?',
          ],
        },
      },
      { say: 'A report paid for by a cold brew maker may be accurate, but it leans toward good news about cold brew. Check its method before you rely on it.' },
      {
        lab: {
          title: 'Three sources on the table',
          at: 0,
          intro: 'Come to the demonstration table. Joe has pulled three sources on cold brew. You judge which to lean on.',
          steps: [
            {
              do: 'Read source A',
              see: 'A trade association report, two years old. It states its method: 2,000 U.S. adults, random sample, margin ±2.2 points.',
            },
            {
              do: 'Read source B',
              see: 'A blog post titled “Everyone is obsessed with cold brew!” It cites no data and names no author.',
            },
            {
              do: 'Read source C',
              see: 'A glossy report from a cold brew maker: “9 in 10 customers love cold brew.” It does not say how many customers were asked.',
            },
            {
              do: 'Rank the sources',
              ask: 'Which should Joe trust most for the general picture?',
              replies: ['A: it shows its method and sample', 'B: it is the most recent', 'C: it is the most positive'],
              right: 0,
              why: 'Source A tells you how the data was gathered, so you can judge it, even if it is two years old. B and C give conclusions with no method.',
            },
            {
              do: 'Decide how to use C',
              ask: 'How should Joe treat source C?',
              replies: ['As fact', 'As a claim to check, since the maker has a stake and gives no method', 'Throw it away completely'],
              right: 1,
              why: 'It may be partly true, but a maker has a reason to flatter its product. Check its claim against a source with a stated method.',
            },
          ],
          record: 'In your own words: which two questions would you ask of any source before using a number from it?',
          after: 'Method and motive. Check both before a number goes in your report.',
        },
      },
      { say: 'Secondary data was gathered for someone else’s question. It can show a market’s size and shape, not what your customers think of you.' },
      {
        say: 'With a few public numbers you can make a rough market estimate, called a Fermi estimate after the physicist who loved them. List your assumptions.',
        board: {
          title: 'A rough estimate for Joe',
          lines: [
            'Population 30,000 · 75% are adults → 22,500',
            '55% buy takeout coffee weekly → about 12,375 people',
            'They buy 2 cups a week at $4 each',
            'Weekly spend = 12,375 × 2 × $4',
          ],
        },
      },
      {
        solve: {
          title: 'A rough weekly spend',
          prompt: 'In a town of 30,000, assume 75% are adults and 55% of adults buy takeout coffee weekly. Each buys 2 cups a week at $4. What is the total weekly spend, in dollars? Round the number of buyers to a whole person first.',
          answer: 99000,
          tolerance: 600,
          unit: 'dollars',
          accept: ['$99,000', '99000', '99,000'],
          hints: [
            'Buyers first: 30,000 × 0.75 = 22,500 adults, then × 0.55.',
            '22,500 × 0.55 = 12,375 buyers. Multiply by 2 cups and by $4.',
          ],
          solution: '30,000 × 0.75 = 22,500 adults. × 0.55 = 12,375 buyers. 12,375 × 2 cups = 24,750 cups. × $4 = $99,000 a week.',
          after: 'About $99,000 a week. It is a guess built on guesses, so label every assumption and replace them with real data as you find it.',
        },
      },
      {
        check: {
          ask: 'Which sentence should go in Joe’s report beside the $99,000 estimate?',
          replies: [
            'Joe will earn $99,000 a week',
            'The town spends exactly $99,000 a week on takeout coffee',
            'A rough estimate that lists its assumptions and says to check them',
            'Source: the internet',
          ],
          right: 2,
          why: 'It labels the number as an estimate, lists the assumptions and says how to firm it up. It also avoids claiming that Joe would earn it all.',
        },
      },
      {
        note: {
          prompt: 'Name one decision you face. List two free sources you could check before asking anyone, and one question you would ask of each.',
          example: 'Choosing a gym: its reviews online, and its posted price list. Who wrote the reviews, and how recent are they?',
        },
      },
      { say: 'Check the date on old data. A figure from before a new competitor or a price jump may no longer describe the town.' },
      { say: 'Cite what you use. “Source: U.S. Census Bureau, QuickFacts, accessed this month” takes ten seconds and lets your reader check you.' },
      { pause: PAUSE },
      { say: 'Today in one line: look for existing data first, judge it by method and motive, and label every assumption in an estimate.' },
    ],
    recap: [
      'Start with existing data, such as government statistics, trade reports, search interest and public reviews, before collecting new data.',
      'Judge a source by who made it and paid for it, when, how it was collected and whether it shows its method.',
      'Google Trends shows relative interest, not counts of people or sales.',
      'A rough estimate multiplies labeled assumptions; say it is an estimate and cite your sources.',
    ],
    words: [
      { term: 'secondary research', means: 'using data that someone else already collected' },
      { term: 'source', means: 'where a fact or number came from' },
      { term: 'Fermi estimate', means: 'a rough calculation built from stated assumptions' },
      { term: 'assumption', means: 'a number or belief you take as given in a calculation' },
      { term: 'trade association', means: 'a group that serves one industry and often publishes research on it' },
      { term: 'citation', means: 'a note that says where a fact came from' },
    ],
    homework: {
      deed: 'Size a small market from free public data, with sources',
      how: '1. Pick a small real idea, such as a tutoring stand or a food stall in your town.\n2. Look up your town’s population and age mix on Census QuickFacts.\n3. Check Google Trends for your topic over the past year and write down what it does and does not show.\n4. Read ten public reviews of one competitor and note the themes.\n5. Write a half-page estimate with every assumption listed and every source cited.',
      link: 'https://www.census.gov/quickfacts',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'mkt302-12',
    title: 'Presenting results to the people who decide',
    minutes: 13,
    goals: [
      'Write an answer-first email and a three-slide summary',
      'Choose a chart that does not mislead',
      'Answer pushback on sample size and subgroups',
    ],
    steps: [
      {
        say: 'The study is done. Now comes the part that decides whether it matters: telling the people who decide, in a way they can use in minutes.',
        board: {
          title: 'MKT 302 · Lesson 12: Presenting results',
          lines: [
            'The answer-first email',
            'Three slides, no more',
            'Charts that tell the truth',
            'Answering pushback',
          ],
        },
      },
      { say: 'Back to Dana’s juice bar. She surveyed 120 regulars. 54% said they would be likely or very likely to join a $30-a-month smoothie subscription.' },
      { say: 'Her rule was in the brief: order blenders if at least 40% are interested, judged by the low end of the margin. Now tell her what happened.' },
      {
        solve: {
          title: 'The margin for Dana’s result',
          prompt: 'With 120 random respondents, use the quick formula 98 ÷ √n. What is the 95% margin of error, in points? Round to one decimal.',
          answer: 8.9,
          tolerance: 0.2,
          unit: 'points',
          accept: ['±8.9', '8.95', '9'],
          hints: [
            'The square root of 120 is a little under 11.',
            '√120 ≈ 10.95. Then 98 ÷ 10.95.',
          ],
          solution: '√120 ≈ 10.95. 98 ÷ 10.95 ≈ 8.9 points. So 54% ± 8.9: the true figure likely lies between about 45% and 63%.',
          after: 'About ±9. The low end is about 45%, above Dana’s line of 40%, so her rule says go.',
        },
      },
      {
        say: 'Lead the email with that answer. A busy owner may read three lines. Make those three lines enough to act on.',
        board: {
          title: 'The answer-first email',
          lines: [
            'Subject: Smoothie subscription — results and a recommendation',
            'Line 1: the recommendation, in one sentence',
            'Lines 2–3: the evidence, with numbers and the margin',
            'Then: one risk, one next step, who you asked and when',
          ],
        },
      },
      { say: 'Keep the language plain. “About half of regulars are interested” beats “a majority-adjacent proportion exhibited favorable purchase intent.”' },
      { say: 'Say what you did not find out. “These are stated intentions, so real sign-ups will likely be lower” is a strength, not a weakness. It earns trust.' },
      {
        check: {
          ask: 'Which opening line is best for Dana’s email?',
          replies: [
            'Attached are the results of the survey we ran.',
            'I surveyed 120 regulars between the 3rd and 12th using Google Forms.',
            'I recommend a small pilot: 54% are interested, at least 45% even at the low end.',
            'Many interesting results are below.',
          ],
          right: 2,
          why: 'It gives the action and the strongest reason up front. Method and attachments belong lower down, for the reader who wants to check.',
        },
      },
      {
        say: 'If you present slides, keep to three, one message each: the answer, the evidence, and what next. Put the title of each slide as its message.',
        board: {
          title: 'Three slides',
          lines: [
            'Slide 1: “Launch a small pilot: interest clears our bar”',
            'Slide 2: one chart, 54% with its range, and the 40% line',
            'Slide 3: next steps, risks and who does what by when',
            'Method and tables go in a handout, not on the slides',
          ],
        },
      },
      {
        lab: {
          title: 'Two charts at the mock-up wall',
          at: 1,
          intro: 'Come to the mock-up wall. Two charts of the same result are pinned up. One of them misleads. Let us find out which.',
          steps: [
            {
              do: 'Look at chart 1',
              see: 'Chart 1 shows two bars: “this year 54%” and “last year 48%”. The bars start at zero. The gap looks modest.',
            },
            {
              do: 'Look at chart 2',
              see: 'Chart 2 shows the same numbers, but the axis starts at 45%. The 54% bar looks nearly three times as tall as the 48% bar.',
            },
            {
              do: 'Judge them',
              ask: 'Which chart is the honest one, and why?',
              replies: ['Chart 2, because it shows the difference better', 'Chart 1, because bars start at zero so heights match the numbers', 'Neither can be honest'],
              right: 1,
              why: 'A bar’s height stands for its size. Cutting the axis at 45 makes a six-point gap look enormous and misleads the eye.',
            },
            {
              do: 'Check the labels',
              ask: 'What must every chart on your slides have?',
              replies: ['A message title, labeled axes and the n', 'Bright colors', 'A logo'],
              right: 0,
              why: 'The title tells people what to see, the labels say what is measured, and the n tells how many people stand behind it.',
            },
          ],
          record: 'In your own words: write a message title for a chart showing 54% against Dana’s 40% line.',
          after: 'Honest charts start bars at zero, name their message and show their n. They also win trust.',
        },
      },
      { say: 'Bring the handout. If someone wants the question wording, the sample or the cleaning notes, you can hand them over without slowing the meeting.' },
      { say: 'Now pushback. A good presentation meets questions. The two you will hear most are about sample size and about splitting the results.' },
      { say: 'One habit helps: when someone objects, say the objection back in your own words first. It shows you heard it and gives you a moment to think.' },
      {
        check: {
          ask: 'Dana’s co-owner says, “Only 120 people? That’s too few.” Best answer?',
          replies: [
            'You are right, we should start over',
            'The margin is about ±9 points, and the low end is still above our 40% line',
            'Sample size never matters',
            'Please do not question the study',
          ],
          right: 1,
          why: 'It turns “too few” into a number and shows that the decision survives it. If the range had crossed the line, the honest answer would be different.',
        },
      },
      {
        check: {
          ask: 'The co-owner asks, “Can you split it by age?” Only 18 respondents are under 25. What do you say?',
          replies: [
            'Yes, here is the exact percent for the 18',
            'I can show it, but with 18 the margin is about ±23, so don’t decide from it',
            'No, that is never allowed',
            'Age does not matter',
          ],
          right: 1,
          why: '98 ÷ √18 ≈ 23. A group that small barely narrows anything. Show it if asked, but warn that it cannot support a decision.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why should the email start with the recommendation instead of the method?',
          look: ['busy', 'read', 'act', 'first', 'decision'],
          model: 'Busy people may read only the first lines. If the recommendation is first they can act on it, and those who want the method can read on and check it.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Your turn. Write the email to Dana in four to seven sentences.',
        board: {
          title: 'Your turn: the email to Dana',
          lines: [
            '54% likely or very likely, n = 120, margin about ±9',
            'Her rule: go if the low end is at least 40%',
            'Intent runs ahead of buying',
            'Lead with a recommendation and a pilot',
          ],
        },
      },
      {
        code: {
          title: 'Write the answer-first email',
          kind: 'write',
          prompt: 'Write the email to Dana in 4 to 7 sentences. Lead with a recommendation. Use 54%, the margin of about 9 points and her 40% line, name one risk, and propose a pilot as the next step.',
          starter: 'Hi Dana, ',
          tests: [
            { name: '4 to 7 sentences', sentences: [4, 7] },
            { name: 'Gives a recommendation', uses: '\\brecommend', flags: 'i' },
            { name: 'Uses the 54% result', uses: '\\b54\\b' },
            { name: 'Mentions the margin', uses: '\\b(margin|±\\s*9|9 points|nine points|range)\\b', flags: 'i' },
            { name: 'Mentions the 40% line', uses: '\\b40\\b|\\bfour in ten\\b', flags: 'i' },
            { name: 'Names a risk', uses: '\\b(risk|intent|intentions|lower|may not|might not|unknown)\\b', flags: 'i' },
            { name: 'Proposes a pilot', uses: '\\bpilot\\b', flags: 'i' },
            { name: 'Between 60 and 150 words', words: [60, 150] },
          ],
          hints: [
            'Open with “I recommend…”, then the 54% and the margin, then the 40% line.',
            'The risk: people say they will buy more than they do. The next step: a small pilot.',
          ],
          solution: 'Hi Dana, I recommend launching a small pilot of the smoothie subscription. In the survey, 54% of 120 regulars said they were likely to join, with a margin of about 9 points. Even the cautious end, about 45%, is above your 40% line. The risk is that people often say they will buy more than they actually do, so real sign-ups may be lower. The next step is a pilot with about 30 regulars for a month before you order all the blenders. I can set it up this week.',
          review: 'The professor looks for the recommendation first, the correct use of 54%, the margin and the 40% rule, one honest risk, and a concrete next step.',
          after: 'That email can be read in thirty seconds and acted on. It is exactly what an employer wants from a researcher.',
        },
      },
      { say: 'Today in one line: lead with the recommendation, show an honest chart, name the risk, and meet pushback with numbers.' },
    ],
    recap: [
      'Lead the email with the recommendation and its strongest reason; put method and detail below.',
      'Three slides, each titled with its message, with one chart, bars from zero, labeled axes and the n.',
      'State the risk plainly, such as stated intent running ahead of real buying, and propose a next step like a pilot.',
      'Meet “too few people” with the margin, and warn that small subgroups cannot support decisions.',
    ],
    words: [
      { term: 'readout', means: 'the meeting or message where results are handed to the decision-makers' },
      { term: 'answer first', means: 'a style that opens with the conclusion and follows with the proof' },
      { term: 'truncated axis', means: 'a chart axis that does not start at zero, which exaggerates differences' },
      { term: 'pushback', means: 'questions or objections raised against your findings' },
      { term: 'handout', means: 'a page with the method and tables for those who want to check' },
    ],
    homework: {
      deed: 'Write an answer-first email and a one-chart slide from real numbers',
      how: '1. Take any small survey result you have, or use Dana’s 54% of 120.\n2. Work out the margin with 98 ÷ √n.\n3. Write an email of five or six sentences that opens with a recommendation, gives the number and margin, names one risk and proposes a next step.\n4. Make one slide in Google Slides with a message title and a bar chart whose bars start at zero, with labeled axes and the n.\n5. Show both to a friend and ask them to tell you the recommendation in ten seconds. Save both files.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'mkt302-13',
    title: 'Your project: choose the decision and plan the study',
    minutes: 13,
    goals: [
      'Pick a real decision that a small study can help with',
      'Write a decision sentence and a decision rule before collecting data',
      'Plan who you will ask, how many, and when, on one page',
    ],
    steps: [
      {
        say: 'This is your project unit: one real study, from first idea to finished memo, in four lessons. You do it in your own life, and you keep it.',
        board: {
          title: 'MKT 302 · Lesson 13: Plan your study',
          lines: [
            'Pick a real decision',
            'Write the decision rule first',
            'Choose who to ask and how many',
            'Put the plan on one page',
          ],
        },
      },
      { say: 'The lessons teach, and the homework is the project. Lesson 13 plans it, 14 runs it, 15 checks it, and 16 finishes and shows it.' },
      {
        say: 'Choose a decision that is real and small. A real person, which can be you, must be about to decide something, and what people say should matter.',
        board: {
          title: 'Good projects',
          lines: [
            'Which night should our club meet?',
            'Which flavors should a friend’s stall sell?',
            'Would classmates use a study group, and when?',
            'Should I start a small service, such as tutoring?',
          ],
        },
      },
      { say: 'Stay with adults and with topics that are not sensitive: no health, money troubles or private matters. For a harder subject, ask a teacher.' },
      {
        check: {
          ask: 'Which is the best project for this unit?',
          replies: [
            'Find out what everyone in the world thinks of coffee',
            'Learn how classmates’ finances affect their moods',
            'Help a friend decide which two of five flavors to sell at a weekend stall',
            'Prove that my product is the best one',
          ],
          right: 2,
          why: 'A real decision, a reachable group of adults and a clear question. The first is too wide, the second too personal, and the last starts with the answer.',
        },
      },
      { say: 'What you will finish: a one-page recommendation, backed by at least 20 survey replies and three short interviews. That is a real study, in small size.' },
      { say: 'Step one: write the decision sentence. “I must decide ___ by ___.” If the sentence will not come, the project is not ready.' },
      { say: 'Step two: turn it into a research question and two or three objectives, as in unit one. Each objective is a question the study can answer.' },
      {
        say: 'Step three is the one professionals skip and regret. Write your decision rule now, before any data comes in, so you cannot bend it later.',
        board: {
          title: 'A decision rule, in one breath',
          lines: [
            '“If at least 40% say they would come most weeks,',
            'I will start the group.',
            'If fewer than 40% say so, I will not,',
            'and I will use the interviews to learn why.”',
          ],
        },
      },
      { say: 'Step four: who and how many. Name the group in words, and say how you will reach them. Aim for 20 to 40 replies and three interviews.' },
      { say: 'Be honest about the sample. If you ask your own friends, it is a convenience sample. That is fine for a small project, if you say so in your report.' },
      {
        check: {
          ask: 'With 25 replies from your own classmates, what should you do about the margin of error?',
          replies: [
            'Quote ±2 points; the formula says so',
            'Call it rough, about ±20 points, and make no decision that turns on a small gap',
            'Ignore it; classmates are always right',
            'Ask 25 more of the same people',
          ],
          right: 1,
          why: '98 ÷ √25 ≈ 20 points, and a convenience sample is not random, so it is only a rough guide. Plan for decisions with a clear gap.',
        },
      },
      {
        say: 'Step five: put it all on one page. Work backward from your decision date, and leave room for something to go wrong.',
        board: {
          title: 'The one-page plan',
          lines: [
            'Decision sentence · Research question · Objectives',
            'Decision rule, written before data',
            'Who I will ask · How many · How I will reach them',
            'Tools, consent note, timeline, and a finish date',
          ],
        },
      },
      {
        lab: {
          title: 'Two student plans at the focus-group table',
          at: 2,
          intro: 'Come to the focus-group table. Kofi has two students’ plans to review. You will spot what each needs before it goes out.',
          steps: [
            {
              do: 'Read plan A',
              ask: 'Plan A says: “Decision: learn about what students think.” What is wrong?',
              replies: ['It names no decision it will change, and no date', 'It is too short', 'It uses a form'],
              right: 0,
              why: '“Learn about” is a topic, not a decision. A study with no decision can never say afterward whether it worked.',
            },
            {
              do: 'Read plan B’s rule',
              ask: 'Plan B’s rule says: “If people like it, I will go ahead.” What should it say?',
              replies: ['Nothing; it is fine', 'A number, such as “if at least 40% say they would come most weeks”', 'That friends are always right'],
              right: 1,
              why: '“Like it” can be bent to fit whatever results come in. A number written beforehand cannot.',
            },
            {
              do: 'Read plan B’s sample',
              see: 'Plan B’s sample is “my five closest friends.” Kofi circles it and writes beside it: who is missing?',
            },
            {
              do: 'Fix the sample',
              ask: 'What is the best fix?',
              replies: ['Ask the same five twice', 'Ask 20 to 40 people from the real group, and say how they were reached', 'Skip the survey'],
              right: 1,
              why: 'Close friends tend to agree with you, and five is too few. Ask the group you actually care about, and be honest about how you reached them.',
            },
          ],
          record: 'In your own words: what would you change first in plan A, and in plan B?',
          after: 'Decision, number and sample. Those three lines are what a plan needs before anything is sent.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why write the decision rule before you collect any data?',
          look: ['bias', 'bend', 'before', 'rule', 'honest'],
          model: 'After I see the results I might shape the rule to match the answer I wanted. A rule written first, with a number, keeps me honest and lets someone else check my reasoning.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Now you write the heart of your plan: the decision and the rule. If you have not picked a project yet, use the example on the board.',
        board: {
          title: 'Your turn: decision and rule',
          lines: [
            'I must decide ___ by ___.',
            'I will ask ___ people from ___.',
            'If at least ___% say ___, I will ___.',
            'If fewer, I will ___.',
          ],
        },
      },
      {
        code: {
          title: 'Write your decision and rule',
          kind: 'write',
          prompt: 'In 3 to 5 sentences, write your project’s decision and rule. Say what you must decide and by when, how many people you will ask, and what you will do if the result is high or low, with a number.',
          starter: '',
          tests: [
            { name: '3 to 5 sentences', sentences: [3, 5] },
            { name: 'Says what you must decide', uses: '\\bdecide\\b', flags: 'i' },
            { name: 'Gives a date or time limit', uses: '\\bby\\b', flags: 'i' },
            { name: 'Has a number for the rule', uses: '\\d+\\s*%|\\b\\d+\\s*(of|out of)\\b|\\b(half|one in|two in|three in|four in)\\b', flags: 'i' },
            { name: 'Says what happens either way', count: '\\bif\\b', min: 2, flags: 'i' },
            { name: 'Says what you will do', uses: '\\bI will\\b|\\bwe will\\b', flags: 'i' },
            { name: 'Between 35 and 100 words', words: [35, 100] },
          ],
          hints: [
            'Start with “I must decide … by …”. Then say how many people you will ask.',
            'Then two ifs: if the number is at least your line, I will…; if it is lower, I will…',
          ],
          solution: 'I must decide by Friday whether to start a Sunday study group for my statistics class. I will ask 25 classmates how often they would come. If at least 40% say they would come most weeks, I will start it. If fewer than 40% say so, I will not, and I will use three interviews to learn why.',
          review: 'The professor looks for a real decision with a date, the size of the group, a number in the rule, and a plan for both a high and a low result.',
          after: 'Decision, date, number, and both outcomes. That is a plan nobody can bend afterward.',
        },
      },
      { say: 'Today in one line: choose a real decision, write the rule with a number before you ask anyone, and plan an honest sample.' },
    ],
    recap: [
      'Choose a real, small decision for adults, on a topic that is not sensitive, with a date.',
      'Write a decision sentence, a research question and two or three objectives, then the decision rule with a number before any data.',
      'Name who you will ask, aim for 20 to 40 replies and three interviews, and be honest if the sample is a convenience sample.',
      'Put the plan, consent note and timeline on one page, working backward from your decision date.',
    ],
    words: [
      { term: 'decision sentence', means: 'one sentence that says what must be decided and by when' },
      { term: 'convenience sample', means: 'people chosen because they are easy to reach, not at random' },
      { term: 'pilot study', means: 'a small trial that runs before the full study or launch' },
      { term: 'timeline', means: 'the dates by which each step will be done' },
      { term: 'plan', means: 'the page that says what you will do, with whom and by when' },
    ],
    homework: {
      deed: 'Write the one-page plan for your project study',
      how: '1. Pick a real small decision for adults you can reach: a club, a friend’s stall, a study group or a small service of your own. Avoid health, money problems and private matters.\n2. Write the decision sentence, the research question and two or three objectives.\n3. Write the decision rule with a number before collecting anything.\n4. Say who you will ask, how you will reach them and how many. Aim for 20 to 40 replies and three interviews.\n5. Add a timeline that works backward from the decision date and save the page. You will use it in all four lessons.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'mkt302-14',
    title: 'Your project: collect the survey and the interviews',
    minutes: 13,
    goals: [
      'Build, pretest and send your survey, then keep it on schedule',
      'Invite and run three short interviews with permission',
      'Keep a field log so every number can be explained later',
    ],
    steps: [
      {
        say: 'Today the plan meets people. Keep it small, kind and on schedule. Your plan page from last lesson is the map, so keep it beside you.',
        board: {
          title: 'MKT 302 · Lesson 14: Collect',
          lines: [
            'Build and pretest the survey',
            'Invite enough people',
            'Three interviews',
            'A field log of everything',
          ],
        },
      },
      { say: 'The order matters. Build the form from your objectives, pretest it with three people, fix it, and only then send it to your group.' },
      {
        say: 'Before you press send, run the checklist. It takes five minutes and saves you from sending a broken survey to everyone.',
        board: {
          title: 'Before you send',
          lines: [
            'Every question links to an objective; 8 to 10 in all',
            'Consent note first; no names unless needed',
            'Answer lists do not overlap; scales are balanced',
            'Three testers took it; you sent yourself a test',
          ],
        },
      },
      { say: 'Now numbers. Not everyone you invite will answer. Say you need 25 replies and expect about three in ten of those invited to reply.' },
      {
        solve: {
          title: 'How many to invite',
          prompt: 'You need 25 survey replies and expect 30% of the people you invite to reply. About how many people should you invite? Round up to a whole person.',
          answer: 84,
          accept: ['84', '83', '85'],
          hints: [
            'Replies needed = invited × response rate, so invited = replies ÷ rate.',
            '25 ÷ 0.30 = 83.3. You cannot invite part of a person.',
          ],
          solution: '25 ÷ 0.30 ≈ 83.3, so invite 84 people. Many project groups are smaller than that; if yours is, invite everyone you can reach and send a reminder.',
          after: '84. If your group is smaller, ask them all, and say in the report how many there were.',
        },
      },
      { say: 'Send it with a clear note: what it is, how long it takes and the close date. Send one reminder after about three days. Do not nag.' },
      {
        check: {
          ask: 'Three days after sending to 84 people, you have 9 replies. What now?',
          replies: [
            'Close the survey and report 9 replies',
            'Send one friendly reminder with the close date, and scan early answers for problems',
            'Send a reminder every hour',
            'Change the questions to be shorter and resend to the same people',
          ],
          right: 1,
          why: 'One reminder helps, and early replies are your last chance to spot a confusing question. Changing questions after sending makes early and late answers hard to compare.',
        },
      },
      { say: 'If you do find a mistake, fix it, and write a line in your log with the date and which answers came before the fix. Never quietly change it.' },
      { say: 'Interviews: three is enough for a small project. Ten to fifteen minutes each, with adults in your target group, ideally not your closest friends.' },
      {
        say: 'Invite them in a short message, and make it easy to say no. Never pressure anyone, and thank everyone who tries.',
        board: {
          title: 'The interview invitation',
          lines: [
            'Who you are, and what the project is for',
            'How long: about 10 minutes, any time that suits them',
            'Voluntary; they can skip any question or stop',
            'Ask permission to take notes; keep their name private',
          ],
        },
      },
      {
        say: 'In the interview, use what you practiced: ask about the last time, probe, let silence work, and keep quotes and your thoughts in separate columns.',
      },
      {
        check: {
          ask: 'An interviewee says, “It’s fine.” What do you do?',
          replies: [
            'Move to the next question',
            'Probe: “Tell me about the last time you used it. What happened?”',
            'Tell her why you think it is good',
            'Say, “Don’t you think it’s great?”',
          ],
          right: 1,
          why: '“Fine” is a polite non-answer. A probe for a real story turns it into something you can use, without leading her.',
        },
      },
      {
        check: {
          ask: 'A friend says, “I’d rather not do the interview.” What is the right response?',
          replies: [
            'Explain why it is important to you and ask again',
            'Thank them kindly and move on to someone else',
            'Offer a favor in return',
            'Ask them to just answer one question',
          ],
          right: 1,
          why: 'Taking part must be voluntary. Pressure spoils the answers, and respect for a no is the first rule of research ethics.',
        },
      },
      {
        say: 'Keep a field log throughout: dates, who you invited, how many replied, problems and changes. It makes your numbers explainable.',
        board: {
          title: 'The field log',
          lines: [
            'Date · what I did · how many invited · how many replied',
            'Problems: confusing question, broken link, low replies',
            'Changes made, with the date',
            'Interviews: date, length, permission given',
          ],
        },
      },
      {
        note: {
          prompt: 'Write down exactly how you will reach your 25-plus people and your three interviewees this week, and the day you will send your reminder.',
          example: 'I will post the link in our club chat on Monday, remind on Thursday, and ask three members to talk on Friday.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Your turn. Write the invitation for your interviews. Make it warm and short, and make it easy to say no.',
        board: {
          title: 'Your turn: the invitation',
          lines: [
            'Who you are and what the project is for',
            'About 10 minutes, whenever suits them',
            'Voluntary, and permission to take notes',
            'Their name stays private',
          ],
        },
      },
      {
        code: {
          title: 'Write the interview invitation',
          kind: 'write',
          prompt: 'Write your interview invitation in 3 to 6 sentences. Say who you are and what it is for, how long it takes, that it is voluntary, that you will ask permission to take notes, and that their name stays private.',
          starter: '',
          tests: [
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: 'Says how long', uses: '\\b\\d+\\s*(minutes?|min)\\b|\\b(ten|fifteen)\\s+minutes\\b', flags: 'i' },
            { name: 'Says it is voluntary', uses: '\\bvoluntary\\b|\\bno pressure\\b|\\bfeel free to say no\\b|\\bsay no\\b', flags: 'i' },
            { name: 'Mentions notes', uses: '\\bnotes?\\b', flags: 'i' },
            { name: 'Says names stay private', uses: '\\b(private|anonymous|confidential|keep your name)\\b', flags: 'i' },
            { name: 'Says what it is for', uses: '\\b(project|class|study|decide|decision)\\b', flags: 'i' },
            { name: 'Between 45 and 120 words', words: [45, 120] },
          ],
          hints: [
            'Open with who you are and what the project helps you decide.',
            'Then: about 10 minutes, voluntary, notes with your permission, name kept private.',
          ],
          solution: 'Hi, I am working on a small class project to help me decide whether to start a Sunday study group. Could I ask you a few questions for about 10 minutes, whenever suits you? It is completely voluntary, and you can skip any question or say no with no pressure. With your permission I will take notes, and I will keep your name private. Thank you either way.',
          review: 'The professor looks for who is asking and why, the time it takes, voluntary participation, permission for notes, and privacy, in a short, warm message.',
          after: 'Short, warm and easy to say no to. That is an invitation people trust.',
        },
      },
      { say: 'Today in one line: invite enough people, ask honestly, remind once, respect every no, and write everything in the log.' },
    ],
    recap: [
      'Pretest and run the checklist before sending, and invite more people than the replies you need: invited = replies ÷ response rate.',
      'Send one clear note with a close date and one reminder; do not change questions after sending without logging it.',
      'Run about three short interviews with permission, probing with real stories and respecting every no.',
      'Keep a field log of dates, numbers, problems and changes so your results can be explained.',
    ],
    words: [
      { term: 'field log', means: 'a dated record of what you did while collecting data' },
      { term: 'fielding', means: 'the stage of a study when the survey is out and answers are coming in' },
      { term: 'reminder', means: 'a single follow-up message to those who have not replied' },
      { term: 'voluntary', means: 'taken part in by choice, with no pressure' },
      { term: 'target group', means: 'the people whose views the study is meant to find out' },
    ],
    homework: {
      deed: 'Send your survey and run three interviews, with a field log',
      how: '1. Build your survey from your plan, run the checklist and pretest it with three adults.\n2. Send it with a consent note and a close date. Send one reminder after three days.\n3. Invite three adults to a 10-minute interview and respect any no. Ask permission before taking notes.\n4. In each interview, ask about the last time, probe at least three times and write quotes and your thoughts in two columns.\n5. Keep a field log of dates, invited, replies, problems and changes. Aim for at least 20 replies.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'mkt302-15',
    title: 'Your project: clean, count and test your findings',
    minutes: 13,
    goals: [
      'Clean your data by rules written beforehand and tally the results',
      'Work out an honest range and apply your decision rule',
      'Find the themes in your interviews and weigh them against the survey',
    ],
    steps: [
      {
        say: 'Data is in. Today you turn it into findings you can defend. You will use almost everything from the practice unit, so keep your notes handy.',
        board: {
          title: 'MKT 302 · Lesson 15: Check and improve',
          lines: [
            'Clean by rules set beforehand',
            'Count, percent, and an honest range',
            'Apply your decision rule',
            'Weigh the survey against the interviews',
          ],
        },
      },
      { say: 'Step one: save the raw file untouched, and work on a copy. Then write your cleaning rules at the top of the copy before you look at any results.' },
      { say: 'Apply them to everyone alike: duplicates, impossible values, speeders and straight-liners. Count how many you removed and write it in your log.' },
      {
        say: 'Step two: tally. For each question, count the answers and divide by the valid answers to that question. Always write the base next to the percent.',
        board: {
          title: 'Your tally',
          lines: [
            'Replies collected: 28 · removed by rule: 3 · valid: 25',
            'Question 1: 11 said they would come most weeks',
            '11 ÷ 25 = 44%  (n = 25)',
            'Check: the options add to 100%, give or take rounding',
          ],
        },
      },
      {
        lab: {
          title: 'A tally, checked at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. A student’s tally is laid out: 28 replies, 3 removed. Let us check it before it goes in a report.',
          steps: [
            {
              do: 'Check the base',
              ask: '11 of the 25 valid replies said “most weeks.” What percent is that?',
              replies: ['44%', '39%', '11%'],
              right: 0,
              why: '11 ÷ 25 = 0.44. Using 28 would give 39%, which wrongly counts the three removed rows as “no.”',
            },
            {
              do: 'Work out the rough margin',
              ask: 'Using 98 ÷ √25, what is the rough margin, in points?',
              replies: ['About 20', 'About 10', 'About 5'],
              right: 0,
              why: '√25 = 5, and 98 ÷ 5 = 19.6, so about 20 points. With a small, non-random sample, treat it as a rough guide only.',
            },
            {
              do: 'Apply the rule',
              see: 'The rule says: go if at least 40% would come most weeks. The result is 44%, but the range runs from about 24% to 64%.',
            },
            {
              do: 'Choose the honest statement',
              ask: 'Which sentence in the report is honest?',
              replies: [
                '44% beat our 40% line, so the answer is yes',
                '44%, but the range is wide with 25 replies, so I recommend a two-week pilot',
                'The survey proved the group will fail',
              ],
              right: 1,
              why: 'It reports the number and its uncertainty and turns the unclear result into a cheap test. Calling a 4-point lead a clear yes overstates what 25 people can show.',
            },
          ],
          record: 'In your own words: how would you report your own result in two sentences?',
          after: 'A number, its range and an honest next step. That is how careful researchers report a small study.',
        },
      },
      {
        say: 'Step three: the range. Use the quick margin 98 ÷ √n, and say plainly that your sample is small, and not random if it was not.',
        board: {
          title: 'Your range',
          lines: [
            'Margin ≈ 98 ÷ √n (points)',
            'n = 25 → ±19.6 · n = 36 → ±16.3 · n = 100 → ±9.8',
            'Range = result − margin  to  result + margin',
            'Convenience sample: a rough guide, and say so',
          ],
        },
      },
      { say: 'Compare the whole range with your rule, not just the headline number. The decision rule you wrote in lesson 13 stays exactly as you wrote it.' },
      {
        solve: {
          title: 'The low end of the range',
          prompt: 'A project has 30 valid survey replies, and 21 say yes, which is 70%. The rough margin is 98 ÷ √30, about 17.9 points. What is the low end of the range, in percent? Round to one decimal.',
          answer: 52.1,
          tolerance: 0.2,
          unit: '%',
          accept: ['52.1%', '52'],
          hints: [
            'The low end is the result minus the margin.',
            '70 − 17.9.',
          ],
          solution: '70 − 17.9 = 52.1. So the range is about 52% to 88%. If the decision rule needed at least 50% at the low end, this result would just pass.',
          after: '52.1. And with 30 people, even a strong 70% leaves a wide range.',
        },
      },
      {
        check: {
          ask: 'Your rule says “go if at least 50% say yes.” You find 52% from 25 classmates. What do you report?',
          replies: [
            'Go: 52 is above 50',
            'Close to the line; ±20 cannot settle it, so recommend a small pilot',
            'No go: the sample is too small to use',
            'Delete the rule and write a new one',
          ],
          right: 1,
          why: 'A two-point lead is far inside the range. Moving the rule after seeing the data is the exact mistake the rule was written to prevent.',
        },
      },
      {
        say: 'Step four: the interviews. Put each separate idea on its own line, group the lines into themes, and count the people each theme came from.',
        board: {
          title: 'Interview themes',
          lines: [
            'Theme: Sunday afternoons are busy · 2 of 3 people',
            'Theme: would come if a friend came · 3 of 3 people',
            'Quote: “I’d come if someone I knew was there.”',
            'Also note the exception, and who said it',
          ],
        },
      },
      { say: 'Quotes matter here. Pick one or two that capture a theme in the person’s own words. A good quote often persuades a reader better than a percentage.' },
      { say: 'Now weigh the two. The survey tells you how many. The interviews tell you why. When they disagree, that is where the learning is.' },
      {
        check: {
          ask: '70% of survey replies say they would pay for it, but all 3 interviewees say they would not. What is the best step?',
          replies: [
            'Throw out the interviews, because there are only three',
            'Throw out the survey, because interviews are better',
            'Report both, and look for why: stated intent often runs ahead of what people do',
            'Average the two together',
          ],
          right: 2,
          why: 'Neither is wrong; they measure different things. People often say yes to a survey but behave differently when real money is involved, so a pilot would settle it.',
        },
      },
      { say: 'Step five: list what the study cannot tell you. Small group, not random, intentions rather than behavior. Write those limits down now, plainly.' },
      { say: 'Step six: improve. Ask what you would change if you did it again: a question people misread, a group you missed, a number you wish you had.' },
      {
        explain: {
          ask: 'In your own words: why do you report a result together with its range and its limits?',
          look: ['range', 'margin', 'small', 'honest', 'sample'],
          model: 'A single number looks more certain than it is. The range and the limits show how far the result can be trusted, which keeps me honest and helps the reader decide how much to rely on it.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: clean by rules set first, count with the right base, state the range, and weigh the survey against the interviews.' },
    ],
    recap: [
      'Keep the raw file, write cleaning rules first, and tally with a base: valid answers to that question.',
      'Give the rough range with 98 ÷ √n, and treat it as a guide only for a small or non-random sample.',
      'Apply your decision rule as written; if the result is close and the range wide, recommend a cheap pilot rather than a firm answer.',
      'Group interviews into themes counted by people, weigh them against the survey, and write down the limits.',
    ],
    words: [
      { term: 'valid response', means: 'an answer that is left after bad data has been removed by your rules' },
      { term: 'range', means: 'the span from the low end to the high end of a result, once the margin is counted' },
      { term: 'stated intent', means: 'what people say they will do, which often runs ahead of what they do' },
      { term: 'limitation', means: 'something your study cannot tell you, and which you should say plainly' },
      { term: 'triangulate', means: 'check a conclusion against more than one kind of evidence' },
    ],
    homework: {
      deed: 'Clean and tally your data, then write your findings and limits',
      how: '1. Save the raw file, then write your cleaning rules at the top of a copy and apply them. Note how many you removed.\n2. Tally each question in a sheet with COUNTIF, and give each percent with its base.\n3. Work out the rough range with 98 ÷ √n for your main result and compare it with your decision rule from lesson 13.\n4. Group your interview notes into themes and count people.\n5. Write one page: three findings, how the survey and interviews agree or differ, and three limits. Do not change your rule.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'mkt302-16',
    title: 'Your project: finish it, show it and use it',
    minutes: 13,
    goals: [
      'Write your recommendation as a one-page memo',
      'Describe the project on a résumé and in an interview, honestly',
      'Choose what to learn next',
    ],
    steps: [
      {
        say: 'You have a decision rule, data and findings. Today you finish the project and learn how to use it: the memo, the résumé line and the interview answer.',
        board: {
          title: 'MKT 302 · Lesson 16: Finish and show',
          lines: [
            'The one-page recommendation',
            'The résumé line and the portfolio',
            'Telling it in an interview',
            'What to learn next',
          ],
        },
      },
      {
        say: 'The memo is the one you wrote for Dana, now with your own numbers: recommendation first, then evidence, method, and the risk and next step.',
        board: {
          title: 'Your one-page memo',
          lines: [
            '1. The recommendation, in one sentence',
            '2. Two or three findings, with numbers and the base',
            '3. Method: who, how many, when, and the limits',
            '4. The risk, and the next step you advise',
          ],
        },
      },
      { say: 'Include your decision rule in the memo, in one line: “Before collecting data I decided to go if at least 40% said yes.” It shows you played fair.' },
      { say: 'Add one chart: bars from zero, a message title and the n. Put the tables and your field log on a second page for anyone who wants to check.' },
      {
        check: {
          ask: 'Your result is 44% with a rough range of 24% to 64% and a rule of 40%. Which memo line is best?',
          replies: [
            'The survey proved the idea will work',
            '44%, but the range is wide, so I recommend a two-week pilot first',
            'The survey failed',
            'Results are attached',
          ],
          right: 1,
          why: 'It gives the number, admits the uncertainty and proposes a cheap next step. “Proved” and “failed” both claim more than 25 people can show.',
        },
      },
      {
        say: 'Now show it to someone. Send the memo to the person the decision belongs to. Ask them one thing: what will you do now? Their answer is the real test.',
      },
      {
        say: 'A project like this belongs on a résumé. Say what you did, with numbers, and what came of it. Plain and true beats grand.',
        board: {
          title: 'A résumé bullet',
          lines: [
            'Start with a verb: Designed, Surveyed, Analyzed, Recommended',
            'Include numbers: how many people, how many replies',
            'End with the result or the recommendation',
            'No “responsible for” and no big claims',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé bullet is best?',
          replies: [
            'Responsible for marketing research for a club',
            'Surveyed 31 members and interviewed 3, then recommended a pilot the club adopted',
            'Proved that members want more events using advanced research',
            'Hard-working team player who did surveys',
          ],
          right: 1,
          why: 'It starts with a verb, has numbers, and ends with a result. The others are vague, or claim more than a small study can show.',
        },
      },
      { say: 'For a portfolio, keep the memo, the chart and your plan on one page or in a shared folder. Remove every name, and share only what people agreed to.' },
      {
        say: 'In an interview you may be asked, “Tell me about a project.” A short story works: the situation, the task, what you did and the result.',
        board: {
          title: 'The 30-second story',
          lines: [
            'Situation: a club had to pick a meeting night',
            'Task: find out what members wanted, in two weeks',
            'Action: a 9-question survey, 31 replies, 3 interviews',
            'Result: a recommendation, and what I would improve',
          ],
        },
      },
      { say: 'End with what you would do differently. “I’d ask a wider group next time” shows that you understand the limits, and interviewers like that.' },
      { say: 'Be honest about size. “A small study of 31 classmates” is a better thing to say than a big claim. Careful people trust careful numbers.' },
      {
        say: 'What next? Learn pivot tables in Sheets or Excel, take a statistics course, and read MKT 303 here for A/B tests and digital measurement.',
        board: {
          title: 'Where to go next',
          lines: [
            'Spreadsheets: pivot tables and charts',
            'Statistics: samples, margins, tests',
            'MKT 303: A/B tests and digital analytics',
            'Do another small study, with a real person',
          ],
        },
      },
      {
        note: {
          prompt: 'Write your own 30-second story about this project: the situation, the task, what you did and the result, in your own words.',
          example: 'A club had to pick a night. I surveyed 31 members, interviewed 3, and recommended a pilot.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Your turn. Write the résumé bullet for your own project, or for the example on the board if you have not finished yet.',
        board: {
          title: 'Your turn: the résumé bullet',
          lines: [
            'Start with a verb',
            'How many surveyed, how many interviewed',
            'What you recommended or what happened',
            'One or two sentences at most',
          ],
        },
      },
      {
        code: {
          title: 'Write a résumé bullet',
          kind: 'write',
          prompt: 'Write one résumé bullet of 1 or 2 sentences for your study. Start with a verb, give at least two numbers, mention the survey or interviews, and end with your recommendation or its result.',
          starter: '',
          tests: [
            { name: '1 or 2 sentences', sentences: [1, 2] },
            { name: 'Starts with an action verb', uses: '^\\s*(Designed|Led|Ran|Surveyed|Interviewed|Conducted|Built|Analyzed|Planned|Recommended|Created|Collected)\\b', flags: 'i' },
            { name: 'Has at least two numbers', count: '\\b\\d+\\b', min: 2 },
            { name: 'Mentions the survey or interviews', uses: '\\b(survey|surveyed|interview|interviewed)\\b', flags: 'i' },
            { name: 'Ends in a recommendation or result', uses: '\\b(recommend|recommended|recommendation|adopted|chose|decided)\\b', flags: 'i' },
            { name: 'No empty claims', lacks: 'responsible for|duties included|hard-working|team player|proved', flags: 'i' },
            { name: 'Between 15 and 45 words', words: [15, 45] },
          ],
          hints: [
            'Try: “Surveyed … people and interviewed …, then …”',
            'End with what you advised, such as a pilot, and what happened if you know.',
          ],
          solution: 'Surveyed 31 club members and interviewed 3 to learn which night suited most people, then analyzed the results and recommended a two-week pilot that the club adopted.',
          review: 'The professor looks for a strong opening verb, honest numbers, the methods used, and a recommendation or result, with no empty claims.',
          after: 'A line like that gets read. It is short, numbered and true.',
        },
      },
      { say: 'Today in one line: finish with an honest one-page memo, put it on a résumé with numbers, and tell the story in thirty seconds.' },
    ],
    recap: [
      'The memo leads with the recommendation, then findings with numbers and base, then method and limits, then the risk and next step.',
      'State your decision rule in the memo, use one honest chart, and keep the data and field log on a second page.',
      'A résumé bullet starts with a verb, has numbers and ends in a result; never claim more than a small study can show.',
      'Tell the project in thirty seconds: situation, task, action, result, and what you would improve; then keep learning.',
    ],
    words: [
      { term: 'memo', means: 'a short written message that gives a recommendation and its reasons' },
      { term: 'portfolio', means: 'a collection of your work that you can show to others' },
      { term: 'résumé bullet', means: 'one short line that states what you did and what came of it' },
      { term: 'pivot table', means: 'a spreadsheet tool that counts and groups data for you' },
      { term: 'A/B test', means: 'an experiment that compares two versions with random groups' },
    ],
    homework: {
      deed: 'Finish your memo, your résumé bullet and your 30-second story',
      how: '1. Write a one-page memo: the recommendation first, then two or three findings with the base, your method and limits, your decision rule, the risk and the next step.\n2. Add one chart with bars from zero, a message title and the n.\n3. Send the memo to the person the decision belongs to and ask what they will do. Save their reply.\n4. Write one résumé bullet with a verb, numbers and a result.\n5. Say your 30-second story to a friend, aloud, once. Save the memo and bullet in one folder with names removed.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A bakery owner says “I want to learn about customers.” Which is the best research question?',
    replies: [
      'What do customers think?',
      'Is the bakery good?',
      'Which weekday hours do customers wish we were open, and would extending hours change how often they visit?',
      'How can we sell more?',
    ],
    right: 2,
    why: 'It is specific, answerable and tied to a decision (the hours). The others are too broad to answer or to act on.',
  },
  {
    ask: 'A store randomly gives half its customers a coupon and compares spending. What kind of study is this?',
    replies: ['Causal: an experiment', 'Exploratory interviews', 'Descriptive census', 'Secondary data review'],
    right: 0,
    why: 'The random split lets the store say the coupon caused any difference, since the groups are otherwise alike. That is a causal study.',
  },
  {
    ask: 'Which question is double-barreled?',
    replies: [
      'How many times did you shop here in the past 30 days?',
      'How would you rate our checkout speed?',
      'How satisfied are you with our selection?',
      'How satisfied are you with our prices and our staff?',
    ],
    right: 3,
    why: 'It asks about two things, prices and staff, in one answer. A person happy with one and not the other cannot answer it, so split it into two.',
  },
  {
    ask: 'In a survey, where should the income question normally go?',
    replies: ['First, to qualify people', 'Near the end, with “prefer not to say” offered', 'In the middle, hidden', 'Nowhere: it should never be asked'],
    right: 1,
    why: 'Sensitive questions cause drop-outs when asked first. Put easy ones first and personal ones last, with an option to decline.',
  },
  {
    ask: 'Out of 100 answers to the 0–10 recommend question, 50 are 9–10, 30 are 7–8 and 20 are 0–6. What is the Net Promoter Score?',
    replies: ['30', '50', '70', '20'],
    right: 0,
    why: 'NPS = % promoters − % detractors = 50 − 20 = 30. Passives are left out of the calculation.',
  },
  {
    ask: 'A focus group of eight loves a new flavor. Which conclusion is fair?',
    replies: [
      '80% of customers will love it',
      'The flavor will succeed nationally',
      'Reactions were positive, which a larger random survey could now measure',
      'Customers who disagree are wrong',
    ],
    right: 2,
    why: 'Eight people, not randomly chosen, cannot give a percentage. They show the kinds of reactions, which a survey can then count.',
  },
  {
    ask: 'To learn how all students feel about campus parking, a researcher asks the first 300 people who walk out of the library. What is the main problem?',
    replies: [
      'The sample is too small',
      'It is a convenience sample, so it may not look like all students',
      'The question has no scale',
      'Libraries are quiet',
    ],
    right: 1,
    why: 'Whoever is at the library may differ from all students, for example in how they get to campus. More people from the same place would not fix that bias.',
  },
  {
    ask: 'A random survey of 2,500 people finds 50% prefer a brand. About what is the 95% margin of error?',
    replies: ['±0.5 points', '±5 points', '±1 point', '±2 points'],
    right: 3,
    why: 'At 50%, margin ≈ 98 ÷ √n = 98 ÷ 50 = 1.96, about ±2 points. The square root of 2,500 is 50.',
  },
  {
    ask: 'A poll finds 51% prefer Product A and 49% Product B, with a margin of ±4 points. What can be said?',
    replies: ['A clearly leads', 'B is catching up', 'The gap is within the margin, so there is no clear leader', 'The poll is useless'],
    right: 2,
    why: 'Two points is smaller than the ±4 margin, so chance alone could explain the gap. You cannot name a leader from this poll.',
  },
  {
    ask: 'A researcher writes a one-page report for busy executives. What should come first?',
    replies: ['The method', 'The recommendation, with the main reason', 'A thank-you list', 'All the raw tables'],
    right: 1,
    why: 'Busy readers read the top and little more. Lead with the action and its strongest reason, then give the evidence, method and limits.',
  },
  {
    ask: 'Which set of answer choices for “How many hours a week do you study?” follows both rules, no overlap and no gaps?',
    replies: [
      'Under 5, 5–10, 10–15, 15+',
      '0–4, 5–9, 10–14, 15 or more',
      '0–4, 5–9, 10–14',
      'A little, some, a lot',
    ],
    right: 1,
    why: 'Each person fits exactly one box and the open top choice catches everyone else. The first overlaps at 5 and 10, the third misses 15 or more, and the last is vague.',
  },
  {
    ask: 'In a pretest, all three testers stumble on the word “ride-share.” What is the best fix?',
    replies: [
      'Leave it; testers are not typical',
      'Add a harder question to compensate',
      'Delete the testers’ results',
      'Define the term or use plain words, then retest with new people',
    ],
    right: 3,
    why: 'A shared stumble is a flaw in the question. Fix it, and test again on fresh eyes, since the first testers now know what you meant.',
  },
  {
    ask: 'A random survey has 400 respondents. Using margin ≈ 98 ÷ √n, what is the approximate 95% margin of error?',
    replies: ['About ±4.9 points', 'About ±9.8 points', 'About ±2.5 points', 'About ±19.6 points'],
    right: 0,
    why: '√400 = 20, and 98 ÷ 20 = 4.9 points. With four times fewer responses (100) the margin would double, to about 9.8 points.',
  },
  {
    ask: 'A random sample of 400 includes 64 people under 25. About what is the margin of error for the under-25 group alone?',
    replies: ['About ±4.9 points', 'About ±2 points', 'About ±12 points', 'About ±25 points'],
    right: 2,
    why: 'Use the subgroup’s own size: 98 ÷ √64 = 98 ÷ 8 ≈ 12 points. Subgroups have bigger margins than the whole sample.',
  },
  {
    ask: 'A club emailed a survey to 360 members and 90 replied. What was the response rate?',
    replies: ['10%', '25%', '40%', '90%'],
    right: 1,
    why: 'Response rate = replies ÷ invited = 90 ÷ 360 = 25%. The three in four who did not reply may differ from those who did.',
  },
  {
    ask: 'Which response should be removed under cleaning rules set before you looked at the results?',
    replies: [
      'A respondent whose answers disagree with your hopes',
      'A respondent who gave the most positive answers',
      'A respondent who wrote a long comment',
      'One who finished a 5-minute survey in 30 seconds with every answer the same',
    ],
    right: 3,
    why: 'It fits two rules for careless answers: a speeder and a straight-liner. Disagreement is data, not a reason to remove a response.',
  },
  {
    ask: 'A client asks you to add a logo test halfway through a study whose brief says logos are out of scope. What is the best reply?',
    replies: [
      'Quietly add it to the current survey',
      'Refuse to talk about it',
      'It is outside this brief; I can set it up as a separate study with its own time and cost',
      'Tell the client the brief no longer matters',
    ],
    right: 2,
    why: 'A written scope lets you say yes to the work in a way that protects the first study: you price it separately instead of quietly stretching the project.',
  },
  {
    ask: 'A glossy report says “9 in 10 customers love it.” It was paid for by the product’s maker and does not say how many were asked. How should you treat it?',
    replies: [
      'As a claim to check against a source with a stated method, since the maker has a stake',
      'As solid fact',
      'As the most reliable source because it is so positive',
      'As worthless; never read it',
    ],
    right: 0,
    why: 'It may be partly true, but a maker has a reason to flatter its product and the report shows no method. Look for a source whose sample and method you can judge.',
  },
  {
    ask: 'A chart shows 54% and 48% as two bars, but the axis starts at 45%. What is wrong with it?',
    replies: [
      'Nothing; it shows the gap clearly',
      'The cut axis exaggerates the gap, since bar height should match the size of the number',
      'The bars should be pie slices',
      'It needs more colors',
    ],
    right: 1,
    why: 'A bar’s height stands for its size. Starting at 45 makes a six-point gap look enormous. Bars should start at zero.',
  },
  {
    ask: 'For a class project you need 30 survey replies and expect about 30% of the people you invite to reply. About how many should you invite?',
    replies: ['30', '60', '100', '300'],
    right: 2,
    why: 'Invited = replies ÷ response rate = 30 ÷ 0.30 = 100. Remember to send one reminder to lift the rate.',
  },
];
