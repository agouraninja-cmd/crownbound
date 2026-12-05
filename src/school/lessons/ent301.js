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
];
