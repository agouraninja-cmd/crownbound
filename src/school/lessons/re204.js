// RE 204 — Brokerage & Sales Practice. Professor Marisol Quintanilla, the Closing Room, in
// the Land Office. Four lessons and the final test; the shape is written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 're204-1',
    title: 'The listing appointment: pricing and the seller\'s net',
    minutes: 14,
    goals: [
      'Explain the four kinds of listing agreement',
      'Price a home from sold comparables, as a CMA does',
      'Show a seller their net proceeds, and work backward from a net they want',
    ],
    steps: [
      {
        say: 'The listing appointment is a job interview. The seller decides whether to hire you. Two things win it: honest pricing and a clear net.',
        board: {
          title: 'The Listing Appointment',
          lines: [
            'The listing agreement and its types',
            'Pricing from sold homes, not from hopes',
            'Why overpricing costs the seller',
            'The seller\'s net sheet, to the dollar',
          ],
        },
      },
      { say: 'A listing agreement is a contract between the seller and your brokerage, not you personally. It says what you do, for how long, and the fee.' },
      {
        say: 'There are four classic types. The first is by far the most common. Copy them down.',
        board: {
          title: 'Kinds of listing',
          lines: [
            'Exclusive right to sell: broker is paid whoever finds the buyer',
            'Exclusive agency: seller may sell alone and owe no fee',
            'Open listing: any broker who finds the buyer is paid',
            'Net listing: broker keeps all above a set price (risky)',
            'Net listings are illegal in some states: check yours',
          ],
        },
      },
      { say: 'Commission is negotiable. No law sets it. The listing agreement states it, and the brokerage, not the agent, gets paid.' },
      { say: 'Since August 2024, after an industry settlement, the MLS may not carry offers of pay to a buyer\'s agent. Pay is still negotiable. Check local rules.' },
      {
        say: 'To price the home you prepare a CMA, a comparative market analysis. It is an agent\'s opinion to guide pricing. It is not an appraisal.',
        board: {
          title: 'What goes in a CMA',
          lines: [
            'Sold, last 3 to 6 months, nearby: the evidence',
            'Pending: shows buyers are active',
            'Active: today\'s competition',
            'Expired or withdrawn: homes that failed, often overpriced',
          ],
        },
      },
      { say: 'Sold prices are what buyers did. Active prices are what sellers hope. Dev checks days on market first. A stale listing invites low offers.' },
      {
        check: {
          ask: 'A seller wants $450,000 because the house down the street is listed at $450,000. Comps sold at $395,000 to $410,000. Best reply?',
          replies: [
            'Agree: the neighbor proves the price',
            'Say that listings are asking prices; the sales show what buyers pay',
            'Tell the seller the neighbor is wrong',
            'Avoid the subject and price it at $450,000',
          ],
          right: 1,
          why: 'The listing is a hope, not evidence. Stay polite, and show the closed sales. Your job is to inform, then let the seller decide.',
        },
      },
      { say: 'Overpricing feels generous but it costs. A new listing gets its biggest attention in the first weeks. Miss that, and later price cuts often end lower.' },
      { say: 'Many buyers search in price brackets. At $399,000 your home appears in a search up to $400,000. At $405,000 it may not.' },
      {
        check: {
          ask: 'Which listing type gives one broker the exclusive listing, yet lets the seller find their own buyer and owe no commission?',
          replies: [
            'Exclusive right to sell',
            'Open listing',
            'Exclusive agency',
            'Net listing',
          ],
          right: 2,
          why: 'Under exclusive agency, one broker lists the home but the seller may sell alone without a fee. An open listing is not exclusive: any number of brokers may work it.',
        },
      },
      {
        lab: {
          title: 'Build the CMA at the wall of listings',
          at: 2,
          intro: 'Come to the wall of listings. Three sheets of similar nearby homes are up. A seller wants a price. Let\'s read the evidence.',
          steps: [
            { do: 'Read the three sheets', see: 'Sold: $310,000, closed two weeks ago, 12 days on market. Pending: $318,000. Active: $345,000, 68 days on market with two price cuts, still unsold.' },
            {
              do: 'Pick the strongest evidence',
              ask: 'Which sheet is the strongest evidence of what buyers will pay?',
              replies: ['The sold sheet at $310,000', 'The active sheet at $345,000', 'The pending sheet at $318,000'],
              right: 0,
              why: 'A closed sale is a completed bargain. Pending is promising but not final, and active is only an asking price.',
            },
            {
              do: 'Read the active listing',
              ask: 'What does 68 days and two cuts on the $345,000 listing tell you?',
              replies: [
                'It is probably overpriced for this market',
                'It is a bargain waiting to be found',
                'The buyers are slow to arrive',
              ],
              right: 0,
              why: 'Two cuts and 68 days say buyers rejected that price. It is a warning about overpricing, not a target.',
            },
            { do: 'Choose a list price', see: 'With the sold price at $310,000 and demand showing at $318,000 pending, you suggest $315,000, between the closed sale and the pending one. The seller nods. The price now rests on evidence, not on hope.' },
          ],
          record: 'In your own words: why a sold comp is stronger evidence than an active listing.',
          after: 'That is a CMA done honestly. Sellers remember the agent who showed them the evidence.',
        },
      },
      {
        say: 'Now the net sheet. The seller does not care about the price. They care about what they walk away with. Here is a sample.',
        board: {
          title: 'Seller\'s net sheet',
          lines: [
            'Sale price: $400,000',
            'Commission 5%: −$20,000. Title, escrow, fees: −$6,000',
            'Repair credit: −$2,000',
            'Mortgage payoff: −$210,000',
            'Net to seller: $162,000',
          ],
        },
      },
      { say: 'A net sheet is an estimate. Fees and taxes vary by state and county. Show it before the seller signs, and update it when an offer arrives.' },
      {
        solve: {
          title: 'A seller\'s net',
          prompt: 'A home sells for $350,000. Commission is 6% of the price and other closing costs are 1.5% of the price. The mortgage payoff is $180,000, with no credits. What does the seller net?',
          answer: 143750,
          tolerance: 100,
          unit: 'dollars',
          accept: ['$143,750', '143750'],
          hints: [
            'Commission = 6% × $350,000. Closing costs = 1.5% × $350,000.',
            'Commission $21,000; closing costs $5,250. Subtract both and the payoff from the price.',
          ],
          solution: '350,000 − 21,000 − 5,250 − 180,000 = $143,750.',
          after: 'Right. That is the number the seller really needs.',
        },
      },
      {
        solve: {
          title: 'Working backward',
          prompt: 'A seller owes $185,000 and wants to net $100,000. Commission and closing costs together are 5% of the price. What price does the home need to sell for?',
          answer: 300000,
          tolerance: 100,
          unit: 'dollars',
          accept: ['$300,000', '300000'],
          hints: [
            'The seller keeps 95% of the price. 95% of the price − payoff = net.',
            '0.95 × price = $285,000. Divide by 0.95.',
          ],
          solution: 'Net + payoff = 100,000 + 185,000 = $285,000 must be 95% of the price. 285,000 ÷ 0.95 = $300,000. Check: 5% of 300,000 = 15,000; 300,000 − 15,000 − 185,000 = 100,000.',
          after: 'Sellers ask exactly this question. Now you can answer it on the spot.',
        },
      },
      { pause: 'Questions? Pricing conversations are the hardest part of this job, and the best place to practice is here.' },
      {
        note: {
          prompt: 'In your own words: how you would explain to a seller why the neighbor\'s asking price is not their price.',
          example: 'Asking prices are hopes. Closed sales show what buyers paid. I would show the three nearest closed sales and let the seller see the pattern.',
        },
      },
      { say: 'You have the price. Next, how to get buyers through the door: marketing.' },
    ],
    recap: [
      'A listing agreement is with the brokerage: exclusive right to sell, exclusive agency, open, or net (which some states ban).',
      'Price from closed sales. Active listings are competition; pending ones show demand.',
      'Overpricing wastes the first weeks, when a listing gets its most attention.',
      'Net to seller = price − commission − closing costs − credits − payoff. Work backward by dividing.',
    ],
    words: [
      { term: 'Listing agreement', means: 'The contract hiring a brokerage to sell a home' },
      { term: 'CMA', means: 'Comparative market analysis: an agent\'s pricing opinion, not an appraisal' },
      { term: 'Exclusive right to sell', means: 'The broker is paid whoever finds the buyer' },
      { term: 'Days on market', means: 'How long a listing has been for sale' },
      { term: 'Net sheet', means: 'An estimate of the money a seller walks away with' },
    ],
    homework: {
      deed: 'Make a one-page CMA for a house near you',
      how: 'Pick a house in your neighborhood. On a home search site or your county records, find three similar homes sold in the last six months and two active ones. List price, size and days on market, then write the price you would suggest and why.',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 're204-2',
    title: 'Marketing a home: the MLS, photos and open houses',
    minutes: 14,
    goals: [
      'Describe how the MLS works and what an entry must hold',
      'Write a listing description that is true, specific and fair',
      'Read months of supply and plan showings and open houses',
    ],
    steps: [
      {
        say: 'A listing is a product, and you are the one marketing it. The tools are an MLS entry, good photos, honest words and a plan for showings.',
        board: {
          title: 'Marketing a Home',
          lines: [
            'The MLS: one entry reaches every buyer\'s agent',
            'Photos sell the click',
            'The description: true, specific and fair',
            'Showings and open houses',
            'Reading the market: months of supply',
          ],
        },
      },
      { say: 'The MLS, the multiple listing service, is a database run by local brokers. Members enter listings, and the entries feed the big home search sites.' },
      {
        say: 'An entry holds facts and a public description. Know which fields are public and which are private.',
        board: {
          title: 'What goes in an MLS entry',
          lines: [
            'Price, address, beds, baths, square feet, lot size',
            'Property type, year built, taxes, HOA dues',
            'Photos, floor plan, virtual tour',
            'Remarks: the public description',
            'Showing instructions: private, for agents',
          ],
        },
      },
      { say: 'Accuracy is your risk. If the square footage is wrong, a buyer may have relied on it. Say where the number came from, and write "approximately."' },
      { say: 'Photos are the first showing. Buyers judge the thumbnail in seconds. Use daylight, declutter, open the blinds, and lead with the best view.' },
      {
        say: 'Now the words. Copy these four habits down.',
        board: {
          title: 'The description',
          lines: [
            'Lead with the biggest real benefit',
            'Specific beats vague: "new roof, 2022" beats "well kept"',
            'Facts must be true and checkable',
            'Describe the home, never the people you want to buy it',
          ],
        },
      },
      { say: 'Opinion words like "charming" are fine. That is puffery. A false fact is not: "new furnace" when it is twelve years old is a misrepresentation.' },
      {
        say: 'Fair housing law shapes every ad. The federal Fair Housing Act protects seven classes, and many states and cities add more. Check yours.',
        board: {
          title: 'Fair housing in ads',
          lines: [
            'Federal classes: race, color, religion, sex, national origin',
            'Also familial status and disability',
            'Do not describe who should live there',
            'Not "perfect for a young family" or "exclusive"',
            'Say what the home has and what is nearby',
          ],
        },
      },
      {
        check: {
          ask: 'Which description is safest under fair housing law?',
          replies: [
            'Perfect for a young couple starting out',
            'Quiet, safe neighborhood for families',
            'Three bedrooms, fenced yard, one block from Lincoln Park',
            'Ideal for retirees who like quiet',
          ],
          right: 2,
          why: 'Only the third describes the home and its location. The others tell a person whether they belong, which can steer by familial status, or by age or marital status where the law protects them.',
        },
      },
      { say: 'Showings: use a lockbox or appointments, ask the seller to step out with pets, and gather feedback. Never reveal why they are moving.' },
      { say: 'An open house is also a way to meet buyers. Use a sign-in sheet, know your exits, tell someone your plan, and never tour alone if you feel uneasy.' },
      { say: 'Many open house visitors have no agent. Be honest and friendly, but you work for the seller, so give no advice that hurts the seller.' },
      {
        say: 'Last tool: months of supply. It tells you whether sellers or buyers have the upper hand, and so how aggressively to market.',
        board: {
          title: 'Months of supply',
          lines: [
            'Months = active listings ÷ homes sold per month',
            'Under about 4 months: sellers have the edge',
            'About 4 to 6 months: roughly balanced',
            'Over about 6 months: buyers have the edge',
            'Rough rules; they vary from place to place',
          ],
        },
      },
      {
        check: {
          ask: 'A town has 90 active listings and 45 sales a month. What does that suggest?',
          replies: [
            'A buyer\'s market: homes will sit',
            'Balanced, so price as usual',
            'A seller\'s market: 2 months of supply',
            'No information, since prices are unknown',
          ],
          right: 2,
          why: '90 ÷ 45 = 2 months. That is tight supply, which favors sellers. Homes priced well may sell fast, perhaps with several offers.',
        },
      },
      {
        code: {
          title: 'Write the listing description',
          kind: 'write',
          prompt: 'Write the public remarks for a listing in 3 to 5 sentences: 3 bedrooms, 2 baths, 1,650 square feet, a new roof from 2022, a fenced yard, and Lincoln Park one block away. Describe the home. Say nothing about who should buy it.',
          starter: 'Perfect for a young family! This charming home is in a safe, exclusive neighborhood. Won\'t last!',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Between 35 and 80 words', words: [35, 80] },
            { name: 'Gives the bedrooms (3 or three)', uses: '(3|three)[ -]?(bed|br)', flags: 'i' },
            { name: 'Gives the square footage (1,650)', uses: '1,?650' },
            { name: 'Mentions the roof', uses: 'roof', flags: 'i' },
            { name: 'Mentions the park', uses: 'park', flags: 'i' },
            { name: 'Never says who should buy', lacks: 'perfect for|ideal for|great for|exclusive|safe (neighborhood|area)|young (family|couple)|families|couples|retire|adults? only|no kids', flags: 'i' },
          ],
          hints: [
            'Start with the facts: bedrooms, baths and the 1,650 square feet.',
            'Add the new roof (2022), the fenced yard and Lincoln Park one block away.',
            'Check the words for any that describe a kind of person. Cut them.',
          ],
          solution: 'Three bedrooms, two baths and 1,650 square feet make this home easy to live in. The roof is new, installed in 2022, and the fenced yard is ready for a garden or a dog. Lincoln Park is one block away. Call today to schedule a showing.',
          review: 'Look for true, specific facts from the prompt, and no words that describe the kind of person who should buy the home (familial status, age, and so on).',
          after: 'That description sells the house and would pass a fair housing review.',
        },
      },
      {
        solve: {
          title: 'Months of supply',
          prompt: 'A market has 420 active listings and about 70 homes sell each month. How many months of supply is that?',
          answer: 6,
          tolerance: 0.1,
          unit: 'months',
          accept: ['6 months', '6.0'],
          hints: [
            'Months of supply = active listings ÷ sales per month.',
            '420 ÷ 70.',
          ],
          solution: '420 ÷ 70 = 6 months. That is about balanced, edging toward buyers. You would price carefully and market well rather than expect a bidding war.',
          after: 'Six months. Balanced. The market tells you how hard to push.',
        },
      },
      { pause: 'Any questions on marketing? Fair housing questions are always welcome, and the rules are easier to learn here than in a complaint.' },
      {
        explain: {
          ask: 'Explain why a listing description should describe the home and never the kind of person who should buy it.',
          look: ['fair housing', 'steering', 'familial', 'protected', 'home'],
          model: 'Fair housing law protects classes of people from being steered or turned away. Saying a home is perfect for a certain kind of person can signal that others are not welcome. Describing the home and its location is accurate and fair to everyone.',
        },
      },
      { say: 'The house is on the market. Now the other side of the table: buyers.' },
    ],
    recap: [
      'The MLS is a broker-run database; its entries feed the home search sites. Accuracy is your responsibility.',
      'Great photos and specific, true descriptions sell. Puffery is fine; a false fact is not.',
      'Ads describe the home and its location, never the people who should live there.',
      'Months of supply = active listings ÷ monthly sales: under about 4 favors sellers, over about 6 favors buyers.',
    ],
    words: [
      { term: 'MLS', means: 'Multiple listing service: the broker-run database of homes for sale' },
      { term: 'Puffery', means: 'Opinion or hype in an ad that is not a statement of fact' },
      { term: 'Steering', means: 'Guiding people toward or away from areas based on a protected class' },
      { term: 'Months of supply', means: 'Active listings divided by homes sold per month' },
      { term: 'Lockbox', means: 'A box holding the house key for authorized agents' },
    ],
    homework: {
      deed: 'Critique one real listing and rewrite its description',
      how: 'Pick a listing online. Rate its first photo and its description. Mark every vague phrase and any wording that describes people instead of the home. Then rewrite the description in four sentences using only facts.',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 're204-3',
    title: 'Working with buyers: agreements, showings and offers',
    minutes: 14,
    goals: [
      'Explain the buyer representation agreement and why it comes first',
      'Describe the parts of an offer, and what earnest money is',
      'Compare two offers by what the seller actually keeps',
    ],
    steps: [
      {
        say: 'Buyers are where many careers begin. The sequence is simple: agree on how you will work, find the home, then write the offer.',
        board: {
          title: 'Working With Buyers',
          lines: [
            'The written agreement comes first',
            'Needs, wants and a pre-approval letter',
            'Showings: listen, do not steer',
            'The offer is more than a price',
            'Compare offers by what the seller keeps',
          ],
        },
      },
      { say: 'Since August 2024, MLS rules from the industry settlement require a written agreement with a buyer before an agent tours a home. Check your state.' },
      {
        say: 'The agreement sets the terms of the relationship, and almost every term is negotiable.',
        board: {
          title: 'Buyer representation agreement',
          lines: [
            'Parties: the buyer and the brokerage',
            'Term: how long it lasts',
            'Services: what the agent will do',
            'Compensation: the amount and who pays it',
            'Ending: how either side can end it early',
          ],
        },
      },
      { say: 'Next, a conversation. Ask for the buyer\'s must-haves, nice-to-haves, budget and timeline. Write them down. They are your map for every showing.' },
      { say: 'Dev got pre-approved before looking at one house. A lender checked his credit, income and assets, so sellers take his offer seriously.' },
      { say: 'A pre-qualification is a quick estimate from numbers the buyer states. A pre-approval is verified, and a letter says so. See RE 201.' },
      { say: 'Fair housing applies to buyers too. Never steer a buyer toward or away from an area. Give neutral facts and official sources.' },
      {
        check: {
          ask: 'A buyer asks, "Is this a good neighborhood for people like me?" What is the best response?',
          replies: [
            'Say which neighborhoods other people like them live in',
            'Say it is safe, if you think so',
            'Point to objective sources, like district data and official reports',
            'Refuse to show that area',
          ],
          right: 2,
          why: 'Opinions about who fits where can be steering. Objective, public sources let the buyer decide for themselves.',
        },
      },
      {
        say: 'Showings: preview homes first, plan the route, and ask what the buyer felt, not what you think. Take notes. Buyers\' reactions refine the search.',
      },
      {
        say: 'When a buyer finds a home, the offer is a package. Price is one piece. Copy the parts.',
        board: {
          title: 'Parts of an offer',
          lines: [
            'Price and earnest money',
            'Financing: loan type, down payment',
            'Contingencies: inspection, appraisal, financing',
            'Dates: closing and possession',
            'Terms: seller credits, items that stay',
          ],
        },
      },
      { say: 'Earnest money is a good-faith deposit. A neutral party like Gloria holds it in escrow, and it counts toward the buyer\'s cash at closing.' },
      {
        lab: {
          title: 'Write the offer at the closing table',
          at: 1,
          intro: 'Come to the closing table. Dev found a house and wants to offer $400,000. Let\'s build the offer, with Gloria watching the money.',
          steps: [
            { do: 'Set the price and deposit', see: 'Dev offers $400,000 with a $5,000 earnest money deposit. Gloria writes a receipt and puts it in escrow. It will be credited to Dev at closing.' },
            { do: 'Add the inspection contingency', see: 'The contract gives Dev 10 days to inspect. In that time he can ask for repairs or credits, or cancel, and his deposit is protected, as the contract says.' },
            {
              do: 'Test the contingency',
              ask: 'On day 6 the inspector finds a failed furnace. What are Dev\'s options?',
              replies: [
                'Ask for a repair or credit, or cancel under the contingency',
                'Nothing; he lost his deposit by offering',
                'Insist the seller pay his moving costs',
              ],
              right: 0,
              why: 'That is what the contingency is for. The details follow the contract, so read yours and your state\'s rules.',
            },
            { do: 'Choose the closing date', see: 'Dev picks 30 days. Gloria notes that a faster closing can make an offer stronger, but only if the lender can fund by then.' },
            {
              do: 'Think about the seller',
              ask: 'Which change makes the offer stronger without raising the price?',
              replies: [
                'Remove every protection for Dev, whatever the risk',
                'Raise the earnest money and shorten the closing, if Dev is comfortable',
                'Say nothing about the dates',
              ],
              right: 1,
              why: 'A larger deposit and an easy timeline signal commitment and certainty. Never waive a protection the buyer does not understand.',
            },
          ],
          record: 'In your own words: what earnest money is and who holds it.',
          after: 'Good. An offer is a package. Price is only the headline.',
        },
      },
      { say: 'In a competitive market, you compare by what the seller keeps, plus the risk each offer carries. Here is the method.' },
      {
        say: 'Commission is a percent of the price, so a higher price costs more commission. Include it.',
        board: {
          title: 'Compare by what the seller keeps',
          lines: [
            'Offer price',
            '− seller-paid costs the buyer asks for',
            '− commission (a percent of the price)',
            '= what the seller keeps before the payoff',
            'Then weigh risk: financing, appraisal, timing',
          ],
        },
      },
      {
        check: {
          ask: 'Offer 1: cash, no financing contingency, closing in 14 days. Offer 2: same price, loan, appraisal contingency, 45 days. Which carries less risk?',
          replies: [
            'Offer 2, because it has more protections',
            'Offer 1, because there is no loan to fail',
            'They are equal at the same price',
            'Offer 2, because slower closings are safer',
          ],
          right: 1,
          why: 'Cash removes the risks of loan approval and a low appraisal. Sellers often accept slightly less price for that certainty.',
        },
      },
      {
        solve: {
          title: 'Which offer nets more?',
          prompt: 'Offer A: $410,000, and the buyer asks the seller to pay $12,000 of closing costs. Offer B: $402,000 with no requests. Commission is 5% of the price. How much more does the seller keep with B, before the payoff?',
          answer: 4400,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$4,400', '4400'],
          hints: [
            'For each offer: price − requested costs − 5% commission.',
            'A: 410,000 − 12,000 − 20,500 = $377,500. Now work out B.',
          ],
          solution: 'A: 410,000 − 12,000 − 20,500 = $377,500. B: 402,000 − 20,100 = $381,900. B keeps $4,400 more, even though its price is lower.',
          after: 'The headline price is not the whole story. Show your seller this arithmetic.',
        },
      },
      { pause: 'Questions? Offers and contingencies feel like a lot at first. Ask now, and we will work another case.' },
      {
        note: {
          prompt: 'In your own words: three things besides price that make an offer stronger for a seller.',
          example: 'Cash or a strong pre-approval, fewer contingencies, a fast or flexible closing date, a larger earnest money deposit.',
        },
      },
      { say: 'The offer is in. Now the part where people either keep their cool or lose a deal: negotiation.' },
    ],
    recap: [
      'A written buyer agreement comes before touring: its terms, length and pay are negotiable.',
      'A pre-approval is verified by a lender, and sellers trust it more than a pre-qualification.',
      'An offer is a package: price, deposit, financing, contingencies, dates and terms.',
      'Compare offers by what the seller keeps after concessions and commission, and by risk.',
    ],
    words: [
      { term: 'Buyer representation agreement', means: 'The written contract between a buyer and a brokerage' },
      { term: 'Pre-approval', means: 'A lender\'s verified commitment to lend up to an amount' },
      { term: 'Earnest money', means: 'A good-faith deposit held in escrow and credited at closing' },
      { term: 'Contingency', means: 'A condition that lets a party cancel or renegotiate' },
      { term: 'Steering', means: 'Guiding a buyer toward or away from an area by a protected class' },
    ],
    homework: {
      deed: 'Build a needs-and-wants sheet and score two homes against it',
      how: 'Imagine you are buying. Write your three must-haves, five nice-to-haves, budget and timeline. Then score two listings on that sheet and write the offer terms you would use for the better one.',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 're204-4',
    title: 'Negotiation, fair dealing and building a client base',
    minutes: 14,
    goals: [
      'Run a negotiation using counteroffers and interests, not just price',
      'Apply fair dealing and confidentiality duties',
      'Plan a simple business: income math and a client base',
    ],
    steps: [
      {
        say: 'Last lesson. Negotiation, doing right by everyone, and the habits that keep an agent in business for decades.',
        board: {
          title: 'Negotiation and a Career',
          lines: [
            'A counteroffer is a new offer',
            'Interests beat positions',
            'Fair dealing is the law and the brand',
            'Keep the deal on its timeline',
            'A client base grows by being useful',
          ],
        },
      },
      { say: 'You negotiate for your client\'s goals. Price is one lever. Dates, repairs, credits and a rent-back (the seller stays after closing) are others.' },
      {
        say: 'The counteroffer is a legal tool. Any change to an offer\'s terms is a counter. It rejects the earlier offer and becomes a new one.',
        board: {
          title: 'Offer, counter, accept',
          lines: [
            'Offer: $380,000, close in 30 days',
            'Counter: $392,000, close in 30 days',
            'Counter-counter: $386,000, seller pays $3,000',
            'Acceptance must match the latest terms exactly',
            'Each counter ends the one before it',
          ],
        },
      },
      { say: 'So a buyer who gets a counter cannot go back and accept the original. And always put changes in writing, with an expiration time.' },
      {
        check: {
          ask: 'A buyer offers $380,000. The seller counters at $392,000. Can the buyer now accept the original $380,000 offer?',
          replies: [
            'Yes, until the seller signs',
            'Yes, if the buyer tells the agent first',
            'No: the counter ended the original offer',
            'Only if the seller\'s agent agrees by phone',
          ],
          right: 2,
          why: 'A counter rejects and replaces the earlier offer. Only a new offer from the buyer, or a new acceptance of the latest counter, creates a deal.',
        },
      },
      { say: 'Gloria\'s lesson from thousands of tables: positions are what people say; interests are why. The seller says $400,000. The interest may be a date.' },
      {
        check: {
          ask: 'A seller will not go below $400,000. Which question best uncovers what the seller really needs?',
          replies: [
            'Is that your final answer?',
            'What does your timeline look like after closing?',
            'Do you know the buyer has other houses?',
            'How low would you go?',
          ],
          right: 1,
          why: 'Timeline questions find interests: a date, a move, a purchase of their own. Then you can trade what costs your buyer little and means a lot to the seller.',
        },
      },
      {
        say: 'Your duties. Loyalty and confidentiality to your own client. Honesty and fair treatment to everyone else.',
        board: {
          title: 'Fair dealing',
          lines: [
            'Be loyal and keep your own client\'s confidences',
            'Never reveal a client\'s bottom line',
            'Be honest and fair with everyone else',
            'Never lie about a material fact',
            'Treat everyone the same under fair housing law',
          ],
        },
      },
      { say: 'Dual agency means one brokerage represents both sides, with written consent. It is allowed in some states, banned in others. Check yours.' },
      {
        lab: {
          title: 'Run a negotiation at the closing table',
          at: 1,
          intro: 'Come to the closing table. I will play the seller\'s agent. Your buyer wants the house the seller listed at $400,000.',
          steps: [
            { do: 'Read the counter', see: 'Your buyer offered $380,000 and a 30-day closing. The seller countered at $392,000.' },
            {
              do: 'Think about the first offer',
              ask: 'What happened to the original $380,000 offer?',
              replies: [
                'It stays open beside the counter',
                'It ended when the seller countered',
                'It became the lowest price the seller can take',
              ],
              right: 1,
              why: 'A counter rejects the original. Whatever comes next is a new offer.',
            },
            { do: 'Ask the seller\'s agent about timing', see: 'The listing agent says the sellers are buying a new home and need three weeks after closing to move out.' },
            {
              do: 'Choose your move',
              ask: 'What is the best way to use that information?',
              replies: [
                'Insist on a 30-day closing and no extra time',
                'Tell the seller\'s agent your buyer\'s maximum price',
                'Offer a three-week rent-back in return for a lower price',
              ],
              right: 2,
              why: 'The seller wants time; your buyer may not mind giving it. Trading time for price serves both. Never reveal your buyer\'s maximum.',
            },
            { do: 'Write the counter-counter', see: 'Your buyer counters $386,000 with a three-week rent-back, all else unchanged, expiring tomorrow at 5 PM. The seller accepts. Gloria opens an escrow file.' },
            {
              do: 'Review your duties',
              ask: 'Which action would have broken your duty to your buyer?',
              replies: [
                'Telling the seller\'s agent your buyer can stretch to $395,000',
                'Asking when the seller wants to move',
                'Proposing a rent-back',
              ],
              right: 0,
              why: 'Revealing a client\'s limit hands away their bargaining power. Asking questions and proposing trades is the job.',
            },
          ],
          record: 'In your own words: one thing you learned about an interest behind a price.',
          after: 'That is a negotiation: listen, trade what is cheap for what is dear, protect your client\'s limit.',
        },
      },
      {
        say: 'After acceptance, you manage the calendar. Every deal has dates that cannot slip.',
        board: {
          title: 'A deal\'s timeline',
          lines: [
            'Accepted offer: earnest money due in a few days',
            'Inspection period and repair requests',
            'Appraisal and loan approval',
            'Final walk-through, just before closing',
            'Closing and the keys',
          ],
        },
      },
      { say: 'Calendar every deadline the day the offer is accepted. Update your client every week. Most deals hit a rough patch; calm updates keep them moving.' },
      {
        say: 'Now your business. Most agents are self-employed, paid only at closings. People who stay do a few simple things, every month.',
        board: {
          title: 'A simple client base',
          lines: [
            'Sphere: everyone who knows and trusts you',
            'Stay in touch: a note or a call every few months',
            'Be useful: market news, a vendor\'s name, a favor',
            'After a good result, ask for introductions',
            'Track it all in a simple list or CRM',
          ],
        },
      },
      { say: 'Follow the contact rules. In the U.S., Do Not Call and consent rules apply to cold calls and texts. Most states make ads show your brokerage.' },
      {
        solve: {
          title: 'Plan your year',
          prompt: 'Suppose your average sale is $300,000 and you earn 2.5% on your side. Your brokerage keeps 30% of that. You want to take home $63,000 before expenses. If 1 in 10 people you talk to becomes a closed deal, how many people must you talk to?',
          answer: 120,
          tolerance: 0.5,
          unit: 'people',
          accept: ['120 people'],
          hints: [
            'Per sale: 2.5% × $300,000 = $7,500. You keep 70% of that.',
            '70% of $7,500 = $5,250 a sale. $63,000 ÷ $5,250 = 12 sales. Then multiply by 10.',
          ],
          solution: '$7,500 × 0.70 = $5,250 a sale. $63,000 ÷ $5,250 = 12 sales. At 1 closed deal per 10 people, 12 × 10 = 120 people in a year. (Rates and splits vary; they are negotiable.)',
          after: 'About ten conversations a month. This is why steady habits beat bursts of effort.',
        },
      },
      {
        check: {
          ask: 'Which habit best builds a client base for the long run?',
          replies: [
            'Advertise once and wait',
            'Contact past clients only when you need a listing',
            'Keep regular useful contact with the people who know and trust you',
            'Contact strangers by text without checking the rules',
          ],
          right: 2,
          why: 'Referrals come from trust that is kept warm. Contact must also follow the do-not-call and consent rules.',
        },
      },
      { pause: 'Any questions on the whole class? You are about to take the final test, so this is the time.' },
      {
        explain: {
          ask: 'Explain why an agent must keep a client\'s bottom line private but still be honest with the other side.',
          look: ['loyal', 'confidential', 'honest', 'material fact', 'limit'],
          model: 'My duty of loyalty means I protect my own client\'s interests and keep their limit confidential. But I may never lie about a material fact to anyone. Silence about my client\'s limit is fine; deception is not.',
        },
      },
      { say: 'That is the job: honest pricing, careful paperwork, fair dealing and steady contact. Welcome to the profession.' },
    ],
    recap: [
      'A counteroffer rejects the earlier offer and becomes a new one; acceptance must match the latest terms.',
      'Ask about interests, such as dates and needs, so you can trade cheaply for what matters.',
      'Be loyal to your own client and keep their limit private; be honest and fair with everyone.',
      'Calendars, steady updates and regular useful contact keep deals closing and clients returning.',
    ],
    words: [
      { term: 'Counteroffer', means: 'A change to an offer that rejects it and makes a new one' },
      { term: 'Rent-back', means: 'The seller stays in the home for a time after closing' },
      { term: 'Interest', means: 'The real need behind a stated position' },
      { term: 'Dual agency', means: 'One brokerage representing both buyer and seller, with consent' },
      { term: 'Sphere of influence', means: 'The people who know and trust you' },
      { term: 'Material fact', means: 'A fact that would affect a person\'s decision' },
    ],
    homework: {
      deed: 'List 25 people you know and plan to stay in touch with 3',
      how: 'Write the names of 25 people who know and trust you. Pick three, and write a short note to each that offers something useful or asks how they are. Send at least one.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Under which listing type is the broker paid no matter who finds the buyer, even if the seller does?',
    replies: [
      'Exclusive right to sell',
      'Exclusive agency',
      'Open listing',
      'Net listing',
    ],
    right: 0,
    why: 'Under an exclusive right to sell, the broker is paid whoever finds the buyer, including the seller. Exclusive agency lets the seller sell alone without a fee.',
  },
  {
    ask: 'Which comp is the strongest evidence for setting a list price?',
    replies: [
      'A neighbor\'s listing at $450,000',
      'A pending sale at $415,000',
      'A closed sale last month, nearby, at $410,000',
      'The price the seller paid ten years ago',
    ],
    right: 2,
    why: 'A closed, recent, nearby sale is a completed bargain. Listings are hopes, pending sales are not final, and an old price is stale.',
  },
  {
    ask: 'A home sells for $250,000. Commission is 6%, other closing costs 1%, and the mortgage payoff is $150,000. What does the seller net?',
    replies: ['$100,000', '$85,000', '$87,500', '$82,500'],
    right: 3,
    why: 'Commission $15,000 and costs $2,500: 250,000 − 15,000 − 2,500 − 150,000 = $82,500.',
  },
  {
    ask: 'Which listing remark is safest under fair housing law?',
    replies: [
      'Great for young professionals',
      'Four bedrooms, a new roof and a short walk to the park',
      'A family-friendly street',
      'An exclusive neighborhood of quiet adults',
    ],
    right: 1,
    why: 'Only the second describes the home and its location. The others describe who should live there, which can steer by familial status, or by age where the law protects it.',
  },
  {
    ask: 'A town has 150 active listings and 25 sales a month. What are the months of supply, and who has the edge?',
    replies: [
      '6 months: balanced, edging toward buyers',
      '3 months: sellers',
      '12 months: buyers',
      '0.17 months: sellers',
    ],
    right: 0,
    why: '150 ÷ 25 = 6 months, roughly balanced and edging toward buyers. Dividing the other way gives the meaningless 0.17.',
  },
  {
    ask: 'Under the MLS rule changes that took effect in 2024, what should be in place before an agent tours a buyer through a home?',
    replies: [
      'An offer of compensation posted on the MLS',
      'A pre-approval letter and nothing else',
      'A written agreement with the buyer',
      'A signed purchase contract',
    ],
    right: 2,
    why: 'A written buyer agreement should come first, with its terms and pay spelled out. Some states required it earlier. Check your own state.',
  },
  {
    ask: 'Offer A: $500,000 asking the seller to pay $15,000 of costs. Offer B: $490,000, no requests. Commission is 5%. Which nets the seller more?',
    replies: [
      'A, by $10,000',
      'They net the same',
      'A, by $500',
      'B, by $5,500',
    ],
    right: 3,
    why: 'A: 500,000 − 15,000 − 25,000 = $460,000. B: 490,000 − 24,500 = $465,500. B nets $5,500 more.',
  },
  {
    ask: 'A seller counters a buyer\'s offer. What is the legal effect on the buyer\'s original offer?',
    replies: [
      'It stays open for the seller to accept later',
      'It ends, and the counter is a new offer',
      'It rises to the counter\'s price automatically',
      'It binds the buyer to the seller\'s terms',
    ],
    right: 1,
    why: 'A counteroffer rejects the offer and creates a new one. The original cannot be accepted later unless it is made again.',
  },
  {
    ask: 'Your buyer will pay up to $395,000. The seller\'s agent asks, "What is your buyer\'s limit?" What do you do?',
    replies: [
      'Say $395,000, to speed things up',
      'Lie and say $370,000',
      'Say your buyer is flexible on price',
      'Decline to share it, and never state something false',
    ],
    right: 3,
    why: 'A client\'s limit is confidential. You may decline to answer, but you must never lie about a material fact.',
  },
  {
    ask: 'Which routine best builds a lasting client base?',
    replies: [
      'Send past clients something useful every few months',
      'Post one ad and wait for calls',
      'Call only people who have listed a home',
      'Buy a list of numbers and text them all',
    ],
    right: 0,
    why: 'Trust kept warm produces referrals. Cold texting must follow do-not-call and consent rules, and still rarely builds trust.',
  },
];
