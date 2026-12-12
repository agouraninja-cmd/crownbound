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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'mkt303-5',
    title: 'Reading a funnel on real numbers',
    minutes: 14,
    goals: [
      'Split a funnel by segment and compare the step rates',
      'Size what a fix is worth before you build it',
      'Check your own funnel arithmetic for common mistakes',
    ],
    steps: [
      {
        say: 'Unit one gave you the tools. Now we use them on messy numbers, the kind a shop owner really hands you. Today: reading a funnel.',
        board: {
          title: 'MKT 303 · Lesson 5: Funnels, practiced',
          lines: [
            'Split the funnel by segment',
            'Compare to a baseline, not to nothing',
            'Size the prize before you build the fix',
            'Check your own arithmetic',
          ],
        },
      },
      { say: 'A single funnel for the whole site is an average. Averages hide stories. The first move is to split the same funnel by who the visitors are.' },
      {
        say: 'Here is a candle shop for one month, split by device. Read it across before you read it down.',
        board: {
          title: 'Candle shop, one month',
          lines: [
            'Phone: 6,000 visits · 300 carts · 60 buys',
            'Computer: 4,000 visits · 400 carts · 120 buys',
            'Phone: 5% reach a cart; 20% of carts buy',
            'Computer: 10% reach a cart; 30% of carts buy',
            'Both together: 180 of 10,000 = 1.8%',
          ],
        },
      },
      { say: 'The blended rate says 1.8%. Looks fine. But the phone rate is 1.0%, and the computer rate is 3.0%. The average hid a three-to-one gap.' },
      {
        check: {
          ask: 'Using the board, where does the phone fall furthest behind the computer?',
          replies: [
            'Visit to cart: phone 5%, computer 10%',
            'Cart to buy: phone 20%, computer 30%',
            'They are equal at both steps',
          ],
          right: 0,
          why: 'At visit to cart the phone converts at half the computer rate. At cart to buy it converts at two thirds. The earlier gap is the bigger one.',
        },
      },
      { say: 'First common mistake: blaming the biggest drop. The top of every funnel drops most, because most visitors are just looking.' },
      { say: 'A baseline can be another segment, like the computer here, or last month. Without one to compare to, any number can look bad or good.' },
      {
        say: 'Now size the prize. Ask: if the weak segment matched the strong one at this step, what would it be worth in buyers?',
        board: {
          title: 'Sizing the prize',
          lines: [
            'Phone visits: 6,000',
            'At 10% to a cart: 600 carts (now 300)',
            'At 20% of carts buying: 120 buys (now 60)',
            'Prize: 60 more buyers a month',
          ],
        },
      },
      {
        solve: {
          title: 'What the fix could be worth',
          prompt: 'Phone shoppers average $30 an order. If the phone matched the computer at visit to cart (10%) with 20% of carts still buying, how much more revenue a month?',
          answer: 1800,
          tolerance: 1,
          unit: 'dollars a month',
          accept: ['$1,800'],
          hints: [
            'First find the extra buyers: 6,000 × 0.10 × 0.20 gives the new total. The old total was 60.',
            'That is 120 − 60 = 60 more buyers. Multiply by $30.',
          ],
          solution: '6,000 × 0.10 = 600 carts. 600 × 0.20 = 120 buyers, up from 60. That is 60 more. 60 × $30 = $1,800 a month.',
          after: 'Now you can tell the owner what a fix is worth, and whether it deserves a week of work.',
        },
      },
      { say: 'Always ask of a number: compared to what? "Phones convert at 1%" means little. "Phones convert at a third of computers" tells you where to look.' },
      {
        check: {
          ask: 'A segment of 30 visitors has 3 buyers, a 10% rate. The site average is 2%. What is the sensible reading?',
          replies: [
            'The segment is five times better; spend more on it',
            'The group is too small to trust; watch it as it grows',
            'The average must be wrong',
          ],
          right: 1,
          why: 'Three buyers is a handful. One more or one fewer moves the rate a lot. Let the segment grow before acting on it.',
        },
      },
      { say: 'Second mistake: reading a rate from a tiny group. If a segment has forty visitors, two buyers is 5% and three is 7.5%. That is luck, not a trend.' },
      { say: 'A decent habit: do not act on a segment until it has at least a few hundred visitors, or wait until it does. The exact number depends on the stakes.' },
      {
        board: {
          title: 'Check your own work',
          lines: [
            'Multiply the step rates: it must equal the overall rate',
            'Segments must add up to the whole site',
            'A step rate above 100% means the wrong base',
            'Say each rate out loud: "x of y"',
          ],
        },
        say: 'Before you show anyone a funnel, run these checks. They catch most mistakes in under a minute.',
      },
      {
        lab: {
          title: 'Where does the traffic leak?',
          at: 0,
          intro: 'Come to the demonstration table. I have a month of data for a tutoring site, split by where visitors came from. We will find the real problem.',
          steps: [
            {
              do: 'Read the search row',
              see: 'Search: 2,000 visits, 200 started the booking form, 80 booked. That is 10% starting and 40% of those booking.',
            },
            {
              do: 'Read the social row',
              see: 'Social: 5,000 visits, 150 started the form, 60 booked. That is 3% starting and 40% of those booking.',
            },
            {
              do: 'Compare the two',
              ask: 'Both sources book 40% of those who start. What is the real difference?',
              replies: [
                'Social visitors rarely start the form: 3% against 10%',
                'Social visitors quit halfway through the form',
                'Search visitors like the tutors better',
              ],
              right: 0,
              why: 'The finishing rate is the same at 40%. The gap is at the start: 3% against 10%. The social visitors may be the wrong crowd, or the page does not speak to them.',
            },
            {
              do: 'Choose what to check next',
              ask: 'Which is the most useful next step?',
              replies: [
                'Look at what the social ad promised against what the page says',
                'Stop all social posting at once',
                'Rewrite the booking form',
              ],
              right: 0,
              why: 'The leak is at the start, so look at the promise and the page first. Stopping or rewriting the form acts without evidence.',
            },
          ],
          record: 'In your own words: why was the blended rate not enough to find this problem?',
          after: 'Splitting the numbers turned one vague worry into one clear question. That is the skill.',
        },
      },
      {
        solve: {
          title: 'Check the arithmetic',
          prompt: 'A signup funnel: 25% of visitors reach the form, 50% of those submit it, and 80% of those confirm their email. What percent of visitors end up confirmed?',
          answer: 10,
          unit: '%',
          accept: ['10%', '0.1'],
          hints: [
            'Multiply the three step rates: 0.25 × 0.50 × 0.80.',
            '0.25 × 0.50 = 0.125, and 0.125 × 0.80 = 0.10.',
          ],
          solution: '0.25 × 0.50 = 0.125. 0.125 × 0.80 = 0.10. So 10% of visitors end up confirmed.',
          after: 'The product of the step rates is the overall rate. If your numbers do not agree, something is miscounted.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why split a funnel by segment instead of reading one blended rate?',
          look: ['average', 'hide', 'segment', 'compare', 'baseline'],
          model: 'A blended rate averages different groups together and hides where the real trouble is. Splitting by segment lets you compare groups to each other and find which step is weak for whom.',
        },
      },
      { say: 'Next time we sit with a spreadsheet of costs and revenue. Remember: segment, baseline, size the prize, then check.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Split a funnel by segment, such as device or source. A blended rate can hide a gap of three to one.',
      'Compare each step to a baseline, such as another segment or last month. The biggest drop at the top is normal.',
      'Size the prize: extra buyers times the average order tells you whether a fix is worth the work.',
      'Check your work: step rates multiply to the overall rate, segments add to the whole, and tiny groups prove nothing.',
    ],
    words: [
      { term: 'segment', means: 'a group of visitors who share something, such as device or source' },
      { term: 'blended rate', means: 'one rate for everyone together, which can hide differences' },
      { term: 'baseline', means: 'the number you compare against, such as last month or another segment' },
      { term: 'step rate', means: 'the share of one step that moves on to the next step' },
      { term: 'prize', means: 'what a fix would be worth if it worked, in buyers or dollars' },
    ],
    homework: {
      deed: 'Split a funnel by two segments and find the weak step',
      how: '1. Get funnel numbers for something real: a friend’s shop, a club’s signup page or your own page. If you cannot get real ones, make up a realistic month for 5,000 visits.\n2. Make a small table with two segments, such as phone and computer, and four steps.\n3. Calculate each step rate for each segment.\n4. Circle the weakest step and size the prize in buyers.\n5. Write two sentences you would send the owner.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'mkt303-6',
    title: 'Break-even, lifetime value and payback',
    minutes: 14,
    goals: [
      'Find the ROAS a campaign needs just to break even',
      'Estimate what a customer is worth over time',
      'Spot the cost and revenue mistakes that flatter a campaign',
    ],
    steps: [
      {
        say: 'You can calculate CAC and ROI already. Today we ask the harder question: is this campaign allowed to keep spending? That needs break-even.',
        board: {
          title: 'MKT 303 · Lesson 6: Is it worth it?',
          lines: [
            'Break-even ROAS = 1 ÷ margin',
            'Lifetime value: what a customer brings over time',
            'Payback: how soon the profit repays the cost',
            'The mistakes that flatter a campaign',
          ],
        },
      },
      { say: 'ROAS is revenue divided by ad spend. But revenue is not profit. How much ROAS you need depends on how much of each sale you keep.' },
      {
        say: 'If you keep 40 cents of each dollar after the product costs, every ad dollar must bring back 2.5 dollars of revenue just to cover itself.',
        board: {
          title: 'Break-even ROAS',
          lines: [
            'Margin 40%  →  1 ÷ 0.40 = 2.5',
            'Margin 25%  →  1 ÷ 0.25 = 4.0',
            'Below it: the ads lose money',
            'Above it: the ads make money on the first sale',
          ],
        },
      },
      {
        solve: {
          title: 'Break-even for a thin margin',
          prompt: 'A shop keeps 25% of each sale as gross profit after product costs. What ROAS do its ads need just to break even?',
          answer: 4,
          accept: ['4.0', '4x'],
          hints: [
            'Break-even ROAS is 1 divided by the margin written as a decimal.',
            '25% is 0.25, and 1 ÷ 0.25 is 4.',
          ],
          solution: 'Margin 25% = 0.25. 1 ÷ 0.25 = 4. Each ad dollar must bring $4 of revenue to repay itself.',
          after: 'A ROAS of three feels great, but for this shop it loses money on every sale.',
        },
      },
      { say: 'But many customers buy more than once. If you judge only the first order, you may kill a campaign that is secretly paying off.' },
      {
        say: 'Lifetime value, in its simplest form: average order, times how many orders a customer places, times your margin. That is profit, not revenue.',
        board: {
          title: 'Simple lifetime value (profit)',
          lines: [
            'Average order: $40',
            'Orders per customer over their life: 2.5',
            'Margin: 40%',
            '40 × 2.5 × 0.40 = $40 of profit per customer',
          ],
        },
      },
      { say: 'Why include repeat orders at all? Because customers who return make the first sale\u2019s cost cheap. A coffee roaster lives on the second bag.' },
      { say: 'Use the orders per customer you have actually seen, from your own history. Do not hope. A new business can use a cautious guess and mark it as one.' },
      {
        check: {
          ask: 'A customer gives $40 of lifetime profit and costs $50 to win. What does that mean?',
          replies: [
            'The campaign makes $10 on each customer',
            'Each customer loses $10, so the campaign costs more than it earns',
            'Lifetime value must be wrong',
          ],
          right: 1,
          why: 'Profit over time ($40) is below the cost to win them ($50), so each customer loses $10. Fix the cost, the margin or the repeat rate before spending more.',
        },
      },
      {
        solve: {
          title: 'Lifetime profit of a customer',
          prompt: 'Average order $60. Customers order 2 times over their life. Margin is 50%. What is the lifetime profit per customer?',
          answer: 60,
          unit: 'dollars',
          accept: ['$60'],
          hints: [
            'Multiply: average order × orders per customer × margin.',
            '60 × 2 = 120 of revenue, and half of it is profit.',
          ],
          solution: '60 × 2 = $120 of revenue. 120 × 0.50 = $60 of profit per customer.',
          after: 'If that customer cost $45 to win, each one leaves $15, so the campaign is healthy.',
        },
      },
      { say: 'Ask of every campaign: what is the margin, how often do they return, and how long can we wait to be repaid? Those three questions rule most decisions.' },
      { say: 'Payback is the other half. A customer may repay their cost slowly. A business with little cash cannot wait twelve months for a campaign to return.' },
      {
        say: 'Now the mistakes. These flatter a campaign more than any others, and I have made all of them.',
        board: {
          title: 'Mistakes that flatter',
          lines: [
            'Counting revenue as profit',
            'Leaving out tools, creative and your own time from CAC',
            'Counting refunds and returns as sales',
            'Counting repeat buyers as new customers',
          ],
        },
      },
      { say: 'None of these is dishonest on purpose. They creep in when people are excited. A careful marketer checks each one before a number leaves the room.' },
      { say: 'A fourth is subtle: a blended CAC mixes ad-won customers with those who found you through friends. Look at the paid CAC alone to judge the ads.' },
      {
        check: {
          ask: 'A shop wins 100 new customers in a month. 40 came from ads, 60 by word of mouth. Ads cost $2,000. What is the paid CAC?',
          replies: ['$20', '$50', '$33', '$2,000'],
          right: 1,
          why: 'Only 40 customers came from the ads, so $2,000 ÷ 40 = $50. Dividing by all 100 gives $20, which credits the ads with customers they did not win.',
        },
      },
      {
        lab: {
          title: 'Should this campaign keep running?',
          at: 0,
          intro: 'Come to the demonstration table. A tea company wants to know if its ads should get more money. Here are its numbers.',
          steps: [
            {
              do: 'Read the numbers',
              see: 'Last month: ads $1,500 and tools $300. New customers won by ads: 30. Average first order $45. Margin 40%. Typical customer orders 3 times in all.',
            },
            {
              do: 'Work out the CAC',
              ask: 'What is the CAC?',
              replies: ['$50', '$60', '$40'],
              right: 1,
              why: 'Count all acquisition costs: 1,500 + 300 = $1,800. Divide by 30 new customers to get $60. Leaving out the tools gives $50, which flatters the ads.',
            },
            {
              do: 'Work out the lifetime profit',
              ask: 'What is the lifetime profit per customer?',
              replies: ['$54', '$18', '$135'],
              right: 0,
              why: '45 × 3 = $135 of revenue. At a 40% margin that is $54 of profit. The $135 figure is revenue, which is not profit.',
            },
            {
              do: 'Judge the campaign',
              ask: 'What is the best call?',
              replies: [
                'Keep it running but find a way to cut CAC or raise repeat orders',
                'Double the budget at once',
                'Stop it, since the first order does not repay the cost',
              ],
              right: 0,
              why: 'Lifetime profit ($54) is just under the CAC ($60), so each customer loses $6. It is close, so work on cost and repeat orders before spending more. Doubling a losing campaign doubles the loss.',
            },
          ],
          record: 'In your own words: which number changed the answer most, the CAC or the lifetime value?',
          after: 'The decision came from three numbers and a little arithmetic. That is how marketers earn their budgets.',
        },
      },
      {
        note: {
          prompt: 'Think of one product you buy again and again. Roughly how many times a year? What would that be worth to the seller over three years?',
          example: 'I buy coffee beans every three weeks, so about 17 bags a year, or around 50 over three years.',
        },
      },
      { say: 'Next time we test more carefully. Today, remember three numbers: break-even ROAS, lifetime profit and the true CAC.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Break-even ROAS is 1 divided by your margin. At a 25% margin the ads need a ROAS of 4 just to cover themselves.',
      'Simple lifetime profit is average order times orders per customer times margin. Compare it to CAC.',
      'Payback matters: a campaign that repays slowly can still sink a business with little cash.',
      'Do not flatter a campaign: use profit not revenue, count every cost, and keep repeat buyers and word of mouth out of the paid CAC.',
    ],
    words: [
      { term: 'break-even ROAS', means: 'the ROAS at which ads just repay themselves: 1 ÷ margin' },
      { term: 'margin', means: 'the share of each sale you keep after the cost of the product' },
      { term: 'lifetime value', means: 'the profit a customer brings over all the time they buy from you' },
      { term: 'payback period', means: 'how long it takes a customer’s profit to repay what it cost to win them' },
      { term: 'blended CAC', means: 'cost divided by all new customers, whatever brought them in' },
      { term: 'paid CAC', means: 'ad cost divided only by the customers the ads won' },
    ],
    homework: {
      deed: 'Work out break-even and lifetime value for a real product',
      how: '1. Choose a product or service you know the price of, such as a haircut, a meal at a local cafe or a subscription.\n2. Estimate the margin: what share of the price the seller keeps. A guess marked as a guess is fine.\n3. Calculate the break-even ROAS.\n4. Estimate how many times a typical customer buys in a year and work out the lifetime profit over one year.\n5. Write one sentence on how much the seller could afford to pay to win one customer.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'mkt303-7',
    title: 'Running an A/B test the careful way',
    minutes: 14,
    goals: [
      'Plan a test before it starts: one change, one metric, a stop point',
      'Calculate relative lift and say when a result is too thin to trust',
      'Name the mistakes that make a test result misleading',
    ],
    steps: [
      {
        say: 'In unit one you learned what an A/B test is. Today you learn to run one without fooling yourself, which is the hard part.',
        board: {
          title: 'MKT 303 · Lesson 7: Careful tests',
          lines: [
            'Plan first: one change, one metric',
            'Decide the sample size before you start',
            'Do not peek and stop early',
            'Write down what you learned',
          ],
        },
      },
      { say: 'The danger is not bad math. The danger is that you want one version to win, and noise is very good at handing you a winner.' },
      {
        say: 'So you write the plan before the test begins. A plan that fits on four lines is enough, and a team that writes it down fools itself far less.',
        board: {
          title: 'The test plan',
          lines: [
            'Change: what is different, and only that',
            'Metric: the one number that decides',
            'Size: how many visitors or sends, set now',
            'Run: whole weeks, started together',
          ],
        },
      },
      { say: 'Write down, too, what you will do with either result. If you would ship B only if it wins by a clear margin, say so now, not afterward.' },
      { say: 'Whole weeks, because people behave differently on a Monday and a Saturday. A test that runs Thursday to Sunday sees only half a week.' },
      { say: 'Both versions run at the same time, to random halves of the audience. Never run A last week and B this week. The week itself changed.' },
      {
        check: {
          ask: 'A team shows the old page last week and the new page this week, then compares sales. What is wrong?',
          replies: [
            'Nothing, since the pages are different',
            'The weeks differ, so the page may not be the cause',
            'The test ran too long',
          ],
          right: 1,
          why: 'Anything about the week could change sales: a holiday, the weather, an ad. Showing both versions at once to random halves removes that.',
        },
      },
      {
        say: 'Now the result. Compare the rates, then the relative lift. Relative lift is the gain as a share of where you started.',
        board: {
          title: 'Relative lift',
          lines: [
            'Version A: 4.0%    Version B: 5.0%',
            'Gain: 1.0 percentage point',
            '1.0 ÷ 4.0 = 25% relative lift',
            'Say which one you mean: "25% better" or "1 point"',
          ],
        },
      },
      {
        solve: {
          title: 'Relative lift',
          prompt: 'Version A converts at 2.0% and version B at 2.5%. What is the relative lift of B over A, in percent?',
          answer: 25,
          unit: '%',
          accept: ['25%', '0.25'],
          hints: [
            'Subtract to get the gain in points, then divide by the starting rate.',
            '2.5 − 2.0 = 0.5, and 0.5 ÷ 2.0 = 0.25.',
          ],
          solution: '2.5 − 2.0 = 0.5 points. 0.5 ÷ 2.0 = 0.25, so B is 25% better than A.',
          after: 'A 25% lift sounds huge. Whether it is real depends on how many people were in the test.',
        },
      },
      {
        check: {
          ask: 'Version A has 10 buyers and B has 12 from equal audiences. B is "20% better". What is the honest reading?',
          replies: [
            'B is clearly better; switch now',
            'Two buyers is within luck; keep running',
            'A is better because it has fewer',
          ],
          right: 1,
          why: 'With so few buyers, a lucky couple of people could produce the gap. Wait for a bigger sample before trusting a lift.',
        },
      },
      { say: 'Here is the trouble. If A had 10 buyers and B had 12, B is "20% better". But two people either way would erase it. That is noise.' },
      { say: 'A common rule of thumb is to wait for at least a hundred conversions on each version before trusting a result. It is a guide, not a law.' },
      { say: 'It also helps to name the smallest lift worth acting on. If a 2% gain would not change your decision, do not wait weeks to detect it.' },
      { say: 'Online calculators work out the sample size you need from your current rate and the smallest lift you care about. Use one before you start.' },
      {
        say: 'The second great mistake is peeking. If you check every morning and stop when B pulls ahead, you will often stop on a lucky streak.',
        board: {
          title: 'Mistakes that fool a team',
          lines: [
            'Stopping early on a lucky lead',
            'Changing two things at once',
            'Testing a tiny change on a small crowd',
            'Running during an odd week, like a sale',
            'Hunting through many numbers for any winner',
          ],
        },
      },
      {
        lab: {
          title: 'Judge three test results',
          at: 0,
          intro: 'Come to the demonstration table. I have three finished tests on cards. For each, we decide what it really shows.',
          steps: [
            {
              do: 'Read card one',
              see: 'Email subject lines. A got 12 buys from 300 sends. B got 15 from 300. The tester wants to switch to B today.',
            },
            {
              do: 'Judge card one',
              ask: 'What is the fair verdict?',
              replies: [
                'Too few buys to tell; keep testing',
                'B won by 25%, so switch',
                'A won because it was first',
              ],
              right: 0,
              why: 'Three buyers of difference on groups this small could easily be luck. Keep running until the planned sample is reached.',
            },
            {
              do: 'Read card two',
              see: 'Landing pages, run two full weeks to the planned size. A: 100 buys from 5,000 visits (2.0%). B: 150 buys from 5,000 (3.0%). Both ran at once, one change only.',
            },
            {
              do: 'Judge card two',
              ask: 'What is the fair verdict?',
              replies: [
                'Too close to call',
                'B is very likely better; roll it out and keep watching',
                'The test is invalid because it was long',
              ],
              right: 1,
              why: 'The test was planned, fair and big enough: 50 more buyers out of 5,000 each is hard to explain by luck. Roll it out and keep an eye on the real numbers.',
            },
            {
              do: 'Read card three',
              see: 'Headline test. By Tuesday B led 3.2% to 2.4%, so the tester stopped it. The planned run was two weeks.',
            },
            {
              do: 'Judge card three',
              ask: 'What went wrong?',
              replies: [
                'Nothing; B was clearly ahead',
                'The tester peeked and stopped early on a lead that could fade',
                'Headlines cannot be tested',
              ],
              right: 1,
              why: 'A lead after two days often shrinks. The plan said two weeks, so the test should have run for two weeks. Stopping on a lead breaks the plan.',
            },
          ],
          record: 'In your own words: what made card two trustworthy and the other two not?',
          after: 'A test is only as good as its plan. The plan is what makes the result worth believing.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is stopping a test early when one version pulls ahead a mistake?',
          look: ['lucky', 'noise', 'plan', 'sample', 'fade'],
          model: 'Early leads are often luck and can shrink as more people join the test. Stopping when one version is ahead picks a lucky moment. Decide the sample size first and run to it.',
        },
      },
      { say: 'Next, the real tools of the job. Remember: a test is a plan first and a result second.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Plan before you start: one change, one deciding metric, a sample size and whole weeks, with both versions running at the same time.',
      'Relative lift is the gain divided by the starting rate. 2.0% to 2.5% is a 25% lift, but only if the sample is big enough to believe.',
      'A common rule of thumb is at least a hundred conversions per version before trusting a result.',
      'Do not peek and stop early, change two things at once or hunt for any winner. Write down what you learned either way.',
    ],
    words: [
      { term: 'hypothesis', means: 'a clear guess to test, such as "a shorter subject line will get more clicks"' },
      { term: 'relative lift', means: 'the gain as a share of the starting rate' },
      { term: 'peeking', means: 'checking a test early and stopping when one version leads' },
      { term: 'noise', means: 'random differences that look like a result but are only luck' },
      { term: 'control', means: 'the current version that a new one is tested against' },
    ],
    homework: {
      deed: 'Write a test plan for something you can really change',
      how: '1. Pick a real thing you could test: a subject line, a post, a flyer or a profile photo.\n2. Write the four-line plan: the one change, the one metric, how many people it needs to reach and how long it will run.\n3. Say how you will split the audience fairly.\n4. Write one thing that could make the result misleading and how you will avoid it.\n5. If you can, run it in a small way, and write down what happened.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'mkt303-8',
    title: 'Writing copy that gets read and clicked',
    minutes: 14,
    goals: [
      'Write a specific subject line and opening for a real offer',
      'Fit a search ad into its length limits and keep it honest',
      'Check that an ad and its page make the same promise',
    ],
    steps: [
      {
        say: 'Last unit you learned hook, value and ask. Today we practice on the places where words are cramped: subject lines, ads and buttons.',
        board: {
          title: 'MKT 303 · Lesson 8: Tight copy',
          lines: [
            'Be specific: who, what, when, how much',
            'Fit the space; keep every word working',
            'Promise only what the page delivers',
            'Test one line against another',
          ],
        },
      },
      { say: 'I once wrote forty subject lines for a coffee roaster in one afternoon. Thirty-eight were bad. The two good ones came from writing the bad ones.' },
      { say: 'Short copy is harder than long copy. There is no room to warm up. Every word must either help a person decide or go.' },
      { say: 'Specific beats clever. "Sale this weekend" says nothing. "20% off bike helmets, Saturday and Sunday" tells a person if it concerns them.' },
      {
        say: 'Look at three subject lines for the same bakery. Ask of each: would I know what is inside before I open it?',
        board: {
          title: 'Three subject lines',
          lines: [
            '"Big news inside!"',
            '"Our newsletter, issue 12"',
            '"Fresh sourdough every Friday at 7 AM"',
            'Which one tells you what is inside?',
          ],
        },
      },
      {
        check: {
          ask: 'Which subject line is the strongest for the bakery?',
          replies: [
            'Big news inside!',
            'Our newsletter, issue 12',
            'Fresh sourdough every Friday at 7 AM',
          ],
          right: 2,
          why: 'It is specific: what, when and how often. The first is a vague tease. The second names the container, not the contents.',
        },
      },
      {
        say: 'A short test of your own copy: read it as a stranger who has never heard of you, and ask what you want me to do. If you cannot tell, rewrite.',
        board: {
          title: 'The stranger test',
          lines: [
            'Read it cold, as if you had never heard of the business',
            'Can you say what is offered?',
            'Can you say what to do next?',
            'If not, cut the clever part and be plain',
          ],
        },
      },
      { say: 'Be honest, too. A subject line that promises more than the email gives wins one open and loses the reader for good, and unsubscribes follow.' },
      {
        say: 'A search ad lives in a tight box. In Google Ads, each headline of a responsive search ad is at most thirty characters, and a description ninety.',
        board: {
          title: 'A search ad, in its box',
          lines: [
            'Headline: up to 30 characters',
            'Description: up to 90 characters',
            'Use the words the searcher typed',
            'Add one real detail: price, hours or place',
          ],
        },
      },
      { say: 'The platforms show some headlines and not others, so each must make sense alone. Write a few that stand by themselves, then let the system mix them.' },
      { say: 'Count characters, spaces included. "Emergency Plumber, Open 24 Hours" is thirty-two and will not fit. "24-Hour Emergency Plumber" is twenty-five.' },
      {
        check: {
          ask: 'A headline limit is 30 characters. Which headline fits?',
          replies: [
            'Same-Day Furnace Repair in Dayton',
            'Furnace Repair Today',
            'Affordable Furnace Repair You Can Trust',
          ],
          right: 1,
          why: '"Furnace Repair Today" is 20 characters. The first is 33 and the last is 39, so both are cut off.',
        },
      },
      { say: 'Match the ad to the page. If the ad says "free brake check", the page must say it above the fold, in the same words, or the paid click is lost.' },
      {
        lab: {
          title: 'Which mock-up reads at a glance?',
          at: 1,
          intro: 'Come to the mock-up wall. Imogen has pinned up two landing pages for the same ad. We will judge them the way a shopper does, in a few seconds.',
          steps: [
            {
              do: 'Look at the ad',
              see: 'The ad says: "Free brake check this Saturday, 9 to noon. Rivet Bikes." That is the promise the page must keep.',
            },
            {
              do: 'Glance at mock-up one for five seconds',
              see: 'A big photo of a shop front, a menu with six links, and a headline reading "Welcome to Rivet Bikes". The brake check is a small line near the bottom.',
            },
            {
              do: 'Glance at mock-up two for five seconds',
              see: 'A headline reading "Free brake check, this Saturday 9 to noon". Under it: the address, one button saying "Book a time", and a line: "Takes about ten minutes."',
            },
            {
              do: 'Pick the better page',
              ask: 'Which mock-up should the ad send people to?',
              replies: [
                'Mock-up two: it repeats the promise and asks for one action',
                'Mock-up one: it shows the whole shop',
                'Neither; skip the landing page',
              ],
              right: 0,
              why: 'The shopper clicked for the brake check. Mock-up two shows it at once, with a single clear button. Mock-up one makes them hunt for it.',
            },
          ],
          record: 'In your own words: what did the better page do in its first few seconds?',
          after: 'A page that keeps the ad’s promise holds the visitor. Words and layout work together.',
        },
      },
      { say: 'Now your turn at the writing desk. The offer is real-sounding and small, the way most of your work will be: an email subject line and its opening.' },
      {
        code: {
          title: 'Subject line and opening',
          kind: 'write',
          prompt: 'A bike shop gives free brake checks this Saturday from 9 to noon. Write a subject line, then a blank line, then a two-sentence email opening. Be specific and honest, with no exclamation marks.',
          starter: 'Amazing deals!!! Don’t miss out on our incredible sale',
          tests: [
            { name: 'Two parts: a subject line, then the opening', paragraphs: [2, 2] },
            { name: '25 to 70 words in all', words: [25, 70] },
            { name: 'Says the offer: brake', uses: 'brake', flags: 'i' },
            { name: 'Says when: Saturday', uses: 'Saturday', flags: 'i' },
            { name: 'Gives the hours: a 9', uses: '\\b9\\b' },
            { name: 'No exclamation marks', lacks: '!' },
          ],
          hints: [
            'First line: the subject. Press Enter twice, then write the opening in the next paragraph.',
            'Put the what and the when in the subject line itself: "Free brake checks this Saturday, 9 to noon".',
            'In the opening, say where to go, what happens and why it is useful, in two plain sentences.',
          ],
          solution: 'Free brake checks this Saturday, 9 to noon\n\nStop by Rivet Bikes this Saturday between 9 and noon and we will check your brakes at no charge. It takes about ten minutes, and you will know before the weekend ride whether your bike is safe to stop.',
          review: 'Look for a specific subject line (what and when), an honest opening with a reason to come, no hype words or exclamation marks.',
          after: 'A person could decide from that subject line alone. Specific copy respects their time.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why must an ad and its landing page make the same promise?',
          look: ['promise', 'match', 'lost', 'leave', 'trust'],
          model: 'The visitor clicked because of the ad’s promise. If the page does not repeat it, they feel lost or tricked and leave, and you paid for a click that did nothing.',
        },
      },
      { say: 'Next unit, we go on the job. Keep this habit: say it plainly, say it once, and keep the promise.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Specific beats clever: what, when and how much. A subject line should tell a person what is inside before they open it.',
      'In Google Ads a responsive search ad headline holds at most 30 characters and a description 90. Count spaces.',
      'Promise only what the page delivers, and repeat the ad’s words above the fold. A mismatch wastes the click.',
      'Test one line against another with the careful method from the last lesson, and keep what wins.',
    ],
    words: [
      { term: 'subject line', means: 'the one line of an email that a person sees before opening it' },
      { term: 'headline', means: 'the short title of an ad or a page, written to be read in a glance' },
      { term: 'above the fold', means: 'the part of a page seen without scrolling' },
      { term: 'responsive search ad', means: 'a Google ad built from several headlines and descriptions it mixes' },
      { term: 'message match', means: 'the ad and its page making the same promise in the same words' },
    ],
    homework: {
      deed: 'Write five subject lines and one ad for a real offer',
      how: '1. Pick a real offer: a local event, a shop’s special or your own project.\n2. Write five different subject lines for it. Make each specific.\n3. Circle the one you would send and say why in one sentence.\n4. Write one search-ad headline of 30 characters or fewer and a description of 90 or fewer. Count the characters.\n5. Show one subject line to two people and ask what they think is inside.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'mkt303-9',
    title: 'The weekly report your manager will read',
    minutes: 14,
    goals: [
      'Find sessions, key events and traffic sources in Google Analytics 4',
      'Compare this week to last week honestly',
      'Write a short report with a number, a reason and a next step',
    ],
    steps: [
      {
        say: 'Welcome to unit three. From here on we work the way marketers are paid to work. Our first case is the one you will meet in week one of any job.',
        board: {
          title: 'MKT 303 · Lesson 9: The weekly report',
          lines: [
            'The request: "How did the website do?"',
            'The tool: Google Analytics 4 and a spreadsheet',
            'The answer: a number, a reason, a next step',
          ],
        },
      },
      { say: 'Picture it. You work for Hearth and Crumb, a small bakery with an online ordering page. On Monday the owner leans over and asks how the website did.' },
      { say: 'She does not want a screenshot of a dashboard. She wants to know if things are better or worse, why, and what you will do about it.' },
      {
        say: 'The tool is Google Analytics 4, called GA4. It is free, and most businesses use it. It records visits to a site, and you read it in a browser.',
        board: {
          title: 'The words in GA4',
          lines: [
            'User: one person (counted by device)',
            'Session: one visit, from arrival to leaving',
            'Key event: an action you care about, like an order',
            '(Older guides call key events "conversions")',
          ],
        },
      },
      { say: 'To see where visitors came from, open Reports, Acquisition, then Traffic acquisition. It groups sessions by channel: search, social, email and more.' },
      {
        check: {
          ask: 'In GA4, what is a session?',
          replies: [
            'One visit to the site, from arrival until the person leaves',
            'One purchase',
            'One page of the site',
          ],
          right: 0,
          why: 'A session is a single visit, which may include several pages. A person who comes back tomorrow starts a new session.',
        },
      },
      { say: 'Practice with the free GA4 demo account that Google provides. It holds the data of a real online store, so you can click about without any risk.' },
      { say: 'Always pick two periods to compare: this week and last week, or this month and the same month last year. A single number cannot say better or worse.' },
      {
        say: 'Work the change out the same way each time. Subtract the old from the new, then divide by the old.',
        board: {
          title: 'Percent change',
          lines: [
            'Last week: 1,250 sessions',
            'This week: 1,500 sessions',
            'Change: 250, and 250 ÷ 1,250 = 20%',
            'Sessions rose 20%',
          ],
        },
      },
      {
        solve: {
          title: 'Percent change',
          prompt: 'Online orders last week: 80. This week: 92. By what percent did orders rise?',
          answer: 15,
          unit: '%',
          accept: ['15%', '0.15'],
          hints: [
            'Subtract the old number from the new, then divide by the old.',
            '92 − 80 = 12, and 12 ÷ 80 = 0.15.',
          ],
          solution: '92 − 80 = 12 more orders. 12 ÷ 80 = 0.15, which is a 15% rise.',
          after: 'Always divide by the old number. Dividing by the new one understates the change.',
        },
      },
      { say: 'Now be honest about it. If you pick the best days to show a gain, you are not reporting, you are advertising yourself. Use full, matching periods.' },
      { say: 'Say what you do not know, too. If a rise came the week of a holiday, say so. A manager trusts the person who reports the dull parts.' },
      {
        say: 'Last, the shape of the report itself. A short email beats a long deck. Three parts, and the number comes first.',
        board: {
          title: 'The weekly report, in three parts',
          lines: [
            '1. The number and the comparison',
            '2. The most likely reason, said plainly',
            '3. The next step, and when you will look again',
          ],
        },
      },
      {
        check: {
          ask: 'Which opening line is best for a weekly report?',
          replies: [
            'Here are some thoughts on the traffic data',
            'Online orders rose 15% this week, from 80 to 92',
            'Attached is a spreadsheet with many tabs',
          ],
          right: 1,
          why: 'It leads with the number and the comparison. The other two make the reader dig for the news.',
        },
      },
      { say: 'Also, do not paste anything private into a report: no customer names or emails. Totals and rates are all your manager needs.' },
      {
        code: {
          title: 'Write the Monday email',
          kind: 'write',
          prompt: 'Orders rose from 80 to 92 and most of the new visits came from the bakery’s email on Thursday. Write a short report email to the owner with the number, the reason and a next step.',
          starter: 'Here are some thoughts on the traffic data.',
          tests: [
            { name: 'Gives the numbers 80 and 92', uses: '80[\\s\\S]*92|92[\\s\\S]*80' },
            { name: 'Gives the change as a percent: 15', uses: '15\\s?(%|percent)' },
            { name: 'Names the likely reason: email', uses: 'email|newsletter', flags: 'i' },
            { name: 'Gives a next step', uses: 'next|will|plan', flags: 'i' },
            { name: '30 to 90 words', words: [30, 90] },
            { name: 'No vague opener', lacks: 'some thoughts', flags: 'i' },
          ],
          hints: [
            'Open with the number: orders rose from 80 to 92, which is 15%.',
            'Give the reason in one sentence, naming the Thursday email, and say it is the most likely cause, not a certainty.',
            'End with what you will do and when you will check again, such as sending another email next week.',
          ],
          solution: 'Online orders rose 15% this week, from 80 to 92. Most of the new visits came from Thursday’s email, so that is the most likely cause, though one week is a short sample.\n\nNext, I will send another email on Thursday with a similar offer and check whether orders rise again. I will report back next Monday.',
          review: 'Look for the number and comparison first, a reason stated with proper caution, and a clear next step. Short and plain.',
          after: 'An owner could read that in twenty seconds and know what to do. That is what a report is for.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why should a weekly report compare two periods instead of giving one number?',
          look: ['compare', 'better', 'worse', 'change', 'context'],
          model: 'One number cannot say whether things are better or worse. Comparing this week with last week, or the same month last year, shows the change and gives the number meaning.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'GA4 is Google’s free analytics tool. A session is one visit, and a key event is an action you care about, like an order.',
      'Find where visitors came from under Reports, Acquisition, Traffic acquisition. Use the free demo account to practice.',
      'Percent change is new minus old, divided by old. Compare matching periods and do not pick flattering days.',
      'A good weekly report leads with the number and comparison, gives the likely reason plainly, then the next step. Keep customers’ private details out.',
    ],
    words: [
      { term: 'GA4', means: 'Google Analytics 4: Google’s free tool that records visits to a website or app' },
      { term: 'session', means: 'one visit to a site, from arrival until the person leaves' },
      { term: 'key event', means: 'an action you mark as important, such as an order or a signup' },
      { term: 'traffic source', means: 'where a visit came from, such as search, social media or email' },
      { term: 'percent change', means: '(new − old) ÷ old, shown as a percent' },
    ],
    homework: {
      deed: 'Explore the GA4 demo account and write a mock weekly report',
      how: '1. Search for "Google Analytics demo account" and open Google’s help page about it. Follow its steps to open the demo data.\n2. In the demo, open Reports, then Acquisition, then Traffic acquisition. Pick two recent equal periods.\n3. Write down sessions for each period and work out the percent change.\n4. Note which channel brought the most sessions.\n5. Write a three-part email to an imaginary manager: the number, the likely reason, the next step.',
      link: 'https://support.google.com/analytics/answer/6367342',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'mkt303-10',
    title: 'Tracked links: UTM tags and credit',
    minutes: 14,
    goals: [
      'Build a link with UTM tags that tells analytics where a visit came from',
      'Keep tags tidy so reports are readable',
      'Explain why analytics can still be unsure which source deserves credit',
    ],
    steps: [
      {
        say: 'Today’s case. A yoga studio puts the same link on a flyer, an Instagram post and a newsletter, and a month later asks which one worked.',
        board: {
          title: 'MKT 303 · Lesson 10: Tracked links',
          lines: [
            'One link in three places: no way to tell',
            'UTM tags: a label on each link',
            'Tidy names make readable reports',
            'Credit is never perfectly certain',
          ],
        },
      },
      { say: 'Without labels, analytics sees only that people arrived. It may guess from the page they came from, but flyers, emails and apps often pass nothing.' },
      { say: 'The fix is a label you add to the link yourself. They are called UTM parameters, and they have been the standard way to tag a link for years.' },
      {
        say: 'A UTM link is a normal link with a question mark and three pieces of information tacked on. Each piece has a name and a value.',
        board: {
          title: 'A tagged link',
          lines: [
            'yogastudio.example/trial?',
            'utm_source=newsletter',
            '&utm_medium=email',
            '&utm_campaign=spring_trial',
            'Source = where. Medium = type. Campaign = which push.',
          ],
        },
      },
      { say: 'When someone clicks, the tags travel with the visit. GA4 files that visit under the source, the medium and the campaign you chose.' },
      {
        check: {
          ask: 'In a UTM link, which tag names the particular push, such as "spring_trial"?',
          replies: ['utm_source', 'utm_medium', 'utm_campaign'],
          right: 2,
          why: 'utm_campaign names the specific effort. utm_source says where the click lived, such as a newsletter, and utm_medium says the type, such as email.',
        },
      },
      {
        say: 'GA4 sorts visits into channels by its own rules. Use the common names, or your visits land in "Unassigned" or in the wrong bucket.',
        board: {
          title: 'Names that sort correctly',
          lines: [
            'Email: utm_medium=email',
            'Paid search: utm_medium=cpc',
            'Paid social: utm_medium=paid_social',
            'Organic social: utm_source=instagram, medium=social',
          ],
        },
      },
      { say: 'Be tidy. UTM values are case-sensitive, so "Email" and "email" count as two sources. Pick lowercase, no spaces, and keep the same names forever.' },
      { say: 'Keep a naming sheet: a spreadsheet with a row for each tagged link, its full address and the date it went out. Without one, names get messy fast.' },
      {
        solve: {
          title: 'The right medium',
          prompt: 'A tagged link goes in a newsletter. Which single word should utm_medium be, so GA4 files it under its Email channel?',
          answer: 'email',
          accept: ['Email'],
          hints: [
            'Think of the plainest word for the type of message.',
            'It is the same word as the channel: five letters.',
          ],
          solution: 'GA4 groups visits with a medium of "email" into its Email channel, so utm_medium=email is the standard choice.',
          after: 'Standard names let GA4 do the sorting for you. Invent a clever name and your report loses that.',
        },
      },
      {
        say: 'Here is the whole routine for a campaign. Do it in this order each time and tracking stops being a mystery.',
        board: {
          title: 'The tracking routine',
          lines: [
            '1. Choose the page the link points to',
            '2. Tag the link with source, medium, campaign',
            '3. Add it to the naming sheet',
            '4. Click it once to test',
            '5. Look for it in GA4 after a day',
          ],
        },
      },
      { say: 'Step five is the one people skip. A test click proves the tag works, and the report proves GA4 understood it. Check both before you trust the numbers.' },
      { say: 'A flyer can be tracked too. Put a tagged link in a QR code and each flyer location can have its own campaign tag. Test the code before you print.' },
      { say: 'One firm rule. Never put anything private in a tag: no names, no email addresses, nothing a person would not want in a web address.' },
      {
        lab: {
          title: 'Who gets the credit?',
          at: 0,
          intro: 'Come to the demonstration table. Three yoga trial signups are on cards, and each person saw more than one thing. We decide who gets the credit.',
          steps: [
            {
              do: 'Read signup one',
              see: 'Maya saw an Instagram post on Monday. On Thursday she clicked the newsletter link and signed up straight away.',
            },
            {
              do: 'Give credit by the last click',
              ask: 'Under "last click" credit, who gets signup one?',
              replies: ['The newsletter', 'Instagram', 'Neither'],
              right: 0,
              why: 'Last click gives all credit to the final source before the signup: the newsletter. Instagram introduced her, but last click does not count that.',
            },
            {
              do: 'Read signup two',
              see: 'Sam typed the studio’s web address into his browser and signed up. Earlier that week he had seen a flyer with no tagged link.',
            },
            {
              do: 'Read how GA4 files it',
              ask: 'Where will GA4 most likely file Sam’s signup?',
              replies: ['Under the flyer', 'Under Direct', 'Under paid search'],
              right: 1,
              why: 'Nothing told GA4 where he came from, so it files the visit as Direct. A tagged QR code on the flyer would have fixed that.',
            },
            {
              do: 'Choose what to say',
              ask: 'What is the honest way to report this to the owner?',
              replies: [
                'The tags show the last click; they do not prove nothing else helped',
                'The newsletter is the only thing that works',
                'Tracking is impossible, so skip it',
              ],
              right: 0,
              why: 'Tracking is good, not perfect. Report what the tags show and say what they cannot. Dropping tracking loses information you do have.',
            },
          ],
          record: 'In your own words: why can two sources both deserve some credit for one sale?',
          after: 'Tags tell you what the last click was. Judgment tells you what helped along the way. A good marketer uses both.',
        },
      },
      {
        check: {
          ask: 'A team writes utm_source=Newsletter in one link and utm_source=newsletter in another. What happens in the report?',
          replies: [
            'They merge into one source',
            'They show as two separate sources',
            'GA4 refuses to count either',
          ],
          right: 1,
          why: 'Values are case-sensitive, so the two spellings become two rows. Pick one style, such as all lowercase, and keep to it.',
        },
      },
      {
        note: {
          prompt: 'Write the three tags you would use for a link in your own club’s or business’s next newsletter.',
          example: 'utm_source=newsletter, utm_medium=email, utm_campaign=may_meetup',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'A UTM link adds three tags to a normal link: utm_source (where), utm_medium (the type) and utm_campaign (which push).',
      'Use standard names such as email, cpc and social so GA4 sorts visits into the right channel.',
      'Tags are case-sensitive. Keep them lowercase and tidy, record every link on a naming sheet, and never put private details in one.',
      'Credit is never perfectly certain. A last-click report shows the final step, and untagged visits land under Direct.',
    ],
    words: [
      { term: 'UTM tag', means: 'a label added to a link so analytics knows where a visit came from' },
      { term: 'source', means: 'where a link lived, such as a newsletter or Instagram' },
      { term: 'medium', means: 'the type of channel, such as email, cpc or social' },
      { term: 'attribution', means: 'deciding which marketing effort gets the credit for a sale or signup' },
      { term: 'last click', means: 'giving all the credit to the final source before the purchase' },
      { term: 'direct traffic', means: 'visits GA4 cannot trace, so it files them as someone typing the address' },
    ],
    homework: {
      deed: 'Build three tagged links and a naming sheet',
      how: '1. Pick a real page you could promote, such as a club page, a shop or a portfolio.\n2. Open Google’s Campaign URL Builder and create three tagged links for it: one for a newsletter or email, one for a social post and one for a QR code.\n3. Use lowercase names with no spaces.\n4. Put the three links in a small spreadsheet with columns for source, medium, campaign, full link and date.\n5. Click each link once to check that it opens the right page.',
      link: 'https://ga-dev-tools.google/campaign-url-builder/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'mkt303-11',
    title: 'Planning a paid search campaign',
    minutes: 14,
    goals: [
      'Choose keywords, match types and negative keywords',
      'Estimate the cost of a lead from clicks, price per click and conversion rate',
      'Write an honest ad and say what a campaign needs before it launches',
    ],
    steps: [
      {
        say: 'Our case today: a plumber with fifteen dollars a day for ads. Spend it badly and it is gone by lunch, so we plan before we pay.',
        board: {
          title: 'MKT 303 · Lesson 11: Paid search',
          lines: [
            'Keywords: what people type',
            'Match types: how closely they must match',
            'Negative keywords: what to keep out',
            'Cost per lead: the number that decides',
          ],
        },
      },
      { say: 'In paid search, as in Google Ads, you do not buy a spot on a page. You bid to appear when someone types certain words, and pay when they click.' },
      { say: 'Start by listing what a customer types when they need you. For a plumber: "emergency plumber", "burst pipe repair", "water heater not working".' },
      {
        say: 'Then decide how closely a search must match your keyword. Google Ads calls these match types, and each trades reach for control.',
        board: {
          title: 'Match types',
          lines: [
            'Broad: related searches too; widest, least control',
            'Phrase: the meaning of your phrase, with extras around it',
            'Exact: the same meaning only; narrow, most control',
            'A small budget usually starts narrower',
          ],
        },
      },
      {
        check: {
          ask: 'A plumber with a small budget wants tight control over who sees the ads. Which match type fits best?',
          replies: ['Broad', 'Exact', 'No match type at all'],
          right: 1,
          why: 'Exact match limits ads to searches with the same meaning as the keyword, so little money is wasted. Broad reaches many related searches, including useless ones.',
        },
      },
      { say: 'Next, negative keywords. These are words that tell Google never to show your ad. They save more money than almost any other setting.' },
      {
        say: 'A plumber would add words like "jobs", "salary", "course", "diy" and "free". Those searchers want work, training or a freebie, not a plumber.',
        board: {
          title: 'Negative keywords for a plumber',
          lines: [
            'jobs, hiring, salary',
            'course, school, training',
            'diy, how to',
            'free, cheap (if you do not compete on price)',
          ],
        },
      },
      {
        lab: {
          title: 'Read the search terms report',
          at: 0,
          intro: 'Come to the demonstration table. After a week, the plumber’s account lists what people actually typed before clicking. We will clean it up.',
          steps: [
            {
              do: 'Read the top rows',
              see: '"emergency plumber near me": 12 clicks, 3 calls. "burst pipe repair": 6 clicks, 2 calls. Both are searches of people with a problem.',
            },
            {
              do: 'Read the poor rows',
              see: '"plumber jobs hiring": 9 clicks, 0 calls. "how to fix a leaky tap diy": 7 clicks, 0 calls. Together they cost $41.',
            },
            {
              do: 'Pick what to do',
              ask: 'What is the best move with the two poor rows?',
              replies: [
                'Add "jobs", "hiring" and "diy" as negative keywords',
                'Raise the daily budget',
                'Delete the two good keywords',
              ],
              right: 0,
              why: 'These searchers want a job or a do-it-yourself guide. Negative keywords stop the ads from showing to them, and the budget goes to people who need a plumber.',
            },
            {
              do: 'Plan the next check',
              ask: 'How often should the plumber look at this report at first?',
              replies: [
                'Weekly, for the first month',
                'Never; Google handles it',
                'Once a year',
              ],
              right: 0,
              why: 'New campaigns attract odd searches. A weekly look in the first month catches wasted clicks early and keeps the list of negative words growing.',
            },
          ],
          record: 'In your own words: how does a negative keyword save money?',
          after: 'The most valuable report in paid search is the list of what people actually typed. Read it often.',
        },
      },
      { say: 'Now the math. You pay per click, so cost per lead is the price of a click divided by the share of clicks that become a lead.' },
      {
        say: 'Suppose a click costs $2.50 and 8 clicks in a hundred turn into a call or booking. You need about twelve clicks to get one lead.',
        board: {
          title: 'Cost per lead',
          lines: [
            'Click price: $2.50',
            'Conversion rate: 8%',
            'Cost per lead = $2.50 ÷ 0.08',
            '= $31.25',
          ],
        },
      },
      {
        solve: {
          title: 'Cost per lead',
          prompt: 'A click costs $3.00 and 10% of clicks become a lead. What does one lead cost?',
          answer: 30,
          tolerance: 0.5,
          unit: 'dollars',
          accept: ['$30'],
          hints: [
            'Divide the price of a click by the conversion rate as a decimal.',
            '10% is 0.10, and 3.00 ÷ 0.10 is 30.',
          ],
          solution: '$3.00 ÷ 0.10 = $30 per lead. About ten clicks, at $3 each, to win one.',
          after: 'Now you can compare it to the profit a customer brings. If a job pays $300 profit, a $30 lead is a fine price.',
        },
      },
      { say: 'Set a daily budget. Google may spend up to about double on a busy day and balances it over the month, so read the account’s own help.' },
      { say: 'Review the account weekly. Look at spend, leads and the search terms. A campaign left alone for a month can waste a month of budget.' },
      { say: 'Ethics matter here. Never claim what you cannot back up, like "licensed" without a license. Ads are held to truth-in-advertising rules.' },
      {
        say: 'Before a campaign launches, a professional goes through a short checklist. Skipping it is how money gets lost on day one.',
        board: {
          title: 'Launch checklist',
          lines: [
            'Conversion tracking works (a test call or form)',
            'The landing page matches the ad',
            'Negative keywords entered',
            'A budget you can afford to lose',
            'A date to review the results',
          ],
        },
      },
      {
        check: {
          ask: 'A campaign is about to launch, but nobody has tested whether a call or a form is counted. What is the risk?',
          replies: [
            'None; Google counts leads automatically',
            'You will spend money and not know which clicks paid off',
            'The ad will not run',
          ],
          right: 1,
          why: 'If conversions are not recorded, the account cannot tell good clicks from bad ones. Test the tracking before real money runs.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do negative keywords matter for a small budget?',
          look: ['waste', 'clicks', 'wrong', 'budget', 'jobs'],
          model: 'Every click costs money, including clicks from people who never wanted to buy. Negative keywords keep the ad from showing for searches like jobs or free, so the small budget reaches real customers.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'In paid search you bid on what people type and pay per click. Start from the searches a customer would really use.',
      'Match types trade reach for control: broad is wide, exact narrow. A small budget starts narrower, and negative keywords keep out wrong searches.',
      'Cost per lead is the click price divided by the conversion rate. $3 a click at 10% is $30 a lead.',
      'Before launch: tested conversion tracking, a matching page, negative keywords, a budget you can lose and a review date. Keep the claims true.',
    ],
    words: [
      { term: 'keyword', means: 'a word or phrase you bid on, matched against what people type' },
      { term: 'match type', means: 'how closely a search must match your keyword: broad, phrase or exact' },
      { term: 'negative keyword', means: 'a word that tells the ad never to show for searches containing it' },
      { term: 'CPC', means: 'cost per click: what you pay each time someone clicks the ad' },
      { term: 'cost per lead', means: 'ad spend divided by the number of leads it brought' },
      { term: 'search terms report', means: 'the list of what people actually typed before clicking your ad' },
    ],
    homework: {
      deed: 'Draft a paid search plan on paper for a local business',
      how: '1. Pick a real local business, such as a locksmith, a tutor or a cafe. Do not set up a paid campaign: this is a paper plan only.\n2. List ten searches a customer would type.\n3. List five negative keywords and say why each is there.\n4. Write three headlines of 30 characters or fewer and one 90-character description. Count the characters.\n5. Estimate the cost per lead using a click price and conversion rate you state as guesses.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'mkt303-12',
    title: 'Email campaigns: lists, sends and results',
    minutes: 14,
    goals: [
      'Plan an email send with a clear goal, a segment and one call to action',
      'Read the results that matter, and why open rates are unreliable',
      'Keep a list lawful and trusted: permission, unsubscribes and honest senders',
    ],
    steps: [
      {
        say: 'Our case is a yoga studio with 600 people on a mailing list and a free-trial week to fill. Email is where small businesses earn their keep.',
        board: {
          title: 'MKT 303 · Lesson 12: Email at work',
          lines: [
            'The tool: an email service, such as Mailchimp',
            'The plan: goal, segment, one ask',
            'The result: clicks and signups',
            'The duty: permission and an easy exit',
          ],
        },
      },
      { say: 'Nobody sends bulk email from an ordinary inbox. A business uses an email service provider, such as Mailchimp, for lists, sending and unsubscribes.' },
      { say: 'The provider matters for law, too. It adds the unsubscribe link and the postal address, and it helps your mail reach the inbox instead of spam.' },
      {
        say: 'Build the list from people who asked. A signup form on the website, a sheet at the front desk, a checkbox at booking. Never buy a list.',
        board: {
          title: 'Where a good list comes from',
          lines: [
            'A signup form on the site',
            'A paper sheet people fill in on purpose',
            'A box they tick at booking',
            'Never a bought or scraped list',
          ],
        },
      },
      { say: 'A bought list breaks the trust and the rules. The people never asked, many addresses are fake, and providers ban accounts for it.' },
      {
        check: {
          ask: 'Which is the best way to grow a studio’s email list?',
          replies: [
            'Buy a list of 5,000 local addresses',
            'Offer a signup box at booking and on the website',
            'Copy addresses from the members of other clubs',
          ],
          right: 1,
          why: 'People who chose to sign up want the mail and will read it. Bought or copied addresses are unwanted mail, which breaks the rules and hurts delivery.',
        },
      },
      { say: 'Next, segments. A segment is part of the list. People who have already tried a class need different mail than people who never have.' },
      {
        say: 'Plan every send on one card before you write a word. If you cannot fill in the card, you are not ready to send.',
        board: {
          title: 'The send card',
          lines: [
            'Goal: 20 new free-trial bookings this week',
            'Segment: people who have never booked a class',
            'Message: one idea, one button',
            'Measure: clicks on the tagged link; bookings',
          ],
        },
      },
      { say: 'Use the tagged links from last lesson, so the booking page can tell which email brought each booking.' },
      { say: 'Now results. The old favorite was open rate. But since Apple added Mail Privacy Protection in 2021, many opens are counted by machines, not people.' },
      {
        say: 'So open rate is shaky. Trust the numbers that need a person to act: clicks, replies and bookings, and the people who leave.',
        board: {
          title: 'Numbers that matter',
          lines: [
            'Click rate = clicks ÷ emails delivered',
            'Bookings from the tagged link',
            'Unsubscribe rate: a warning light',
            'Open rate: only a rough hint',
          ],
        },
      },
      {
        solve: {
          title: 'Click rate',
          prompt: '1,800 emails were delivered and 54 people clicked the link. What is the click rate, in percent?',
          answer: 3,
          unit: '%',
          accept: ['3%', '0.03'],
          hints: [
            'Divide clicks by emails delivered, then turn it into a percent.',
            '54 ÷ 1,800 = 0.03.',
          ],
          solution: '54 ÷ 1,800 = 0.03, so the click rate is 3%.',
          after: 'Compare it to your own earlier sends, not to some average. Your list is its own baseline.',
        },
      },
      { say: 'Watch the unsubscribes. A few leaving after each send is normal. A sudden jump means the mail missed what people wanted.' },
      { say: 'Since 2024, Gmail and Yahoo require large senders to authenticate their mail and offer one-click unsubscribe. A provider walks you through it.' },
      {
        lab: {
          title: 'Check three emails before they send',
          at: 0,
          intro: 'Come to the demonstration table. Three draft emails for the studio are laid out. We check each against the rules and the plan.',
          steps: [
            {
              do: 'Read draft one',
              see: 'Subject: "You’ve won a free month!" The email is just a trial-week offer. It has an unsubscribe link and the studio’s address at the bottom.',
            },
            {
              do: 'Judge draft one',
              ask: 'What is wrong with draft one?',
              replies: [
                'The subject line promises a prize that is not given',
                'It has an unsubscribe link',
                'It includes the address',
              ],
              right: 0,
              why: 'A misleading subject line breaks the U.S. rule that subject lines must not deceive. The unsubscribe link and address are required, so they are fine.',
            },
            {
              do: 'Read draft two',
              see: 'It is honest and clear, and has one button. The footer has no unsubscribe link and no postal address.',
            },
            {
              do: 'Judge draft two',
              ask: 'What must be added before it sends?',
              replies: [
                'A longer message',
                'A clear unsubscribe link and the studio’s postal address',
                'A second button',
              ],
              right: 1,
              why: 'CAN-SPAM requires a clear way to opt out and a valid postal address. Your email provider normally supplies both in its footer.',
            },
            {
              do: 'Read draft three',
              see: 'An honest subject, one button, tagged link, unsubscribe and address. It goes to the list of people who have never booked a class.',
            },
            {
              do: 'Make the call',
              ask: 'What should happen to draft three?',
              replies: [
                'Send a test to yourself, check the link, then send',
                'Send it to everyone at once',
                'Rewrite it from scratch',
              ],
              right: 0,
              why: 'It passes the rules and the plan. A test send to yourself catches broken links and typos. Then it can go to the segment it was written for.',
            },
          ],
          record: 'In your own words: which check on the drafts do you think is most often forgotten?',
          after: 'A short checklist before every send protects the list and your name. Professionals do it every time.',
        },
      },
      {
        check: {
          ask: 'A studio’s email has an open rate of 60% but only 5 clicks from 1,000 sends. What is a careful reading?',
          replies: [
            'The email was a great success',
            'The opens are not reliable; judge by the clicks',
            'The email was never delivered',
          ],
          right: 1,
          why: 'Opens may be machine-counted. Five clicks in a thousand is weak whatever the open rate says, so improve the message or the offer.',
        },
      },
      {
        note: {
          prompt: 'Think of one email you actually opened and acted on. What made you trust it and click?',
          example: 'It came from a shop I joined, the subject said exactly what was inside, and there was one clear button.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Use an email service provider such as Mailchimp. Build the list only from people who asked, and never buy one.',
      'Plan each send on a card: goal, segment, one message and one measure. Tag its links so bookings can be traced.',
      'Open rate is shaky since Apple Mail Privacy Protection. Trust clicks, bookings and replies, and watch unsubscribes.',
      'Keep every send lawful: honest subject, a postal address, an easy unsubscribe, and a test send before the real one.',
    ],
    words: [
      { term: 'email service provider', means: 'a service, such as Mailchimp, that manages lists and sends mass email' },
      { term: 'segment', means: 'one part of an email list, grouped by what people have done or want' },
      { term: 'click rate', means: 'clicks divided by emails delivered' },
      { term: 'unsubscribe', means: 'a person’s choice to stop getting your email, which you must honor' },
      { term: 'deliverability', means: 'how likely your email is to reach the inbox and not spam' },
      { term: 'test send', means: 'sending a draft to yourself first, to check links and look' },
    ],
    homework: {
      deed: 'Plan one email send on a card and write the draft',
      how: '1. Pick a real group that would welcome mail from you, such as a club, a team or a small shop you help. Do not send anything to anyone without their agreement.\n2. Fill in a send card: goal, segment, one message, the measure.\n3. Write a subject line and a short draft with one button.\n4. Add a tagged link from your naming sheet.\n5. Check the draft against the four rules: honest subject, address, unsubscribe and the right audience.',
      link: 'https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'mkt303-13',
    title: 'Project: plan a one-week mini-campaign',
    minutes: 14,
    goals: [
      'Choose a real project and write a one-page campaign brief',
      'Set a goal with a number, a deadline and a way to count it',
      'Build the tracking sheet before anything goes out',
    ],
    steps: [
      {
        say: 'Welcome to unit four. For four lessons you carry one real project from plan to finished result. It is yours to keep, and you can show it to anyone.',
        board: {
          title: 'MKT 303 · Lesson 13: Plan the project',
          lines: [
            'The project: a one-week mini-campaign',
            'For something real, and with permission',
            'Free to run, and countable',
            'This lesson: the brief and the tracking sheet',
          ],
        },
      },
      { say: 'The project is a one-week campaign to get people to take one action: sign up, RSVP, order or share. It costs nothing but your time and care.' },
      { say: 'Pick something real you can help. A club event, a friend’s small shop, a school fundraiser, a bake sale or your own side project all work.' },
      { say: 'If it belongs to someone else, ask first and agree what you may post. Real work for a real person is the best portfolio piece you can have.' },
      {
        say: 'Every campaign begins with a brief. It fits on one page and answers five questions, and I have never seen a good campaign start without one.',
        board: {
          title: 'The one-page brief',
          lines: [
            'Goal: the one action, and how many by when',
            'Audience: who, and where they already are',
            'Offer: what is in it for them',
            'Channel: one, maybe two',
            'Measure: the number you will count',
          ],
        },
      },
      {
        check: {
          ask: 'Which goal is the best for a one-week campaign?',
          replies: [
            'Get more people to know about the event',
            '20 RSVPs to the plant swap by Friday at noon',
            'Make the event go viral',
          ],
          right: 1,
          why: 'It has an action (RSVP), a number (20) and a deadline (Friday at noon), so on Saturday you can say whether it worked. The other two cannot be counted.',
        },
      },
      { say: 'Choose a goal you can reach with the audience you really have. Twenty from a club of fifty is realistic. Two thousand from nowhere is a wish.' },
      { say: 'Next, work backward from the goal. How many must see it, how many will click, and how many of those will act? That shows if the plan is sane.' },
      {
        solve: {
          title: 'How many visitors do you need?',
          prompt: 'You want 20 signups. You expect 5% of the people who open your page to sign up. How many people must open the page?',
          answer: 400,
          hints: [
            'Signups equal visitors times the rate, so visitors equal signups divided by the rate.',
            '20 ÷ 0.05 is 400.',
          ],
          solution: '20 signups ÷ 0.05 = 400 visitors. If you can only reach 100 people, the goal or the plan must change.',
          after: 'Now you know whether the goal fits the audience before you spend a minute building anything.',
        },
      },
      {
        say: 'Know your audience. Kofi, our researcher, never asks "would you sign up?" He asks about what people did the last time they had the problem.',
        board: {
          title: 'Learning about the audience',
          lines: [
            'Ask about the last time, not the next time',
            'Ask where they look for this kind of thing',
            'Ask what almost stopped them',
            'Talk to three real people, no more needed',
          ],
        },
      },
      {
        lab: {
          title: 'Ask the right question',
          at: 2,
          intro: 'Come to the focus-group table. Kofi plays a neighbor. You choose the questions that show what would bring her to a plant swap.',
          steps: [
            {
              do: 'Pick the first question',
              ask: 'Which question will teach you the most?',
              replies: [
                'Would you come to a plant swap?',
                'The last time you wanted a new plant, what did you do?',
                'Do you like gardening?',
              ],
              right: 1,
              why: 'It asks about a real past action. People are poor at predicting what they will do, and "would you" invites a polite yes.',
            },
            {
              do: 'Listen to her answer',
              see: 'She says: "I bought a basil plant at the hardware store. I would have swapped, but I never hear about those things until after they happen."',
            },
            {
              do: 'Read what she told you',
              ask: 'What did her answer teach?',
              replies: [
                'People hear about swaps too late, so the timing and the channel matter',
                'She dislikes swaps',
                'She only buys basil',
              ],
              right: 0,
              why: 'The problem is not interest; it is that she hears too late. That tells you to announce early and where neighbors already look.',
            },
            {
              do: 'Pick a follow-up',
              ask: 'Which follow-up is best?',
              replies: [
                'Where do you usually hear about local events?',
                'Do you think my idea is good?',
                'Would you tell your friends?',
              ],
              right: 0,
              why: 'It asks for a fact about her habits, and the answer picks your channel. The other two ask for opinions and promises.',
            },
          ],
          record: 'In your own words: why is "the last time" a better question than "would you"?',
          after: 'Three conversations like that tell you more than a month of guessing. Do them for your project.',
        },
      },
      { say: 'Pick one channel, maybe two. A week is short, and a tiny campaign is easier to read than a scattered one. Choose from what the audience does.' },
      {
        say: 'Now the tracking sheet, which goes up before launch. One row a day, with the same columns every day, and it is the heart of the project.',
        board: {
          title: 'The tracking sheet',
          lines: [
            'Columns: date, channel, link used, visits',
            'Then: signups, rate, notes',
            'One row for each day of the week',
            'A cell for what you changed and when',
          ],
        },
      },
      { say: 'Use tagged links from lesson ten, so the numbers say which channel brought each signup. If a tool is hard, count by hand. A paper tally is real data.' },
      { say: 'Some rules for the whole project. Spend no money. Message only people who would welcome it. Never collect more personal detail than you need.' },
      {
        check: {
          ask: 'Your campaign needs an email address from each person who signs up. What is the right amount of other personal detail to collect?',
          replies: [
            'As much as possible, in case it is useful',
            'Only what you need to deliver the thing they signed up for',
            'Their home address and phone number as well',
          ],
          right: 1,
          why: 'Ask for the minimum. Every extra detail is more to protect and more reason for people to leave the form.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why should a campaign goal have a number and a deadline?',
          look: ['count', 'measure', 'deadline', 'know', 'worked'],
          model: 'A number and a deadline let you say clearly afterward whether the campaign worked. Without them, any result can be explained away, and you learn nothing for the next time.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'The project is a one-week mini-campaign for something real, with permission, free to run, aimed at one action you can count.',
      'A one-page brief states the goal (action, number, deadline), the audience, the offer, the channel and the measure.',
      'Work backward from the goal: signups ÷ the rate you expect gives the visitors you need. If you cannot reach them, change the plan.',
      'Talk to three real people about the last time they had the problem, then build the tracking sheet and tagged links before launch.',
    ],
    words: [
      { term: 'campaign brief', means: 'a one-page plan: goal, audience, offer, channel and measure' },
      { term: 'goal', means: 'one action, a number and a deadline you can check afterward' },
      { term: 'tracking sheet', means: 'a spreadsheet or paper table where you log the numbers each day' },
      { term: 'call to action', means: 'the one thing you ask people to do next' },
      { term: 'audience', means: 'the specific people you want to reach' },
    ],
    homework: {
      deed: 'Write the one-page brief and make the tracking sheet',
      how: '1. Choose your project: something real you can help with, and get the owner’s agreement if it is not yours.\n2. Talk to three people who might care and ask each, "Tell me about the last time you looked for something like this." Write their answers.\n3. Fill in the brief: goal with a number and deadline, audience, offer, channel and measure.\n4. Work out how many visitors the goal needs.\n5. Build the tracking sheet with a row for each day of the week, and make one tagged link.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'mkt303-14',
    title: 'Project: build it and launch',
    minutes: 14,
    goals: [
      'Build a one-action page or form that keeps the campaign’s promise',
      'Write the launch post using hook, value and ask',
      'Launch and log the first day’s numbers',
    ],
    steps: [
      {
        say: 'Today the plan becomes real. You build the place people land, write the words, send it out and start the log.',
        board: {
          title: 'MKT 303 · Lesson 14: Build and launch',
          lines: [
            'Build: one page, one action',
            'Write: hook, value, ask',
            'Check: the launch list',
            'Log: the first day’s numbers',
          ],
        },
      },
      { say: 'You do not need a website. A free form, such as a Google Form, does the job: a title, a few lines about the offer and the fields you truly need.' },
      { say: 'Keep it to one action. If a person has to choose between four things, many will choose nothing. Lesson two taught you why.' },
      {
        say: 'Use what you learned about landing pages. The top of the page must say what the ad or post said, in the same words.',
        board: {
          title: 'The landing page, for your project',
          lines: [
            'Title repeats the promise',
            'Two short lines: what, when, where',
            'Only the fields you need',
            'One button; a thank-you message after',
          ],
        },
      },
      {
        lab: {
          title: 'Check the page at the mock-up wall',
          at: 1,
          intro: 'Come to the mock-up wall. Imogen has pinned up a draft signup page for a plant swap. We check it against the checklist.',
          steps: [
            {
              do: 'Read the page',
              see: 'Title: "Spring Event." Under it, a paragraph about the park’s history. Then a form asking for name, email, phone, home address and favorite plant. Button: "Submit".',
            },
            {
              do: 'Find the weakest point',
              ask: 'What is the biggest problem?',
              replies: [
                'The title does not say what the event is or when',
                'The button is blue',
                'The form has a name field',
              ],
              right: 0,
              why: 'A visitor who clicked a plant-swap post must see "plant swap, Saturday 10 AM" at once. "Spring Event" says nothing, and the history paragraph pushes the answer lower.',
            },
            {
              do: 'Fix the form',
              ask: 'Which fields should stay?',
              replies: [
                'Name and email only',
                'All five fields',
                'Only favorite plant',
              ],
              right: 0,
              why: 'The campaign needs a name and a way to send a reminder. Phone and home address are more than you need, and each extra field costs signups.',
            },
            {
              do: 'Improve the button',
              ask: 'Which button label is best?',
              replies: ['Submit', 'Save my spot', 'Go'],
              right: 1,
              why: '"Save my spot" says what the person gets. "Submit" and "Go" say nothing about the result.',
            },
          ],
          record: 'In your own words: what would a visitor see in the first five seconds of your page?',
          after: 'A page that repeats the promise, asks little and has one clear button is already better than most.',
        },
      },
      { say: 'Name the page for the person, not for you. "Plant swap: Saturday, Elm Park" works. "Event Signup v2" is a note to yourself, not a promise.' },
      { say: 'Test it before anyone else sees it. Fill in the form on a phone and a computer. Check the thank-you message shows and the answers arrive.' },
      {
        say: 'Now the words. Use hook, value and ask from unit one. Three short parts, in that order, and the ask comes last.',
        board: {
          title: 'The launch post',
          lines: [
            'Hook: a question or a surprising fact',
            'Value: one useful detail about the offer',
            'Ask: one action, with the link',
            'No hype, and nothing untrue',
          ],
        },
      },
      {
        code: {
          title: 'Write the launch post',
          kind: 'write',
          prompt: 'Practice on this case, then write your own in real life: a community garden holds a plant swap this Saturday at 10 AM at Elm Park. Write three short paragraphs: a hook, one useful fact, one ask to RSVP at the link.',
          starter: 'Click here for our event!!!',
          tests: [
            { name: 'Three short parts', paragraphs: [3, 3] },
            { name: '30 to 80 words in all', words: [30, 80] },
            { name: 'Says when: Saturday', uses: 'Saturday', flags: 'i' },
            { name: 'Asks for an action: RSVP or sign up', uses: 'RSVP|sign up', flags: 'i' },
            { name: 'Mentions the link', uses: 'link', flags: 'i' },
            { name: 'No exclamation marks', lacks: '!' },
            { name: 'No "click here"', lacks: 'click here', flags: 'i' },
          ],
          hints: [
            'Open with a question or a small surprise, as a paragraph of its own.',
            'The middle paragraph holds the useful facts: what to bring, when, where, and that it is free.',
            'End with one ask: say what to do and name the link, such as "Tap the link to RSVP".',
          ],
          solution: 'Got a tomato plant that grew too well?\n\nBring your spare seedlings to the Elm Park plant swap this Saturday at 10 AM and trade for something new. Free, and beginners are welcome.\n\nTap the link to RSVP so we know how many tables to set up.',
          review: 'Look for a hook that makes a reader curious, one specific useful paragraph and one clear ask. Plain words, no hype.',
          after: 'Three short parts and one ask. Do the same for your own project today.',
        },
      },
      { say: 'Read your post aloud once. If you stumble, a reader will too. Cut any word that does not help someone decide whether to come.' },
      {
        check: {
          ask: 'You write a post that says "Free pizza!" but the event has no pizza. What is the likely result?',
          replies: [
            'More signups and no harm',
            'Some angry people, lost trust and a worse next campaign',
            'Nothing, since posts are forgotten quickly',
          ],
          right: 1,
          why: 'A false promise wins one click and loses the person. Honest copy builds the trust that makes the next campaign easier.',
        },
      },
      { say: 'Before you launch, run the list. It takes five minutes, and it has saved more campaigns than any clever idea.' },
      {
        say: 'Launch day should be calm. Pick a time your audience is likely to be looking, post once, and then do something else for an hour.',
        board: {
          title: 'The launch list',
          lines: [
            'Form tested on a phone and a computer',
            'Tagged link used in the post',
            'The owner has seen and agreed to the words',
            'The tracking sheet is open',
            'Post goes out; note the time',
          ],
        },
      },
      {
        say: 'Then log. At day’s end, write the visits and signups into the sheet, plus one line on anything odd, such as rain or a broken link.',
      },
      { say: 'Do not change anything on day one. You want one clean day of numbers before you start improving, or you will never know what worked.' },
      {
        check: {
          ask: 'On launch evening you see 12 visits and 1 signup. What should you do?',
          replies: [
            'Rewrite the page tonight',
            'Log the numbers and wait for more data before changing anything',
            'Delete the campaign',
          ],
          right: 1,
          why: 'Twelve visits are too few to judge. Log it and give the campaign time. Changes made too early muddle the result.',
        },
      },
      {
        note: {
          prompt: 'What is the one thing you are most worried might go wrong on launch day? How will you check for it?',
          example: 'I worry the form link will not open on phones. I will test it on my own phone and a friend’s.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'A free form or one-page site is enough. Keep to one action, repeat the promise at the top and ask only for the fields you need.',
      'Write the launch post with a hook, one useful detail and one clear ask. Keep it honest: a false promise costs trust.',
      'Test the page on a phone and a computer, use the tagged link, get the owner’s agreement and then launch at a time your audience is looking.',
      'Log day one’s numbers and notes, and change nothing yet. One clean day of data comes first.',
    ],
    words: [
      { term: 'landing page', means: 'the page a person arrives at from your post or ad' },
      { term: 'launch', means: 'the moment a campaign first goes out to its audience' },
      { term: 'thank-you message', means: 'what a person sees after signing up, confirming it worked' },
      { term: 'minimum data', means: 'asking people for only the details you actually need' },
      { term: 'launch list', means: 'a short checklist run before anything goes out' },
    ],
    homework: {
      deed: 'Build the page, write the post and launch it',
      how: '1. Build your one-action page or form. A free Google Form is fine. Repeat the promise in its title and ask for only the fields you need.\n2. Test it yourself on a phone and a computer.\n3. Write the post: hook, one useful detail, one ask. Show it to the project’s owner or one friend.\n4. Run the launch list, then post or send it only to people who would welcome it, using your tagged link.\n5. At the end of the day, log visits and signups in your tracking sheet with one note.',
      link: 'https://www.google.com/forms/about/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'mkt303-15',
    title: 'Project: read the numbers and improve',
    minutes: 14,
    goals: [
      'Read your tracking sheet by channel and by step',
      'Choose one change and judge its result honestly',
      'Use the voices of real people alongside the numbers',
    ],
    steps: [
      {
        say: 'You have launched, and a few days of numbers are in your sheet. Today you read them, choose one improvement and judge it fairly.',
        board: {
          title: 'MKT 303 · Lesson 15: Read and improve',
          lines: [
            'Read the sheet: by channel, by step',
            'Compare to your goal and baseline',
            'Change one thing',
            'Be honest about small numbers',
          ],
        },
      },
      { say: 'Wait for at least three days before you judge. One day is too little, and the first day is often a rush from your closest friends.' },
      { say: 'Start with the question that matters: are you on pace for the goal? If you want 20 signups by Friday and have 4 by Tuesday, say it plainly.' },
      {
        say: 'Then read the funnel, as you did in lesson five. Visits, then signups, then the rate, for each channel you used.',
        board: {
          title: 'A week-one sheet',
          lines: [
            'Group chat link: 120 visits, 14 signups (11.7%)',
            'Instagram post: 130 visits, 6 signups (4.6%)',
            'Both: 250 visits, 20 signups (8.0%)',
            'Goal: 20 by Friday  (reached on pace)',
          ],
        },
      },
      { say: 'The total says you hit the goal. But the split says more: the group chat converted two and a half times better. That points to your next move.' },
      {
        check: {
          ask: 'In the sheet above, what is the most useful thing the split shows?',
          replies: [
            'Instagram brings more visits, so it is better',
            'The group chat turns visitors into signups far better than Instagram',
            'Both channels are the same',
          ],
          right: 1,
          why: 'Visits are not the aim; signups are. 11.7% against 4.6% shows the chat crowd is a better fit for the offer.',
        },
      },
      {
        say: 'Two kinds of evidence work together here, and good marketers use both. Do not lean on only one.',
        board: {
          title: 'Two kinds of evidence',
          lines: [
            'Numbers: what happened, and how much',
            'People: why, in their own words',
            'Numbers without people leave you guessing',
            'People without numbers can mislead you',
          ],
        },
      },
      { say: 'Ask why. People in the group chat know each other and the organizer. Instagram strangers may need more proof, or the post may not match the page.' },
      { say: 'Numbers say what happened, not why. For why, ask real people. Message three who signed up and three who did not, and ask what made them decide.' },
      { say: 'Keep those questions friendly and short, and only ask people who would not mind. Their answers often explain a leak better than any chart.' },
      {
        say: 'Now pick ONE change. Choose the leak that is biggest and most fixable, make a single change, and write down what you did and the time.',
        board: {
          title: 'Choosing the change',
          lines: [
            'Find the weakest step or channel',
            'Guess why, using the numbers and replies',
            'Change one thing only',
            'Note the time and the exact change',
          ],
        },
      },
      {
        lab: {
          title: 'What does week two show?',
          at: 0,
          intro: 'Come to the demonstration table. A student changed the Instagram post’s headline after week one. Here are the two weeks side by side.',
          steps: [
            {
              do: 'Read week one',
              see: 'Instagram, week one: 250 visits, 10 signups. That is 4.0%.',
            },
            {
              do: 'Read week two',
              see: 'Instagram, week two, with the new headline: 300 visits, 18 signups. That is 6.0%.',
            },
            {
              do: 'Work out the lift',
              ask: 'What is the relative lift?',
              replies: ['2%', '50%', '80%'],
              right: 1,
              why: 'The gain is 2.0 points on a starting 4.0%, so 2.0 ÷ 4.0 = 50% better. "2%" confuses points with percent, and 80% is the rise in signups, not in rate.',
            },
            {
              do: 'Judge how far to trust it',
              ask: 'What is the fair thing to say?',
              replies: [
                'The new headline is proven; use it forever',
                'Encouraging, but small numbers: keep watching and say so',
                'It did not work because the sample was small',
              ],
              right: 1,
              why: 'Eighteen against ten signups is a promising sign, but the numbers are small and the weeks differ. Report it as encouraging, not proof.',
            },
          ],
          record: 'In your own words: what else could have changed between the two weeks besides the headline?',
          after: 'A small sample can point you in a direction without proving anything. Say exactly that.',
        },
      },
      {
        solve: {
          title: 'The relative lift of your change',
          prompt: 'Before your change, the page converted 4.0% of visits. After it, 5.0%. What is the relative lift, in percent?',
          answer: 25,
          unit: '%',
          accept: ['25%', '0.25'],
          hints: [
            'Divide the gain in points by the starting rate.',
            '5.0 − 4.0 = 1.0, and 1.0 ÷ 4.0 = 0.25.',
          ],
          solution: '5.0 − 4.0 = 1.0 point. 1.0 ÷ 4.0 = 0.25, a 25% relative lift.',
          after: 'Report both: "from 4.0% to 5.0%, a 25% relative lift", so nobody mistakes the size.',
        },
      },
      { say: 'If you missed the goal, that is data, not failure. A report saying "we reached 14 of 20 and here is why" beats a lucky win.' },
      { say: 'Never fix the numbers afterward. Do not change the goal or leave out a bad day. Honest results are what make the portfolio piece believable.' },
      {
        check: {
          ask: 'You reached 14 of your 20 signups. Which sentence belongs in your report?',
          replies: [
            'The campaign was a total success',
            'We reached 14 of 20; Instagram converted poorly and my change helped a little',
            'The goal was too high so I will treat 14 as the goal',
          ],
          right: 1,
          why: 'It states the real result, the reason and what you tried. Moving the goalposts hides the lesson and loses trust.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why should you change only one thing between week one and week two?',
          look: ['one', 'cause', 'know', 'which', 'change'],
          model: 'If you change several things at once and results improve, you cannot tell which change caused it. One change at a time lets you learn what actually worked.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Read the sheet against your goal first, then split by channel and by step. The total can hide which channel fits the offer.',
      'Numbers say what happened; people tell you why. Ask a few who acted and a few who did not, in a friendly and brief way.',
      'Change one thing, note the time and judge it by relative lift. With small numbers, say "encouraging", never "proven".',
      'Report the real result, including misses. A campaign that missed with a clear lesson is better than one that hides its numbers.',
    ],
    words: [
      { term: 'on pace', means: 'on track to reach the goal by its deadline at the current rate' },
      { term: 'relative lift', means: 'the gain divided by the starting rate' },
      { term: 'sample', means: 'the group of people the numbers come from' },
      { term: 'iteration', means: 'one round of change, then measure, then change again' },
      { term: 'moving the goalposts', means: 'changing the goal afterward so the result looks better' },
    ],
    homework: {
      deed: 'Read your sheet, change one thing and record the result',
      how: '1. After at least three days of data, work out visits, signups and rate for each channel in your sheet.\n2. Say whether you are on pace for the goal.\n3. Message three people who signed up and, if they would not mind, three who did not. Ask what decided it. Write the answers.\n4. Choose one change, make it, and write down what you changed and when.\n5. After a day or two more, calculate the new rate and the relative lift. Write two honest sentences about what it shows.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'mkt303-16',
    title: 'Project: show it and put it to work',
    minutes: 14,
    goals: [
      'Write a one-page results report that tells the truth',
      'Turn the project into a résumé line and a short interview story',
      'Name your next steps for learning more',
    ],
    steps: [
      {
        say: 'The week is over. Today you finish the project, write it up and learn to say what you did in a way that other people will believe.',
        board: {
          title: 'MKT 303 · Lesson 16: Show it',
          lines: [
            'The one-page results report',
            'A résumé line with numbers',
            'A thirty-second interview story',
            'What to learn next',
          ],
        },
      },
      { say: 'A project without a write-up is half done. The report is how you keep it, show it and learn from it a year from now.' },
      {
        say: 'One page is enough. It follows the same shape as the weekly report from lesson nine, and it tells the truth about everything.',
        board: {
          title: 'The one-page report',
          lines: [
            'Goal, audience and channel in two lines',
            'Results: the numbers against the goal',
            'What worked, what did not, and why you think so',
            'The one change you tried and what it did',
            'What you would do next time',
          ],
        },
      },
      { say: 'Put one small table or chart in it: signups by day or by channel. A picture of three numbers is clearer than a paragraph of them.' },
      { say: 'Include the misses. If the goal was 20 and you got 14, write 14. Employers read dozens of reports, and the honest ones stand out.' },
      {
        check: {
          ask: 'Which belongs on the one-page report?',
          replies: [
            'Only the best day, to look impressive',
            'The goal, the real results, what you learned and what you would do next',
            'Customers’ names and email addresses',
          ],
          right: 1,
          why: 'A report tells the whole story and protects people’s privacy. Showing only the best day misleads, and personal details do not belong in a portfolio.',
        },
      },
      { say: 'Next, the résumé. A good line has a verb, what you did, and a number. "Did social media" is nothing. A number makes it real.' },
      {
        say: 'A simple formula works well: start with an action verb, say what you ran, then give the result with real figures and how you tracked it.',
        board: {
          title: 'A résumé line',
          lines: [
            'Verb: Ran, Built, Grew, Tested',
            'What: a one-week email and social campaign',
            'Result: 38 RSVPs from 412 visits (9.2%)',
            'How: tagged links and a tracking sheet',
          ],
        },
      },
      {
        solve: {
          title: 'Quote the rate',
          prompt: 'Your page had 412 visits and 38 people RSVPed. What conversion rate do you put on your résumé? Give it as a percent to one decimal place.',
          answer: 9.2,
          tolerance: 0.1,
          unit: '%',
          accept: ['9.2%'],
          hints: [
            'Divide the RSVPs by the visits, then multiply by 100.',
            '38 ÷ 412 is about 0.092.',
          ],
          solution: '38 ÷ 412 = 0.0922, so about 9.2%.',
          after: 'Quote it as you worked it out, no rounding up to make it sound better.',
        },
      },
      {
        code: {
          title: 'Write the résumé line',
          kind: 'write',
          prompt: 'Practice with these facts, then write your own in real life. You ran a one-week email and social campaign for a community bake sale. It brought 38 RSVPs from 412 link visits (9.2%). You tracked it with tagged links and a spreadsheet. Write one résumé bullet.',
          starter: 'Responsible for marketing for a bake sale and did lots of social media.',
          tests: [
            { name: 'One bullet of 15 to 45 words', words: [15, 45] },
            { name: 'Starts with an action verb: Ran, Built, Led or Created', uses: '^\\s*[-•]?\\s*(Ran|Built|Led|Created|Managed|Launched)', flags: 'i' },
            { name: 'Gives the number of RSVPs: 38', uses: '\\b38\\b' },
            { name: 'Gives the visits: 412', uses: '\\b412\\b' },
            { name: 'Says how it was tracked', uses: 'track', flags: 'i' },
            { name: 'No "responsible for"', lacks: 'responsible for', flags: 'i' },
          ],
          hints: [
            'Start with a strong verb such as "Ran" or "Launched".',
            'Put the result in the middle: 38 RSVPs from 412 link visits.',
            'Finish with how you measured it: tagged links and a tracking sheet.',
          ],
          solution: 'Ran a one-week email and social campaign for a community bake sale, driving 38 RSVPs from 412 link visits (9.2%) using tagged links and a tracking sheet.',
          review: 'Look for a strong opening verb, real numbers, a clear statement of how results were tracked, and no vague phrases.',
          after: 'Every word earns its place, and every number can be checked in your sheet. That is a bullet an employer believes.',
        },
      },
      { say: 'Interviewers also ask for a story. Keep it to thirty seconds with four beats: the situation, the task, what you did and what happened.' },
      {
        say: 'Practice it aloud until it sounds like talking. Say the result first or last, and name one thing you learned or would do differently.',
        board: {
          title: 'The thirty-second story',
          lines: [
            'Situation: a bake sale needed attendees',
            'Task: 20 RSVPs in a week with no budget',
            'Action: tagged links, two channels, one change',
            'Result: 38 RSVPs; what I learned',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks, "What went wrong?" Which answer is best?',
          replies: [
            'Nothing went wrong',
            'Instagram converted poorly, so I changed the headline and its rate rose from 4.0% to 6.0%',
            'The audience was bad',
          ],
          right: 1,
          why: 'It names a real problem, what you did and what happened. Claiming nothing went wrong sounds untrue, and blaming the audience shows no learning.',
        },
      },
      { say: 'Share it carefully. Show the report to the project’s owner first, with their permission, and keep every private detail out of anything public.' },
      { say: 'Keep your files. Save the brief, the sheet, the page, the post and the report in one folder. That folder is your first portfolio piece.' },
      {
        say: 'Where next? Google Skillshop offers free Google Analytics and Google Ads courses, and HubSpot Academy has free marketing courses.',
        board: {
          title: 'What to learn next',
          lines: [
            'Google Skillshop: Analytics and Ads courses',
            'HubSpot Academy: marketing and email courses',
            'Run a second campaign, bigger this time',
            'Offer to help a real small business or club',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: why do numbers and an honest result make a project more believable to an employer?',
          look: ['numbers', 'honest', 'believe', 'check', 'trust'],
          model: 'Numbers can be checked and show real results, while vague claims cannot. Admitting what missed shows you can learn, so an employer can trust the rest of what you say.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Write a one-page report: goal, audience, channel, real results against the goal, what worked, what did not, your change and what next.',
      'A résumé line has a strong verb, what you ran, the result in real numbers and how you tracked it. Never round up.',
      'Prepare a thirty-second story: situation, task, action and result, plus what you learned or would change.',
      'Keep the files in one folder as a portfolio piece, and keep learning with free courses such as Google Skillshop and HubSpot Academy.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your real work that you can show to others' },
      { term: 'résumé bullet', means: 'one line on a résumé: a verb, what you did and the result' },
      { term: 'action verb', means: 'a strong first word for a résumé line, such as ran, built or led' },
      { term: 'results report', means: 'a short write-up of what a project aimed for and what happened' },
      { term: 'case story', means: 'a short account of a project told in an interview' },
    ],
    homework: {
      deed: 'Write the one-page report and a résumé line',
      how: '1. Collect your brief, tracking sheet, page and post in one folder.\n2. Write the one-page report: goal, audience, channel, results against the goal, what worked, what did not, the change you tried and what you would do next. Add one small table of signups by day or channel.\n3. Leave out every name and email address.\n4. Write one résumé line with a verb, what you ran and real figures.\n5. Say your thirty-second story aloud twice, then save the folder where you can find it later.',
      link: 'https://skillshop.withgoogle.com',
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
  {
    ask: 'A shop gets 5,000 phone visits and 50 buys, and 2,000 computer visits and 60 buys. What does the split show?',
    replies: [
      'Phones do better because they bring more visits',
      'Phones and computers convert the same',
      'Computers convert three times as often as phones: 3.0% against 1.0%',
      'The blended 1.6% is the true rate for both devices',
    ],
    right: 2,
    why: '60 ÷ 2,000 = 3.0% and 50 ÷ 5,000 = 1.0%. The blended rate hides that gap, and more visits is not a better rate.',
  },
  {
    ask: 'A shop keeps 20% of each sale after product costs. What ROAS do its ads need just to break even?',
    replies: ['5', '2', '0.2', '20'],
    right: 0,
    why: 'Break-even ROAS is 1 divided by the margin: 1 ÷ 0.20 = 5. A ROAS below 5 loses money on the first sale.',
  },
  {
    ask: 'Ads cost $1,500 in a month. 100 new customers came: 25 from the ads and 75 by word of mouth. What is the paid CAC?',
    replies: ['$15', '$20', '$25', '$60'],
    right: 3,
    why: 'Only 25 customers came from the ads, so $1,500 ÷ 25 = $60. Dividing by all 100 gives $15, which credits the ads with customers they did not win.',
  },
  {
    ask: 'A tester planned a two-week A/B test but stopped on day two because B led. What was the mistake?',
    replies: [
      'Testing two versions at once',
      'Peeking and stopping early on a lead that could fade',
      'Running the test during the week',
      'Using a random split of visitors',
    ],
    right: 1,
    why: 'Early leads are often luck. The plan said two weeks, so stopping on a lead breaks it. Splitting at random and running both at once are correct.',
  },
  {
    ask: 'A page converts at 3.0%. A new version converts at 3.6%. What is the relative lift?',
    replies: ['0.6%', '6%', '20%', '120%'],
    right: 2,
    why: 'The gain is 0.6 points on a starting 3.0%, so 0.6 ÷ 3.0 = 20%. "0.6%" is the gain in points, not the lift.',
  },
  {
    ask: 'Which is the best negative keyword for a paid tutoring service?',
    replies: ['free', 'tutor', 'math lessons', 'near me'],
    right: 0,
    why: 'People searching "free" are unlikely to pay, so the ad should stay hidden from them. The other three are things real customers type.',
  },
  {
    ask: 'A team tags one link utm_source=Newsletter and another utm_source=newsletter. What does the report show?',
    replies: [
      'One merged source',
      'Neither is counted',
      'An error that stops the report',
      'Two separate sources',
    ],
    right: 3,
    why: 'UTM values are case-sensitive, so the two spellings become two rows. Keep to one style, such as all lowercase, and record it on a naming sheet.',
  },
  {
    ask: 'An email has a 62% open rate but only 4 clicks from 1,000 sends. What is the careful reading?',
    replies: [
      'A great success, since most people opened it',
      'Judge it by the clicks: opens can be counted by machines, so 4 clicks is weak',
      'The email was blocked',
      'Click rate does not matter',
    ],
    right: 1,
    why: 'Since Apple Mail Privacy Protection, many opens are machine-counted. Clicks need a person to act, and 4 in 1,000 is a weak result.',
  },
  {
    ask: 'You want 20 signups and expect 5% of the people who open your page to sign up. How many people must open it?',
    replies: ['400', '100', '1,000', '20'],
    right: 0,
    why: 'Visitors = signups ÷ rate = 20 ÷ 0.05 = 400. If you can only reach 100 people, change the goal or the plan before you start.',
  },
  {
    ask: 'Which résumé line best describes a small campaign project?',
    replies: [
      'Responsible for social media',
      'Grew a business by 500%',
      'Ran a one-week campaign for a bake sale: 38 RSVPs from 412 visits, tracked with tagged links',
      'Marketing expert with proven results',
    ],
    right: 2,
    why: 'It has a verb, real numbers and how they were tracked, so each part can be checked. The others are vague or claim results nobody can verify.',
  },
];
