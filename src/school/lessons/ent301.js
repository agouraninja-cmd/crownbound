// ENT 301 — Finding & Validating an Idea. Professor Rafaela Zubiaurre, the Stall
// Workshop, the Launch Yard (Goldmark, the Business Campus).
// Where a business starts, before any money is spent building: choosing a problem
// worth solving (frequency, pain, money, reach), talking to customers without
// leading them (the Mom Test habits, from Rob Fitzpatrick's book), testing demand
// with a commitment instead of a compliment (a landing-page or fake-door test with a
// pass bar set first), and sizing the market bottom-up and the competition honestly.
// ENT 302 takes the validated idea into a model and an MVP; ENT 303 raises money.
// Recurring: Sunniva's scarf stall and her blue scarves; Alderic's "who has paid you?"
// Numbers that tie out: interview tally 10/8/5/2 → 25%; landing page 35 of 500 = 7%;
// $150 ads / 12 pre-orders = $12.50; dog-walk market 180 customers × 3 × $18 × 50 = $486,000.
// The shape of a lesson is in ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'ent301-1',
    title: 'Spotting problems worth solving',
    minutes: 13,
    goals: [
      'Tell a problem worth solving from one that is only an idea',
      'Score a problem on frequency, pain, money and reach',
      'Write a problem statement that does not hide a solution',
    ],
    steps: [
      {
        say: 'Welcome to ENT 301. I’m Professor Zubiaurre. Two of my three companies failed, and both for the same reason: I built before I asked.',
        board: {
          title: 'ENT 301 · Problems worth solving',
          lines: [
            'Start with a problem, not an idea',
            'Where to look for real ones',
            'Four filters: frequency, pain, money, reach',
            'Writing the problem down',
          ],
        },
      },
      { say: 'An idea is a guess about a solution. A problem is something a real person is already living with. Start with the person, not with the gadget.' },
      {
        say: 'So where do you find problems worth solving? Four places have paid off for founders for as long as there have been founders.',
        board: {
          title: 'Where to look',
          lines: [
            'Your own frustrations, in a job or hobby you know',
            'Workarounds: duct tape, spreadsheets, group chats',
            'Things people already pay for, and complain about',
            'Changes: a new rule, a new tool, a new habit',
          ],
        },
      },
      { say: 'Workarounds are the best sign. A spreadsheet taped to a clipboard means someone cared enough to build a bad solution themselves.' },
      { say: 'Founders talk of vitamins and painkillers. Painkillers get bought without persuading. Vitamins get a nod and a promise to start tomorrow.' },
      { say: 'Start where you have an edge. A nurse sees the paperwork problems in a hospital that an outsider never will. Use what you already know.' },
      {
        say: 'To tell them apart, score the problem. Four filters. Copy them down; you’ll use them on every idea you ever have.',
        board: {
          title: 'Four filters',
          lines: [
            'Frequency: how often does it happen? Daily beats yearly',
            'Pain: how much does it cost in time, money or stress?',
            'Money: does someone already spend on it, with a budget?',
            'Reach: can you actually find and talk to these people?',
          ],
        },
      },
      { say: 'Score each from 1 to 5. A problem that is rare, mild and unpaid for is a hobby. One that is frequent, painful and paid for is a business.' },
      {
        check: {
          ask: 'Which problem looks more worth solving first?',
          replies: [
            'Students sometimes forget to water their plants',
            'Café owners lose a few hundred dollars a week to spoiled food they never track',
            'People wish there were a nicer weather app',
          ],
          right: 1,
          why: 'The café problem is frequent, costs real money and has a buyer with a budget. The plant and weather problems are mild, and nobody is paying to fix them today.',
        },
      },
      {
        lab: {
          title: 'Watching a stall for problems',
          at: 1,
          intro: 'Come over to the market stalls. We’ll watch Sunniva’s stall for a few minutes. Don’t solve anything yet. Just notice.',
          steps: [
            {
              do: 'Watch the first five customers',
              see: 'Three of the five pick up a scarf, hold it to their neck, put it back and ask, “Do you have something warmer?” Two buy.',
            },
            {
              do: 'Look at Sunniva’s paper sheet',
              ask: 'Sunniva keeps a handwritten list of requests: “wool,” “wider,” “gift box.” What does that list tell you?',
              replies: [
                'She is disorganized',
                'Customers have a need she is already tracking by hand',
                'Nothing, it is just a sheet of paper',
              ],
              right: 1,
              why: 'A hand-kept list is a workaround. People only build one when the problem keeps coming back. Notice workarounds like that wherever you go.',
            },
            {
              do: 'Ask what costs her the most',
              see: 'Sunniva says: “Guessing wrong on colors. About $60 of scarves a month end up in a bin because nobody wanted them.”',
            },
            {
              do: 'Score it on the four filters',
              ask: 'It happens at every stall visit and costs her $60 a month. Is it worth looking into further?',
              replies: [
                'Worth exploring, but check whether other sellers have it too',
                'Drop it: one stall is too small to matter',
                'Build a product now: the problem is proven',
              ],
              right: 0,
              why: 'It looks frequent and costly, but you have seen one stall. Next you’d find out whether many sellers share it. One case is a clue, not proof.',
            },
          ],
          record: 'In your own words: what is the difference between noticing a problem and having an idea for a product?',
          after: 'Good eyes. Founders who notice before they invent save themselves months.',
        },
      },
      {
        solve: {
          title: 'Scoring three ideas',
          prompt: 'Scores out of 5 for frequency, pain, money and reach. Idea A: 5, 2, 2, 4. Idea B: 3, 5, 4, 3. Idea C: 4, 4, 3, 2. Add each idea’s four scores. Which letter has the highest total?',
          answer: 'B',
          accept: ['b', 'idea b'],
          hints: [
            'Add the four scores for each idea separately.',
            'A is 13, B is 15, C is 13.',
          ],
          solution: 'A: 5 + 2 + 2 + 4 = 13. B: 3 + 5 + 4 + 3 = 15. C: 4 + 4 + 3 + 2 = 13. B scores highest, at 15.',
          after: 'B wins on paper. The scores are guesses, though. The next lessons turn guesses into evidence.',
        },
      },
      {
        check: {
          ask: 'A problem strikes people once a year, costs them $5 and nobody pays to fix it. What is it?',
          replies: [
            'A painkiller, worth building right away',
            'A vitamin: rare, mild and unpaid for',
            'A strong problem that is hard to reach',
          ],
          right: 1,
          why: 'Low frequency, low pain and no money: it fails three filters. People nod politely and never buy. Look for something frequent, painful and paid for.',
        },
      },
      { say: 'Notice what B had: high pain and money. Not every score matters equally, but a 1 on money or reach is a warning worth heeding.' },
      { say: 'One warning. A problem you and your friends share is a start, not proof. You and your friends are a sample of a few people, not a market.' },
      { pause: 'Questions before we write one down? It’s the hardest discipline in this class, so ask.' },
      {
        say: 'A good problem statement names a person, a job, an obstacle and a cost. It leaves the solution out. If it says “app,” you’ve skipped a step.',
        board: {
          title: 'A problem statement',
          lines: [
            '[Who] struggles to [do what] because [obstacle].',
            'It costs them [time, money or stress].',
            'Today they cope by [workaround].',
            'No product named. No “app,” no “platform.”',
          ],
        },
      },
      {
        code: {
          title: 'Write the problem, not the product',
          kind: 'write',
          prompt: 'Write a problem statement in two to four sentences: who struggles to do what and why, what it costs them with a number, and how they cope now. Name no product.',
          starter: 'I want to build an app that helps people with their budgets.',
          tests: [
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: 'Between 30 and 90 words', words: [30, 90] },
            { name: 'Says why (uses “because”)', uses: '\\bbecause\\b', flags: 'i' },
            { name: 'Gives a cost with a number', uses: '\\d' },
            { name: 'Names no solution (no app, platform, website or software)', lacks: '\\b(app|apps|platform|website|software|solution)\\b', flags: 'i' },
          ],
          hints: [
            'Start with a person, such as “College students who live off campus…” and say what they struggle to do.',
            'Add “because” and the obstacle. Then give a cost with a number, in dollars, hours or missed days.',
            'Finish with how they cope today: a group chat, a note on a phone, doing it by hand.',
          ],
          solution: 'College students who share an apartment struggle to split the bills because each roommate pays a different company on a different date. A single late payment can cost the whole house a $35 fee and a week of arguing. Today they cope with a group chat and a note on someone’s phone.',
          review: 'The professor looks for a specific person, a clear obstacle, a cost with a number, a stated workaround, and no solution hiding in the sentence.',
          after: 'That is a problem someone could say yes to. Notice there is no product in it. That comes later.',
        },
      },
      {
        note: {
          prompt: 'List three problems you or people around you have run into this month. Beside each, give a frequency, pain, money and reach score.',
          example: 'Roommate bills: frequency 5, pain 3, money 2, reach 5. Total 15.',
        },
      },
      { say: 'Keep that list. You’ll interview people about the top item in the next lesson. Stay curious about the problem, and don’t fall in love with a solution.' },
    ],
    recap: [
      'Start with a problem a real person lives with, not an idea for a product.',
      'Workarounds, existing spending and frustrations you know firsthand are the best places to look.',
      'Score a problem on frequency, pain, money and reach; a 1 on money or reach is a warning.',
      'A problem statement names the person, the obstacle, the cost and today’s workaround, and no solution.',
    ],
    words: [
      { term: 'problem statement', means: 'A short description of who struggles with what, why, and what it costs them, written without naming a solution.' },
      { term: 'workaround', means: 'A makeshift way people cope with a problem today, like a spreadsheet or a group chat.' },
      { term: 'pain point', means: 'A specific thing that frustrates or costs a customer.' },
      { term: 'frequency', means: 'How often a problem happens. More often usually means more value in solving it.' },
      { term: 'reach', means: 'Whether you can find and talk to the people who have the problem.' },
      { term: 'willingness to pay', means: 'Whether people already spend money, or would, to solve the problem.' },
    ],
    homework: {
      deed: 'Write three problem statements and score them',
      how: 'Over the next few days notice three problems at work, school, a hobby or home. Write each as a problem statement: who, what, why, what it costs, how they cope. Score each on frequency, pain, money and reach out of 5, and total them. Circle the highest. You will use it for the interviews in the next lesson.',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'ent301-2',
    title: 'Customer discovery interviews',
    minutes: 14,
    goals: [
      'Ask about a person’s past, not their opinion of your idea',
      'Turn a leading question into one that gets the truth',
      'Tell a real commitment from a polite compliment',
    ],
    steps: [
      {
        say: 'Welcome back. You have a problem you like. Now go and find out if it’s real. Not from a survey: from people, in person or on a call.',
        board: {
          title: 'ENT 301 · Customer discovery',
          lines: [
            'Goal: learn how people really live with the problem',
            'Not the goal: pitching your idea',
            'Ask about the past, not the future',
            'Look for commitments, not compliments',
          ],
        },
      },
      { say: 'Steve Blank, an entrepreneur and teacher, put it simply: get out of the building. The facts about your customers are not in your head.' },
      { say: 'The trouble is that people are kind. Ask “would you use this?” and most say “sure!” They aren’t lying. They want to encourage you.' },
      { say: 'People are also bad at predicting their own behavior. “I’d definitely pay for that” has very little to do with whether they will.' },
      {
        say: 'Rob Fitzpatrick wrote a short book on this called The Mom Test, because even your mom will say the idea is great. His habits fit on one board.',
        board: {
          title: 'Habits for honest interviews',
          lines: [
            'Talk about their life, not your idea',
            'Ask about specific times in the past',
            'Not “would you?” but “when did you last?”',
            'Talk less. Write down what they say and do.',
          ],
        },
      },
      {
        say: 'Compare. Bad: “Would you use an app that tracks your spending?” Good: “Tell me about the last time you checked what you’d spent.”',
        board: {
          title: 'Bad and good questions',
          lines: [
            'Bad: “Would you use…?” “Do you think…?”',
            'Bad: “Wouldn’t it be great if…?”',
            'Good: “Tell me about the last time you…”',
            'Good: “What did you do about it?” “What did it cost?”',
            'Good: “What else have you tried?”',
          ],
        },
      },
      { say: 'Then dig, with short follow-ups: “Why?” “Walk me through it.” “What happened next?” The detail is where the real problem hides.' },
      { say: 'Write down their actual words. “It takes me an hour every Sunday” is a fact you can use. “It’s kind of annoying” is not.' },
      { say: 'Don’t pitch. The moment you describe your idea, the interview turns into a sales call and the truth goes quiet. Learn first.' },
      {
        check: {
          ask: 'Which is the best question for an interview about how people manage group bills?',
          replies: [
            'Wouldn’t it be great if bills split themselves?',
            'Tell me about the last time your house split a bill.',
            'Would you pay $5 a month for a bill-splitting app?',
          ],
          right: 1,
          why: 'It asks about a specific past event, so the answer is a story. The other two lead the person toward yes and ask for a prediction.',
        },
      },
      {
        lab: {
          title: 'Practice an interview',
          at: 1,
          intro: 'Come over to the stalls. Sunniva has agreed to play a customer for the stall’s gift scarves. Interview her, and watch what she tells you.',
          steps: [
            {
              do: 'Choose your opening question',
              ask: 'You want to learn how she buys gifts. Which opening is best?',
              replies: [
                'Tell me about the last gift you bought for someone.',
                'Would you buy a gift scarf from a stall like this?',
                'Don’t you hate shopping for gifts?',
              ],
              right: 0,
              why: 'It asks for a real past story and doesn’t hint at the answer. The others lead her toward yes.',
            },
            {
              do: 'Hear her story',
              see: 'Sunniva says: “Last month, for my aunt. I drove to three shops, found nothing, and ended up with a gift card. I felt awful.”',
            },
            {
              do: 'Choose your follow-up',
              ask: 'What is the best next question?',
              replies: [
                'So a gift scarf would have saved you, right?',
                'What did you do before you decided on the card?',
                'Great! How much would you pay for one?',
              ],
              right: 1,
              why: 'It digs into what she actually did. The other two push your idea or ask her to guess a price.',
            },
            {
              do: 'Hear the detail',
              see: 'She says: “I searched online for an hour and nothing was personal. I spent $40 on a card, and honestly, I still wish I’d found something.”',
            },
            {
              do: 'Judge what you’ve learned',
              ask: 'At the end Sunniva says, “That sounds cool, I’d totally buy one.” How much should that sentence weigh?',
              replies: [
                'Not much: it is a compliment, not a commitment',
                'A lot: she is a customer and said so',
                'It proves the product will sell',
              ],
              right: 0,
              why: 'Her story is the evidence: an hour searching, $40 spent, a lingering wish. “I’d totally buy one” is a polite prediction. Ask for a real step, like a follow-up or a pre-order.',
            },
          ],
          record: 'In your own words: which of Sunniva’s answers was most useful, and which was only polite?',
          after: 'You collected facts: an hour of searching, $40, a wish. That is worth more than ten compliments.',
        },
      },
      { say: 'Ask for a commitment to separate interest from compliments. Compliments cost nothing. A commitment costs something: time, reputation or money.' },
      {
        say: 'Here is the ladder of commitments, weakest to strongest. Nudge each conversation one rung up.',
        board: {
          title: 'Compliment or commitment?',
          lines: [
            'Compliment: “Cool idea!” costs them nothing',
            'Time: a follow-up call, or a demo of their current process',
            'Reputation: an introduction to a colleague or boss',
            'Money: a pre-order, a deposit, a paid pilot',
          ],
        },
      },
      {
        check: {
          ask: 'After an interview, someone says, “Send me an email when it’s ready.” How do you take that?',
          replies: [
            'As a strong sign of demand',
            'As a mild sign. Ask for a real next step, such as a date to try it',
            'As a firm no',
          ],
          right: 1,
          why: 'An email costs her nothing, so it is weak evidence. A date on her calendar or a deposit is stronger. Ask kindly for one rung higher.',
        },
      },
      {
        say: 'Logistics. Aim for ten interviews, twenty minutes each, with people who really have the problem. Ask permission to record; laws vary by state.',
        board: {
          title: 'Ten interviews',
          lines: [
            'Find people who have the problem, not just friends',
            '20 minutes each, in person or on a call',
            'Ask before recording; write notes either way',
            'After each: facts on one side, your feelings on the other',
          ],
        },
      },
      {
        solve: {
          title: 'Reading your tally',
          prompt: 'After ten interviews: 8 people had the problem in the last month, 5 of those 8 had tried some workaround, and 2 of the 8 had paid for a fix. What percent of the people who had the problem had paid for a fix?',
          answer: 25,
          tolerance: 0,
          unit: 'percent',
          hints: [
            'Use the 8 people who had the problem as the whole, not all ten.',
            '2 ÷ 8 = 0.25.',
          ],
          solution: 'Of the 8 who had the problem, 2 had paid. 2 ÷ 8 = 0.25, which is 25%. Five tried a workaround: 62.5%.',
          after: 'A quarter had already paid. Real payments are the strongest evidence you can get from a conversation.',
        },
      },
      {
        code: {
          title: 'Fix the leading questions',
          kind: 'write',
          prompt: 'Rewrite these two questions so they are fair: “Wouldn’t it be great if there were an app to plan meals?” and “Would you pay for a service that cleans your bike?” Write two questions.',
          starter: 'Wouldn’t it be great if there were an app to plan meals?\nWould you pay for a service that cleans your bike?',
          tests: [
            { name: 'Two questions, each ending in a question mark', count: '\\?', min: 2, max: 2 },
            { name: 'Asks about the past (last time, last week, or when)', uses: '\\b(last time|last week|last month|when did you|the last)\\b', flags: 'i' },
            { name: 'No “would you” or “wouldn’t it”', lacks: '\\b(would you|wouldn’t it|wouldn\'t it|do you think)\\b', flags: 'i' },
            { name: 'No “great if”', lacks: '\\bgreat if\\b', flags: 'i' },
            { name: 'At least 12 words', words: [12, null] },
          ],
          hints: [
            'Swap the opinion for a story: “Tell me about the last time you planned meals for the week.”',
            'For the bike: “What did you do the last time your bike got dirty or broke down?” Keep each a question that ends with a question mark.',
          ],
          solution: 'What did you do the last time you planned your meals for the week? What did you do the last time your bike needed cleaning or repair?',
          review: 'The professor looks for questions about specific past behavior, with no hint of the answer and no request for a prediction or opinion.',
          after: 'Neither question points at your idea, and each one gets a story. That is a good interview.',
        },
      },
      { pause: 'Questions about how to find people, or how to take notes, or what to do when someone is rude? Ask now.' },
      {
        explain: {
          ask: 'Explain why a compliment like “That sounds great” is weak evidence, and what to ask for instead.',
          look: ['compliment', 'cost', 'commitment', 'time', 'money', 'pre-order'],
          model: 'A compliment costs the person nothing and is mostly politeness, so it predicts little. I should ask for a commitment that costs them something, such as time for a follow-up, an introduction, or a deposit or pre-order.',
        },
      },
    ],
    recap: [
      'Ask about specific times in the past, not opinions about your idea or predictions about the future.',
      'Compliments cost nothing; ask for commitments of time, reputation or money.',
      'Dig with “why?” and “walk me through it,” and talk less than you listen.',
      'Aim for ten interviews with people who have the problem; write down facts, not feelings.',
    ],
    words: [
      { term: 'customer discovery', means: 'Talking to likely customers to learn how they live with a problem before building anything.' },
      { term: 'leading question', means: 'A question that hints at the answer you hope for, like “Wouldn’t it be great if…?”' },
      { term: 'compliment', means: 'Polite praise that costs the speaker nothing and says little about demand.' },
      { term: 'commitment', means: 'A step that costs the customer time, reputation or money, and so shows real interest.' },
      { term: 'past behavior', means: 'What a person actually did, which predicts more than what they say they would do.' },
      { term: 'follow-up question', means: 'A short question that digs into an answer: “Why?” “What happened next?”' },
    ],
    homework: {
      deed: 'Interview three people about the problem you scored highest',
      how: 'Take your top problem from lesson one. Find three people who really have it. Ask for 15 minutes. Open with “Tell me about the last time you…” and follow up with “what did you do?” and “what did that cost you?” Never describe your idea. Afterward write down what each person said and did, and any commitment you asked for.',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'ent301-3',
    title: 'Testing demand before you build',
    minutes: 14,
    goals: [
      'Pick a cheap test that asks customers for a real commitment',
      'Set a pass bar before the test starts',
      'Work out a conversion rate and a cost per commitment',
    ],
    steps: [
      {
        say: 'Welcome back. Interviews tell you the problem is real. Now the harder question: will they pay for your answer? Test it before you build it.',
        board: {
          title: 'ENT 301 · Testing demand',
          lines: [
            'Interviews show the problem; tests show the demand',
            'Ask for a commitment, not an opinion',
            'Set the pass bar before you run it',
            'Judge by conversion and cost per commitment',
          ],
        },
      },
      { say: 'The riskiest guess in any new business is whether strangers will give you money. Nothing you build teaches you that. A test can, in a week.' },
      {
        say: 'Think of evidence as a ladder. The higher the rung, the more it cost the person to climb it, so the more it tells you.',
        board: {
          title: 'The evidence ladder',
          lines: [
            'Likes and “sounds good”: nearly worthless',
            'Email signup for a waitlist: a little time',
            'Booked a call or filled a long form: more time',
            'Deposit or pre-order: real money, the best signal',
          ],
        },
      },
      { say: 'The first cheap test is a landing page: one page that says what you offer and has a button to sign up or pre-order. No product behind it yet.' },
      { say: 'A second is the fake door. You put a button for a feature or product that doesn’t exist yet. Count the clicks, then tell people honestly it’s coming.' },
      { say: 'A third is a small paid ad. Money for a few hundred clicks buys a real audience of strangers, so you learn from people who don’t know you.' },
      {
        say: 'A fourth is the pre-sale. Offer the thing at a price, with a clear delivery date, and ask for payment. A stranger who pays is the best evidence.',
        board: {
          title: 'A test card',
          lines: [
            'We believe: customers want X',
            'Test: landing page, pre-order, small ad, or fake door',
            'Measure: how many take the next step',
            'Pass bar, set first: “at least 5% pre-order”',
          ],
        },
      },
      { say: 'Set the pass bar before the test. Otherwise any result sounds fine afterward: “only 2%, but it’s early!” Decide what means go, change or stop.' },
      {
        say: 'The metric is conversion rate: the share of people who saw the offer and took the step. Count everyone who saw it, not just those who acted.',
        board: {
          title: 'Conversion rate',
          lines: [
            'Conversion % = people who acted ÷ people who saw it × 100',
            'Example: 12 sign up out of 300 visitors = 4%',
            'Cost per commitment = money spent ÷ commitments won',
            'Example: $150 ads, 12 pre-orders = $12.50 each',
          ],
        },
      },
      {
        check: {
          ask: 'You decided the test passes at 5%. The page gets 400 visitors and 16 sign up. What do you do?',
          replies: [
            'Call it a failure, because 16 is a small number',
            'Say it was close and run it again without any change',
            'Count 4%, below the bar: change the offer or the audience and test again',
          ],
          right: 2,
          why: '16 ÷ 400 = 4%, under your 5% bar. Having set the bar first lets you take the result straight and change something specific.',
        },
      },
      {
        lab: {
          title: 'A fake-door test at the stall',
          at: 1,
          intro: 'Come over to the market stalls. I made a sign for Sunniva’s idea: “Green scarves, pre-order for $22. Ships in two weeks.” Let’s run it.',
          steps: [
            {
              do: 'Set the pass bar first',
              ask: 'Before opening, Sunniva writes the bar for the day’s test. Which is the best bar?',
              replies: [
                'At least 5% of people who stop at the sign pay a $5 deposit',
                'As many compliments as possible',
                'Whatever feels good at four o’clock',
              ],
              right: 0,
              why: 'A bar is a number, set in advance, about a real step. Compliments and good feelings can’t fail.',
            },
            {
              do: 'Open and count',
              see: 'By close, 40 people stopped at the sign. 18 asked about the color. 6 said it was pretty. 3 paid the $5 deposit and gave an email.',
            },
            {
              do: 'Work out conversion',
              ask: '3 of the 40 who stopped paid a deposit. What is the conversion rate?',
              replies: ['3%', '7.5%', '12.5%'],
              right: 1,
              why: '3 ÷ 40 = 0.075, which is 7.5%. Use the people who saw the sign as the base.',
            },
            {
              do: 'Compare to the bar',
              ask: 'The bar was 5%. What does the result say?',
              replies: [
                'It passed. Next, test a bigger sample or a higher price',
                'It failed, because 3 is too few',
                'It proves the green scarf will sell hundreds',
              ],
              right: 0,
              why: '7.5% beats the 5% bar, so it passes. But 40 people is a small sample. A pass means keep testing, not celebrate.',
            },
            {
              do: 'Ask what mattered most',
              ask: '18 people asked about color, 6 said “pretty,” 3 paid. Which number matters most?',
              replies: ['The 18 who asked', 'The 6 who praised it', 'The 3 who paid'],
              right: 2,
              why: 'The 3 who paid took a costly step. Questions and praise cost nothing, so they tell you much less.',
            },
          ],
          record: 'In your own words: why did the pass bar have to be decided before Sunniva opened the stall?',
          after: 'That’s a demand test: three people paid. It’s also a reminder to be honest with those deposits. Deliver, or refund.',
        },
      },
      {
        solve: {
          title: 'A landing-page test',
          prompt: 'A landing page for a bike-repair service is seen by 500 visitors. 35 of them leave an email and ask for a booking. What is the conversion rate, in percent?',
          answer: 7,
          tolerance: 0,
          unit: 'percent',
          hints: [
            'Conversion is the people who acted divided by the people who saw the page.',
            '35 ÷ 500 = 0.07.',
          ],
          solution: 'Conversion = 35 ÷ 500 = 0.07, which is 7%. Against a 5% bar, that passes.',
          after: 'Seven percent. Compare it to the bar you set before you looked. That’s the discipline.',
        },
      },
      {
        solve: {
          title: 'Cost per pre-order',
          prompt: 'You spend $150 on ads that bring 300 visitors, and 12 of them pre-order. What is the ad cost for each pre-order, in dollars?',
          answer: 12.5,
          tolerance: 0.01,
          unit: 'dollars',
          hints: [
            'Divide the ad spend by the number of pre-orders.',
            '150 ÷ 12.',
          ],
          solution: 'Cost per pre-order = 150 ÷ 12 = $12.50. If each sale earns more than $12.50 in profit, ads can pay for themselves.',
          after: 'Now you know what a sale costs you. Remember it for the market-size lesson and for the business model.',
        },
      },
      { say: 'Beware small samples. Three of 40 could easily be one or six on another day. Run more people before you make a big decision.' },
      { say: 'Pick a test that fits the product. A service can be pre-sold on a call. A physical good can be sold from a photo and a deposit.' },
      {
        check: {
          ask: 'A founder posts a mockup and 60 people click “Like.” No one pays. What does the test show?',
          replies: [
            'Demand is proven',
            'Interest, but not yet that anyone will pay',
            'Nothing at all',
          ],
          right: 1,
          why: 'Likes show attention, which costs nothing. Whether anyone will pay is still untested. Ask for a deposit or a pre-order to find out.',
        },
      },
      { pause: 'Questions on how to run one of these tests? Next, a word on doing it honestly.' },
      {
        say: 'Be honest. Say it’s a pre-order or a waitlist, give a real delivery date, and refund anyone who asks. A test that tricks people can hurt you.',
        board: {
          title: 'Run it honestly',
          lines: [
            'Say clearly what it is: waitlist, pre-order, or beta',
            'Give a real date, and refund on request',
            'Never take money you do not plan to deliver on',
            'Check your payment platform’s rules for pre-orders',
          ],
        },
      },
      {
        note: {
          prompt: 'Design a test for your top idea: what you will show, what step you will ask for, and the pass bar you set before it runs.',
          example: 'Show a one-page offer for bike tune-ups at $40. Ask for a $5 deposit. Pass bar: 5% of visitors.',
        },
      },
    ],
    recap: [
      'Likes cost nothing; signups cost a little time; deposits and pre-orders cost real money and tell you most.',
      'Cheap demand tests: a landing page, a fake door, a small ad, and a pre-sale.',
      'Set the pass bar before the test, so the result cannot be talked around afterward.',
      'Conversion % = acted ÷ saw × 100; cost per commitment = spend ÷ commitments.',
    ],
    words: [
      { term: 'landing page', means: 'A single web page that describes an offer and asks visitors to take one step, like signing up.' },
      { term: 'fake door test', means: 'Offering a feature or product that is not built yet, to count how many people try to use it.' },
      { term: 'pre-order', means: 'Taking payment now for something that will be delivered later.' },
      { term: 'conversion rate', means: 'The share of people who saw an offer and took the step you asked for.' },
      { term: 'pass bar', means: 'A number decided before a test that says what result would count as success.' },
      { term: 'waitlist', means: 'A list of people who asked to hear when a product is available.' },
      { term: 'cost per commitment', means: 'Money spent on a test divided by the number of people who took the costly step.' },
    ],
    homework: {
      deed: 'Run a small demand test for your idea and write the result',
      how: 'Write a test card: what you believe, the test, the measure, and a pass bar. Then run the cheapest version you can: a one-page offer shared with 30 to 50 people who have the problem, or a real pre-order offer. Count how many take the step you asked for. Compute the conversion rate, compare it to your bar, and write what you will change next.',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'ent301-4',
    title: 'Sizing the market and the competition',
    minutes: 14,
    goals: [
      'Estimate a market bottom-up from customers, purchases and price',
      'Say what TAM, SAM and SOM mean',
      'List the alternatives a customer already uses',
    ],
    steps: [
      {
        say: 'Welcome back. You have a real problem and some evidence. The last question: is the market big enough to be worth your years?',
        board: {
          title: 'ENT 301 · Market and competition',
          lines: [
            'Is the prize big enough for the work?',
            'TAM, SAM and SOM',
            'Bottom-up beats top-down',
            'Who else is already serving them?',
          ],
        },
      },
      {
        say: 'Three letters get used for market size. Learn them, but know their limits. Different people draw the lines a little differently.',
        board: {
          title: 'TAM, SAM, SOM',
          lines: [
            'TAM: total market if every possible customer bought',
            'SAM: the part you can reach with your product and channels',
            'SOM: the slice you can realistically win early on',
            'Each is customers × purchases per year × price',
          ],
        },
      },
      { say: 'There are two ways to estimate. Top-down starts from a huge industry number and takes a slice. Bottom-up starts from real customers and adds them up.' },
      { say: 'Be wary of “It’s a billion-dollar market and we only need one percent.” Anyone can say it, and it shows nothing about winning one customer.' },
      {
        say: 'Bottom-up is honest. Count the customers you can reach, how often each buys, and the price. Multiply. Every number is an assumption you can check.',
        board: {
          title: 'Bottom-up estimate',
          lines: [
            'Customers you can reach: count them',
            '× share who really have the problem',
            '× purchases a year × price each',
            '= yearly revenue if you won them all',
          ],
        },
      },
      {
        say: 'Worked example. A bike-repair service in a college town. 8,000 students own bikes, and you guess 25% would use a repair service in a year.',
        board: {
          title: 'Worked example: campus bike repair',
          lines: [
            '8,000 bikes × 25% would use it = 2,000 customers',
            '2,000 customers × 2 repairs a year = 4,000 jobs',
            '4,000 jobs × $40 average = $160,000 a year',
            'That is the market, not your revenue',
            'Win 10%: 400 jobs × $40 = $16,000',
          ],
        },
      },
      { say: 'Notice the 25% is a guess. “Would use” is stated interest, which runs higher than real buying. Test it with interviews and a demand test.' },
      {
        check: {
          ask: 'In the bike example, which number is the weakest part of the estimate?',
          replies: [
            'The 25% who “would use” a service, since it is a guess about intent',
            'The $40 price, because prices are always right',
            'The 8,000 bikes, because bikes are countable',
          ],
          right: 0,
          why: 'Intent is the shakiest input: people say yes more than they buy. Check it first, with interviews or a pre-order test.',
        },
      },
      {
        solve: {
          title: 'A bottom-up market',
          prompt: 'A dog-walking service. Suppose a neighborhood has 1,500 households, 30% have a dog, and 40% of those would pay a walker. Each pays $18 a walk, 3 walks a week, 50 weeks a year. What is the yearly market in dollars?',
          answer: 486000,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'First count customers: 1,500 × 0.30 × 0.40.',
            'That is 180 customers. Each spends 3 × 50 × $18 a year. Multiply 180 by that.',
          ],
          solution: 'Customers: 1,500 × 0.30 = 450 households with a dog; × 0.40 = 180 customers. Each spends 3 × 50 × 18 = $2,700 a year. 180 × 2,700 = $486,000.',
          after: 'Half a million dollars a year in one neighborhood. Whether it’s real depends on those percentages. Check them.',
        },
      },
      {
        solve: {
          title: 'What you might actually win',
          prompt: 'Using that $486,000 market, suppose you win 5% of it in your first year. How much revenue is that, in dollars?',
          answer: 24300,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'Take 5% of the whole market.',
            '486,000 × 0.05.',
          ],
          solution: '5% of $486,000 is 486,000 × 0.05 = $24,300. That is your SOM for year one, before costs.',
          after: 'That’s revenue, not profit. It may be a fine side business or a poor full-time one, and now you can say which.',
        },
      },
      { say: 'Show a range, not one number: low, likely and high. If all three look worthwhile, the idea is sturdy. If only the high one does, be careful.' },
      { say: 'A small market is not a bad market. $24,000 a year is a fine start for a side business. Venture funds need far larger markets; ENT 303 says why.' },
      { pause: 'Questions on sizing a market? Next, the other half: who you are up against.' },
      { say: 'Competition has three layers. Direct rivals sell nearly the same thing. Indirect ones solve the same problem another way. Then there’s the status quo.' },
      {
        say: 'The status quo is the strongest competitor: doing nothing, or doing it by hand. A spreadsheet is free and already works well enough.',
        board: {
          title: 'Who you really compete with',
          lines: [
            'Direct: another bike-repair service',
            'Indirect: a campus bike shop, or fixing it yourself',
            'Status quo: riding a squeaky bike, or never repairing',
            'Ask: why would they switch, and what would it cost them?',
          ],
        },
      },
      { say: 'Competitors are good news. They show that people pay to solve the problem. An empty field often means no one wants it. Ask why before you celebrate.' },
      {
        check: {
          ask: 'A founder says, “We have no competitors.” What is the best reaction?',
          replies: [
            'Great: that means the market is all theirs',
            'Ask what customers do today, because the status quo is always a competitor',
            'Tell them to lower the price',
          ],
          right: 1,
          why: 'Someone is coping with the problem today, with a rival, a workaround or by doing nothing. If truly no one does anything, maybe no one cares.',
        },
      },
      {
        code: {
          title: 'List the alternatives',
          kind: 'write',
          prompt: 'For your idea, or the bike-repair service, write three bullet lines, each starting with “- ”: one alternative the customer uses today and, in a sentence, why they might switch to you.',
          starter: '- \n- \n- ',
          tests: [
            { name: 'Exactly three bullet lines', count: '^- ', flags: 'm', min: 3, max: 3 },
            { name: 'At least 35 words', words: [35, 120] },
            { name: 'Gives a reason to switch (uses “because” or “instead”)', uses: '\\b(because|instead)\\b', flags: 'i' },
            { name: 'Names the status quo (by hand, nothing, themselves, or a free tool)', uses: '\\b(by hand|nothing|themselves|free|spreadsheet|ignore)\\b', flags: 'i' },
          ],
          hints: [
            'Each line is one alternative: a shop, a competitor, or doing it yourself.',
            'Add a reason: “Fixing it themselves, because it takes a Saturday; I’d come to them.”',
            'Make one line the status quo, such as doing it by hand or nothing.',
          ],
          solution: '- Campus bike shop, because it is far away and booked for a week; I would repair at the dorm.\n- Fixing it themselves by hand, but most lack tools and do it badly, so a repair at the door is better.\n- Doing nothing and riding a squeaky bike; I switch them by saving a Saturday.',
          review: 'The professor looks for three real alternatives including the status quo, each with a believable reason a customer might switch.',
          after: 'Now you know who you’re up against, and what has to be better. That is a positioning statement in the making.',
        },
      },
      {
        note: {
          prompt: 'Write a bottom-up estimate for your idea: customers, the share who have the problem, purchases a year, and price. Mark each guess.',
          example: '2,000 students × 25% (guess) × 2 jobs × $40 = $40,000 a year.',
        },
      },
    ],
    recap: [
      'TAM is everyone who could buy; SAM is the part you can reach; SOM is what you can win early.',
      'Bottom-up (customers × purchases × price) beats a top-down slice of a huge number.',
      'Every input to an estimate is a guess; test the shakiest, usually stated intent, first.',
      'Competition includes direct rivals, indirect alternatives and the status quo, which is often the strongest.',
    ],
    words: [
      { term: 'TAM', means: 'Total addressable market: the yearly revenue if every possible customer bought.' },
      { term: 'SAM', means: 'Serviceable available market: the part of the TAM your product and channels can reach.' },
      { term: 'SOM', means: 'Serviceable obtainable market: the share you can realistically win, especially in the early years.' },
      { term: 'bottom-up estimate', means: 'A market size built from counts of real customers, how often they buy and the price.' },
      { term: 'top-down estimate', means: 'A market size taken as a slice of a big industry figure. Easy to make and easy to fool yourself with.' },
      { term: 'status quo', means: 'What customers do today without your product, including doing nothing. Often your real competitor.' },
      { term: 'switching cost', means: 'What it costs a customer, in time, money or effort, to change from what they use now.' },
    ],
    homework: {
      deed: 'Size your idea’s market bottom-up and list its competitors',
      how: 'Pick your best idea. On paper estimate yearly revenue if you won everyone you can reach: how many customers you can count, the share who have the problem, how many times a year they buy, and the price. Mark each number as a fact or a guess. Then list three alternatives your customers use today, including doing nothing, and why one might switch.',
    },
  },
  // ═══════════════════════ UNIT 2 · PRACTICE ═══════════════════════

  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'ent301-5',
    title: 'Choosing who to serve first',
    minutes: 13,
    goals: [
      'Narrow a broad market to one segment you can find and reach',
      'Spot the early adopters who feel the problem most',
      'Write a segment in one sentence a stranger could act on',
    ],
    steps: [
      {
        say: 'Welcome to unit two. Unit one gave you the tools. Now we practice them on harder cases until they are second nature. First: who, exactly?',
        board: {
          title: 'ENT 301 · Unit 2: Practice',
          lines: [
            '5 Choosing who to serve first',
            '6 Interviews that hold up',
            '7 Making sense of your notes',
            '8 Demand tests that tell the truth',
          ],
        },
      },
      { say: '“Small business owners” is not a segment. Neither is “students.” They are millions of people with different days and different problems.' },
      { say: 'A segment is a group who share the problem, behave alike and can be found in the same places. If you can’t list where they gather, it is too broad.' },
      {
        say: 'Here is how to narrow one. Add a filter at a time until you could name twenty real people who fit.',
        board: {
          title: 'Narrowing a segment',
          lines: [
            'Start: “parents”',
            '+ situation: of children under five',
            '+ behavior: who both work full time',
            '+ trigger: and order groceries online every week',
            '+ place: in one city, reachable through two parent groups',
          ],
        },
      },
      { say: 'The trigger matters most. A moment that makes the problem sharp, like a new baby or a move, is when people go looking for help.' },
      { say: 'Segments can be businesses too: “dental offices with one to five staff that still book by phone.” The same filters apply.' },
      {
        say: 'Within a segment, look for early adopters. Steve Blank listed what marks them. The more of these a person shows, the sooner they will buy.',
        board: {
          title: 'Early adopters',
          lines: [
            'They have the problem',
            'They know they have it',
            'They are actively looking for a fix',
            'They have built a workaround of their own',
            'They have, or can find, money to pay',
          ],
        },
      },
      {
        check: {
          ask: 'Which description is the most usable segment?',
          replies: [
            'Busy people who want to save time',
            'Night-shift nurses at two city hospitals who pack meals each week',
            'Everyone who eats lunch',
          ],
          right: 1,
          why: 'It names a situation, a behavior and a place you could find them. The other two are too broad to reach or to interview.',
        },
      },
      {
        lab: {
          title: 'Finding Sunniva’s early adopters',
          at: 1,
          intro: 'Come over to the market stalls. Sunniva keeps a notebook of who bought what. Let’s find who would buy her warm scarves first.',
          steps: [
            {
              do: 'Read her customer notes',
              see: 'Notes: dog walkers buy twice a winter; office workers buy as gifts in December; cyclists ask for “something that fits under a helmet.”',
            },
            {
              do: 'Check the cyclists against the list',
              ask: 'Cyclists ask for a scarf that fits under a helmet, and two have cut down old scarves to make one. Which early-adopter sign is that?',
              replies: [
                'A workaround of their own',
                'No sign at all',
                'A sign they have no money',
              ],
              right: 0,
              why: 'Cutting down a scarf is a homemade fix. People only do that when the problem bites. It is one of the strongest signs.',
            },
            {
              do: 'Ask where they gather',
              see: 'Sunniva says two cycling clubs ride from the square on Saturdays, about 60 riders in all, and the bike shop keeps a club notice board.',
            },
            {
              do: 'Choose the first segment',
              ask: 'Who should Sunniva test first?',
              replies: [
                'Everyone who walks past the stall',
                'Office gift buyers, since December is busy',
                'Club cyclists who ride in winter: a clear need and a known place to find them',
              ],
              right: 2,
              why: 'They have a sharp, specific problem, a workaround and a meeting place. Gift buyers want something else entirely and only in one month.',
            },
          ],
          record: 'In your own words: why is a segment you can find more useful than a bigger one you cannot?',
          after: 'Sixty riders she can meet on Saturday beat a million people she cannot reach. That is a first segment.',
        },
      },
      { say: 'A common mistake: picking the biggest segment because it sounds better. Big and vague means slow and expensive to reach. Start small and sharp.' },
      { say: 'Another: picking the segment most like you. Your friends are easy to reach, but only choose them if they truly feel the problem.' },
      { say: 'Early adopters forgive a rough first version because the pain is real. Win them, and they tell the next group for you.' },
      { pause: 'Questions on segments or early adopters before you narrow one yourself?' },
      {
        say: 'Write it in one sentence a stranger could act on: who, the trigger, and where to find them. Then check it: could you name twenty of them?',
        board: {
          title: 'One-sentence segment',
          lines: [
            '[Who] who [situation or trigger],',
            'found at [place, group or channel].',
            'Test: could you name or meet 20 of them this week?',
          ],
        },
      },
      {
        code: {
          title: 'Narrow it down',
          kind: 'write',
          prompt: 'The starter segment is far too broad. Rewrite it as one or two sentences: a specific group, a trigger or situation, and where you would find them. Add how many you could reach.',
          starter: 'Our customers are people who want to be healthier.',
          tests: [
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Between 20 and 60 words', words: [20, 60] },
            { name: 'Says where to find them (at, in, through or on)', uses: '\\b(at|through|in|on)\\b', flags: 'i' },
            { name: 'Gives a number you could reach', uses: '\\d' },
            { name: 'Not “people who want to be healthier”', lacks: 'people who want to be healthier', flags: 'i' },
          ],
          hints: [
            'Pick one group with a trigger: new runners training for a first race, or office workers told by a doctor to walk more.',
            'Add where they gather and a count: “about 40 runners in the Tuesday group at the city track.”',
          ],
          solution: 'First-time runners training for the city’s spring 5K, who signed up in the last month and have never raced before. About 40 of them meet at the Tuesday beginners’ group at the city track and in its online chat.',
          review: 'The professor looks for a specific group, a trigger or situation, a real place or channel to find them, and a count you could reach.',
          after: 'Now you know whose door to knock on. Every later test is easier with a segment like that.',
        },
      },
      {
        check: {
          ask: 'You have a sharp segment of 40 people. Why is it fine that 40 is small?',
          replies: [
            'It is not fine: always start with millions',
            'Early on you need enough people to learn from, and you can widen later',
            'Small segments never grow',
          ],
          right: 1,
          why: 'At this stage the goal is learning. Forty reachable people with a sharp problem teach you more than a million you cannot reach. Widen once you win them.',
        },
      },
      {
        note: {
          prompt: 'Take your top problem from unit one. Write its first segment in one sentence and list three places you could find those people.',
          example: 'Roommates in off-campus houses near my school; found through the housing group, the laundromat board and the student union.',
        },
      },
      { say: 'Next lesson we go and talk to them, and practice the moments when interviews go wrong. Bring your segment.' },
    ],
    recap: [
      'A segment shares the problem, behaves alike and can be found in the same places.',
      'Narrow one filter at a time, by situation, behavior, trigger and place, until you could name twenty.',
      'Early adopters have the problem, know it, are looking, have a workaround and can pay.',
      'Start small and sharp; widen only once you have won the first group.',
    ],
    words: [
      { term: 'segment', means: 'A group of customers who share a problem, behave alike and can be reached in the same places.' },
      { term: 'early adopter', means: 'A customer who feels the problem sharply and will try a new fix before most people do.' },
      { term: 'trigger', means: 'An event that makes a problem urgent, like a move, a new baby or a new job.' },
      { term: 'beachhead', means: 'The first small segment a business sets out to win before widening to others.' },
      { term: 'channel', means: 'A place or route through which you reach customers, such as a club, a board or an online group.' },
    ],
    homework: {
      deed: 'Write a one-sentence segment and find five real people in it',
      how: 'Take your best problem. Write its segment in one sentence: who, the trigger or situation, and where they gather. Then find five real people who fit, by name or by place (a club, a group, a shop board). Write each down with how you could reach them. If you cannot find five in a week, narrow or change the segment.',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'ent301-6',
    title: 'Interviews that hold up',
    minutes: 14,
    goals: [
      'Recruit strangers for interviews with a short, honest message',
      'Run an interview from a guide of five questions',
      'Rescue an interview from fluff, compliments and pitching',
    ],
    steps: [
      {
        say: 'Welcome back. You know the good questions. Today we practice the hard parts: getting people to talk to you, and keeping the talk honest.',
        board: {
          title: 'ENT 301 · Interviews that hold up',
          lines: [
            'Recruit: a short, honest ask',
            'A guide of five questions',
            'The five ways interviews go wrong',
            'Rescues for each',
          ],
        },
      },
      { say: 'Recruiting is where most people stall. The trick is to ask for advice about a problem, not for help with your business. People like to help.' },
      {
        say: 'A good recruiting message is short. Who you are, why them, what you want to learn, how long it takes, and that you are not selling anything.',
        board: {
          title: 'A recruiting message',
          lines: [
            'Hi Jordan, I’m a student studying how runners train',
            'for a first race. I saw your post in the club chat.',
            'Could I ask you about it for 15 minutes this week?',
            'I’m not selling anything, just trying to learn.',
          ],
        },
      },
      { say: 'Expect most people to say nothing. If one in five strangers says yes, you’re doing well. Send twenty-five messages to get five talks.' },
      { say: 'Go where they already gather: a club, an online group, a shop counter. Follow the group’s rules, and ask the organizer first if you can.' },
      {
        say: 'Write a guide before you go: five questions, in order, that walk through their last experience. You won’t ask them all word for word.',
        board: {
          title: 'An interview guide',
          lines: [
            '1 Tell me about the last time you [had the problem].',
            '2 What made that hard?',
            '3 What did you do about it? What did it cost?',
            '4 What else have you tried? Why did you stop?',
            '5 Who else should I talk to about this?',
          ],
        },
      },
      { say: 'Question five is gold. Each interview should hand you the next one. That is how ten interviews become thirty without more cold messages.' },
      {
        say: 'Now the five ways interviews go wrong, with a rescue for each. These happen to experienced founders every week, so learn the rescue by heart.',
        board: {
          title: 'Five ways it goes wrong',
          lines: [
            'Fluff: “I usually…” → “When did that last happen?”',
            'Compliment: “Love it!” → “What would you use it for?”',
            'Pitching: you talk → stop, ask about them',
            'Wish list: “It should have…” → “Why does that matter?”',
            'Silence: they stop → wait three seconds, then “And?”',
          ],
        },
      },
      { say: '“I usually” and “I always” are fluff. They describe the person they wish they were. Anchor them to a real day: “When was the last time?”' },
      { say: 'When a compliment comes, don’t write it down as evidence. Turn it into a question about how they would use it, or what they would pay.' },
      { say: 'A wish list is a clue, not a spec. Ask why each wish matters. The reason behind the feature is the real problem.' },
      {
        check: {
          ask: 'A runner says, “I always stretch for twenty minutes before a run.” What is the best follow-up?',
          replies: [
            'Great, that is very healthy',
            'Would you use a stretching timer?',
            'When did you last run? What did you do before it?',
          ],
          right: 2,
          why: '“Always” is fluff. Asking about the last real run gets the true story, which may be two minutes of stretching or none.',
        },
      },
      {
        lab: {
          title: 'A hard interview',
          at: 1,
          intro: 'Come over to the stalls. A cyclist from the Saturday club has agreed to talk about winter riding. He is friendly, and slippery.',
          steps: [
            {
              do: 'Open with the guide’s first question',
              see: 'You ask about his last cold ride. He says, “Oh, I always wrap up well. Cold isn’t really a problem for me.”',
            },
            {
              do: 'Choose your rescue',
              ask: 'He has given you fluff. What do you ask next?',
              replies: [
                'Okay, so you would not buy a warm scarf?',
                'Tell me about last Saturday’s ride. What did you wear on your neck?',
                'Most cyclists say cold is a problem, though',
              ],
              right: 1,
              why: 'It anchors him to a real day without leading. The other two either pitch or push him toward an answer.',
            },
            {
              do: 'Hear the real story',
              see: 'He laughs: “Last Saturday? A buff that rode up, so my neck froze for the last hour. I stopped at a café just to warm up.”',
            },
            {
              do: 'Handle the compliment',
              ask: 'You slip and mention your scarf idea. He says, “Brilliant, I’d buy ten!” What now?',
              replies: [
                'Thank him and write down “will buy ten”',
                'Say, “Thanks. What would you have to see before you paid for one?”',
                'Ask him to sign a contract',
              ],
              right: 1,
              why: 'It turns praise back into a fact you can test, and it invites a real step. Writing “will buy ten” records a compliment as evidence.',
            },
            {
              do: 'Close with the referral',
              see: 'You ask who else to talk to. He names two riders who ride every day to work all winter, and gives you the club’s ride leader too.',
            },
          ],
          record: 'Write the one fact from this interview you would trust most, and the one line you would ignore.',
          after: 'A frozen neck and a café stop are facts. “I’d buy ten” is not. And you left with three more names.',
        },
      },
      { say: 'Take notes in two columns: what they said or did, and what you think it means. Never mix the two, or your hopes slip into the facts.' },
      { pause: 'Questions on recruiting or the rescues? Next you’ll write your own recruiting message.' },
      {
        code: {
          title: 'Write a recruiting message',
          kind: 'write',
          prompt: 'Write a short message asking a stranger in your segment for a 15-minute talk. Say who you are, why them, what you want to learn, how long, and that you are not selling.',
          starter: 'Hey! I have an amazing new app idea and I think you would love it. Want to try it?',
          tests: [
            { name: 'Between 35 and 90 words', words: [35, 90] },
            { name: 'Says how long (minutes)', uses: '\\b\\d+\\s*(-\\s*)?minutes?\\b', flags: 'i' },
            { name: 'Says you are not selling', uses: 'not selling|nothing to sell|not trying to sell', flags: 'i' },
            { name: 'Asks a question', uses: '\\?' },
            { name: 'No pitch (no app, amazing or love it)', lacks: '\\b(app|amazing|love it|try it)\\b', flags: 'i' },
          ],
          hints: [
            'Start with who you are and why you chose them: “I saw your post in the cycling club chat.”',
            'Say what you want to learn, give 15 minutes, add “I’m not selling anything,” and end with a question.',
          ],
          solution: 'Hi Sam, I’m a student learning how people ride through the winter, and I saw your post in the Saturday club chat. Could I ask you about your cold-weather rides for 15 minutes this week, by phone or over coffee? I’m not selling anything, just trying to understand what makes winter riding hard.',
          review: 'The professor looks for a short, honest ask: who you are, why this person, what you want to learn, the time, and no pitch.',
          after: 'That is a message a stranger can say yes to in ten seconds. Send twenty-five and you will have your interviews.',
        },
      },
      {
        check: {
          ask: 'Why end each interview with “Who else should I talk to about this?”',
          replies: [
            'It is polite but tells you nothing',
            'Each talk hands you the next, often to people with the problem',
            'It ends the talk quickly',
          ],
          right: 1,
          why: 'Referrals are warmer than cold messages, and people tend to know others with the same problem. It turns ten interviews into thirty.',
        },
      },
      {
        note: {
          prompt: 'Write your own five-question interview guide for your segment, in the order you would ask them.',
          example: '1 Tell me about the last time you split a bill with roommates. 2 What made it hard? …',
        },
      },
    ],
    recap: [
      'Recruit by asking for advice about a problem: short, honest, with a time and no pitch.',
      'Use a five-question guide that walks through the last experience and ends with a referral.',
      'Rescue fluff with “when did that last happen?” and compliments with a question about use.',
      'Take notes in two columns: what they said or did, and what you think it means.',
    ],
    words: [
      { term: 'interview guide', means: 'A short list of questions, in order, used to steer an interview without reading it word for word.' },
      { term: 'fluff', means: 'General or hopeful answers like “I usually” or “I would,” which describe wishes rather than facts.' },
      { term: 'recruiting', means: 'Finding and inviting the right people to interview.' },
      { term: 'referral', means: 'An introduction from one interviewee to another person who may have the problem.' },
      { term: 'anchoring', means: 'Pulling a vague answer back to one specific real event.' },
    ],
    homework: {
      deed: 'Send ten recruiting messages and book at least two interviews',
      how: 'Write your recruiting message and your five-question guide. Send the message to ten people in your segment you do not know well, by email, a club chat or in person. Keep a list of who you asked and who answered. Book at least two 15-minute talks, hold them, and take notes in two columns: facts, and what you think they mean.',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'ent301-7',
    title: 'Making sense of your notes',
    minutes: 13,
    goals: [
      'Pull the facts out of a stack of interview notes',
      'Group and count what you heard without fooling yourself',
      'Write a findings summary that says how sure you are',
    ],
    steps: [
      {
        say: 'Welcome back. Ten interviews leave you with pages of notes and a strong feeling. Today we turn the pages into findings, and check the feeling.',
        board: {
          title: 'ENT 301 · Making sense of notes',
          lines: [
            'One card per fact',
            'Group the cards, then count them',
            'Watch for confirmation bias',
            'Write findings with how sure you are',
          ],
        },
      },
      { say: 'Do it within a day of each interview, while you remember. Read your notes and write each fact on its own card or sticky note, or a spreadsheet row.' },
      { say: 'A fact is something they said or did: “Paid $35 in late fees in March.” Not your reading of it: “They hate admin.” Keep the two apart, as before.' },
      {
        say: 'Then group the cards. Put similar facts together and name each group. Designers call this affinity mapping. It works on a table or a spreadsheet.',
        board: {
          title: 'Affinity mapping',
          lines: [
            'One fact per card, with who said it',
            'Move cards that belong together into a pile',
            'Name each pile in the customer’s words',
            'Count how many people, not how many cards',
          ],
        },
      },
      { say: 'Count people, not mentions. One talkative person can fill a pile alone. Ask: how many of the ten said this, and how many paid or acted on it?' },
      { say: 'A spreadsheet works well: one row per fact, with columns for who, the fact, its pile, and whether they acted on it. Then sort and count.' },
      {
        check: {
          ask: 'One interviewee mentions late fees six times. Four others never mention them. How should you count late fees?',
          replies: [
            'Six mentions: a big finding',
            'One person of five: note it, but it is not yet a pattern',
            'Ignore it completely',
          ],
          right: 1,
          why: 'Count people, not mentions. One loud voice is one data point. It may still matter, so keep it, but look for it in later interviews.',
        },
      },
      {
        say: 'The great danger is confirmation bias: noticing what agrees with you and skipping what doesn’t. Everyone does it. Build habits against it.',
        board: {
          title: 'Against confirmation bias',
          lines: [
            'Write the facts before you write conclusions',
            'Make a pile for what surprised you',
            'Make a pile for what went against your idea',
            'Have someone else sort the cards too',
          ],
        },
      },
      { say: 'The surprise pile is often the most valuable. A problem nobody mentioned, or a workaround you never imagined, can be a better business.' },
      { say: 'Watch too for differences between groups. If daily riders and weekend riders say opposite things, you may have two segments, not one.' },
      { say: 'Stop interviewing a question once new talks stop surprising you. Researchers call it saturation. Often it comes after eight to fifteen talks.' },
      {
        solve: {
          title: 'Reading the tally',
          prompt: 'You interviewed 12 club cyclists. 9 described a cold neck on a ride in the last month. Of those 9, 6 had bought or made something to fix it. What percent of the 9 had acted on the problem?',
          answer: 66.7,
          tolerance: 0.5,
          unit: 'percent',
          accept: ['66.67', '2/3', '67'],
          hints: [
            'Use the 9 who had the problem as the base.',
            '6 ÷ 9 = 0.667.',
          ],
          solution: 'Of the 9 who had the problem, 6 had acted. 6 ÷ 9 = 0.667, about 66.7%, or two in three. That is a strong sign the problem is real.',
          after: 'Two in three had spent effort or money on it. Acting is the number that matters, more than mentioning.',
        },
      },
      {
        solve: {
          title: 'How strong is the evidence?',
          prompt: 'Of the same 12 cyclists, 4 said they had paid money for a fix in the past year. What fraction of all 12 is that, as a percent?',
          answer: 33.3,
          tolerance: 0.5,
          unit: 'percent',
          accept: ['33.33', '1/3', '33'],
          hints: [
            'This time the base is all 12 people you interviewed.',
            '4 ÷ 12 = 0.333.',
          ],
          solution: '4 ÷ 12 = 0.333, about 33.3%. One in three of the people you met had already paid to fix it.',
          after: 'Say which base you used every time you give a percent. “4 of 12” is clearer than a bare “33%.”',
        },
      },
      { say: 'With twelve interviews you have signs, not statistics. Say “most of the people we spoke to,” not “75% of cyclists.” Be honest about the size.' },
      {
        check: {
          ask: 'Ten of 12 cyclists praised your idea. Two described riding with a frozen neck every week. Which is the stronger evidence of a problem?',
          replies: [
            'The ten who praised it',
            'The two who described the weekly frozen neck',
            'Neither tells you anything',
          ],
          right: 1,
          why: 'Praise is a compliment. Two real, repeated experiences are facts. Look for more people like those two in your next interviews.',
        },
      },
      { pause: 'Questions on sorting notes or counting fairly? Next, writing it up.' },
      {
        say: 'A findings summary gives each finding, the count behind it, an example quote, and how sure you are: strong, some, or weak.',
        board: {
          title: 'A finding, written',
          lines: [
            'Finding: neck warmth fails on long cold rides',
            'Evidence: 9 of 12; 6 of 9 tried a fix; 4 paid',
            'Quote: “My buff rode up and my neck froze.”',
            'Confidence: strong. Next: test a price',
          ],
        },
      },
      {
        code: {
          title: 'Write one finding',
          kind: 'write',
          prompt: 'From these notes, write one finding in two to four sentences: the finding, the count behind it as “N of M,” one short quote in quotation marks, and how confident you are.',
          starter: 'Notes: 7 of 10 roommates had a late bill this year. 5 of those 7 use a group chat to remind each other. One said “Nobody owns the bills, so nobody pays them.” 2 of 10 had paid a fee.',
          tests: [
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: 'Gives a count as “N of M”', uses: '\\b\\d+\\s+(of|out of)\\s+\\d+\\b', flags: 'i' },
            { name: 'Includes a quote in quotation marks', uses: '[“"][^”"]{8,}[”"]' },
            { name: 'Says how confident (strong, some, moderate or weak)', uses: '\\b(strong|some|moderate|weak|confiden)', flags: 'i' },
            { name: 'Does not begin with “Notes:”', lacks: '^\\s*Notes:', flags: 'i' },
          ],
          hints: [
            'Start with the finding in plain words: “Shared bills go unpaid because no one owns them.”',
            'Add “7 of 10 had a late bill,” the roommate’s quote in quotation marks, and a word like “moderate” for how sure you are.',
          ],
          solution: 'Shared bills slip because no one person owns them. 7 of 10 roommates we spoke to had a late bill this year, and 5 of those 7 rely on a group chat to remind each other. As one put it, “Nobody owns the bills, so nobody pays them.” Confidence: moderate, since only 2 of 10 had paid a fee.',
          review: 'The professor looks for a finding in plain words, a count with its base, a real quote, and an honest confidence that matches the numbers.',
          after: 'That is a finding a manager or a mentor can trust, because they can see exactly how much stands behind it.',
        },
      },
      {
        explain: {
          ask: 'Explain why you count people rather than mentions, and one habit that guards against confirmation bias.',
          look: ['people', 'mentions', 'loud', 'bias', 'surprise', 'against'],
          model: 'One talkative person can mention something many times, so counting mentions overstates it; counting people shows how widespread it is. To guard against confirmation bias I keep a pile of facts that went against my idea and read it first.',
        },
      },
    ],
    recap: [
      'Write each fact on its own card, with who said it, before drawing any conclusion.',
      'Group the cards, name the piles in the customer’s words, and count people, not mentions.',
      'Keep piles for surprises and for evidence against your idea; confirmation bias is the great danger.',
      'A finding gives the claim, the count with its base, a quote, and an honest confidence.',
    ],
    words: [
      { term: 'synthesis', means: 'Turning raw interview notes into a few clear findings.' },
      { term: 'affinity mapping', means: 'Grouping similar facts on cards into named piles to find patterns.' },
      { term: 'confirmation bias', means: 'The habit of noticing evidence that agrees with you and overlooking what does not.' },
      { term: 'finding', means: 'A clear statement of what you learned, backed by a count and an example.' },
      { term: 'base', means: 'The whole group a percent is taken of, such as the 9 who had the problem.' },
    ],
    homework: {
      deed: 'Sort your interview notes into cards and write three findings',
      how: 'Take the notes from your interviews so far, at least two. Write each fact on its own sticky note or spreadsheet row, with who said it. Group them into piles and name each pile. Make a pile for surprises and one for evidence against your idea. Write three findings, each with a count like “2 of 3,” a quote and a confidence.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'ent301-8',
    title: 'Demand tests that tell the truth',
    minutes: 14,
    goals: [
      'Catch the common mistakes that make a demand test lie',
      'Compare two versions of an offer that differ in one thing',
      'Work out how many people a test needs before you run it',
    ],
    steps: [
      {
        say: 'Welcome back. In lesson three you ran a first demand test. Today we make tests trustworthy, because a test that lies is worse than none.',
        board: {
          title: 'ENT 301 · Honest demand tests',
          lines: [
            'Six ways a test lies',
            'Change one thing at a time',
            'How many people you need',
            'Check your own numbers',
          ],
        },
      },
      {
        say: 'Here are six mistakes I see in nearly every first test. Read them twice. You will make at least one of them; the point is to catch it.',
        board: {
          title: 'Six ways a test lies',
          lines: [
            'Wrong base: dividing by clicks, not by visitors',
            'Friends in the count: they say yes to be kind',
            'Too few people: 2 of 10 tells you little',
            'Two changes at once: you can’t tell which worked',
            'Stopping early because it looks good',
          ],
        },
      },
      { say: 'And the sixth: vanity metrics. Page views and followers feel good but don’t show demand. Only count the step that costs the customer something.' },
      { say: 'Stopping early is sneaky. Results jump around at first. Fix the number of people before you start, and don’t stop the moment it looks good.' },
      { say: 'Friends are a problem even when they mean well. Keep them in a separate column, or leave them out of the count altogether.' },
      {
        check: {
          ask: 'You test a $25 price and a new headline at once against your old page. The new one does better. What have you learned?',
          replies: [
            'That $25 is the right price',
            'That the headline worked',
            'That the new page did better, but not which change made the difference',
          ],
          right: 2,
          why: 'Two changes at once can’t be pulled apart. Test one thing at a time, so you know what caused the result.',
        },
      },
      {
        say: 'The cure for two changes is the A/B test: two versions that differ in one thing, shown to similar people at the same time. Compare conversion.',
        board: {
          title: 'An A/B test',
          lines: [
            'A: scarf pre-order at $22',
            'B: the same page at $28',
            'Same photos, words, audience and week',
            'Compare: pre-orders ÷ visitors for each',
          ],
        },
      },
      {
        solve: {
          title: 'Comparing two prices',
          prompt: 'Version A ($22) got 18 pre-orders from 600 visitors. Version B ($28) got 15 pre-orders from 600 visitors. What is B’s conversion rate, in percent?',
          answer: 2.5,
          tolerance: 0.05,
          unit: 'percent',
          hints: [
            'Conversion = pre-orders ÷ visitors × 100.',
            '15 ÷ 600 = 0.025.',
          ],
          solution: 'B: 15 ÷ 600 = 0.025, or 2.5%. A: 18 ÷ 600 = 3%. B converts a little less, but each sale brings $6 more.',
          after: 'Lower conversion isn’t automatically worse. Now compare the money each version brought in.',
        },
      },
      {
        solve: {
          title: 'Which version earned more?',
          prompt: 'Using the same test, A sold 18 at $22 and B sold 15 at $28. How many more dollars of pre-orders did B bring in than A?',
          answer: 24,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'Work out each total: sales × price.',
            'A: 18 × 22 = 396. B: 15 × 28 = 420.',
          ],
          solution: 'A: 18 × $22 = $396. B: 15 × $28 = $420. B brought in $420 − $396 = $24 more, from fewer customers.',
          after: 'With samples this small the gap could be chance, so run it longer before you settle. But it says the higher price is worth testing further.',
        },
      },
      { say: 'How many people do you need? Work backward. Decide how many commitments you need to see, then divide by the conversion you expect.' },
      { say: 'Ten is a floor, not a goal. With 3 pre-orders, one extra person moves your rate by a third. With 20, one person barely shifts it.' },
      {
        say: 'A rough rule for early tests: aim to see at least ten to twenty commitments before you trust a rate. Fewer, and chance swings it too much.',
        board: {
          title: 'How many visitors?',
          lines: [
            'Visitors needed = commitments wanted ÷ conversion',
            'Want 15 pre-orders, expect 3%: 15 ÷ 0.03 = 500',
            'Then: what will 500 visitors cost to reach?',
            'If too costly, test with a cheaper step first',
          ],
        },
      },
      {
        solve: {
          title: 'Sizing a test',
          prompt: 'You want to see 20 sign-ups before you trust the result, and you expect a 4% conversion rate. How many visitors does the page need?',
          answer: 500,
          tolerance: 0,
          unit: 'visitors',
          hints: [
            'Visitors needed = sign-ups wanted ÷ conversion rate.',
            '20 ÷ 0.04.',
          ],
          solution: 'Visitors = 20 ÷ 0.04 = 500. If ads cost about $0.50 a visitor, that is a $250 test, so plan it before you start.',
          after: 'Now you know the test’s size and its cost before you spend a cent.',
        },
      },
      {
        check: {
          ask: 'Your page got 2,000 views from 400 visitors, plus 300 likes and 4 pre-orders. Which number shows demand?',
          replies: [
            'The 4 pre-orders, out of 400 visitors',
            'The 2,000 views',
            'The 300 likes',
          ],
          right: 0,
          why: 'Views and likes are vanity metrics: they cost nothing. The pre-orders are the costly step. Divide by visitors, not views: 4 of 400 is 1%.',
        },
      },
      { say: 'Last, check your own work. Recount the raw numbers from the source, redo each division, and ask a friend to check the base you divided by.' },
      { say: 'Write the result in one line with its base: “B: 15 of 600, 2.5%, against a 2% bar.” Anyone can check a line like that.' },
      { pause: 'Questions on A/B tests or sample sizes? These are habits you will use for the rest of your working life.' },
      {
        note: {
          prompt: 'Look back at the test you ran for lesson three. Which of the six mistakes did it make, and how would you run it again?',
          example: 'I counted friends, and I stopped at 30 people. Next time: strangers only, and I decide on 200 visitors first.',
        },
      },
      { say: 'That ends unit two. You can now pick a segment, interview it honestly, read your notes and test demand without fooling yourself.' },
    ],
    recap: [
      'Tests lie through a wrong base, friends in the count, too few people, two changes at once, stopping early and vanity metrics.',
      'An A/B test changes one thing, shown to similar people at the same time; compare conversion and money.',
      'Visitors needed = commitments wanted ÷ expected conversion; aim for ten to twenty commitments.',
      'Recount the raw numbers and recheck each base before you decide anything.',
    ],
    words: [
      { term: 'A/B test', means: 'Showing two versions that differ in one thing to similar people at once, to see which does better.' },
      { term: 'vanity metric', means: 'A number that feels good, like views or likes, but does not show real demand.' },
      { term: 'sample size', means: 'How many people a test includes. Too few and chance can swing the result.' },
      { term: 'variable', means: 'The one thing you change between versions in a test, such as the price.' },
      { term: 'stopping early', means: 'Ending a test the moment it looks good, before the planned number of people, which makes results unreliable.' },
    ],
    homework: {
      deed: 'Plan an A/B test of one change and size it before you run it',
      how: 'Pick one thing to test for your idea: a price, a headline, or an offer. Write version A and version B, differing only in that one thing. Decide the commitment you will count and how many you want to see. Work out the visitors needed from your expected conversion. Write the plan on one page. Run it if you can do so cheaply and honestly; if not, keep the plan for unit four.',
    },
  },

  // ═══════════════════════ UNIT 3 · ON THE JOB ═══════════════════════

  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'ent301-9',
    title: 'A manager asks: should we build it?',
    minutes: 14,
    goals: [
      'Turn a manager’s vague request into a question you can test',
      'Use a company’s own data, a survey and interviews together',
      'Reply to the manager with a short, clear plan',
    ],
    steps: [
      {
        say: 'Welcome to unit three. These skills aren’t only for founders. Product managers, marketers and analysts validate ideas inside companies every week.',
        board: {
          title: 'ENT 301 · Unit 3: On the Job',
          lines: [
            '9 A manager asks: should we build it?',
            '10 Desk research with public data',
            '11 Studying competitors fairly',
            '12 Telling the result',
          ],
        },
      },
      {
        say: 'Here is today’s case. You work at a gym chain with 12 locations. Your manager, Dana, writes on Monday morning.',
        board: {
          title: 'The request',
          lines: [
            '“Members keep asking for kids’ classes.',
            'Should we launch them at all 12 gyms?',
            'Can you tell me by the end of next week?”',
            '— Dana, Operations Manager',
          ],
        },
      },
      { say: '“Members keep asking” might mean three loud people or three hundred. Your first job is to turn the request into questions you can answer.' },
      {
        say: 'Break it into the same questions as unit one: is the problem real, how many have it, will they pay, and what do they do today?',
        board: {
          title: 'From request to questions',
          lines: [
            'Who asked, and how many? (front desk and email logs)',
            'Which members have kids of the right age?',
            'What do those parents do with the kids now?',
            'Would they pay, and how much?',
          ],
        },
      },
      { say: 'Inside a company you have a gift a founder lacks: data. Support tickets, front-desk logs, sales records and past surveys. Start there.' },
      { say: 'The data usually lives in a CRM, the customer system, or a help-desk tool. Ask the team that owns it for a report rather than digging alone.' },
      {
        solve: {
          title: 'How loud is the request?',
          prompt: 'The chain has 6,000 members. Last quarter the front-desk log recorded 84 members asking about kids’ classes. What percent of members asked?',
          answer: 1.4,
          tolerance: 0.05,
          unit: 'percent',
          hints: [
            'Divide the members who asked by all members.',
            '84 ÷ 6,000 = 0.014.',
          ],
          solution: '84 ÷ 6,000 = 0.014, or 1.4%. A small share asked unprompted, but many more may care without asking. Check how many have children first.',
          after: 'Unprompted asks are a floor, not a ceiling. Now you know the floor.',
        },
      },
      { say: 'Next, a short survey. Surveys are good at “how many,” poor at “why.” Use one to count, and interviews to understand. Google Forms is free.' },
      {
        say: 'Keep the survey short and neutral, the same rules as interviews: ask what people do, not whether they love your idea.',
        board: {
          title: 'A neutral survey question',
          lines: [
            'Bad: “Would you love kids’ classes at your gym?”',
            'Good: “How many children aged 5–12 live with you?”',
            'Good: “Last week, where were they while you worked out?”',
            'Then: invite 8 parents to a 15-minute call',
          ],
        },
      },
      {
        check: {
          ask: 'Which survey question will give Dana the most honest answer?',
          replies: [
            'Wouldn’t kids’ classes make the gym better?',
            'In the last month, how did you arrange childcare to get to the gym?',
            'Do you agree that families matter to us?',
          ],
          right: 1,
          why: 'It asks about real recent behavior and doesn’t hint at the answer. The others lead people toward yes.',
        },
      },
      { say: 'Mind the rules on member data. Use only what your company allows, keep it on company systems, and never copy names or emails to a personal account.' },
      { say: 'Children add care. Interview the parents, not the kids, and check with your manager and legal team before any test involves children on site.' },
      { say: 'Now reply to Dana. A good reply restates the question, says your plan and date, and asks for what you need. Keep it short.' },
      {
        say: 'Managers read the top of an email and skim the rest. Put the answer, or the plan, in the first line. That habit is called BLUF.',
        board: {
          title: 'BLUF: bottom line up front',
          lines: [
            'Line 1: what I will do and when',
            'Then: the steps, in a short list',
            'Then: what I need from you',
            'Close: when you’ll hear from me next',
          ],
        },
      },
      { pause: 'Questions about working with company data or surveys? Next, you write the reply to Dana.' },
      {
        code: {
          title: 'Reply to Dana',
          kind: 'write',
          prompt: 'Write Dana a reply of 60 to 140 words. Put your plan and the date in the first sentence, list what you will check, and ask for one thing you need.',
          starter: 'Hi Dana, sounds great, I’ll look into it!',
          tests: [
            { name: 'Between 60 and 140 words', words: [60, 140] },
            { name: 'Starts with “Hi Dana” or “Dana”', uses: '^\\s*(Hi |Hello |Dear )?Dana', flags: 'i' },
            { name: 'Gives a day or date', uses: '\\b(Monday|Tuesday|Wednesday|Thursday|Friday|by the end|next week|\\d{1,2}/\\d{1,2})\\b', flags: 'i' },
            { name: 'Mentions a survey and interviews', uses: 'survey[\\s\\S]*interview|interview[\\s\\S]*survey', flags: 'i' },
            { name: 'Asks for something (could you or can you)', uses: '\\b(could you|can you|would you be able)\\b', flags: 'i' },
          ],
          hints: [
            'First sentence: “I’ll have a recommendation on kids’ classes to you by Friday the 14th.”',
            'Then the checks: the front-desk log, a short survey, and eight parent interviews. End with “Could you…” and one request, such as access to the member email list.',
          ],
          solution: 'Hi Dana, I’ll have a recommendation on kids’ classes to you by Friday next week. To get there I will check three things: how many members asked in the front-desk log, a two-minute survey of members about their children and childcare, and eight short interviews with parents. Could you ask the membership team to send the survey from our member email list? I will send a short update on Wednesday with the first numbers. Thanks, Sam',
          review: 'The professor looks for the plan and date first, a short list of checks combining data, a survey and interviews, and one clear request.',
          after: 'Dana can say yes to that in thirty seconds. That’s what managers want from you.',
        },
      },
      {
        check: {
          ask: 'Why use both a survey and interviews for Dana’s question?',
          replies: [
            'A survey counts how many; interviews explain why and what they’d pay',
            'Surveys are always wrong',
            'Interviews are faster than surveys',
          ],
          right: 0,
          why: 'Each covers the other’s weak spot. Numbers without reasons mislead, and reasons from eight people need numbers to show how common they are.',
        },
      },
      {
        note: {
          prompt: 'Think of a job you have had or want. What data would that company already have that could answer a “should we build it?” question?',
          example: 'At the café: sales by hour from the till, and the comment cards. Both could tell us whether to open earlier.',
        },
      },
    ],
    recap: [
      'Validation is everyday work inside companies, done by product managers, marketers and analysts.',
      'Turn a vague request into testable questions: who asked, how many, what they do now, will they pay.',
      'Use the company’s own data, a neutral survey for how many and interviews for why; follow its data rules.',
      'Reply bottom line up front: plan and date, the checks, what you need, when you’ll report.',
    ],
    words: [
      { term: 'CRM', means: 'Customer relationship management system: the software where a company keeps its records of customers.' },
      { term: 'product manager', means: 'The person in a company who decides what to build next and why, often by validating ideas.' },
      { term: 'survey', means: 'A set of fixed questions sent to many people, good for counting and poor at explaining why.' },
      { term: 'BLUF', means: '“Bottom line up front”: putting the answer or plan in the first line of a message.' },
      { term: 'stakeholder', means: 'Anyone with a stake in a decision, such as a manager, a team or a customer.' },
    ],
    homework: {
      deed: 'Write a three-question neutral survey and send it to five people',
      how: 'Pick your own idea, or a change you would like at work or school. Write a survey of three neutral questions about what people do now, not whether they like your idea, in a free tool like Google Forms. Send it to at least five people who might have the problem. Write a BLUF summary of the answers in three lines.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'ent301-10',
    title: 'Desk research with public data',
    minutes: 14,
    goals: [
      'Find free U.S. government data on customers and businesses',
      'Combine public data with your own numbers to size a market',
      'Cite each source so someone else can check it',
    ],
    steps: [
      {
        say: 'Welcome back. Analysts call it desk research: what you can learn from data others have already gathered, before you talk to anyone.',
        board: {
          title: 'ENT 301 · Desk research',
          lines: [
            'Free public data, mostly U.S. government',
            'Customers: how many, where, what they spend',
            'Businesses: how many rivals in an area',
            'Cite every number',
          ],
        },
      },
      { say: 'Desk research doesn’t replace interviews. It tells you how many people exist and where. Interviews tell you whether they care.' },
      { say: 'Most of what you need is free. Governments publish it so businesses and planners can use it. Learn to find it once and you’ll use it for years.' },
      {
        say: 'In the U.S., the Census Bureau is the first stop. Its site, data.census.gov, holds the American Community Survey, with counts down to small areas.',
        board: {
          title: 'Counting customers (U.S.)',
          lines: [
            'American Community Survey: households, ages, income',
            'Search data.census.gov by county, city or ZIP area',
            'BLS Consumer Expenditure Surveys: what households spend',
            'Google Trends: is interest in a search rising or falling?',
          ],
        },
      },
      {
        say: 'To count rivals, the Census Bureau also publishes County Business Patterns, which counts businesses with employees by industry and county.',
        board: {
          title: 'Counting businesses (U.S.)',
          lines: [
            'County Business Patterns: establishments with staff',
            'Nonemployer Statistics: firms with no paid staff',
            'Industries are coded by NAICS number',
            'Trade associations publish industry surveys too',
          ],
        },
      },
      { say: 'NAICS is the industry code system used in the U.S., Canada and Mexico. Find your industry’s code once and every table becomes easier to search.' },
      { say: 'Your public library card may unlock paid databases too, with industry reports and company lists. Ask a reference librarian. They love this question.' },
      { say: 'Be careful with numbers from a blog or a press release. Trace each one to where it was first published, and note who paid for the study.' },
      {
        check: {
          ask: 'You need to know how many households live in your county. Which source is the best starting point?',
          replies: [
            'A blog post titled “Big Market Stats”',
            'The American Community Survey on data.census.gov',
            'Asking ten friends',
          ],
          right: 1,
          why: 'It is the government’s own survey of households, with documented methods, down to small areas. Blogs often repeat numbers without a source.',
        },
      },
      {
        say: 'Now combine it with what you learned yourself. Here is a worked case: sizing a dog-walking market in one county, using example numbers.',
        board: {
          title: 'Worked case: one county',
          lines: [
            'Households (Census): 120,000',
            'Share with a dog (industry survey): 38%',
            'Share who’d pay a walker (your interviews): 10%',
            'Spend per customer a year (your test): $1,200',
          ],
        },
      },
      {
        solve: {
          title: 'Households with a dog',
          prompt: 'In the worked case the county has 120,000 households, and an industry survey says 38% own a dog. How many households own a dog?',
          answer: 45600,
          tolerance: 0,
          unit: 'households',
          hints: [
            'Multiply the households by the share with a dog.',
            '120,000 × 0.38.',
          ],
          solution: '120,000 × 0.38 = 45,600 households with a dog.',
          after: 'That is the pool. Next, how many of them would pay, and how much.',
        },
      },
      {
        solve: {
          title: 'The county’s market',
          prompt: 'Of those 45,600 households, 10% would pay a walker, each spending $1,200 a year. What is the yearly market in dollars?',
          answer: 5472000,
          tolerance: 0,
          unit: 'dollars',
          accept: ['5.472 million', '$5,472,000'],
          hints: [
            'Customers first: 45,600 × 0.10.',
            '4,560 customers × $1,200.',
          ],
          solution: '45,600 × 0.10 = 4,560 customers. 4,560 × $1,200 = $5,472,000 a year.',
          after: 'Now check it against the rivals. If County Business Patterns shows 40 pet-care firms, that is about $137,000 each. Does that sound right?',
        },
      },
      { say: 'That last check is called triangulation: reaching the same number two ways. If the two disagree wildly, one of your inputs is wrong.' },
      { say: 'Notice which numbers came from where. The households are counted; the 10% and the $1,200 are yours, and they are the ones to test hardest.' },
      { pause: 'Questions on finding data? Next, how to write down where it came from.' },
      {
        say: 'Cite every number: who published it, the table or report, the year, and the link. Your manager, or an investor, will ask.',
        board: {
          title: 'A source note',
          lines: [
            'Number: 120,000 households',
            'Source: U.S. Census Bureau, American Community Survey',
            'Table, year and area: name them exactly',
            'Link, and the date you looked it up',
          ],
        },
      },
      {
        check: {
          ask: 'Your desk research says the market is $5 million; your interviews suggest few people would pay. What do you do?',
          replies: [
            'Trust the big number, because it is official',
            'Trust the interviews alone',
            'Treat the gap as a warning and test the share who would pay',
          ],
          right: 2,
          why: 'Public data counts people, not willingness to pay. When the two disagree, the weakest input, usually the share who’d pay, needs a direct test.',
        },
      },
      {
        note: {
          prompt: 'Find one real public number for your own idea, such as households or businesses in your area, and write a full source note for it.',
          example: 'Households in my county: (number). Source: U.S. Census Bureau, American Community Survey, table and year, link, looked up today.',
        },
      },
    ],
    recap: [
      'Desk research uses data others gathered; it counts people but cannot show they care.',
      'In the U.S.: the American Community Survey for households, County Business Patterns and Nonemployer Statistics for firms, BLS for spending.',
      'Combine public counts with your own interview and test numbers, and triangulate.',
      'Cite every number: publisher, table, year, link and the date you looked.',
    ],
    words: [
      { term: 'desk research', means: 'Research from data others have already published, also called secondary research.' },
      { term: 'American Community Survey', means: 'A yearly U.S. Census Bureau survey of households, with counts for small areas.' },
      { term: 'County Business Patterns', means: 'A U.S. Census Bureau dataset counting businesses with employees by industry and county.' },
      { term: 'NAICS', means: 'The North American Industry Classification System, the codes used to sort businesses by industry.' },
      { term: 'triangulation', means: 'Reaching an estimate two or more ways to check that they roughly agree.' },
      { term: 'citation', means: 'A note of where a number came from, so others can find and check it.' },
    ],
    homework: {
      deed: 'Find three public numbers for your market and cite each one',
      how: 'Go to data.census.gov or the SBA’s market research guide. Find three real numbers for your idea’s area: the people or households, the businesses already serving them, and one spending or trend figure. Write a source note for each: publisher, table or report, year, link and the date. Then redo your bottom-up estimate using them.',
      link: 'https://www.sba.gov/business-guide/plan-your-business/market-research-competitive-analysis',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'ent301-11',
    title: 'Studying competitors fairly',
    minutes: 14,
    goals: [
      'Build a competitor grid from public sources',
      'Mine customer reviews for unmet needs',
      'Keep research and customer notes legal and ethical',
    ],
    steps: [
      {
        say: 'Welcome back. Today, a task you’ll be handed in many jobs: “Find out what the competition is doing.” Do it well, and do it fairly.',
        board: {
          title: 'ENT 301 · Competitors, fairly',
          lines: [
            'The competitor grid',
            'Reviews: free interviews someone else ran',
            'Where research crosses the line',
            'Keeping your own customers’ data safe',
          ],
        },
      },
      {
        say: 'Put rivals in a grid, one row each, with the same columns. A spreadsheet is the usual tool. Include the status quo as a row.',
        board: {
          title: 'A competitor grid',
          lines: [
            'Name · what they sell · price',
            'Who they serve best',
            'How customers find them',
            'What reviewers praise · what reviewers complain about',
          ],
        },
      },
      {
        say: 'Fair sources are plenty: their website and pricing page, public reviews, social posts, job ads, and buying from them as an ordinary customer.',
        board: {
          title: 'Fair sources',
          lines: [
            'Website, pricing page, menus, catalogs',
            'Public reviews: Google, Yelp, app stores, Amazon',
            'Job ads: they show what a firm is building',
            'Buying from them yourself, as any customer would',
          ],
        },
      },
      { say: 'Reviews are interviews someone else ran for free. Read the three-star ones first. They tend to say exactly what was good and what was missing.' },
      { say: 'Count the complaints the way you counted interview facts: one card per complaint, grouped and counted by reviewer, not by how angry they sound.' },
      { say: 'Job ads are underrated. A rival hiring three delivery drivers is about to compete on speed. Their own words tell you their plans, openly.' },
      {
        lab: {
          title: 'Reading a rival’s reviews',
          at: 1,
          intro: 'Come over to the stalls. The scarf stall across the square has forty public reviews. Let’s mine them for Sunniva.',
          steps: [
            {
              do: 'Sort the reviews by star rating',
              see: 'Five-star reviews say “gorgeous colors.” One-star reviews mostly say “late delivery.” The three-star ones say “lovely but too thin for real cold.”',
            },
            {
              do: 'Count the “too thin” complaints',
              ask: '11 of the 40 reviewers say the scarves are too thin for cold weather. What share is that?',
              replies: ['11%', '27.5%', '40%'],
              right: 1,
              why: '11 ÷ 40 = 0.275, which is 27.5%. More than a quarter of reviewers name the same gap.',
            },
            {
              do: 'Link it to your own research',
              ask: 'Your cyclist interviews found necks freezing on long rides. What do the reviews add?',
              replies: [
                'Nothing: reviews are just opinions',
                'An independent sign that warmth is an unmet need, from different customers',
                'Proof that Sunniva should copy the rival',
              ],
              right: 1,
              why: 'Two separate sources pointing to the same gap is triangulation. It doesn’t prove demand, but it says where to test next.',
            },
            {
              do: 'Write the grid row',
              see: 'You write: “Square scarf stall · cotton scarves · $18 · gift buyers · walk-by and online · praised: colors · faulted: thin, slow delivery.”',
            },
          ],
          record: 'Write one opportunity the rival’s reviews suggest for Sunniva, in one sentence.',
          after: 'Forty reviews, ten minutes, and you know where the rival is weak. That is competitive analysis done fairly.',
        },
      },
      { say: 'Now the lines you don’t cross. Never lie about who you are to get information a company keeps private, and never take their files or passwords.' },
      { say: 'Don’t ask a rival’s current or former staff for confidential information. U.S. law protects trade secrets, and using stolen ones can bring a lawsuit.' },
      {
        say: 'And never fake reviews, for yourself or against a rival. The FTC’s rule on fake reviews took effect in 2024 and allows large fines.',
        board: {
          title: 'Where research crosses the line',
          lines: [
            'Pretending to be someone else to get private info',
            'Taking files, passwords or customer lists',
            'Asking employees for confidential plans or prices',
            'Fake or paid-for reviews, posted or bought',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these is fair competitive research?',
          replies: [
            'Emailing a rival’s sales team posing as a big client to get their internal price list',
            'Buying the rival’s product yourself and noting how it arrives',
            'Asking a friend who works there to forward the sales plan',
          ],
          right: 1,
          why: 'Buying as an ordinary customer is open and honest. Posing as someone else or getting confidential plans from staff crosses ethical and legal lines.',
        },
      },
      { say: 'The same care goes for your own interview notes. People trusted you with their stories. Keep them safe, and use them only as you said you would.' },
      {
        say: 'Simple habits cover most of it. Collect only what you need, and replace names with codes in anything you share.',
        board: {
          title: 'Caring for interview data',
          lines: [
            'Ask consent; say what the notes are for',
            'Collect only what you need',
            'Use codes, like “Cyclist 4,” in shared reports',
            'Store notes securely; delete recordings when done',
          ],
        },
      },
      { say: 'Privacy laws differ by place: California and several other states have their own. At a company, follow its privacy policy and ask if unsure.' },
      {
        check: {
          ask: 'You share findings with your manager. How should you quote an interviewee?',
          replies: [
            'With their full name and phone number, so the manager can call them',
            'With a code like “Parent 3” and no identifying details',
            'Not at all: quotes are never allowed',
          ],
          right: 1,
          why: 'A code keeps the quote’s value and protects the person. Share contact details only if they agreed to it.',
        },
      },
      { pause: 'Questions on what is fair game and what isn’t? When in doubt, ask yourself whether you’d be comfortable if the rival saw how you did it.' },
      {
        note: {
          prompt: 'Make a three-row competitor grid for your idea, including the status quo, with one complaint from real public reviews for each rival.',
          example: 'Campus bike shop · repairs · $45 a tune-up · walk-ins · faulted: “a week’s wait.” Status quo: riding a squeaky bike.',
        },
      },
    ],
    recap: [
      'A competitor grid gives each rival, and the status quo, the same columns: offer, price, customer, reach, praise, faults.',
      'Public reviews are free interviews; read the three-star ones and count complaints by reviewer.',
      'Never pose as someone else, take confidential information or fake reviews; the FTC bans fake reviews.',
      'Protect interview notes: consent, only what you need, codes not names, secure storage.',
    ],
    words: [
      { term: 'competitor grid', means: 'A table comparing rivals on the same points, such as price, customer and weaknesses.' },
      { term: 'review mining', means: 'Reading and counting public customer reviews to find what people like and what they lack.' },
      { term: 'trade secret', means: 'Confidential business information, like a recipe or a customer list, protected by law.' },
      { term: 'FTC', means: 'The Federal Trade Commission, the U.S. agency that enforces rules against unfair or deceptive business practices.' },
      { term: 'anonymize', means: 'Remove names and details from data so a person cannot be identified.' },
      { term: 'consent', means: 'A person’s clear permission, for example to be interviewed, quoted or recorded.' },
    ],
    homework: {
      deed: 'Build a competitor grid from 30 real public reviews',
      how: 'Choose two real businesses that serve your idea’s customers, plus the status quo. Read at least 15 public reviews of each rival, three-star ones first. Make a grid in a spreadsheet: offer, price, customer, how they reach people, what is praised, and what is faulted, with counts. Use only public sources or your own purchases. Write one opportunity in a sentence.',
      link: 'https://www.ftc.gov/business-guidance/advertising-marketing/endorsements-influencers-reviews',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'ent301-12',
    title: 'Telling the result: memo and pitch',
    minutes: 14,
    goals: [
      'Write a one-page validation memo with a clear recommendation',
      'Say how strong the evidence is, without overselling it',
      'Present the result in two minutes and answer hard questions',
    ],
    steps: [
      {
        say: 'Welcome back. Research no one reads changes nothing. Today you learn to tell the result: on one page, and out loud in two minutes.',
        board: {
          title: 'ENT 301 · Telling the result',
          lines: [
            'The one-page validation memo',
            'Go, change or stop',
            'Honest about the evidence',
            'Two minutes on the stage',
          ],
        },
      },
      { say: 'Back to Dana and the kids’ classes. You have the front-desk log, 410 survey answers and eight parent interviews. Now she needs a decision.' },
      {
        say: 'A validation memo has five parts, and the recommendation comes first. Busy readers stop after the first paragraph.',
        board: {
          title: 'The validation memo',
          lines: [
            '1 Recommendation: go, change or stop, in one line',
            '2 The question we asked',
            '3 What we did: sources and how many',
            '4 What we found, with numbers and a quote',
            '5 Risks, and the next test',
          ],
        },
      },
      { say: '“Go” means build it. “Change”: the problem is real, but the offer or plan needs work or more proof. “Stop”: the evidence isn’t there. All three help.' },
      { say: 'A stop is not a failure. It saves the company the cost of building the wrong thing, and it saves you from defending it for a year.' },
      {
        say: 'Here is the evidence for Dana. Read it as a manager would: what is strong, and what is still a guess?',
        board: {
          title: 'The evidence',
          lines: [
            'Survey: 92 of 410 members have kids aged 5–12',
            'Of those 92, 37 say childcare stops them working out weekly',
            'Interviews: 6 of 8 parents would pay $10 a session',
            'Front desk: 84 unprompted asks last quarter',
          ],
        },
      },
      {
        solve: {
          title: 'Share of parents held back',
          prompt: 'Of the 92 members with children aged 5–12, 37 say childcare stops them working out every week. What percent is that, to one decimal place?',
          answer: 40.2,
          tolerance: 0.1,
          unit: 'percent',
          accept: ['40'],
          hints: [
            'The base is the 92 parents, not all 410 members.',
            '37 ÷ 92 = 0.402.',
          ],
          solution: '37 ÷ 92 = 0.402, about 40.2%. Roughly two in five parents say childcare keeps them away every week.',
          after: 'That is a strong problem signal. Whether they’ll pay is still from just eight interviews, so say so.',
        },
      },
      { say: '“6 of 8 would pay” is stated intent from a small group. It is a reason to run a paid pilot at one gym, not to launch at all twelve.' },
      {
        check: {
          ask: 'What is the best recommendation from Dana’s evidence?',
          replies: [
            'Go: launch at all 12 gyms next month',
            'Stop: only 1.4% ever asked',
            'Change: run a paid four-week pilot at one gym, with a sign-up bar set first',
          ],
          right: 2,
          why: 'The problem looks real, but willingness to pay rests on eight interviews. A small paid pilot with a bar tests it before the chain commits.',
        },
      },
      { say: 'Say how sure you are, in words and numbers. Overselling wins one meeting and loses your manager’s trust for the next ten.' },
      { say: 'Name the risks too: staffing, insurance and safety rules for children, and the cost of the room. You aren’t expected to solve them, only to see them.' },
      { say: 'Keep the memo to one page. Put the raw data, the survey questions and the interview notes in an appendix or a linked folder.' },
      {
        code: {
          title: 'The memo’s first paragraph',
          kind: 'write',
          prompt: 'Write the opening of the memo to Dana in 50 to 110 words: the recommendation first, then the two strongest numbers with their bases, and the next test.',
          starter: 'Dana, I looked at a lot of data about kids’ classes and there are many interesting things to consider.',
          tests: [
            { name: 'Between 50 and 110 words', words: [50, 110] },
            { name: 'Recommends a pilot, a go, a change or a stop', uses: '\\b(recommend|pilot|launch|stop)\\b', flags: 'i' },
            { name: 'Gives at least two counts as “N of M”', count: '\\b\\d+\\s+of\\s+\\d+\\b', min: 2, flags: 'i' },
            { name: 'Names a next test or bar', uses: '\\b(bar|target|at least|if fewer|if under)\\b', flags: 'i' },
            { name: 'No vague opener', lacks: 'many interesting things', flags: 'i' },
          ],
          hints: [
            'First sentence: “I recommend a four-week paid pilot of kids’ classes at one gym before any wider launch.”',
            'Then: “37 of 92 parents… 6 of 8 interviewed parents…” and a bar such as “at least 25 paid sign-ups.”',
          ],
          solution: 'Dana, I recommend a four-week paid pilot of kids’ classes at our busiest gym before any wider launch. The problem looks real: 37 of 92 members with children aged 5–12 say childcare stops them working out every week. Willingness to pay is less certain: 6 of 8 parents I interviewed said they would pay $10 a session, but that is a small group. If at least 25 families pay for the pilot, I suggest we plan a rollout to three more gyms.',
          review: 'The professor looks for the recommendation first, numbers with their bases, honest confidence, and a next test with a bar.',
          after: 'Dana knows what to do after one paragraph. Everything below it is there to back it up.',
        },
      },
      { pause: 'Questions on the memo? Next, saying it out loud, which is harder than it looks.' },
      {
        say: 'Spoken, the memo shrinks to four beats. Practice it aloud with a timer. Two minutes goes faster than you think.',
        board: {
          title: 'Two minutes, four beats',
          lines: [
            'The recommendation, in one sentence',
            'Three numbers, each with its base',
            'The honest gap: what you don’t know yet',
            'One clear ask',
          ],
        },
      },
      { say: 'Expect the hard question. A good mentor asks the one you hoped to avoid. Answer it straight, then say how you would find out.' },
      {
        lab: {
          title: 'Two minutes on the pitch stage',
          at: 2,
          intro: 'Come up to the pitch stage. Alderic, our mentor, plays the director who must approve the pilot. You have two minutes.',
          steps: [
            {
              do: 'Choose your opening line',
              ask: 'Which opening is best?',
              replies: [
                'Thanks for having me. Let me tell you about my process first.',
                'I recommend a four-week paid pilot at one gym. Here’s why, in three numbers.',
                'Kids’ classes are an amazing opportunity for us!',
              ],
              right: 1,
              why: 'The recommendation first, then a promise of evidence. Process and excitement can come later, if at all.',
            },
            {
              do: 'Give the numbers',
              see: 'You say: “37 of 92 parents are held back by childcare every week. 84 members asked unprompted. 6 of 8 parents say they’d pay $10.”',
            },
            {
              do: 'Take Alderic’s question',
              ask: 'Alderic asks his usual question: “Who has paid you?” What is the honest answer?',
              replies: [
                'Nobody yet. That’s exactly what the pilot will test, with a bar of 25 paying families.',
                'Lots of people, basically',
                'Payment doesn’t matter at this stage',
              ],
              right: 0,
              why: 'Admitting the gap, and showing how you will close it, earns trust. Claiming payment you haven’t got would end it.',
            },
            {
              do: 'Make the ask',
              see: 'You close: “I need one room on Saturday mornings and a $600 budget for a qualified instructor. Can I have them?” Alderic nods: “Approved.”',
            },
          ],
          record: 'Write the opening line you would use to present your own idea’s result in two minutes.',
          after: 'Recommendation, numbers, an honest gap, one ask. That shape works for a manager, a mentor or an investor.',
        },
      },
      {
        check: {
          ask: 'A reader finishes only the first paragraph of your memo. What must it contain?',
          replies: [
            'The recommendation and the strongest evidence for it',
            'A history of the project',
            'A thank-you to everyone who helped',
          ],
          right: 0,
          why: 'Busy readers stop early. Put the decision and its best support first; the details below are for whoever wants to check.',
        },
      },
      {
        explain: {
          ask: 'Explain the difference between a “go,” a “change” and a “stop” recommendation, and when you would choose “change.”',
          look: ['go', 'change', 'stop', 'evidence', 'offer', 'pilot'],
          model: 'Go means the evidence supports building it, stop means it does not, and change means the problem is real but the offer, price or segment needs adjusting. I choose change when the problem is proven but willingness to pay or the details are still uncertain, and I propose the next test.',
        },
      },
    ],
    recap: [
      'A validation memo: recommendation first, then the question, what you did, what you found and the risks.',
      'Go, change and stop are all good answers; “change” often means a small paid pilot with a bar.',
      'Give numbers with their bases and say how strong the evidence is; never oversell.',
      'Pitch it in two minutes: recommendation, three numbers, the honest gap, one clear ask.',
    ],
    words: [
      { term: 'validation memo', means: 'A short document reporting what was tested, what was found and what to do next.' },
      { term: 'recommendation', means: 'The action you advise: go, change or stop.' },
      { term: 'pilot', means: 'A small, time-limited trial of an offer with real customers before a full launch.' },
      { term: 'the ask', means: 'The specific thing you request at the end of a pitch or memo, such as a budget or an approval.' },
      { term: 'confidence', means: 'How sure you are of a finding, stated honestly from how much evidence stands behind it.' },
    ],
    homework: {
      deed: 'Write a one-page validation memo and pitch it to one person',
      how: 'Using what you have learned about your own idea so far, write a one-page memo: the recommendation first (go, change or stop), the question, what you did, what you found with counts like “4 of 10,” and the risks and next test. Then explain it to a friend, family member or coworker in two minutes, and ask them one question at the end: “What would make you doubt this?” Write their answer down.',
    },
  },
  // ═══════════════════════ UNIT 4 · YOUR PROJECT ═══════════════════════

  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'ent301-13',
    title: 'Your project: plan a validation sprint',
    minutes: 13,
    goals: [
      'Choose one real problem and segment to validate in two weeks',
      'Write the plan: questions, interview guide, test and pass bars',
      'List the real people you will contact, and keep it safe',
    ],
    steps: [
      {
        say: 'Welcome to your project. For four lessons you’ll validate one real idea from start to finish, and end with a report that is yours to keep.',
        board: {
          title: 'ENT 301 · Your project: plan it',
          lines: [
            '13 Plan it · 14 Do it · 15 Check and improve · 16 Show it',
            'One problem, one segment, two weeks',
            'Each lesson’s homework is that step, done in real life',
          ],
        },
      },
      { say: 'Founders call this a validation sprint: a short, fixed stretch of time to answer one question. Ours is two weeks, about an hour a day at most.' },
      {
        say: 'Choose the problem carefully. It should be one you can reach in person or online, cheaply and safely, in two weeks.',
        board: {
          title: 'A good project problem',
          lines: [
            'Scored well on your four filters in unit one',
            'A segment you can reach: 10 interviews in a week',
            'A test you can run for under $50, or free',
            'Nothing licensed, regulated or risky to people',
          ],
        },
      },
      { say: 'Steer clear of selling food, childcare, health advice, or anything that needs a license. Validation means learning, not starting a risky trade.' },
      { say: 'If you are under 18, tell a parent or guardian what you’re doing, and meet people only in public places or online with their knowledge.' },
      {
        check: {
          ask: 'Which project fits a two-week validation sprint best?',
          replies: [
            'Launching a delivery app across the whole country',
            'Validating a study-notes service for one hard course at your school',
            'Selling homemade medicine to neighbors',
            'Opening a restaurant next month',
          ],
          right: 1,
          why: 'It has a reachable segment, a cheap test and no license or safety risk. The others are too big, too risky or need permits first.',
        },
      },
      {
        say: 'Then write the plan page. Each part is a skill from units one and two, so you are only gathering what you already know how to do.',
        board: {
          title: 'The plan page',
          lines: [
            'Problem statement and one-sentence segment',
            'Three questions you must answer',
            'Interview guide: five questions',
            'Demand test card with a pass bar',
            'Dates, and a list of 15 to 25 people to contact',
          ],
        },
      },
      { say: 'The three questions are your riskiest guesses: is the problem real for this segment, how do they cope now, and will they pay? Write each plainly.' },
      { say: 'Set two pass bars now, before you begin: one for the interviews and one for the demand test. Writing them later is how people fool themselves.' },
      {
        say: 'Here is an example plan, so you can see the bars as numbers.',
        board: {
          title: 'Example: study notes for Chem 101',
          lines: [
            'Segment: first-years in Chem 101, about 300 students',
            'Interview bar: 6 of 10 spent 3+ hours on notes last week',
            'Test: a one-page offer, $8 a chapter, pre-order',
            'Test bar: 5% of 200 students who see it pre-order',
          ],
        },
      },
      {
        solve: {
          title: 'The test bar as a count',
          prompt: 'In the example, the test bar is 5% of the 200 students who see the offer. How many pre-orders does the test need to pass?',
          answer: 10,
          tolerance: 0,
          unit: 'pre-orders',
          hints: [
            'Take 5% of 200.',
            '0.05 × 200.',
          ],
          solution: '0.05 × 200 = 10 pre-orders. Write it on the plan as “10 of 200” so you can check it at a glance.',
          after: 'Ten. And that meets the rule of thumb from lesson eight: at least ten commitments before you trust the rate.',
        },
      },
      { say: 'Make your contact list before you start, from the places you found in lesson five. Choosing in advance stops you asking only easy, friendly people.' },
      { say: 'Block the time on your calendar now: interviews in the first week, the test in the second. A sprint with no dates quietly stops.' },
      {
        check: {
          ask: 'When should you write the pass bars for your sprint?',
          replies: [
            'After the results are in, so they are realistic',
            'Before you send a single message',
            'Halfway through, once you see how it is going',
          ],
          right: 1,
          why: 'A bar written after the results can always be made to pass. Written first, it keeps you honest with yourself and with anyone you show it to.',
        },
      },
      { say: 'Keep the plan to one page. If it runs longer, the sprint is too big. Cut a question rather than add a week.' },
      { pause: 'Questions on choosing your project or setting the bars? Now draft the core of your plan.' },
      {
        code: {
          title: 'Draft your plan',
          kind: 'write',
          prompt: 'In 70 to 160 words: your problem and segment, your three questions, the interview bar and the test bar written as counts like “6 of 10,” and your finish date.',
          starter: 'Problem and segment:\nMy three questions:\nInterview bar:\nTest bar:\nFinish date:',
          tests: [
            { name: 'Between 70 and 160 words', words: [70, 160] },
            { name: 'Gives at least two bars as counts (“N of M”)', count: '\\b\\d+\\s+(of|out of)\\s+\\d+\\b', min: 2, flags: 'i' },
            { name: 'Names the segment', uses: 'segment|students|customers|people|owners|parents|riders|members', flags: 'i' },
            { name: 'Gives a finish date or time limit', uses: '\\b(by|within|days|weeks?|date)\\b', flags: 'i' },
            { name: 'Asks about paying (pay, price or pre-order)', uses: '\\b(pay|price|pre-order|preorder|deposit)', flags: 'i' },
          ],
          hints: [
            'Start: “Problem and segment: first-year Chem 101 students spend hours rewriting lecture notes.”',
            'Three questions: is it real, how they cope, will they pay. Bars: “6 of 10 interviews” and “10 of 200 pre-order.” End with the date you stop.',
          ],
          solution: 'Problem and segment: first-year students in Chem 101, about 300, spend hours each week rewriting lecture notes before quizzes. My three questions: is this real for most of them, how do they cope now, and will they pay for clear chapter notes? Interview bar: at least 6 of 10 spent three or more hours on notes last week. Test bar: at least 10 of 200 students who see a one-page offer pre-order a chapter at $8. Finish date: I will stop within two weeks, on the 20th.',
          review: 'The professor looks for a specific problem and segment, three plain questions including willingness to pay, two bars as counts, and a finish date.',
          after: 'That is a real plan. Two weeks from now you will know something true.',
        },
      },
      {
        note: {
          prompt: 'List the first ten people or places on your contact list, and mark any friends or family so you can count them separately.',
          example: '1 Chem study group chat · 2 tutoring center board · 3 Maya (lab partner, friend) …',
        },
      },
    ],
    recap: [
      'A validation sprint answers one question in a fixed two weeks; choose a small, safe, reachable problem.',
      'The plan page holds the problem, segment, three questions, interview guide, test card, dates and contacts.',
      'Set an interview bar and a test bar as counts before anything starts.',
      'Make the contact list in advance, and mark friends and family separately.',
    ],
    words: [
      { term: 'validation sprint', means: 'A short, fixed period spent testing one idea’s riskiest guesses.' },
      { term: 'riskiest assumption', means: 'The guess that, if wrong, would sink the idea, and so must be tested first.' },
      { term: 'plan page', means: 'The single page holding the sprint’s questions, guide, test, bars, dates and contacts.' },
      { term: 'contact list', means: 'The people and places you will ask, chosen before you begin.' },
    ],
    homework: {
      deed: 'Write the one-page plan for your own validation sprint',
      how: '1. Choose a small, safe, unlicensed problem with a segment you can reach. 2. Write the problem statement and one-sentence segment. 3. Write your three questions and five-question interview guide. 4. Write a demand test card. 5. Set an interview bar and a test bar as counts. 6. List 15 to 25 contacts, friends marked. 7. Put the dates on your calendar.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'ent301-14',
    title: 'Your project: run the interviews',
    minutes: 13,
    goals: [
      'Recruit strangers and hold your first honest interviews',
      'Log every interview the same way, the same day',
      'Launch your demand test once the interviews point the way',
    ],
    steps: [
      {
        say: 'Welcome back. This is the doing week. Your plan is written; now you go and talk to the people on it. Most of the learning happens here.',
        board: {
          title: 'ENT 301 · Your project: do it',
          lines: [
            'Send the recruiting messages',
            'Hold the interviews from your guide',
            'Log each one the same day',
            'Then launch the demand test',
          ],
        },
      },
      { say: 'Start by sending your recruiting message from lesson six to everyone on your list at once. Waiting for one reply before sending the next wastes days.' },
      { say: 'Expect about one yes in five. If you have fewer than five interviews booked after three days, go to a new place on your list, or widen it a little.' },
      {
        say: 'Keep a log in a spreadsheet, one row per interview. The same columns every time make the counting in lesson fifteen quick and honest.',
        board: {
          title: 'The interview log',
          lines: [
            'Code (Rider 1) · date · friend or stranger',
            'Last time they had the problem, in their words',
            'Workaround · cost in time or money',
            'Commitment asked · commitment given',
            'Referral · surprises',
          ],
        },
      },
      { say: 'Fill in the row the same day. A week later you’ll remember your own hopes far better than their words.' },
      {
        say: 'Before each talk, a short checklist keeps you on track. Glance at it in the minute before you start.',
        board: {
          title: 'Before each interview',
          lines: [
            'Your guide, and the log open',
            'Consent: say what the notes are for',
            'Ask about the past; don’t pitch',
            'End by asking for a referral',
          ],
        },
      },
      {
        check: {
          ask: 'Why log friends and strangers in a separate column?',
          replies: [
            'So you can count what strangers did, without kind yeses mixed in',
            'Because friends are not allowed in the project',
            'To make the log longer',
          ],
          right: 0,
          why: 'Friends tend to be kind. Keeping them apart lets you see the evidence from people who owe you nothing.',
        },
      },
      {
        lab: {
          title: 'A dress rehearsal',
          at: 1,
          intro: 'Come over to the stalls. Before your first real interview, run one with Sunniva playing a student from your segment.',
          steps: [
            {
              do: 'Open with consent',
              ask: 'What should you say before your first question?',
              replies: [
                'Nothing, just start, to save time',
                'Who you are, what the notes are for, and ask if you may take notes or record',
                'That your idea will change their life',
              ],
              right: 1,
              why: 'Consent and honesty first. Saying what the notes are for builds trust, and asking before recording respects the law, which varies by state.',
            },
            {
              do: 'Ask the guide’s first question',
              see: 'Sunniva says: “Last Thursday I spent four hours rewriting chem notes before the quiz. I copied a friend’s, and they were wrong.”',
            },
            {
              do: 'Log the row',
              ask: 'Which line belongs in the “last time” column?',
              replies: [
                '“Student hates chemistry”',
                '“Thurs: 4 hrs rewriting notes before quiz; copied a friend’s, they were wrong”',
                '“Would definitely buy notes”',
              ],
              right: 1,
              why: 'It is what she did, in her words, with a number. The other two are your reading of her, or a prediction she never made.',
            },
            {
              do: 'Ask for a commitment',
              see: 'You ask if she’d look at a sample chapter on Monday and tell you what’s missing. She agrees and gives you her email. A time commitment.',
            },
          ],
          record: 'What will you say in the first 30 seconds of your real interviews? Write it word for word.',
          after: 'Consent, a story, a clean log row and a small commitment. Do that five to ten times and you’ll know your segment.',
        },
      },
      { say: 'After five interviews, pause and read your log. Is a pattern forming? Note it, but keep going to ten. Early patterns often fade.' },
      { say: 'Ask every person for a referral. By the end of the first week your list should be growing faster than you can call it.' },
      { say: 'If the interviews show the problem is real, launch your demand test in week two. If they don’t, that’s a finding too. Note it, and say so.' },
      {
        say: 'For the test, use the card from your plan. Change nothing about the bar. Count the step it asks for, and nothing else.',
        board: {
          title: 'Launching the test',
          lines: [
            'One page: the offer, the price, a real date',
            'Shown to strangers in your segment',
            'Count: who saw it, and who took the step',
            'Honest: say it is a pre-order; refund on request',
          ],
        },
      },
      { say: 'Handle money with care. If you take deposits, use a real payment tool, keep a list, and deliver or refund every one. Your name is on it.' },
      { say: 'Count everyone the offer reached, not only those who clicked. Most tools show views; if you post it by hand, keep a tally of who saw it.' },
      {
        solve: {
          title: 'How many to reach?',
          prompt: 'Your test bar is 10 pre-orders, and you expect about 4% of the students who see your offer to pre-order. How many students must see it?',
          answer: 250,
          tolerance: 0,
          unit: 'students',
          hints: [
            'Students needed = pre-orders wanted ÷ conversion rate.',
            '10 ÷ 0.04.',
          ],
          solution: '10 ÷ 0.04 = 250 students. If your list only reaches 200, either find more places to show it or plan for a lower rate.',
          after: 'Check that number against your channels before you launch, not after.',
        },
      },
      {
        check: {
          ask: 'After eight interviews, only one person had the problem recently. What should you do?',
          replies: [
            'Launch the demand test anyway and hope',
            'Hide those interviews from your report',
            'Record it as a finding, and change the segment or the problem before testing demand',
          ],
          right: 2,
          why: 'Few people have it, so a demand test would mostly measure nothing. That is a real result; adjust the segment or problem and say so.',
        },
      },
      { pause: 'Questions on running the interviews or the test? If an interview goes badly, that is normal. Log it and move on to the next.' },
      {
        code: {
          title: 'Write up one interview',
          kind: 'write',
          prompt: 'Write one log entry as three to six short sentences: the code and date, what they did last time with a number, their workaround, and the commitment you asked for and got.',
          starter: 'Talked to a nice student. She seemed to like the idea a lot and said she would probably buy it.',
          tests: [
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Uses a code, not a full name (like “Student 3”)', uses: '\\b[A-Z][a-z]+\\s\\d+\\b' },
            { name: 'Gives a number for time or money', uses: '\\d+\\s*(hours?|hrs?|minutes?|mins?)|\\$\\s?\\d', flags: 'i' },
            { name: 'Says what commitment was asked', uses: '\\b(asked|commit)', flags: 'i' },
            { name: 'No “seemed to like” or “probably”', lacks: '\\b(seemed to like|probably)\\b', flags: 'i' },
          ],
          hints: [
            'Start with “Student 3, Tuesday.” Then what she did last time, with a number of hours.',
            'Add her workaround, then “I asked her to…” and what she agreed to.',
          ],
          solution: 'Student 3, Tuesday the 9th, a stranger from the Chem 101 group chat. Last Thursday she spent 4 hours rewriting lecture notes before the quiz. Her workaround is copying a friend’s notes, which were wrong twice this term. I asked her to review a sample chapter on Monday. She agreed and gave me her email.',
          review: 'The professor looks for a code instead of a name, facts in her words with numbers, the workaround, and the commitment asked and given.',
          after: 'That row will count cleanly next lesson. No guesses, only what happened.',
        },
      },
      {
        note: {
          prompt: 'After your first two real interviews, write the one thing that surprised you most, and whether it changes your plan.',
          example: 'Nobody rewrote notes. They all used last year’s slides. The problem may be practice questions, not notes.',
        },
      },
    ],
    recap: [
      'Send all your recruiting messages at once; expect about one yes in five.',
      'Ask consent first, then log every interview the same day, in the same columns, friends apart.',
      'Read the log after five, but go on to ten; launch the demand test only if the problem looks real.',
      'Count only the step the test asks for, and deliver or refund every deposit.',
    ],
    words: [
      { term: 'interview log', means: 'A table with one row per interview, filled in the same way each time.' },
      { term: 'dress rehearsal', means: 'A practice run of an interview or pitch before the real thing.' },
      { term: 'deposit', means: 'A small payment that holds an order, refunded if the order is not delivered.' },
      { term: 'pattern', means: 'Something several people said or did independently, as against one person’s view.' },
    ],
    homework: {
      deed: 'Hold your first three interviews and log each one the same day',
      how: 'Send your recruiting message to everyone on your contact list. This week hold at least three 15-minute interviews from your guide, asking consent first; keep going toward five to ten over the sprint. Log each in a spreadsheet the same day: code, date, friend or stranger, last time in their words, workaround, cost, commitment asked and given, referral. If the problem looks real, launch your demand test honestly.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'ent301-15',
    title: 'Your project: check and improve',
    minutes: 14,
    goals: [
      'Tally your log and test against the bars you set',
      'Size your market bottom-up with your own numbers',
      'Decide what to change, and plan a second round',
    ],
    steps: [
      {
        say: 'Welcome back. The sprint is done, or nearly. Today you check it the way a careful analyst would, and improve what you can before showing it.',
        board: {
          title: 'ENT 301 · Your project: check it',
          lines: [
            'Tally the log: people, not mentions',
            'Compare each result to its bar',
            'Size the market with your own numbers',
            'Check your own work, then improve one thing',
          ],
        },
      },
      { say: 'Start with the log. Count the strangers and the friends apart. For each of your three questions, count how many people answered it which way.' },
      { say: 'Put the counts in a small table: each question down the side, strangers and friends across the top. It takes ten minutes and settles arguments.' },
      {
        say: 'Here is a finished tally from the Chem notes example, so you can see what yours should look like.',
        board: {
          title: 'Example tally',
          lines: [
            'Interviews: 10 (8 strangers, 2 friends)',
            'Spent 3+ hours on notes last week: 7 of 10',
            'Paid for any study help this term: 3 of 10',
            'Test: 9 of 220 students pre-ordered at $8',
          ],
        },
      },
      {
        solve: {
          title: 'Did the test pass?',
          prompt: 'In the example, 9 of the 220 students who saw the offer pre-ordered. What is the conversion rate, in percent, to one decimal place?',
          answer: 4.1,
          tolerance: 0.05,
          unit: 'percent',
          hints: [
            'Conversion = pre-orders ÷ students who saw it × 100.',
            '9 ÷ 220 = 0.0409.',
          ],
          solution: '9 ÷ 220 = 0.0409, about 4.1%. The bar was 5%, so the test fell short, and with 9 pre-orders it’s just under the ten-commitment rule.',
          after: 'Close, but under the bar. Don’t move the bar. Ask what to change.',
        },
      },
      { say: 'The interview bar passed: 7 of 10 against 6 of 10. The test missed: 4.1% against 5%. So the problem looks real, but the offer isn’t right yet.' },
      {
        check: {
          ask: 'The interviews passed their bar and the test fell just short. What is the honest reading?',
          replies: [
            'The idea is proven; build it',
            'The problem looks real, but the offer needs a change before it will sell',
            'Everything failed; stop now',
          ],
          right: 1,
          why: 'Two results, two meanings. The problem is supported, the offer is not yet. That points to “change”: adjust one thing and test again.',
        },
      },
      {
        say: 'Now check your own work, line by line, the way a reviewer would. Most errors in a first report are in this list.',
        board: {
          title: 'Check your own work',
          lines: [
            'Recount every number from the raw log',
            'Is each percent over the right base?',
            'Friends counted apart?',
            'Any fact you can’t trace to a log row? Cut it',
            'Did you read the evidence against you?',
          ],
        },
      },
      { say: 'Ask someone else to check one number from your raw log without your help. If they get a different answer, find out why before going further.' },
      { say: 'Read the evidence against you last and slowest. The interview that didn’t fit is often the one that tells you what to change.' },
      { say: 'Then size the market with your own numbers in place of guesses. Your interview share replaces the guessed share, and your price is the real one.' },
      {
        solve: {
          title: 'A market from your own numbers',
          prompt: 'In the example 300 students take Chem 101 each term. The tally found 3 of 10 had paid for study help, so use 30% as buyers, each buying 4 chapters at $8. What is one term’s market, in dollars?',
          answer: 2880,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'Buyers first: 300 × 0.30.',
            '90 buyers × 4 chapters × $8.',
          ],
          solution: '300 × 0.30 = 90 buyers. 90 × 4 × $8 = $2,880 a term.',
          after: 'Under $3,000 a term. Fine for a student side business, too small for a company. Now you can say so plainly.',
        },
      },
      { say: 'A small number is a good result if it is true. It tells you the size of the prize, and whether to widen to other courses or schools.' },
      { say: 'Show the range too: low, likely and high. If even the high case is small, say so. If the low case still works, the idea is sturdy.' },
      {
        say: 'Last, improve one thing and plan round two. Change only one variable, so round two tells you what made the difference.',
        board: {
          title: 'Round two: change one thing',
          lines: [
            'The price: $5 a chapter instead of $8',
            'The offer: practice questions, not notes',
            'The segment: students retaking the course',
            'Keep the bar; set the new date',
          ],
        },
      },
      {
        check: {
          ask: 'Several interviewees said they wanted practice questions more than notes. Which round two is best?',
          replies: [
            'Offer practice questions at the same $8, same bar, to the same segment',
            'Change the price, the offer and the segment all at once',
            'Lower the bar to 4% and call it passed',
          ],
          right: 0,
          why: 'It changes one thing the evidence points to and keeps the rest, so round two’s result can be read cleanly.',
        },
      },
      { pause: 'Questions on reading your results? Bring your tally to the next lesson; we’ll turn it into something to show.' },
      {
        explain: {
          ask: 'Explain what your own sprint found, in two or three sentences: which bars passed or failed, and the one thing you’d change next.',
          look: ['bar', 'passed', 'failed', 'of', 'change', 'next'],
          model: 'The interview bar passed, 7 of 10 spending three or more hours on notes, but the test reached 4.1% against a 5% bar. The problem looks real but the offer is not yet right. Next I will offer practice questions at the same price to the same segment, with the same bar.',
        },
      },
    ],
    recap: [
      'Tally the log by people, strangers and friends apart, and compare each result to its bar.',
      'Never move a bar after the fact; a miss means change one thing and test again.',
      'Check your own work: recount, recheck bases, trace every fact to a row, read the evidence against you.',
      'Size the market with your own numbers, and plan round two around one change.',
    ],
    words: [
      { term: 'tally', means: 'A count of how many people gave each answer or took each step.' },
      { term: 'round two', means: 'A second test that changes one thing the first round pointed to.' },
      { term: 'raw data', means: 'The original records, such as the interview log, before any counting or summary.' },
      { term: 'self-review', means: 'Checking your own work against a list, as a reviewer would, before anyone else sees it.' },
    ],
    homework: {
      deed: 'Tally your sprint, check it, size the market and plan round two',
      how: 'From your interview log and test, count each result by people, with strangers and friends apart. Compare each to its bar. Go through the self-review list and fix what it finds; have someone recheck one number. Redo your bottom-up market estimate with your own numbers. Write the one thing you would change in round two, and its date.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'ent301-16',
    title: 'Your project: finish it and show it',
    minutes: 14,
    goals: [
      'Finish a one-page validation report you can share',
      'Describe the project on a résumé and in an interview',
      'Choose what to learn and do next',
    ],
    steps: [
      {
        say: 'Welcome to the last lesson of ENT 301. Today your sprint becomes something to show: a report, a résumé line, and a two-minute story.',
        board: {
          title: 'ENT 301 · Your project: show it',
          lines: [
            'The one-page validation report',
            'A résumé line with numbers',
            'The story for an interview',
            'What next',
          ],
        },
      },
      {
        say: 'The report follows the memo from lesson twelve, written about your own sprint. Recommendation first, always.',
        board: {
          title: 'The validation report',
          lines: [
            'Recommendation: go, change or stop',
            'Problem and segment, in two sentences',
            'What you did: interviews, test, sources',
            'Findings: each with “N of M” and a quote',
            'Market size, risks, and round two',
          ],
        },
      },
      { say: 'Use codes, not names, for the people you interviewed, and leave out anything said in confidence. Reports travel further than you think.' },
      { say: 'Add a short appendix: your interview guide, the test page and the log with names removed. It shows the work behind every number.' },
      {
        check: {
          ask: 'Your test missed its bar. How should the report treat that?',
          replies: [
            'Leave the test out, so the report looks better',
            'State the bar and the result plainly, and what you would change',
            'Say the bar was lower than it was',
          ],
          right: 1,
          why: 'An honest miss with a clear next step shows judgment. Hiding or bending it would undo the whole point of the sprint, and anyone checking would find it.',
        },
      },
      {
        say: 'On a résumé, a project earns a line under “Projects”: an action verb, what you did, the numbers, and what you decided.',
        board: {
          title: 'A résumé line',
          lines: [
            'Validated a study-notes service for Chem 101:',
            'interviewed 10 students, ran a pre-order test',
            '(9 of 220, 4.1%), sized the market at $2,880 a term,',
            'and recommended a change of offer for round two.',
          ],
        },
      },
      { say: 'Numbers make it believable, and the decision shows judgment. Employers hiring analysts, marketers and product managers look for exactly that.' },
      { say: 'Put the report in a portfolio folder or link it from your LinkedIn profile, with names removed. A reader can then check the line on your résumé.' },
      {
        code: {
          title: 'Your résumé line',
          kind: 'write',
          prompt: 'Write your project as one résumé line of 25 to 55 words: start with an action verb, and give at least two numbers and the decision you reached.',
          starter: 'Did a project about an idea and talked to some people.',
          tests: [
            { name: 'Between 25 and 55 words', words: [25, 55] },
            { name: 'Starts with an action verb', uses: '^\\s*(Validated|Interviewed|Tested|Ran|Led|Designed|Researched|Investigated|Assessed|Conducted)\\b', flags: 'i' },
            { name: 'Gives at least two numbers', count: '\\d+', min: 2 },
            { name: 'Says what you decided or recommended', uses: '\\b(recommend|decid|conclud|chose|pivot|stop|change)', flags: 'i' },
            { name: 'No vague “some people”', lacks: '\\bsome people\\b', flags: 'i' },
          ],
          hints: [
            'Start with “Validated…” and name the idea and the segment.',
            'Add “interviewed 10…,” the test result as “9 of 220,” and “recommended…” with your decision.',
          ],
          solution: 'Validated a study-notes service for Chem 101 students: interviewed 10 students, ran a pre-order test that converted 9 of 220 (4.1%) against a 5% bar, sized the market at $2,880 a term, and recommended changing the offer to practice questions for a second round.',
          review: 'The professor looks for an action verb, specific numbers with their bases, and a decision that shows judgment, all in one readable line.',
          after: 'That line will start a conversation in an interview. Which is the next thing to prepare.',
        },
      },
      { say: 'In an interview, tell it as a short story: the situation, what you set out to learn, what you did, and what happened. Hiring managers call it STAR.' },
      {
        say: 'Keep the story to two minutes and end on what you learned. A miss told well often impresses more than a lucky win.',
        board: {
          title: 'The story: STAR',
          lines: [
            'Situation: the problem and who had it',
            'Task: the question you had to answer',
            'Action: interviews, the test, the numbers',
            'Result: what you found, decided and learned',
          ],
        },
      },
      {
        lab: {
          title: 'The final showing',
          at: 2,
          intro: 'Come up to the pitch stage one last time. Alderic is in the front row as a hiring manager. Tell him about your project.',
          steps: [
            {
              do: 'Open with the situation',
              see: 'You say: “First-year chemistry students were spending hours rewriting notes. I wanted to know if they’d pay for a better way.”',
            },
            {
              do: 'Choose how to give the action',
              ask: 'Which line best describes what you did?',
              replies: [
                'I worked really hard on it for a while',
                'I interviewed ten students and ran a pre-order test that 220 saw',
                'I built an app and it went viral',
              ],
              right: 1,
              why: 'Specific actions with numbers are believable and checkable. Effort alone says little, and claims that didn’t happen end interviews.',
            },
            {
              do: 'Take the hard question',
              ask: 'Alderic asks: “It didn’t hit your target. Isn’t that a failure?” What is the best answer?',
              replies: [
                'Yes, I suppose it failed',
                'It showed, cheaply and before building, that the problem is real and the offer isn’t yet',
                'The target was unfair',
              ],
              right: 1,
              why: 'Validation exists to learn before spending. Saying what was learned, and what it cost, shows exactly the judgment he is hiring for.',
            },
            {
              do: 'Close with what you learned',
              see: 'You finish: “I learned to set the bar before the test, and to listen for what people actually do.” Alderic smiles: “Who has paid you? Nine people. Good.”',
            },
          ],
          record: 'Write your own STAR story in four lines, one for each letter.',
          after: 'You told a real project with real numbers, owned the miss and said what you learned. That is how founders and analysts talk.',
        },
      },
      { say: 'What next? Run round two if the evidence says the problem is real. ENT 302 takes a validated problem into a business model and a first product.' },
      { say: 'And keep the habit. Every new idea, at work or at home, deserves ten honest conversations before it gets your money or your year.' },
      {
        say: 'Help is free, too. Here are places that offer it without charge in the U.S.',
        board: {
          title: 'Where to go next',
          lines: [
            'ENT 302: business models and the lean startup',
            'SCORE: free mentoring from volunteer business people',
            'Small Business Development Centers: free advising',
            'The Mom Test by Rob Fitzpatrick: interviews in depth',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is strongest?',
          replies: [
            'Passionate entrepreneur with lots of ideas',
            'Interviewed 12 cyclists, ran a $5 deposit test (7 of 90), recommended a narrower segment',
            'Worked on a startup project for a class',
          ],
          right: 1,
          why: 'It names actions, numbers with their bases, and a decision. The others could describe anyone and prove nothing.',
        },
      },
      { pause: 'Any last questions about your report, your résumé line or what to do next? This is your last chance in this room. Ask freely.' },
      {
        note: {
          prompt: 'What is the single most useful habit you’re taking from ENT 301, and where in your work or life will you use it first?',
          example: 'Asking “when did that last happen?” instead of “would you?” I’ll use it in my team’s next planning meeting.',
        },
      },
      { say: 'That’s the class. You can find a problem, talk to customers honestly, test demand and say plainly what you found. Well done.' },
    ],
    recap: [
      'The report puts the recommendation first, then findings as “N of M” with quotes, the market, risks and round two.',
      'A résumé line needs an action verb, numbers with their bases, and the decision you reached.',
      'Tell it as a STAR story in two minutes, and own an honest miss as learning bought cheaply.',
      'Next: round two, ENT 302, and free help from SCORE and Small Business Development Centers.',
    ],
    words: [
      { term: 'validation report', means: 'A one-page account of a validation sprint: recommendation, findings, market size, risks and next steps.' },
      { term: 'appendix', means: 'Supporting material at the end of a report, such as the guide, the test page and the log.' },
      { term: 'STAR', means: 'Situation, Task, Action, Result: a way to tell a work story in an interview.' },
      { term: 'SCORE', means: 'A U.S. nonprofit, supported by the SBA, that offers free mentoring from volunteer business people.' },
      { term: 'SBDC', means: 'Small Business Development Center: a free advising office for new and small businesses in the U.S.' },
    ],
    homework: {
      deed: 'Finish your validation report, résumé line and two-minute story',
      how: 'Write your one-page validation report: recommendation first, problem and segment, what you did, findings as “N of M” with a quote, market size, risks and round two. Add an appendix with the guide, test page and the log with names removed. Write your résumé line. Tell your STAR story aloud to one person in two minutes, and ask what was unclear.',
      link: 'https://www.score.org/',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which problem is the strongest candidate for a new business?',
    replies: [
      'Café owners lose hundreds of dollars a week to untracked spoilage',
      'People wish their phone wallpapers were nicer',
      'A friend thinks there should be another weather app',
      'Students sometimes forget a birthday',
    ],
    right: 0,
    why: 'It is frequent, costs real money and has a buyer with a budget. The others are mild, rare or unpaid for.',
  },
  {
    ask: 'Which of these is the best clue that a problem is real?',
    replies: [
      'A friend says it’s a cool idea',
      'People have built a messy workaround to cope with it',
      'A magazine says the industry is large',
      'You find it interesting',
    ],
    right: 1,
    why: 'A workaround, like a hand-kept list or a group chat, costs people effort and shows the pain is real. Opinions, interest and industry size do not.',
  },
  {
    ask: 'Which sentence is a problem statement, not a solution?',
    replies: [
      'We should build an app for tracking roommate bills',
      'We will make a platform that splits payments',
      'Roommates struggle to split bills because they pay different companies on different dates, which costs fees',
      'A website that reminds people to pay',
    ],
    right: 2,
    why: 'It names who, what, why and the cost, and doesn’t name a product. The others all start from a solution.',
  },
  {
    ask: 'Which interview question is best for learning how people really handle a problem?',
    replies: [
      'Would you pay for a tool that fixes this?',
      'Don’t you think this is a big problem?',
      'Wouldn’t it be great if this was easy?',
      'Tell me about the last time you ran into this.',
    ],
    right: 3,
    why: 'It asks for a specific past story, which is evidence. The others lead toward yes and ask for opinions or predictions.',
  },
  {
    ask: 'After an interview a person says, “I love it, I’d definitely buy that.” How much weight does it deserve?',
    replies: [
      'Little: it is a compliment, so ask for a deposit, a date or an introduction',
      'A lot: that is a sale',
      'None: she is lying',
      'Enough to start building',
    ],
    right: 0,
    why: 'A compliment costs nothing and people are poor predictors. A commitment of time, reputation or money tells you far more.',
  },
  {
    ask: 'Which result from a demand test is the strongest evidence?',
    replies: [
      '200 likes on a post',
      '90 people say it sounds good',
      '30 people give an email address',
      '12 people pay a refundable deposit',
    ],
    right: 3,
    why: 'Money is the costliest step. Likes cost nothing, and an email costs a few seconds, so they tell you much less.',
  },
  {
    ask: 'A landing page is seen by 800 visitors and 24 sign up. What is the conversion rate?',
    replies: ['24%', '3%', '33%', '0.3%'],
    right: 1,
    why: 'Conversion = 24 ÷ 800 = 0.03, which is 3%. Divide by the people who saw it, not the signups.',
  },
  {
    ask: 'You set a 5% pass bar for a test and got 4%. What is the best next move?',
    replies: [
      'Say it was close enough and carry on',
      'Lower the bar to 4%',
      'Change one specific thing, like the offer or the audience, and test again',
      'Quit at once',
    ],
    right: 2,
    why: 'The bar was set to be honest. A near-miss is a reason to change something specific and retest, not to move the goalposts or give up.',
  },
  {
    ask: 'A founder says a market is a billion dollars and they only need 1%. What is the main weakness of the claim?',
    replies: [
      'One percent is too small to matter',
      'It says nothing about how they will win a single customer',
      'Billions are too hard to estimate',
      'Markets never grow',
    ],
    right: 1,
    why: 'A top-down slice is easy to claim and hard to defend. Bottom-up counts real, reachable customers and shows how you would win them.',
  },
  {
    ask: '10,000 people live nearby. A founder guesses 20% would buy, 3 times a year at $25. What is the yearly market, and which input is shakiest?',
    replies: [
      '$150,000; the 20% who “would” buy',
      '$50,000; the $25 price',
      '$150,000; the 10,000 people who live nearby',
      '$6,000; the 20% who “would” buy',
    ],
    right: 0,
    why: '10,000 × 0.20 × 3 × $25 = $150,000. The 20% who “would” buy is the shakiest input, since stated intent runs higher than real buying.',
  },
  {
    ask: 'Which is the most usable first segment for a warm cycling scarf?',
    replies: [
      'Everyone who feels cold in winter',
      'People who like fashion',
      'Members of two cycling clubs who ride every Saturday through the winter',
      'All adults in the country',
    ],
    right: 2,
    why: 'It names a situation, a behavior and a place you can find them. The others are too broad to reach or to interview.',
  },
  {
    ask: 'An interviewee says, “I always plan my meals on Sunday.” What is the best follow-up?',
    replies: [
      'Great, would you pay for a planning tool?',
      'Most people say that too',
      'So you don’t have a problem with meals?',
      'When did you last plan your meals? Walk me through it.',
    ],
    right: 3,
    why: '“Always” is fluff. Anchoring to the last real time gets the true story, which may differ from the habit they wish they had.',
  },
  {
    ask: 'After 12 interviews, one person mentioned a problem eight times and nobody else mentioned it. How should you report it?',
    replies: [
      'As 1 of 12 people: worth watching, not yet a pattern',
      'As the top finding, with eight mentions',
      'As proof the whole segment has the problem',
      'Leave it out entirely',
    ],
    right: 0,
    why: 'Count people, not mentions. One talkative person is one data point. Keep it, and look for it in later interviews.',
  },
  {
    ask: 'Version A at $22 sold 18 of 600; version B at $28 sold 15 of 600, same page otherwise. What can you say?',
    replies: [
      'B is worse because fewer people bought',
      'B converted a little less but brought in more money, so the higher price deserves more testing',
      'Both are equal',
      'Price never matters',
    ],
    right: 1,
    why: 'A: 3% and $396. B: 2.5% and $420. With samples this small it may be chance, but B earned more, so test the higher price further.',
  },
  {
    ask: 'You want 15 pre-orders before trusting a test and expect a 3% conversion rate. How many visitors does the test need?',
    replies: ['45', '150', '5,000', '500'],
    right: 3,
    why: 'Visitors needed = commitments wanted ÷ conversion = 15 ÷ 0.03 = 500.',
  },
  {
    ask: 'In the U.S., which free source counts businesses with employees by industry and county?',
    replies: [
      'Google Trends',
      'A company’s own CRM',
      'The Census Bureau’s County Business Patterns',
      'An app store',
    ],
    right: 2,
    why: 'County Business Patterns, from the U.S. Census Bureau, counts establishments with employees by industry code and county. Nonemployer Statistics covers one-person firms.',
  },
  {
    ask: 'Which is fair competitive research?',
    replies: [
      'Reading a rival’s public reviews and buying from them as an ordinary customer',
      'Posing as a large client to get a rival’s internal price list',
      'Asking a friend who works there for the sales plan',
      'Posting fake reviews of the rival',
    ],
    right: 0,
    why: 'Public sources and open purchases are honest. Deception, confidential information from staff and fake reviews cross ethical and legal lines; the FTC bans fake reviews.',
  },
  {
    ask: 'A manager asks whether to launch a new service. What belongs in the first line of your memo?',
    replies: [
      'A thank-you to the team',
      'A history of how the project began',
      'A list of every survey question',
      'Your recommendation: go, change or stop',
    ],
    right: 3,
    why: 'Busy readers stop early, so the bottom line goes up front. The details below are there for anyone who wants to check them.',
  },
  {
    ask: 'Your sprint’s interview bar passed, but the demand test reached 4.1% against a 5% bar. What is the best next step?',
    replies: [
      'Lower the bar to 4% and call it a pass',
      'Report both results honestly and change one thing, such as the offer, for round two',
      'Change the price, the offer and the segment together',
      'Leave the test out of the report',
    ],
    right: 1,
    why: 'The problem looks real; the offer does not yet. Keep the bar, say so plainly, and change one variable so round two can be read cleanly.',
  },
  {
    ask: 'Which résumé line best shows a validation project?',
    replies: [
      'Passionate about startups and new ideas',
      'Worked on a business idea for a class',
      'Interviewed 10 students, ran a pre-order test (9 of 220), and recommended a new offer',
      'Built an amazing product that everyone loved',
    ],
    right: 2,
    why: 'An action, numbers with their bases and a decision make it believable and show judgment. The others could describe anyone.',
  },
];
