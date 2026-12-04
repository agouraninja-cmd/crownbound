// HCA 301 — The Healthcare System. Professor Chidinma Ezeigwe, the Stewardship
// Room in the Commonweal Hall at Heartsease (stations: the demonstration table,
// the whiteboard wall; Winston the hospital controller; the healthcare dollar
// chart). Where care is delivered (clinics, hospitals, post-acute and long-term
// care), who pays (employer insurance, Medicare, Medicaid) and how a deductible
// and coinsurance work, how providers are paid (fee-for-service, DRGs,
// capitation, bundles, value-based payment) and the trade-offs among access,
// cost and quality. The United States, as it is today; where states or plans
// differ the lesson says so. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'hca301-1',
    title: 'Who delivers care: hospitals, clinics, long-term care',
    minutes: 12,
    goals: [
      'Name the main settings where care is delivered and what each is for',
      'Tell the main kinds of hospital apart, and who owns and runs them',
      'Follow one patient through the settings a real illness uses, in order',
    ],
    steps: [
      {
        say: 'Welcome to the Stewardship Room, and to HCA 301. I’m Professor Ezeigwe. I ran a hospital for years. Today you get the map of where care happens.',
        board: {
          title: 'HCA 301 · Lesson 1: Who Delivers Care',
          lines: [
            'Clinics and the front door of care',
            'Hospitals: kinds, owners, who runs them',
            'After the hospital: rehab, nursing homes, home care',
            'One patient, followed through all of it',
          ],
        },
      },
      { say: 'Most people picture a hospital when they hear “health care.” But most care never happens in one. Most of it happens in an office, a clinic or at home.' },
      { say: 'Here is a case to carry through the whole lesson. Mrs. Alvarez is 78. She slips on a wet kitchen floor and breaks her hip.' },
      { say: 'Count the places she may be over the next three months. Count the people who send a bill. That is the system, and it is what you will manage.' },
      {
        say: 'Think of care as a ladder. The higher the rung, the sicker the patient, and the more each hour costs.',
        board: {
          title: 'The ladder of settings',
          lines: [
            'Home and self-care: the cheapest, the most common',
            'Primary care office or clinic; urgent care',
            'Specialist, outpatient surgery center, imaging',
            'Hospital: emergency department, then inpatient beds',
            'ICU and tertiary care: the sickest, the costliest',
          ],
        },
      },
      { say: 'Primary care is the front door: a family doctor, pediatrician or nurse practitioner. They know you over years and send you onward when needed.' },
      { say: 'A federally qualified health center is a community clinic in an underserved area. It charges on a sliding scale by income.' },
      { say: 'Urgent care takes the cut or sprain that can’t wait for Tuesday. The emergency department takes anything that might kill you, and must see everyone.' },
      {
        check: {
          ask: 'A man has a sore throat and a mild fever on Saturday evening. His doctor’s office is closed. Which setting fits best?',
          replies: ['The intensive care unit', 'Urgent care', 'An ambulance to a trauma center', 'Wait for a nursing home bed'],
          right: 1,
          why: 'Urgent care fits: a problem that is not life-threatening but can’t wait. The ED costs several times as much for the same visit, and ICU and trauma care are for the critically ill.',
        },
      },
      {
        say: 'Hospitals come in several kinds. A manager needs to know which one she is working in, because the money works differently in each.',
        board: {
          title: 'Kinds of hospital',
          lines: [
            'Community hospital: general care for one town or area',
            'Academic medical center: teaches, researches, treats rare',
            'Critical access: small rural, up to 25 beds',
            'Specialty: heart, cancer, children’s, psychiatric',
            'Owners: nonprofit, for-profit, or government',
          ],
        },
      },
      { say: 'There are about 6,000 hospitals in the U.S. Most community hospitals are nonprofit. Others are for-profit, or owned by a county, a state or the VA.' },
      { say: 'A hospital is a strange organization. The board hires the CEO. But many of its doctors are not employees. They are a credentialed medical staff.' },
      { say: 'So a hospital manager runs the building, the nurses and the money, and has to persuade the physicians. Hold that thought. It comes back all term.' },
      {
        say: 'Now leave the hospital. When a patient needs care but not a hospital bed, the next rungs are called post-acute and long-term care.',
        board: {
          title: 'After the hospital',
          lines: [
            'Skilled nursing facility (SNF): daily nursing + therapy',
            'Inpatient rehab: intense therapy, a few hours a day',
            'Home health: a nurse or therapist visits at home',
            'Hospice: comfort care at the end of life',
            'Long-term care: help with daily living, for months or years',
          ],
        },
      },
      { say: 'Long-term care means help with bathing, dressing, meals. Nursing homes, assisted living and aides at home all provide it. It is not mainly medical.' },
      { say: 'Medicare covers a short skilled stay after a hospital stay. It does not pay for months of custodial help. Medicaid does, for those who qualify.' },
      {
        lab: {
          title: 'Mrs. Alvarez’s three months',
          at: 0,
          intro: 'Come over to the demonstration table. Winston drew Mrs. Alvarez’s hip fracture as a path. Walk it with me and pick each setting.',
          steps: [
            {
              do: 'Start in the emergency department',
              see: 'An ambulance brings her in. An X-ray shows a broken hip. A doctor admits her: she needs surgery and a bed. This is the hospital’s inpatient side now.',
            },
            {
              do: 'Follow her to surgery and the ward',
              see: 'A surgeon repairs the hip the next morning. She spends four nights as an inpatient. Her bill is already coming from several sources: the hospital, the surgeon, the anesthesiologist.',
            },
            {
              do: 'Choose where she goes next',
              ask: 'She can’t walk alone and needs daily nursing and therapy. She no longer needs a hospital bed. Where should she go?',
              replies: ['Home alone, with no help', 'A skilled nursing facility', 'Hospice care', 'Back to the emergency department'],
              right: 1,
              why: 'A skilled nursing facility gives daily nursing and therapy. Home alone would risk another fall, and hospice is for the end of life, not for recovery.',
            },
            {
              do: 'Check what pays for the long run',
              ask: 'Months later, she walks with a walker but needs help bathing and cooking. Which of these does Medicare generally NOT pay for?',
              replies: ['A nurse’s home visits after a stay', 'Months of help with bathing and meals', 'A follow-up visit with her doctor'],
              right: 1,
              why: 'Help with daily living is “custodial” care. Medicare does not pay for it long term. Families pay, or Medicaid does if she runs out of money and qualifies.',
            },
            {
              do: 'Close at the clinic',
              see: 'Six weeks on, she is back at her primary care office for a check-up. The clinic gets her records from four other organizations. Whether they arrive is a management problem.',
            },
          ],
          record: 'List every organization that touched Mrs. Alvarez’s care, in order.',
          after: 'Six or seven settings, and no single one of them in charge of the whole path. Managing the handoffs is half this profession.',
        },
      },
      {
        check: {
          ask: 'A small county has one hospital with 20 beds, 40 miles from the next. Which kind of hospital is it most likely?',
          replies: ['An academic medical center', 'A specialty cancer hospital', 'A critical access hospital', 'A skilled nursing facility'],
          right: 2,
          why: 'Critical access hospitals are small rural hospitals, with up to 25 inpatient beds, that Medicare pays closer to their costs so they can stay open. An academic center would be far larger.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a patient’s path through the system called “fragmented,” and what does a manager do about it?',
          look: ['handoff', 'records', 'settings', 'coordinat'],
          model: 'One illness uses many settings, run by different organizations with separate records and bills. Information can be lost at each handoff. A manager builds coordination: shared records, discharge planning and clear phone numbers to call.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: who pays for all of this. The answer is more complicated than you think, and it shapes everything a hospital does.' },
    ],
    recap: [
      'Care is a ladder: self-care, clinics and primary care, outpatient and urgent care, the hospital, then post-acute and long-term care.',
      'Hospitals differ: community, academic, critical access, specialty. Each is nonprofit, for-profit or government; its doctors often are not employees.',
      'Post-acute care (SNF, rehab, home health) follows a hospital stay. Long-term care is help with daily living; Medicare does not pay for it.',
      'A single illness crosses many settings and organizations. Managing the handoffs is a core job.',
    ],
    words: [
      { term: 'primary care', means: 'the first, ongoing point of care: a doctor or nurse practitioner who knows you' },
      { term: 'federally qualified health center', means: 'a community clinic in an underserved area that charges on a sliding scale by income' },
      { term: 'critical access hospital', means: 'a small rural hospital, up to 25 beds, paid by Medicare closer to its costs' },
      { term: 'academic medical center', means: 'a hospital tied to a medical school that teaches, does research and treats rare cases' },
      { term: 'skilled nursing facility', means: 'a place for recovery with daily nursing and therapy, often right after a hospital stay' },
      { term: 'post-acute care', means: 'care after a hospital stay: rehab, skilled nursing, home health' },
      { term: 'long-term care', means: 'help with daily living such as bathing and meals, for months or years' },
      { term: 'medical staff', means: 'the physicians a hospital approves to treat patients there, often not its employees' },
    ],
    homework: {
      deed: 'Map the care settings within 15 minutes of where you live',
      how: 'Search a map for your area. Find one example of each: a primary care clinic, an urgent care, a hospital, a nursing home. For the hospital, find out whether it is nonprofit, for-profit or government (its website or the state’s hospital list will say). Write six lines.',
      link: 'https://www.medicare.gov/care-compare/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'hca301-2',
    title: 'Who pays: private insurance, Medicare and Medicaid',
    minutes: 13,
    goals: [
      'Name the main payers and who each covers',
      'Explain a premium, deductible, copay, coinsurance and out-of-pocket maximum',
      'Work out what a patient pays on a bill under a plan’s cost-sharing',
    ],
    steps: [
      {
        say: 'Last time: where care happens. Today: who pays. Winston’s department budget sits on top of the answer.',
        board: {
          title: 'Lesson 2: Who Pays',
          lines: [
            'Private insurance, mostly through an employer',
            'Medicare: the federal program for older adults',
            'Medicaid: the federal-state program for low incomes',
            'The patient’s share: deductible, copay, coinsurance',
          ],
        },
      },
      { say: 'The first thing to learn is what insurance is. Many people pool a little money each month. A few get very sick, and the pool pays for them.' },
      { say: 'The monthly price of being in the pool is the premium. It is paid whether you use care or not. Then, when you do use care, you share the cost.' },
      {
        say: 'There are four words for that sharing. You will use them for the rest of your career, so copy this down.',
        board: {
          title: 'Cost sharing: four words',
          lines: [
            'Premium: the monthly price of having the plan',
            'Deductible: what you pay first, each year, before it pays',
            'Copay: a flat fee, like $30 a visit',
            'Coinsurance: a percentage, like 20% of the bill',
            'Out-of-pocket maximum: the most you pay in a year',
          ],
        },
      },
      { say: 'Let me work one. A plan has a $1,000 deductible and 20% coinsurance. You have a $4,000 hospital bill. You pay the first $1,000.' },
      { say: 'That leaves $3,000. You pay 20% of it, $600. Your share is $1,600, and the plan pays $2,400. Deductible first, then coinsurance.' },
      {
        solve: {
          title: 'What does the patient owe?',
          prompt: 'A plan has a $1,500 deductible, 20% coinsurance and a $5,000 out-of-pocket maximum. A hospital bill, all covered, is $10,000. How much does the patient pay?',
          answer: 3200,
          unit: 'dollars',
          accept: ['$3,200', '3200.00'],
          hints: [
            'Start with the deductible: the patient pays the first $1,500.',
            'That leaves $10,000 − $1,500 = $8,500. Coinsurance is 20% of that.',
            '20% of $8,500 is $1,700. Add the deductible, and check it is under the $5,000 maximum.',
          ],
          solution: 'Deductible: $1,500. Remaining bill: $10,000 − $1,500 = $8,500. Coinsurance: 20% × $8,500 = $1,700. Total: $1,500 + $1,700 = $3,200. That is under the $5,000 maximum, so the maximum does not apply.',
          after: 'A $10,000 bill did not cost the patient $10,000, and a huge bill would stop at $5,000. That cap is what makes insurance insurance.',
        },
      },
      {
        say: 'Now who is in the pool. Most Americans under 65 are covered through an employer, which pays much of the premium. That is about half the country.',
        board: {
          title: 'Who covers whom',
          lines: [
            'Employer plans: about half of Americans',
            'Medicare: 65 and older, and some with disabilities',
            'Medicaid: low-income children, adults, disabled people',
            'Marketplace plans: people with no employer plan',
            'Uninsured: under one in ten',
          ],
        },
      },
      { say: 'Insurers don’t just pay. They build a network of doctors and hospitals and negotiate prices with them. Go out of network, and you may pay much more.' },
      {
        say: 'Medicare is the federal program for people 65 and older, and for some younger people with disabilities. It has parts. Learn the letters.',
        board: {
          title: 'Medicare’s parts',
          lines: [
            'Part A: hospital stays, skilled nursing, hospice',
            'Part B: doctors, outpatient care, preventive care',
            'Part C: Medicare Advantage — private plans doing A and B',
            'Part D: prescription drugs',
            'Original Medicare has no cap on what a patient may owe',
          ],
        },
      },
      { say: 'That last line surprises people. Parts A and B have no out-of-pocket maximum. Many add supplemental coverage or choose Medicare Advantage.' },
      { say: 'Medicaid is different. It is run by each state with a federal match, for people with low incomes. About one in five Americans is on it.' },
      { say: 'Eligibility varies by state. Under the Affordable Care Act, most states cover adults up to about 138 percent of the poverty line. Some have not.' },
      {
        check: {
          ask: 'A 70-year-old retiree needs a knee replacement in the hospital. Which program is most likely to pay first?',
          replies: ['Medicaid, because knees are expensive', 'The Veterans Affairs program, always', 'Medicare, Part A for the stay and Part B for the doctors', 'An employer plan, which must pay everyone'],
          right: 2,
          why: 'At 70 he is Medicare-eligible. Part A covers the hospital stay and Part B the surgeon and other doctors. Medicaid depends on low income, and an employer plan only if he still works there.',
        },
      },
      {
        check: {
          ask: 'With none of a $2,000 deductible paid yet this year, a patient gets a covered $1,200 bill. Coinsurance is 20%. What does the patient pay?',
          replies: ['$240', '$960', '$1,200', '$2,000'],
          right: 2,
          why: 'The bill never reaches the deductible, so the patient pays all $1,200. Coinsurance starts only after the deductible is met. Early in the year, this surprises many people.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the difference between a deductible and coinsurance, and between Medicare and Medicaid.',
          example: 'A deductible is a dollar amount I pay first each year. Coinsurance is a percentage I pay after that. Medicare is federal and based on age; Medicaid is run by states and based on income.',
        },
      },
      { pause: PAUSE },
      { say: 'Now you can read an insurance card. Next time: how the people who give care are paid by all these payers. It changes how they behave.' },
    ],
    recap: [
      'Insurance pools risk. A premium is the monthly price; the deductible comes first, then coinsurance or copays, up to an out-of-pocket maximum.',
      'Employer plans cover about half of Americans. Medicare covers people 65 and older and some younger people with disabilities, in Parts A, B, C and D.',
      'Medicaid is run by the states with a federal match, for people with low incomes. About one in five Americans is on it.',
      'A patient’s share on a bill: deductible first, then coinsurance on the rest, stopping at the out-of-pocket maximum.',
    ],
    words: [
      { term: 'premium', means: 'the monthly price of having an insurance plan, paid whether or not you use care' },
      { term: 'deductible', means: 'what the patient pays each year before the plan starts paying' },
      { term: 'copay', means: 'a flat fee the patient pays for a service, such as $30 for a visit' },
      { term: 'coinsurance', means: 'a percentage of the bill the patient pays after the deductible' },
      { term: 'out-of-pocket maximum', means: 'the most a patient pays in a year; the plan pays all covered costs beyond it' },
      { term: 'network', means: 'the doctors and hospitals an insurer has agreed prices with' },
      { term: 'Medicare Advantage', means: 'Part C: private plans that provide a beneficiary’s Medicare benefits' },
      { term: 'Medicaid', means: 'the joint federal and state program that covers people with low incomes' },
    ],
    homework: {
      deed: 'Read a real plan’s summary and find its deductible and out-of-pocket max',
      how: 'Get a Summary of Benefits and Coverage for any plan: your own, a parent’s, or a sample from your school or an employer. Find the premium, the deductible, the coinsurance or copays and the out-of-pocket maximum. Then work what you would pay on a $6,000 bill. Show the steps.',
      link: 'https://www.healthcare.gov/glossary/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'hca301-3',
    title: 'How providers are paid: fee-for-service to value',
    minutes: 13,
    goals: [
      'Explain fee-for-service, a fixed payment per case, and capitation',
      'Say what each payment method rewards and what it risks',
      'Work out whether a hospital gains or loses on a fixed payment',
    ],
    steps: [
      {
        say: 'Last time: who pays. Today: how they pay. The method matters more than the amount. It decides what a doctor and a hospital want to do.',
        board: {
          title: 'Lesson 3: How Providers Are Paid',
          lines: [
            'Fee-for-service: pay for every service',
            'A fixed payment per case (the DRG)',
            'Capitation: a fixed payment per person per month',
            'Value-based payment: pay for results',
          ],
        },
      },
      { say: 'Start with the oldest method. You do something. You bill for it. You are paid for it. That is fee-for-service.' },
      { say: 'Every service has a code and a price on a fee schedule. An office visit, an X-ray, an operation. Add up the services, and that is the bill.' },
      { say: 'It looks fair. But think about what it rewards. More visits, tests and procedures mean more income. Nothing rewards prevention or restraint.' },
      {
        say: 'In 1983, Medicare changed how it pays hospitals, and the change spread. It pays a fixed amount for the whole stay, set by the diagnosis.',
        board: {
          title: 'The fixed payment per case',
          lines: [
            'Medicare sorts stays into diagnosis-related groups (DRGs)',
            'Each DRG has one set payment, whatever the stay costs',
            'Cost below payment: the hospital keeps the difference',
            'Cost above payment: the hospital absorbs the loss',
            'Reward: efficiency. Risk: skimping on care',
          ],
        },
      },
      { say: 'Say Medicare pays $12,000 for a pneumonia stay. If your hospital treats it for $10,000, you keep $2,000. If it costs you $13,500, you lose $1,500.' },
      { say: 'Suddenly the hospital wants shorter stays and fewer unneeded tests. That is the good side. The bad side is discharging people too soon.' },
      {
        solve: {
          title: 'The margin on one case',
          prompt: 'Medicare pays a hospital a fixed $9,800 for a heart failure stay. This patient’s stay costs the hospital $11,300. By how much did the hospital lose? Give a positive number.',
          answer: 1500,
          unit: 'dollars',
          accept: ['$1,500', '-1500', '−1500'],
          hints: [
            'Compare what the hospital is paid with what the stay cost.',
            'Payment minus cost is $9,800 − $11,300.',
          ],
          solution: 'Payment: $9,800. Cost: $11,300. Payment − cost = −$1,500. The hospital lost $1,500 on this patient. If the average stay costs less than $9,800, it still comes out ahead.',
          after: 'Notice that it is the average that counts. A hospital doesn’t need to win every case. It needs to manage costs across all of them.',
        },
      },
      {
        say: 'Now flip the unit. Capitation pays a fixed amount per person per month, whether or not that person gets any care.',
        board: {
          title: 'Capitation',
          lines: [
            'A plan pays a group a fixed amount per member per month',
            'Example: 1,000 members × $40 a month = $40,000 a month',
            'Members healthy: the group keeps the surplus',
            'Members sick: the group absorbs the extra cost',
            'Reward: prevention. Risk: denying care.',
          ],
        },
      },
      { say: 'Here the incentive points the other way from fee-for-service. The group wins by keeping people healthy and out of the hospital.' },
      { say: 'Real systems mix these. Each method pushes in some direction, and the safeguards are quality measures and the patient’s right to move to another plan.' },
      {
        check: {
          ask: 'A clinic is paid $40 per member per month, no matter how often members visit. What would the clinic most want?',
          replies: ['As many visits as possible', 'Members who stay healthy and avoid costly care', 'Higher prices for each test', 'Fewer members, with more visits'],
          right: 1,
          why: 'The payment is fixed per person, so the clinic gains by preventing illness and treating early. The danger on the other side is skimping, which is why quality is also measured.',
        },
      },
      {
        say: 'Value-based payment is the effort to pay for results, not volume. It keeps a payment and adds a quality test to it. There are several forms.',
        board: {
          title: 'Value-based payment',
          lines: [
            'Pay for performance: a bonus or penalty on quality scores',
            'Bundled payment: one price for a whole episode of care',
            'Accountable care organization: shares savings if quality holds',
            'Medicare lowers pay up to 3% for too many readmissions',
          ],
        },
      },
      { say: 'A bundle is one price for a hip replacement, operation through rehab. Everyone in the chain now cares if the patient lands back in the hospital.' },
      { say: 'An accountable care organization is held to its patients’ total cost and quality. If it spends less and quality holds, it shares the savings.' },
      {
        lab: {
          title: 'Which way does the money push?',
          at: 1,
          intro: 'Come to the whiteboard wall. Winston has drawn four payment methods in columns. We’ll mark which behavior each rewards.',
          steps: [
            {
              do: 'Read the fee-for-service column',
              see: 'Under it, Winston wrote: “more visits, more scans, more procedures.” The arrow points up with volume.',
            },
            {
              do: 'Read the fixed-payment-per-case column',
              ask: 'A hospital paid a fixed amount for each stay would most want to…',
              replies: ['Keep patients longer', 'Add more tests per patient', 'Treat each stay efficiently'],
              right: 2,
              why: 'The payment is the same whatever the stay costs, so every dollar saved is kept. That rewards efficiency, and risks sending patients home too early.',
            },
            {
              do: 'Read the capitation column',
              ask: 'Under capitation, what is the main risk to patients?',
              replies: ['Too many procedures', 'Too little care, to save money', 'Higher premiums, every time'],
              right: 1,
              why: 'The group keeps what it does not spend, so the temptation is to under-treat. Fee-for-service risks too much care. Capitation risks too little.',
            },
            {
              do: 'Read the value-based column',
              see: 'Winston added a note: “Pay for the result — the knee that works at one year, not the number of visits.” It is harder to measure, and that is the whole difficulty.',
            },
          ],
          record: 'For each of the four methods, write what it rewards and what it risks.',
          after: 'No method is neutral. Choose the payment, and you have chosen the behavior. Good managers ask what a contract will make their people do.',
        },
      },
      {
        check: {
          ask: 'Medicare cuts a hospital’s payments because too many patients return within 30 days. What is this an example of?',
          replies: ['Capitation', 'A fee schedule', 'Pay for performance on quality', 'A premium'],
          right: 2,
          why: 'It is a quality penalty tied to an outcome, readmissions. That is value-based payment. Capitation is a fixed amount per person, not a penalty for results.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why might a doctor behave differently under fee-for-service than under capitation?',
          look: ['volume', 'prevention', 'incentive', 'fixed'],
          model: 'Under fee-for-service, more services mean more income, so the incentive is volume. Under capitation, the payment is fixed per person, so the incentive is to keep people healthy and avoid unnecessary care, and the danger is too little care.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: access, cost and quality. Everything we learned goes into one hard question: what do we want from this system, and what will we give up?' },
    ],
    recap: [
      'Fee-for-service pays per service: volume. A fixed payment per case (DRG) rewards efficiency. Capitation pays per person: prevention.',
      'Each method has a built-in risk: too much care, too early a discharge, or too little care.',
      'A hospital gains or loses by comparing the fixed payment with its cost for the case. The average over many cases is what counts.',
      'Value-based payment ties money to quality: bonuses and penalties, bundles and accountable care organizations.',
    ],
    words: [
      { term: 'fee-for-service', means: 'payment for each service provided, so more services means more income' },
      { term: 'DRG', means: 'diagnosis-related group: a category of hospital stay with one fixed Medicare payment' },
      { term: 'capitation', means: 'a fixed payment per person per month, whether or not the person gets care' },
      { term: 'bundled payment', means: 'one price for a whole episode of care, such as a joint replacement and its rehab' },
      { term: 'accountable care organization', means: 'a group of providers that shares savings if it controls cost and keeps quality up' },
      { term: 'value-based payment', means: 'payment tied to quality and cost results rather than volume of services' },
      { term: 'readmission', means: 'a return to the hospital soon after discharge, often counted within 30 days' },
    ],
    homework: {
      deed: 'Find out how one provider near you is paid, and by whom',
      how: 'Pick a clinic or hospital you know. Search its website or news for the words “accountable care,” “bundled payment” or “Medicare Advantage.” Write which payment methods it appears to use and what behavior each would reward. If you find nothing, say so and say what you could ask its billing office.',
      link: 'https://www.cms.gov/priorities/innovation/overview',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'hca301-4',
    title: 'Access, cost and quality in the United States',
    minutes: 13,
    goals: [
      'Define access, cost and quality, and what each includes',
      'Explain why improving one of the three usually pressures another',
      'Write a short recommendation that weighs all three',
    ],
    steps: [
      {
        say: 'You have the map and the money. Now the hard question: what is the system for? Three goals, and they pull against each other.',
        board: {
          title: 'Lesson 4: Access, Cost, Quality',
          lines: [
            'Access: can people get care?',
            'Cost: what does it take to provide it?',
            'Quality: is it good, safe and fair?',
            'The trade-off between the three',
          ],
        },
      },
      { say: 'Look at the healthcare dollar chart. The U.S. spends about one dollar in six of its economy on health care, more per person than any other country.' },
      { say: 'If more spending bought clear leadership in health, that would be easy to defend. Whether it does is exactly what this lesson is about.' },
      {
        say: 'Access first. It is not just having an insurance card. It is whether you can get the right care, in time, at a price you can pay.',
        board: {
          title: 'Four doors to access',
          lines: [
            'Coverage: do you have insurance, and is it enough?',
            'Cost: can you afford the share you owe?',
            'Place: is a provider within reach? (rural areas)',
            'Time: how long is the wait for an appointment?',
          ],
        },
      },
      { say: 'Being insured is not the same as being able to afford care. A family with a $7,000 deductible may skip a visit. That is called being underinsured.' },
      { say: 'And distance matters. Some rural counties have no hospital within an hour and too few doctors. A closure there is an access story, too.' },
      {
        check: {
          ask: 'A family has insurance, but the nearest pediatrician is 90 minutes away and booked for six weeks. Which part of access is the problem?',
          replies: ['Coverage', 'Place and time', 'Quality', 'Premium'],
          right: 1,
          why: 'They have coverage. The problem is distance and waiting time. Access has several doors, and an insurance card opens only one.',
        },
      },
      {
        say: 'Cost next. Spending is the number of services times the price of each. U.S. prices run high, and so does administration, the paperwork of billing.',
        board: {
          title: 'Why costs run high',
          lines: [
            'Prices: higher for the same service than in other countries',
            'Administration: billing, insurance claims, coding',
            'Aging population and chronic disease',
            'New technology and drugs',
            'Fee-for-service volume',
          ],
        },
      },
      { say: 'Experts argue about how much each cause weighs. They agree on where the pain lands: employers, families and governments, in premiums, taxes and bills.' },
      {
        say: 'Quality is the hardest to see. A widely used list from the Institute of Medicine names six aims. Copy them down.',
        board: {
          title: 'Six aims of quality',
          lines: [
            'Safe: no harm from the care meant to help',
            'Effective: what works, given to those it helps',
            'Patient-centered: respects the person’s needs',
            'Timely: no harmful waits',
            'Efficient: no waste. Equitable: the same quality for all',
          ],
        },
      },
      { say: 'Quality can be measured: infections, readmissions, whether a heart attack patient gets the right drug fast. It varies from one hospital to the next.' },
      {
        check: {
          ask: 'A hospital cuts its nursing staff to save money. Infections and falls then rise. Which corner of the triangle did it trade away?',
          replies: ['Access', 'Cost', 'Quality', 'Coverage'],
          right: 2,
          why: 'Fewer nurses cut cost, but patient safety, a part of quality, suffered. Savings that quietly lower quality often cost more later in readmissions and lawsuits.',
        },
      },
      {
        say: 'Now put the three together. People call it the iron triangle. Push on one corner, and another gives.',
        board: {
          title: 'The iron triangle',
          lines: [
            'Widen access: more people use care, so cost rises',
            'Cut cost: fewer services, so access or quality may fall',
            'Raise quality: more staff and process, so cost rises',
            'Improving all three at once takes new ways of working',
          ],
        },
      },
      { say: 'The Triple Aim says try anyway: better patient experience, better population health, lower cost per person. (Institute for Healthcare Improvement.)' },
      {
        lab: {
          title: 'A county hospital at the crossroads',
          at: 1,
          intro: 'Back to the whiteboard wall. A rural county’s hospital loses money. The board has three proposals up here. Let’s weigh them.',
          steps: [
            {
              do: 'Read proposal A: close the hospital',
              see: 'It stops the loss and saves money. But the next ER is 50 minutes away, and the county’s ambulance crews would be on the road far longer per call.',
            },
            {
              do: 'Ask what A trades away',
              ask: 'Closing the hospital mainly gains one corner of the triangle. Which one does it gain, and which does it hurt?',
              replies: ['Gains cost; hurts access', 'Gains access; hurts cost', 'Gains quality; hurts cost'],
              right: 0,
              why: 'Closing saves money (cost) but people lose nearby care (access). A far hospital may be better at big problems, but a longer ambulance ride harms heart attack and stroke patients.',
            },
            {
              do: 'Read proposal B: convert to critical access',
              see: 'It becomes a small hospital with up to 25 beds, ER care and outpatient clinics, paid by Medicare closer to its costs. Complex surgery goes elsewhere.',
            },
            {
              do: 'Judge proposal B',
              ask: 'What is the strongest reason to prefer B to A?',
              replies: ['It will be profitable', 'It keeps emergency care nearby at a lower cost', 'It raises quality of every service'],
              right: 1,
              why: 'B keeps local emergency access while cutting expensive inpatient services. It is rarely profitable, and complex surgery moves away, so it is a compromise, not a win in every corner.',
            },
          ],
          record: 'Write which proposal you would back, and which corner of the triangle you would be choosing to protect.',
          after: 'There is no answer with no cost. A good administrator names what is given up, and says it out loud.',
        },
      },
      {
        say: 'Now you write one. This is the real task of a manager or an adviser: a short recommendation that names all three corners.',
      },
      {
        code: {
          title: 'The recommendation',
          kind: 'write',
          prompt: 'A rural county’s only hospital loses money. Write a short recommendation (one paragraph) to the county board: say what to do, and name what it does for access, cost and quality.',
          starter: 'I recommend that the county ',
          tests: [
            { name: 'Makes a recommendation', uses: 'recommend', flags: 'i' },
            { name: 'Mentions access', uses: 'access', flags: 'i' },
            { name: 'Mentions cost', uses: 'cost|money|spend|save|loss', flags: 'i' },
            { name: 'Mentions quality', uses: 'quality|safe|outcome', flags: 'i' },
            { name: 'Names a trade-off', uses: '\\b(but|however|although)\\b|trade|give up|at the price', flags: 'i' },
            { name: 'One paragraph', paragraphs: [1, 1] },
            { name: '45 to 130 words', words: [45, 130] },
          ],
          hints: [
            'Say what you would do first, in one sentence, like “keep a small hospital open as a critical access hospital.”',
            'Then one sentence each on access, cost and quality. Use “but” or “however” to name what the choice gives up.',
          ],
          solution: 'I recommend that the county convert the hospital to a critical access hospital. This protects access, because the emergency room and clinics stay within a short drive for people who live far from any other care. It cuts cost, since Medicare pays such hospitals closer to their actual costs and expensive inpatient services are dropped. Quality should hold for emergencies and routine care, but patients needing complex surgery will have to travel, and that is the trade-off the board should accept knowingly.',
          review: 'A good recommendation states a clear choice, then says what it does for each of access, cost and quality, and admits what it gives up. Reward honesty about the trade-off over a promise of improvement on every corner.',
          after: 'That is a real memo. Clear choice, three corners, and the price of the choice named. You could hand that to a board.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does the iron triangle make health policy so hard?',
          look: ['access', 'cost', 'quality', 'trade'],
          model: 'Improving one of access, cost and quality usually pressures another. Covering more people raises cost. Cutting cost can reduce access or quality. So every choice trades one for another, and leaders have to decide which to protect.',
        },
      },
      { pause: PAUSE },
      { say: 'That is HCA 301: the settings, the payers, the payment methods and the trade-offs. Next, HCA 302 puts numbers to all of it. Well done.' },
    ],
    recap: [
      'Access is more than coverage: it is cost, distance and waiting time too. Being insured can still mean being underinsured.',
      'Costs run high in the U.S. through prices, administration, an aging population and new technology.',
      'Quality has six aims: safe, effective, patient-centered, timely, efficient and equitable.',
      'The iron triangle: improving one of access, cost and quality tends to pressure another. Leaders name the trade-off.',
    ],
    words: [
      { term: 'access', means: 'whether people can get the right care, in time, at a price they can pay' },
      { term: 'underinsured', means: 'having insurance whose cost sharing is so high that care is still unaffordable' },
      { term: 'quality', means: 'how safe, effective, timely, efficient, equitable and patient-centered care is' },
      { term: 'iron triangle', means: 'the idea that access, cost and quality trade off against each other' },
      { term: 'Triple Aim', means: 'better patient experience and population health at lower cost per person' },
      { term: 'administrative cost', means: 'money spent on billing, claims and paperwork rather than on care itself' },
    ],
    homework: {
      deed: 'Compare two hospitals near you on a quality measure',
      how: 'Use the Medicare Care Compare site to find two hospitals near you. Note each one’s overall star rating and one safety or readmission measure. Write four sentences: which does better, which corner of the triangle your finding touches, and one thing the numbers can’t tell you.',
      link: 'https://www.medicare.gov/care-compare/',
    },
  },
];

// ─────────────────────────────────────────────────────────────── The final test
export const EXAM = [
  {
    ask: 'A patient needs daily nursing and therapy after a hospital stay but no longer needs a hospital bed. Which setting fits?',
    replies: ['An urgent care center', 'A skilled nursing facility', 'A federally qualified health center', 'An academic medical center'],
    right: 1,
    why: 'A skilled nursing facility gives daily nursing and therapy for recovery. Urgent care and clinics do not offer daily inpatient-style care, and an academic center is a hospital.',
  },
  {
    ask: 'A small rural hospital with 22 beds is paid by Medicare closer to its costs so it can stay open. What is it called?',
    replies: ['A specialty hospital', 'A teaching hospital', 'A critical access hospital', 'A long-term care facility'],
    right: 2,
    why: 'Critical access hospitals are small rural hospitals, with up to 25 inpatient beds, that Medicare pays closer to cost. That keeps emergency care available in places too small to support a larger one.',
  },
  {
    ask: 'Which service does Medicare generally NOT pay for over the long term?',
    replies: ['Months of help with bathing and meals', 'A hospital stay for pneumonia', 'A surgeon’s fee', 'A doctor visit for a check-up'],
    right: 0,
    why: 'Help with daily living is custodial care. Medicare covers short skilled stays and medical care, but not months of custodial help. Medicaid does pay for it for those who qualify.',
  },
  {
    ask: 'A plan has a $2,000 deductible and 20% coinsurance. A patient has a covered $7,000 bill, with no other costs that year. What does the patient pay?',
    replies: ['$1,400', '$2,000', '$3,000', '$7,000'],
    right: 2,
    why: 'Deductible first: $2,000. The rest is $5,000, and 20% is $1,000. Total $3,000, assuming it is under the plan’s out-of-pocket maximum.',
  },
  {
    ask: 'What does the out-of-pocket maximum do?',
    replies: ['It sets the monthly premium', 'It caps what the patient pays for covered care in a year', 'It lets the patient skip the deductible', 'It limits what a hospital may charge Medicare'],
    right: 1,
    why: 'After the patient has paid the maximum in a year, the plan pays covered costs in full. It is the protection that makes a very large bill survivable.',
  },
  {
    ask: 'Which program is run by each state with a federal match and covers people with low incomes?',
    replies: ['Medicare Part A', 'Medicaid', 'Medicare Advantage', 'An employer plan'],
    right: 1,
    why: 'Medicaid is the joint federal-state program based on income. Medicare is federal and based mainly on age, and employer plans are private.',
  },
  {
    ask: 'Medicare pays a hospital a fixed $8,000 for a stay in a DRG. A stay costs the hospital $6,500. What happened?',
    replies: ['The hospital lost $1,500', 'The hospital gained $8,000', 'The hospital broke even', 'The hospital kept $1,500'],
    right: 3,
    why: 'The payment is fixed, so the hospital keeps the difference: $8,000 − $6,500 = $1,500. That rewards efficiency. If the stay had cost more than $8,000, it would have lost money.',
  },
  {
    ask: 'A clinic is paid a fixed amount per member per month. What is its greatest incentive, and its greatest risk?',
    replies: ['Do more procedures; the risk is waste', 'Keep patients longer; the risk is delay', 'Raise prices; the risk is losing members', 'Keep people healthy; the risk is under-treating'],
    right: 3,
    why: 'Under capitation the clinic keeps what it does not spend, so prevention pays and under-treatment is the danger. Fee-for-service has the opposite pair: too much care.',
  },
  {
    ask: 'A county has coverage for all, but patients wait three months for a specialist two hours away. Which corner of the triangle is weak?',
    replies: ['Access, in place and time', 'Cost, because of the premium', 'Quality, because of the specialists’ training', 'Administration'],
    right: 0,
    why: 'Coverage is only one door. Distance and waiting time are other parts of access, and they can fail even when everyone is insured.',
  },
  {
    ask: 'A hospital adds nurses to reduce patient harm, and its costs rise. Which idea does this illustrate?',
    replies: ['The Triple Aim guarantees savings', 'Fee-for-service always lowers cost', 'Improving quality can pressure cost', 'Access never trades off with cost'],
    right: 2,
    why: 'Better quality often takes more staff or process, which costs money. That is the iron triangle. Good leaders look for ways to improve one corner without damaging the others.',
  },
];
