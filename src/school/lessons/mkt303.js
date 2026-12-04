// MKT 303 — Digital Marketing & Analytics. Professor Seraphina Okpabi, the Brand Studio
// (the Launch Yard). Search, social and email; websites, funnels and conversion;
// CAC, ROI and A/B tests; content that earns attention. Its stations: 0 the
// demonstration table (choosing channels, an A/B test), 1 the mock-up wall
// (Imogen: posts and landing pages that read at a glance), 2 the focus-group
// table (Kofi: watching a person try to check out). The shape of a lesson is
// in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'mkt303-1',
    title: 'Search, social and email channels',
    minutes: 13,
    goals: [
      'Say what each of search, social and email is good at',
      'Choose the channel that fits a given audience and goal',
      'Name the basic rules for marketing email in the U.S.',
    ],
    steps: [
      {
        say: "Welcome back to the Brand Studio. This term we go online, where almost every business is found. We start with where to show up.",
        board: {
          title: 'MKT 303 · Lesson 1: Channels',
          lines: [
            'Search: people are asking',
            'Social: people are scrolling',
            'Email: people said yes',
            'Today: which one, for whom, and why',
          ],
        },
      },
      { say: 'At the coffee roaster I had four hundred dollars a month for ads. I wasted the first two months by spreading it over everything.' },
      { say: 'A channel is a route to a customer. Every route has a different crowd in a different mood, so each one does a different job.' },
      {
        say: 'Search first. A person types a question. They already want something. Marketers call that intent, and it is the most valuable thing online.',
        board: {
          title: 'Search',
          lines: [
            'Organic: you earn a spot by being the best answer',
            'Organic is slow, and each click costs you nothing',
            'Paid: you bid for a spot; you pay per click (PPC)',
            'Paid is fast, and it stops when the money does',
          ],
        },
      },
      { say: "Someone searching 'emergency plumber near me' is ready to buy now. Nobody scrolling past a plumber's photo is." },
      {
        check: {
          ask: 'A person types "wedding photographers near me" into a search box. What is true about them?',
          replies: [
            'They are bored and browsing',
            'They have a need and are looking right now',
            'They have never heard of photography',
          ],
          right: 1,
          why: 'Typing a search means they are looking for something now. That is intent. A scrolling audience has not asked for anything yet.',
        },
      },
      { say: 'Social media is the opposite. People came for friends and videos, not for you. You interrupt, so you must earn a second of attention.' },
      { say: 'Social is great for discovery and for showing what a product looks like. But the platform owns the audience, and it can change the rules.' },
      {
        say: 'Email is different again. A person gave you their address. They said yes, and you own that list. It is the cheapest way to reach people twice.',
        board: {
          title: 'Email rules in the U.S. (CAN-SPAM)',
          lines: [
            'The sender and subject line must be honest',
            'Include your real postal address',
            'Every message needs a clear way to unsubscribe',
            'Honor an unsubscribe within 10 business days',
          ],
        },
      },
      { say: 'Those are the basics of the U.S. law, enforced by the FTC. Other places, like the EU, ask for even more. Check where your audience lives.' },
      { say: 'The short version: search for people who are asking, social for people who have yet to find you, email for people you want to keep.' },
      {
        say: 'So how do you choose? Start from the person, not the platform. Ask five things, in this order.',
        board: {
          title: 'Choosing a channel',
          lines: [
            '1. Who is the audience, and where do they already spend time?',
            '2. What do they want when they are there?',
            '3. What do I want them to do next?',
            '4. Can I measure it?',
            '5. Can I afford a clear test?',
          ],
        },
      },
      {
        lab: {
          title: 'Three businesses, three channels',
          at: 0,
          intro: 'Come to the demonstration table. I have three small businesses on cards. Your job is to pick where each one should spend its first dollar.',
          steps: [
            {
              do: 'Read card one: a 24-hour locksmith',
              see: 'Customers are locked out, on their phones, right now. Nobody plans a lockout. They type "locksmith near me" and call the first good result.',
            },
            {
              do: 'Choose the locksmith’s first channel',
              ask: 'Which channel fits the locksmith best?',
              replies: ['Paid search', 'An email newsletter', 'A video series on social'],
              right: 0,
              why: 'The need is urgent and unplanned. Paid search puts the shop on screen at the moment of intent. Newsletters and videos reach people with no lockout.',
            },
            {
              do: 'Read card two: a new hand-dyed yarn shop',
              see: 'The yarn is colorful and photographs well. Customers do not know they want it until they see it. Knitters share what they make with each other.',
            },
            {
              do: 'Choose the yarn shop’s first channel',
              ask: 'Which channel fits the yarn shop best?',
              replies: ['Paid search for "yarn"', 'Photo and video posts on social', 'Cold email to a bought list'],
              right: 1,
              why: 'The product sells by how it looks and by sharing. Social is made for discovery. A bought list reaches strangers who never asked, and most email services ban it.',
            },
            {
              do: 'Read card three: a dentist with 900 patients',
              see: 'Patients already know the practice. They need reminders about checkups and a friendly note twice a year. The practice has their addresses.',
            },
            {
              do: 'Choose the dentist’s first channel',
              ask: 'Which channel fits the dentist best?',
              replies: ['Email to current patients', 'A bigger social following', 'Paid search for "teeth"'],
              right: 0,
              why: 'These people already said yes. Email costs almost nothing and reaches them directly. It brings them back, and returning patients are the practice’s steady income.',
            },
          ],
          record: 'In your own words: what question do you ask first when you choose a channel?',
          after: 'Notice that you chose from the customer’s mood, not from which platform is popular. That habit saves money.',
        },
      },
      {
        check: {
          ask: 'A florist wants customers to come back each Valentine’s season. Which is the best long-term asset?',
          replies: [
            'An email list of past customers',
            'A viral video that got ten thousand views once',
            'A single great ad',
          ],
          right: 0,
          why: 'A list is yours, reaches people who already bought, and costs very little to use again. Views and ads end the day the attention ends.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why might a business want an email list even if it has far more followers on social media?',
          look: ['own', 'platform', 'permission', 'rules', 'cheap'],
          model: 'Followers are rented. The platform owns the audience and can change who sees your posts. An email list is owned: people gave you permission, and you can reach them directly and cheaply.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we follow a visitor onto a website. For now, remember: intent, interruption, permission. Pick by the person.' },
    ],
    recap: [
      'Search catches people already asking, so it suits urgent needs. Organic is slow and free per click; paid is fast and charged per click.',
      'Social finds people who were not looking. It is best for discovery, and the platform owns the audience.',
      'Email reaches people who gave permission, and the list is yours. In the U.S., CAN-SPAM requires honest emails, a real address and an unsubscribe.',
      'Choose a channel from the audience and what they want when they are there, not from what is popular.',
    ],
    words: [
      { term: 'channel', means: 'a route to customers, such as search, social media or email' },
      { term: 'intent', means: 'a clear sign that a person wants something now, such as typing a search' },
      { term: 'organic', means: 'results or reach you earn without paying for each view or click' },
      { term: 'PPC', means: 'pay per click: an ad you pay for only when someone clicks it' },
      { term: 'email list', means: 'people who gave their address and permission to hear from you' },
      { term: 'CAN-SPAM', means: 'the U.S. law with rules for marketing email: honest, a real address, easy unsubscribe' },
    ],
    homework: {
      deed: 'Pick a channel for a local business and write why',
      how: 'Choose a real small business near you. Write down its likely customers, what those customers want when they look for it, and the one channel you would try first. Search for the business as a customer would: is it easy to find? Write three sentences on what you saw.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'mkt303-2',
    title: 'Websites, funnels and conversion',
    minutes: 13,
    goals: [
      'Map a customer funnel and calculate its conversion rates',
      'Find where a funnel leaks and suggest a fix',
      'Describe a landing page that matches its ad and asks for one action',
    ],
    steps: [
      {
        say: "Last time you got people to the door. Today: what happens after they click. Most of the money is lost right here.",
        board: {
          title: 'MKT 303 · Lesson 2: Funnels',
          lines: [
            'A funnel: the steps from visitor to buyer',
            'Conversion rate: how many take the next step',
            'A leak: a step where too many leave',
            'Today: find the leak, then fix one thing',
          ],
        },
      },
      { say: 'Think of a shop. Many people walk past. Fewer come in, fewer pick something up, and fewer still reach the register.' },
      {
        say: 'A website is the same, just measurable. Every step down loses people. That narrowing is why we call it a funnel.',
        board: {
          title: 'A web shop funnel (one month)',
          lines: [
            'Visited the site: 10,000',
            'Viewed a product: 3,000   (30% of visitors)',
            'Added to cart: 600   (20% of product views)',
            'Started checkout: 300   (50% of carts)',
            'Bought: 150   (50% of checkouts)',
          ],
        },
      },
      { say: 'Each percent is the share of the step before, not of everyone. The overall conversion rate is buyers over visitors: 150 out of 10,000 is 1.5%.' },
      {
        check: {
          ask: 'A page gets 2,000 visitors. 500 click "Buy" and 100 of those complete checkout. What share of the 500 completed it?',
          replies: ['5%', '20%', '25%', '80%'],
          right: 1,
          why: 'The step rate uses the step before as its base: 100 ÷ 500 = 20%. The 5% figure is 100 out of all 2,000 visitors, the overall rate.',
        },
      },
      { say: 'So the first job is not to guess. It is to count, step by step, and see where the biggest loss hides.' },
      { say: 'A leak is a step that loses far more than it should. Often it is the biggest drop, but compare to what you would expect, and then ask why.' },
      {
        say: 'Why do people leave? A few causes show up again and again. Look for these first before you redesign anything.',
        board: {
          title: 'Common leaks',
          lines: [
            'The page does not match the ad that brought them',
            'Slow loading, or a layout that breaks on a phone',
            'Surprise costs, like shipping, shown only at the end',
            'Being forced to create an account',
            'A long form, or too many choices',
          ],
        },
      },
      {
        lab: {
          title: 'Watch someone check out',
          at: 2,
          intro: 'Come over to the focus-group table. Kofi has a volunteer ready to buy something on a test site. We watch, and we say nothing.',
          steps: [
            {
              do: 'Watch her land on the product page',
              see: 'She reads the title, scrolls to the price, and taps the "Add to cart" button within ten seconds. This step works.',
            },
            {
              do: 'Watch her open the cart',
              see: 'The cart shows $24. She taps "Checkout" and a form appears asking her to create an account with a password. She sighs and looks around.',
            },
            {
              do: 'Watch the shipping step',
              see: 'Shipping of $9.50 appears for the first time. She says, "Oh, that’s more than I expected." She taps back to the cart and hovers over the tab bar.',
            },
            {
              do: 'Read what happened',
              ask: 'Which two things most likely leak this funnel?',
              replies: [
                'A forced account and a late shipping cost',
                'The product photo and the font',
                'The page’s title and her screen size',
              ],
              right: 0,
              why: 'She breezed through the product page. The trouble came at checkout: a required account, then a surprise cost. Those are two of the most common reasons people abandon a cart.',
            },
            {
              do: 'Choose the first fix to test',
              ask: 'Which single change should the team test first?',
              replies: [
                'Show the shipping cost on the product page',
                'Redesign the whole site',
                'Add three more products',
              ],
              right: 0,
              why: 'Changing one thing keeps the result readable. Showing shipping early removes the surprise. A full redesign changes everything at once, so nobody learns what worked.',
            },
          ],
          record: 'In your own words: what did the volunteer do that no chart would have shown you?',
          after: 'Charts tell you where people leave. Watching someone tells you why. Use both.',
        },
      },
      { say: 'You cannot fix a leak by staring at the chart. You watch real people, and then you change one thing and measure again.' },
      { say: 'Now the page they land on. A landing page has one job: carry the promise of the ad through to one action.' },
      { say: 'And speed matters more than most people think. Each second a page takes to appear, a few more people give up and go back.' },
      {
        say: 'Imogen says a shopper decides in seconds. Her rules for a landing page fit on four lines.',
        board: {
          title: 'A landing page that converts',
          lines: [
            'Match the ad: same words, same offer, same look',
            'One promise at the top, in plain words',
            'One main button, and say what it does',
            'Proof nearby: reviews, a guarantee, real photos',
            'Fast, and easy to use with one thumb',
          ],
        },
      },
      {
        check: {
          ask: 'An ad says "Free shipping this week." The landing page opens with a general homepage and no mention of it. What is the likely result?',
          replies: [
            'More sales, since visitors can browse',
            'Visitors feel lost and leave, because the promise is gone',
            'Nothing, since the ad did its job',
          ],
          right: 1,
          why: 'The ad made a promise. If the next page does not repeat it, people wonder if they are in the right place. A matching page keeps them going.',
        },
      },
      {
        solve: {
          title: 'What a better rate is worth',
          prompt: 'A shop gets 8,000 visitors a month. 2% buy, at an average order of $45. A fix raises the rate to 2.5%. How many more dollars a month in sales is that?',
          answer: 1800,
          tolerance: 1,
          unit: 'dollars a month',
          accept: ['$1,800'],
          hints: [
            'First find how many buyers there are at each rate. 8,000 × 0.02 and 8,000 × 0.025.',
            '160 buyers become 200 buyers, which is 40 more. Multiply that by $45.',
          ],
          solution: '8,000 × 0.02 = 160 buyers. 8,000 × 0.025 = 200 buyers. That is 40 more buyers. 40 × $45 = $1,800 more in sales each month.',
          after: 'Half a percentage point looks tiny. In money, it is real, and it keeps coming every month.',
        },
      },
      {
        note: {
          prompt: 'Think of a recent time you almost bought something online and quit. Where did you leave, and why?',
          example: 'I quit at checkout when the shipping cost appeared. I had not expected it.',
        },
      },
      { pause: PAUSE },
      { say: 'Funnels are used for more than shops. A free trial, a newsletter signup and a booking page each have steps and each can leak.' },
      { say: 'Next, we put dollar figures on all this. How much did a customer cost, and was it worth it? That is lesson three.' },
    ],
    recap: [
      'A funnel is the list of steps from visitor to buyer. Each step’s rate is the share of the step before; the overall rate is buyers over visitors.',
      'A leak is a step that loses more than it should. Find it with the numbers, then find the reason by watching people.',
      'Common leaks: a page that does not match the ad, slow or broken mobile pages, surprise costs, forced accounts and long forms.',
      'A landing page carries the ad’s promise to one clear action, with proof nearby. Test one change at a time.',
    ],
    words: [
      { term: 'funnel', means: 'the steps people pass through from first visit to purchase, narrowing at each step' },
      { term: 'conversion rate', means: 'the share of people who take a wanted action, like buying' },
      { term: 'leak', means: 'a step in a funnel where more people leave than there should be' },
      { term: 'landing page', means: 'the page a visitor first arrives on, usually from an ad or link' },
      { term: 'abandoned cart', means: 'a shopping cart filled and then left without buying' },
      { term: 'call to action', means: 'the button or line that tells a visitor the one thing to do next' },
    ],
    homework: {
      deed: 'Walk a real checkout and list where it could lose you',
      how: 'Pick an online store you have not used. Go from its homepage to just before paying, without buying. On paper, write each step as one line. Mark every place you felt slow, confused or surprised. Pick the worst one and write the one fix you would test.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'mkt303-3',
    title: 'Measuring: CAC, ROI and A/B tests',
    minutes: 14,
    goals: [
      'Calculate cost per customer (CAC) and return on investment (ROI)',
      'Tell ROAS from ROI, and say why the difference matters',
      'Run a fair A/B test and know when a result is trustworthy',
    ],
    steps: [
      {
        say: "Now the numbers. A campaign that feels like it works is not a result. This lesson is how you know whether it paid.",
        board: {
          title: 'MKT 303 · Lesson 3: Measuring',
          lines: [
            'CAC: what one new customer costs',
            'ROI: what you got back for what you put in',
            'A/B test: two versions, one fair comparison',
            'Today: three formulas and one rule',
          ],
        },
      },
      { say: 'You met cost per sale and return on spend in MKT 201. Today we use them online, where every click leaves a record.' },
      {
        say: 'First, CAC: customer acquisition cost. Add up everything you spent to win customers in a period, then divide by the new customers.',
        board: {
          title: 'CAC',
          lines: [
            'CAC = total acquisition spend ÷ new customers',
            'Include ads, tools, freelancers and staff time',
            'Example: $1,500 ads + $300 email tool = $1,800',
            '1,800 ÷ 45 new customers = $40 per customer',
          ],
        },
      },
      { say: 'Why does this matter? Because ad platforms will happily spend your budget. Only you can say whether a customer is worth what they cost.' },
      { say: 'Count only new customers. A repeat buyer was not won this month. And count all the costs, or your CAC will look better than it is.' },
      {
        say: 'ROI measures profit against what you put in. Do not mix it up with ROAS, which only compares revenue to ad spend.',
        board: {
          title: 'ROI and ROAS',
          lines: [
            'ROI = (gross profit − cost) ÷ cost',
            'ROAS = revenue ÷ ad spend',
            'Ads $1,000 → revenue $3,000 → ROAS 3.0',
            'Margin 40%: gross profit $1,200 − $1,000 = $200',
            'ROI = 200 ÷ 1,000 = 20%',
          ],
        },
      },
      { say: 'A ROAS of three sounds great. After the product cost, the ROI is only twenty percent. Revenue is not profit, so check the margin.' },
      {
        check: {
          ask: 'A campaign spent $2,000 and brought 25 new customers. What is the CAC?',
          replies: ['$25', '$50', '$80', '$2,000'],
          right: 2,
          why: 'CAC = spend ÷ new customers = 2,000 ÷ 25 = $80. If you chose $25, you picked the number of customers, not the cost of each.',
        },
      },
      { say: 'CAC alone is not enough. Is $40 good? It depends on what a customer brings in. Compare it to the profit one customer gives you over time.' },
      {
        solve: {
          title: 'The return on a campaign',
          prompt: 'A campaign cost $2,400 in total. It won 60 new customers. Each one brings $70 in gross profit in the first year. What is the first-year ROI, as a percent?',
          answer: 75,
          unit: 'percent',
          accept: ['0.75', '75%'],
          hints: [
            'Total gross profit is 60 × $70. Then subtract the $2,400 cost for the profit after the campaign.',
            '60 × 70 = $4,200. Profit after cost is $1,800. ROI is that divided by the $2,400 you spent.',
          ],
          solution: 'Gross profit = 60 × $70 = $4,200. Profit after cost = 4,200 − 2,400 = $1,800. ROI = 1,800 ÷ 2,400 = 0.75 = 75%.',
          after: 'Seventy-five percent in a year. Good, as long as the cash is not needed sooner than the customers pay.',
        },
      },
      { say: 'Now the test. Say you have two subject lines, or two pages. Which is better? An A/B test answers it with data rather than a vote.' },
      {
        say: 'The rules are few but strict. Break one and the result may be noise dressed up as news.',
        board: {
          title: 'A fair A/B test',
          lines: [
            'Change ONE thing between A and B',
            'Split visitors at random, and run both at the same time',
            'Decide the goal and the sample size before you start',
            'Do not stop early because one side is ahead',
            'Track each version, for example with UTM-tagged links',
          ],
        },
      },
      {
        lab: {
          title: 'Is the winner real?',
          at: 0,
          intro: 'Come to the demonstration table. I have an email test. Two subject lines went out. You decide when to believe the result.',
          steps: [
            {
              do: 'Send A and B to 20 people each',
              see: 'Subject line A: 6 of 20 opened it, which is 30%. Subject line B: 9 of 20, which is 45%. B is far ahead.',
            },
            {
              do: 'Decide if you can call it',
              ask: 'Can you announce B the winner now?',
              replies: [
                'Yes, 45% beats 30%',
                'No, 20 people each is too few to rule out luck',
                'Yes, but only if B has a shorter subject line',
              ],
              right: 1,
              why: 'With only 20 people each, three more or fewer opens swings the result. Luck alone could easily produce a gap that big. You need a larger sample.',
            },
            {
              do: 'Run both to 2,000 people each',
              see: 'Subject line A: 600 opens, 30%. Subject line B: 700 opens, 35%. The gap is smaller, but the numbers are much steadier.',
            },
            {
              do: 'Read the bigger test',
              ask: 'A statistics tool says this gap is very unlikely by chance. What should you do?',
              replies: [
                'Use B, and note it as a winner',
                'Ignore it and keep running tests forever',
                'Use A, since its rate is rounder',
              ],
              right: 0,
              why: 'The sample is large, both ran at once, and the gap is unlikely to be luck. Use B and write down the lesson. Then test the next idea.',
            },
            {
              do: 'Compare the gap two ways',
              ask: 'B’s rate is 35% and A’s is 30%. What is the relative lift of B over A?',
              replies: ['About 5%', 'About 17%', 'About 35%'],
              right: 1,
              why: 'The gap is 5 percentage points. As a share of A’s 30%, that is 5 ÷ 30 = about 17%. Report which one you mean: points or relative lift.',
            },
          ],
          record: 'In your own words: why is it a problem to stop a test the moment one side pulls ahead?',
          after: 'Early on, small samples swing wildly. Patience with the sample is what makes a test an answer instead of a guess.',
        },
      },
      {
        check: {
          ask: 'A team tests a new headline AND a new photo against the old page. The new page wins. What did they learn?',
          replies: [
            'The headline works better',
            'The photo works better',
            'Something in the new page won, but they cannot say which change',
          ],
          right: 2,
          why: 'Two things changed at once, so the result cannot be pinned to either. Test one change at a time, or you win without learning anything.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is ROAS not enough to say a campaign made money?',
          look: ['revenue', 'profit', 'margin', 'cost'],
          model: 'ROAS only compares revenue to ad spend. It ignores what the product cost to make and the other costs of the campaign. A ROAS of 3 can still lose money if the margin is thin, so check ROI, which uses profit.',
        },
      },
      { pause: PAUSE },
      { say: 'One more habit: when a test ends, write down what you changed, what happened and what you will try next. Teams forget otherwise.' },
      { say: 'Tools will do the arithmetic for you. Your job is to ask which cost, which profit, and whether the test is fair.' },
    ],
    recap: [
      'CAC = total acquisition spend ÷ new customers. Count every cost, and count only new customers.',
      'ROI = (gross profit − cost) ÷ cost. ROAS = revenue ÷ ad spend. High ROAS can still hide a low or negative ROI.',
      'A fair A/B test changes one thing, splits visitors randomly, runs both versions together and fixes the sample size in advance.',
      'Small samples swing with luck. Do not call a winner early, and say whether a lift is in points or relative.',
    ],
    words: [
      { term: 'CAC', means: 'customer acquisition cost: total spend to win customers ÷ new customers won' },
      { term: 'ROI', means: 'return on investment: (gross profit − cost) ÷ cost' },
      { term: 'ROAS', means: 'return on ad spend: revenue ÷ ad spend; it ignores the cost of the product' },
      { term: 'A/B test', means: 'a fair comparison of two versions shown to randomly split visitors' },
      { term: 'sample size', means: 'how many people are in a test; too few and luck can mislead' },
      { term: 'relative lift', means: 'the gain as a share of the starting rate, such as 30% to 35% is about 17%' },
      { term: 'UTM code', means: 'a tag added to a link so analytics shows which campaign brought a visit' },
    ],
    homework: {
      deed: 'Work out a CAC and an ROI for a made-up small business',
      how: 'Invent a small online business. Pick a monthly ad budget, a tool cost, and a number of new customers, and compute the CAC. Pick a profit per customer and compute the first-year ROI. Then write one A/B test you would run next: what changes, what the goal is, and how many people you need.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'mkt303-4',
    title: 'Content that earns attention',
    minutes: 12,
    goals: [
      'Explain why useful content earns attention that an ad has to buy',
      'Build a post with a hook, one piece of value and one call to action',
      'Tell a useful measure from a vanity metric, and follow the FTC’s disclosure rule',
    ],
    steps: [
      {
        say: "Everything so far was about reaching and measuring. Last: what do you say once you have someone's attention? Content is how you earn more of it.",
        board: {
          title: 'MKT 303 · Lesson 4: Content',
          lines: [
            'Content: something worth reading, watching or using',
            'It earns attention instead of buying it',
            'Hook, value, ask',
            'Today: make one post, and judge it honestly',
          ],
        },
      },
      { say: 'An ad asks for attention. Good content gives something first: help, a laugh, or a story. Then people come back on their own.' },
      {
        say: 'Start from the audience’s questions. A good content idea answers something a real person is already asking.',
        board: {
          title: 'Where content ideas come from',
          lines: [
            'The questions customers ask you again and again',
            'What people search for before they buy',
            'The mistakes your customers make',
            'The comments and reviews you already have',
          ],
        },
      },
      { say: 'The cheapest research you will ever do is to write down every question a customer asks you for a month.' },
      { say: 'Kofi collects customer questions in focus groups. Each question is a free topic, and it comes with proof that someone cares.' },
      {
        check: {
          ask: 'A bike shop gets asked "Why does my chain squeak?" every week. What should it do with that?',
          replies: [
            'Ignore it, since customers should know',
            'Make a short how-to, since many people are asking',
            'Run a discount instead',
          ],
          right: 1,
          why: 'A question people keep asking is a proven topic. A clear answer helps, builds trust and shows up in searches. A discount does not answer anything.',
        },
      },
      {
        say: 'Now a simple shape for a post. Imogen says people decide in seconds, so the first line does the heaviest work.',
        board: {
          title: 'Hook · Value · Ask',
          lines: [
            'Hook: the first line; a question, a number or a surprise',
            'Value: one useful thing, in plain words',
            'Ask: one clear next step',
            'One post, one idea, one ask',
          ],
        },
      },
      {
        lab: {
          title: 'The scroll test',
          at: 1,
          intro: 'Come to the mock-up wall. Imogen pinned up two draft posts for a bakery. We give each one two seconds, like a real scroller would.',
          steps: [
            {
              do: 'Glance at post A for two seconds',
              see: 'It says "We are so excited to announce that our team is thrilled to bring you a wonderful new seasonal offering!" There is no photo and no clear point.',
            },
            {
              do: 'Glance at post B for two seconds',
              see: 'A close photo of a cracked loaf. The line: "Why does sourdough crackle when it cools? Listen." Below: "Saturday bake: 40 loaves. Reserve yours."',
            },
            {
              do: 'Pick the stronger post',
              ask: 'Which post is stronger, and why?',
              replies: [
                'B: a hook, a point and one ask',
                'A: it sounds friendlier',
                'Both are the same',
              ],
              right: 0,
              why: 'B opens with a question and an image, gives one idea and ends with one next step. A has feeling but says nothing and asks for nothing.',
            },
            {
              do: 'Choose the metric to check afterward',
              ask: 'Which result tells the bakery most about whether B worked?',
              replies: ['Likes on the photo', 'Loaves reserved by Saturday', 'Followers gained overall'],
              right: 1,
              why: 'Reserved loaves are the goal of the post. Likes and follower counts feel good but may never turn into sales. Those are vanity metrics.',
            },
          ],
          record: 'In your own words: what made the stronger post easy to read in two seconds?',
          after: 'Fast to read, one idea, one ask. That is most of the craft.',
        },
      },
      {
        say: 'A word about honesty, because it protects you. In the U.S., if someone is paid or given free product to post, that link must be clearly disclosed.',
        board: {
          title: 'Honest content (U.S., FTC)',
          lines: [
            'Paid or free product? Say so near the post: #ad',
            'Never write or buy fake reviews; the FTC bans them',
            'Do not claim results you cannot show',
            'Trust is slow to build and quick to lose',
          ],
        },
      },
      { say: 'Platforms have their own tags for paid partnerships too. Use them. Check the FTC’s plain-language guide for current details.' },
      {
        check: {
          ask: 'A company sends a creator free shoes. She posts a glowing review with no mention of it. What is wrong?',
          replies: [
            'Nothing, since she liked them',
            'The free product is a connection she should have disclosed',
            'The review should have been longer',
          ],
          right: 1,
          why: 'Readers should know about a free product or a payment, because it may shape the opinion. In the U.S. that connection needs a clear disclosure.',
        },
      },
      { say: 'Keep your voice the same everywhere: the same warmth, the same plain words. People should know it is you before they see the name.' },
      { say: 'One idea can work in many places. A how-to video can become a blog post, three social posts and a line in your email. That is repurposing.' },
      {
        code: {
          title: 'Write a post',
          kind: 'write',
          prompt: 'Write a short social post for a neighborhood bike repair shop. Open with a hook, give one useful tip, and end with one call to action. Plain words, no hype.',
          starter: 'We are the best bike shop in town!!! Come to us for amazing bike repairs.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'About 25 to 90 words', words: [25, 90] },
            { name: 'Stays on bikes', uses: 'bike|tire|chain|brake|ride|pedal', flags: 'i' },
            { name: 'Ends with a clear ask (come, bring, book, call…)', uses: '\\b(bring|come|book|call|text|visit|stop by|sign up|reserve)\\b', flags: 'i' },
            { name: 'No shouting with repeated marks', lacks: '!!' },
            { name: 'No empty hype words', lacks: 'best in|amazing|incredible|unbelievable|world-class|game.?chang', flags: 'i' },
          ],
          hints: [
            'Open with a question a rider might really ask, such as one about a squeak, a flat or a slow ride.',
            'Give one thing a rider can do today. Then end with a single ask: bring it in, book a time, or call.',
          ],
          solution: 'Is your chain squeaking? A few drops of bike lube on a clean chain quiets most squeaks. Wipe off the extra so dirt does not stick. Bring your bike by Saturday and we will check the brakes for free.',
          review: 'Does the first line make a rider want to read on? Is there exactly one useful tip a rider could use today? Is there one clear ask? Is it free of empty praise?',
          after: 'Hook, one useful thing, one ask. Run it, and check how many people took the ask.',
        },
      },
      { say: 'Consistency beats bursts. A modest post every week for a year does more than a flurry of twenty posts and then silence.' },
      {
        say: 'Last: measure what matters. Pick the number that matches the post’s goal. Compare it with the cost, and use the CAC you learned.',
        board: {
          title: 'Judging content',
          lines: [
            'Vanity: likes, views, followers',
            'Useful: signups, replies, reservations, sales',
            'Ask: did the post move people toward the goal?',
            'Keep what works. Cut what does not.',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a post that gives something useful first better than one that only asks for a sale?',
          look: ['trust', 'useful', 'ask', 'return'],
          model: 'Useful content earns trust and a reason to come back, so people give attention freely. A post that only asks for a sale has to buy attention, and it gives people no reason to listen.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Content earns attention by giving something first: an answer, a laugh or a story. Start from the questions real customers ask.',
      'A good post has a hook, one useful piece of value and one call to action. One post carries one idea.',
      'In the U.S., a paid or gifted post must clearly disclose the connection, and fake reviews are banned.',
      'Judge content by the result tied to its goal, such as signups or sales, not by likes alone.',
    ],
    words: [
      { term: 'content marketing', means: 'giving people something useful or interesting so they come to you' },
      { term: 'hook', means: 'the opening line or image that makes a person stop and read on' },
      { term: 'call to action', means: 'one clear thing you ask the person to do next' },
      { term: 'vanity metric', means: 'a number that looks good, like likes, but does not show real results' },
      { term: 'repurposing', means: 'turning one piece of content into several formats for different channels' },
      { term: 'disclosure', means: 'a clear statement that a post is paid or that the poster got something free' },
    ],
    homework: {
      deed: 'Write three post ideas from real customer questions',
      how: 'Pick a business you know, or your own. List three questions people really ask it. For each, write a hook line, one useful point and one ask. Then decide which one real number, such as signups or replies, would show whether it worked.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A person in a hurry types "plumber near me burst pipe" into a search box. Which feature of search matters most here?',
    replies: [
      'Intent: they are looking now and ready to act',
      'Reach: millions of people see every ad',
      'Cost: search is always free',
      'Mood: they are relaxed and open to ideas',
    ],
    right: 0,
    why: 'Search catches people with a need right now. That intent is why a plumber should be there. Reach, price and mood are not what a burst pipe is about.',
  },
  {
    ask: 'Under the U.S. law for marketing email (CAN-SPAM), which is required?',
    replies: [
      'A subscriber’s written permission before every email',
      'Sending only at night',
      'A different sender name in each email',
      'An honest subject line and a working unsubscribe link',
    ],
    right: 3,
    why: 'CAN-SPAM asks for honest sender and subject lines, a real postal address and an easy unsubscribe honored within 10 business days. It does not ask for a signature each time.',
  },
  {
    ask: 'A funnel: 5,000 visit, 1,000 view a product, 200 add to cart, 100 buy. What is the overall conversion rate?',
    replies: ['50%', '20%', '10%', '2%'],
    right: 3,
    why: 'Overall rate is buyers over visitors: 100 ÷ 5,000 = 2%. The 50% figure is the last step only; the others are step rates.',
  },
  {
    ask: 'Many shoppers leave at the shipping step in checkout. Which change is the best FIRST test?',
    replies: [
      'Redesign the entire site',
      'Add a larger product photo',
      'Show the shipping cost earlier, on the product page',
      'Raise the product price',
    ],
    right: 2,
    why: 'The leak is a surprise cost, so remove the surprise. One change keeps the result readable. A redesign would change everything and teach nothing.',
  },
  {
    ask: 'You spend $900 on ads and $300 on tools for a month and win 24 new customers. What is the CAC?',
    replies: ['$37.50', '$50', '$12.50', '$1,200'],
    right: 1,
    why: 'CAC counts all acquisition costs: 900 + 300 = $1,200. Divided by 24 new customers, that is $50. Leaving out the tools gives $37.50, which flatters you.',
  },
  {
    ask: 'Ad spend $2,000 brings $6,000 in revenue. The product margin is 30%. What is the ROI on the ads?',
    replies: ['−10%', '0%', '+10%', '+200%'],
    right: 0,
    why: 'Gross profit = 30% of $6,000 = $1,800. Against $2,000 spent, ROI = (1,800 − 2,000) ÷ 2,000 = −10%. The ROAS of 3.0 looks strong but hides a loss.',
  },
  {
    ask: 'In an A/B test of two subject lines, A had 12 of 40 opens and B 18 of 40. What is the fair conclusion?',
    replies: [
      'B won, so switch now',
      'A won, since it started first',
      'The sample is too small; keep the test running',
      'Tests with fewer than 100 people are always wrong',
    ],
    right: 2,
    why: 'With only 40 people each, a few opens either way would change the picture. Keep running until the planned sample size is reached. Small is not always wrong, but it is not conclusive.',
  },
  {
    ask: 'A page with a new headline AND a new button color beat the old page. What can you say?',
    replies: [
      'The headline caused the win',
      'The button caused the win',
      'The new combination won, but you do not know which change mattered',
      'Both changes helped equally',
    ],
    right: 2,
    why: 'Two changes at once cannot be separated. To learn which one worked, change one thing at a time.',
  },
  {
    ask: 'Which opening for a post is the strongest hook for a bakery?',
    replies: [
      'We are thrilled to announce news',
      'Our bakery has been open for years',
      'Check out our latest post',
      'Why does fresh sourdough crackle as it cools?',
    ],
    right: 3,
    why: 'A specific, curious question promises something worth reading. The others say nothing a person wants. A hook gives a reason to keep looking.',
  },
  {
    ask: 'A creator posts about a skincare brand that paid her. In the U.S., what should the post do?',
    replies: [
      'Hide the payment so the review feels real',
      'Disclose the paid link clearly, near the post',
      'Mention it only in her profile',
      'Say nothing if she truly likes the product',
    ],
    right: 1,
    why: 'The FTC expects a clear disclosure of paid or gifted connections near the endorsement. Liking the product does not remove that need.',
  },
];
