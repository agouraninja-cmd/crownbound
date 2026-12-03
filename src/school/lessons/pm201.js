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
];
