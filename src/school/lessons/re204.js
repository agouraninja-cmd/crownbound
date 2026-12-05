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
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 're204-5',
    title: 'Practice: pricing on messy comps',
    minutes: 14,
    goals: [
      'Adjust a comparable sale toward your subject home, never the other way',
      'Use price per square foot as a quick check and know where it fails',
      'Spot the comps that should carry less weight, or none',
    ],
    steps: [
      {
        say: 'In unit one you priced a home from three tidy comps. Real streets are messier. Today you adjust, cross-check and throw out what does not belong.',
        board: {
          title: 'Pricing on Messy Comps',
          lines: [
            'Adjust the comp, never the subject',
            'Price per square foot as a sanity check',
            'Which comps deserve less weight',
            'Show your adjustments to the seller',
          ],
        },
      },
      { say: 'No two homes match. One has a garage, one a new kitchen, one sold with the seller paying the buyer’s costs. Adjustments let you compare fairly.' },
      { say: 'The rule is simple. The comp already sold. So you ask what it would have sold for if it matched your home, and you change the comp’s price.' },
      {
        say: 'If the comp has something your home lacks, subtract its value. If your home has something the comp lacks, add. Copy this example.',
        board: {
          title: 'Adjusting a comp',
          lines: [
            'Comp sold for $412,000',
            'It has a finished basement yours lacks: −$20,000',
            'Your home has a garage it lacks: +$10,000',
            'Adjusted comp: $412,000 − 20,000 + 10,000 = $402,000',
          ],
        },
      },
      { say: 'Where do the dollar figures come from? Not from your gut. Use paired sales, local cost data, or your broker’s guidance, and call them estimates.' },
      { say: 'RE 203 taught the full appraisal method. An agent uses the quick version, and says out loud that an appraiser may see it differently.' },
      {
        check: {
          ask: 'The comp has a pool worth about $15,000 in this area. Your subject has no pool. How do you adjust?',
          replies: [
            'Add $15,000 to the comp',
            'Subtract $15,000 from the comp',
            'Subtract $15,000 from your subject',
            'Make no adjustment, since pools are a taste',
          ],
          right: 1,
          why: 'The comp has more than your home, so you take the pool’s value out of the comp. You always change the comp, not the subject.',
        },
      },
      {
        say: 'Price per square foot is the fastest cross-check. Divide a sold price by its living area.',
        board: {
          title: 'Price per square foot',
          lines: [
            'Sold price ÷ living area',
            '$330,000 ÷ 1,500 sq ft = $220 a foot',
            'Multiply by your home’s size for a rough price',
            'Use it to check a price, never to set one',
          ],
        },
      },
      { say: 'It fails when sizes differ a lot. A kitchen and two baths cost the same in a small house, so small homes cost more per foot than big ones.' },
      {
        lab: {
          title: 'Adjust two comps at the wall of listings',
          at: 2,
          intro: 'Come to the wall of listings. Two sold sheets are pinned beside the sheet for your subject home. We will adjust both.',
          steps: [
            { do: 'Read the subject sheet', see: 'Subject: 1,600 sq ft, 3 bed, 2 bath, two-car garage, no pool, original kitchen.' },
            {
              do: 'Read comp A',
              ask: 'Comp A sold for $388,000. It matches, but has a one-car garage. The second bay is worth about $8,000. What do you do?',
              replies: ['Add $8,000 to comp A', 'Subtract $8,000 from comp A', 'Subtract $8,000 from the subject'],
              right: 0,
              why: 'Your subject has the second bay and the comp lacks it. So the comp would have sold for more with it: add $8,000, giving $396,000.',
            },
            {
              do: 'Read comp B',
              ask: 'Comp B sold for $401,000 with a new kitchen worth about $15,000. What is its adjusted price?',
              replies: ['$416,000', '$386,000', '$401,000'],
              right: 1,
              why: 'The comp has the better kitchen, so take $15,000 out: $401,000 − $15,000 = $386,000.',
            },
            {
              do: 'Compare the two',
              ask: 'Adjusted comps are $396,000 and $386,000. What range do they support?',
              replies: ['About $386,000 to $396,000', 'About $388,000 to $401,000', 'Above $401,000'],
              right: 0,
              why: 'The adjusted prices are the evidence. The unadjusted prices compare unlike homes.',
            },
          ],
          record: 'In your own words: why you change the comp’s price and not the subject’s.',
          after: 'That is the quick version of what an appraiser does. Show your seller the adjustments, not just the answer.',
        },
      },
      {
        say: 'Now the mistakes. Most bad prices come from bad comps, not bad math. Copy this list and check every CMA against it.',
        board: {
          title: 'Mistakes that sink a CMA',
          lines: [
            'Comps too old in a moving market',
            'Comps across a busy road or a school boundary',
            'List prices used as if they were sold prices',
            'One outlier carrying the whole price',
            'Adjusting the subject instead of the comp',
          ],
        },
      },
      { say: 'Choose comps by distance, age, size within about twenty percent, style and condition. With fewer than three good ones, widen the search and say so.' },
      {
        check: {
          ask: 'Four comps are similar. Which deserves least weight? A: sold 2 months ago. B: 4 months ago. C: a damaged foreclosure, as is. D: last month.',
          replies: ['Comp A', 'Comp B', 'Comp C', 'Comp D'],
          right: 2,
          why: 'A distressed sale is not a typical bargain between a willing buyer and seller, so it says little about a normal home. Note it, but lean on the others.',
        },
      },
      { say: 'One more term. A seller concession is money the seller pays toward the buyer’s costs. It props up the price, so the true price was lower.' },
      {
        solve: {
          title: 'A quick price from price per foot',
          prompt: 'A comp sold for $342,000 and has 1,520 sq ft of living area. Your subject has 1,700 sq ft. What rough price does the same price per square foot give your subject?',
          answer: 382500,
          tolerance: 500,
          unit: 'dollars',
          accept: ['$382,500', '382500'],
          hints: [
            'First find the comp’s price per square foot: $342,000 ÷ 1,520.',
            'That is $225 a foot. Multiply by 1,700.',
          ],
          solution: '342,000 ÷ 1,520 = $225 a foot. 225 × 1,700 = $382,500. Treat it as a rough check beside your adjusted comps.',
          after: 'A rough check. Now compare it with your adjusted comps.',
        },
      },
      {
        solve: {
          title: 'Adjust a comp fully',
          prompt: 'A comp sold for $425,000. The seller paid $6,000 of the buyer’s costs. The comp has a finished basement worth $18,000 and a second garage bay worth $9,000. Your subject has neither. What is the adjusted comp?',
          answer: 392000,
          tolerance: 100,
          unit: 'dollars',
          accept: ['$392,000', '392000'],
          hints: [
            'The concession lowers the true price. The basement and the bay are extras the subject lacks.',
            'Subtract all three: 6,000, 18,000 and 9,000.',
          ],
          solution: '425,000 − 6,000 (concession) − 18,000 (basement) − 9,000 (bay) = $392,000.',
          after: 'Right. Three adjustments, all downward, because the comp had more than your home.',
        },
      },
      { pause: 'Questions on adjustments? Where the dollar figures come from is the question every good agent keeps asking.' },
      {
        note: {
          prompt: 'In your own words: three reasons to give a comp less weight, or to drop it.',
          example: 'It sold long ago in a moving market, it was a distressed sale, or it sits across a busy road. I would say which comps I set aside and why.',
        },
      },
      { say: 'You can now defend a price line by line. Next, the numbers that show which way the whole market is moving.' },
    ],
    recap: [
      'Adjust the comp toward your subject: subtract what the comp has extra, add what it lacks.',
      'Take seller concessions out of a comp’s price, since they propped it up.',
      'Price per square foot is a quick check. It misleads when the sizes differ a lot.',
      'Drop or down-weight old, distant, distressed or outlier comps, and say that you did.',
    ],
    words: [
      { term: 'Adjustment', means: 'A dollar change to a comp’s price to match the subject' },
      { term: 'Subject', means: 'The home being priced' },
      { term: 'Price per square foot', means: 'Sold price divided by living area' },
      { term: 'Seller concession', means: 'Money the seller pays toward the buyer’s costs' },
      { term: 'Distressed sale', means: 'A forced sale such as a foreclosure, often as is' },
    ],
    homework: {
      deed: 'Adjust three sold homes toward one house near you',
      how: '1. Pick a house near you as your practice subject. 2. On a home search site, find three similar homes sold in the last six months. 3. For each, write what it has that your subject lacks, and the reverse, with your dollar guess. 4. Adjust the price of each comp and note the range they give. 5. Save the page.',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 're204-6',
    title: 'Practice: reading the market and writing an update',
    minutes: 13,
    goals: [
      'Compute a median, a sale-to-list ratio and a percent change',
      'Say what a month of market numbers does and does not show',
      'Write a short market update without predictions or steering',
    ],
    steps: [
      {
        say: 'Clients ask, “How is the market?” A good agent answers with a few numbers and a plain sentence. Today you practice both.',
        board: {
          title: 'Reading the Market',
          lines: [
            'The five numbers agents quote',
            'Median beats average',
            'Sale-to-list ratio and percent change',
            'A market update with no promises',
          ],
        },
      },
      {
        say: 'Five numbers cover most of it. Your MLS can give them for any area and any month. Copy them down.',
        board: {
          title: 'The five numbers',
          lines: [
            'Median sold price',
            'Median days on market',
            'Sale-to-list ratio: sold price ÷ list price',
            'Months of supply: active ÷ sold a month',
            'New listings and pending sales',
          ],
        },
      },
      { say: 'Use the median, the middle price, not the average. A single mansion sale drags an average up and says nothing about the typical home.' },
      {
        say: 'Here is why. Seven sales, one of them a giant. Look at the two ways of summarizing.',
        board: {
          title: 'Median or average?',
          lines: [
            'Sales: 310, 325, 330, 335, 340, 355, 780 (thousands)',
            'Middle value: $335,000',
            'Average: about $396,000',
            'The average sits above six of the seven sales',
          ],
        },
      },
      {
        check: {
          ask: 'Six homes sell for about $300,000 and one for $1,500,000. Which number best describes a typical sale?',
          replies: ['The average', 'The median', 'The highest price', 'The total of all sales'],
          right: 1,
          why: 'The median ignores how extreme the top sale is. The average is pulled up by the single big sale and describes no real home.',
        },
      },
      { say: 'The sale-to-list ratio shows who has the leverage. A home that lists at $400,000 and sells for $392,000 sold at 98 percent of list.' },
      { say: 'Above 100 percent, buyers are bidding up. Around 95 or lower, buyers are negotiating hard. It is a sign of the mood, not a law.' },
      { say: 'Always compare with the same month last year. Housing is seasonal, so a spring number against a winter number misleads.' },
      { say: 'Small areas are noisy. A neighborhood with six sales a month can swing from one deal. Use three or six months, and say how many sales you counted.' },
      {
        check: {
          ask: 'A client sees that last month’s median price dipped 1 percent and says prices are crashing. What is your best reply?',
          replies: [
            'Agree, and tell them to wait',
            'Tell them it will rebound next month',
            'Show the year-over-year change and the trend, and note that one month is noisy',
            'Tell them the numbers do not matter',
          ],
          right: 2,
          why: 'A month of sales, especially in a small area, can swing for many reasons. Show the longer trend and avoid predictions in either direction.',
        },
      },
      {
        say: 'Two guardrails for market writing. Never promise a future. And describe homes and data, never the kind of people who live in a place.',
        board: {
          title: 'Guardrails for a market update',
          lines: [
            'Report what happened, not what will happen',
            'No “best time to buy” or “prices will rise”',
            'Say where the data came from and its dates',
            'No words about who lives or belongs in an area',
          ],
        },
      },
      { say: 'If a client asks about schools or safety, do not give your opinion. Point to official sources, such as the school district’s site, and let them judge.' },
      { say: 'Name your source and the dates in every update. “Local MLS, May” lets the client check you, and it keeps you honest about what the numbers cover.' },
      {
        solve: {
          title: 'The median of seven',
          prompt: 'Seven homes sold at $310,000, $325,000, $330,000, $335,000, $340,000, $355,000 and $780,000. What is the median price?',
          answer: 335000,
          tolerance: 100,
          unit: 'dollars',
          accept: ['$335,000', '335000'],
          hints: [
            'The prices are already in order. The median is the middle one.',
            'With seven prices, the middle is the fourth.',
          ],
          solution: 'In order, the fourth of seven is $335,000. The average, about $396,000, is lifted by the $780,000 sale.',
          after: 'The middle one. That is the number to quote.',
        },
      },
      {
        solve: {
          title: 'Percent change in the median',
          prompt: 'The median price in a neighborhood is $335,000 this May. Last May it was $322,000. What is the percent increase? Round to the nearest whole percent.',
          answer: 4,
          tolerance: 0.1,
          unit: 'percent',
          accept: ['4%', '4 percent'],
          hints: [
            'Percent change = (new − old) ÷ old.',
            '$13,000 ÷ $322,000 is about 0.04.',
          ],
          solution: '335,000 − 322,000 = 13,000. 13,000 ÷ 322,000 = 0.0404, about 4 percent.',
          after: 'Four percent a year. Now put it in a sentence a client can use.',
        },
      },
      {
        code: {
          title: 'Write a market update',
          kind: 'write',
          prompt: 'Write a market update of 3 to 5 sentences for a client. Data for May: median sold price $335,000 (up from $322,000 last May), median 21 days on market, homes sold at 98 percent of list, 2.1 months of supply. Report only what happened.',
          starter: 'Great news: prices will keep rising, so now is the best time to buy in this safe, family neighborhood!',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Between 40 and 90 words', words: [40, 90] },
            { name: 'Gives the median price (335,000)', uses: '335,?000' },
            { name: 'Mentions days on market (21)', uses: '21' },
            { name: 'Mentions the sale-to-list figure (98)', uses: '98' },
            { name: 'Mentions months of supply (2.1)', uses: '2\\.1' },
            { name: 'Makes no promise or prediction', lacks: 'will keep|will rise|will go up|will drop|guarantee|best time|can not lose|always|never fall', flags: 'i' },
            { name: 'Says nothing of who lives there', lacks: 'safe|family|families|exclusive|desirable people|good people', flags: 'i' },
          ],
          hints: [
            'Start with the median price and compare it with last May.',
            'Add the days on market, the 98 percent and the 2.1 months of supply.',
            'Delete any sentence that says what will happen or who lives there.',
          ],
          solution: 'The median sold price in May was $335,000, up from $322,000 a year earlier. Homes sold in a median of 21 days. They closed at about 98 percent of the list price. There are about 2.1 months of supply, which is a tight market. These figures come from the local MLS for May.',
          review: 'Look for only facts and figures from the prompt, a source and date, no predictions, and no words about the people of the neighborhood.',
          after: 'That update tells the client what happened and leaves the decisions to them.',
        },
      },
      { pause: 'Any questions? Market talk is where careless promises and unfair words creep in, so ask now.' },
      {
        explain: {
          ask: 'Explain why the median is a better summary of home prices than the average.',
          look: ['median', 'middle', 'average', 'outlier', 'typical'],
          model: 'The median is the middle sale, so one very expensive or very cheap sale cannot move it much. The average is pulled by outliers and can describe a price almost no home sold for. The median is closer to a typical home.',
        },
      },
      { say: 'Numbers in hand, you are ready for the buyer’s side of the table, where the numbers decide whether an offer works.' },
    ],
    recap: [
      'Quote the median price, days on market, sale-to-list ratio and months of supply.',
      'The median resists outliers. Compare with the same month last year, not last month.',
      'A market update reports what happened and where the data came from, and promises nothing.',
      'Describe homes and data, never the people who live in a place.',
    ],
    words: [
      { term: 'Median', means: 'The middle value when numbers are put in order' },
      { term: 'Sale-to-list ratio', means: 'Sold price divided by list price' },
      { term: 'Year over year', means: 'Compared with the same period a year earlier' },
      { term: 'Outlier', means: 'A value far from the others' },
    ],
    homework: {
      deed: 'Write a one-paragraph market update for your area',
      how: '1. On a home search site or a market report page, find the median sold price, days on market and sale-to-list ratio for your town or zip code, this month and a year ago. 2. Write four sentences that report them, with the date and source. 3. Check them for any promise or any word about people. 4. Save the paragraph.',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 're204-7',
    title: 'Practice: the numbers behind a buyer’s offer',
    minutes: 14,
    goals: [
      'Count contract deadlines from the day of acceptance',
      'Work out earnest money, cash due and an appraisal gap',
      'Explain the risks of an escalation clause',
    ],
    steps: [
      {
        say: 'An offer is a promise full of numbers and dates. Miss one of them and a buyer can lose money or the house. Today you practice getting them right.',
        board: {
          title: 'The Numbers Behind an Offer',
          lines: [
            'Earnest money and cash due',
            'Deadlines counted from acceptance',
            'The appraisal gap',
            'Escalation clauses and their risks',
          ],
        },
      },
      { say: 'Earnest money is the buyer’s deposit, held by a title company, escrow officer or brokerage. It is often one to three percent, and it varies by place.' },
      { say: 'It is not an extra cost. It is credited toward the buyer’s cash at closing. But a buyer who breaks the contract without a contingency can lose it.' },
      {
        say: 'Deadlines come from the day the contract is accepted. Check the contract: some count calendar days and some count business days. Copy this timeline.',
        board: {
          title: 'Counting from acceptance',
          lines: [
            'Accepted Monday, June 3 is day zero',
            'Inspection, 7 days: June 10',
            'Appraisal, 21 days: June 24',
            'Loan commitment, 30 days: July 3',
            'Closing, 35 days: July 8',
          ],
        },
      },
      { say: 'Contracts treat weekend and holiday deadlines differently. Read the clause, and put every date on a calendar the day you sign.' },
      {
        check: {
          ask: 'The inspection contingency ends Friday. The buyer finds a roof problem on Monday. What is the usual result?',
          replies: [
            'The buyer can still back out for free',
            'The deadline passed, so the buyer can usually only ask the seller for help',
            'The seller must pay for the roof',
            'The contract is void',
          ],
          right: 1,
          why: 'After a contingency expires, the buyer generally loses that protection. The buyer can ask for help, but the seller does not have to agree.',
        },
      },
      {
        lab: {
          title: 'Count the deadlines at the closing table',
          at: 1,
          intro: 'Come to the closing table. A fresh contract lies on it. We will put every date on the calendar before anyone leaves.',
          steps: [
            { do: 'Read the contract', see: 'Accepted Monday, June 3. Inspection 7 calendar days. Appraisal 21 days. Loan commitment 30 days. Closing 35 days. Earnest money due 3 days after acceptance.' },
            {
              do: 'Count the earnest money',
              ask: 'On what date is the earnest money due?',
              replies: ['June 6', 'June 10', 'June 3'],
              right: 0,
              why: 'Three days after June 3 is June 6. Late earnest money can put the buyer in default, so it goes on the calendar first.',
            },
            {
              do: 'Count the inspection',
              ask: 'The inspection period is 7 calendar days. When does it end?',
              replies: ['June 9', 'June 10', 'June 11'],
              right: 1,
              why: 'June 3 plus 7 days is June 10. Book the inspector right away so a report is in hand with time to respond.',
            },
            { do: 'Mark the loan deadline', see: 'Day 30 is July 3, the day before a holiday. You tell the buyer to push the lender to finish early, since offices may close.' },
          ],
          record: 'In your own words: what you would do on the day a contract is accepted.',
          after: 'Dates on a calendar the same day. Contracts are kept or lost by the calendar.',
        },
      },
      {
        say: 'Now the appraisal gap. A lender lends on the lower of the price and the appraised value. If the appraisal is low, someone has to cover the difference.',
        board: {
          title: 'The appraisal gap',
          lines: [
            'Lender uses the lower of price and appraisal',
            'Price $400,000. Appraisal $390,000',
            'At 80% loan-to-value, the loan is 80% of $390,000 = $312,000',
            'The buyer needs $400,000 − $312,000 in cash',
          ],
        },
      },
      { say: 'A low appraisal leaves options: renegotiate, split the difference, bring more cash, ask for a second look, or walk away if a contingency allows.' },
      { say: 'An escalation clause says, “I will pay $2,000 over any other offer, up to $420,000.” It can win, but it shows your cap, and the appraisal may be low.' },
      {
        check: {
          ask: 'What is a main risk of an escalation clause for the buyer?',
          replies: [
            'It cannot raise the price',
            'It is illegal',
            'It reveals the buyer’s ceiling and may push the price above the appraised value',
            'It cancels the earnest money',
          ],
          right: 2,
          why: 'The seller sees how high the buyer will go, and a price pushed up by bidding may exceed what the appraiser finds. That leaves a gap for the buyer to fill.',
        },
      },
      {
        solve: {
          title: 'Cash due at closing',
          prompt: 'A buyer offers $385,000, puts down 10%, and pays earnest money of 1.5% of the price, which is credited toward the down payment. How much more cash does the buyer owe toward the down payment at closing?',
          answer: 32725,
          tolerance: 10,
          unit: 'dollars',
          accept: ['$32,725', '32725'],
          hints: [
            'Down payment = 10% × $385,000. Earnest money = 1.5% × $385,000.',
            'Down payment $38,500, earnest money $5,775. Subtract.',
          ],
          solution: '10% of 385,000 = 38,500. 1.5% of 385,000 = 5,775. 38,500 − 5,775 = $32,725 still due toward the down payment. Closing costs are extra.',
          after: 'Right. Earnest money is credited, not lost.',
        },
      },
      {
        solve: {
          title: 'The appraisal gap in dollars',
          prompt: 'A buyer offers $400,000 with 20% down and a $320,000 loan. The home appraises at $390,000. The lender lends 80% of the lower of price and appraisal. How much extra cash does the buyer need to keep the contract price? Ignore closing costs.',
          answer: 8000,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$8,000', '8000'],
          hints: [
            'The lender now lends 80% of $390,000.',
            'The loan is $312,000. The buyer must still pay $400,000 in all.',
          ],
          solution: '80% of 390,000 = 312,000. The buyer must cover 400,000 − 312,000 = 88,000, which is $8,000 more than the planned $80,000 down payment.',
          after: 'Eight thousand dollars. Some buyers can pay it, and some need to renegotiate.',
        },
      },
      {
        say: 'Most offer mistakes are small ones. Copy this list and run every offer past it before you send it.',
        board: {
          title: 'Offer mistakes',
          lines: [
            'Earnest money sent late',
            'Calendar days mixed up with business days',
            'Contingency dates not on a calendar',
            'Offer does not match the seller’s last counter',
            'Buyer’s cash never checked against the price',
          ],
        },
      },
      { say: 'Wire fraud is a real danger at this stage. Before a buyer wires money, call the title company on a number you already know, never one from an email.' },
      { say: 'Offers also say who pays for what, such as a home warranty or the title policy. Custom varies by place, so ask your broker and write it down.' },
      { pause: 'Questions? Dates and deposits are where a good deal is lost by a tiny slip, so ask about any of them.' },
      {
        note: {
          prompt: 'In your own words: how you would explain an appraisal gap to a nervous first-time buyer.',
          example: 'The lender will only lend on what the home appraises for. If it is lower than my price, I need to cover the gap, ask the seller to lower the price, or step back.',
        },
      },
      { say: 'You can now check the math of an offer. Next, the talk around it: objections, counters and the hard conversations.' },
    ],
    recap: [
      'Earnest money is credited toward the buyer’s cash at closing, but can be lost if the buyer defaults.',
      'Count every deadline from acceptance, check calendar or business days, and calendar them that day.',
      'A lender lends on the lower of price and appraisal, which can leave the buyer a gap.',
      'An escalation clause can win but shows the buyer’s limit and risks the appraisal.',
    ],
    words: [
      { term: 'Earnest money', means: 'The buyer’s deposit, credited toward cash at closing' },
      { term: 'Contingency', means: 'A condition that lets a party leave the contract if it is not met' },
      { term: 'Appraisal gap', means: 'The shortfall when the appraisal is below the price' },
      { term: 'Escalation clause', means: 'An offer to beat other offers by a set amount, up to a limit' },
      { term: 'Day zero', means: 'The day the contract is accepted, from which deadlines count' },
    ],
    homework: {
      deed: 'Build a deadline calendar for a pretend contract',
      how: '1. Make up a contract accepted on a date of your choice, with a 3-day earnest money deadline, a 7-day inspection, 21-day appraisal, 30-day loan and 35-day closing. 2. Count each date on a real calendar. 3. Mark any that land on a weekend or holiday and write what you would do. 4. Save or print the calendar.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 're204-8',
    title: 'Practice: objections, counters and hard conversations',
    minutes: 13,
    goals: [
      'Answer an objection by listening, asking and giving facts',
      'Compare a price cut with a seller concession by the seller’s net',
      'Reply to a client without pressure, promises or false statements',
    ],
    steps: [
      {
        say: 'Most deals hit a hard moment: a seller who will not move, a buyer who wants to wait. The calm, factual agent keeps the deal and the client.',
        board: {
          title: 'Hard Conversations',
          lines: [
            'Answer objections with a four-step habit',
            'Counters: price cut or concession?',
            'No pressure, no promises, no false facts',
          ],
        },
      },
      {
        say: 'An objection is a worry in disguise. Use the same four steps each time. Copy them down.',
        board: {
          title: 'The four-step habit',
          lines: [
            'Listen to all of it without interrupting',
            'Acknowledge: “That makes sense.”',
            'Ask what is behind it',
            'Answer with facts, then offer a next step',
          ],
        },
      },
      { say: 'Say a buyer tells you, “I will wait until spring, prices will drop.” You do not know that. Nobody does. So you do not argue and you do not predict.' },
      { say: 'You acknowledge the worry, ask what they hope to gain, and show real numbers: payments, how long homes sit, what has sold. Then they decide.' },
      {
        check: {
          ask: 'A seller says, “Your commission is too high.” What is the best first move?',
          replies: [
            'Cut the commission at once to keep the listing',
            'Say the commission is set by law',
            'Listen, ask what they want the money to cover, and explain what you do for the fee',
            'Say every agent charges the same',
          ],
          right: 2,
          why: 'Commission is negotiable and is not set by law. Listen first, show your value, and negotiate openly if the seller still wants a change.',
        },
      },
      { say: 'Now the other side of a counter. A buyer asks for money back. They can ask for a price cut or for the seller to pay some of their costs.' },
      { say: 'The two are not equal for the seller. A cut in price also cuts the commission, which is a percent of price. A concession does not.' },
      {
        say: 'Look at the numbers, assuming a commission of five percent. Copy this comparison.',
        board: {
          title: 'Price cut or concession?',
          lines: [
            'Buyer asks for $8,000 back',
            'Concession: the seller loses the full $8,000',
            'Price cut: the seller loses 95% of it, $7,600',
            'The cut costs the seller $400 less',
          ],
        },
      },
      { say: 'The buyer may prefer a concession, since it cuts cash needed at closing, but lenders cap how much a seller may pay. Ask the lender before you counter.' },
      { say: 'Always counter in writing, and within the deadline in the offer. A talk in the driveway is not a counter, and a late reply can end the deal.' },
      {
        solve: {
          title: 'Concession against price cut',
          prompt: 'A buyer asks for $8,000 back. Option A: the seller pays $8,000 toward the buyer’s costs. Option B: the price drops $8,000. Commission is 5% of the price. How much more does A cost the seller than B?',
          answer: 400,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$400', '400 dollars'],
          hints: [
            'A costs the seller the full $8,000.',
            'B lowers the price by $8,000 and the commission falls by 5% of it.',
          ],
          solution: 'A costs $8,000. B costs 8,000 − (5% × 8,000 = 400) = $7,600. A costs $400 more than B.',
          after: 'Four hundred dollars. Small, but a seller who sees it trusts you.',
        },
      },
      {
        check: {
          ask: 'A seller’s agent asks, “Is your buyer flexible on price?” Your buyer will pay up to $395,000. What do you say?',
          replies: [
            '“Yes, up to $395,000.”',
            '“No, $370,000 is firm.”',
            '“I will not share my client’s limits, but the offer reflects what they want to do.”',
            '“They would pay anything.”',
          ],
          right: 2,
          why: 'Your client’s limit is confidential. You may decline to answer, but you may never state something false. Both lies and leaks break your duties.',
        },
      },
      {
        code: {
          title: 'Reply to a buyer who wants to wait',
          kind: 'write',
          prompt: 'A buyer says, “I want to wait until spring. Prices will drop.” Write your reply in 3 to 5 sentences. Acknowledge the worry, ask a question, and offer real numbers to look at together. Make no prediction and apply no pressure.',
          starter: 'You are wrong, prices will go up! Buy now or you will lose out. This is your last chance.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Between 40 and 90 words', words: [40, 90] },
            { name: 'Acknowledges the worry', uses: 'understand|makes sense|hear you|fair|reasonable', flags: 'i' },
            { name: 'Asks a question', uses: '\\?' },
            { name: 'Offers real numbers to review', uses: 'numbers|payments|sold|data|comparables|figures', flags: 'i' },
            { name: 'Makes no promise or prediction', lacks: 'will go up|will rise|will drop|will fall|guarantee|prices will|for sure|definitely', flags: 'i' },
            { name: 'Applies no pressure', lacks: 'last chance|now or never|hurry|you will lose|run out|before it is too late|buy now', flags: 'i' },
          ],
          hints: [
            'Open by showing you heard the worry.',
            'Ask what they hope to gain by waiting, then offer to look at payments and recent sales together.',
            'Delete any sentence that predicts prices or rushes them.',
          ],
          solution: 'That makes sense, and waiting for a better price is something many buyers consider. What are you hoping spring brings: a lower price, a better rate, or more choice? Nobody can say where the market is headed, so let me show you how recent sales and payments look today. Then you can decide with real numbers.',
          review: 'Look for a warm acknowledgment, a real question, an offer to look at numbers, and no predictions or pressure.',
          after: 'That reply respects the buyer and keeps the door open.',
        },
      },
      {
        say: 'One last guide, for the heat of the moment. Copy what you may say and what you may not.',
        board: {
          title: 'In a hard conversation',
          lines: [
            'You may decline to share your client’s limit',
            'You may share facts that help your client',
            'You may not state anything you know is false',
            'You may not threaten, rush or scare',
            'When unsure, stop and call your broker',
          ],
        },
      },
      { say: 'When a client is upset, slow down. Repeat what you heard, ask one question, and agree on the next small step. A calm voice settles most storms.' },
      { pause: 'Any questions? Hard conversations are best practiced here, where nothing is at stake.' },
      {
        explain: {
          ask: 'Explain why you may decline to share your client’s limit but may never lie about it.',
          look: ['loyal', 'confidential', 'decline', 'false', 'material fact'],
          model: 'My duty of loyalty means I keep my client’s limit confidential, so I may say I will not share it. But I may never state something false, because lying to the other side is dishonest and can violate the law and my license.',
        },
      },
      { say: 'Practice done. Now the professional world: how agents actually do this work, starting with a new seller and a stack of papers.' },
    ],
    recap: [
      'Answer objections the same way each time: listen, acknowledge, ask, then answer with facts.',
      'A price cut also reduces the commission, so it costs a seller less than an equal concession.',
      'Never predict prices or pressure a client. Offer numbers and let them decide.',
      'Keep your client’s limit private, but never say anything false.',
    ],
    words: [
      { term: 'Objection', means: 'A worry or reason a client gives for hesitating' },
      { term: 'Concession', means: 'Money or terms one side gives to close a deal' },
      { term: 'Pressure', means: 'Rushing a client with fear instead of information' },
    ],
    homework: {
      deed: 'Write and say aloud answers to three client objections',
      how: '1. Write three objections: “I want to wait,” “Your fee is too high,” “My neighbor says my house is worth more.” 2. For each, write your four-step answer in two or three sentences. 3. Say each aloud and record yourself on a phone. 4. Listen once and fix any sentence that sounds like pressure.',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 're204-9',
    title: 'On the job: the listing packet for a new seller',
    minutes: 14,
    goals: [
      'Prepare for a listing appointment and confirm who must sign',
      'Name the forms in a listing packet and why each exists',
      'Write the follow-up email a seller can act on',
    ],
    steps: [
      {
        say: 'Meet Dana and Marcus Reyes. They own a ranch house built in 1974 and want to sell. From here the job is mostly paper, and the paper protects everyone.',
        board: {
          title: 'A New Listing',
          lines: [
            'Research before you knock',
            'Who must sign',
            'The forms in the packet',
            'The follow-up email',
          ],
        },
      },
      { say: 'Good agents do their homework first. Before the appointment you look the home up in public records and arrive knowing more than the seller expects.' },
      {
        say: 'Here is the pre-listing checklist. Most counties put these records online for free, at the assessor’s or recorder’s site.',
        board: {
          title: 'Before the appointment',
          lines: [
            'Owners’ names on the county record',
            'Year built, size, lot and taxes',
            'Any HOA, and its dues',
            'Three to five sold comps',
            'A draft net sheet to show at the table',
          ],
        },
      },
      { say: 'The county record shows Dana and Marcus both on title. Everyone on title must sign the listing agreement, or show a legal right to sign for the owner.' },
      {
        check: {
          ask: 'Title shows two owners, but only one comes to the appointment and offers to sign for both. What do you do?',
          replies: [
            'Take the one signature and list it',
            'Get both owners’ signatures, or proof of authority checked by your broker',
            'Have the one present sign the other’s name',
            'List it and fix the paper later',
          ],
          right: 1,
          why: 'A contract signed by only one owner may not bind the other. Your broker or an attorney decides what proof of authority is enough.',
        },
      },
      {
        say: 'Now the packet itself. Each form has a job. Copy the list and the reason for each.',
        board: {
          title: 'The listing packet',
          lines: [
            'Listing agreement: hires the brokerage',
            'Seller’s property disclosure: known defects',
            'Lead-based paint form: homes built before 1978',
            'HOA documents, if there is an HOA',
            'MLS input sheet: the facts that go online',
          ],
        },
      },
      { say: 'Federal law requires lead-based paint disclosure for most homes built before 1978. The seller shares what they know and gives buyers an EPA pamphlet.' },
      { say: 'Buyers also get a chance to test for lead, often ten days unless they agree otherwise. The Reyes house was built in 1974, so it needs this form.' },
      {
        check: {
          ask: 'Which listing needs the federal lead-based paint disclosure?',
          replies: [
            'A condo built in 1991',
            'A ranch house built in 1974',
            'A new build finished last year',
            'Only homes with peeling paint',
          ],
          right: 1,
          why: 'The rule turns on the year built, before 1978, whether or not paint is peeling. Some exemptions exist, so ask your broker about odd cases.',
        },
      },
      { say: 'The disclosure form belongs to the seller. You never fill in answers for them. And you never help hide what you know, because you can be liable too.' },
      {
        lab: {
          title: 'Check the Reyes packet at the closing table',
          at: 1,
          intro: 'Come to the closing table. The Reyes folder is open. Let’s check it before anything goes online.',
          steps: [
            { do: 'Read the folder', see: 'Title shows Dana Reyes and Marcus Reyes. House built 1974. The listing agreement carries Dana’s signature only. The disclosure form is blank. No lead paint form.' },
            {
              do: 'Find the first gap',
              ask: 'What must you fix before the listing can go live?',
              replies: ['Get Marcus’s signature, since he is on title', 'Book the photographer', 'Order a yard sign'],
              right: 0,
              why: 'Without both owners on the agreement, the listing may not be valid. Photos and signs can wait for the signature.',
            },
            {
              do: 'Pick the form the year demands',
              ask: 'Which form is required because the house dates from 1974?',
              replies: ['Lead-based paint disclosure', 'A flood certificate', 'A pool permit'],
              right: 0,
              why: 'Federal rules require lead paint disclosure for homes built before 1978. The flood certificate is a lender’s item.',
            },
            {
              do: 'Watch Dana fill the property disclosure',
              ask: 'Dana writes “basement never leaks.” You saw a water line on the wall. What do you do?',
              replies: ['Let her write what she likes', 'Tell her what you saw and that known problems must be disclosed', 'Write the answer for her'],
              right: 1,
              why: 'A seller must disclose known material problems, and you may not help hide one. Tell her kindly, and let her answer truthfully.',
            },
          ],
          record: 'In your own words: why you never fill in a seller’s disclosure for them.',
          after: 'Two signatures, the right forms, an honest disclosure. That folder will protect Dana and Marcus, and you.',
        },
      },
      {
        say: 'Once the packet is signed you work through a short list of tools. Most brokerages provide them. Copy these.',
        board: {
          title: 'The listing toolkit',
          lines: [
            'E-signature service for forms',
            'MLS input form for the facts',
            'Transaction folder for every signed paper',
            'Showing-scheduling app and lockbox',
            'A spreadsheet or CRM for follow-up',
          ],
        },
      },
      { say: 'Keep a complete file for every listing. States require brokers to keep transaction records for a set number of years, so check yours.' },
      { say: 'Then you write to the sellers. A good email is short, confirms what was agreed, lists dates, and says what you need from them.' },
      {
        code: {
          title: 'Write the follow-up email',
          kind: 'write',
          prompt: 'Write a 4 to 6 sentence email to Dana and Marcus after they sign. List price $399,000. Photos Tuesday. Live on the MLS Friday. Ask for the completed disclosure form and a spare key by Monday. Promise nothing about the sale.',
          starter: 'Thanks! Your house will sell fast, I guarantee it. Talk soon.',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Between 50 and 110 words', words: [50, 110] },
            { name: 'Gives the list price (399,000)', uses: '399,?000' },
            { name: 'Mentions the photos', uses: 'photo', flags: 'i' },
            { name: 'Says when it goes live (Friday)', uses: 'Friday' },
            { name: 'Asks for the disclosure form', uses: 'disclosure', flags: 'i' },
            { name: 'Promises nothing about the sale', lacks: 'guarantee|will sell|sell fast|sell quickly|sure to|certain to|no problem selling', flags: 'i' },
          ],
          hints: [
            'Thank them, then give the price and the two dates.',
            'Add what you need from them and by when: the disclosure form and a spare key by Monday.',
            'Cut anything that promises a result.',
          ],
          solution: 'Thank you both for trusting me with your home. We agreed on a list price of $399,000. The photographer comes Tuesday, and the home goes live on the MLS Friday. Please send me the completed disclosure form and a spare key by Monday. Call me any time you have questions or want to talk it over.',
          review: 'Look for a clear price and dates, the two requests with a deadline, a polite tone, and no promise about how or when the home will sell.',
          after: 'That email is what an employer would call a clean handoff: dates, tasks and no promises.',
        },
      },
      { pause: 'Questions? Listing paper looks dull until the day it saves you, so ask about anything in the packet.' },
      {
        explain: {
          ask: 'Explain why every owner on title must sign a listing agreement.',
          look: ['title', 'owner', 'bind', 'sign', 'authority'],
          model: 'Each person on title owns an interest in the home. A contract signed by only one may not bind the others, so the sale could fail later. I get every owner’s signature or proof of legal authority.',
        },
      },
      { say: 'The home is signed and ready. Next, the buyer’s side of the job, from a first coffee to a showing.' },
    ],
    recap: [
      'Research owners, year built and comps before the appointment, and have a draft net sheet ready.',
      'Everyone on title must sign the listing agreement, or show legal authority to sign.',
      'The packet holds the listing agreement, a seller disclosure and, for pre-1978 homes, the lead paint form.',
      'A follow-up email confirms the price, dates and tasks, and promises nothing about the sale.',
    ],
    words: [
      { term: 'Title', means: 'The legal record of who owns a property' },
      { term: 'Seller’s disclosure', means: 'A form where the seller reports known defects' },
      { term: 'Lead-based paint form', means: 'A federal disclosure for homes built before 1978' },
      { term: 'Pre-listing research', means: 'Looking up a home’s public record before a listing appointment' },
      { term: 'Transaction folder', means: 'The file holding every signed paper of a deal' },
    ],
    homework: {
      deed: 'Prepare a pre-listing sheet and packet checklist for a home',
      how: '1. Pick a house near you as a practice case. 2. On your county assessor or recorder site, note owners, year built, size, lot, taxes and any HOA. 3. List the forms its listing packet would need, marking the lead paint form if it was built before 1978. 4. Add three questions you would ask the owners. 5. Save the page.',
      link: 'https://www.epa.gov/lead/real-estate-disclosure',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 're204-10',
    title: 'On the job: a buyer from first call to a signed offer',
    minutes: 14,
    goals: [
      'Run a buyer consultation and explain pre-approval',
      'Search by the buyer’s criteria and answer questions fairly',
      'Debrief showings and find the price a buyer can really afford',
    ],
    steps: [
      {
        say: 'Priya is a first-time buyer with a new job. She texts you after an open house. Everything you do for her should be clear, written and fair.',
        board: {
          title: 'A Buyer’s First Weeks',
          lines: [
            'The consultation and the written agreement',
            'Pre-approval, not pre-qualification',
            'Searching and showing, fairly',
            'Knowing the real ceiling',
          ],
        },
      },
      { say: 'The first meeting is a conversation. Ask her timeline, must-haves, nice-to-haves, how she plans to pay, and whether she already works with an agent.' },
      { say: 'Ask about money early. A pre-qualification is a quick guess from a few numbers. A pre-approval means a lender checked her income, credit and assets.' },
      {
        say: 'Sellers take a pre-approval letter seriously. Before she tours anything, put these in place. Copy them down.',
        board: {
          title: 'Before the first showing',
          lines: [
            'Pre-approval letter from a lender',
            'Written buyer agreement, signed',
            'Her criteria list, in her words',
            'A warning about wire fraud',
          ],
        },
      },
      { say: 'Since August 2024, NAR rules require a written agreement before an agent tours a home with a buyer. It must state your pay as an amount or rate.' },
      { say: 'Some states had stricter rules already, so check yours. The agreement says what you do, for how long, and how you are paid.' },
      {
        check: {
          ask: 'When should the written buyer agreement be signed under the current national rules?',
          replies: [
            'After the offer is accepted',
            'At closing',
            'Before touring a home with the buyer',
            'It is never needed',
          ],
          right: 2,
          why: 'The 2024 practice changes require a written agreement before touring a home, with exceptions such as a public open house. Your broker’s forms follow your state.',
        },
      },
      { say: 'Tell her what a pre-approval is not. It is not a loan commitment. Big purchases, new credit or a job change before closing can wreck it.' },
      { say: 'Next you set up a saved search in the MLS, using her criteria: price, bedrooms, and the commute to the work address she gives you.' },
      {
        say: 'Fair housing shapes how you answer questions. Copy what is safe and what is not.',
        board: {
          title: 'Questions about an area',
          lines: [
            'Safe: price, size, taxes, days on market',
            'Safe: official school and police data she can read',
            'Not safe: who lives there, by race, religion or family',
            'Not safe: “you would fit in” or “not your kind of area”',
            'Her criteria, never your guess about her',
          ],
        },
      },
      {
        check: {
          ask: 'Priya asks, “Do many families with kids live on this street?” What is the best answer?',
          replies: [
            'Yes, it is full of families',
            'No, it is mostly retirees',
            'I can’t say, but I can show official sources and you can visit at different times',
            'Ask the neighbors and tell me',
          ],
          right: 2,
          why: 'Steering by familial status is illegal. Give facts about homes and official sources, and let the buyer judge the neighborhood.',
        },
      },
      {
        lab: {
          title: 'Screen listings at the wall of listings',
          at: 2,
          intro: 'Come to the wall of listings. Four sheets are pinned up. Priya’s must-haves are on the card. Let’s screen them.',
          steps: [
            { do: 'Read her card', see: 'Priya’s must-haves: up to $400,000, three bedrooms, under 30 minutes to her office. A: $389,000, 3 bed, 25 min. B: $415,000, 4 bed, 15 min. C: $395,000, 2 bed, 20 min. D: $399,000, 3 bed, 50 min.' },
            {
              do: 'Screen by her criteria',
              ask: 'Which sheets meet all three must-haves?',
              replies: ['Only A', 'A and D', 'A, C and D'],
              right: 0,
              why: 'B is over the price, C has only two bedrooms, and D is a 50 minute commute. Only A meets every must-have.',
            },
            {
              do: 'Think about B',
              ask: 'B is $15,000 over her limit and she says she might stretch. What do you do?',
              replies: ['Hide B since it is over', 'Show her what the extra costs and let her decide', 'Tell her to stretch'],
              right: 1,
              why: 'It is her money and her choice. Your job is to show the numbers, not to hide homes or push her past her comfort.',
            },
            {
              do: 'Answer her question',
              ask: 'Looking at A, she asks, “Do mostly young families live around here?” What do you say?',
              replies: ['“Yes, it is a young family area.”', '“No, not many.”', '“I can’t say who lives there, but here are official data and sources.”'],
              right: 2,
              why: 'You may share facts about the home and public data, not describe the people nearby. Offering sources lets her judge for herself.',
            },
          ],
          record: 'In your own words: how you would turn down a question about who lives in an area.',
          after: 'You screened by her list and stayed fair. That is the whole craft of a good search.',
        },
      },
      {
        say: 'Showings have habits. Schedule with the listing agent through the app, arrive early, and keep the talk about price and offers for the car.',
        board: {
          title: 'After each showing',
          lines: [
            'Price, size, condition in a line each',
            'Three likes and three worries',
            'Questions for the listing agent',
            'A score from 1 to 5, written the same day',
          ],
        },
      },
      { say: 'Sellers sometimes have cameras and microphones. Never discuss an offer inside a home, and take photos only where the seller allows.' },
      {
        solve: {
          title: 'Her real price ceiling',
          prompt: 'Priya is pre-approved for a $342,000 loan. She has $70,000 in cash for both the down payment and closing costs. Closing costs run about 3% of the price. What is the highest price she can afford?',
          answer: 400000,
          tolerance: 500,
          unit: 'dollars',
          accept: ['$400,000', '400000'],
          hints: [
            'Down payment = price − loan. Closing costs = 3% of price. Together they must equal $70,000.',
            '(P − 342,000) + 0.03P = 70,000. So 1.03P = 412,000.',
          ],
          solution: 'Cash needed = (P − 342,000) + 0.03P = 70,000, so 1.03P = 412,000 and P = $400,000. Check: down payment 58,000 plus closing 12,000 = 70,000. She should also keep a cushion.',
          after: 'Right. The ceiling is her cash and her loan together, not the loan alone.',
        },
      },
      { pause: 'Questions? Buyers come in many kinds of nervous. Ask me about any of them.' },
      {
        note: {
          prompt: 'In your own words: three things you would cover with a buyer before the first showing.',
          example: 'Her pre-approval, the written agreement and how I am paid, and a warning about wire fraud and about new debt before closing.',
        },
      },
      { say: 'Priya found her home and made an offer. What happens after the contract is signed is the longest part of the job, and the next lesson.' },
    ],
    recap: [
      'A pre-approval means a lender checked income, credit and assets. It is not a commitment.',
      'The 2024 rules call for a written buyer agreement, stating your pay, before touring homes.',
      'Search by the buyer’s criteria. Never answer questions about who lives in an area.',
      'The price ceiling comes from loan, cash and closing costs together.',
    ],
    words: [
      { term: 'Pre-approval', means: 'A lender’s checked letter of how much a buyer can borrow' },
      { term: 'Buyer agreement', means: 'A written contract between a buyer and an agent’s brokerage' },
      { term: 'Saved search', means: 'An MLS search that alerts you to new matches' },
      { term: 'Steering', means: 'Guiding buyers toward or away from areas by protected class' },
      { term: 'Wire fraud', means: 'A scam using fake instructions to divert a buyer’s money' },
    ],
    homework: {
      deed: 'Write a buyer criteria sheet and screen five real listings',
      how: '1. Write a criteria sheet for a pretend buyer: maximum price, bedrooms, commute and three extras. 2. Find five active listings online. 3. Score each against the sheet and note why you kept or dropped it. 4. Add one line on how you would answer a question about who lives nearby. 5. Save the page.',
      link: 'https://www.consumerfinance.gov/owning-a-home/',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 're204-11',
    title: 'On the job: from signed contract to keys',
    minutes: 14,
    goals: [
      'Run a deal’s timeline through inspection, appraisal and title',
      'Read a Closing Disclosure and know what can restart its clock',
      'Protect a client from wire fraud and an unfinished walk-through',
    ],
    steps: [
      {
        say: 'Priya’s offer on a $392,000 home was accepted. Now begins the stretch where deals live or die, and your calm calendar does most of the saving.',
        board: {
          title: 'From Contract to Keys',
          lines: [
            'Inspection and the repair request',
            'Title, appraisal and loan',
            'The Closing Disclosure',
            'Wires, the walk-through, closing day',
          ],
        },
      },
      { say: 'On day one you send the contract to the title company and the lender, put every date on a shared calendar, and confirm the earnest money arrived.' },
      { say: 'Priya hires a licensed home inspector and goes along. The report lists defects. She may accept the house, ask for repairs or credits, or end the deal.' },
      {
        say: 'Any request goes in writing, on the contract’s amendment form, before the inspection deadline. Copy how to write a good one.',
        board: {
          title: 'A repair request',
          lines: [
            'Cite the report page for each item',
            'Ask for health, safety and major systems',
            'Leave out paint, scuffs and taste',
            'Ask for a repair by a licensed pro, or a credit',
            'State the deadline for the seller’s answer',
          ],
        },
      },
      {
        check: {
          ask: 'Which item belongs in a repair request?',
          replies: [
            'A scuffed bedroom wall',
            'Faded paint on the shed',
            'A leaking water heater',
            'A kitchen the buyer would redo',
          ],
          right: 2,
          why: 'Safety and major-system problems are reasonable to raise. Cosmetic and taste items make a seller dig in and cost goodwill.',
        },
      },
      { say: 'Meanwhile the title company searches records, issues a commitment and flags liens the seller must clear. With an HOA, buyers review its papers.' },
      { say: 'The lender orders the appraisal and the underwriter asks for papers. Tell Priya to answer fast, and to take on no new credit and change no jobs.' },
      {
        say: 'Three business days before closing, a lender must give her the Closing Disclosure. Copy what to check and what resets it.',
        board: {
          title: 'The Closing Disclosure',
          lines: [
            'Due at least 3 business days before closing',
            'Compare it with the Loan Estimate',
            'Check rate, fees and cash to close',
            'New loan type, prepayment penalty or wrong APR: restart',
            'Ask about every line that changed',
          ],
        },
      },
      {
        check: {
          ask: 'The day before closing the lender changes the buyer’s loan type. What usually happens?',
          replies: [
            'Nothing, closing goes ahead',
            'A new Closing Disclosure and a new three-day wait',
            'The buyer loses the earnest money',
            'The seller must wait a year',
          ],
          right: 1,
          why: 'A change of loan product is one of the changes that requires a corrected disclosure and a fresh waiting period. Tell everyone to expect a delay.',
        },
      },
      { say: 'Wire fraud strikes here. Criminals copy a title company’s email and send new wire instructions. Verify by phone, on a number you already had.' },
      {
        say: 'The final walk-through is usually within a day of closing. It is the buyer’s last look. Copy what to do there.',
        board: {
          title: 'The final walk-through',
          lines: [
            'Run every faucet, switch and appliance',
            'Confirm each agreed repair is done',
            'Check that the seller’s items are gone',
            'Not fixed? Get a fix, credit or holdback in writing',
            'Do not sign over a problem',
          ],
        },
      },
      {
        lab: {
          title: 'Closing week at the closing table',
          at: 1,
          intro: 'Come to the closing table. It is Friday, and closing is Monday. Let’s handle what lands in your inbox.',
          steps: [
            { do: 'Read the new email', see: 'An email that looks like it comes from the escrow office has new wire instructions and the note “wire by noon.” The buyer’s cash is due Monday.' },
            {
              do: 'Decide about the wire',
              ask: 'What do you do before any money moves?',
              replies: ['Wire the money now', 'Call the escrow office on the number you already have', 'Reply to the email to confirm'],
              right: 1,
              why: 'A reply goes to the fraudster. Only a call to a number you already trust proves the instructions are real.',
            },
            { do: 'Walk the house with Priya', see: 'The faucets run and the heater works. The stair railing the seller agreed to fix is still loose. The seller’s agent says there was no time.' },
            {
              do: 'Settle the railing',
              ask: 'What should happen before Priya signs?',
              replies: ['Sign and fix it after', 'Get a written fix, credit or holdback first', 'Tell her to forget it'],
              right: 1,
              why: 'After closing, leverage is gone. A written fix, credit or holdback keeps the seller’s promise real.',
            },
            {
              do: 'Read the Closing Disclosure',
              ask: 'Cash to close is $3,000 higher than on the Loan Estimate. What first?',
              replies: ['Ask the lender and escrow officer to explain each changed line', 'Say nothing and sign', 'Wait for the next deal'],
              right: 0,
              why: 'Fees do move, but each change should be explained. Ask before signing, while the buyer can still push back.',
            },
          ],
          record: 'In your own words: how you would check a wire instruction before the buyer sends money.',
          after: 'A phone call, a written fix and a question about a fee. Most of the job is these small, careful moves.',
        },
      },
      { say: 'On closing day the buyer brings photo ID, signs, the money moves, the deed is recorded, and you hand her the keys. Enjoy that moment.' },
      { say: 'Throughout, tell your client what is happening. A short weekly update, even when nothing has changed, is the habit clients remember.' },
      {
        code: {
          title: 'Write a status update to your buyer',
          kind: 'write',
          prompt: 'The appraisal came in $5,000 below the contract price. Write 4 to 6 sentences to Priya. Say what happened, lay out her options, and ask how she wants to proceed. Do not decide for her.',
          starter: 'Don’t worry, it will all work out. You must sign the new paper I send you tonight.',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Between 50 and 110 words', words: [50, 110] },
            { name: 'Says the appraisal came in low', uses: 'appraisal', flags: 'i' },
            { name: 'Lays out options', uses: 'option|choice', flags: 'i' },
            { name: 'Mentions asking the seller to lower the price', uses: 'ask the seller|renegotiat|lower the price|reduce the price', flags: 'i' },
            { name: 'Asks how she wants to proceed', uses: '\\?' },
            { name: 'Does not command or soothe falsely', lacks: 'you must|don.t worry|do not worry|guarantee|it will all work out', flags: 'i' },
          ],
          hints: [
            'Start with the fact: the appraisal is $5,000 below the contract price.',
            'List the options: ask the seller to lower the price, bring more cash, or step back if a contingency allows.',
            'End with a question that leaves the decision to her.',
          ],
          solution: 'The appraisal came back $5,000 below our contract price, so the lender will lend on the lower value. You have a few options. We can ask the seller to lower the price, split the difference, or you can bring the extra cash. If the contract allows, you could also step back. How would you like to proceed?',
          review: 'Look for a clear fact, honest options including renegotiating, a closing question, and no commands, false comfort or pressure.',
          after: 'That is a message a client trusts: the facts, the options and the decision left to them.',
        },
      },
      { pause: 'Questions? The weeks before closing are full of surprises, so ask about any you can imagine.' },
      {
        explain: {
          ask: 'Explain why a buyer should insist on a written fix, credit or holdback before closing instead of trusting a promise.',
          look: ['written', 'before closing', 'credit', 'leverage', 'promise'],
          model: 'Once the buyer signs and the money moves, they lose their leverage. A written fix, credit or holdback makes the seller’s promise enforceable. A spoken promise can disappear the day after closing.',
        },
      },
      { say: 'You have now seen the job from listing to keys. Next you begin a project of your own, and the first step is to plan it.' },
    ],
    recap: [
      'Put every date on a shared calendar on day one, and ask for repairs in writing before the deadline.',
      'The Closing Disclosure comes at least three business days ahead. A new loan type or wrong APR can restart the clock.',
      'Verify wire instructions by phone on a number you already had.',
      'Get a written fix, credit or holdback before signing over a problem at the walk-through.',
    ],
    words: [
      { term: 'Repair request', means: 'A written request for repairs or credits after an inspection' },
      { term: 'Title commitment', means: 'The title company’s promise to insure, listing any liens' },
      { term: 'Closing Disclosure', means: 'The lender’s final statement of loan terms and costs' },
      { term: 'Holdback', means: 'Money held at closing until a promised repair is finished' },
      { term: 'Walk-through', means: 'The buyer’s final look at the home before closing' },
    ],
    homework: {
      deed: 'Label a sample Closing Disclosure and summarize it for a buyer',
      how: '1. Open the sample Closing Disclosure on the CFPB page, or search for “CFPB sample Closing Disclosure” if the link has moved. 2. Find and mark the loan amount, interest rate, monthly payment, closing costs and cash to close. 3. Write six plain sentences telling a first-time buyer what each means. 4. Add one question you would ask the lender. 5. Save the page.',
      link: 'https://www.consumerfinance.gov/owning-a-home/closing-disclosure/',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 're204-12',
    title: 'On the job: running your own agent business',
    minutes: 13,
    goals: [
      'Read a commission split and a first-year budget',
      'Handle client money, advertising and ethics rules correctly',
      'Keep a simple contact sheet that drives follow-up',
    ],
    steps: [
      {
        say: 'Meet Sam, a new agent. Sam is licensed, hired by a brokerage, and about to learn that selling homes is running a small business.',
        board: {
          title: 'Running the Business',
          lines: [
            'How a commission check is cut',
            'Client money and advertising rules',
            'Ethics, records and a contact sheet',
            'A first-year budget',
          ],
        },
      },
      { say: 'Most agents are independent contractors working under a sponsoring broker. The brokerage gets the commission and pays the agent an agreed split.' },
      {
        say: 'You will see this on every closing. Copy the steps from commission to the agent’s check.',
        board: {
          title: 'A commission check',
          lines: [
            'Sale $350,000; commission to your side 2.5%',
            '$350,000 × 0.025 = $8,750',
            'Split 70/30: agent’s share $6,125',
            'Brokerage transaction fee: −$400',
            'Check to the agent: $5,725',
          ],
        },
      },
      {
        solve: {
          title: 'Cut a commission check',
          prompt: 'A home sells for $420,000. Your side’s commission is 2.5%. Your split is 60% to you, 40% to the brokerage, and the brokerage charges a $500 transaction fee from your share. What is your check?',
          answer: 5800,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$5,800', '5800'],
          hints: [
            'Commission = 2.5% × $420,000. Then take 60% of it.',
            'Commission $10,500; 60% is $6,300. Then subtract the fee.',
          ],
          solution: '420,000 × 0.025 = 10,500. 60% of 10,500 = 6,300. 6,300 − 500 = $5,800. Splits and fees vary by brokerage.',
          after: 'Yes. Now you know what a closing actually puts in an agent’s pocket.',
        },
      },
      { say: 'Costs are yours: MLS and association dues, license renewal, continuing education, insurance, marketing, gas and a phone. Track them in a spreadsheet.' },
      { say: 'And taxes are yours. An independent contractor gets a 1099, not a paycheck with tax taken out. Talk to a tax professional and set money aside.' },
      { say: 'Client money is not your money. An earnest money check goes to the trust or escrow account on the schedule your contract and state require.' },
      {
        check: {
          ask: 'A buyer hands you an earnest money check on a Friday afternoon. What is the right move?',
          replies: [
            'Deposit it in your own account to keep it safe',
            'Hold it in your car until Monday',
            'Give it to your broker or the escrow holder right away, on the required schedule',
            'Spend it on the inspection and settle up later',
          ],
          right: 2,
          why: 'Mixing client funds with your own is called commingling, and can cost an agent a license. Use the trust or escrow account and the deadline in the contract.',
        },
      },
      {
        say: 'Advertising has rules, and so does contacting people. Copy these. Your broker has the details for your state.',
        board: {
          title: 'Advertising and contact rules',
          lines: [
            'Ads show your brokerage’s name, as your state requires',
            'Every claim in an ad must be true',
            'Never describe the kind of person a home suits',
            'In the U.S., honor the Do Not Call list and text consent',
            'Have your broker approve ads when required',
          ],
        },
      },
      { say: 'The NAR Code of Ethics binds members who are REALTORS®, and not every agent is one. State license law binds every licensee. Both stress honesty.' },
      {
        check: {
          ask: 'What does the word REALTOR® mean?',
          replies: [
            'Any person with a real estate license',
            'A member of the National Association of REALTORS®',
            'Any broker',
            'A government title',
          ],
          right: 1,
          why: 'REALTOR® is a membership mark of the National Association of REALTORS®. Many licensed agents are not members. The license, not the mark, lets a person practice.',
        },
      },
      {
        say: 'A simple contact sheet runs a business. One row a person, sorted by the next date. Review it every Monday. Copy these columns.',
        board: {
          title: 'A contact sheet',
          lines: [
            'Name and how we met',
            'Last contact and what we talked about',
            'Next step and its date',
            'Stage: lead, client, closed, past client',
            'Sort by next date and work the top',
          ],
        },
      },
      { say: 'Keep records on every deal. States set how long brokers must retain files, commonly several years, so check yours and follow your brokerage’s system.' },
      { say: 'Before you join a brokerage, ask what the split, fees, training and support include. The cheapest split is rarely the best deal for a beginner.' },
      {
        solve: {
          title: 'Plan the first year',
          prompt: 'Sam wants $60,000 left after taxes. Suppose expenses will be $14,000 and taxes about 25% of profit (an example, not advice). What must Sam’s commission checks add up to over the year, after the brokerage’s split?',
          answer: 94000,
          tolerance: 100,
          unit: 'dollars',
          accept: ['$94,000', '94000'],
          hints: [
            'After-tax pay is 75% of profit. So profit = 60,000 ÷ 0.75.',
            'Profit is $80,000. Then add the expenses back.',
          ],
          solution: 'Profit before tax = 60,000 ÷ 0.75 = 80,000. Add expenses of 14,000: $94,000 in commission checks. At about $5,800 a check, that is roughly 16 closings.',
          after: 'Ninety-four thousand. Now you know the size of the climb before you start.',
        },
      },
      { pause: 'Any questions? The business side is where many good agents struggle, so ask freely.' },
      {
        note: {
          prompt: 'In your own words: what an agent must do with a buyer’s earnest money check, and why.',
          example: 'It is the client’s money, so it goes to the trust or escrow account on time and never into my own account. Mixing it could cost me my license.',
        },
      },
      { say: 'You have seen the whole job. Now you carry one project from start to finish, and it will be yours to keep.' },
    ],
    recap: [
      'A commission is split with the brokerage, then fees come off, and an agent pays their own costs and taxes.',
      'Client money goes to a trust or escrow account on time. Mixing it with your own can cost a license.',
      'Ads must be true, show your brokerage and never describe the people a home suits.',
      'A contact sheet sorted by next date turns relationships into a steady business.',
    ],
    words: [
      { term: 'Split', means: 'The share of a commission the agent keeps' },
      { term: 'Independent contractor', means: 'A worker paid by commission who handles their own taxes' },
      { term: 'Commingling', means: 'Mixing client money with your own' },
      { term: 'Sponsoring broker', means: 'The licensed broker an agent works under' },
      { term: 'CRM', means: 'A tool or sheet for tracking contacts and follow-up' },
    ],
    homework: {
      deed: 'Build a first-year agent budget and a 25-person contact sheet',
      how: '1. In a spreadsheet, set an after-tax income goal, a guess of yearly expenses and an average sale price. 2. Use 2.5% commission and a 70/30 split as an example, and work out the closings needed. 3. Start a contact sheet with the columns from class and 25 people. 4. Write your first Monday review plan. 5. Save both.',
      link: 'https://www.donotcall.gov/',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 're204-13',
    title: 'Project, step 1: choose the home and plan the package',
    minutes: 13,
    goals: [
      'Name the five pieces of a practice listing package',
      'Choose a subject home with public data and fair comps',
      'Write a project brief and a four-sitting plan',
    ],
    steps: [
      {
        say: 'For four lessons you will build one thing: a practice listing package for a real home, like the one an agent hands a seller. You keep it.',
        board: {
          title: 'Your Project',
          lines: [
            'A practice listing package for one home',
            'Lesson 13: plan it',
            'Lesson 14: build it',
            'Lesson 15: check and improve it',
            'Lesson 16: finish it and show it',
          ],
        },
      },
      {
        say: 'It is a portfolio piece. When you apply for a license or a brokerage job, you show it. Here are its five pieces.',
        board: {
          title: 'The five pieces',
          lines: [
            'A price page: adjusted sold comps and a range',
            'A seller’s net sheet at your suggested price',
            'A listing description that passes fair housing',
            'A photo and marketing plan, one page',
            'A short market paragraph with dated figures',
          ],
        },
      },
      { say: 'Ground rules. Only licensed agents list homes for others. So this is practice. Every page says PRACTICE, and nothing is posted as an ad.' },
      { say: 'Use public information only. Do not tell an owner you are their agent, and never use private papers, such as someone’s loan documents.' },
      {
        check: {
          ask: 'Which use of your finished package is acceptable?',
          replies: [
            'Post the description online as if the home were for sale',
            'Send the owners your price as their agent',
            'Keep it as a labeled practice piece in your portfolio',
            'Use details from a friend’s private loan papers',
          ],
          right: 2,
          why: 'Marketing a home for others takes a license and the owner’s agreement. A labeled practice piece uses public facts and harms no one.',
        },
      },
      { say: 'Choose the subject well. You want an ordinary home with public records, photos you can see, and at least three or four similar sales nearby.' },
      { say: 'Your own home or a relative’s works, with permission. So does a home recently sold on a listing site, since its facts are already public.' },
      {
        say: 'Your data comes from public places. Copy where to look.',
        board: {
          title: 'Where the data lives',
          lines: [
            'County assessor: size, year built, taxes',
            'County recorder: deeds and sale dates',
            'Listing and sold sites: asking and sold prices',
            'A few states, such as Texas, keep prices private',
            'If prices are private, say so and use active homes',
          ],
        },
      },
      {
        lab: {
          title: 'Choose a subject at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. Three sheets lie here. One of them is your best subject. Let’s find it.',
          steps: [
            { do: 'Read the three sheets', see: 'Home 1: 1,500 sq ft, 1992 ranch, four similar sales within a mile this year. Home 2: a one-of-a-kind castle-style house, no similar sales nearby. Home 3: a friend’s house; she has not said you may look it up.' },
            {
              do: 'Pick the best subject',
              ask: 'Which makes the best subject?',
              replies: ['Home 2', 'Home 1', 'Home 3'],
              right: 1,
              why: 'Home 1 has public records and several similar sales, so you can build a fair price. The others lack comps or permission.',
            },
            {
              do: 'Think about Home 2',
              ask: 'Why is Home 2 a poor subject?',
              replies: ['It has no similar sales to build a price on', 'It costs too much to type', 'Castles are not allowed'],
              right: 0,
              why: 'A price page rests on comparable sales. A one-off home has none, so the number would be a guess.',
            },
            {
              do: 'Think about Home 3',
              ask: 'You still like your friend’s house. What is the safe way to use it?',
              replies: ['Use it without telling her', 'Ask for her private papers', 'Ask her permission first, and use only public records'],
              right: 2,
              why: 'A person’s home is theirs. Ask first, label the work as practice, and stay with public facts.',
            },
          ],
          record: 'In your own words: what makes a home a good subject for a practice package.',
          after: 'An ordinary home, public records, several comps and permission if it is someone’s. That is a solid start.',
        },
      },
      {
        say: 'Now plan your time. Each sitting is about thirty to forty-five minutes. Copy the plan.',
        board: {
          title: 'Four sittings',
          lines: [
            'Today: choose the home, gather data, write the brief',
            'Next: build the price page, net sheet and description',
            'Then: audit it, get a reader, fix what you find',
            'Last: assemble the PDF and present it in 3 minutes',
          ],
        },
      },
      { say: 'Start a project folder today. Keep a sources page, with screenshots, dates and links. If you cannot show where a number came from, do not use it.' },
      { say: 'Set a timer for each sitting. Real agents work in blocks, and a package finished in four short sittings beats one that waits for a perfect weekend.' },
      {
        check: {
          ask: 'Public data shows only one sold home near your subject. What is the best move?',
          replies: [
            'Use that one comp and call it done',
            'Widen the search by distance and age, add active and pending homes, and say so',
            'Make up two more sales',
            'Pick a different state',
          ],
          right: 1,
          why: 'Widen the net honestly and label what each comp is. Never invent data. A weaker package that is truthful beats a strong one that is not.',
        },
      },
      { say: 'Last step today is a one-paragraph brief. It keeps you honest about what you promised yourself you would build.' },
      {
        code: {
          title: 'Write your project brief',
          kind: 'write',
          prompt: 'Write your project brief in 4 to 6 sentences. Describe the home (no street address needed), name the five pieces, say it is practice, and give the day you will finish each sitting.',
          starter: 'I will list a house and sell it for the most money.',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Between 50 and 120 words', words: [50, 120] },
            { name: 'Says it is practice', uses: 'practice', flags: 'i' },
            { name: 'Names the comps', uses: 'comp', flags: 'i' },
            { name: 'Names the net sheet', uses: 'net sheet', flags: 'i' },
            { name: 'Names the listing description', uses: 'description', flags: 'i' },
            { name: 'Names the photo plan', uses: 'photo', flags: 'i' },
            { name: 'Names the market paragraph', uses: 'market', flags: 'i' },
          ],
          hints: [
            'Say what the home is and that this is a practice project.',
            'Name all five pieces: price page with comps, net sheet, description, photo plan, market paragraph.',
            'Finish with the four sitting days.',
          ],
          solution: 'My practice project is a listing package for a three-bedroom ranch built in 1992 in my town. It has five pieces: a price page with adjusted comps, a net sheet, a listing description, a photo and marketing plan, and a short market paragraph. I will use only public records and label every page practice. I will plan today, build on Tuesday, check on Thursday and finish on Saturday. The package stays in my portfolio and is never posted as an ad.',
          review: 'Look for a clear subject, all five pieces, an honest practice label, public data only and four dates.',
          after: 'That brief is your promise. Pin it where you can see it while you build.',
        },
      },
      { pause: 'Questions? Choosing the home is the one decision that can make the rest easy or hard, so ask now.' },
      {
        note: {
          prompt: 'In your own words: the home you chose, why it is a good subject, and your four sitting days.',
          example: 'A 1992 ranch near me with four recent sales in a mile. I will plan Monday, build Wednesday, check Friday and finish Sunday.',
        },
      },
      { say: 'Plan done. Next sitting you build the heart of it: the price page, the net sheet and the description.' },
    ],
    recap: [
      'The package has five pieces: price page, net sheet, description, photo and marketing plan, market paragraph.',
      'It is practice: labeled, built from public data, never posted as an ad or sent to owners as their agent.',
      'Choose an ordinary home with public records and several similar sales, and ask permission if it is someone’s.',
      'Keep a sources folder: a number you cannot source does not belong in the package.',
    ],
    words: [
      { term: 'Subject home', means: 'The home your package prices and describes' },
      { term: 'Public record', means: 'Information a county keeps open, such as size and taxes' },
      { term: 'Portfolio', means: 'A set of your best work you can show others' },
      { term: 'Project brief', means: 'A short written plan of what you will build' },
    ],
    homework: {
      deed: 'Project step 1: choose your home, gather data, write the brief',
      how: '1. Choose a subject home using the class rules. 2. Open a folder named “Practice Listing Package.” 3. Save the assessor facts and three to five sold comps, with source and date for each. 4. Write your brief and your four sitting days. 5. Put PRACTICE at the top of every page you make.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 're204-14',
    title: 'Project, step 2: build the price page, net sheet, text',
    minutes: 14,
    goals: [
      'Build a comp table with formulas that adjust each sold price',
      'Build a net sheet from a suggested price and clear assumptions',
      'Write a fair-housing-clean listing description and a photo plan',
    ],
    steps: [
      {
        say: 'Today you build. Open a spreadsheet, Excel or Google Sheets, and your folder from last time. We will make the heart of the package.',
        board: {
          title: 'Build the Core',
          lines: [
            'The price page, with formulas',
            'The net sheet, with labeled assumptions',
            'The listing description',
            'The photo and marketing plan',
          ],
        },
      },
      { say: 'Use three to five comps. One row each. Put the adjustments in their own columns, so the reader can see every dollar and where it came from.' },
      {
        say: 'Copy this layout. Columns A to H, one comp a row, and a formula for the last one.',
        board: {
          title: 'The price page',
          lines: [
            'A address · B sold date · C sold price · D sq ft',
            'E, F, G: adjustments, plus or minus, one reason each',
            'H adjusted price: =C2+SUM(E2:G2)',
            'Below: the range, from lowest to highest in H',
            'Label every adjustment an estimate',
          ],
        },
      },
      {
        check: {
          ask: 'Sold price is in C2, square feet in D2, adjustments in E2 to G2. Which formula gives the adjusted price?',
          replies: [
            '=C2*SUM(E2:G2)',
            '=MAX(C2,E2)',
            '=C2+SUM(E2:G2)',
            '=SUM(C2:G2)',
          ],
          right: 2,
          why: 'Add the adjustments to the sold price. SUM(C2:G2) would also add the square feet. Always test a formula on one row you can work out by hand.',
        },
      },
      { say: 'Write each adjustment’s reason beside it in a note. “Garage +$8,000, second bay, estimate from local sales.” A reader can then judge you.' },
      { say: 'Keep the numbers modest. If one comp needs four large adjustments, it is probably not a good comp, so replace it or give it less weight.' },
      {
        say: 'Now the net sheet. Make a block of labeled cells and let formulas do the arithmetic. Copy this.',
        board: {
          title: 'The net sheet',
          lines: [
            'Price (your suggestion) in B1',
            'Commission % in B2, closing costs % in B3',
            'Credits in B4, payoff in B5 (assumed)',
            'Net: =B1-B1*(B2+B3)-B4-B5',
            'Label payoff “assumed”: you do not know the real one',
          ],
        },
      },
      {
        solve: {
          title: 'Run your net sheet',
          prompt: 'Your price is $398,000. Commission is 5% and closing costs are 1.2% of the price. There are no credits. The assumed payoff is $205,000. What is the net to seller?',
          answer: 168324,
          tolerance: 50,
          unit: 'dollars',
          accept: ['$168,324', '168324'],
          hints: [
            'Fees are 5% + 1.2% = 6.2% of $398,000.',
            '6.2% of 398,000 is $24,676. Subtract it and the payoff from the price.',
          ],
          solution: '398,000 × 0.062 = 24,676. 398,000 − 24,676 = 373,324. 373,324 − 205,000 = $168,324.',
          after: 'Right. Try your own numbers in the sheet and compare.',
        },
      },
      {
        solve: {
          title: 'Cross-check by price per foot',
          prompt: 'Your adjusted comps give a suggested price of $398,000 for a 1,700 sq ft home. What price per square foot is that? Round to the nearest dollar.',
          answer: 234,
          tolerance: 1,
          unit: 'dollars a foot',
          accept: ['$234', '234 dollars'],
          hints: [
            'Divide the price by the square feet.',
            '398,000 ÷ 1,700.',
          ],
          solution: '398,000 ÷ 1,700 = 234.1, about $234 a foot. Now compare it with the price per foot of your sold comps. If it is far off, recheck.',
          after: 'Good. If your comps run $225 to $240 a foot, this price fits.',
        },
      },
      {
        say: 'The description comes next. Four to six sentences of facts. Copy the checklist and read your draft against it.',
        board: {
          title: 'Description checklist',
          lines: [
            'Every fact true and from your sources',
            'Specific: size, rooms, year, upgrades with dates',
            'Describes the home, never the people who suit it',
            'No “perfect for,” “safe,” “exclusive” or “ideal for”',
            'Ends with a plain way to see it',
          ],
        },
      },
      {
        check: {
          ask: 'Which phrase is safe in a listing description?',
          replies: [
            'Ideal for young couples',
            'A safe family street',
            'Perfect for retirees',
            'Walking distance to the park',
          ],
          right: 3,
          why: 'Distance to a place describes the location. The others describe who should live there, which can steer people and break fair housing law.',
        },
      },
      { say: 'The photo plan is ten shots: the front, kitchen, living room, each bedroom and bath, the yard and any special feature. Note the best time of day.' },
      { say: 'The marketing plan is one page: the MLS go-live date, online sites, one open house weekend and a sign. It is all practice, so none of it is posted.' },
      {
        code: {
          title: 'Write the price rationale',
          kind: 'write',
          prompt: 'Write the paragraph that explains your price to a seller, in 3 to 5 sentences. Your three adjusted comps sold between $392,000 and $401,000. You suggest $398,000. Say the figure is an estimate. Promise nothing.',
          starter: 'Your home is worth a fortune and will sell for sure.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Between 40 and 90 words', words: [40, 90] },
            { name: 'Mentions the sold comps', uses: 'sold', flags: 'i' },
            { name: 'Says the adjustments', uses: 'adjust', flags: 'i' },
            { name: 'Gives the suggested price (398,000)', uses: '398,?000' },
            { name: 'Calls the price an estimate or opinion', uses: 'estimate|opinion', flags: 'i' },
            { name: 'Promises nothing', lacks: 'guarantee|will sell|sure to|certain|worth exactly|for sure', flags: 'i' },
          ],
          hints: [
            'Start with what the three comps sold for, after adjustments.',
            'Give your suggested price and say it is an estimate.',
            'Delete anything that promises a sale or a price.',
          ],
          solution: 'Three similar homes nearby sold between $392,000 and $401,000 after I adjusted them to match yours. Based on those sales, I suggest listing at $398,000. This is my estimate, not an appraisal, and the market will decide the final price. We can look at the comps together and change the plan if you see it differently.',
          review: 'Look for the evidence first, the price second, an honest word that it is an estimate, and no promises.',
          after: 'A seller can follow that paragraph from evidence to price without being told what to think.',
        },
      },
      { say: 'Work in order and save as you go. Name your file with a version, such as “practice-package-v1,” so you can go back after the next audit.' },
      { say: 'Show your work to yourself first. Read the whole package aloud once. Any sentence you stumble over will trip a reader too.' },
      { pause: 'Questions on the spreadsheet or the description? Building is the part where most real questions arrive.' },
      {
        explain: {
          ask: 'Explain how a reader can check your price page without asking you anything.',
          look: ['adjustments', 'source', 'reason', 'formula', 'label'],
          model: 'Each comp has its sold price, its adjustments with a reason and a source, and the formula that adds them up. Estimates are labeled. A reader can follow every dollar from the sale to the range without asking me.',
        },
      },
      { say: 'The first draft is done. Next sitting you will audit it like a skeptic, and then improve it.' },
    ],
    recap: [
      'A price page shows each comp’s sold price, its adjustments with reasons, and a formula for the adjusted price.',
      'A net sheet is labeled cells and a formula: price minus fees, credits and an assumed payoff.',
      'Cross-check the price with price per square foot.',
      'A listing description is true, specific and about the home, not the people.',
    ],
    words: [
      { term: 'Formula', means: 'A spreadsheet instruction that works out a value from other cells' },
      { term: 'Assumption', means: 'A figure you do not know and label as a guess' },
      { term: 'Price rationale', means: 'The short explanation of why a price is suggested' },
      { term: 'Photo plan', means: 'A list of the shots a listing needs' },
    ],
    homework: {
      deed: 'Project step 2: build the price page, net sheet and description',
      how: '1. Build the price page with three to five comps, adjustment columns with reasons, and the adjusted-price formula. 2. Build the net sheet with an assumed payoff. 3. Write the description in four to six sentences and check it against the checklist. 4. Write the ten-shot photo plan and a one-page marketing plan. 5. Save as v1.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 're204-15',
    title: 'Project, step 3: audit it, get feedback and improve it',
    minutes: 14,
    goals: [
      'Audit a package for math, facts, fairness and sources',
      'Ask a real person for specific feedback',
      'Fix the biggest problems first and keep a change log',
    ],
    steps: [
      {
        say: 'A first draft is never finished. An agent’s mistakes cost clients real money, so before anything leaves your hands you check it like a skeptic.',
        board: {
          title: 'Check Like a Skeptic',
          lines: [
            'Four audits',
            'The errors people really make',
            'A reader and a real agent’s eyes',
            'Fix the biggest first',
          ],
        },
      },
      {
        say: 'There are four audits. Run all four, in this order. Copy them.',
        board: {
          title: 'Four audits',
          lines: [
            'Math: recompute a second way',
            'Facts: each number matches its source',
            'Fairness: no words about people',
            'Sources: listed and dated',
          ],
        },
      },
      { say: 'For math, recompute with a different method. If your net came from a formula, do it by hand. If a price came from comps, check price per foot.' },
      {
        say: 'Here are the errors that turn up again and again. Hunt for each of these in your own package.',
        board: {
          title: 'Common errors',
          lines: [
            'A comp adjusted the wrong direction',
            'A percent typed as 5 instead of 0.05',
            'Square feet from two different sources',
            '“Newly renovated” with no year or detail',
            'A credit or payoff left out of the net',
          ],
        },
      },
      {
        check: {
          ask: 'Your adjusted comps are $392,000, $398,000 and $401,000, but your list price is $450,000. What do the numbers say?',
          replies: [
            'The price is supported, since sellers should aim high',
            'The price is not supported by the comps, so recheck the price or the evidence',
            'The comps are wrong, since they are lower',
            'Nothing, since comps do not matter',
          ],
          right: 1,
          why: 'A price far above your own evidence needs a reason. Either you found something the comps miss, or the price is wrong. Say which.',
        },
      },
      { say: 'Facts next. Read every number in the package against its source. Square feet, year built, sale dates: one tab open for each.' },
      {
        check: {
          ask: 'The assessor says 1,650 sq ft and the listing says 1,720. What do you do with your subject’s size?',
          replies: [
            'Use the bigger number, since it sells better',
            'Average the two',
            'Find out why they differ, use one source throughout and note the other',
            'Drop the home from the project',
          ],
          right: 2,
          why: 'Sources measure differently, such as finished versus total area. Use one consistently, say which, and note the other so a reader is not surprised.',
        },
      },
      { say: 'Then find a reader. Give it to a friend who did not build it and ask them to explain it back. Where they stumble, you were unclear.' },
      {
        say: 'Better still, ask a working agent for fifteen minutes. Many will say yes. A good request is short and specific. Copy this.',
        board: {
          title: 'A good request',
          lines: [
            'Who you are: a student',
            'What you made, in one line',
            'One specific question',
            'The time you need: fifteen minutes',
            'Thanks, and no ask for work or a job',
          ],
        },
      },
      {
        lab: {
          title: 'Audit a sample package at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. A sample package lies here, written by a student. It has errors. Let’s find them.',
          steps: [
            { do: 'Read the sample', see: 'Adjusted comps: $380,000, $384,000 and $388,000. List price $419,000. Commission 5% shown as $4,190. Description: “perfect for a young family,” “newly renovated kitchen.”' },
            {
              do: 'Check the price',
              ask: 'What is wrong with the list price?',
              replies: ['Nothing, it is fine', 'It is too round a number', 'It is far above all three adjusted comps'],
              right: 2,
              why: 'A price $31,000 over the highest comp has no support on the page. The writer must explain it or lower it.',
            },
            {
              do: 'Check the commission',
              ask: '5% of $419,000 is shown as $4,190. What is the error?',
              replies: ['It is right', 'The decimal slipped: it should be $20,950', 'It should be $41,900'],
              right: 1,
              why: '5% is 0.05, and 0.05 × 419,000 = 20,950. The writer used 0.005. A second calculation catches this at once.',
            },
            {
              do: 'Check the fairness',
              ask: 'Which phrase must go?',
              replies: ['“perfect for a young family”', '“newly renovated kitchen”', '“three bedrooms”'],
              right: 0,
              why: 'It describes who should live there, which can steer people. The other two describe the home.',
            },
            {
              do: 'Check the claim',
              ask: 'What do you do with “newly renovated kitchen”?',
              replies: ['Keep it, it sounds nice', 'Add the year and what was done, or remove it', 'Make it “brand new”'],
              right: 1,
              why: '“Newly” is vague and can mislead. A year and a list of what was done, with a source, is honest and specific.',
            },
          ],
          record: 'In your own words: which audit catches which of these errors.',
          after: 'Four audits found four errors in one page. Your package deserves the same treatment.',
        },
      },
      {
        solve: {
          title: 'Correct a net sheet',
          prompt: 'A draft shows net $161,120. The sale price is $420,000. Commission is 5%, closing costs 1.4%, a repair credit $3,000, and the assumed payoff is $232,000. What is the correct net?',
          answer: 158120,
          tolerance: 10,
          unit: 'dollars',
          accept: ['$158,120', '158120'],
          hints: [
            'Fees are 6.4% of $420,000. Do not forget the credit.',
            '420,000 − 26,880 − 3,000 − 232,000.',
          ],
          solution: '6.4% of 420,000 = 26,880. 420,000 − 26,880 − 3,000 − 232,000 = $158,120. The draft forgot the $3,000 credit.',
          after: 'The missing credit. That is the most common net sheet error.',
        },
      },
      {
        code: {
          title: 'Ask an agent for feedback',
          kind: 'write',
          prompt: 'Write 3 to 5 sentences to a local agent asking for fifteen minutes of feedback on your practice package. Say who you are, what you made, one question, and thank them. Do not ask for work or a job.',
          starter: 'Hey, I want to be an agent. Give me a listing and hire me.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Between 40 and 90 words', words: [40, 90] },
            { name: 'Says you are a student', uses: 'student|learning', flags: 'i' },
            { name: 'Asks for fifteen minutes', uses: '15 minutes|fifteen minutes', flags: 'i' },
            { name: 'Asks for feedback', uses: 'feedback', flags: 'i' },
            { name: 'Asks a question', uses: '\\?' },
            { name: 'Says thanks', uses: 'thank', flags: 'i' },
            { name: 'Does not ask for work', lacks: 'hire me|give me a listing|give me a job|leads|work for you', flags: 'i' },
          ],
          hints: [
            'Say who you are and what you made, in one sentence.',
            'Ask for fifteen minutes and name the question you most want answered.',
            'Finish with thanks, and ask for nothing else.',
          ],
          solution: 'Hello Ms. Alvarez, I am a student learning real estate, and I made a practice listing package for a home in our town. Could I have fifteen minutes of your time to get feedback? I would like to know whether my price range and net sheet look realistic to a working agent. Thank you for considering it.',
          review: 'Look for who the writer is, a precise small request, a specific question, thanks, and no ask for a job or a listing.',
          after: 'Short, polite and specific. Agents say yes to messages like that.',
        },
      },
      { say: 'Keep a change log. One line for each fix: what was wrong, what you changed, and the version. It shows your process, and employers like process.' },
      { say: 'When feedback stings, say thank you and ask one more question. The reader who points out an error is doing you a favor, and clients are not so kind.' },
      { say: 'Fix the biggest problem first, then the next. Stop when all four audits pass, and save the package as the next version.' },
      { say: 'Do not chase perfect. A package with every number sourced and no promises beats a fancy one with a single claim you cannot support.' },
      { pause: 'Questions? Taking feedback well is a skill of its own, and it is worth a minute.' },
      {
        note: {
          prompt: 'In your own words: the four audits and one error each would catch.',
          example: 'Math catches a slipped decimal, facts catch two square footages, fairness catches “perfect for families,” sources catch an undated number.',
        },
      },
      { say: 'One sitting left. You will assemble your package and learn to show it, on paper and in person.' },
    ],
    recap: [
      'Run four audits: math recomputed another way, facts against sources, fairness, and sources listed.',
      'The usual errors are a wrong-way adjustment, a slipped decimal, a missing credit and a vague claim.',
      'Ask a friend to explain it back, and a working agent for fifteen minutes of specific feedback.',
      'Keep a change log, fix the biggest problem first and save a new version.',
    ],
    words: [
      { term: 'Audit', means: 'A careful check of work for errors' },
      { term: 'Change log', means: 'A short list of what you fixed and when' },
      { term: 'Feedback', means: 'A reader’s honest view of your work' },
      { term: 'Source list', means: 'A page that says where each fact came from' },
    ],
    homework: {
      deed: 'Project step 3: audit your package, get feedback, fix it',
      how: '1. Run the four audits on your package and write down every problem. 2. Show it to a friend who did not build it and note where they were lost. 3. Send the feedback request to one real agent, or another person who knows the field. 4. Fix the biggest problems and keep a change log. 5. Save the package as v2.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 're204-16',
    title: 'Project, step 4: finish it, show it and name it',
    minutes: 14,
    goals: [
      'Assemble the package into one clean PDF with a cover page',
      'Present it in three minutes and handle hard questions honestly',
      'Describe it truthfully on a résumé and in an interview, and name what comes next',
    ],
    steps: [
      {
        say: 'Today you finish and show it. A good package that nobody can read, or that its author cannot explain, helps no one.',
        board: {
          title: 'Finish and Show',
          lines: [
            'Assemble the PDF',
            'Present it in three minutes',
            'The résumé line and the interview answer',
            'What to learn next',
          ],
        },
      },
      { say: 'Assemble one PDF. Print each page to PDF and join them, in this order. Keep the pages clean, with one idea each and your PRACTICE label.' },
      {
        say: 'Copy the order. A one-page cover comes first, and a sources page comes last.',
        board: {
          title: 'The package, in order',
          lines: [
            'Cover: what it is, the date, the assumptions',
            'Price page and rationale',
            'Net sheet',
            'Listing description, photo plan, marketing plan',
            'Market paragraph and the sources page',
          ],
        },
      },
      { say: 'Mind privacy. If the home is a person’s, take their name and street address off the pages you share, unless they agree, and show only the area.' },
      {
        check: {
          ask: 'What belongs on the cover page?',
          replies: [
            'A promise that the home will sell',
            'What the package is, the date, the main assumptions and a PRACTICE label',
            'The owners’ names and phone numbers',
            'Only a photograph of the house',
          ],
          right: 1,
          why: 'The cover tells a reader what they hold and how far to trust it. Private details and promises do not belong.',
        },
      },
      { say: 'Now present it. A listing presentation is a short talk to a seller. Practice yours aloud, for a friend or a phone, in about three minutes.' },
      {
        say: 'Here is the shape of three minutes. Copy the timing.',
        board: {
          title: 'A three-minute presentation',
          lines: [
            '30 seconds: who you are and what the seller wants',
            '60 seconds: the price and its evidence',
            '30 seconds: the net sheet',
            '30 seconds: how you would market it',
            '30 seconds: next steps and questions',
          ],
        },
      },
      {
        lab: {
          title: 'Give your presentation at the closing table',
          at: 1,
          intro: 'Come to the closing table. A friend plays the seller, with your package in front of her. Let’s run the talk.',
          steps: [
            {
              do: 'Open with your story',
              ask: 'Which opening works best?',
              replies: ['A long history of the housing market', 'Who you are, and what she wants: a price and a net she can trust', 'How much you earn if she signs'],
              right: 1,
              why: 'Open with her needs, not your history or your pay. A seller is deciding whom to trust.',
            },
            {
              do: 'Show the price',
              ask: 'She says, “An online site says my house is worth more.” What do you do?',
              replies: ['Show your adjusted sold comps and note that online estimates are automated guesses', 'Argue that the website is broken', 'Raise your price to match it'],
              right: 0,
              why: 'Evidence beats argument. Your sold comps show what buyers paid, and an automated estimate does not see the home.',
            },
            {
              do: 'Take a hard question',
              ask: 'She asks about a tax rule you do not know. What is best?',
              replies: ['Make up an answer', 'Change the subject', 'Say you will check with your broker or a tax professional and follow up'],
              right: 2,
              why: 'Guessing about tax or law can hurt a client. Admitting what you do not know and following up builds trust.',
            },
            { do: 'Close the talk', see: 'You ask what questions remain and name the next step with a date. She nods: she knows what happens next and who will do it.' },
          ],
          record: 'In your own words: how you handle a question you cannot answer.',
          after: 'A clear story, evidence for the price and an honest I-will-find-out. That is a listing presentation worth giving.',
        },
      },
      { say: 'Now name it truthfully. On a résumé, use verbs and measures. Never claim a license, a sale or a client you do not have.' },
      {
        say: 'Copy these examples. Each says what you did, how, and what it shows, and none claims more than the truth.',
        board: {
          title: 'Résumé and portfolio lines',
          lines: [
            'Built a practice listing package from four adjusted comps',
            'Modeled a seller’s net sheet in Google Sheets',
            'Wrote a fair-housing-checked listing description',
            'Revised it after feedback from a local agent',
            'Never: “listing agent,” “licensed,” “sold”',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line about your project is honest?',
          replies: [
            'Listing agent who priced homes for sellers',
            'Sold three homes using my own listing package',
            'Licensed to price homes for sale',
            'Built a practice listing package with adjusted comps, a net sheet and a fair-housing check',
          ],
          right: 3,
          why: 'It says what you really did. The others claim a job, sales or a license you do not hold, which can end an application and a career.',
        },
      },
      { say: 'In an interview, use four beats: the situation, what you did, what you found, and what you changed after feedback. Fixing a mistake is a strength.' },
      {
        code: {
          title: 'Tell it as an interview answer',
          kind: 'write',
          prompt: 'The interviewer says, “Tell me about a project you are proud of.” Answer in 4 to 6 sentences about your practice package. Include one thing you changed after feedback. Claim nothing you did not do.',
          starter: 'I am a top listing agent and I sold many homes with my package.',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Between 60 and 120 words', words: [60, 120] },
            { name: 'Calls it a practice project', uses: 'practice', flags: 'i' },
            { name: 'Mentions the comps', uses: 'comp', flags: 'i' },
            { name: 'Mentions feedback', uses: 'feedback', flags: 'i' },
            { name: 'Says what was changed', uses: 'changed|fixed|corrected|revised|improved', flags: 'i' },
            { name: 'Claims no license, sale or job', lacks: 'licensed agent|listing agent|I sold|I closed|my clients|top agent', flags: 'i' },
          ],
          hints: [
            'Say what you built and that it was a practice project.',
            'Describe how you priced it with comps and what you found.',
            'End with something you changed after feedback and what you learned.',
          ],
          solution: 'I built a practice listing package for an ordinary ranch house in my town. I found four sold comps, adjusted each one to match the home, and used them to suggest a price range. I also made a net sheet and a description that passes fair housing rules. An agent gave me feedback that my net sheet left out a credit, so I fixed it and added a change log. I learned that checking my own work a second way catches mistakes before a client does.',
          review: 'Look for a concrete project, honest wording, one real change made after feedback, and no claim of a job, license or sales.',
          after: 'That answer is specific, honest and shows you improve. Employers remember it.',
        },
      },
      { say: 'What next? Selling for others takes a license. Each state sets course hours, an exam and a sponsoring broker. Start at its real estate commission.' },
      { say: 'Hours and fees differ by state. Keep your portfolio, add to it, and ask agents how they started. RE 301 and 302 cover investing and development.' },
      { pause: 'Last questions on the project, the license or what comes next? Take your time.' },
      {
        note: {
          prompt: 'In your own words: what you built, what you changed after checking it, and your next step toward real estate work.',
          example: 'I built a practice listing package, fixed a missing credit after feedback, and next I will look up my state’s pre-licensing hours.',
        },
      },
      { say: 'You started this class learning what a listing is. You finish with a package, a talk and a path. Congratulations. Go and do the work.' },
    ],
    recap: [
      'Assemble one clean PDF: cover, price page, net sheet, description and plans, market paragraph, sources.',
      'A three-minute presentation: who you are, the price and its evidence, the net, the plan, the next steps.',
      'Name it honestly, with verbs and measures, and never claim a license, a sale or a client you lack.',
      'A license needs your state’s course, exam and sponsoring broker, so start with the state commission.',
    ],
    words: [
      { term: 'Listing presentation', means: 'A short talk to a seller about price, net and marketing' },
      { term: 'Cover page', means: 'The first page, saying what the package is and how far to trust it' },
      { term: 'Pre-licensing course', means: 'The state-required classes before taking the license exam' },
      { term: 'Sponsoring broker', means: 'The licensed broker an agent works under' },
      { term: 'Portfolio', means: 'A set of your best work you can show others' },
    ],
    homework: {
      deed: 'Project step 4: finish the PDF, present it, write your résumé line',
      how: '1. Assemble the final PDF with cover, all pages and a sources page. 2. Remove private names and addresses. 3. Give the three-minute talk to a friend or record it on your phone. 4. Write two honest résumé lines about the project. 5. Look up your state’s real estate license requirements and write down the course hours.',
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
  {
    ask: 'A comp sold for $350,000. It has a fenced yard worth $6,000 that your subject lacks. Your subject has a new roof worth $10,000 that the comp lacks. What is the adjusted comp?',
    replies: ['$354,000', '$366,000', '$346,000', '$350,000'],
    right: 0,
    why: 'Take out the yard the subject lacks (−$6,000) and add the roof the comp lacks (+$10,000): $350,000 − $6,000 + $10,000 = $354,000.',
  },
  {
    ask: 'Five homes sold at $280,000, $290,000, $300,000, $310,000 and $900,000. Which figure best shows the typical sale?',
    replies: ['The average, $416,000', 'The highest price, $900,000', 'The median, $300,000', 'The lowest price, $280,000'],
    right: 2,
    why: 'The median is the middle sale and resists the one huge price. The average is pulled up by the $900,000 sale and matches no real home.',
  },
  {
    ask: 'A home listed at $500,000 sells for $490,000. What is its sale-to-list ratio?',
    replies: ['102%', '98%', '90%', '2%'],
    right: 1,
    why: 'Sold price divided by list price: 490,000 ÷ 500,000 = 0.98, or 98 percent.',
  },
  {
    ask: 'Two days before closing, a lender adds a prepayment penalty to a buyer’s loan. What usually follows?',
    replies: [
      'Closing goes ahead on the planned day',
      'The buyer forfeits the earnest money',
      'The seller refunds the commission',
      'A corrected Closing Disclosure and a new three-business-day wait',
    ],
    right: 3,
    why: 'Adding a prepayment penalty is one of the changes that requires a corrected Closing Disclosure and a fresh waiting period before closing.',
  },
  {
    ask: 'A buyer offers $300,000 with 10% down. The home appraises at $290,000, and the lender lends 90% of the lower value. How much more cash does the buyer need to keep the price? Ignore closing costs.',
    replies: ['$1,000', '$10,000', '$9,000', '$29,000'],
    right: 2,
    why: 'The loan drops from $270,000 to 90% of $290,000, which is $261,000. The buyer must cover the extra $9,000 to keep a $300,000 price.',
  },
  {
    ask: 'The seller pays a 5% commission on the price. A buyer asks for $6,000 back. Which costs the seller less?',
    replies: [
      'A $6,000 price cut',
      'A $6,000 concession toward closing costs',
      'They cost exactly the same',
      'Neither, since the buyer pays the commission',
    ],
    right: 0,
    why: 'A price cut also lowers the commission, so it costs the seller $5,700. A concession costs the full $6,000.',
  },
  {
    ask: 'An email that looks like it comes from the title company gives new wire instructions the day before closing. What should the buyer’s agent do first?',
    replies: [
      'Wire the money at once so closing is not delayed',
      'Call the title company on a phone number already on file',
      'Reply to the email to ask whether it is real',
      'Forward it to the lender and wait',
    ],
    right: 1,
    why: 'A reply goes to the scammer. Only a call to a number you already trust shows whether the instructions are real.',
  },
  {
    ask: 'Title shows two owners, a married couple, but a seller’s listing agreement is signed by one. The house was built in 1971. What is missing?',
    replies: [
      'Only the second owner’s signature',
      'Only the lead paint form',
      'Nothing, since one owner may sign for both',
      'The second owner’s signature or proof of authority, and the lead paint disclosure',
    ],
    right: 3,
    why: 'Each owner on title should sign, or show legal authority. A home built before 1978 also needs the federal lead-based paint disclosure.',
  },
  {
    ask: 'In your practice package, three adjusted comps come to $392,000, $398,000 and $461,000. What should you do with the third?',
    replies: [
      'Recheck its adjustments and source, then explain it or drop it',
      'Average all three and move on',
      'Raise the other two to match it',
      'Raise the list price to $461,000',
    ],
    right: 0,
    why: 'An outlier is a signal. It may hold an error or a real difference. Check it, and explain it or set it aside, rather than letting it drive the price.',
  },
  {
    ask: 'Which résumé line about your practice listing package is honest?',
    replies: [
      'Listing agent who priced homes for sellers',
      'Sold three homes using my own listing package',
      'Built a practice listing package from adjusted comps, with a net sheet and a fair-housing check',
      'Licensed to price homes for sale',
    ],
    right: 2,
    why: 'It says what you really did. The other lines claim a job, sales or a license you do not hold, which can end an application.',
  },
];
