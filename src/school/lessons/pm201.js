// PM 201 — Property Management & Leasing. Professor Bayo Oyelaran, the Model
// Apartment, in the Land Office. Four lessons and the final test; the shape is
// written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'pm201-1',
    title: 'The manager, the owner and the management agreement',
    minutes: 13,
    goals: [
      'Say who the manager works for, and the duties that follow',
      'Read a management agreement: authority, spending limit, fees and term',
      'Work out a management fee on collected rent',
    ],
    steps: [
      {
        say: 'Welcome to Property Management. I was the night maintenance man in a forty-unit building. I learned the job from the basement up.',
        board: {
          title: 'The Manager and the Owner',
          lines: [
            'Who the manager works for',
            'The duties a manager owes the owner',
            'The management agreement',
            'How a manager gets paid',
          ],
        },
      },
      { say: 'Here is the job in one sentence. An owner has a building. A manager runs it for them, so the owner can earn from it without living in the basement.' },
      { say: 'Three people matter. The owner, the manager, and the residents. A manager serves the owner, deals with the residents, and has to treat both fairly.' },
      {
        say: 'Legally, the manager is the owner’s agent. An agent acts for someone else, called the principal. That brings strict duties.',
        board: {
          title: 'The manager’s duties to the owner',
          lines: [
            'Care: do the job with reasonable skill',
            'Obedience: follow the owner’s LAWFUL instructions',
            'Accounting: every dollar tracked and reported',
            'Loyalty: the owner’s interest first, no secret profit',
            'Disclosure: tell the owner what matters',
          ],
        },
      },
      { say: 'Loyalty is the one that gets people fired. A plumber’s thank-you check for sending him work is a secret profit. It is the owner’s money.' },
      {
        check: {
          ask: 'A manager takes a $300 gift card from a roofer after hiring him for the owner’s building, and tells no one. What duty is broken?',
          replies: ['Obedience', 'Loyalty and disclosure', 'Care only', 'None, a gift is not pay'],
          right: 1,
          why: 'A manager may not profit secretly from the owner’s business. The gift card should have been refused, or at least disclosed so the owner can decide.',
        },
      },
      { say: 'Obedience has a limit. An owner says, “Don’t rent to families with kids.” You say no. Federal law outranks him. We study it in PM 301.' },
      {
        say: 'The management agreement is the contract between owner and manager. Every manager works from one. Copy down its parts.',
        board: {
          title: 'Inside a management agreement',
          lines: [
            'Property and parties',
            'Term and how either side can end it',
            'Authority and a spending limit',
            'Fees, and what they are a percent of',
            'Accounts, reports and insurance',
          ],
        },
      },
      { say: 'The spending limit matters on a bad night. Say it is $500. Above that, call the owner first. In a true emergency, act now and explain after.' },
      {
        lab: {
          title: 'Reading a management agreement',
          at: 0,
          intro: 'Come to the demonstration table. I have a real agreement open. We will read it the way a manager does, looking for what can hurt.',
          steps: [
            {
              do: 'Find the spending limit',
              see: 'Section 4 says the manager may spend up to $500 on any one repair without approval, and may spend more at once to prevent damage in an emergency.',
            },
            {
              do: 'Read the termination clause',
              see: 'Either side may end the agreement with 30 days’ written notice. The owner may end it at once if the manager breaks a duty.',
            },
            {
              do: 'Read the fee clause',
              ask: 'The fee is 8% of “rents collected.” Which dollars is it paid on?',
              replies: ['Rent that is owed, paid or not', 'The building’s value', 'Rent actually paid by residents'],
              right: 2,
              why: 'Collected rent is money that came in. A fee on collections gives the manager a reason to collect, and a reason to keep good residents.',
            },
            {
              do: 'Find where the money is kept',
              see: 'Section 7: all rent and deposits go into a separate trust account, held for the owner and the residents. The manager’s own money may never enter it.',
            },
            {
              do: 'Check who pays for what',
              ask: 'A resident’s kitchen faucet breaks. The $140 repair is under the limit. What does the manager do?',
              replies: ['Fix it, then report it on the owner’s statement', 'Wait for the owner’s written approval', 'Bill the resident without asking'],
              right: 0,
              why: 'Under the limit, the manager has the authority to act. The repair is a normal operating cost and shows up in the monthly report.',
            },
          ],
          record: 'In your own words: why do the agreement’s spending limit and trust account protect the owner?',
          after: 'That is the shape of nearly every agreement. Read yours before you sign it, never after.',
        },
      },
      { say: 'Fees come in a few kinds. A monthly fee, usually a percent of collected rent. A leasing fee for each new resident. Sometimes a project fee.' },
      {
        say: 'Here is the math a manager does on day one. A building with a monthly fee of 8% of rents collected. Copy this example.',
        board: {
          title: 'Fee on collected rent',
          lines: [
            '20 units × $1,500 = $30,000 owed per month',
            'Collected: $28,500 (95%)',
            'Fee: 8% × $28,500 = $2,280',
            'Not 8% of $30,000, which would be $2,400',
          ],
        },
      },
      {
        solve: {
          title: 'The monthly management fee',
          prompt: 'A 24-unit building has rents of $1,450 a month. This month 95% of the rent owed was collected. The fee is 8% of rent collected. What is the fee?',
          answer: 2644.8,
          tolerance: 0.5,
          unit: 'dollars',
          accept: ['$2,644.80', '2644.80'],
          hints: [
            'Rent owed: 24 × $1,450 = $34,800. Collected: 95% of that.',
            '$34,800 × 0.95 = $33,060 collected. Then take 8% of $33,060.',
          ],
          solution: 'Owed: 24 × 1,450 = $34,800. Collected: 0.95 × 34,800 = $33,060. Fee: 0.08 × 33,060 = $2,644.80.',
          after: 'Right. Notice the manager earns less when residents pay late. That is by design.',
        },
      },
      { say: 'One more thing: licensing. Most states require a real estate license to manage property for others. Some exempt on-site staff. Check yours.' },
      { say: 'Never mix money. A resident’s deposit in your own checking account is commingling. It can cost you your license, even if repaid in full.' },
      {
        check: {
          ask: 'A manager deposits the owner’s rent into her own business account for “a few days,” then pays the owner. What is wrong?',
          replies: ['Nothing, if the owner is paid', 'She should have waited a month', 'Only the bank is at fault', 'It is commingling, which is not allowed'],
          right: 3,
          why: 'Owner and resident funds belong in a trust account. Even short, honest use of that money for other things is commingling.',
        },
      },
      { pause: 'Any questions about duties, the agreement or the fee math before we go on?' },
      {
        say: 'Last, the manager’s four jobs, which are this class: fill the home, collect the rent, keep it working, and report to the owner.',
        board: {
          title: 'The manager’s four jobs',
          lines: [
            '1. Lease: find and keep good residents',
            '2. Collect: rent on time, by the lease',
            '3. Maintain: safe, working, clean',
            '4. Report: honest numbers to the owner',
          ],
        },
      },
      {
        note: {
          prompt: 'In your own words: whose interests does a manager put first, and name two duties that follow from it.',
          example: 'The owner’s, within the law. Loyalty means no secret profit, and accounting means every dollar is tracked and reported.',
        },
      },
    ],
    recap: [
      'A manager is the owner’s agent, with duties of care, obedience, accounting, loyalty and disclosure.',
      'Obedience means lawful instructions only. Fair housing law outranks any owner’s wish.',
      'Read the agreement for the spending limit, the term, the fee base and the trust account.',
      'A fee on collected rent is the percent times the rent that actually came in. Never commingle funds.',
    ],
    words: [
      { term: 'agent', means: 'a person who acts for another, the principal, within the authority given' },
      { term: 'fiduciary duty', means: 'the high duty of loyalty and care an agent owes the principal' },
      { term: 'management agreement', means: 'the contract that sets what a manager may do for an owner, and the pay' },
      { term: 'spending limit', means: 'the most a manager may spend on one repair without the owner’s approval' },
      { term: 'commingling', means: 'mixing the owner’s or residents’ money with your own, which is not allowed' },
      { term: 'trust account', means: 'a separate bank account that holds rents and deposits that are not the manager’s money' },
    ],
    homework: {
      deed: 'Read a real property management agreement and mark five clauses',
      how: 'Search for a sample residential property management agreement (many state realtor associations and law-library sites post free ones). Mark: the term, how to end it, the spending limit, the fee and what it is a percent of, and who holds the funds. Write one question you would ask before signing.',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'pm201-2',
    title: 'Pricing rent and marketing a vacancy',
    minutes: 13,
    goals: [
      'Set an asking rent from comparable units, with adjustments',
      'Tell asking rent from effective rent when a concession is offered',
      'Write and run a truthful, fair-housing-safe listing',
    ],
    steps: [
      {
        say: 'A vacancy is a leak. Each night a unit sits empty, rent runs out of the owner’s pocket. We call it vacancy loss. Today we price it right.',
        board: {
          title: 'Pricing and Marketing a Vacancy',
          lines: [
            'Market rent and comparables',
            'Asking rent and effective rent',
            'A listing that is true and fair',
            'From inquiry to showing',
          ],
        },
      },
      { say: 'Market rent is what a typical resident would pay today for a home like yours. Not what the owner hopes, and not what last year’s resident paid.' },
      { say: 'We find it with comparables, or comps: similar units nearby that rented recently. A good comp matches on place, size, bedrooms and condition.' },
      {
        say: 'Use rents that were actually signed, not just asking prices. Asking prices are wishes. Signed leases are facts.',
        board: {
          title: 'Choosing comps',
          lines: [
            'Same neighborhood and building type',
            'Same bedrooms and close in square feet',
            'Leased in the last 60–90 days if you can',
            'Adjust for garage, laundry, updates, floor',
            'Use 3–5 comps, not one favorite',
          ],
        },
      },
      {
        say: 'Price per square foot is a handy yardstick. Divide each comp’s rent by its size, average them, and multiply by your unit’s size.',
        board: {
          title: 'Rent per square foot',
          lines: [
            'Comp A: $1,200 ÷ 800 sq ft = $1.50',
            'Comp B: $1,600 ÷ 1,000 sq ft = $1.60',
            'Comp C: $1,260 ÷ 900 sq ft = $1.40',
            'Average: $1.50. Our unit: 950 sq ft',
            '950 × $1.50 = $1,425 a month',
          ],
        },
      },
      {
        check: {
          ask: 'Your unit has a new kitchen and in-unit laundry. The best comp has neither and rents for $1,500. What should you do with that number?',
          replies: ['Use $1,500 unchanged', 'Adjust it downward', 'Adjust it upward for the features', 'Throw the comp away'],
          right: 2,
          why: 'Your unit has features the comp lacks, so it is worth more. Comps are adjusted for each difference, and the adjustments should be small and reasoned.',
        },
      },
      {
        solve: {
          title: 'Rent from comps',
          prompt: 'Comps: 800 sq ft at $1,200, 1,000 sq ft at $1,600, 900 sq ft at $1,260. Using the average rent per square foot, what rent fits a 950 sq ft unit?',
          answer: 1425,
          tolerance: 2,
          unit: 'dollars a month',
          hints: [
            'Divide each rent by its square feet: 1.50, 1.60 and 1.40.',
            'The average is 1.50. Multiply 1.50 by 950.',
          ],
          solution: '1,200 ÷ 800 = 1.50. 1,600 ÷ 1,000 = 1.60. 1,260 ÷ 900 = 1.40. Average = 4.50 ÷ 3 = 1.50. 1.50 × 950 = $1,425.',
          after: 'That is a starting point. Then you walk the unit and decide if it earns a little more or less.',
        },
      },
      { say: 'Why not price high and come down later? Because each vacant day has a price. A $1,500 unit loses about $50 a day.' },
      { say: 'A unit priced $75 too high that sits an extra three weeks loses about $1,050 to earn $75 a month more. The math rarely favors waiting.' },
      {
        say: 'Concessions are sweeteners, like one month free. The asking rent stays the same, but the owner’s real income is lower. Spread it over the lease.',
        board: {
          title: 'Asking vs effective rent',
          lines: [
            'Asking: $1,500 a month, 12-month lease',
            'One month free: pay 11 months',
            'Total paid: 11 × $1,500 = $16,500',
            'Effective rent: $16,500 ÷ 12 = $1,375',
          ],
        },
      },
      {
        solve: {
          title: 'Effective rent',
          prompt: 'The asking rent is $1,800 on a 12-month lease, with the first month free. What is the effective monthly rent?',
          answer: 1650,
          tolerance: 1,
          unit: 'dollars a month',
          hints: [
            'The resident pays for 11 months. 11 × $1,800 = $19,800.',
            'Divide the total paid by 12 months of tenancy.',
          ],
          solution: '11 × 1,800 = $19,800 paid over 12 months. 19,800 ÷ 12 = $1,650 effective rent.',
        },
      },
      {
        say: 'Now marketing. Great photos in daylight, every room, no clutter. A listing is the first showing, and most people decide in seconds.',
      },
      { say: 'Say true things. If only the paint is new, say “fresh paint,” not “renovated.” A misleading listing can cost you a lease, and sometimes a lawsuit.' },
      { say: 'Describe the home, never the neighbors. “Two bedrooms, updated kitchen” is fine. “Perfect for young professionals” tells others they do not belong.' },
      {
        lab: {
          title: 'Fixing a weak listing',
          at: 1,
          intro: 'Come over to the leasing desk. Rosa has a listing that has been up for three weeks with almost no calls. Let’s find out why.',
          steps: [
            {
              do: 'Look at the photos',
              see: 'Four photos: all taken at night with the flash, one is of a closed door, and the bedroom is not shown. No wonder nobody calls.',
            },
            {
              do: 'Read the headline',
              see: '“Nice apt for rent, call me.” There is no rent, no bedroom count, no location, and no date it is available.',
            },
            {
              do: 'Check the price',
              ask: 'Three comps rent for $1,350, $1,400 and $1,450. This listing asks $1,650 with nothing special. What is the problem?',
              replies: ['It is priced too low', 'It is priced about $250 over the market', 'The comps are wrong'],
              right: 1,
              why: 'Comps average $1,400. Without a feature that earns $250 more, the price scares off callers before they ever see the unit.',
            },
            {
              do: 'Read the description',
              ask: 'Which line would a careful manager remove first?',
              replies: ['“Two bedrooms, one bath, 950 sq ft”', '“Washer and dryer hookups”', '“Available June 1”', '“Ideal for a quiet young couple”'],
              right: 3,
              why: 'It names who the home is for, which hints at who is unwelcome. Describe the home and let everyone decide for themselves.',
            },
            {
              do: 'Rewrite and repost',
              see: 'Rosa shoots daylight photos of every room, prices at $1,425, and writes: “Two bedrooms, one bath, 950 sq ft. Updated kitchen. Available June 1.” Eleven calls arrive in two days.',
            },
          ],
          record: 'In your own words: three things that make a listing work, and one line you would never write.',
          after: 'Price, photos, true words. Fix those three and most vacancies fill themselves.',
        },
      },
      {
        say: 'Answer every inquiry the same day, ideally within hours. Prospects are looking at several homes. Fast replies win the showing.',
        board: {
          title: 'The leasing funnel',
          lines: [
            'Inquiry: answer today',
            'Showing: same tour for everyone',
            'Application: complete, with fee and ID',
            'Lease: signed, deposit and first rent paid',
            'Track each step to see where you lose people',
          ],
        },
      },
      { pause: 'Questions about comps, concessions, or listing wording?' },
      {
        check: {
          ask: 'A unit has had 40 online views, one call and no showings in a week. What is the best first move?',
          replies: ['Review the price, photos and headline', 'Wait another month', 'Raise the rent', 'Remove the listing'],
          right: 0,
          why: 'Views without calls mean people are looking but not interested. That usually points to price, photos or description, which are all fixable this afternoon.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how do you set a rent, and why is a free month not a rent cut on paper?',
          example: 'I average the rent per square foot of recent, similar units, then adjust. A free month keeps the asking rent but lowers the effective rent.',
        },
      },
    ],
    recap: [
      'Market rent comes from three to five comparable units that actually leased, adjusted for differences.',
      'Overpricing costs more in vacant days than it earns. A $1,500 unit loses about $50 a day empty.',
      'Effective rent is the total paid over the lease divided by its months. Free months lower it.',
      'A good listing has fair price, daylight photos, true words and no talk of who should live there.',
    ],
    words: [
      { term: 'market rent', means: 'what a typical resident would pay today for a similar home' },
      { term: 'comparable (comp)', means: 'a similar nearby unit that recently rented, used to set a rent' },
      { term: 'concession', means: 'a sweetener such as a free month or reduced deposit offered to win a lease' },
      { term: 'effective rent', means: 'total rent actually paid over the lease divided by its months' },
      { term: 'vacancy loss', means: 'rent not earned because a unit sits empty' },
      { term: 'lead', means: 'a person who has inquired about a unit' },
    ],
    homework: {
      deed: 'Find three comps for a home near you and price it',
      how: 'Pick a one-bedroom or two-bedroom near you. On a public rental site, find three similar nearby listings and write down rent, size, bedrooms and features. Compute rent per square foot for each, average them, and apply it to a unit size you choose. Note one adjustment you would make.',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'pm201-3',
    title: 'Showings, applications and lawful screening',
    minutes: 14,
    goals: [
      'Give every prospect the same safe, fair showing',
      'Screen every applicant against the same written criteria',
      'Know what an adverse action notice is and when it is required',
    ],
    steps: [
      {
        say: 'Showings and applications are where good managers earn their pay and careless ones get sued. One rule runs through it all: same for everyone.',
        board: {
          title: 'Showings and Screening',
          lines: [
            'The showing: safe, fair, the same',
            'The application and what it asks',
            'Written criteria, applied alike',
            'When you say no: the adverse action notice',
          ],
        },
      },
      { say: 'Showings first. Show the same unit, the same way, with the same words, to every prospect. If you tell one person about the park, tell everyone.' },
      { say: 'Do not steer. Asked, “Is this a safe neighborhood?” do not guess. Point to public sources, like police reports and school ratings.' },
      {
        say: 'Safety matters too, for you. Tell a coworker where you are going and when you will be back. Meet new prospects at the office first and check ID.',
        board: {
          title: 'A safe, fair showing',
          lines: [
            'Same tour, same words, every time',
            'Describe the home, not the neighbors',
            'Point to public sources for area questions',
            'Tell someone where you are and when you return',
            'Note what you showed, and to whom',
          ],
        },
      },
      {
        check: {
          ask: 'A prospect asks, “Are there many families with kids here? I don’t want noise.” What is the best answer?',
          replies: [
            '“Mostly adults, you’ll be fine.”',
            '“Not many kids, don’t worry.”',
            '“I can’t say who lives here, but I can share our quiet hours and noise rules.”',
            '“Ask the neighbors.”',
          ],
          right: 2,
          why: 'Describing who lives here steers by family status. Describe the building’s rules, which apply to everyone, and the answer is both honest and legal.',
        },
      },
      {
        say: 'Now the application. It collects what you need to decide: who will live there, income, rental history, and permission to run a screening report.',
      },
      { say: 'Every adult who will live there applies. First come, first served, in the order complete applications arrive, is a clean way to stay fair.' },
      { say: 'An application fee covers the cost of screening, not extra profit. Some states cap it or require a refund if you do not run the report. Check yours.' },
      {
        say: 'Then the criteria. Write them down before the first applicant. The same standards go to everyone, and you do not change them after you meet someone.',
        board: {
          title: 'Written screening criteria',
          lines: [
            'Income: gross monthly pay of 3× the rent',
            'Credit: score and any unpaid landlord debts',
            'Rental history: eviction judgments, references',
            'Criminal history: only as the written policy allows',
            'Identity: a valid ID',
          ],
        },
      },
      {
        say: 'Income first. The common test is that gross monthly income is at least three times the rent. Gross means before taxes.',
        board: {
          title: 'The income test',
          lines: [
            'Rent: $1,300',
            'Needed: 3 × $1,300 = $3,900 a month',
            'Hourly: $20 × 40 hours × 52 weeks = $41,600',
            '$41,600 ÷ 12 = $3,467 a month. Short by $433',
          ],
        },
      },
      {
        solve: {
          title: 'Does the income pass?',
          prompt: 'An applicant earns $22 an hour, 40 hours a week, 52 weeks a year. What is the gross monthly income, to the nearest dollar? The rent is $1,250.',
          answer: 3813,
          tolerance: 1,
          unit: 'dollars a month',
          hints: [
            'Yearly pay: $22 × 40 × 52 = $45,760.',
            'Divide the yearly pay by 12 months. Rent needs 3 × $1,250 = $3,750.',
          ],
          solution: '22 × 40 × 52 = $45,760 a year. 45,760 ÷ 12 = $3,813 a month. The need is 3 × 1,250 = $3,750, so the applicant passes.',
          after: 'He passes by about $63 a month. The test is the test, so he is in.',
        },
      },
      { say: 'Criminal history needs care. Federal guidance warns that a blanket ban can discriminate in effect, since records fall unevenly across groups.' },
      { say: 'An arrest alone proves nothing. A fair policy weighs the offense and how long ago. Many states and cities set their own limits.' },
      {
        lab: {
          title: 'Three files at the leasing desk',
          at: 1,
          intro: 'Rosa has three applications for the same one-bedroom at $1,300. The written criteria are posted. Let’s run them, one by one.',
          steps: [
            {
              do: 'Read the posted criteria',
              see: 'Income at least 3× the rent ($3,900). No eviction judgment in the last 7 years. No unpaid balance owed to a past landlord. Valid photo ID.',
            },
            {
              do: 'Check Dana’s file',
              ask: 'Dana earns $4,100 a month, has no evictions and no unpaid debts. What is the result?',
              replies: ['Deny: her income is too close', 'She meets every criterion: approve', 'Ask for a larger deposit'],
              right: 1,
              why: 'Income $4,100 is above $3,900, and the other two criteria are met. The result is yes, because the policy says so.',
            },
            {
              do: 'Check Marcus’s file',
              ask: 'Marcus earns $3,300 a month. He is friendly, and Rosa likes him. What does Rosa do?',
              replies: [
                'Apply the criteria the same: he is short, so follow the policy',
                'Approve him, because he seems responsible',
                'Ask him questions about his family',
              ],
              right: 0,
              why: 'Liking someone is not a criterion. If the policy offers a co-signer or a larger deposit, it must offer it to everyone, not only to people Rosa likes.',
            },
            {
              do: 'Check Priya’s file',
              see: 'Priya’s credit report from the screening company shows $2,400 owed to a former landlord. That fails the criterion. Rosa must send her an adverse action notice.',
            },
            {
              do: 'Read the notice’s contents',
              ask: 'What must an adverse action notice say?',
              replies: [
                'Only the word “denied”',
                'A list of her debts and her old landlord’s address',
                'Which screening company reported it, and her right to a free copy and to dispute it',
              ],
              right: 2,
              why: 'Under the Fair Credit Reporting Act the notice names the reporting company and says it did not make the decision. It also tells her she can get a free copy within 60 days and dispute errors.',
            },
          ],
          record: 'In your own words: why is “same criteria, in writing” the best protection for a manager?',
          after: 'Same rules, written first, applied to all. That is how you can say no and sleep well.',
        },
      },
      { say: 'An adverse action notice is required when a denial, or even a higher deposit, rests in part on a consumer report. Keep a copy in the file.' },
      { say: 'Some states and cities add rules, such as barring refusal of housing vouchers or limiting the history you may weigh. Check local rules too.' },
      {
        check: {
          ask: 'A manager approves an applicant with a lower deposit because “she reminds me of my niece.” What is the risk?',
          replies: [
            'None, it helps the applicant',
            'Unequal treatment that others could claim is discrimination',
            'Only a tax issue',
            'The credit company will complain',
          ],
          right: 1,
          why: 'Different terms for different people, without a written reason, is how discrimination claims start. Favorable treatment for one is unfavorable treatment for the rest.',
        },
      },
      { pause: 'Any questions on showings, criteria or the notice?' },
      {
        note: {
          prompt: 'In your own words: write the three screening criteria you would post for a $1,400 one-bedroom.',
          example: 'Income at least $4,200 gross a month, no eviction judgment in the last 7 years, no unpaid balance owed to a past landlord.',
        },
      },
    ],
    recap: [
      'Give every prospect the same tour and words. Describe the home, not the neighbors.',
      'Write the criteria before the first applicant, and apply them alike to everyone.',
      'The common income test is gross monthly income of three times the rent.',
      'Denying or charging more based on a credit report needs an adverse action notice.',
    ],
    words: [
      { term: 'steering', means: 'guiding people toward or away from a home or area based on who they are' },
      { term: 'screening criteria', means: 'the written standards every applicant must meet: income, credit, history' },
      { term: 'gross income', means: 'pay before taxes and deductions' },
      { term: 'adverse action notice', means: 'the notice owed when a consumer report leads to a denial or worse terms' },
      { term: 'co-signer', means: 'a person who promises to pay if the resident does not, if the policy allows one' },
    ],
    homework: {
      deed: 'Write a one-page screening policy for a rental of your choice',
      how: 'Pick a rent, then write a one-page policy: the income multiple, credit and rental-history standards, how you handle applications in order, and what notice you send on a denial. Then have someone check it: does any line depend on who the applicant is rather than what they can show?',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'pm201-4',
    title: 'The lease, move-in day and renewals',
    minutes: 14,
    goals: [
      'Name the parts of a lease and walk a resident through them',
      'Prorate first-month rent and run a move-in inspection',
      'Plan a renewal, and see why keeping a resident costs less than losing one',
    ],
    steps: [
      {
        say: 'The lease is the heart of the whole business. If you can explain it plainly to a nervous first-time renter, you can manage anything.',
        board: {
          title: 'Lease, Move-In and Renewal',
          lines: [
            'What a lease says',
            'Disclosures and the move-in inspection',
            'Prorating the first month',
            'Renewals, and why keeping beats replacing',
          ],
        },
      },
      { say: 'A lease is a contract: use of the home for rent. In most states, a lease of more than a year must be in writing.' },
      {
        say: 'A fixed-term lease runs a set time, such as twelve months. A month-to-month tenancy renews itself each month and can be ended with proper notice.',
        board: {
          title: 'The parts of a lease',
          lines: [
            'Parties and the home, with every adult named',
            'Term, rent, due date and how to pay',
            'Late fee, set by your state’s rules',
            'Deposit, utilities, occupants, pets, parking',
            'Entry notice, repairs and ending the lease',
          ],
        },
      },
      { say: 'Walk the resident through it. Do not hand over twelve pages and a pen. Cover rent, late fees, repairs, entry, and how to end the lease.' },
      { say: 'Late fees must follow your state’s rules, and many states cap them or require a grace period. Never invent a fee the lease does not say.' },
      {
        check: {
          ask: 'A resident asks, “What if I need to leave early?” What is the best response?',
          replies: [
            '“You won’t need to.”',
            '“We’ll sort it out then.”',
            'Show the lease’s early-termination terms and explain them',
            '“It’s not in the lease, but I’ll be flexible.”',
          ],
          right: 2,
          why: 'Both sides are protected only by what is written and explained. Promises made outside the lease cause fights later.',
        },
      },
      { say: 'Disclosures come with the lease. For homes built before 1978, federal law requires a lead-based paint disclosure. Your state may add more.' },
      {
        say: 'Move-in day starts with the condition report. Walk every room with the resident and note what is already scratched, stained or broken.',
        board: {
          title: 'Move-in checklist',
          lines: [
            'Walk each room together, photo what is worn',
            'Test smoke alarms and note the date on each',
            'Test the faucets, toilets, stove and locks',
            'Resident and manager both sign and date it',
            'Keys signed for, locks rekeyed since last tenant',
          ],
        },
      },
      {
        lab: {
          title: 'The move-in walkthrough',
          at: 2,
          intro: 'Come into the model unit. Hector and I will do a move-in walkthrough the way you would with a new resident.',
          steps: [
            {
              do: 'Test the smoke alarm',
              see: 'You press the button and it shrieks. Hector turns the alarm over: the date printed on its back is eleven years old. Alarms are replaced ten years after that date, so this one is overdue.',
            },
            {
              do: 'Look at the carpet',
              see: 'A light brown stain near the window, about the size of a hand. It was there before this resident, so the report must say so.',
            },
            {
              do: 'Write it down',
              ask: 'How should the stain go into the move-in report?',
              replies: [
                'Leave it out, it will clean up',
                'Mention it out loud only',
                'Describe it and photograph it, dated and signed by both',
              ],
              right: 2,
              why: 'At move-out, the report and photos show what was already there. Without them, the owner has no proof and the resident may be charged unfairly.',
            },
            {
              do: 'Run the dishwasher',
              see: 'The dishwasher hums and never fills. It is a repair, not damage by this resident.',
            },
            {
              do: 'Decide what to do about it',
              ask: 'The dishwasher is broken before move-in. What is the right step?',
              replies: [
                'Note it on the report and open a work order today',
                'Tell the resident it came that way, nothing more',
                'Wait to see if they complain',
              ],
              right: 0,
              why: 'Record it so no one blames the resident later, and fix it fast. A repair promised on move-in day sets the tone for the whole tenancy.',
            },
          ],
          record: 'In your own words: why do the condition report and photos protect both the resident and the owner?',
          after: 'Evidence on day one means no arguments on the last day.',
        },
      },
      { say: 'Most people move in mid-month, so the first month’s rent is prorated: the daily rent times the days they actually have the home.' },
      {
        say: 'Daily rent is the monthly rent divided by the days in that month. Move in on the 11th of a 30-day month and you have 20 days.',
        board: {
          title: 'Proration',
          lines: [
            'Rent $1,500, a 30-day month, move in on the 11th',
            'Days with the home: 11 through 30 = 20 days',
            'Daily rent: $1,500 ÷ 30 = $50',
            'First month: 20 × $50 = $1,000',
          ],
        },
      },
      {
        solve: {
          title: 'The first month, prorated',
          prompt: 'The rent is $1,800 and the month has 30 days. A resident moves in on the 16th, so they have the home for 15 days. What is the prorated rent?',
          answer: 900,
          tolerance: 0.5,
          unit: 'dollars',
          hints: [
            'Daily rent: $1,800 ÷ 30 = $60.',
            'Multiply $60 by 15 days.',
          ],
          solution: 'Daily rent = 1,800 ÷ 30 = $60. Days = 15 (the 16th through the 30th). 60 × 15 = $900.',
          after: 'The deposit comes on top of that, if your state’s rules and the lease allow it.',
        },
      },
      { say: 'Renewals begin early. About 90 days before a lease ends, check the market rent and decide what you will offer. Do not wait for a notice from them.' },
      { say: 'Offer choices: a 12-month renewal at a fair rent, or month-to-month at a bit more. Give notice of any increase as your state requires.' },
      {
        say: 'Why work so hard to keep someone? Look at what a turnover costs: an empty month, the cleaning and paint, and the marketing.',
        board: {
          title: 'Cost of losing a resident',
          lines: [
            'Vacant one month: $1,500 lost',
            'Cleaning, paint, repairs: $900',
            'Advertising and leasing time: $300',
            'Turn total: $2,700',
            'A 3% raise on $1,500 earns only $540 a year',
          ],
        },
      },
      {
        solve: {
          title: 'Paying back a turnover',
          prompt: 'A turnover costs $2,700. Raising a $1,500 rent by 3% earns $540 more over twelve months. If one raise drives a resident out, how many years of that extra $540 does it take to pay back the turnover?',
          answer: 5,
          tolerance: 0.05,
          unit: 'years',
          hints: [
            'Years to pay back = turnover cost ÷ extra rent earned each year.',
            'Divide 2,700 by 540.',
          ],
          solution: 'The turnover costs $2,700 and the raise earns $540 a year. 2,700 ÷ 540 = 5 years. One avoidable move-out wipes out five years of that raise.',
          after: 'Keep a good resident at a fair rent. A modest raise is not worth a move-out.',
        },
      },
      {
        check: {
          ask: 'A reliable resident’s lease ends in 90 days. Comps now rent $120 above her rent. What is the best move?',
          replies: [
            'Raise it the full $120 and say nothing else',
            'Offer a renewal with a modest increase, and explain it',
            'Say nothing and let it go month-to-month',
            'Ignore her and market the unit',
          ],
          right: 1,
          why: 'A fair, explained increase keeps her, and the owner gets more than the old rent. Silence or an overnight jump invites a move-out you can avoid.',
        },
      },
      { pause: 'Questions on the lease, move-in or renewals?' },
      {
        explain: {
          ask: 'Explain to a new resident the four most important things in their lease, and why you cover them aloud.',
          look: ['rent', 'late', 'repair', 'entry', 'end', 'deposit'],
          model: 'Rent: how much, when due and how to pay, and what a late fee is. Repairs: how to ask and what we promise. Entry: our notice before we come in. Ending: how to give notice. We go over it aloud so nothing in writing is a surprise.',
        },
      },
    ],
    recap: [
      'A lease names the parties, home, term, rent, fees, deposit, rules, entry and how to end it. Walk the resident through it.',
      'Move-in: disclosures, a signed condition report with photos, and working alarms and locks.',
      'First-month rent is the daily rent times the days of occupancy.',
      'Start renewals about 90 days out. A turn costs far more than a fair, explained increase.',
    ],
    words: [
      { term: 'lease', means: 'a contract that gives a resident the right to live in a home for rent' },
      { term: 'month-to-month', means: 'a tenancy that renews each month and ends with proper notice' },
      { term: 'proration', means: 'charging only for the days a resident actually has the home' },
      { term: 'condition report', means: 'the signed record of a home’s state at move-in or move-out' },
      { term: 'turnover (a turn)', means: 'getting a home ready for a new resident after one leaves' },
      { term: 'disclosure', means: 'information the law or lease requires you to give a resident' },
    ],
    homework: {
      deed: 'Do a mock move-in report on your own room or apartment',
      how: 'Walk your own home as if you had just moved in. Test each alarm and note its date. Photograph the wear on each wall, floor and appliance. Write a one-page condition report with dates, and sign it. Then read a real lease’s table of contents and match it to the parts we named.',
    },
  },
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'pm201-5',
    title: 'Pricing practice: adjusting comps and weighing a cut',
    minutes: 13,
    goals: [
      'Adjust comparable rents for real differences and settle on one rent',
      'Work out whether a price cut pays for itself in vacant days saved',
      'Read a listing’s numbers to find what is keeping a home empty',
    ],
    steps: [
      {
        say: 'Welcome back. In unit one you priced a home from comps. Today the comps do not match your home, which is how it goes in real life.',
        board: {
          title: 'Pricing Practice',
          lines: [
            'Adjusting a comp for each difference',
            'Averaging the adjusted rents',
            'Price cut or wait: the break-even',
            'Reading a stalled listing’s numbers',
          ],
        },
      },
      { say: 'An adjustment is a dollar amount that makes a comp look like your home. If your home is better in some way, add. If it is worse, subtract.' },
      {
        say: 'The comp’s rent changes. Your unit’s does not. Copy this example and notice which way each sign points.',
        board: {
          title: 'Adjusting one comp',
          lines: [
            'Comp rents for $1,500 and has a garage',
            'Our unit has no garage: −$100',
            'Our unit has an updated kitchen, the comp does not: +$75',
            'Adjusted comp: $1,500 − $100 + $75 = $1,475',
          ],
        },
      },
      { say: 'Where does “$100 for a garage” come from? From pairs. Find two near-identical units, one with a garage and one without, and the gap is your number.' },
      { say: 'Use leased rents, not asking prices, and note each comp’s date. A rent signed last week tells you more than one signed last year.' },
      { say: 'Keep adjustments few and small. If they pile up to a couple hundred dollars, the comp is a poor match. Find a better one instead of fixing a bad one.' },
      {
        check: {
          ask: 'The comp has a balcony and in-unit laundry. Your unit has the balcony but only laundry hookups. How do you adjust the comp?',
          replies: ['Add for laundry', 'Subtract for the balcony', 'Subtract for the laundry', 'No adjustment at all'],
          right: 2,
          why: 'The comp has something yours lacks, so the comp is worth more than your unit. You subtract the laundry’s value from the comp. The shared balcony needs no adjustment.',
        },
      },
      {
        solve: {
          title: 'Three adjusted comps',
          prompt: 'Comp A $1,480 has a garage you lack (−$90). Comp B $1,390 lacks in-unit laundry you have (+$60). Comp C $1,450 has an older kitchen (+$40) and a pool you lack (−$30). Average the three adjusted rents.',
          answer: 1433.33,
          tolerance: 1,
          unit: 'dollars a month',
          hints: [
            'Adjust each one first: A is 1,480 − 90, B is 1,390 + 60, C is 1,450 + 40 − 30.',
            'The adjusted rents are $1,390, $1,450 and $1,460. Add them and divide by 3.',
          ],
          solution: 'A: 1,480 − 90 = 1,390. B: 1,390 + 60 = 1,450. C: 1,450 + 40 − 30 = 1,460. Sum = 4,300. 4,300 ÷ 3 = $1,433.33. A listing rent of $1,425 or $1,450 would be sensible.',
          after: 'Good. You would then round to a rent people recognize, like $1,425 or $1,450.',
        },
      },
      { say: 'Never adjust for taste. “I like this view” is not a dollar amount. Adjust only for things a typical resident would pay more or less for.' },
      { say: 'Now the other half of pricing: waiting. A price cut costs money every month of the lease. A vacant day costs money too. Which costs more?' },
      {
        say: 'Compare them. Daily rent is the monthly rent divided by 30. A cut is paid for twelve months. Divide the year’s cost by the daily rent.',
        board: {
          title: 'Does a cut pay for itself?',
          lines: [
            'Rent $1,500. Daily rent = $1,500 ÷ 30 = $50',
            'Cut of $50 a month costs $50 × 12 = $600 a year',
            '$600 ÷ $50 a day = 12 days',
            'If the cut fills it 12+ days sooner, it pays',
          ],
        },
      },
      {
        solve: {
          title: 'Break-even days',
          prompt: 'Rent is $1,800, so daily rent is $60. You consider a $90 a month cut for a 12-month lease. How many days sooner must the cut fill the unit to break even?',
          answer: 18,
          tolerance: 0.5,
          unit: 'days',
          hints: [
            'The cut costs 90 × 12 dollars over the lease.',
            '$1,080 divided by the daily rent of $60.',
          ],
          solution: 'Cost of the cut: 90 × 12 = $1,080. Daily rent: 1,800 ÷ 30 = $60. 1,080 ÷ 60 = 18 days.',
          after: 'So if you think the cut brings a lease two and a half weeks sooner, it is worth doing.',
        },
      },
      {
        say: 'Do not guess why a listing is stalled. Count. The numbers at each step of the funnel tell you which part is broken.',
        board: {
          title: 'What the numbers say',
          lines: [
            'Few views: price or title, the first thing seen',
            'Views, few calls: price, photos or headline',
            'Calls, few showings: slow replies, hard to schedule',
            'Showings, no applications: condition or price',
          ],
        },
      },
      {
        lab: {
          title: 'Three stalled listings',
          at: 1,
          intro: 'Come to the leasing desk. Rosa has the numbers for three listings that are not filling. We will read them like a doctor reads a chart.',
          steps: [
            {
              do: 'Read Unit 2B’s numbers',
              ask: '2B had 420 views, 3 calls, no showings in two weeks. Where is the break?',
              replies: ['Photos, price or headline', 'The unit’s condition', 'How slowly Rosa returns calls'],
              right: 0,
              why: 'Plenty of people see it and almost none call. The problem is in what they see in the listing: the photos, the headline and the price.',
            },
            {
              do: 'Read Unit 3C’s numbers',
              ask: '3C had 14 calls, 12 showings booked, and 0 applications. What do you check first?',
              replies: ['The photos online', 'The headline', 'The unit as a visitor finds it, and its price for that condition'],
              right: 2,
              why: 'Callers like what they read and then walk away after the visit. Something in the unit, or the price for what it is, loses them at the door.',
            },
            {
              do: 'Walk 3C yourself',
              see: 'A faint cat smell near the entry, a chipped bathroom sink and a stained carpet by the window. The listing says “move-in ready.”',
            },
            {
              do: 'Decide the fix',
              ask: 'The comps say $1,450 for 3C and it is listed at $1,450. What is the best first fix?',
              replies: ['Raise the rent', 'Clean, replace the sink and carpet before more showings', 'Drop the rent by $300 and leave it as is'],
              right: 1,
              why: 'The price matches the market for a clean unit, so the unit has to match the price. A big cut would give away rent for a problem a few repairs fix.',
            },
          ],
          record: 'In your own words: which funnel step is broken when there are views but no calls, and when there are showings but no applications?',
          after: 'Count first, then fix the step that is broken, and nothing else.',
        },
      },
      { say: 'Fix one thing at a time and measure again after a week. If you change price, photos and headline together, you will not know which one worked.' },
      { say: 'One last trap. An owner says, “My mortgage is $1,900, so I need $1,900.” The market does not know his mortgage. Rent follows comps, not costs.' },
      {
        check: {
          ask: 'The owner insists on $1,900 to cover his mortgage. Comps say $1,500. What is your best advice?',
          replies: [
            'List at $1,900, since he is the client',
            'Show him the comps and list near $1,500, and talk about his costs separately',
            'List at $1,700 as a compromise',
            'Tell him to sell the building',
          ],
          right: 1,
          why: 'Your duty of care includes honest advice. Overpricing costs him vacant days. Show the comps, then let him decide with the facts in front of him.',
        },
      },
      { pause: 'Any questions on adjusting comps or the break-even before we move on?' },
      {
        note: {
          prompt: 'In your own words: how do you adjust a comp, and how do you decide whether a price cut is worth it?',
          example: 'Add to the comp where my home is better, subtract where it is worse. A cut is worth it if it fills the unit more days sooner than the cut costs in daily rent.',
        },
      },
    ],
    recap: [
      'Adjust each comp for real differences, add where your home is better, subtract where worse, and average the adjusted rents.',
      'If a comp needs big adjustments, it is a poor comp. Find another.',
      'A cut pays for itself if it saves more vacant days than its yearly cost divided by daily rent.',
      'Read the funnel to find the broken step. Rent follows the market, never the owner’s mortgage.',
    ],
    words: [
      { term: 'adjustment', means: 'a dollar amount added to or taken from a comp’s rent to account for a difference' },
      { term: 'break-even', means: 'the point where a cut’s cost equals the money saved by filling the unit sooner' },
      { term: 'daily rent', means: 'monthly rent divided by 30, the cost of one vacant day' },
      { term: 'conversion', means: 'the share of people at one step of the funnel who go on to the next' },
      { term: 'stalled listing', means: 'a vacancy that is getting views but not leases' },
    ],
    homework: {
      deed: 'Adjust three real comps and price a unit of your choice',
      how: '1. On a public rental site, pick a home type and find three similar nearby listings. 2. Write each rent, size, bedrooms and features in a table. 3. Choose a unit to price and list each comp’s differences from it. 4. Give every difference a small dollar adjustment and write why. 5. Average the adjusted rents and write one sentence on the rent you would list.',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'pm201-6',
    title: 'Screening practice: tough files and fair decisions',
    minutes: 14,
    goals: [
      'Test income for hourly, shared and irregular pay by one written rule',
      'Offer a co-signer or extra deposit option to everyone alike',
      'Write the pieces an adverse action notice must contain',
    ],
    steps: [
      {
        say: 'In unit one you screened clean files. Real files are messy: shared rent, uneven pay, no credit history. The rule is the same: same test for everyone.',
        board: {
          title: 'Screening Practice',
          lines: [
            'Income when pay is shared or irregular',
            'Credit that is thin, not bad',
            'Options offered to everyone, or no one',
            'The adverse action notice, piece by piece',
          ],
        },
      },
      { say: 'Roommates first. The policy must say whether the 3× test uses combined income or each adult’s. Decide before the first file.' },
      {
        say: 'Say the policy counts combined income. Add every applicant’s gross monthly income, then compare it to three times the rent.',
        board: {
          title: 'A shared rental',
          lines: [
            'Rent $1,450, so the test is 3 × $1,450 = $4,350',
            'Applicant A: $2,300 a month',
            'Applicant B: $2,100 a month',
            'Combined $4,400: passes by $50',
          ],
        },
      },
      {
        solve: {
          title: 'How far from the line?',
          prompt: 'The rent is $1,500 and the policy counts combined gross income at 3× rent. Applicant A earns $2,350 a month and applicant B earns $2,100. By how many dollars a month is the household short?',
          answer: 50,
          tolerance: 0.5,
          unit: 'dollars a month',
          hints: [
            'The need is 3 × 1,500 = $4,500. The household has 2,350 + 2,100.',
            'Subtract what they earn from what they need: 4,500 − 4,450.',
          ],
          solution: 'Need: 3 × 1,500 = $4,500. Have: 2,350 + 2,100 = $4,450. Short by $50 a month.',
          after: 'Short by fifty. The policy decides what happens next, not how much you like them.',
        },
      },
      { say: 'Irregular pay is next: tips, overtime, gig work. Ask for pay stubs or bank statements and average the same stretch for everyone.' },
      {
        solve: {
          title: 'Average of uneven pay',
          prompt: 'A driver’s last three months of verified pay were $3,900, $4,300 and $3,500. What is the average monthly income?',
          answer: 3900,
          tolerance: 1,
          unit: 'dollars a month',
          hints: [
            'Add the three months: 3,900 + 4,300 + 3,500.',
            'Divide the total of $11,700 by 3.',
          ],
          solution: '3,900 + 4,300 + 3,500 = 11,700. 11,700 ÷ 3 = $3,900 a month. For a $1,300 rent that exactly meets the 3× test of $3,900.',
          after: 'Exactly on the line, and the line is a pass. Write your averaging rule down once and use it for everyone.',
        },
      },
      { say: 'Benefits and housing vouchers can count as income. Some states bar turning away voucher holders. Check yours.' },
      {
        check: {
          ask: 'An applicant relies on Social Security and a housing voucher for part of her income. What is the right way to treat it?',
          replies: [
            'Ignore it, since it is not a paycheck',
            'Count verified income by the same rule, and follow your state’s income-source law',
            'Charge her a larger deposit than others',
            'Ask her to find a co-signer first',
          ],
          right: 1,
          why: 'Verified income is income. Applying a different test to some sources of income, or to a person, is unequal treatment and can be illegal in your state or city.',
        },
      },
      {
        say: 'Credit next. A thin file, meaning little history, is not a bad file. Good policies give a second path, like a year of on-time rent.',
        board: {
          title: 'A written second path',
          lines: [
            'Credit score of 620 or more, OR',
            '12 months of verified on-time rent',
            'No unpaid balance owed to a past landlord',
            'No eviction judgment in the last 7 years',
            'The same options offered to every applicant',
          ],
        },
      },
      { say: 'A co-signer or larger deposit works the same way. If the policy allows one, it allows it for everyone who falls short, never as a favor.' },
      { say: 'Be careful with “I like him” and “I don’t trust her.” A hunch is not a criterion, and a hunch is where unfair decisions begin.' },
      { say: 'Verify, do not assume. Check an employer’s phone number yourself, not only the one on the application.' },
      { say: 'Stay out of the applicant’s private life. Ask what the criteria need, income, history and ID, and nothing about family plans or beliefs.' },
      { say: 'Keep a decision log: applicant, date complete, each criterion and the result. If anyone questions a decision, the log answers.' },
      {
        lab: {
          title: 'Two files, one policy',
          at: 1,
          intro: 'Come to the leasing desk. Rosa has two files for the same $1,300 one-bedroom. The posted policy has the second path we just wrote. Run both.',
          steps: [
            {
              do: 'Read the policy',
              see: 'Income: 3× rent, $3,900 gross a month. Credit: score of 620 or more, or 12 months of verified on-time rent. No past landlord debt. No eviction judgment in 7 years.',
            },
            {
              do: 'Run Lena’s file',
              ask: 'Lena earns $4,400. She has no credit score, since she is new to the country. Her last landlord confirms 18 months of on-time rent. What is the result?',
              replies: ['Deny: no score', 'Approve: she meets the rent-history path', 'Approve only with a co-signer'],
              right: 1,
              why: 'The policy gives two paths, and she meets the second. A missing score is not a failed score. A co-signer is not required by the policy.',
            },
            {
              do: 'Run Omar’s file',
              see: 'Omar earns $4,100. His credit score is 580, and he has lived with relatives, so he has no rent history. He meets income and has no debts or evictions.',
            },
            {
              do: 'Decide Omar',
              ask: 'Which sentence in the log is correct for Omar?',
              replies: [
                'Denied: he does not meet either credit path',
                'Approved: he seems responsible',
                'Denied: he should live with relatives',
              ],
              right: 0,
              why: 'The log names the criterion he failed, not an opinion. Because the score was part of the decision, Rosa must also send an adverse action notice.',
            },
            {
              do: 'List what the notice needs',
              ask: 'Which item does the adverse action notice not need?',
              replies: [
                'The reporting company’s name, address and phone number',
                'A statement that the company did not make the decision',
                'A note about his relatives and family life',
                'His right to a free copy and to dispute errors',
              ],
              right: 2,
              why: 'It must name the company, say it did not decide, and explain his rights to a free copy within 60 days and to dispute errors. If a score was used, it gives that too.',
            },
          ],
          record: 'In your own words: why does a written second path make screening fairer?',
          after: 'Clear criteria, a log, and a notice when the report was a reason. That is a defensible file.',
        },
      },
      {
        say: 'Here is the notice in full, so you can copy the pieces. Most managers use the template their screening company supplies and fill in the blanks.',
        board: {
          title: 'Adverse action notice, piece by piece',
          lines: [
            'What happened: application denied or terms changed',
            'The reporting company: name, address, phone',
            'It did not make the decision, and cannot say why',
            'Right to a free copy within 60 days, and to dispute',
            'The score used and its range, if one was used',
          ],
        },
      },
      {
        check: {
          ask: 'A manager approves an applicant but asks for a bigger deposit because of his credit report. Is a notice needed?',
          replies: ['No, he was approved', 'No, a deposit is not a penalty', 'Only if he asks', 'Yes, worse terms based on a report need the notice'],
          right: 3,
          why: 'The notice is owed when a report leads to a denial or to worse terms, such as a bigger deposit. Approval with higher terms still counts.',
        },
      },
      { pause: 'Questions about shared income, thin files or the notice?' },
      {
        explain: {
          ask: 'Explain how you would screen an applicant whose pay changes month to month, without giving that person different treatment.',
          look: ['verified', 'average', 'written', 'same', 'everyone', 'months'],
          model: 'I ask for pay stubs or bank statements for the same number of months I ask of everyone, average them, and compare to the written income test. The rule is written down first and applied the same to every applicant.',
        },
      },
    ],
    recap: [
      'Decide in writing whether income counts combined or by adult, and test every file the same way.',
      'Average irregular pay over the same stretch for everyone, with verified proof.',
      'A thin credit file is not a bad file. A written second path and the same options for all keep screening fair.',
      'A report that causes a denial or worse terms needs an adverse action notice. Keep a decision log.',
    ],
    words: [
      { term: 'combined income', means: 'the total gross monthly income of all adults who will live in the home' },
      { term: 'verified income', means: 'income proved by pay stubs, bank statements or an employer, not just stated' },
      { term: 'thin file', means: 'a credit report with little or no history, not a bad one' },
      { term: 'decision log', means: 'a record of each applicant, each criterion and the result' },
      { term: 'source of income', means: 'where the money comes from, such as wages, benefits or a voucher' },
    ],
    homework: {
      deed: 'Test three made-up applicants against a written policy of your own',
      how: '1. Write a short screening policy for a $1,350 rental: income multiple, a credit rule with a second path, rental history, and whether income is combined. 2. Invent three applicants with different pay types, one with a thin credit file. 3. Test each and write the result in a decision log with the criterion named. 4. For one denial, list the pieces its notice needs.',
      link: 'https://www.ftc.gov/business-guidance/resources/using-consumer-reports-what-landlords-need-know',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'pm201-7',
    title: 'Lease math: proration, late fees and deposits',
    minutes: 14,
    goals: [
      'Prorate rent for partial months at move-in and move-out',
      'Separate normal wear from damage in a move-out inspection',
      'Account for a security deposit with an itemized statement',
    ],
    steps: [
      {
        say: 'Money questions fill the lease desk: what do I owe this month, and what do I get back? You will answer both with arithmetic and a paper trail.',
        board: {
          title: 'Lease Math',
          lines: [
            'Prorating partial months, in and out',
            'Late fees by the lease and the law',
            'Wear versus damage',
            'The deposit and its itemized statement',
          ],
        },
      },
      { say: 'In unit one you prorated a move-in. A move-out works the same way: daily rent times the days the resident has the home that month.' },
      {
        say: 'Use the real number of days in the month unless your lease names another method. Count the day they leave if they keep the home through it.',
        board: {
          title: 'Prorating a move-out',
          lines: [
            'Rent $1,550, a 31-day month',
            'Resident keeps the home through the 9th',
            'Days: 9. Daily rent: $1,550 ÷ 31 = $50',
            'Rent owed: 9 × $50 = $450',
          ],
        },
      },
      {
        solve: {
          title: 'The last month, prorated',
          prompt: 'The rent is $1,860 and the month has 31 days. A resident keeps the home through the 12th and then moves out. What is the rent owed for that month?',
          answer: 720,
          tolerance: 0.5,
          unit: 'dollars',
          hints: [
            'Daily rent: $1,860 ÷ 31 = $60.',
            'The resident has 12 days: 12 × $60.',
          ],
          solution: 'Daily rent = 1,860 ÷ 31 = $60. Days = 12. 12 × 60 = $720.',
          after: 'That works, as long as the lease says rent is prorated by calendar days.',
        },
      },
      { say: 'Late fees now. The lease sets the amount and start. State law may cap it, require a grace period, or limit it. Check yours.' },
      { say: 'Say your lease charges 5% of rent after a five-day grace period, and your state allows it. On $1,600, that is $80, charged once, not every day.' },
      {
        check: {
          ask: 'The lease says nothing about late fees, but the manager wants to charge $75 anyway. What is wrong?',
          replies: [
            'Nothing, since rent is late',
            'It is a fee the lease does not provide for, so it cannot be charged',
            'The fee should have been $100',
            'The fee must go to the owner’s bank account',
          ],
          right: 1,
          why: 'A fee must come from the signed lease and your state’s rules. Inventing one after the fact is an unauthorized charge that can cost you in small claims court.',
        },
      },
      { say: 'Charge late fees evenly. If you waive one for a friendly resident, you have to be ready to waive it for anyone in the same spot.' },
      { say: 'Next the deposit. It belongs to the resident until the manager has a lawful reason to keep part of it. Rules differ by state, so learn yours.' },
      {
        say: 'State law usually sets the maximum, where it is held, and a deadline for returning it with an itemized statement. The deadline is often a few weeks.',
        board: {
          title: 'The deposit, by your state’s rules',
          lines: [
            'Cap: some states limit it to one or two months’ rent',
            'Where: held in trust, sometimes earning interest',
            'Deadline to return it, often a few weeks',
            'Itemized statement of every deduction',
            'Normal wear and tear is never charged',
          ],
        },
      },
      { say: 'Deposit money is not the owner’s spending money. It sits in trust, and every dollar you keep has to be explained on paper.' },
      { say: 'Normal wear and tear is what happens from ordinary living: faded paint, small nail holes, carpet worn down in a hallway. Damage is more than that.' },
      {
        say: 'When a damaged item had a life, charge only its remaining value. A common method uses the item’s age against its expected life.',
        board: {
          title: 'Charging for damage',
          lines: [
            'Carpet cost $1,000 and lasts about 10 years',
            'It is 4 years old and ruined by a spill',
            'Remaining life: 6 of 10 years = 60%',
            'Charge: 60% × $1,000 = $600, not $1,000',
          ],
        },
      },
      {
        lab: {
          title: 'The move-out walkthrough',
          at: 2,
          intro: 'Come into the model unit. A resident has just moved out, and Hector and I have the move-in report in hand. Let’s sort wear from damage.',
          steps: [
            {
              do: 'Compare the walls to the move-in report',
              see: 'The paint has faded a little by the window, and there are six small nail holes where pictures hung. The report from three years ago shows clean walls.',
            },
            {
              do: 'Judge the walls',
              ask: 'The faded paint and nail holes: normal wear or damage?',
              replies: ['Damage, charge repainting', 'Normal wear, no charge', 'Charge half'],
              right: 1,
              why: 'Fading and picture-hanging holes come from ordinary living after three years. The deposit cannot pay for repainting that normal use would have required anyway.',
            },
            {
              do: 'Look at the kitchen counter',
              see: 'A black scorch ring about the size of a pot, burned into the laminate. The move-in photos show an unmarked counter.',
            },
            {
              do: 'Judge the counter',
              ask: 'The scorched counter: what should the manager do?',
              replies: [
                'Ignore it',
                'Photograph it, get a quote, and itemize it as damage, adjusted for age',
                'Charge the resident for a new kitchen',
              ],
              right: 1,
              why: 'It was not there at move-in, so it is damage. The charge is the repair cost, scaled for age and backed by photos and a quote.',
            },
            {
              do: 'Check the oven',
              ask: 'The oven is grimy with burned-on grease. The lease says the resident must leave it clean. What now?',
              replies: [
                'Itemize a reasonable cleaning charge, with a receipt or the going rate',
                'Say nothing',
                'Charge $500 as a penalty',
              ],
              right: 0,
              why: 'Cleaning beyond normal is a fair charge when the lease requires it. Charge the real cost, not a penalty.',
            },
          ],
          record: 'In your own words: how do you decide whether a mark on a wall or counter is wear or damage?',
          after: 'Compare to the move-in report, ask the age, charge the cost. Never charge a penalty.',
        },
      },
      {
        say: 'Now the statement. A deposit of $1,500 with unpaid rent of $350, damaged carpet charged at $600 and cleaning of $120 leaves a refund. Watch the order.',
        board: {
          title: 'The itemized statement',
          lines: [
            'Deposit held: $1,500',
            'Unpaid rent: −$350',
            'Carpet (60% of $1,000): −$600',
            'Extra cleaning: −$120',
            'Refund: $1,500 − $1,070 = $430',
          ],
        },
      },
      {
        solve: {
          title: 'The deposit refund',
          prompt: 'A $1,200 deposit. Deductions: unpaid rent $250, a ruined door repaired for $180, cleaning beyond normal $90. Faded paint is normal wear and is not charged. How much is refunded?',
          answer: 680,
          tolerance: 0.5,
          unit: 'dollars',
          hints: [
            'Add only the real deductions: 250 + 180 + 90.',
            'Subtract the total of $520 from the $1,200 held.',
          ],
          solution: 'Deductions: 250 + 180 + 90 = $520. The faded paint is wear and is left out. Refund: 1,200 − 520 = $680.',
          after: 'Send it with the itemized statement, receipts and photos, inside your state’s deadline.',
        },
      },
      {
        check: {
          ask: 'A resident leaves a forwarding address. The deposit statement is due in your state in 21 days. When should it be mailed?',
          replies: [
            'After the owner approves it, whenever that is',
            'Within the deadline, with deductions itemized',
            'When the next resident moves in',
            'Only if the resident asks',
          ],
          right: 1,
          why: 'Missing the deadline can cost the owner the right to keep any deduction, and some states add penalties. Mail it on time with the itemization.',
        },
      },
      { pause: 'Any questions on proration, late fees or the deposit?' },
      {
        note: {
          prompt: 'In your own words: what is the difference between normal wear and damage, and why does it matter for the deposit?',
          example: 'Wear is what ordinary living does over time and is never charged. Damage is more than that, and the charge is the remaining value or repair cost, itemized.',
        },
      },
    ],
    recap: [
      'Prorate a partial month as daily rent times the days the resident has the home, in or out.',
      'A late fee must come from the lease and fit your state’s limits. Never invent one.',
      'Normal wear and tear is never charged. Damage is charged at repair cost or remaining value, with photos and a quote.',
      'Return the deposit with an itemized statement inside your state’s deadline.',
    ],
    words: [
      { term: 'grace period', means: 'days after the due date before a late fee can be charged' },
      { term: 'normal wear and tear', means: 'the gradual aging that comes from ordinary living' },
      { term: 'itemized statement', means: 'a list of every deduction from a deposit, with its amount and reason' },
      { term: 'move-out inspection', means: 'a walkthrough that compares the home to its move-in report' },
      { term: 'security deposit', means: 'money held for the resident to cover unpaid rent or damage beyond wear' },
    ],
    homework: {
      deed: 'Write a mock itemized deposit statement from your own home’s photos',
      how: '1. Take dated photos of six spots in your home: a wall, a floor, a counter, a bath fixture, an appliance, a window. 2. Imagine a $1,400 deposit and label each spot wear or damage with a reason. 3. Invent a repair cost for any damage and adjust it for age. 4. Write the statement with each deduction and the refund. 5. Look up your state’s deposit deadline and note it at the top.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'pm201-8',
    title: 'Leasing numbers: the rent roll, occupancy and renewals',
    minutes: 13,
    goals: [
      'Read a rent roll and work out occupancy and vacancy loss',
      'Measure the funnel and the renewal rate',
      'Plan lease end dates so they do not all fall at once',
    ],
    steps: [
      {
        say: 'A manager lives by a few numbers. They tell you whether the building is healthy before anyone complains. Today we read them off one page.',
        board: {
          title: 'Leasing Numbers',
          lines: [
            'The rent roll: one line per unit',
            'Occupancy and vacancy loss',
            'The funnel and its conversion rates',
            'Renewal rate and lease expirations',
          ],
        },
      },
      { say: 'The rent roll is a table, kept in a spreadsheet or in property software, with one row for every unit.' },
      { say: 'It is the first thing an owner asks for and the first thing a buyer or lender reads. Keep it current every single day.' },
      {
        say: 'Copy these columns. Software like AppFolio, Buildium or Yardi builds this report for you, but you should be able to read it by eye.',
        board: {
          title: 'A rent roll',
          lines: [
            'Unit and size: 2B, 2 bed',
            'Resident and lease dates',
            'Monthly rent and any concession',
            'Status: occupied, vacant, on notice',
            'Balance owed today',
          ],
        },
      },
      {
        say: 'Physical occupancy is the share of units with a resident living there. A unit on notice is still occupied until the resident leaves.',
        board: {
          title: 'The three formulas',
          lines: [
            'Occupancy = occupied units ÷ total units',
            'Vacancy loss = rent of vacant units × time empty',
            'Conversion = a step ÷ the step before it',
            'Renewal rate = renewals ÷ leases expiring',
          ],
        },
      },
      {
        solve: {
          title: 'Occupancy',
          prompt: 'A building has 40 units. Three are vacant. Two more are on notice, so they are still occupied today. What is the occupancy, as a percent?',
          answer: 92.5,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'Occupied units today: 40 minus the 3 vacant ones. The ones on notice still count.',
            '37 ÷ 40 = 0.925.',
          ],
          solution: 'Vacant: 3. Occupied: 40 − 3 = 37. Occupancy = 37 ÷ 40 = 0.925 = 92.5%.',
          after: 'The two on notice will turn vacant soon, so you start marketing those today.',
        },
      },
      { say: 'One number alone can mislead. Occupancy of 95% sounds fine until you learn the five percent has sat empty for four months.' },
      { say: 'Now money. The rent a vacant unit would have paid is vacancy loss. Add up the market rent of each vacant unit for the time it sat empty.' },
      {
        solve: {
          title: 'Vacancy loss for a month',
          prompt: 'Three units sat vacant for the whole month. Their rents would have been $1,350, $1,400 and $1,450. What was the vacancy loss for the month?',
          answer: 4200,
          tolerance: 1,
          unit: 'dollars',
          hints: [
            'Add the three rents together.',
            '1,350 + 1,400 + 1,450.',
          ],
          solution: '1,350 + 1,400 + 1,450 = $4,200 of rent not earned that month.',
          after: 'Put that number next to your fee. It shows the owner why speed matters.',
        },
      },
      {
        check: {
          ask: 'A rent roll shows 50 units, 4 vacant and 3 on notice. Which statement is correct today?',
          replies: [
            'Occupancy is 86%, since the 3 on notice are gone',
            'Occupancy is 92%, and the 3 on notice need marketing started',
            'Occupancy is 100%',
            'Nothing can be said without the rents',
          ],
          right: 1,
          why: 'Forty-six of fifty are occupied today: 92%. The three on notice are still living there, but they will be vacancies soon, so you start now.',
        },
      },
      {
        say: 'The funnel, again, with numbers. Each step has a conversion rate: the share of the previous step that moves on. Divide the later by the earlier.',
        board: {
          title: 'A month’s funnel',
          lines: [
            '50 leads, 20 showings: 20 ÷ 50 = 40%',
            '20 showings, 8 applications: 8 ÷ 20 = 40%',
            '8 applications, 5 leases: 5 ÷ 8 = 62.5%',
            'Weakest link: where the rate is lowest',
          ],
        },
      },
      { say: 'Lease expirations should be spread over the year, a few a month. The calendar of end dates is one of your biggest tools.' },
      { say: 'Renewals are the cheapest leases you will ever sign. The renewal rate is the share of expiring leases that renew.' },
      { say: 'Every renewal skips the vacancy, the cleaning, the ads and the screening. That is why the next problem uses a turn cost.' },
      {
        solve: {
          title: 'Renewals and the cost of the rest',
          prompt: 'Twenty leases expire this year. Thirteen residents renew. Each one who leaves costs a turn of $2,700. What is the total turn cost of the ones who left?',
          answer: 18900,
          tolerance: 1,
          unit: 'dollars',
          hints: [
            'Seven residents left: 20 − 13.',
            '7 × $2,700.',
          ],
          solution: '20 − 13 = 7 residents left. 7 × 2,700 = $18,900. The renewal rate was 13 ÷ 20 = 65%.',
          after: 'Raise it by two or three residents and you save five or eight thousand dollars.',
        },
      },
      {
        check: {
          ask: 'Twenty-five leases expire this year and 20 renew. What is the renewal rate?',
          replies: ['20%', '80%', '25%', '5%'],
          right: 1,
          why: 'Renewal rate is renewals divided by leases that came up: 20 ÷ 25 = 0.80, or 80%. Dividing by the five who left gives a meaningless number.',
        },
      },
      {
        say: 'Last, the calendar. If every lease ends in January, you will be leasing in the slowest month, with everyone looking at once. Stagger the end dates.',
        board: {
          title: 'Staggering lease ends',
          lines: [
            'Count the leases ending in each month',
            'Three or more in one month is a pile-up',
            'Offer renewals of 8, 10, 14 or 15 months',
            'Aim to renew into spring and summer',
          ],
        },
      },
      {
        lab: {
          title: 'Reading Rosa’s monthly numbers',
          at: 1,
          intro: 'Come to the leasing desk. Rosa has her month’s numbers on a sheet, and the owner wants to know what to fix. Let’s read them together.',
          steps: [
            {
              do: 'Read the funnel',
              see: 'Last month: 80 leads, 30 showings, 6 applications, 5 leases. Lead to showing is 37.5%, showing to application is 20%, and application to lease is 83%.',
            },
            {
              do: 'Find the weak step',
              ask: 'Which step is weakest?',
              replies: ['Leads to showings', 'Showings to applications', 'Applications to leases'],
              right: 1,
              why: 'Only one in five showings turns into an application. That points at the unit, the price or the visit, not at the listing.',
            },
            {
              do: 'Read the expirations',
              see: 'Leases ending by month: January 9, February 2, March 2, April 1, May 2, June 1, July 1, and one in each remaining month. Nine leases end in January.',
            },
            {
              do: 'Judge the calendar',
              ask: 'What is the manager’s concern about nine January expirations?',
              replies: [
                'Nothing, since leases always end in January',
                'Too many vacancies in the slow season; offer renewals of different lengths',
                'The rent roll will be too long',
              ],
              right: 1,
              why: 'Offering renewals of 8, 10 or 14 months moves expirations to better months. A winter pile-up means a long vacancy and a poor rent.',
            },
            {
              do: 'Choose one thing to fix first',
              ask: 'The owner has time to fix one thing this month. What do you pick?',
              replies: [
                'Showing-to-application, by walking units and improving what visitors see',
                'Buying more advertising',
                'Raising rents on everyone',
              ],
              right: 0,
              why: 'More leads into a leaky step only wastes them. Fix the weakest conversion first, then measure again next month.',
            },
          ],
          record: 'In your own words: what are the three numbers you would check first each month and why?',
          after: 'Occupancy, conversion and renewals. If you read those three honestly, you will see trouble early.',
        },
      },
      { pause: 'Any questions about the rent roll, occupancy or the funnel?' },
      {
        note: {
          prompt: 'In your own words: how do you work out occupancy, the renewal rate, and one funnel conversion rate?',
          example: 'Occupancy is occupied units over total units. Renewal rate is renewals over expiring leases. A conversion rate is a step divided by the step before it.',
        },
      },
    ],
    recap: [
      'A rent roll lists every unit with resident, lease dates, rent, status and balance. Learn to read one by eye.',
      'Occupancy is occupied units over all units. A unit on notice still counts as occupied until it empties.',
      'Divide each funnel step by the one before it, and fix the weakest rate first.',
      'Track the renewal rate and stagger lease end dates so they do not all fall in a slow season.',
    ],
    words: [
      { term: 'rent roll', means: 'a table of every unit with its resident, lease dates, rent and status' },
      { term: 'occupancy', means: 'the share of units that have a resident living in them' },
      { term: 'vacancy loss', means: 'rent a vacant unit would have paid, not earned' },
      { term: 'conversion rate', means: 'the share of one funnel step that moves on to the next' },
      { term: 'renewal rate', means: 'renewed leases divided by leases that came up for renewal' },
      { term: 'on notice', means: 'a resident who has told you they will leave, but still lives in the unit' },
    ],
    homework: {
      deed: 'Build a ten-unit rent roll in a spreadsheet and compute five numbers',
      how: '1. Open Google Sheets or Excel. 2. Make columns for unit, resident (use made-up initials), rent, lease end, status. 3. Fill ten units with different rents, two vacant and one on notice. 4. Add formulas for occupancy, monthly vacancy loss and total rent billed. 5. Add a count of leases ending in each month, and mark any month with three or more. Save the file.',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'pm201-9',
    title: 'Taking on an owner: documents, walk-through, first month',
    minutes: 14,
    goals: [
      'List the documents a manager collects before taking over a building',
      'Walk a building and rank what you find, safety first',
      'Write the first-week email that tells an owner what you found',
    ],
    steps: [
      {
        say: 'Now we go to work. Unit three is how managers do the job today, one real case at a time. Our first case is the day a new owner calls.',
        board: {
          title: 'On the Job: Taking On an Owner',
          lines: [
            'The first call, and what to ask',
            'Documents to collect before you start',
            'The walk-through, safety first',
            'The first-30-days plan and the email',
          ],
        },
      },
      { say: 'Ms. Delgado inherited a six-unit building from her aunt. It was built in 1965. She lives two states away and has never been a landlord. She calls you.' },
      { say: 'Your first call is questions, not promises. What does she want: steady income, or a sale in a few years? Who lives there? What is broken?' },
      {
        say: 'Before you touch anything, collect the paper. Copy this list. Every item answers a question you will be asked within a month.',
        board: {
          title: 'Takeover documents',
          lines: [
            'Signed management agreement',
            'Proof of ownership, and her tax form W-9',
            'Insurance certificate for the building',
            'Current leases and the rent roll',
            'Deposits held, and where, plus vendor contracts',
          ],
        },
      },
      { say: 'Deposits deserve a sentence. They belong to the residents. Write down who holds them. Your state’s rules decide where they go.' },
      { say: 'Keep your own copies of everything. A folder per building, on paper or in software, so any answer is one click away.' },
      { say: 'Licensing too. In most states you need a real estate license, or to work under a broker who has one. Check your state’s rule before you sign anything.' },
      {
        check: {
          ask: 'You want to know what each resident pays and when each lease ends. Which two documents tell you?',
          replies: ['The deed and the tax bill', 'The insurance certificate', 'The leases and the rent roll', 'The vendor contracts'],
          right: 2,
          why: 'Leases are the signed promises, and the rent roll lists them side by side. If the two disagree, the signed lease governs, and you fix the roll.',
        },
      },
      {
        say: 'Then the walk-through. Visit every unit with notice, plus the roof, basement and yard. Photograph everything with the date, and rank what you find.',
        board: {
          title: 'The walk-through',
          lines: [
            'Smoke alarms: date on the back, test each one',
            'Exits, stairs, rails and lights',
            'Water heater, panel, roof, drains',
            'Peeling paint in a pre-1978 building: lead risk',
            'Photograph, date, and rank: safety, then the rest',
          ],
        },
      },
      { say: 'Rank by risk to people, then risk to the building, then looks. A dead smoke alarm outranks a stained ceiling. A stained ceiling outranks faded paint.' },
      {
        lab: {
          title: 'The takeover walk-through',
          at: 0,
          intro: 'Come to the demonstration table. I have the takeover file for Ms. Delgado’s building laid out. We will check it against what we found on site.',
          steps: [
            {
              do: 'Compare the rent roll to the leases',
              ask: 'The rent roll says Unit 3 pays $1,250. The signed lease says $1,200. What should the manager do?',
              replies: [
                'Collect $1,250, since the roll is newer',
                'Flag it to the owner, collect the lease amount, and correct the roll',
                'Say nothing',
              ],
              right: 1,
              why: 'The signed lease is the contract. Raising rent without proper notice is not allowed, so collect what the lease says, tell the owner, and fix the roll.',
            },
            {
              do: 'Turn over the hallway smoke alarm',
              see: 'The date on its back is 2011. A smoke alarm should be replaced ten years after that date. Two more alarms in the building have no date at all.',
            },
            {
              do: 'Look at the hallway ceiling',
              see: 'Paint peels in curls near the stairs. The building is from 1965, so old paint may contain lead. Do not scrape or sand it yourself. Certified contractors work on it.',
            },
            {
              do: 'Rank the three findings',
              ask: 'Alarms past ten years, peeling paint in a 1965 stairwell, and a loose cabinet door. What is first?',
              replies: [
                'The cabinet door, the easiest fix',
                'The alarms, then the paint with a certified contractor, then the cabinet',
                'The paint, scraped today',
              ],
              right: 1,
              why: 'Fire safety comes first and the fix is cheap. Lead paint needs trained people, not a quick scrape. The cabinet is last.',
            },
            {
              do: 'Check the water heater',
              see: 'A tank heater with a slow drip at its base and a tag dated twelve years ago. A drip at the base means it is nearly done.',
            },
          ],
          record: 'In your own words: how do you decide which finding comes first on a takeover walk-through?',
          after: 'Risk to people first, then to the building, then looks. Your list should read in that order.',
        },
      },
      {
        say: 'Now a plan for the first thirty days. Owners relax when they can see the next month on one page.',
        board: {
          title: 'The first 30 days',
          lines: [
            'Days 1–3: sign the agreement, open the trust account',
            'Week 1: notify residents in writing, collect keys',
            'Week 2: walk every unit and photograph',
            'Week 3: repair plan with prices and priorities',
            'Day 30: your first owner report',
          ],
        },
      },
      { say: 'Tell residents in writing who you are, where to pay, how to ask for repairs and the emergency number. Rent goes only to the account in that letter.' },
      { say: 'Now the email. Owners read the first two lines. Put what you found and what you need from them there, with dates. Keep it short and calm.' },
      {
        check: {
          ask: 'Which line should come first in your email to the owner?',
          replies: [
            'A thank-you and a paragraph about your company’s history',
            'The kitchen cabinet and the faded paint',
            'The safety findings and what you will do about them by what date',
            'Your fees, again',
          ],
          right: 2,
          why: 'The owner has to act on safety, and has to know that you will. Lead with what matters most and what happens next.',
        },
      },
      {
        code: {
          title: 'The first-week email to the owner',
          kind: 'write',
          prompt: 'Write the email to Ms. Delgado after the walk-through. Include two findings, one of them a safety item, what you will do and by when, and one decision you need from her.',
          starter: 'Hi Ms. Delgado,\n\n',
          tests: [
            { name: 'Between 80 and 170 words', words: [80, 170] },
            { name: 'Names a safety finding', uses: 'smoke alarm|alarm|water heater|lead|railing|exit', flags: 'i' },
            { name: 'Gives a date or day for the action', uses: 'by\\s+(\\w+day|\\w+ \\d{1,2}|the \\d{1,2})', flags: 'i' },
            { name: 'Asks for a decision', uses: 'decision|decide|approve|let me know', flags: 'i' },
            { name: 'Makes no guarantees', lacks: 'guarantee', flags: 'i' },
          ],
          hints: [
            'Start with what you found, in two sentences, the safety item first.',
            'Say what you will do and name a day: “I will replace the alarms by Friday.”',
            'End with one question for her, such as approving a spending amount, and ask for her answer by a day.',
          ],
          solution: 'Hi Ms. Delgado,\n\nThank you for walking the building with me today. I found two things that matter. First, three of the six smoke alarms are either more than ten years old or carry no date, which is a safety problem, and I plan to replace all of them by Friday. Second, the Unit 3 lease says $1,200 but the rent roll says $1,250, so I will collect the lease amount until you decide otherwise.\n\nI need one decision from you: may I spend up to $350 on new alarms and a check of the water heater? Please let me know by Wednesday. Next week I will send residents a letter with my contact information and where to pay.\n\nBest regards,\nSam',
          review: 'The professor looks for the safety item first, a date, one clear decision asked of the owner, and a calm tone with no promises.',
          after: 'That email shows the owner you found the problem, have a plan and need only one answer.',
        },
      },
      { pause: 'Any questions about the takeover documents, the walk-through or the email?' },
      {
        note: {
          prompt: 'In your own words: list five things a manager gets from a new owner before starting, and why the first call is questions, not promises.',
          example: 'Management agreement, proof of ownership and W-9, insurance, leases and rent roll, deposit records. The first call is questions because I do not yet know what the building or the owner needs.',
        },
      },
    ],
    recap: [
      'Collect the management agreement, ownership proof and W-9, insurance, leases and rent roll, and deposit records before you start.',
      'Walk every unit and photograph with dates. Rank findings by risk to people, then to the building, then looks.',
      'The signed lease governs. Do not collect more than it says.',
      'Email the owner: findings first, safety first, what you will do by when, and one decision you need.',
    ],
    words: [
      { term: 'takeover', means: 'the first weeks of managing a building for a new owner' },
      { term: 'W-9', means: 'the tax form an owner gives so payments to them can be reported' },
      { term: 'insurance certificate', means: 'a document showing a building’s insurance, its limits and dates' },
      { term: 'walk-through', means: 'a tour of every part of a building to record its condition' },
      { term: 'priority', means: 'the rank of a repair by risk to people and the building' },
    ],
    homework: {
      deed: 'Do a mock takeover walk-through of a building you know and write the email',
      how: '1. Choose a building you can enter: your apartment complex’s common areas, a relative’s home, or your school building with permission. 2. Check what you safely can: alarm dates, exits, lights, rails. Do not touch wiring, gas, roofs or old paint. 3. Photograph four findings with dates. 4. Rank them safety first. 5. Write the email to a pretend owner in 80–170 words. Save the photos and the email.',
      link: 'https://www.epa.gov/lead/protect-your-family-lead-your-home',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'pm201-10',
    title: 'A vacancy week: inquiries, showings and the prospect log',
    minutes: 14,
    goals: [
      'Answer inquiries the same day without steering anyone',
      'Run showings from the same script and log every prospect',
      'Measure days on market for a set of units',
    ],
    steps: [
      {
        say: 'Unit 4B is vacant on June 1. You have the price from your comps and the photos are good. Now we run the week that follows, hour by hour.',
        board: {
          title: 'A Vacancy Week',
          lines: [
            'The tools: listing sites and a prospect log',
            'Answering inquiries safely',
            'Showing day, from start to follow-up',
            'Days on market',
          ],
        },
      },
      { say: 'Your listing goes up on rental sites such as Zillow Rental Manager and Apartments.com. Most property software posts to several at once.' },
      {
        say: 'Open a prospect log the same hour. It can be a spreadsheet. It keeps you fair, and it shows what you told whom if anyone asks later.',
        board: {
          title: 'The prospect log',
          lines: [
            'Date, name, phone or email',
            'Where they found it',
            'Which unit they asked about',
            'Showing date, or why not',
            'Outcome: applied, passed, no reply',
          ],
        },
      },
      { say: 'Speed matters more than polish. A short, accurate reply in an hour beats a perfect one tomorrow.' },
      { say: 'By noon on Monday you have six inquiries. Reply to each the same day, with the rent, the available date, and two or three showing times.' },
      {
        say: 'Every ad carries the Equal Housing logo or statement. Every reply gives the same facts. Notice which questions are traps.',
        board: {
          title: 'Safe answers to common questions',
          lines: [
            '“Is it safe?” Point to public crime and school data',
            '“Many kids here?” Give the quiet hours and house rules',
            '“Do you take pets?” State the policy and fees, same for all',
            '“Service dog?” No pet fee. Follow the written process',
          ],
        },
      },
      { say: 'A service or assistance animal is not a pet. Charge no pet fee, and never ask about the diagnosis. Use the written process in PM 301.' },
      {
        check: {
          ask: 'A prospect writes, “I have a service dog.” What is the right reply?',
          replies: [
            'Ask what condition the dog is for',
            'Say the pet fee is $500',
            'Say pets are not allowed here',
            'Say you will follow the written accommodation process and charge no pet fee',
          ],
          right: 3,
          why: 'Assistance animals are covered by fair housing law. Fees and diagnosis questions are not allowed. The written process keeps you consistent.',
        },
      },
      { say: 'Offer showing times and confirm by text: your name, the address, the time. Some buildings use self-guided tours with a smart lock and ID first.' },
      { say: 'Before the showing: lights on, unit clean, alarms working. During it: the same script for everyone. After it: follow up the same day.' },
      {
        say: 'A follow-up is short. Thank them, repeat the rent and date, link the application and criteria, and say how long you will hold the unit.',
        board: {
          title: 'Showing day, start to finish',
          lines: [
            'Before: clean, lit, alarms tested, address confirmed',
            'During: same tour, same words, same facts',
            'After: log it, then message them the same day',
            'Link the application and the written criteria',
          ],
        },
      },
      { say: 'Safety for you: tell a coworker where you are and when you return. Meet new prospects at the entrance, and avoid showing alone after dark.' },
      {
        lab: {
          title: 'Rosa’s Monday inbox',
          at: 1,
          intro: 'Come to the leasing desk. Rosa’s inbox has four new messages about 4B. For each, we decide the reply and what goes in the log.',
          steps: [
            {
              do: 'Open the first message',
              ask: '“Is 4B still available, and how much is it?” What is the best reply?',
              replies: [
                'Wait until the weekend',
                'Reply today with the rent, move-in date and two showing times',
                'Reply only with a phone number',
              ],
              right: 1,
              why: 'A same-day reply with facts and times wins the showing. Prospects are writing to several landlords at once.',
            },
            {
              do: 'Open the second message',
              see: '“Is this a good building for a young family? I do not want noise.” Rosa does not answer about who lives here. She sends the building’s quiet hours and rules.',
            },
            {
              do: 'Open the third message',
              ask: '“I use a wheelchair. Is there a step at the front door?” What is the right reply?',
              replies: [
                'Tell the truth about the entrance and which units are on the ground floor',
                'Say the unit would not suit them',
                'Do not reply',
              ],
              right: 0,
              why: 'Give accurate facts so the person can decide. Deciding for them that a home would not suit them is discrimination, and honest details help everyone.',
            },
            {
              do: 'Log the four prospects',
              ask: 'What should Rosa record for a prospect who never answered her follow-up?',
              replies: [
                'Nothing, since nothing happened',
                'The date, what she sent, and “no reply” as the outcome',
                'Only the prospects who applied',
              ],
              right: 1,
              why: 'The log is a record of how every lead was treated. A blank is no record, and a record that only holds winners is not a log.',
            },
          ],
          record: 'In your own words: how do you answer a question about who lives in a building without steering?',
          after: 'Facts about the home, the same for everyone, and a log that proves it.',
        },
      },
      { say: 'Now the number that ends the week: days on market, the days between the date a unit became available and the date its lease was signed.' },
      {
        solve: {
          title: 'Average days on market',
          prompt: 'Four units were vacant 12, 20, 9 and 31 days before a lease was signed. What was the average number of days on market?',
          answer: 18,
          tolerance: 0.1,
          unit: 'days',
          hints: [
            'Add the four numbers.',
            '12 + 20 + 9 + 31 = 72. Divide by 4.',
          ],
          solution: '12 + 20 + 9 + 31 = 72. 72 ÷ 4 = 18 days on market.',
          after: 'The 31-day unit is the one to study. What was different about it?',
        },
      },
      {
        code: {
          title: 'Reply to a prospect',
          kind: 'write',
          prompt: 'A prospect writes: “Hi, is the two-bedroom in 4B still available? I have a dog and a toddler. Could I see it Saturday?” The rent is $1,425. Write the reply, describing the home and offering two times, with no comment on the family.',
          starter: 'Hi Alex,\n\n',
          tests: [
            { name: 'Between 45 and 120 words', words: [45, 120] },
            { name: 'States the rent', uses: '\\$1,[0-9]{3}' },
            { name: 'Offers a time on Saturday', uses: 'Saturday' },
            { name: 'Mentions two clock times', count: '\\b\\d{1,2}(:\\d\\d)?\\s*(am|pm)\\b', min: 2, flags: 'i' },
            { name: 'Mentions the pet policy', uses: 'pet|dog', flags: 'i' },
            { name: 'No comment on the toddler or family', lacks: 'toddler|kids?|child|famil', flags: 'i' },
            { name: 'No steering language', lacks: 'perfect for|ideal for|great for', flags: 'i' },
          ],
          hints: [
            'Answer the question first: yes, it is available, and the rent and size.',
            'Give two times on Saturday, such as 10:00 AM or 2:00 PM.',
            'Mention the pet policy without comment on the dog or the family, and ask which time works.',
          ],
          solution: 'Hi Alex,\n\nThanks for your interest. Yes, the two-bedroom in 4B is still available. It is $1,425 a month, 950 square feet, with an updated kitchen, ready June 1.\n\nI can show it on Saturday at 10:00 AM or 2:00 PM. Our pet policy applies to every resident, and I will send it along with the application criteria so you can read both before you come.\n\nWhich time works for you? Please reply with your phone number and I will confirm.\n\nRosa',
          review: 'The professor looks for a same-day style answer with facts, two times, the policy stated neutrally, and no comment on who the prospect is.',
          after: 'That reply gives facts and times and says nothing about who belongs. That is the whole skill.',
        },
      },
      {
        check: {
          ask: 'A prospect says, “I will take it, but only if I can see it today.” You have a showing booked in an hour. What is best?',
          replies: [
            'Skip the other prospect',
            'Offer the next open slot and keep the first prospect’s time',
            'Show it at once and cancel the other',
            'Promise it to the first person who asks',
          ],
          right: 1,
          why: 'First come, first served applies to complete applications, not to who asks loudest. Keep your commitments and offer the next slot.',
        },
      },
      { pause: 'Any questions about the log, the replies or the showing routine?' },
      {
        explain: {
          ask: 'Explain how a manager runs one showing day fairly, from the inquiry to the follow-up.',
          look: ['same', 'log', 'times', 'follow', 'criteria', 'policy'],
          model: 'Reply the same day with the rent and times. Give every prospect the same tour and facts. Log each one, follow up in writing with the application and the written criteria, and never describe who lives here or who fits in.',
        },
      },
    ],
    recap: [
      'Open a prospect log the first day and record every inquiry, showing and outcome.',
      'Reply the same day with facts: rent, date and showing times. Never steer by who lives there or who would fit in.',
      'A service or assistance animal is not a pet. No pet fee, and no questions about diagnosis.',
      'Days on market is the days from available to signed. Study the slow units.',
    ],
    words: [
      { term: 'prospect log', means: 'a record of every inquiry, showing and outcome for a vacancy' },
      { term: 'days on market', means: 'days between a unit becoming available and its lease being signed' },
      { term: 'self-guided tour', means: 'a showing where the prospect enters with a code and no agent' },
      { term: 'assistance animal', means: 'an animal that helps a person with a disability, not a pet' },
      { term: 'follow-up', means: 'a message after a showing with the next steps' },
    ],
    homework: {
      deed: 'Write three replies to sample inquiries and log them in a sheet',
      how: '1. Invent a listing: a unit, a rent, an available date. 2. Write three inquiry messages of your own, including one that asks who lives in the building and one about an assistance animal. 3. Write each reply: facts only, two showing times, no steering. 4. Log all three in a sheet with the columns from class. 5. Ask one person to read your replies and circle any line that says who should or should not live there.',
      link: 'https://www.hud.gov/program_offices/fair_housing_equal_opp',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'pm201-11',
    title: 'From application to lease: the file, the notice, the papers',
    minutes: 14,
    goals: [
      'Build and protect a complete application file',
      'Assemble the lease packet, with the disclosures a building needs',
      'Write a clear adverse action notice to an applicant',
    ],
    steps: [
      {
        say: 'Jordan Reyes has applied for 4B. So has Priya Shah. Today we handle both files, from the first document to the last signature or the last letter.',
        board: {
          title: 'Application to Lease',
          lines: [
            'The application file, piece by piece',
            'Protecting private information',
            'The decision, in writing',
            'The lease packet and its signatures',
          ],
        },
      },
      {
        say: 'A complete file has the same pieces every time. Tape this list to the monitor. A missing piece is how an application gets stuck for a week.',
        board: {
          title: 'The application file',
          lines: [
            'Signed application from every adult',
            'Photo ID for each adult',
            'Proof of income: pay stubs or statements',
            'Signed permission to run a screening report',
            'Fee receipt, report, and the decision log entry',
          ],
        },
      },
      { say: 'Collect the fee only for what it covers, and give a receipt. Check your state’s rules for the amount and for refunds.' },
      { say: 'Log the time every complete application arrives. First complete, first reviewed. An incomplete application waits and does not hold the unit.' },
      { say: 'A screening report comes from a consumer reporting company. It can show credit, evictions and, as policy allows, records. The applicant signs first.' },
      { say: 'This file is private. Keep it locked or in secured software, share it only with people who need it, and shred or delete it when the keeping time ends.' },
      {
        check: {
          ask: 'A neighbor of Jordan’s asks you what his income was, “just curious.” What do you say?',
          replies: [
            'The number, since he is a neighbor',
            'Only a rough range',
            'Only if Jordan is rich',
            'That application information is private and you cannot share it',
          ],
          right: 3,
          why: 'Application files hold identity, income and credit data. Sharing it with anyone who has no need to see it can break privacy rules and the trust residents place in you.',
        },
      },
      { say: 'Then the decision. Check each criterion, log a reason for each, and decide the same day if you can. Tell the applicant in writing.' },
      {
        say: 'An approval letter does more than say yes. It says what happens next and by when, so the unit does not sit while the applicant waits for instructions.',
        board: {
          title: 'An approval letter',
          lines: [
            'The unit, rent and move-in date',
            'Sign the lease by a stated date',
            'Deposit and first month: amounts, how to pay',
            'The unit is held once the deposit is paid',
            'Your phone number and the office hours',
          ],
        },
      },
      {
        say: 'Now the lease packet. A lease is never one sheet. Several documents travel with it, and some depend on the building and the state.',
        board: {
          title: 'The lease packet',
          lines: [
            'The lease, with every adult named',
            'Lead paint disclosure and EPA pamphlet if built before 1978',
            'Move-in condition report, dated and signed',
            'Rules or community addendum, pet addendum if any',
            'Any extra disclosures your state requires',
          ],
        },
      },
      { say: 'Every adult signs. Give each person a copy, on paper or by e-signature. Keep the signed set in the file.' },
      { say: 'Take money only with a receipt: date, amount, purpose, how it was paid, and who took it. Many offices take no cash at all.' },
      {
        lab: {
          title: 'Assembling Jordan’s lease packet',
          at: 1,
          intro: 'Come to the leasing desk. Jordan’s packet is on the desk for signing day. Rosa wants you to check it before anyone picks up a pen.',
          steps: [
            {
              do: 'Read what is in the packet',
              see: 'The lease, a move-in condition report, a pet addendum and the rules sheet. The building was built in 1964. The unit rents for $1,425 and the deposit is $1,425.',
            },
            {
              do: 'Find what is missing',
              ask: 'What is missing from the packet?',
              replies: [
                'A parking addendum',
                'The lead-based paint disclosure and the EPA pamphlet',
                'A flood map',
              ],
              right: 1,
              why: 'A home built before 1978 needs the federal lead-based paint disclosure and pamphlet before the lease is signed. Skipping it can bring large fines.',
            },
            {
              do: 'Meet Jordan at the desk',
              see: 'Jordan arrives to sign, alone. The lease names two adults: Jordan Reyes and Sam Reyes. Sam is at work.',
            },
            {
              do: 'Decide about signing',
              ask: 'Jordan asks to sign for both and take the keys. What do you do?',
              replies: [
                'Let Jordan sign for both',
                'Have Sam sign too, in person or by e-signature, before keys are handed over',
                'Take out Sam’s name',
              ],
              right: 1,
              why: 'Each adult must sign for himself or herself. A signature for another adult is not safe, and leaving Sam off changes who is bound and who lives there.',
            },
            {
              do: 'Take the payment',
              ask: 'Jordan pays the $1,425 deposit and the prorated rent by check. What goes on the receipt?',
              replies: [
                'Only the word “paid”',
                'Date, amounts, what each is for, how paid, and who received it',
                'Nothing, since the check is the record',
              ],
              right: 1,
              why: 'A full receipt protects both sides. The deposit and the rent are different money with different rules, and the receipt shows which was which.',
            },
          ],
          record: 'In your own words: what are the five things you check before a lease is signed?',
          after: 'Complete file, right disclosures, every adult, a receipt. Check them before the pen comes out.',
        },
      },
      {
        say: 'Priya’s file is the other kind. Her report shows $2,400 owed to a past landlord, which fails the posted criteria. Here is the notice Rosa sends.',
        board: {
          title: 'Writing the notice',
          lines: [
            'Be brief and kind: no opinions about her',
            'Name the reporting company, address and phone',
            'Say it did not make the decision',
            'Right to a free copy within 60 days, and to dispute',
          ],
        },
      },
      {
        code: {
          title: 'The adverse action notice',
          kind: 'write',
          prompt: 'Write the letter to Priya Shah. She was denied unit 4B because of a past-landlord debt in a report from ClearView Screening, PO Box 100, Springfield, phone 800-555-0100. Include her rights. Be short and respectful.',
          starter: 'Dear Ms. Shah,\n\n',
          tests: [
            { name: 'Between 70 and 200 words', words: [70, 200] },
            { name: 'Names the reporting company', uses: 'ClearView' },
            { name: 'Says the company did not make the decision', uses: 'did not make|not make the decision', flags: 'i' },
            { name: 'Gives the right to a free copy', uses: 'free copy', flags: 'i' },
            { name: 'Gives the 60 days', uses: '60 days', flags: 'i' },
            { name: 'Gives the right to dispute', uses: 'dispute', flags: 'i' },
            { name: 'No judgments about her', lacks: 'irresponsible|deadbeat|bad credit|your fault|careless', flags: 'i' },
          ],
          hints: [
            'First sentence: thank her, and say you cannot approve the application.',
            'Name ClearView, give its address and phone, and say it did not make the decision.',
            'Tell her she may get a free copy within 60 days and may dispute anything inaccurate.',
          ],
          solution: 'Dear Ms. Shah,\n\nThank you for applying for unit 4B. We are sorry to tell you that we cannot approve your application. Our decision was based in whole or in part on information in a consumer report from ClearView Screening, PO Box 100, Springfield, 800-555-0100.\n\nClearView Screening did not make this decision and cannot tell you why it was made. You have the right to a free copy of your report from ClearView if you ask within 60 days. You also have the right to dispute with ClearView any information in the report that you believe is wrong or incomplete.\n\nSincerely,\nRosa Alvarez\nLand Office Rentals',
          review: 'The professor looks for the reporting company named, the statement that it did not decide, the free copy and 60 days, the right to dispute, and a respectful tone.',
          after: 'Short, accurate, kind. Most managers use the screening company’s template, and now you know why each line is there.',
        },
      },
      { pause: 'Questions about the file, the packet or the notice?' },
      {
        check: {
          ask: 'You approve an applicant, but a required disclosure is missing from the packet on signing day. What is best?',
          replies: [
            'Sign now and add it next month',
            'Skip it if the applicant does not ask',
            'Hold the signing until it is in the packet and given to every adult',
            'Have the applicant sign a note that it was not needed',
          ],
          right: 2,
          why: 'Required disclosures must come before the lease is signed. Fixing it later does not undo the missing disclosure, and the applicant cannot waive a legal requirement with a note.',
        },
      },
      {
        note: {
          prompt: 'In your own words: list the pieces of a complete application file and say who may see it.',
          example: 'Application, ID, proof of income, signed permission for the report, fee receipt, report and decision log. Only people who need it to decide or process it may see it, and it is kept locked.',
        },
      },
    ],
    recap: [
      'A complete file has a signed application, ID, income proof, permission for the report, a receipt, the report and a log entry.',
      'Keep application data private and destroy it securely when the keeping time ends.',
      'The lease packet carries the lease, any required disclosures such as lead paint, the condition report and addenda, signed by every adult.',
      'A notice names the reporting company, says it did not decide, and gives the free copy and dispute rights.',
    ],
    words: [
      { term: 'application file', means: 'everything collected and decided about one applicant' },
      { term: 'consumer reporting company', means: 'a company that compiles credit, eviction and other records for screening' },
      { term: 'lease packet', means: 'the lease and the disclosures and addenda signed with it' },
      { term: 'addendum', means: 'a page added to a lease for one subject, such as pets' },
      { term: 'e-signature', means: 'a signature made electronically that the law treats like ink' },
      { term: 'receipt', means: 'a written record of money taken, what it was for and by whom' },
    ],
    homework: {
      deed: 'Make a checklist for application files and a lease packet, and test it',
      how: '1. Make a one-page checklist of the application file pieces and the lease packet pieces from class. 2. Add your state’s name and look up one disclosure it requires, writing its name. 3. Make a fake file for an invented applicant and check off each piece. 4. Write a three-sentence note to say how you would store it privately. 5. Save the checklist as a file you can reuse.',
      link: 'https://www.epa.gov/lead/real-estate-disclosure',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'pm201-12',
    title: 'Move-in to renewal: work orders, notices, the owner report',
    minutes: 14,
    goals: [
      'Triage resident requests by risk and log them',
      'Handle entry, late rent and complaints in writing and the same way for everyone',
      'Build the monthly owner report from the month’s numbers',
    ],
    steps: [
      {
        say: 'Amy moves into 2A on the first. Today we follow her through her first year: repairs, a late payment, a complaint, a renewal, and what the owner hears.',
        board: {
          title: 'Move-In to Renewal',
          lines: [
            'The first week and the work order log',
            'Priorities: emergency, urgent, routine',
            'Entry, late rent and complaints',
            'The renewal letter and the owner report',
          ],
        },
      },
      { say: 'Call or visit on day three: “Is everything working?” Small problems fixed in week one build trust for the whole year.' },
      {
        say: 'Every request goes into a work order, in your software or a spreadsheet. Memory fails. A log is the paper trail for the resident and the owner.',
        board: {
          title: 'The work order log',
          lines: [
            'Date and time received, unit, resident',
            'The problem, in the resident’s words',
            'Priority, and who is assigned',
            'Date finished, cost, and a note',
            'Follow-up: did it stay fixed?',
          ],
        },
      },
      {
        say: 'Sort every request by risk. Emergencies go first, the same hour. Urgent ones within a day. Routine ones within days, in the order they came.',
        board: {
          title: 'Priorities',
          lines: [
            'Emergency: gas smell, fire, flood, no heat in freezing cold',
            'Urgent: no hot water, broken lock, dead fridge, a toilet out',
            'Routine: a loose cabinet, a sticky window',
            'Safety and habitability outrank looks',
          ],
        },
      },
      { say: 'If Amy smells gas, she leaves at once, touches no switches, and calls the gas company or 911 from outside. Then you act.' },
      {
        check: {
          ask: 'A resident reports that her only toilet will not flush and she has no other. How do you rank it?',
          replies: ['Routine', 'Urgent: fix it the same day or next', 'It can wait until renewal', 'Emergency: call 911'],
          right: 1,
          why: 'A home without a working toilet is not livable for long, so it is urgent, with a plumber that day or the next. It is not a life-safety emergency like gas or fire.',
        },
      },
      {
        check: {
          ask: 'A resident’s kitchen light stops working. It is dark in the evening but nothing is hot or sparking. How do you rank it?',
          replies: ['Emergency', 'Urgent, within a day', 'Routine, handled in turn', 'Ignore it'],
          right: 2,
          why: 'No danger and the home still works: routine. If you saw sparks, a burning smell or a hot switch, it would become an emergency and you would act at once.',
        },
      },
      { say: 'Entry rules: your state sets the notice before non-emergency entry, often 24 to 48 hours in writing. Emergencies are the exception. Check yours.' },
      { say: 'Late rent: Amy is late in month four. Follow the lease and state law as for anyone: a friendly reminder, then any written notice the law requires.' },
      { say: 'Do not threaten, and do not waive a fee for someone you like and charge it to someone you do not. PM 301 covers notices and eviction in detail.' },
      { say: 'A neighbor says 2A is loud on Saturdays. Get dated specifics, talk to Amy, then remind her in writing of the quiet hours. Same rule for all.' },
      {
        lab: {
          title: 'Hector’s first morning of calls',
          at: 2,
          intro: 'Come into the model unit. Hector has three calls this morning and a work order sheet on the counter. Let’s triage them together.',
          steps: [
            {
              do: 'Take the first call',
              ask: 'A resident says she smells gas in the kitchen. What do you tell her first?',
              replies: [
                'Open the windows and wait for Hector',
                'Leave now and call the gas company or 911 from outside',
                'Check the stove knobs yourself',
              ],
              right: 1,
              why: 'Gas can explode from a spark. Get people out, call from a safe place, and let the utility and fire department handle it. Everything else waits.',
            },
            {
              do: 'Look at the water heater',
              see: 'The tank in the utility closet has a slow drip at its base. The water is still hot, and the tag shows it is twelve years old.',
            },
            {
              do: 'Decide the water heater’s plan',
              ask: 'The water heater drips and is twelve years old. What is the plan?',
              replies: [
                'Ignore it until it stops',
                'Schedule a replacement soon, before it leaks badly, and tell the owner the cost',
                'Cap the brass valve to stop the drip',
              ],
              right: 1,
              why: 'A drip at the base means the tank is nearly done. Plan the replacement and tell the owner. Never cap the safety valve on the tank.',
            },
            {
              do: 'Plan the cabinet repair',
              ask: 'A loose cabinet door in 2A needs fixing Tuesday. Amy will be at work. What do you do first?',
              replies: [
                'Enter anyway with a key',
                'Give the written notice of entry the lease and state law require',
                'Ask a neighbor to let you in',
              ],
              right: 1,
              why: 'Entry for a routine repair needs proper notice. It is her home, and ignoring the notice rule can be a violation in its own right.',
            },
          ],
          record: 'In your own words: how do you rank requests, and what comes before entering a home for a routine repair?',
          after: 'Rank by risk, give notice, and write it all down.',
        },
      },
      { say: 'Ninety days before the lease ends, send the renewal letter: new rent, lengths on offer, a reply date and a thank-you.' },
      { say: 'Once a month the owner hears from you. The report has to be simple enough to read in five minutes, and honest enough to trust.' },
      {
        say: 'Copy the parts of the owner report. Real software builds it, but you still check every number before it goes out.',
        board: {
          title: 'The monthly owner report',
          lines: [
            'Rent billed and rent collected',
            'Expenses by type, and your fee',
            'Net sent to the owner',
            'Vacancies, leasing, and work orders open and done',
            'Leases ending soon, and decisions needed',
          ],
        },
      },
      {
        solve: {
          title: 'Collection rate',
          prompt: 'This month the building billed $38,400 in rent and collected $36,480. What percent of the rent billed was collected?',
          answer: 95,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'Divide the amount collected by the amount billed.',
            '36,480 ÷ 38,400.',
          ],
          solution: '36,480 ÷ 38,400 = 0.95, which is 95%.',
          after: 'Ninety-five percent. A drop from last month would be the first line of your note to the owner.',
        },
      },
      {
        solve: {
          title: 'Net to the owner',
          prompt: 'Rent collected was $36,480. Your fee is 8% of rent collected. Repairs for the month were $1,900. What is the amount sent to the owner?',
          answer: 31661.6,
          tolerance: 0.5,
          unit: 'dollars',
          accept: ['$31,661.60', '31661.60'],
          hints: [
            'The fee is 0.08 × 36,480.',
            'Subtract the fee ($2,918.40) and the repairs ($1,900) from the rent collected.',
          ],
          solution: 'Fee: 0.08 × 36,480 = $2,918.40. Net: 36,480 − 2,918.40 − 1,900 = $31,661.60.',
          after: 'The owner’s statement should list each deduction on its own line so she can follow the arithmetic.',
        },
      },
      { say: 'Bad news does not age well. A big repair, a long vacancy or a missed collection goes in the report and in a call, before the owner finds it herself.' },
      { pause: 'Questions on work orders, notices or the owner report?' },
      {
        explain: {
          ask: 'Explain how a manager handles a neighbor’s noise complaint about a resident, fairly and in writing.',
          look: ['specific', 'talk', 'writing', 'lease', 'same', 'document'],
          model: 'I get dated specifics from the neighbor, talk with the resident, and then remind her in writing of the quiet hours in the lease. I document each step and apply the same rule to every resident.',
        },
      },
    ],
    recap: [
      'Log every request, then rank by risk: emergency, urgent, routine. Gas smell means leave and call from outside.',
      'Give written notice before entering for routine work, as your state requires.',
      'Late rent and complaints get the same written process for every resident. Never threaten, never play favorites.',
      'The monthly owner report shows billed, collected, expenses, fee, net, vacancies and decisions needed.',
    ],
    words: [
      { term: 'work order', means: 'a logged request for a repair, with priority, assignee and result' },
      { term: 'emergency repair', means: 'a problem that threatens life or the building and is fixed at once' },
      { term: 'notice of entry', means: 'the written notice before a manager enters a home for non-emergency work' },
      { term: 'collection rate', means: 'the share of billed rent that was actually collected' },
      { term: 'owner report', means: 'the monthly summary of income, expenses, net and activity for the owner' },
    ],
    homework: {
      deed: 'Make a work order log and a one-page owner report from made-up data',
      how: '1. In a spreadsheet, make a work order log with the columns from class. 2. Invent six requests, including a gas smell, a leak and a loose cabinet, and rank each. 3. Make a second sheet with a month of invented rent billed and collected, a fee of 8%, and repairs. 4. Add formulas for collection rate and net to the owner. 5. Write three sentences to the owner that lead with the one number they most need.',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'pm201-13',
    title: 'Plan your project: a leasing packet for one rental',
    minutes: 13,
    goals: [
      'Choose a home to study and name the four parts of the packet',
      'Set what each of four sittings will produce',
      'Write a project plan that keeps clear of fair-housing red flags',
    ],
    steps: [
      {
        say: 'Unit four is one project, yours to keep. In four sittings you will build a leasing packet for one rental home. Today is the plan.',
        board: {
          title: 'Your Project: A Leasing Packet',
          lines: [
            'One home, four parts',
            'Four sittings, each with something to show',
            'What to gather before you start',
            'Keeping it safe, honest and private',
          ],
        },
      },
      { say: 'A leasing packet is what a rental company could hand a new leasing agent: here is how we price, list, screen and welcome people. You will make one.' },
      {
        say: 'Copy the four parts. Each uses what you learned in this class, and each is one page or less.',
        board: {
          title: 'The four parts',
          lines: [
            '1. Rent study: three adjusted comps and a rent',
            '2. Listing: the words and a photo plan',
            '3. Screening policy: one page of written criteria',
            '4. Move-in and renewal kit: report form, letter',
          ],
        },
      },
      { say: 'Choose the home. Best: your own place, imagined vacant. Also fine: a relative’s home with permission, or one public listing studied as a case.' },
      { say: 'Never advertise a home that is not yours, and never post or send anything real. This is practice, so no license is needed. It must not pass for an ad.' },
      {
        check: {
          ask: 'Which choice is best for the project’s home?',
          replies: [
            'A friend’s home, listed online without asking',
            'A stranger’s listing, with its photos copied in',
            'A rental you have never seen, described from memory',
            'Your own place, imagined vacant, with photos you take yourself',
          ],
          right: 3,
          why: 'You know your own home and may photograph it. Copying others’ photos or posting someone else’s home without permission can break the law and trust.',
        },
      },
      { say: 'Keep every part to one page. If a reader needs more than a minute to find the rent or a criterion, cut until they do not.' },
      { say: 'Use invented names for any applicant. Never put a real person’s income, ID or credit in your packet, even a friend’s. Real data is private data.' },
      {
        say: 'Gather before you draft. A short list now saves a messy hour later. Tick each item off as you collect it.',
        board: {
          title: 'Gather first',
          lines: [
            'The home: beds, baths, size, features',
            'Photos you take yourself, with dates',
            'Eight candidate listings for comps',
            'Your state’s deposit, late fee and notice rules',
          ],
        },
      },
      {
        say: 'Each sitting has a job and a thing to show at the end. Put them in your calendar now, with real days.',
        board: {
          title: 'Four sittings',
          lines: [
            'Sitting 1, plan: choose the home, gather comps and photos',
            'Sitting 2, build: parts 1–3 in draft',
            'Sitting 3, check: audit, outside reader, fix',
            'Sitting 4, finish: part 4, assemble, show',
          ],
        },
      },
      { say: 'Give yourself a finish line. When all four parts exist, are checked once and make sense to a stranger, you are done. Do not polish forever.' },
      { say: 'Write down what is out of scope: no real ad, no real applicants, no real deposits. A clear edge is how you finish a project instead of drifting.' },
      { say: 'Imagine your reader. Not a resident. A hiring manager who has ten minutes. Short pages, plain words and honest numbers will beat length every time.' },
      {
        solve: {
          title: 'How many comps to gather',
          prompt: 'Suppose only 2 of every 5 listings you find match your home well enough to use as comps. You need 3 good comps. At least how many listings should you gather, rounding up?',
          answer: 8,
          tolerance: 0.5,
          unit: 'listings',
          hints: [
            'If 2 in 5 are usable, 40% are. Divide the 3 you need by 0.4.',
            '3 ÷ 0.4 = 7.5. You cannot gather half a listing.',
          ],
          solution: '2 of 5 is 0.4. 3 ÷ 0.4 = 7.5, rounded up to 8 listings. Collecting a few extra is how real comp work goes.',
          after: 'Gather eight, keep the best three, and write down why you dropped the rest.',
        },
      },
      {
        check: {
          ask: 'Which line in a project plan is a fair-housing red flag?',
          replies: [
            'Target resident: quiet young professionals',
            'Rent study using three adjusted comps',
            'Photo plan: every room in daylight',
            'Screening policy: income, history, ID, same for all',
          ],
          right: 0,
          why: 'Choosing who a home is “for” by age or lifestyle is steering. Plan for the home and the criteria, never for a kind of person.',
        },
      },
      {
        code: {
          title: 'Your project plan',
          kind: 'write',
          prompt: 'Write your plan in 60 to 160 words: the home (type, beds, rough size, general area), the four parts, and what each of the sittings will produce.',
          starter: 'My project is ',
          tests: [
            { name: 'Between 60 and 160 words', words: [60, 160] },
            { name: 'Names the rent study and comps', uses: 'comp', flags: 'i' },
            { name: 'Names the listing', uses: 'listing', flags: 'i' },
            { name: 'Names the screening policy', uses: 'screening', flags: 'i' },
            { name: 'Names the move-in and renewal kit', uses: 'move-in', flags: 'i' },
            { name: 'No steering language', lacks: 'perfect for|ideal for|ideal tenant|young professionals', flags: 'i' },
          ],
          hints: [
            'Start with the home: “a two-bedroom apartment of about 900 square feet.”',
            'Name the four parts in order and say what each is.',
            'End with what you will do in each of the four sittings.',
          ],
          solution: 'My project is a leasing packet for a two-bedroom, one-bath apartment of about 900 square feet, which is my own place imagined vacant. I will build four parts. First, a rent study using three adjusted comps. Second, a listing with a photo plan. Third, a one-page screening policy. Fourth, a move-in and renewal kit with a condition report and a renewal letter. In the first sitting I will gather comps and photos, in the second I will draft parts one to three, in the third I will check them with an outside reader, and in the fourth I will finish and assemble the packet.',
          review: 'The professor looks for a clear home, the four parts named, a plan for each sitting, and no language about what kind of person the home is for.',
          after: 'A plan this clear is half the project. Keep it where you can see it.',
        },
      },
      { pause: 'Questions about the packet, the home you will choose or the schedule?' },
      {
        note: {
          prompt: 'In your own words: what are the four parts of your packet, and what will each of the four sittings produce?',
          example: 'Rent study, listing, screening policy, move-in and renewal kit. Sitting 1 gathers, 2 drafts three parts, 3 checks, 4 finishes and shows.',
        },
      },
    ],
    recap: [
      'The packet has four parts: rent study, listing with a photo plan, screening policy, move-in and renewal kit.',
      'Use your own place imagined vacant, with your own photos and invented applicants. Never post, advertise or use real private data.',
      'Four sittings: plan and gather, build parts 1–3, check, then finish and show.',
      'Plan for the home and the criteria. Never for a kind of person.',
    ],
    words: [
      { term: 'leasing packet', means: 'a set of documents showing how a rental is priced, listed, screened and started' },
      { term: 'scope', means: 'what a project includes and what it leaves out' },
      { term: 'deliverable', means: 'a piece of finished work you hand to someone' },
      { term: 'case study', means: 'a real example studied to learn how a job is done' },
      { term: 'photo plan', means: 'a list of the pictures to take of a home, room by room' },
    ],
    homework: {
      deed: 'Choose your home, gather 8 comps and 6 photos, and write your plan',
      how: '1. Choose the home: your own place, imagined vacant. 2. Write its beds, baths, size, features and general area. 3. On a public rental site, copy down eight nearby candidate listings (rent, size, beds, features, date). Do not copy their photos. 4. Take six dated photos of your home: kitchen, bath, two rooms, exterior, entry. 5. Look up your state’s deposit limit and return deadline. 6. Write your plan paragraph. Save everything in one folder.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'pm201-14',
    title: 'Build it: the rent study, listing and screening policy',
    minutes: 14,
    goals: [
      'Compute a rent from adjusted comps and say why you chose it',
      'Write a truthful listing and a photo plan with no steering',
      'Write a one-page screening policy any applicant could be tested by',
    ],
    steps: [
      {
        say: 'Second sitting: you build. Today you draft parts one to three. Everything here you have already practiced in units one to three.',
        board: {
          title: 'Build It',
          lines: [
            'Part 1: the rent study',
            'Part 2: the listing and photo plan',
            'Part 3: the screening policy',
            'Show your work so a reader can check it',
          ],
        },
      },
      {
        say: 'A rent study fits on one page. A reader should be able to see every comp, every adjustment and the arithmetic in about a minute.',
        board: {
          title: 'The rent study page',
          lines: [
            'Table: comp, rent, size, beds, date',
            'Adjustments in dollars, each with a reason',
            'Adjusted rents and their average',
            'Recommended rent, and one sentence why',
            'Daily rent, so the cost of a vacant day is clear',
          ],
        },
      },
      { say: 'Write the rent study before the listing. The listing must repeat the rent from the study exactly, so the two never disagree.' },
      { say: 'Round the rent to something a person would write down: $1,395 or $1,400, not $1,391. Prices that look chosen are easier to trust.' },
      { say: 'Be honest about the data. Public sites show asking rents, not signed ones. Say so, say how many comps you kept, and why you dropped others.' },
      {
        solve: {
          title: 'The rent study’s average',
          prompt: 'Comp A rents for $1,350 and needs −$40. Comp B rents for $1,425 and needs +$25. Comp C rents for $1,380 and needs +$30. What is the average adjusted rent?',
          answer: 1390,
          tolerance: 1,
          unit: 'dollars a month',
          hints: [
            'Adjust each: 1,350 − 40, 1,425 + 25, and 1,380 + 30.',
            'The adjusted rents are $1,310, $1,450 and $1,410. Add and divide by 3.',
          ],
          solution: 'A: 1,350 − 40 = 1,310. B: 1,425 + 25 = 1,450. C: 1,380 + 30 = 1,410. Sum: 4,170. 4,170 ÷ 3 = $1,390.',
          after: 'You might list at $1,395. A rent that ends in 95 or 00 looks natural.',
        },
      },
      {
        solve: {
          title: 'What a vacancy would cost',
          prompt: 'You pick a rent of $1,395, so daily rent is $1,395 ÷ 30. If the unit sat vacant for 14 days, how much rent would be lost?',
          answer: 651,
          tolerance: 0.5,
          unit: 'dollars',
          hints: [
            '$1,395 ÷ 30 = $46.50 a day.',
            'Multiply $46.50 by 14.',
          ],
          solution: '1,395 ÷ 30 = $46.50. 46.50 × 14 = $651.',
          after: 'Put that line on your page. It shows why the price and the speed of your replies both matter.',
        },
      },
      {
        say: 'The listing is part two. It describes the home, tells the truth, and carries the Equal Housing statement.',
        board: {
          title: 'The listing',
          lines: [
            'Headline: beds, baths, area, rent',
            'Facts: size, floor, features, what is included',
            'Date available and how to apply',
            'Pet policy stated neutrally',
            'Equal Housing Opportunity statement',
          ],
        },
      },
      { say: 'State the pet policy neutrally and the same for everyone. An assistance animal is not a pet, and the listing should never suggest otherwise.' },
      { say: 'The photo plan is a list: each room in daylight, kitchen, bath, entry, outside, and a floor sketch. Your own pictures only, with no people in them.' },
      {
        check: {
          ask: 'Which line should come out of a draft listing?',
          replies: [
            'Two bedrooms, one bath, 900 square feet',
            'Updated kitchen with a dishwasher',
            'Ideal for a quiet young couple',
            'Available July 1',
          ],
          right: 2,
          why: 'It says who the home is for, which suggests who is unwelcome. Describe the home and let every applicant decide for themselves.',
        },
      },
      {
        say: 'The screening policy is part three. One page, written as a list, so any applicant could be tested by it and any reader could follow it.',
        board: {
          title: 'The screening policy page',
          lines: [
            'Income: gross monthly, a multiple of the rent',
            'Credit and rental history, with a second path',
            'ID, and how applications are handled in order',
            'The notice sent when a report leads to a no',
            'A line that it is applied the same to everyone',
          ],
        },
      },
      { say: 'Number the policy lines so a reader can point to one. Add a second path for credit, and a line saying the same rules apply to every applicant.' },
      { say: 'Every line should be something an applicant can show: income, history, ID. A feeling, such as “good fit,” cannot be tested. Leave it out.' },
      { say: 'Look up your state and city rules on application fees, source of income and criminal-history screening, and note any you find at the page’s foot.' },
      {
        check: {
          ask: 'Which policy line should be rewritten?',
          replies: [
            'Gross monthly income of at least three times the rent',
            'Applicants must seem like a good fit for the community',
            'Applications are reviewed in the order they are complete',
            'A denial based on a report includes a notice',
          ],
          right: 1,
          why: '“Good fit” cannot be measured, so it lets feelings decide. Replace it with criteria that an applicant can meet or fail by showing documents.',
        },
      },
      {
        code: {
          title: 'The listing text',
          kind: 'write',
          prompt: 'Write the listing for your home, 60 to 140 words, with the size, rent, bedrooms, the date it is available and the Equal Housing statement. Describe the home only. Use invented details if you need them.',
          starter: '',
          tests: [
            { name: 'Between 60 and 140 words', words: [60, 140] },
            { name: 'States the size', uses: '\\d{3,4}\\s*(sq|square)', flags: 'i' },
            { name: 'States the rent', uses: '\\$1,\\d{3}' },
            { name: 'Says the bedrooms', uses: 'bedroom', flags: 'i' },
            { name: 'Gives the date available', uses: 'available', flags: 'i' },
            { name: 'Has the Equal Housing statement', uses: 'Equal Housing', flags: 'i' },
            { name: 'No steering language', lacks: 'perfect for|ideal for|great for|famil|couple|singles|professionals|students|adults|no kids|mature|quiet people', flags: 'i' },
          ],
          hints: [
            'Open with the facts: bedrooms, bathrooms, square feet and the rent.',
            'Add the features and what is included, then the date available and how to apply.',
            'End with “Equal Housing Opportunity.” Re-read every line: does it describe the home or a kind of person?',
          ],
          solution: 'Two-bedroom, one-bath apartment, 900 square feet, on the second floor near Maple Street and the bus line. $1,395 a month, available July 1. Updated kitchen with a dishwasher, new carpet in both bedrooms, and a shared laundry room on the ground floor. Heat and water are included. One parking space per unit. Application and screening criteria are available on request. Pets follow our written policy. Equal Housing Opportunity.',
          review: 'The professor looks for true facts about the home, the rent and date, the statement, and no language about the kind of person the home is for.',
          after: 'That reads like a real listing: facts about the home, nothing about who belongs.',
        },
      },
      { pause: 'Any questions about your rent study, the listing or the screening policy?' },
      {
        note: {
          prompt: 'In your own words: which line in your own draft are you least sure about, and what will you check?',
          example: 'My adjustment for the balcony. I will look for another pair of units to see what a balcony is really worth.',
        },
      },
    ],
    recap: [
      'The rent study shows every comp, every adjustment, the average, the chosen rent and the cost of a vacant day.',
      'Be honest that public rents are asking rents, and say how many comps you kept.',
      'The listing describes the home only, carries the Equal Housing statement and states the pet policy neutrally.',
      'The screening policy is one page of testable lines, applied the same to everyone.',
    ],
    words: [
      { term: 'rent study', means: 'a short document that shows how a rent was chosen from comps' },
      { term: 'asking rent', means: 'the rent a listing asks, as against the rent actually signed' },
      { term: 'headline', means: 'the first line of a listing that sets out the home and rent' },
      { term: 'testable criterion', means: 'a rule an applicant can meet or fail by showing documents' },
      { term: 'Equal Housing statement', means: 'the line in an ad saying the home is offered under fair housing law' },
    ],
    homework: {
      deed: 'Draft parts 1–3 of your packet: rent study, listing and screening policy',
      how: '1. Rent study page: a table of your comps with adjustments, the average, your chosen rent and its daily rent. 2. Listing: 60–140 words with the Equal Housing statement, plus a photo plan list. 3. Screening policy: one page with income, credit and rental history with a second path, ID, order of review and the notice line. 4. Note any state or city rules you found. 5. Save all three in one document.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'pm201-15',
    title: 'Check and improve: the numbers and the fair-housing audit',
    minutes: 14,
    goals: [
      'Recheck every figure in a packet a second way',
      'Audit a listing and a policy line by line for steering and unequal tests',
      'Use an outside reader and a change log to improve the work',
    ],
    steps: [
      {
        say: 'Third sitting: you check. Every professional document is read by a second person before an owner sees it. Today you play both parts.',
        board: {
          title: 'Check and Improve',
          lines: [
            'Recompute the numbers a second way',
            'Audit words for steering',
            'Audit policy lines for unequal tests',
            'An outside reader, and a change log',
          ],
        },
      },
      { say: 'You wrote these pages. That is why you cannot see their mistakes, and why you need a method and a second pair of eyes.' },
      { say: 'Numbers first, because a wrong number is the easiest mistake to make and the hardest to forgive. Recompute each figure a different way from the first.' },
      {
        say: 'If you averaged by adding then dividing, check by looking at the range. The average of three numbers can never be outside their smallest and largest.',
        board: {
          title: 'Number checks',
          lines: [
            'Is the average between the lowest and highest comp?',
            'Does each adjustment point the right way?',
            'Is the rent per square foot close to the comps’?',
            'Months, days and dollars in the right units?',
            'Does the rent you chose match the study?',
          ],
        },
      },
      { say: 'Read the work aloud, slowly. Your ear catches a word like “perfect for” and a missing rent that your eyes slide past.' },
      { say: 'The usual errors: adjusting the wrong way, mixing asking and signed rents, letting one odd comp drag the average, mixing monthly and yearly figures.' },
      {
        check: {
          ask: 'Adjusted comps are $1,310, $1,450, $1,410 and $2,100. The $2,100 one is a penthouse. What should you do?',
          replies: [
            'Look at why it is so different and, if it is a poor match, drop it and say why',
            'Average all four and move on',
            'Raise your rent to $2,100',
            'Drop the three lowest',
          ],
          right: 0,
          why: 'An outlier that does not match your home is a bad comp. Drop it and note why. Averaging it in would give a rent that no one would pay.',
        },
      },
      {
        say: 'Now the words. A fair-housing audit reads every line asking one question: does this describe the home, or does it describe who should live here?',
        board: {
          title: 'The fair-housing word audit',
          lines: [
            'Age, family, “mature,” “adults,” “no kids”',
            'Race, religion, national origin, sex, disability',
            '“Perfect for,” “ideal for,” “great for” any group',
            'A claim the home cannot back up',
            'Anything you would not say to every applicant',
          ],
        },
      },
      { say: 'The policy gets its own audit. For each line, ask: could two applicants with identical facts be treated differently? If so, the line is too loose.' },
      { say: 'Give the packet to someone who has never seen it. Ask: is the rent clear, is anything confusing, does anything sound like it picks people?' },
      { say: 'Fix in order: safety and fair-housing problems first, then wrong numbers, then unclear wording, then style. Style can wait.' },
      { say: 'Do not ask your reader for legal advice, and do not argue. Write down what they said, even if you disagree. Then decide what to change.' },
      {
        say: 'Keep a change log: what changed, why, and who spotted it. It proves the work improved, and it is a good talking point in an interview.',
        board: {
          title: 'The change log',
          lines: [
            'What changed, in a few words',
            'Why: number error, steering, unclear',
            'Who found it: you or your reader',
            'The date',
          ],
        },
      },
      {
        lab: {
          title: 'Auditing Rosa’s draft packet',
          at: 1,
          intro: 'Come to the leasing desk. Rosa’s draft packet is on the desk. Hector read it cold. We will audit it the way you will audit yours.',
          steps: [
            {
              do: 'Check the rent study’s adjustments',
              see: 'Rosa’s study: Comp B rents for $1,425 and lacks the updated kitchen her unit has. She wrote “adjusted B = $1,425 − $25 = $1,400.”',
            },
            {
              do: 'Find the error',
              ask: 'What is wrong with the adjustment for Comp B?',
              replies: [
                'The adjustment points the wrong way: her unit is better, so it should be added',
                'Nothing, since B is cheaper',
                'The comp should be thrown out',
              ],
              right: 0,
              why: 'Her unit has the kitchen the comp lacks, so the comp is worth less than her unit. Add $25 to get $1,450.',
            },
            {
              do: 'Audit the listing',
              see: 'The listing reads: “Spacious 2BR. Perfect for a quiet young couple. No kids, please.” The rent is not stated anywhere.',
            },
            {
              do: 'Rewrite the listing',
              ask: 'Which rewrite fixes the listing?',
              replies: [
                'Spacious 2BR for a quiet professional couple',
                'Two-bedroom, one-bath, 900 sq ft, $1,395, available July 1. Equal Housing Opportunity.',
                'Two bedrooms, adults preferred',
              ],
              right: 1,
              why: 'It names the facts, the rent and the date, and carries the statement. “Perfect for,” “no kids” and “adults preferred” all say who belongs.',
            },
            {
              do: 'Audit a policy line',
              ask: 'The policy says, “Applicants must make a good impression at the showing.” What is the problem?',
              replies: [
                'It is too long',
                'It is a feeling, not a criterion, so different applicants could be treated differently',
                'It should say “great impression”',
              ],
              right: 1,
              why: 'A good impression is judged by the person in the room, which is where unequal treatment begins. Replace it with documents an applicant can show.',
            },
          ],
          record: 'In your own words: what is one thing the outside reader’s eyes catch that yours would not?',
          after: 'Number errors, steering, and loose lines. Find all three before the owner does.',
        },
      },
      {
        solve: {
          title: 'Recheck a policy number',
          prompt: 'A packet says the rent is $1,395 and the income test is 3× the rent, and then lists the minimum gross monthly income as $4,085. What should it say?',
          answer: 4185,
          tolerance: 1,
          unit: 'dollars a month',
          hints: [
            'Multiply the rent by 3.',
            '$1,395 × 3.',
          ],
          solution: '3 × 1,395 = $4,185. The packet’s $4,085 is off by $100, which would let in an applicant the policy says to deny.',
          after: 'One digit, and the policy was unfair to everyone else. Recompute every number.',
        },
      },
      { pause: 'Any questions about the audits, the reader or the change log?' },
      {
        explain: {
          ask: 'Explain how you audit a listing and a screening policy for fair housing, and why you use an outside reader.',
          look: ['describe', 'home', 'steering', 'criteria', 'same', 'reader'],
          model: 'I read every listing line to see if it describes the home or a kind of person, and cut the second. For the policy I check that every line is a criterion an applicant can show, applied the same to all. An outside reader catches what I no longer see.',
        },
      },
      {
        check: {
          ask: 'Your reader says the listing is confusing about whether heat is included. You think it is clear. What should you do?',
          replies: [
            'Ignore it, since you know the answer',
            'Argue until the reader agrees',
            'Remove the heat information',
            'Make it clearer, and log the change and who suggested it',
          ],
          right: 3,
          why: 'A reader’s confusion is a real result even if you disagree. Fix the wording, and record it so you can show how the packet improved.',
        },
      },
    ],
    recap: [
      'Recompute each number a second way. Check the average lies between the lowest and highest comp, and every adjustment points the right way.',
      'Audit every line of the listing and policy: does it describe the home, or who should live there? Cut the second.',
      'An outside reader catches what you cannot. Write down what they say, then decide.',
      'Keep a change log: what changed, why, who found it and when.',
    ],
    words: [
      { term: 'audit', means: 'a careful line-by-line check of work against a standard' },
      { term: 'outlier', means: 'a number far from the others, which may not belong with them' },
      { term: 'change log', means: 'a record of what changed in a document, why and who suggested it' },
      { term: 'cold read', means: 'a review by someone who has never seen the work' },
      { term: 'red flag', means: 'a word or line that signals a possible problem' },
    ],
    homework: {
      deed: 'Audit your drafts, get one outside reader and log at least three changes',
      how: '1. Recompute every number in your rent study and policy a second way, and mark each as checked. 2. Read your listing and policy against the word-audit list from class and circle any red flags. 3. Give the packet to one person who has not seen it, and ask the three questions from class. Write their answers down. 4. Make the changes, and write a change log with at least three entries. 5. Save this as version 2.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'pm201-16',
    title: 'Finish and show: the kit, the résumé line, the interview',
    minutes: 14,
    goals: [
      'Write the move-in and renewal kit and assemble the whole packet',
      'Write honest résumé bullets with numbers for a project',
      'Tell the story of the packet in an interview, and name what to learn next',
    ],
    steps: [
      {
        say: 'Last sitting: you finish. Today you write part four, assemble the packet, and learn to talk about it honestly.',
        board: {
          title: 'Finish and Show',
          lines: [
            'Part 4: the move-in and renewal kit',
            'Assembling the packet',
            'Résumé bullets and a portfolio',
            'The interview story, and what to learn next',
          ],
        },
      },
      { say: 'Part four has three pieces. A condition report form, a short move-in checklist from lesson four, and a renewal letter. Each fits on one page.' },
      {
        say: 'Here is a renewal letter you can adapt. It is friendly, clear about the number, and gives a date to answer.',
        board: {
          title: 'A renewal letter',
          lines: [
            'Thank the resident for living there',
            'The new rent, and the change in dollars',
            'Two options: 12 months, or month-to-month for a bit more',
            'A date to reply, and who to contact',
          ],
        },
      },
      {
        solve: {
          title: 'The renewal rent',
          prompt: 'The rent is $1,395 and you offer a 12-month renewal at a 3% increase. What is the new rent, to the nearest dollar?',
          answer: 1437,
          tolerance: 1,
          unit: 'dollars a month',
          hints: [
            '3% of 1,395 is 1,395 × 0.03.',
            'That is $41.85. Add it to $1,395.',
          ],
          solution: '1,395 × 0.03 = 41.85. 1,395 + 41.85 = $1,436.85, which rounds to $1,437.',
          after: 'Say the dollar change in the letter too: about $42 a month. Check your state’s notice and any cap on increases.',
        },
      },
      {
        say: 'Assemble in order, with a cover page up front. The cover says what the packet is, the date, and in plain words that it is a practice project.',
        board: {
          title: 'The packet, in order',
          lines: [
            'Cover page: home, date, “practice project”',
            'Part 1: the rent study',
            'Part 2: the listing and photo plan',
            'Part 3: the screening policy',
            'Part 4: the move-in and renewal kit',
          ],
        },
      },
      { say: 'Save it as a PDF with a clear name, and keep your change log and earlier versions in the same folder. A tidy folder tells a reader you work carefully.' },
      {
        check: {
          ask: 'Which cover-page line is best for a practice packet?',
          replies: [
            '“Official leasing documents for 12 Maple Street”',
            '“Practice leasing packet for an imagined two-bedroom apartment”',
            '“A property management company’s standard forms”',
            '“Approved by the owner”',
          ],
          right: 1,
          why: 'Honesty about what a document is keeps you out of trouble and builds trust. The other lines suggest real authority you do not have.',
        },
      },
      { say: 'Now show it. Send it to one person: a teacher, a mentor, a relative who rents. Take out anything private first.' },
      { say: 'Keep private data out of anything you show: no real names, incomes, addresses or photos of people. Invented applicants only.' },
      { say: 'On a résumé, put it under Projects. One to three bullets. Start each with a verb, say what you made, and give a number. Say it is a project.' },
      {
        say: 'Compare these. The first bullet is honest and specific. The next two claim more than a student has done, and an interviewer will see through them.',
        board: {
          title: 'Résumé bullets',
          lines: [
            'Good: “Built a practice leasing packet from 3 comps…”',
            'Good: “Made 6 logged edits after an outside reader’s review”',
            'Avoid: “Managed a 20-unit building”',
            'Avoid: “Licensed leasing agent”',
          ],
        },
      },
      {
        check: {
          ask: 'You are asked in an interview, “Have you managed property?” What is the best true answer?',
          replies: [
            '“Yes, I managed apartments.”',
            '“Not yet. I built a practice leasing packet; here is what I learned.”',
            '“No.”',
            '“It depends what you mean by managed.”',
          ],
          right: 1,
          why: 'It is honest and it moves straight to real evidence of what you can do. A bare “no” wastes the chance, and a stretched “yes” fails the first follow-up question.',
        },
      },
      {
        say: 'The interview story has four parts: the situation, what you did, a number, and what you learned. Practice it aloud until it takes thirty seconds.',
        board: {
          title: 'A thirty-second story',
          lines: [
            'Situation: I wanted to learn how a rental is leased',
            'Action: priced it from 3 comps, listed it, wrote a policy',
            'Result: found and fixed a steering line and a number error',
            'Lesson: an outside reader catches what I miss',
          ],
        },
      },
      { say: 'What next? Maintenance is PM 202, law is PM 301, budgets and reports are PM 302. Many jobs need a state license or training. Look up yours.' },
      { say: 'Industry groups, such as the National Apartment Association and NARPM, offer courses and credentials worth a look.' },
      {
        code: {
          title: 'Your résumé bullets',
          kind: 'write',
          prompt: 'Write two résumé bullets for the packet, each starting with a dash and a verb. Include at least two numbers and make clear it is a project. Claim nothing you did not do.',
          starter: '- ',
          tests: [
            { name: 'Between 28 and 90 words', words: [28, 90] },
            { name: 'Two bullets', count: '^\\s*[-•*]\\s', min: 2, flags: 'm' },
            { name: 'Has at least three numbers', count: '\\d+', min: 3 },
            { name: 'Says it is a project or practice', uses: 'practice|project', flags: 'i' },
            { name: 'No claim of managing, a license or expertise', lacks: '\\bmanaged\\b|\\blicensed\\b|\\bexpert\\b', flags: 'i' },
          ],
          hints: [
            'Start each bullet with a verb like Built, Wrote or Reviewed.',
            'Say what you made and how big it was: 3 comps, 4 parts, 6 edits.',
            'Use the words “practice” or “project” so no one thinks it was a real property.',
          ],
          solution: '- Built a practice leasing packet for a two-bedroom apartment: a rent study from 3 adjusted comps, a fair-housing-checked listing and a one-page screening policy\n- Reviewed the packet with 1 outside reader and made 6 logged changes, including removing 2 steering phrases and fixing a 3× income figure',
          review: 'The professor looks for strong verbs, specific numbers, the word project or practice, and no claim beyond what a student did.',
          after: 'Specific, numbered and honest. That is how a project becomes evidence.',
        },
      },
      { pause: 'Any questions about the kit, the résumé, or what to do with the packet next?' },
      {
        note: {
          prompt: 'In your own words: tell the story of your packet in four sentences: situation, action, result, lesson.',
          example: 'I wanted to learn how a rental is leased. I priced my own place from three comps, wrote a listing and a policy, and had a reader check them. I fixed a steering line and a wrong figure. I learned that someone else’s eyes catch what mine miss.',
        },
      },
    ],
    recap: [
      'Part four is a condition report form, a move-in checklist and a renewal letter that states the new rent, the options and a reply date.',
      'Assemble a cover page and the four parts into one PDF, and say plainly that it is a practice project.',
      'Résumé bullets start with a verb, give numbers and claim only what you did.',
      'Tell the packet’s story in thirty seconds: situation, action, result, lesson. Then keep learning: PM 202, 301 and 302, and your state’s license rules.',
    ],
    words: [
      { term: 'cover page', means: 'the first page of a document saying what it is, when and why' },
      { term: 'portfolio', means: 'a collection of your work to show what you can do' },
      { term: 'résumé bullet', means: 'one short line on a résumé that tells what you did, with a number' },
      { term: 'renewal letter', means: 'a letter offering a resident a new lease term and rent' },
      { term: 'credential', means: 'a certificate or license that shows you have met a standard' },
    ],
    homework: {
      deed: 'Finish part 4, assemble the packet as a PDF, and show it to one person',
      how: '1. Write part 4: a one-page condition report form (rooms down the side, condition and notes across, signature lines), a short move-in checklist, and a renewal letter with the new rent and a reply date. 2. Add a cover page that says it is a practice project, and put all four parts in order. 3. Save as a PDF with your change log. 4. Write two résumé bullets and a thirty-second spoken answer. 5. Show the packet to one person and write down their feedback. 6. Write three next steps for your learning, including your state’s license rules.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A manager must follow the owner’s lawful instructions. The owner of an ordinary apartment building says to deny applicants with children. What does the manager do?',
    replies: ['Refuse: fair housing law outranks the instruction', 'Follow it, since the owner is paying', 'Follow it only for families with several children', 'Ask applicants to hide that they have children'],
    right: 0,
    why: 'Obedience covers lawful instructions only. Refusing applicants because of family status is illegal, and a manager who does it is responsible too.',
  },
  {
    ask: 'A roofer offers a manager $200 for every job the manager sends him. What should the manager do?',
    replies: ['Refuse it, or tell the owner and let the owner decide', 'Accept it quietly', 'Accept it if the price is fair', 'Accept it and tell the roofer to keep quiet'],
    right: 0,
    why: 'Loyalty means no secret profit. Any commission or gift tied to the owner’s business belongs to the owner, or must be disclosed so the owner can decide.',
  },
  {
    ask: 'Rent owed is $40,000, and $36,000 was collected. The fee is 7% of collected rent. What is the fee?',
    replies: ['$2,800', '$2,520', '$2,400', '$280'],
    right: 1,
    why: 'The fee is on money actually collected: 0.07 × 36,000 = $2,520. Using the $40,000 owed gives $2,800.',
  },
  {
    ask: 'A manager puts a resident’s deposit into her own checking account for a week. What is this called?',
    replies: ['Prorating', 'Steering', 'A concession', 'Commingling'],
    right: 3,
    why: 'Mixing trust money with your own is commingling. It is not allowed even if the money is repaid, and it can cost a manager the license.',
  },
  {
    ask: 'Comps rent at $1.40, $1.50 and $1.60 per square foot. What does the average suggest for a 1,000 sq ft unit?',
    replies: ['$1,500', '$1,400', '$1,600', '$1,550'],
    right: 0,
    why: 'The average of 1.40, 1.50 and 1.60 is 1.50. 1,000 × 1.50 = $1,500. Then adjust for the unit’s features.',
  },
  {
    ask: 'The asking rent is $1,200 on a 12-month lease, with one month free. What is the effective rent per month?',
    replies: ['$1,200', '$1,100', '$1,000', '$1,150'],
    right: 1,
    why: 'The resident pays 11 months: 11 × 1,200 = $13,200. Spread over 12 months, that is $1,100 a month.',
  },
  {
    ask: 'Which listing line is safest under fair housing law?',
    replies: ['“Perfect for a young couple”', '“Great for singles”', '“No children, please”', '“Two bedrooms, updated kitchen, available July 1”'],
    right: 3,
    why: 'It describes the home. The other lines say who the home is for, or who is not welcome, which can discriminate on family status, sex or other protected classes.',
  },
  {
    ask: 'The criteria require income of 3× the rent. Rent is $1,400 and an applicant earns $4,000 a month gross. What is the result?',
    replies: ['Fail: the rent is too high', 'Pass: 3× applies only to net pay', 'Fail: $4,200 is needed and $4,000 is short', 'Pass: $4,000 is close enough'],
    right: 2,
    why: '3 × 1,400 = $4,200 is the minimum gross monthly income. $4,000 is short, and the criteria apply the same to every applicant.',
  },
  {
    ask: 'A manager denies an applicant because of a collections account on a screening report. What must the manager send?',
    replies: ['A copy of the lease', 'A bill for the screening', 'An adverse action notice naming the reporting company', 'Nothing, because the report was private'],
    right: 2,
    why: 'Using a consumer report in a denial requires a notice naming the reporting company and telling the applicant of the right to a free copy and to dispute errors.',
  },
  {
    ask: 'Rent is $1,500 for a 30-day month. A resident moves in on the 21st, with the home from the 21st through the 30th. What is the prorated rent?',
    replies: ['$500', '$750', '$1,000', '$300'],
    right: 0,
    why: 'Daily rent is 1,500 ÷ 30 = $50. From the 21st through the 30th is 10 days. 10 × 50 = $500.',
  },
  {
    ask: 'A comp rents for $1,600 and has a garage worth about $100 a month that your unit lacks. What is the comp’s adjusted rent?',
    replies: ['$1,700', '$1,500', '$1,600', '$1,400'],
    right: 1,
    why: 'The comp has something yours does not, so it is worth more than your unit. Subtract the garage: 1,600 − 100 = $1,500.',
  },
  {
    ask: 'Rent is $1,200, so a vacant day costs $40. A $60-a-month cut on a 12-month lease breaks even if it fills the unit how many days sooner?',
    replies: ['9 days', '12 days', '18 days', '24 days'],
    right: 2,
    why: 'The cut costs 60 × 12 = $720 over the lease. Divided by $40 a day, that is 18 days of vacancy saved.',
  },
  {
    ask: 'A policy allows a co-signer for applicants short on income. A manager offers it to an applicant she likes, but not to another who missed by the same amount. What is wrong?',
    replies: [
      'Unequal treatment: an option in the policy must go to everyone who is eligible for it',
      'Nothing, since managers may use judgment',
      'The co-signer must be a relative',
      'Both applicants should pay a double deposit',
    ],
    right: 0,
    why: 'Written options exist so that people in the same position are treated the same. Offering one to a favorite is how discrimination claims start.',
  },
  {
    ask: 'A building has 50 units. Four are vacant and three more are on notice but still occupied. What is today’s occupancy?',
    replies: ['86%', '88%', '92%', '94%'],
    right: 2,
    why: '46 of 50 units are occupied today: 46 ÷ 50 = 92%. The three on notice still count today, and marketing for them should start now.',
  },
  {
    ask: 'A $1,200 deposit is held. Unpaid rent is $250 and cleaning beyond normal is $90. Faded paint is normal wear. What refund goes with the statement?',
    replies: ['$860', '$1,200', '$710', '$950'],
    right: 0,
    why: 'Deductions are 250 + 90 = $340. Faded paint is wear and is not charged. Refund: 1,200 − 340 = $860, itemized and on time.',
  },
  {
    ask: 'A new owner hands you the keys and asks you to start tomorrow. What should come first?',
    replies: [
      'Advertise every vacancy at once',
      'Sign the management agreement, open the trust account and collect the key documents',
      'Start repairs on whatever looks worst',
      'Raise every rent to the market level',
    ],
    right: 1,
    why: 'Authority, money handling and records come before action. Without a signed agreement and a trust account, even good work can put you and the owner at risk.',
  },
  {
    ask: 'A prospect writes: “I have two children. Is that okay here?” What is the best reply?',
    replies: [
      'Yes, but they must stay quiet',
      'We prefer adult residents',
      'Do not reply until you have asked the owner',
      'Give the rent, availability and house rules that apply to everyone, and offer showing times',
    ],
    right: 3,
    why: 'Family status is a protected class. Share the same facts and rules you give anyone, answer the same day, and say nothing that discourages the family.',
  },
  {
    ask: 'Which disclosure must be given before the lease is signed on an apartment built in 1962?',
    replies: ['A pet addendum', 'A parking addendum', 'The federal lead-based paint disclosure and pamphlet', 'A flood-zone map'],
    right: 2,
    why: 'Homes built before 1978 may contain lead-based paint, so federal law requires the disclosure and an EPA pamphlet before the lease is signed.',
  },
  {
    ask: 'A resident calls and says she smells gas in the kitchen. What do you tell her first?',
    replies: [
      'Open the windows and wait for maintenance tomorrow',
      'Check the stove knobs and relight the pilot',
      'Turn on the lights so she can see better',
      'Leave now, touch no switches, and call the gas company or 911 from outside',
    ],
    right: 3,
    why: 'Gas can explode from a spark, even a light switch. Get out, call from a safe place, and let the utility and fire department deal with it.',
  },
  {
    ask: 'You finished a practice leasing packet for your own apartment and have never managed real property. Which résumé line is honest?',
    replies: [
      'Managed a 20-unit apartment building',
      'Built a practice leasing packet: rent study, fair-housing-checked listing, screening policy',
      'Licensed leasing agent with two years’ experience',
      'Raised building occupancy by 10%',
    ],
    right: 1,
    why: 'It says what you made, with numbers, and calls it practice. The others claim jobs, licenses or results you do not have, and an interviewer will test them.',
  },
];
