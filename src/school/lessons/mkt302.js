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
      'A survey starts easy, saves personal questions, uses a balanced labelled scale and is piloted first.',
      'NPS = % promoters (9–10) − % detractors (0–6).',
      'Interviews ask for stories. Focus groups give reactions, not percentages, and a moderator guards the quiet voice.',
    ],
    words: [
      { term: 'qualitative research', means: 'studying why people act as they do, through words and stories' },
      { term: 'quantitative research', means: 'measuring how many or how much with numbers' },
      { term: 'Likert scale', means: 'a labelled agree–disagree scale, usually five points' },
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
];
