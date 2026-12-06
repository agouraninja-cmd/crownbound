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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'hca301-5',
    title: 'Working out what a patient owes',
    minutes: 12,
    goals: [
      'Work a bill in the right order: allowed amount, deductible, coinsurance, cap',
      'Stop at the out-of-pocket maximum when the year’s limit is near',
      'Check your own answer before you tell a patient a number',
    ],
    steps: [
      {
        say: 'Welcome to Unit 2: practice. In lesson 2 you met the four cost-sharing words. Today you use them on realistic bills until the order is automatic.',
        board: {
          title: 'HCA 301 · Lesson 5: What the Patient Owes',
          lines: [
            'Always start from the allowed amount, not the charge',
            'Copay, deductible, coinsurance, in that order',
            'The out-of-pocket maximum ends the sharing',
            'Check: patient share + plan share = allowed',
          ],
        },
      },
      { say: 'Patients ask “What will I owe?” all day. In a hospital, patient access staff and nurse navigators answer. In a clinic, the front desk does.' },
      { say: 'A wrong number is not a small mistake. People skip care they think they cannot afford, or are shocked by a bill later. So we work carefully.' },
      {
        say: 'Here is the order to work in. Copy it down. Every bill in this lesson goes through these steps.',
        board: {
          title: 'The order of work',
          lines: [
            '1. Covered, and is the provider in network?',
            '2. Find the plan’s allowed amount for the service',
            '3. Flat copay? Then that is the patient’s share',
            '4. Otherwise: deductible still owed, then coinsurance',
            '5. Never above the out-of-pocket maximum left',
          ],
        },
      },
      { say: 'The allowed amount is what the plan and the provider agreed the service is worth. A hospital may charge $2,800 for an MRI and be allowed $1,200.' },
      {
        say: 'Worked case. Marcus’s plan: $1,500 deductible, 20% coinsurance, $4,000 out-of-pocket maximum. So far this year he has paid $400 toward the deductible.',
        board: {
          title: 'Marcus’s MRI',
          lines: [
            'Charge $2,800   Allowed $1,200',
            'Deductible left: $1,500 − $400 = $1,100',
            'Allowed $1,200 − $1,100 = $100 still to share',
            'Coinsurance: 20% × $100 = $20',
            'Marcus owes $1,100 + $20 = $1,120',
          ],
        },
      },
      { say: 'Notice what we never used: the $2,800 charge. In network, the provider writes off the gap between charge and allowed amount. Marcus never owes it.' },
      {
        check: {
          ask: 'A clinic charges $200 for a visit. The plan allows $90, and the plan has a flat $25 copay for office visits. What does the patient pay?',
          replies: ['$25', '$90', '$200', '$65'],
          right: 0,
          why: 'A flat copay is the patient’s whole share for that visit: $25. The plan pays the other $65 of the $90 allowed, and the clinic writes off the $110 gap.',
        },
      },
      { say: 'Now you try one. Same plan as Marcus: $1,500 deductible, 20% coinsurance, $4,000 maximum. Dana has paid nothing yet this year.' },
      {
        solve: {
          title: 'Dana’s surgery',
          prompt: 'Dana has a covered surgery in network. The plan’s allowed amount is $9,000. Her deductible is $1,500 (nothing paid yet), coinsurance is 20%, and the out-of-pocket maximum is $4,000. What does Dana owe?',
          answer: 3000,
          unit: 'dollars',
          hints: [
            'Start with the deductible: she owes all $1,500 of it first.',
            'Coinsurance applies to what is left of the allowed amount: $9,000 − $1,500 = $7,500. Take 20% of that.',
            '$1,500 + $1,500 = $3,000. Is that under the $4,000 maximum? Yes, so that is her share.',
          ],
          solution: 'Deductible $1,500. Remaining allowed amount: $9,000 − $1,500 = $7,500. Coinsurance: 20% × $7,500 = $1,500. Total $3,000, under the $4,000 maximum.',
          after: 'Good. Deductible first, coinsurance on the rest, then check the cap.',
        },
      },
      { say: 'Late in the year the cap matters most. Once a patient has paid the maximum, the plan pays covered in-network care in full for the rest of the year.' },
      {
        solve: {
          title: 'Late in the year',
          prompt: 'Same plan. Later in the year Dana has paid $3,200 toward her $4,000 out-of-pocket maximum (the deductible is met). A covered stay has an allowed amount of $20,000. What does she owe?',
          answer: 800,
          unit: 'dollars',
          hints: [
            'Twenty percent of $20,000 would be $4,000. But there is a limit.',
            'How much room is left under the maximum? $4,000 − $3,200.',
            'Only $800 is left to reach the cap, so that is the most she can owe.',
          ],
          solution: 'Coinsurance would be 20% × $20,000 = $4,000. But only $4,000 − $3,200 = $800 remains before the maximum, so she owes $800.',
          after: 'That is why a patient with a huge bill late in the year may owe far less than the percentage suggests.',
        },
      },
      {
        say: 'Now how to check yourself. Three tests, fast. The patient never owes more than the allowed amount. Never more than the cap has left.',
        board: {
          title: 'Check your own answer',
          lines: [
            'Patient share + plan share = allowed amount',
            'Patient share ≤ allowed amount',
            'Patient share ≤ out-of-pocket maximum still left',
            'Did I use the allowed amount, not the charge?',
          ],
        },
      },
      {
        check: {
          ask: 'A patient says: “My insurance paid nothing on a $900 bill.” The insurer shows it processed and covered the claim. Why?',
          replies: ['The plan never received the claim', 'The charge went to her unmet deductible', 'Whether the hospital is nonprofit', 'Whether she has Medicare'],
          right: 1,
          why: 'Early in the year, a covered bill often lands entirely on the deductible, so the plan pays nothing yet. That is not an error. It is how the deductible works.',
        },
      },
      { say: 'One warning: out of network is a different calculation. The allowed amount, the deductible and the bill for the gap can all differ.' },
      {
        check: {
          ask: 'For a covered, in-network service, which statement is always true?',
          replies: ['The patient pays the full charge', 'The plan pays the full charge', 'The patient’s share plus the plan’s share equals the allowed amount', 'The patient pays the allowed amount'],
          right: 2,
          why: 'In network, the two shares add up to the allowed amount. The charge is not part of the sum, and the patient pays only their share.',
        },
      },
      {
        note: {
          prompt: 'Write the five steps in your own words, as you would explain them to a patient at the front desk.',
          example: 'First I check the provider is in network, then…',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: who is first in line to pay when a patient has more than one kind of coverage. Registration asks, and the answer changes the bill.' },
    ],
    recap: [
      'Work a bill in order: in network, allowed amount, copay or deductible, coinsurance, then the out-of-pocket cap.',
      'The charge is not the price. In network, the patient and the plan together pay the allowed amount.',
      'Late in the year the cap can make the patient’s share far smaller than the percentage suggests.',
      'Check: shares add up to the allowed amount, and the patient never owes more than the cap has left.',
    ],
    words: [
      { term: 'allowed amount', means: 'what the plan and the provider agreed a service is worth; cost sharing is figured on it' },
      { term: 'charge', means: 'the provider’s list price for a service, often far above what is paid' },
      { term: 'copay', means: 'a flat fee the patient pays for a visit or prescription' },
      { term: 'write-off', means: 'the part of a charge the provider gives up under its contract' },
      { term: 'patient access', means: 'the hospital staff who register patients, check coverage and estimate costs' },
    ],
    homework: {
      deed: 'Work three made-up bills in order and check each one',
      how: '1. On paper, write one plan: a deductible, a coinsurance percent and an out-of-pocket maximum of your choosing. 2. Invent three allowed amounts: a small one, a mid one and one big enough to hit the cap. 3. For each, work the five steps and show the patient’s share and the plan’s share. 4. Run the three checks from the board on each answer. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'hca301-6',
    title: 'Which payer is first? Sorting coverage cases',
    minutes: 12,
    goals: [
      'Say which plan is primary and which is secondary in common cases',
      'Place a patient in Medicare, Medicaid, both or an employer plan',
      'Work a bill when two plans share it',
    ],
    steps: [
      {
        say: 'Last time one plan paid. Real patients often have two. Which pays first changes what is owed. Registration staff sort this out at the front desk.',
        board: {
          title: 'HCA 301 · Lesson 6: Which Payer Is First',
          lines: [
            'Primary pays first; secondary may pay part of the rest',
            'Rules of thumb for the common cases',
            'Medicare, Medicaid, or both',
            'Four patients to sort',
          ],
        },
      },
      { say: 'The idea is called coordination of benefits. The plans follow set rules, not a negotiation. Your job is to know the rules and ask the right questions.' },
      {
        say: 'Copy down these rules of thumb. They cover most of what a registration desk sees. Plans differ in details, so always check the card.',
        board: {
          title: 'Who pays first',
          lines: [
            'Worker 65+, employer has 20+ staff: employer plan first',
            'Employer under 20 staff: Medicare first',
            'Child on both parents’ plans: earlier birthday in the year',
            'Medicaid pays last, after any other coverage',
            'Dual eligible: Medicare first, Medicaid fills in',
          ],
        },
      },
      { say: 'The birthday rule uses month and day, not the year. March beats October, whoever is older. A divorce order can override it.' },
      { say: 'Children can stay on a parent’s plan until age 26, under the Affordable Care Act, even if they are married or living away.' },
      { say: 'Who gets Medicare? People 65 and older who qualify through work history, and some younger people after two years on Social Security disability.' },
      { say: 'Someone with both Medicare and Medicaid is “dual eligible.” Medicare pays first. Medicaid may cover cost sharing and long-term care.' },
      {
        say: 'Here is the picture of who has what. Most patients sort into one of five groups, and the group tells you where to send the claim first.',
        board: {
          title: 'Five kinds of patient',
          lines: [
            'Under 65, job-based plan: the employer plan',
            '65 or older, retired: Medicare',
            '65+, working, large employer: employer plan, then Medicare',
            'Low income: Medicaid, after any other cover',
            'Both Medicare and Medicaid: Medicare, then Medicaid',
          ],
        },
      },
      {
        check: {
          ask: 'A 67-year-old still works for a company with 500 employees. He has the employer’s plan and Medicare. Which pays first?',
          replies: ['Medicare', 'The employer’s plan', 'Medicaid', 'Whichever he chooses'],
          right: 1,
          why: 'For a working person 65 or older at an employer with 20 or more employees, the employer plan is primary and Medicare is secondary.',
        },
      },
      {
        solve: {
          title: 'The older, poorer patient',
          prompt: 'A 74-year-old retired woman has very little income and is covered by both Medicare and Medicaid. Which of the two pays first? Type one word.',
          answer: 'Medicare',
          hints: [
            'Medicaid is the payer of last resort.',
            'She is dual eligible. Medicare is the main coverage for people her age.',
          ],
          solution: 'Medicaid pays last, after any other coverage. For a dual-eligible patient Medicare pays first, and Medicaid may then pick up cost sharing.',
          after: 'Right. Medicare first, Medicaid last. It is the one rule with almost no exceptions.',
        },
      },
      { say: 'Now the money. Say the primary plan pays its share, and a balance is left. The secondary plan may pay some or all of it, under its own rules.' },
      {
        solve: {
          title: 'Two plans, one bill',
          prompt: 'A covered service has an allowed amount of $1,000. The primary plan pays 80%. The secondary plan then pays 75% of what is left. What does the patient owe?',
          answer: 50,
          unit: 'dollars',
          hints: [
            'The primary pays 80% of $1,000. What is left?',
            'What is left is $200. The secondary pays 75% of that.',
            'The secondary pays $150 of the $200. The patient owes the rest.',
          ],
          solution: 'Primary pays 80% × $1,000 = $800. Left: $200. Secondary pays 75% × $200 = $150. The patient owes $200 − $150 = $50.',
          after: 'Yes. Real secondary rules vary a lot by plan, so verify them, but the method is always the same.',
        },
      },
      {
        check: {
          ask: 'A child is covered by both parents. Mother’s birthday is March 3, 1985. Father’s is October 9, 1979. Whose plan is primary?',
          replies: ['The father’s, because he is older', 'The mother’s, because March comes before October', 'Whichever parent has the lower premium', 'Neither; both pay half'],
          right: 1,
          why: 'The birthday rule looks at month and day only, not the year. March 3 falls earlier in the calendar year than October 9, so the mother’s plan is primary.',
        },
      },
      {
        say: 'Mistakes at the desk are costly, because a claim sent to the wrong plan is denied and the patient gets a confusing letter. Here are the common slips.',
        board: {
          title: 'Common front-desk slips',
          lines: [
            'Billing Medicare first for a working 65+ with employer cover',
            'Not asking about a second plan at all',
            'Using the card from last year’s employer',
            'Treating the older parent as primary under the birthday rule',
          ],
        },
      },
      {
        say: 'The cure is a script. Ask every patient the same questions every time, and write down what they say. Consistency beats memory.',
        board: {
          title: 'The registration script',
          lines: [
            'May I see every insurance card you have?',
            'Are you, or is your spouse, working? How many employees?',
            'Do you have Medicare or Medicaid?',
            'For a child: is the child on both parents’ plans?',
          ],
        },
      },
      { say: 'Write the answers into the record on the spot. The next person to touch the account, the biller, depends on them.' },
      {
        explain: {
          ask: 'In your own words: why does it matter which plan is billed first, and who feels it if it is wrong?',
          look: ['denied', 'claim', 'patient', 'primary'],
          model: 'A claim sent to the wrong plan is denied or paid wrongly, then has to be redone. The hospital waits for its money, and the patient gets a confusing letter or a bill they should not owe.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: payment methods with real numbers. You will compute who wins and who loses under each one.' },
    ],
    recap: [
      'When a patient has two plans, one is primary and pays first; the secondary may pay part of the rest.',
      'Working 65+ at an employer of 20 or more: employer plan first. Fewer than 20: Medicare first. Medicaid is last.',
      'With two parents’ plans, the parent whose birthday comes first in the calendar year is primary.',
      'A claim sent to the wrong payer is denied and delayed. Ask every patient the same questions.',
    ],
    words: [
      { term: 'coordination of benefits', means: 'the rules that decide which of two plans pays first and what the second adds' },
      { term: 'primary payer', means: 'the plan that pays a claim first' },
      { term: 'secondary payer', means: 'the plan that may pay part of what the primary leaves' },
      { term: 'dual eligible', means: 'a person who has both Medicare and Medicaid' },
      { term: 'birthday rule', means: 'the parent whose birthday falls earlier in the calendar year has the primary plan' },
    ],
    homework: {
      deed: 'Write a one-page registration script for coverage questions',
      how: '1. Make a list of the questions a front desk should ask every patient about coverage (primary plan, any second plan, age, Medicare, Medicaid, work status, a child on two plans). 2. Put them in the order you would ask them. 3. Under each, write what you do with the answer: which plan is billed first. 4. Test it on three imagined patients (a retired person, a working 66-year-old, a child with two parents). Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'hca301-7',
    title: 'Payment methods with real numbers',
    minutes: 13,
    goals: [
      'Compute a hospital’s gain or loss under a fixed payment per case',
      'Compute a group’s result under capitation',
      'Work a bundled payment with shared savings, and ask who carries the risk',
    ],
    steps: [
      {
        say: 'In lesson 3 you learned what each payment method rewards. Today you run the numbers, the way a finance office does before signing a contract.',
        board: {
          title: 'HCA 301 · Lesson 7: Payment Methods, Numbers',
          lines: [
            'Fixed payment per case: payment − cost',
            'Capitation: members × rate − care costs',
            'Bundle: target − actual, shared by contract',
            'The question under every contract: who carries the risk?',
          ],
        },
      },
      { say: 'Winston calls this “doing the back of the envelope.” You don’t need a spreadsheet to see whether a contract is dangerous. You need three subtractions.' },
      {
        say: 'Start with the fixed payment per case, the DRG idea. Medicare pays a set amount per diagnosis, and the hospital keeps what the stay costs under it.',
        board: {
          title: 'Fixed payment per case',
          lines: [
            'Margin on one case = payment − the hospital’s cost',
            'Add up many cases to see the real result',
            'A few very costly cases can wipe out many small gains',
          ],
        },
      },
      { say: 'The numbers here are illustrations, not real Medicare rates. Real rates come from the government’s schedule and change each year.' },
      { say: 'The rule of thumb: income minus cost. What changes between methods is what counts as income and who has to carry a bad month.' },
      {
        solve: {
          title: 'Three heart failure stays',
          prompt: 'A hospital is paid a fixed $14,000 per heart failure stay. Three patients cost it $11,000, $16,500 and $12,000. What is the hospital’s total gain or loss across the three? (A gain is positive.)',
          answer: 2500,
          unit: 'dollars',
          hints: [
            'Work out each stay separately: $14,000 minus its cost.',
            'The three results are +$3,000, −$2,500 and +$2,000.',
            'Add them: $3,000 − $2,500 + $2,000.',
          ],
          solution: '$14,000 − $11,000 = +$3,000. $14,000 − $16,500 = −$2,500. $14,000 − $12,000 = +$2,000. Total +$2,500.',
          after: 'A gain overall, though one patient lost money. That one patient is why hospitals study their costliest cases.',
        },
      },
      { say: 'Now capitation. The group gets a set amount per member per month, whether or not the member shows up. The rate is written as “per member per month.”' },
      { say: 'Per member per month is often shortened to PMPM. A $45 PMPM and 2,000 members is $90,000 a month to cover every one of those people’s care.' },
      {
        solve: {
          title: 'A month under capitation',
          prompt: 'A primary care group has 2,000 members and is paid $45 per member per month (PMPM). In one month the care it provides or pays for costs $78,000. What is its gain or loss for the month? (A gain is positive.)',
          answer: 12000,
          unit: 'dollars',
          hints: [
            'First find the month’s income: 2,000 × $45.',
            'That is $90,000. Now subtract the cost of care.',
          ],
          solution: 'Income: 2,000 × $45 = $90,000. Cost: $78,000. Gain: $90,000 − $78,000 = $12,000.',
          after: 'A gain this month. But one bad month, a few expensive patients, could flip it. That is the risk the group carries.',
        },
      },
      { say: 'Different from the first method: a fixed payment pays per case. Capitation pays per person, and the group carries its members’ bad luck.' },
      { say: 'To protect against that, small groups often buy stop-loss insurance. It pays when one patient’s care passes a set dollar limit. It caps the downside.' },
      {
        say: 'Last, the bundle. One target price covers an episode, like a hip replacement from surgery through rehab. Savings below target are shared.',
        board: {
          title: 'Bundled payment',
          lines: [
            'Target price set for the whole episode',
            'Savings = target − actual spending',
            'The contract says how savings (or overruns) are shared',
            'Quality must hold, or the savings are not paid',
          ],
        },
      },
      {
        solve: {
          title: 'The hip bundle',
          prompt: 'A hospital has a $28,000 target price for a hip replacement episode. Actual spending is $24,500. The contract says the hospital keeps half of any savings. How much does it keep?',
          answer: 1750,
          unit: 'dollars',
          hints: [
            'Savings are the target minus the actual spending.',
            'That is $3,500. The hospital keeps half of it.',
          ],
          solution: 'Savings: $28,000 − $24,500 = $3,500. The hospital keeps half: $1,750.',
          after: 'And if spending had run over, many contracts make the hospital pay part of the overrun back. Always read which way it cuts.',
        },
      },
      {
        check: {
          ask: 'A hospital’s average margin on a fixed-payment diagnosis is positive, but two patients each cost double the payment. What does this show?',
          replies: ['The average hides costly outliers that need study', 'The payment is too high', 'The hospital should refuse these patients', 'Averages never matter'],
          right: 0,
          why: 'An average can look healthy while a few cases lose a great deal. Good managers look at the costly outliers, not to refuse patients, but to understand what drove the cost.',
        },
      },
      {
        say: 'Three habits of a careful analyst. They prevent most of the errors I have seen at a contract table.',
        board: {
          title: 'Before you trust the numbers',
          lines: [
            'Same time unit: months with months, years with years',
            'Count all the costs the contract makes you carry',
            'Look at the worst cases, not just the average',
            'Ask: who pays if costs run over?',
          ],
        },
      },
      {
        check: {
          ask: 'A group is paid per member per month. Which question matters most before signing?',
          replies: ['How many offices does the payer have?', 'Who pays if patients’ care costs more than the payment?', 'What color is the payer’s logo?', 'How old is the payer?'],
          right: 1,
          why: 'Under capitation the group carries the risk of higher-than-expected care. Stop-loss insurance and a fair rate are how that risk is made bearable.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do a bundle and capitation each change what the people giving care want?',
          look: ['savings', 'risk', 'prevent', 'cost'],
          model: 'A bundle gives the hospital and its partners a shared reason to keep the whole episode’s cost down and avoid complications. Capitation gives the group a reason to prevent illness and avoid unneeded care, and it carries the risk if costs rise.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: testing claims about the system. People quote big numbers about health care. You will learn to ask the questions that make them honest.' },
    ],
    recap: [
      'Under a fixed payment per case, the margin is payment minus cost. Add up many cases, and study the costly ones.',
      'Under capitation, income is members times the monthly rate; the group carries the risk of care costing more.',
      'In a bundle, savings are target minus actual, shared as the contract says, and only if quality holds.',
      'Before trusting a contract: matching time units, all costs counted, the worst cases looked at, risk identified.',
    ],
    words: [
      { term: 'PMPM', means: 'per member per month: the usual way a capitation rate is written' },
      { term: 'stop-loss insurance', means: 'insurance that pays when one patient’s care costs pass a set limit' },
      { term: 'episode of care', means: 'all the care for one condition or procedure over a set period' },
      { term: 'shared savings', means: 'savings below a target that a contract splits between payer and provider' },
      { term: 'outlier', means: 'a case far costlier than the typical one' },
    ],
    homework: {
      deed: 'Run one contract through the three subtractions',
      how: '1. Invent a contract: fixed payment per case, capitation, or a bundle (pick one). 2. Give it numbers: a rate or a target, and 4 to 6 cases or a month’s costs. 3. Work the result and mark the single worst case. 4. Write two lines: who carries the risk, and one protection you would ask for. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'hca301-8',
    title: 'Testing a claim about the health system',
    minutes: 12,
    goals: [
      'Ask the four questions that make a statistic honest',
      'Compute a rate, a percent change and a gap in percentage points',
      'Write a short reply that tests a claim instead of repeating it',
    ],
    steps: [
      {
        say: 'Managers hear claims all day. “We are the most expensive hospital.” “Readmissions are out of control.” Your job is to test them before acting.',
        board: {
          title: 'HCA 301 · Lesson 8: Testing a Claim',
          lines: [
            'What exactly is being counted?',
            'Out of how many? (a rate, not a count)',
            'Compared with what, and in which year?',
            'Does the number show what the speaker says it does?',
          ],
        },
      },
      { say: 'These four questions work on almost any statistic in health care. Let me show you on a case, then you do the arithmetic.' },
      {
        say: 'Here is the whole method on one board. Use the same steps every time, so you never skip the base.',
        board: {
          title: 'Rate and change',
          lines: [
            'Rate = count ÷ the group it came from',
            'Gap between two rates: subtract, in points',
            'Percent change = (new − old) ÷ old',
          ],
        },
      },
      { say: 'Case one: a board member says Hospital B has more heart failure readmissions than Hospital A. B had 40. A had 18. Is B worse?' },
      { say: 'Not yet. The count means nothing without the base. How many patients went home from each hospital? That is the “out of how many” question.' },
      {
        solve: {
          title: 'A’s readmission rate',
          prompt: 'Hospital A discharged 120 heart failure patients and 18 came back within 30 days. What is A’s readmission rate, as a percent?',
          answer: 15,
          unit: 'percent',
          hints: [
            'A rate is the count divided by the number of patients.',
            '18 divided by 120.',
          ],
          solution: '18 ÷ 120 = 0.15, which is 15%.',
          after: 'Fifteen percent. Now B.',
        },
      },
      {
        solve: {
          title: 'The gap in percentage points',
          prompt: 'Hospital B discharged 400 heart failure patients and 40 came back within 30 days. B’s rate is 10%. By how many percentage points is A’s 15% rate higher than B’s?',
          answer: 5,
          unit: 'percentage points',
          hints: [
            'You are comparing two percentages, so subtract them.',
            '15 − 10.',
          ],
          solution: '40 ÷ 400 = 10%. A’s rate is 15%. The gap is 15 − 10 = 5 percentage points.',
          after: 'So A, with fewer readmissions, has the higher rate. The count misled. Rates tell the truth.',
        },
      },
      {
        say: 'Careful with the words. A gap between two percentages is in percentage points. A percent change is a different measure. People mix them up on purpose.',
        board: {
          title: 'Points versus percent',
          lines: [
            '10% to 15%: up 5 percentage points',
            'Same move is a 50% increase: (15 − 10) ÷ 10',
            'Premium $500 to $560: (560 − 500) ÷ 500 = 12%',
            'Always say which one you mean',
          ],
        },
      },
      {
        solve: {
          title: 'A premium rise',
          prompt: 'A family’s monthly premium rises from $500 to $560. What is the percent increase?',
          answer: 12,
          unit: 'percent',
          hints: [
            'Find the change first: $560 − $500.',
            'Divide that change by the starting premium, $500.',
          ],
          solution: 'Change: $60. Percent change: $60 ÷ $500 = 0.12, which is 12%.',
          after: 'Twelve percent. Divide by where it started, never where it ended.',
        },
      },
      {
        check: {
          ask: 'A news story says Hospital X charges $50,000 for an appendectomy and Hospital Y charges $20,000. What is the best first question?',
          replies: ['Which hospital has the nicer lobby?', 'What do insurers actually pay each hospital?', 'Which hospital is older?', 'Which one has more beds?'],
          right: 1,
          why: 'Charges are list prices. Insurers pay a far lower allowed amount, and the two may be close. The real price is what is actually paid, not what is on the list.',
        },
      },
      {
        check: {
          ask: 'A county’s uninsured rate fell by 3 points. A speaker says access to care is now solved. What is missing from that claim?',
          replies: ['Nothing; coverage and access are the same', 'Whether people can find a doctor in time and afford the cost sharing', 'The county’s population', 'The weather'],
          right: 1,
          why: 'Coverage is one part of access. Distance, waiting time and cost sharing can still keep insured people from care.',
        },
      },
      {
        say: 'Three more traps. Keep this list by your desk. Each one has fooled smart people on boards and in newspapers.',
        board: {
          title: 'Three more traps',
          lines: [
            'An average hides extremes; ask for the median too',
            'One year is not a trend; ask for the years on either side',
            'A link is not a cause: bigger hospitals have more of both',
          ],
        },
      },
      { say: 'The median is the middle value. A few huge bills pull the average up and leave the median alone, so the two together tell you more than either.' },
      { say: 'A cause needs more than two things moving together. Ask what else could explain both, and whether one came before the other.' },
      { say: 'One habit before you write. Never say “you are wrong” to a board member. Say what you would check. It is both kinder and more accurate.' },
      { say: 'Now you use it. Here is a real kind of task: a board member says something confident. You answer politely, and test it.' },
      {
        code: {
          title: 'Reply to the board member',
          kind: 'write',
          prompt: 'A board member says: “Our hospital is the most expensive in the state, because it has the highest charges.” Write one paragraph (50 to 110 words) saying what you would check before agreeing.',
          starter: '',
          tests: [
            { name: 'Mentions what is actually paid', uses: 'allowed|actually paid|payments|what insurers pay|paid', flags: 'i' },
            { name: 'Mentions charges', uses: 'charge', flags: 'i' },
            { name: 'Names a comparison', uses: 'compare|compared|other hospitals|same service|same procedure', flags: 'i' },
            { name: 'Asks a question or names a check', uses: '\\?|check|find out|look at|ask', flags: 'i' },
            { name: 'One paragraph', paragraphs: [1, 1] },
            { name: '50 to 110 words', words: [50, 110] },
          ],
          hints: [
            'Say charges are list prices, then ask what insurers actually pay for the same service.',
            'Add that you would compare the same procedures and the same year at other hospitals before agreeing.',
          ],
          solution: 'Before we agree, I would check what insurers actually pay us, not just what we charge. Charges are list prices, and the allowed amounts after contracts are usually much lower, and they may be close to other hospitals. I would compare the same procedures in the same year at other hospitals, using the amounts actually paid. If our paid prices are higher for the same services, then the claim holds, and we should look at why. If not, the charges tell a story that the payments do not.',
          review: 'A good answer separates charges from payments, asks for a like-for-like comparison, and stays open to the result. Reward the testing, not a firm verdict.',
          after: 'That is the move. Polite, specific, and it turns a claim into a question you can answer.',
        },
      },
      {
        note: {
          prompt: 'Copy the four questions that make a statistic honest, and add one claim you have heard about health care that you would now test.',
          example: 'Claim: “Hospitals are closing everywhere.” I would ask: which ones, out of how many…',
        },
      },
      { pause: PAUSE },
      { say: 'That closes Unit 2. Next, Unit 3: how people paid to do this work actually do it, starting with the bill nobody understands.' },
    ],
    recap: [
      'Ask four questions: what is counted, out of how many, compared with what and in which year, and does it show what is claimed?',
      'A rate is a count over its base. Compare rates, not counts.',
      'A gap between percentages is in percentage points; a percent change divides by the starting number.',
      'Charges are list prices; what is paid is the real price. Coverage is not the same as access.',
    ],
    words: [
      { term: 'rate', means: 'a count divided by the group it came from, such as readmissions per discharge' },
      { term: 'percentage point', means: 'the unit for the gap between two percentages' },
      { term: 'percent change', means: 'the change divided by the starting number' },
      { term: 'base', means: 'the total a count is measured against' },
      { term: 'correlation', means: 'two things moving together, which does not prove one causes the other' },
    ],
    homework: {
      deed: 'Pick a health statistic in the news and test it with the four questions',
      how: '1. Find one claim with a number in a news story or a hospital’s own report. 2. Write its source and date. 3. Answer the four questions on the board: what is counted, out of how many, compared with what and in which year, and does it show what is claimed. 4. Write two sentences on whether you trust it and what you would need to be sure. Keep the page.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'hca301-9',
    title: 'The bill nobody understands',
    minutes: 13,
    goals: [
      'Tell an explanation of benefits from a bill, and match one to the other',
      'Find the questions to ask billing: itemized bill, review, assistance',
      'Write a plain reply to a worried patient',
    ],
    steps: [
      {
        say: 'Unit 3 is the job itself. Today you are a patient financial advocate at a hospital. Ms. Chen is on the phone, and she is frightened by her mail.',
        board: {
          title: 'HCA 301 · Lesson 9: The Bill Nobody Understands',
          lines: [
            'The case: Ms. Chen’s emergency visit and two envelopes',
            'The documents: EOB, itemized bill, plan summary',
            'The checks, in order, and the protections she has',
            'The reply you write',
          ],
        },
      },
      { say: 'Ms. Chen, 34, went to the emergency department on a Saturday with terrible pain in her side. A scan showed a kidney stone. She went home that night.' },
      { say: 'Three weeks later she has two envelopes: a letter from her insurer and a statement from the hospital. The numbers differ, and she is scared.' },
      {
        say: 'Learn the names of the documents. Most patient confusion is people treating one paper as another. Copy this down.',
        board: {
          title: 'Three papers, three jobs',
          lines: [
            'EOB (explanation of benefits): the insurer’s record, not a bill',
            'Hospital statement: what the hospital says is owed',
            'Itemized bill: every line, with a code and a price',
            'Plan summary (SBC): the plan’s rules in plain words',
          ],
        },
      },
      { say: 'An EOB says it is not a bill. It shows what was billed, what the plan allowed, what it paid and what the patient is responsible for.' },
      {
        say: 'Here is what an EOB shows, line by line. Learn to read it in order, left to right, and you can explain any of them.',
        board: {
          title: 'Reading an EOB',
          lines: [
            'Billed: the hospital’s list price',
            'Allowed: what the plan agreed it is worth',
            'Plan paid: the plan’s share of the allowed amount',
            'You owe: deductible, copay and coinsurance',
          ],
        },
      },
      { say: 'The hospital’s statement is the bill. A good check is to match the patient responsibility on the EOB to the amount on the statement.' },
      {
        solve: {
          title: 'What does the EOB say she owes?',
          prompt: 'On her EOB: billed $9,400, allowed $4,000. Her deductible has $1,000 left, then 20% coinsurance on the rest of the allowed amount. What is the patient responsibility?',
          answer: 1600,
          unit: 'dollars',
          hints: [
            'Use the allowed amount, $4,000, not the $9,400 billed.',
            'Deductible $1,000 first. Then 20% of the remaining $3,000.',
          ],
          solution: 'Deductible: $1,000. Remaining allowed: $4,000 − $1,000 = $3,000. Coinsurance: 20% × $3,000 = $600. Total $1,600.',
          after: 'So the EOB says $1,600. Now the hospital’s statement.',
        },
      },
      { say: 'The hospital’s statement says $1,900, which is $300 more than the EOB. A gap means something is wrong on one side. Your job is to find which.' },
      { say: 'Ask the hospital for the itemized bill. It lists every line. Ms. Chen has a right to it, and an advocate asks for it first.' },
      { say: 'On the itemized bill, one line stands out: the abdominal CT scan appears twice, on the same date, at the same time. The insurer processed it once.' },
      {
        say: 'Now the list of checks. In this order, they find most billing errors. They also tell you what to say to the patient and to the billing office.',
        board: {
          title: 'The checks, in order',
          lines: [
            '1. EOB patient share matches the statement?',
            '2. Same date and code listed twice? Wrong patient?',
            '3. Was the provider in network? Emergency care?',
            '4. Ask billing to review and hold the account',
            '5. Ask about the hospital’s financial assistance policy',
          ],
        },
      },
      { say: 'Number three matters. For emergency care, the federal No Surprises Act limits what an insured patient pays to in-network cost sharing.' },
      { say: 'A nonprofit hospital must also have a written financial assistance policy and make it public. Many patients never hear of it, so tell them.' },
      {
        check: {
          ask: 'A patient reads an EOB that says “This is not a bill” and sends $1,600. What is the problem?',
          replies: ['None; an EOB is the bill', 'She paid from the insurer’s account, not the hospital’s statement', 'She paid from a paper that is not a bill, without matching the statement', 'EOBs are always wrong'],
          right: 2,
          why: 'An EOB is the insurer’s record, not a request for payment. Match it to the hospital’s statement before paying, and pay the provider, not the insurer.',
        },
      },
      {
        check: {
          ask: 'The statement is $300 higher than the EOB’s patient responsibility. What is the best first step?',
          replies: ['Pay the statement to avoid trouble', 'Ignore both papers', 'Ask for an itemized bill and compare it line by line', 'Call the insurer and demand a refund'],
          right: 2,
          why: 'The itemized bill shows where the $300 comes from. A duplicate line is common and is fixed by a phone call. Do not pay or ignore a mismatch.',
        },
      },
      {
        note: {
          prompt: 'Write the five checks in your own words, and which one you think catches the most errors.',
          example: 'First I match the EOB’s patient share to the statement…',
        },
      },
      {
        say: 'Now the result: you tell her. The best reply is short, calm, plain. It says what each paper is, what she owes, and what you are doing next.',
      },
      {
        code: {
          title: 'The reply to Ms. Chen',
          kind: 'write',
          prompt: 'Write a short reply email (60 to 130 words) to Ms. Chen. Say her EOB is not a bill, that the plan’s share leaves $1,600 owed, and that you are asking billing to review one repeated line.',
          starter: '',
          tests: [
            { name: 'Says the EOB is not a bill', uses: 'not a bill', flags: 'i' },
            { name: 'Names the $1,600', uses: '1,?600' },
            { name: 'Mentions the repeated or duplicate charge', uses: 'twice|duplicate|repeated|two times', flags: 'i' },
            { name: 'Says what you will do', uses: 'review|ask|check|hold', flags: 'i' },
            { name: 'Greets her by name', uses: 'Chen' },
            { name: '60 to 130 words', words: [60, 130] },
          ],
          hints: [
            'Start with her name, then say the EOB is not a bill. It is the insurer’s record.',
            'State $1,600 as the amount you expect, then tell her one scan line appears twice and you are asking billing to review it.',
          ],
          solution: 'Dear Ms. Chen, thank you for calling. The letter from your insurer is an explanation of benefits. It is not a bill. It shows that after your deductible and coinsurance, you owe $1,600 for your emergency visit. The hospital’s statement says $1,900, so I looked at the itemized bill. One scan appears twice on the same date, and your insurer only paid it once. I am asking billing to review that line and hold your account while they do. Please wait to pay the $1,900 until I write back. If a due date comes first, tell me. I will email you when I hear back.',
          review: 'Good replies are calm and plain. They name what each paper is, give the figure the patient should expect, point to the one specific problem, and say what happens next. They never promise an outcome that billing has not confirmed.',
          after: 'Clear, kind and specific. A patient who gets that email sleeps that night.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'An EOB is the insurer’s record and not a bill. Match its patient share to the hospital’s statement before paying.',
      'Ask for the itemized bill. Look for duplicate lines, wrong dates and network mistakes.',
      'For emergencies the No Surprises Act limits what an insured patient can be charged; nonprofit hospitals must publish a financial assistance policy.',
      'Tell the patient what each paper is, what she owes, and what you are doing next.',
    ],
    words: [
      { term: 'explanation of benefits', means: 'the insurer’s statement of what was billed, allowed and paid; not a bill' },
      { term: 'itemized bill', means: 'a bill listing every service with its code and price' },
      { term: 'patient responsibility', means: 'the part of a claim the patient owes after the plan pays' },
      { term: 'financial assistance policy', means: 'a hospital’s written rules for reduced-cost or free care' },
      { term: 'No Surprises Act', means: 'a federal law limiting surprise bills for emergency and some out-of-network care' },
    ],
    homework: {
      deed: 'Mark up a real or sample EOB and explain it in five lines',
      how: '1. Use an EOB of your own or one a relative shares with you. Cover or ignore any names and numbers you would not show others. If none is handy, search for a sample EOB from any insurer. 2. Mark four fields: billed, allowed, plan paid, patient responsibility. 3. Check that billed minus allowed is the write-off. 4. Write five plain lines that explain it to a worried friend. Keep the page.',
      link: 'https://www.cms.gov/nosurprises',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'hca301-10',
    title: 'The handoff at discharge',
    minutes: 13,
    goals: [
      'Say what a good discharge handoff must contain',
      'Explain why observation versus inpatient status can change coverage',
      'Write a handoff note a home health nurse can use',
    ],
    steps: [
      {
        say: 'Today you are a case manager on a hospital floor. Your job is to see that the patient leaves safely, and that the next place has what it needs.',
        board: {
          title: 'HCA 301 · Lesson 10: The Handoff at Discharge',
          lines: [
            'The case: Mr. Brennan, heart failure, going home',
            'Observation versus inpatient: why the label matters',
            'What a handoff must contain',
            'The note you write',
          ],
        },
      },
      { say: 'Mr. Brennan is 71, on Original Medicare. He came to the emergency department on Monday with swelling and shortness of breath, from heart failure.' },
      { say: 'The hospital placed him in observation Monday night. That is outpatient status. On Tuesday the doctor ordered him admitted as an inpatient.' },
      {
        say: 'This matters more than it seems. Status is a legal label with money attached. Learn the two, and learn what changes.',
        board: {
          title: 'Observation or inpatient?',
          lines: [
            'Observation: outpatient, to decide if he needs admission',
            'Inpatient: starts only with a doctor’s admission order',
            'Medicare’s nursing facility benefit needs 3 inpatient days',
            'Observation days do not count toward those 3 days',
            'A notice (the MOON) is due after more than 24 hours',
          ],
        },
      },
      {
        say: 'Here is how to count the days. You will do this on the floor more than once a week, and families will ask you to check it twice.',
        board: {
          title: 'Counting the three days',
          lines: [
            'Start on the day of the inpatient admission order',
            'Count each day in the hospital as an inpatient',
            'Do not count the day of discharge',
            'Do not count observation days before the order',
          ],
        },
      },
      { say: 'Count inpatient days from the day of the admission order, and do not count the day of discharge. Observation days before the order do not count.' },
      {
        solve: {
          title: 'How many inpatient days?',
          prompt: 'Mr. Brennan is admitted as an inpatient on Tuesday and discharged on Thursday. The day of discharge does not count. How many inpatient days count toward Medicare’s skilled nursing rule?',
          answer: 2,
          unit: 'days',
          hints: [
            'Monday was observation, so it does not count.',
            'Tuesday and Wednesday count. Thursday, the day of discharge, does not.',
          ],
          solution: 'Tuesday and Wednesday are inpatient days: 2. Monday was observation, and the discharge day does not count. Two is fewer than three.',
          after: 'Two days. He does not meet the three-day rule, and that changes where he can go.',
        },
      },
      { say: 'So Original Medicare will not pay for a nursing facility after this stay. Some Medicare Advantage plans waive the rule, so check his plan.' },
      { say: 'His doctor says he can go home with a visiting nurse, so it does not bite here. The next family may not be so lucky. Tell them early.' },
      {
        say: 'Now the handoff. When one team passes a patient to another, what is lost between them is the commonest cause of a bad return to the hospital.',
        board: {
          title: 'What a handoff contains',
          lines: [
            'Who he is, and why he was in hospital',
            'What changed: new, stopped and changed medicines',
            'Tests still pending, and who will follow them',
            'Follow-up visit: date, time, who',
            'Warning signs, and the phone number to call',
          ],
        },
      },
      { say: 'Two practical points. Ask the doctor for the status in writing, and tell the family the status the day it changes, not on the day they leave.' },
      { say: 'The paper that carries this is the discharge summary, with a medication list. Comparing the old list to the new is called medication reconciliation.' },
      { say: 'Many hospitals aim for a follow-up visit within about a week for heart patients. Medicare also penalizes hospitals with too many readmissions.' },
      {
        check: {
          ask: 'A patient was in observation Monday, admitted as an inpatient Tuesday, and discharged Wednesday. How many days count for the three-day rule?',
          replies: ['Three', 'Two', 'One', 'Four'],
          right: 2,
          why: 'Only Tuesday counts: Monday was observation, and the day of discharge is not counted. One day is far short of three.',
        },
      },
      {
        check: {
          ask: 'Which item belongs in a discharge handoff to a home health nurse?',
          replies: ['The patient’s favorite food', 'New and stopped medicines, follow-up date and warning signs', 'The hospital’s profit for the stay', 'The names of all the other patients on the floor'],
          right: 1,
          why: 'A handoff holds what the next team needs to act safely. The other items are irrelevant or private.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does the label “observation” or “inpatient” matter to a patient?',
          look: ['inpatient', 'three', 'skilled nursing', 'Medicare'],
          model: 'Observation is outpatient status, so those days do not count toward the three inpatient days Original Medicare requires before it pays for a skilled nursing stay. A patient in observation may therefore be left with a bill for care he thought was covered.',
        },
      },
      {
        say: 'Now write the handoff. You are a case manager, not a doctor. You pass along what the discharge orders say. You never add medical advice of your own.',
      },
      {
        code: {
          title: 'The note to the home health nurse',
          kind: 'write',
          prompt: 'Write a handoff note (70 to 140 words) to the home health nurse for Mr. Brennan, 71, heart failure. Include his medicines (say they are on the attached list), a follow-up visit, and warning signs to watch for, and who to call.',
          starter: '',
          tests: [
            { name: 'Names the patient', uses: 'Brennan' },
            { name: 'Mentions his medicines', uses: 'medic|pill|drug', flags: 'i' },
            { name: 'Gives a follow-up visit', uses: 'follow-up|follow up|appointment', flags: 'i' },
            { name: 'Names a warning sign', uses: 'swelling|short(ness)? of breath|weight|breath', flags: 'i' },
            { name: 'Says who to call', uses: 'call|phone', flags: 'i' },
            { name: '70 to 140 words', words: [70, 140] },
          ],
          hints: [
            'Open with his name and why he was in hospital: heart failure, going home with nurse visits.',
            'Then medicines (on the attached list), the follow-up visit, warning signs like swelling or trouble breathing, and the number to call.',
          ],
          solution: 'Mr. Brennan, 71, is going home today after three nights in hospital for heart failure. His medicines were changed, and the full reconciled list is attached. Please compare it with the bottles in his home. His follow-up visit with his cardiologist is next Wednesday at 10 a.m., and his daughter will drive him. Please watch for swelling, weight gain or trouble breathing, and call the cardiology office at the number on the discharge summary right away if you see them. Call me with any questions about the plan.',
          review: 'A good handoff is short and complete: who, why, what changed, the follow-up, the warning signs and the number to call. It passes on the orders and adds no new medical advice.',
          after: 'That note can be read in a minute and used all week. That is the aim.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Observation is outpatient status. Only days after an inpatient order count toward the three days Original Medicare needs for nursing facility care.',
      'A handoff holds who the patient is, what changed, pending tests, the follow-up visit, warning signs and the phone number.',
      'Medication reconciliation compares the old medicine list with the new one at every transition.',
      'A case manager passes on the orders and adds no medical advice of her own.',
    ],
    words: [
      { term: 'observation status', means: 'outpatient status while doctors decide whether to admit a patient' },
      { term: 'discharge summary', means: 'the document that tells the next provider what happened and what comes next' },
      { term: 'medication reconciliation', means: 'comparing the patient’s old medicine list with the new one' },
      { term: 'case manager', means: 'a nurse or social worker who plans a patient’s discharge and next care' },
      { term: 'readmission', means: 'a return to the hospital soon after leaving, often within 30 days' },
    ],
    homework: {
      deed: 'Compare two nursing homes for a family on Care Compare',
      how: '1. Open Medicare’s Care Compare and choose Nursing Homes. 2. Enter your zip code and pick two nearby. 3. Note each one’s overall rating, staffing rating and health inspection rating. 4. Write a half page to an imagined family: which you would visit first and why, and two questions to ask on the tour. Do not contact anyone. Keep the page.',
      link: 'https://www.medicare.gov/care-compare/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'hca301-11',
    title: 'What does this community need?',
    minutes: 13,
    goals: [
      'Define a service area and size the population it serves',
      'Use public sources: census figures, county rankings and a needs assessment',
      'Write a one-page brief with a recommendation and one honest risk',
    ],
    steps: [
      {
        say: 'Today you are a planner for a county hospital. The board wants to know whether to open an urgent care clinic on the east side of town.',
        board: {
          title: 'HCA 301 · Lesson 11: What This Community Needs',
          lines: [
            'The case: an urgent care clinic on the east side',
            'The sources everyone can use',
            'Sizing the need, and the supply already there',
            'The one-page brief',
          ],
        },
      },
      {
        say: 'A planner follows the same five steps whatever the question is. Copy them. They work for a clinic, a new service or a closing.',
        board: {
          title: 'The planner’s five steps',
          lines: [
            '1. Define the service area',
            '2. Size the people: how many, how old, how insured',
            '3. Find the need: assessment, rankings, own visits',
            '4. Count what already exists nearby',
            '5. Recommend, with the assumption and the risk',
          ],
        },
      },
      { say: 'A planner does not guess and does not just agree. A planner finds out who lives there, what they need, what exists, and what can be paid for.' },
      {
        say: 'First, define the service area. This is usually the set of zip codes that supply most of a hospital’s patients. The hospital’s own records show them.',
        board: {
          title: 'Where the facts live',
          lines: [
            'Census QuickFacts: population, age, income, uninsured',
            'County Health Rankings: health factors and outcomes',
            'The hospital’s community health needs assessment (CHNA)',
            'Federal lists of areas short of clinicians (HRSA)',
            'The hospital’s own visits: ED volume, payer mix',
          ],
        },
      },
      { say: 'Nonprofit hospitals must do a community health needs assessment every three years and adopt a plan for it. The report is public. Start there.' },
      { say: 'Its findings come from surveys, data and interviews. If it names “access to urgent care” as a need, your idea has support on record.' },
      {
        solve: {
          title: 'How many older residents?',
          prompt: 'The service area has 60,000 residents. Census figures say 16% are 65 or older. How many residents are 65 or older?',
          answer: 9600,
          unit: 'people',
          hints: [
            'Sixteen percent is 0.16.',
            '60,000 × 0.16.',
          ],
          solution: '60,000 × 0.16 = 9,600 residents aged 65 or older.',
          after: 'Almost ten thousand older residents. That affects what clinics and transportation the area needs.',
        },
      },
      { say: 'Now the demand. The emergency department had 12,000 visits last year. A nurse leader estimates 30% were minor problems an urgent care could treat.' },
      {
        solve: {
          title: 'How many visits might move?',
          prompt: 'The ED had 12,000 visits, and 30% were minor problems. Suppose a new urgent care would take one third of those minor visits. How many visits would move each year?',
          answer: 1200,
          unit: 'visits',
          hints: [
            'First find the minor visits: 30% of 12,000.',
            'That is 3,600. Take one third of it.',
          ],
          solution: 'Minor visits: 0.30 × 12,000 = 3,600. One third of those: 3,600 ÷ 3 = 1,200 visits a year.',
          after: 'About 1,200 visits. Shown as an estimate with its assumption, not as a promise.',
        },
      },
      { say: 'Estimates also need a range. Ask what happens if only a fifth of minor visits move, or half. Show the board the low and the high.' },
      { say: 'Say the assumptions out loud. “If one third of minor ED visits move.” A planner who hides the “if” loses the board’s trust the first time it is wrong.' },
      { say: 'Then the supply. Are there already urgent care clinics nearby? How far? Federal shortage-area lists and a plain map search will tell you.' },
      { say: 'Then the payer mix: what share of visits are Medicaid, Medicare, commercial or self-pay. It shapes what a clinic could earn and who it serves.' },
      {
        check: {
          ask: 'Which source would show whether the county’s own residents have named urgent care as a priority?',
          replies: ['A stock market report', 'The hospital’s community health needs assessment', 'The chapel’s calendar', 'A pharmacy’s coupons'],
          right: 1,
          why: 'A nonprofit hospital’s CHNA gathers data and community input and names priority needs. It is public, and it is the right first stop.',
        },
      },
      {
        check: {
          ask: 'A planner writes “the clinic will cut ED visits by 1,200 a year.” What is wrong with the sentence?',
          replies: ['It is too short', 'It states an estimate as a certainty and hides its assumption', 'It uses numbers', 'It names the clinic'],
          right: 1,
          why: 'The 1,200 depends on an assumption about how many minor visits would move. Say “if,” and show the assumption, so the board can judge it.',
        },
      },
      {
        note: {
          prompt: 'Write the five sources and one question each answers.',
          example: 'QuickFacts tells me how many people are 65 or older…',
        },
      },
      {
        say: 'Last, the result: a one-page brief. The board does not read long reports. They want the recommendation first, the evidence, and one honest risk.',
        board: {
          title: 'The one-page brief',
          lines: [
            'Recommendation, in one sentence',
            'Three facts with numbers and sources',
            'The assumption behind the estimate',
            'One real risk, and the next step',
          ],
        },
      },
      { say: 'The risk line earns trust: “If the clinic draws fewer patients than expected, the hospital carries the cost for two years.” That is honest.' },
      { pause: PAUSE },
    ],
    recap: [
      'A service area is the set of zip codes that supply most of a hospital’s patients.',
      'Public sources: census figures, county health rankings, the hospital’s community health needs assessment, shortage-area lists and its own visit data.',
      'Show an estimate with its assumption (“if one third of minor ED visits move”), never as a certainty.',
      'A board brief leads with the recommendation, gives three sourced facts, and names one real risk.',
    ],
    words: [
      { term: 'service area', means: 'the zip codes that supply most of a hospital’s patients' },
      { term: 'community health needs assessment', means: 'a public study a nonprofit hospital must do at least every three years' },
      { term: 'payer mix', means: 'the share of a hospital’s patients covered by each kind of payer' },
      { term: 'assumption', means: 'a stated “if” that an estimate depends on' },
      { term: 'shortage area', means: 'a place a federal list marks as short of doctors or other clinicians' },
    ],
    homework: {
      deed: 'Build a one-page profile of your own county from public data',
      how: '1. Look up your county on Census QuickFacts and note the population, the share 65 or older, the poverty rate and the share without health insurance. 2. Look it up on County Health Rankings and note one health factor and one outcome. 3. Write three sentences on what care needs those numbers suggest, saying which numbers you used. Keep the page.',
      link: 'https://www.countyhealthrankings.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'hca301-12',
    title: 'Comparing two health plans',
    minutes: 13,
    goals: [
      'Compare plans by total yearly cost in a healthy, a middle and a bad year',
      'Check the network, the drug list and the plan type before choosing',
      'Write an explainer that helps without giving individual advice',
    ],
    steps: [
      {
        say: 'Today you are the benefits coordinator at a small company. Open enrollment is coming, and your coworkers keep asking which plan to pick.',
        board: {
          title: 'HCA 301 · Lesson 12: Comparing Two Plans',
          lines: [
            'The case: two plans, one employee, three possible years',
            'Total cost = premiums + what she pays for care',
            'What the numbers do not show: network, drugs, plan type',
            'The explainer you send',
          ],
        },
      },
      { say: 'Priya is 28 and healthy. Plan A has a low premium and a high deductible. Plan B has a higher premium and a low deductible. Her year decides.' },
      {
        say: 'Here are the two plans, in numbers. Copy them. The rule is that premiums are paid every month whether or not she uses care.',
        board: {
          title: 'Plan A and Plan B (one person)',
          lines: [
            'A: premium $210/mo = $2,520/yr; deductible $3,500',
            'A: then 20% coinsurance; out-of-pocket max $6,000',
            'B: premium $300/mo = $3,600/yr; deductible $1,000',
            'B: then 20% coinsurance; out-of-pocket max $4,500',
          ],
        },
      },
      { say: 'Plan A is the kind often paired with a health savings account, which sets aside tax-advantaged money for care. The IRS sets the rules.' },
      { say: 'Total yearly cost is the premiums plus what she pays for care. The second part depends on the care she uses. So we test three years.' },
      {
        say: 'A healthy year, a middle year and a bad year. For each, work out what she pays under each plan. This is how a careful benefits person looks at it.',
        board: {
          title: 'Three possible years',
          lines: [
            'Healthy: care with an allowed total of $400',
            'Middle: a procedure with an allowed amount of $6,000',
            'Bad: a surgery with an allowed amount of $20,000',
          ],
        },
      },
      { say: 'Healthy year. Under Plan A she pays the whole $400, because it is under the deductible. Her total is $2,520 plus $400, which is $2,920.' },
      { say: 'Under Plan B, the same visits might cost her $400 too, or less with copays. Take $400 for simplicity. Her total is $3,600 plus $400, or $4,000.' },
      {
        solve: {
          title: 'The middle year on Plan B',
          prompt: 'On Plan B in the middle year, she has a procedure with an allowed amount of $6,000. She pays the $1,000 deductible, then 20% of the rest, and she also pays $3,600 in premiums. What is her total cost for the year?',
          answer: 5600,
          unit: 'dollars',
          hints: [
            'Care first: $1,000 deductible, then 20% of $5,000.',
            'That is $1,000 + $1,000 = $2,000 for care.',
            'Add the premiums: $2,000 + $3,600.',
          ],
          solution: 'Deductible $1,000. Remaining allowed: $5,000. Coinsurance: 20% × $5,000 = $1,000. Care total $2,000. Plus premiums $3,600. Total $5,600.',
          after: 'Plan A in the same year costs her $6,520. So in the middle year, Plan B wins.',
        },
      },
      {
        solve: {
          title: 'The bad year on Plan A',
          prompt: 'On Plan A in the bad year, she has a surgery with an allowed amount of $20,000. Her deductible is $3,500, coinsurance is 20%, and her out-of-pocket maximum is $6,000. She also pays $2,520 in premiums. What is her total cost?',
          answer: 8520,
          unit: 'dollars',
          hints: [
            'Care: deductible $3,500, then 20% of $16,500 would be $3,300. Add them.',
            'That is $6,800, which is over the $6,000 maximum, so care costs her $6,000.',
            'Add the premiums: $6,000 + $2,520.',
          ],
          solution: 'Deductible $3,500 plus 20% × $16,500 = $3,300 would be $6,800. The maximum caps her care cost at $6,000. Add premiums of $2,520: $8,520.',
          after: 'Plan B’s bad year is $8,100: $4,500 cap plus $3,600 in premiums. So B wins the bad year too.',
        },
      },
      {
        say: 'Side by side: A wins only when she needs little care. B wins when she needs a procedure or more. Nobody knows which year they will have.',
        board: {
          title: 'Total yearly cost',
          lines: [
            'Healthy:  A $2,920    B $4,000',
            'Middle:   A $6,520    B $5,600',
            'Bad:      A $8,520    B $8,100',
            'Worst case is lower on B; best case is lower on A',
          ],
        },
      },
      { say: 'Numbers are half of it. Check whether the person’s doctors and hospital are in the plan’s network, and whether their medicines are on its drug list.' },
      { say: 'And check the plan type. An HMO usually requires you to stay in network and get referrals. A PPO is more flexible, usually at a higher premium.' },
      {
        check: {
          ask: 'Priya takes a daily medicine and has a doctor she loves. Which check matters most before she looks at premiums?',
          replies: ['The color of the plan’s card', 'Whether her doctor is in network and her medicine is on the drug list', 'The number of the plan’s pages', 'Where the insurer’s headquarters is'],
          right: 1,
          why: 'A cheap plan that does not include her doctor or cover her medicine can cost more than an expensive one that does. Check network and drug list first.',
        },
      },
      {
        check: {
          ask: 'From the board, in which year is Plan A cheaper than Plan B?',
          replies: ['The healthy year', 'The middle year', 'The bad year', 'Every year'],
          right: 0,
          why: 'Only in the healthy year does A’s lower premium outweigh its higher deductible. In the other two, B’s lower cost sharing wins.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is the plan with the lower premium not always the cheaper plan?',
          look: ['premium', 'deductible', 'care', 'year'],
          model: 'The premium is only part of the cost. The deductible and coinsurance decide what is paid when care is used, so a plan with a low premium can cost more in a year with real care, while a plan with a high premium can cost more in a year with little care.',
        },
      },
      { say: 'Last, your result: a short explainer to coworkers. It teaches how to compare, and says plainly that it is not advice for any one person.' },
      { pause: PAUSE },
    ],
    recap: [
      'Compare plans by total yearly cost: twelve premiums plus what she pays for care in a healthy, a middle and a bad year.',
      'A low premium wins in a healthy year; a low deductible usually wins when real care is needed.',
      'Before choosing, check the network, the drug list and the plan type (HMO or PPO).',
      'A benefits explainer teaches the method and says it is not advice for any one person.',
    ],
    words: [
      { term: 'premium', means: 'the monthly price of the plan, paid whether or not care is used' },
      { term: 'network', means: 'the doctors and hospitals that have contracts with a plan' },
      { term: 'formulary', means: 'a plan’s list of covered medicines' },
      { term: 'HMO', means: 'a plan that usually requires in-network care and referrals' },
      { term: 'PPO', means: 'a plan with more freedom to go out of network, at higher cost' },
      { term: 'health savings account', means: 'a tax-advantaged account for care costs, paired with some high-deductible plans' },
    ],
    homework: {
      deed: 'Compare two real or sample plans and write a half-page explainer',
      how: '1. Use two plans: your own and a second, or two from Healthcare.gov’s window-shopping tool (no account needed). 2. For each, write the premium per year, the deductible, the coinsurance and the out-of-pocket maximum. 3. Work the total cost for a healthy, a middle and a bad year. 4. Write a half page explaining how to compare, ending with: “This is not advice for any one person.” Keep the page.',
      link: 'https://www.healthcare.gov/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'hca301-13',
    title: 'Your project: plan a hospital briefing',
    minutes: 12,
    goals: [
      'Choose one hospital and one clear question for a named reader',
      'List the facts you need and the public source for each',
      'Set a four-sitting schedule for the project',
    ],
    steps: [
      {
        say: 'Unit 4 is yours. Over four lessons you build one thing and keep it: a briefing on a real hospital near you, written for a new board member.',
        board: {
          title: 'HCA 301 · Lesson 13: Plan the Briefing',
          lines: [
            'The project: a two-page briefing on one real hospital',
            'The reader, the question, the plan',
            'Eight facts, and where each one lives',
            'Four sittings: plan, gather, check, finish',
          ],
        },
      },
      { say: 'Everything comes from public sources. You contact no one, use no private data, and say plainly it is student work. You do not speak for the hospital.' },
      { say: 'Why this project? It is what an administrator does in a first week: learn what kind of place this is, who it serves, and how it is doing.' },
      {
        say: 'A good project starts with a reader and a question. Without them, you gather facts forever and write nothing. Copy this frame.',
        board: {
          title: 'The frame',
          lines: [
            'Reader: a new board member with no health care background',
            'Question: what kind of hospital is this, who does it serve,',
            'how is it doing, and what should it do next?',
            'Product: two pages, a recommendation first, facts after',
          ],
        },
      },
      { say: 'Keep it small. Two pages is plenty. A briefing that a busy person reads to the end beats a long report that no one finishes.' },
      { say: 'Pick a hospital you can find facts about. A nonprofit is best, since its tax return is public. A for-profit or government one needs other sources.' },
      { say: 'If the hospital belongs to a larger system, note both names. Returns and ratings may be filed under the system. Mixing them up is common.' },
      {
        say: 'Here are the eight facts to gather. Each has a place where an ordinary person can find it. Copy the list. It will be your fact sheet.',
        board: {
          title: 'The fact sheet: eight facts',
          lines: [
            '1-2. Type, owner, size and services',
            '3. Quality: Care Compare rating and patient survey',
            '4-5. Who it serves; revenue and expenses on its return',
            '6-7. Assistance policy, community benefit, price page',
            '8. One recommendation, and one risk',
          ],
        },
      },
      { say: 'Care Compare, from Medicare, gives an overall star rating and patient survey results. The hospital’s website has its needs assessment and policies.' },
      { say: 'For a nonprofit’s money, ProPublica’s Nonprofit Explorer shows its tax return, the Form 990. Hospitals also file a schedule on community benefit.' },
      {
        check: {
          ask: 'You have chosen a nonprofit hospital that belongs to a large health system. What should you do first about its tax return?',
          replies: ['Use any hospital’s return', 'Check whether the return is filed under the hospital or the system', 'Skip money', 'Guess the figures'],
          right: 1,
          why: 'A system may file for all its hospitals together. If you mix the two you will report the wrong organization’s numbers. Check the name on the return.',
        },
      },
      {
        check: {
          ask: 'Which is the best question for a briefing?',
          replies: ['Everything about the hospital', 'What kind of hospital is this, who does it serve, how is it doing, and what next?', 'Is the hospital good?', 'Why do hospitals exist?'],
          right: 1,
          why: 'A good question is answerable and bounded, and it leads to a recommendation. “Everything” and “is it good?” cannot be finished or checked.',
        },
      },
      {
        say: 'Now a schedule. Four sittings, one for each step. Each sitting should end with something saved, so a bad week cannot lose the whole project.',
        board: {
          title: 'Four sittings',
          lines: [
            'Sitting 1: choose, frame and plan (today)',
            'Sitting 2: gather the eight facts with sources',
            'Sitting 3: check, fix and ask a reader',
            'Sitting 4: write it up, and show it',
          ],
        },
      },
      {
        note: {
          prompt: 'Write the hospital you will study, your reader, and your one-sentence question.',
          example: 'Hospital: the county’s community hospital. Reader: a new board member. Question: …',
        },
      },
      {
        say: 'One more rule: for every fact, write down the source and the date you looked. “I read it somewhere” is not a source.',
      },
      {
        code: {
          title: 'Your plan in three sentences',
          kind: 'write',
          prompt: 'Write your project plan in one paragraph (40 to 100 words): the hospital you will study (any real or imagined one), your reader, your question, and two of the sources you will use.',
          starter: '',
          tests: [
            { name: 'Names the reader', uses: 'board|reader|manager|executive|class', flags: 'i' },
            { name: 'States a question', uses: 'who|what|how|question', flags: 'i' },
            { name: 'Names a source', uses: 'Care Compare|Form 990|needs assessment|Explorer|website|census|QuickFacts', flags: 'i' },
            { name: 'One paragraph', paragraphs: [1, 1] },
            { name: '40 to 100 words', words: [40, 100] },
          ],
          hints: [
            'Say who will read it and what they will want to know.',
            'Then name two sources, such as Care Compare and the hospital’s community health needs assessment.',
          ],
          solution: 'I will study my county’s community hospital and write for a new board member who has no health care background. My question is what kind of hospital it is, who it serves, how it is doing, and what it should do next. I will take quality ratings and patient survey results from Care Compare, and the community’s needs from the hospital’s community health needs assessment. Each fact will have a source and a date.',
          review: 'A good plan names the reader, asks a bounded question, and lists real sources a person could open. Reward specificity and a realistic scope.',
          after: 'Now you have a plan. A project with a reader and a question is half done.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The project: a two-page briefing on one real hospital, for a new board member, from public sources only.',
      'A good plan names a reader and a bounded question, and leads to a recommendation.',
      'Eight facts: type, size, quality, who it serves, money, community benefit and assistance, prices, and a recommendation with its risk.',
      'Four sittings, each ending with something saved; every fact gets a source and a date.',
    ],
    words: [
      { term: 'briefing', means: 'a short document that tells a busy reader what they need to know to decide' },
      { term: 'Form 990', means: 'the annual tax return of a nonprofit organization, public by law' },
      { term: 'health system', means: 'a group of hospitals and clinics under one owner' },
      { term: 'source', means: 'the place a fact came from, written down with the date you looked' },
      { term: 'scope', means: 'how much a project will cover, and what it leaves out' },
    ],
    homework: {
      deed: 'Choose your hospital and write a one-page project plan',
      how: '1. Choose one hospital near you; write its full name and any system it belongs to. 2. Write your reader and your one-sentence question. 3. Copy the eight-fact list and next to each write the source you will use, with its web address if you have it. 4. Write the four sittings with a date each. Keep the page; it is the start of your project.',
      link: 'https://www.medicare.gov/care-compare/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'hca301-14',
    title: 'Your project: gather the facts',
    minutes: 13,
    goals: [
      'Find each of the eight facts and record it with a source and a date',
      'Keep what a source says apart from what you think it means',
      'Read the two money figures that matter on a nonprofit’s return',
    ],
    steps: [
      {
        say: 'Sitting two. You have a hospital and a question. Today you gather facts, and nothing goes on your sheet without a source and a date.',
        board: {
          title: 'HCA 301 · Lesson 14: Gather the Facts',
          lines: [
            'One line per fact: the fact, the source, the date',
            'A fact is what the source says; a reading is yours',
            'Where each of the eight facts lives',
            'What to do when a fact is missing',
          ],
        },
      },
      { say: 'Winston keeps a notebook with three columns: what, where, when. He says it has saved him in every audit he has sat through.' },
      {
        say: 'Make the sheet like this. Every row is a fact, its source and the date you saw it. Add a fourth column, labeled “my reading,” and keep it separate.',
        board: {
          title: 'The fact sheet',
          lines: [
            'Fact: “Overall star rating: 4 of 5”',
            'Source: Care Compare, hospital page',
            'Date I looked: the day, in writing',
            'My reading: “above average, not top”',
          ],
        },
      },
      { say: 'The difference matters. “Four stars” is a fact. “The hospital is good” is a reading a reader may dispute. Keep them in different columns.' },
      { say: 'Start with facts one and two. The hospital’s “About” page and its Care Compare listing give its type, owner, beds and services.' },
      {
        say: 'Here is where each of the first four facts lives, so you do not wander the web. Check these four places first, in this order.',
        board: {
          title: 'Where to look first',
          lines: [
            'Hospital’s own website: About, Services, Community',
            'Care Compare: ratings and patient survey',
            'The community health needs assessment (a PDF)',
            'Your county’s Census and Health Rankings pages',
          ],
        },
      },
      { say: 'Fact three is quality. Care Compare shows an overall rating and patient survey stars. The rating is relative: it compares hospitals with each other.' },
      { say: 'Fact four is who it serves. Use a county profile like the one from lesson 11, and the needs assessment. Note two or three priority needs.' },
      {
        say: 'Fact five is money. On the tax return find total revenue and total expenses for the same year. Their difference is the surplus.',
        board: {
          title: 'Reading the return',
          lines: [
            'Find total revenue and total expenses, same tax year',
            'Surplus = revenue − expenses',
            'Surplus ÷ revenue = how thin the margin is',
            'Look for the schedule on community benefit',
          ],
        },
      },
      { say: 'A surplus is not greed. A nonprofit uses it to replace equipment and plan ahead. A deficit is not shameful either. Both need a reason.' },
      {
        solve: {
          title: 'How thin is the margin?',
          prompt: 'A hospital’s return shows total revenue of $200 million and total expenses of $194 million. The surplus is what share of revenue? Answer as a percent.',
          answer: 3,
          unit: 'percent',
          hints: [
            'Find the surplus first: revenue minus expenses.',
            'That is $6 million. Divide it by the $200 million of revenue.',
          ],
          solution: 'Surplus: $200 million − $194 million = $6 million. $6 million ÷ $200 million = 0.03, or 3%.',
          after: 'Three percent. A thin margin, and typical of what a briefing should call careful, not profitable.',
        },
      },
      { say: 'Fact six is the community benefit schedule and the financial assistance policy. Copy the policy’s main rule, such as who qualifies, in its own words.' },
      { say: 'Fact seven is prices. Hospitals must post prices online. Find the page, and note whether a patient can find the price of one common service.' },
      {
        check: {
          ask: 'Which belongs in the “my reading” column?',
          replies: ['Overall rating: 4 of 5', 'Total revenue: $200 million', 'The hospital is run carefully', 'Beds: 180'],
          right: 2,
          why: 'The rating, the revenue and the beds are facts a source states. “Run carefully” is a judgment you make from the facts, so it goes in the reading column.',
        },
      },
      {
        check: {
          ask: 'Your hospital’s tax return is filed under its parent system, and the figures are huge. What should the sheet say?',
          replies: ['That these are the hospital’s numbers', 'That they are the system’s numbers, not the hospital’s alone', 'Nothing about it', 'That the return is wrong'],
          right: 1,
          why: 'A reader must know whose numbers they are. Label the figure with the filer’s name, and say so in your reading.',
        },
      },
      {
        say: 'When a fact is missing, do not fill it in. Write “not found,” list where you looked, and say what it means. An honest gap is worth more than a guess.',
      },
      {
        explain: {
          ask: 'In your own words: why do you keep a source column and a “my reading” column apart?',
          look: ['fact', 'source', 'judgment', 'reader'],
          model: 'The source column holds facts a reader can check. The reading column holds my own judgments, which a reader may disagree with. Keeping them apart lets the reader see which is which and trust the facts.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Every fact goes on the sheet with its source and the date you looked; your own reading goes in a separate column.',
      'Quality ratings are relative. A surplus is revenue minus expenses for the same year, and divided by revenue it shows the margin.',
      'Label whose numbers they are: the hospital’s or its system’s.',
      'When a fact is missing, write “not found” and say where you looked; never guess.',
    ],
    words: [
      { term: 'surplus', means: 'what is left when expenses are subtracted from revenue' },
      { term: 'margin', means: 'the surplus as a share of revenue' },
      { term: 'community benefit', means: 'the care and programs a nonprofit hospital reports for its community' },
      { term: 'price transparency', means: 'the rule that hospitals post their prices online' },
      { term: 'relative rating', means: 'a score that compares one hospital with others, not with perfect' },
    ],
    homework: {
      deed: 'Fill in your fact sheet: eight facts with sources and dates',
      how: '1. Make your four-column sheet (fact, source, date, my reading). 2. Gather as many of the eight facts as you can for your hospital from Care Compare, its website, its community health needs assessment and its tax return. 3. For each, write the source and the date. 4. Write “not found” where you cannot find one, and where you looked. 5. Add three lines in the reading column. Keep the sheet.',
      link: 'https://projects.propublica.org/nonprofits/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'hca301-15',
    title: 'Your project: check and improve it',
    minutes: 12,
    goals: [
      'Run a checking routine over every number in your sheet',
      'Spot the slips that make a hospital briefing unfair or wrong',
      'Ask a reader for feedback and turn it into three fixes',
    ],
    steps: [
      {
        say: 'Sitting three. Before you write, you check what you have. One wrong number is easy to dismiss, and the reader stops trusting the rest.',
        board: {
          title: 'HCA 301 · Lesson 15: Check and Improve',
          lines: [
            'The checking routine, number by number',
            'Slips that make a briefing wrong or unfair',
            'A reader finds what you cannot see',
            'Three fixes, made before you write',
          ],
        },
      },
      { say: 'A mistake found by you costs a minute. A mistake found by a board member costs your credibility. That is the reason for all of this.' },
      { say: 'Good analysts check in a fixed order. It is boring, and it works. Copy this routine. You will run it on every line of your sheet.' },
      {
        say: 'Five checks. Each takes a minute. Together they catch almost every error I have seen in a first briefing.',
        board: {
          title: 'The checking routine',
          lines: [
            '1. Source: could a reader open it and find this?',
            '2. Date: is it the latest, and the same year as the rest?',
            '3. Unit: dollars or millions? Percent or points?',
            '4. Whose: the hospital’s, or its whole system’s?',
            '5. Fair: would the hospital’s own staff call it fair?',
          ],
        },
      },
      { say: 'The year check is the one people skip. Revenue from one year set beside a rating from another year looks like a comparison. It is not.' },
      {
        solve: {
          title: 'A growth figure',
          prompt: 'Your draft says: “Revenue grew from $200 million to $212 million.” What is the percent increase?',
          answer: 6,
          unit: 'percent',
          hints: [
            'Find the change first: $212 million minus $200 million.',
            'Divide the change by the starting number, $200 million.',
          ],
          solution: 'Change: $212 million − $200 million = $12 million. $12 million ÷ $200 million = 0.06, which is 6%.',
          after: 'Six percent. Always divide by where it started.',
        },
      },
      {
        say: 'Now the slips that make a briefing unfair. These are the ones I ask my students to hunt for in their own drafts.',
        board: {
          title: 'Slips that mislead',
          lines: [
            'A star rating called “bad” when it is average',
            'Surplus called “profit” or “greed” with no context',
            'Charges quoted as if they were what patients pay',
            'One year called a trend',
            'A system’s figures given as one hospital’s',
          ],
        },
      },
      { say: 'Take the star rating. Three stars means average on the measures Medicare uses. It is not failing. Say “average,” and what was measured.' },
      { say: 'Take the surplus. It pays for the next machine, the next roof, the next bad year. Calling it profit without context is unfair, and wrong.' },
      {
        check: {
          ask: 'A draft says the hospital “made a $7 million profit.” The return shows revenue minus expenses of $7 million. What is the best fix?',
          replies: ['Leave it', 'Call it a $7 million surplus for the named year, with the source', 'Delete all numbers', 'Say “huge profit”'],
          right: 1,
          why: 'Name the figure for what it is, give the year and the source, and let the reader judge. “Profit” and “huge” are readings, not facts.',
        },
      },
      {
        check: {
          ask: 'The hospital charges $11,000 for a scan, according to a price list. Your draft says “patients pay $11,000.” What is wrong?',
          replies: ['Nothing', 'A charge is a list price, and most insured patients pay a far lower allowed amount', 'The scan is free', 'The list is illegal'],
          right: 1,
          why: 'Charges and payments are different. Say what the list shows, and that insured patients usually pay less than that.',
        },
      },
      {
        say: 'Here is how to give a reader the job. Hand them the sheet, say these three things, and then stay quiet while they read.',
        board: {
          title: 'Asking a reader',
          lines: [
            '“Tell me where you got lost.”',
            '“What would you want to know that is not here?”',
            '“Which number do you not believe?”',
          ],
        },
      },
      { say: 'Next, a reader. You cannot see your own mistakes, because you know what you meant. Ask one person to read your sheet and tell you what is unclear.' },
      { say: 'Do not explain while they read. If you have to explain a line, the line needs rewriting.' },
      { say: 'Give them one job: “Tell me where you got lost.” Do not defend. Write it down. The place they stumbled is the place a board member would stumble.' },
      {
        explain: {
          ask: 'In your own words: why should you check the year, the unit and whose numbers they are before you write?',
          look: ['year', 'unit', 'compare', 'trust'],
          model: 'Numbers from different years, in different units or from a different organization cannot be fairly compared. A mismatch makes the briefing wrong, and a reader who finds one error stops trusting the rest.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Run five checks on every number: source, date, unit, whose, and fair.',
      'Misleading slips: a rating called bad when it is average, a surplus called profit, charges called prices, a system’s numbers called a hospital’s.',
      'A percent change divides by the starting number.',
      'Ask one reader where they got lost, and turn it into fixes.',
    ],
    words: [
      { term: 'verify', means: 'to check a fact against its source before using it' },
      { term: 'unit', means: 'what a number is measured in, such as dollars, millions or percent' },
      { term: 'context', means: 'the facts around a number that tell a reader what it means' },
      { term: 'fair', means: 'accurate and not leaving out what would change a reader’s view' },
      { term: 'feedback', means: 'a reader’s account of what worked and what did not' },
    ],
    homework: {
      deed: 'Audit your fact sheet and have one person read it',
      how: '1. Run the five checks on every row of your sheet and mark each with a tick or a fix. 2. Look for each of the five misleading slips in your reading column. 3. Ask one person (a friend, a relative or a classmate) to read it and tell you where they got lost; write down what they say. 4. Make a list of three fixes and do them. Keep the corrected sheet and the list.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'hca301-16',
    title: 'Your project: finish it and show it',
    minutes: 13,
    goals: [
      'Write the two-page briefing with the recommendation first',
      'Say what you did in one résumé line and a thirty-second answer',
      'Choose what to study and do next',
    ],
    steps: [
      {
        say: 'Last sitting. You have checked facts and a plan. Today you write it up, and then you learn to say what you did to an employer in one breath.',
        board: {
          title: 'HCA 301 · Lesson 16: Finish and Show',
          lines: [
            'The two-page briefing, in order',
            'One résumé line',
            'A thirty-second answer for an interview',
            'What to learn next',
          ],
        },
      },
      { say: 'Busy readers do not read from the top to the bottom. They read the first lines and decide if the rest is worth it. So you put the answer first.' },
      {
        say: 'Here is the shape of the briefing. Copy it. It is the same shape a hospital’s executives use for their own memos.',
        board: {
          title: 'The briefing, in order',
          lines: [
            'Bottom line: your recommendation in one or two sentences',
            'Three findings, each with a number and a source',
            'Who the hospital serves, and what the community needs',
            'The risk, and the trade-off among access, cost, quality',
            'Next step; an appendix with the full fact sheet',
          ],
        },
      },
      { say: 'The trade-off line is where lesson 4 comes back. Every recommendation gives something up. Name it. One with no cost is not believed.' },
      { say: 'Keep each finding to two sentences. The fact, the source, and why it matters. The rest goes in the appendix, where the careful reader can find it.' },
      {
        check: {
          ask: 'Where should your recommendation go in the briefing?',
          replies: ['At the end, after all the facts', 'In the appendix only', 'First, as the bottom line, with the evidence after', 'Nowhere; just list the facts'],
          right: 2,
          why: 'A busy reader may stop after the first lines. Lead with the recommendation and let the facts support it. Facts without a recommendation leave the reader to guess your point.',
        },
      },
      { say: 'Now showing the work. A project helps only if people can see it. Save a clean PDF and keep your fact sheet. Both go in a portfolio folder.' },
      { say: 'In a résumé, one line is enough. The pattern is a verb, what you made, the kind of data, and who it was for or what it showed.' },
      {
        say: 'Here is the pattern with an example. Notice there is a verb to start, a number, and a plain description. No jargon, and no claim you cannot back up.',
        board: {
          title: 'The résumé line',
          lines: [
            'Verb + what + how many/what tools + for whom',
            'Prepared a two-page briefing on a 180-bed community',
            'hospital from 8 public sources (Care Compare, Form 990)',
            'for a mock board audience, with a sourced recommendation',
          ],
        },
      },
      {
        code: {
          title: 'Your résumé line',
          kind: 'write',
          prompt: 'Write one résumé line (20 to 50 words) for this project. Start with a verb such as Prepared, Analyzed or Researched, and include a number and the word hospital.',
          starter: '',
          tests: [
            { name: 'Starts with a verb', uses: '^(Prepared|Analyzed|Researched|Wrote|Compiled|Produced|Reviewed|Built|Created|Developed)', flags: 'i' },
            { name: 'Has a number', uses: '[0-9]' },
            { name: 'Names the hospital work', uses: 'hospital', flags: 'i' },
            { name: 'Names a source or tool', uses: 'Care Compare|Form 990|needs assessment|public|sources|Excel|Sheets', flags: 'i' },
            { name: '20 to 50 words', words: [20, 50] },
          ],
          hints: [
            'Begin with a verb: “Prepared a two-page briefing on…”',
            'Add a number (pages, sources or beds) and name one source such as Care Compare or a Form 990.',
          ],
          solution: 'Prepared a two-page briefing on a 180-bed community hospital from eight public sources, including Care Compare and its Form 990, with a recommendation on access, cost and quality for a mock board audience.',
          review: 'A good line starts with a verb, names what was made, gives one number and one named source, and claims only what was done. Reward plainness over buzzwords.',
          after: 'That one line fits on any résumé. Now say it aloud.',
        },
      },
      { say: 'For an interview, prepare a thirty-second answer: the situation, your task, what you did, the result. Practice until it sounds like talking.' },
      { say: 'Example: “I wanted to see how a hospital really works, so I studied ours from public sources and wrote a two-page briefing with a recommendation.”' },
      {
        say: 'Last, what next. A project like this opens doors, and the other classes in this room build on it. Copy the road ahead.',
        board: {
          title: 'What to learn next',
          lines: [
            'HCA 302: read the financial statements you only skimmed',
            'HCA 303: fraud, compliance and emergency-care law',
            'HCA 304: patient flow, quality and improvement projects',
            'Outside class: ask a hospital manager for a short interview',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is best?',
          replies: ['Hospital expert with great results', 'Prepared a two-page briefing on a community hospital from eight public sources', 'Responsible for hospitals', 'Did a school project'],
          right: 1,
          why: 'The best line starts with a verb, says what was made, gives a number and the kind of source, and claims nothing beyond what was done.',
        },
      },
      {
        check: {
          ask: 'An interviewer asks about your project. Which answer is strongest?',
          replies: ['“It was fine.”', '“I read a lot about hospitals.”', '“I studied our hospital from public data, found a 3% surplus, and recommended…”', '“I can’t remember.”'],
          right: 2,
          why: 'A strong answer states what you did, one concrete finding and what you recommended. It is specific, honest and short.',
        },
      },
      {
        note: {
          prompt: 'Write your thirty-second answer in four short parts: the situation, the task, what you did, and the result.',
          example: 'I wanted to understand how our community hospital works, so…',
        },
      },
      { say: 'The best next step is a person. When it is done, labeled student work, ask a hospital manager for fifteen minutes. Ask what you got wrong.' },
      { pause: PAUSE },
    ],
    recap: [
      'A briefing leads with the recommendation, then three sourced findings, who it serves, the risk and trade-off, and the next step.',
      'Save a clean PDF and the fact sheet as a portfolio.',
      'A résumé line is a verb, what you made, a number and a source or tool, and claims only what you did.',
      'The next steps: HCA 302, 303 and 304, and fifteen minutes with a real manager.',
    ],
    words: [
      { term: 'bottom line', means: 'the recommendation, put first so a busy reader sees it' },
      { term: 'portfolio', means: 'a folder of finished work you can show an employer' },
      { term: 'appendix', means: 'the back pages where the full detail is kept' },
      { term: 'trade-off', means: 'what a choice gives up to get what it gains' },
      { term: 'informational interview', means: 'a short talk with someone in a job you want to learn about' },
    ],
    homework: {
      deed: 'Finish the briefing, write the résumé line and send it to one reader',
      how: '1. Write the two-page briefing in the order on the board, bottom line first. 2. Save it as a PDF with your corrected fact sheet as the appendix. 3. Write your résumé line and a thirty-second spoken answer; say it aloud twice. 4. Send the PDF to one real reader (a teacher, a relative, or a manager who agrees) and ask what is unclear. Keep everything in one folder.',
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
  {
    ask: 'A plan has a $1,000 deductible and 20% coinsurance. The patient has paid nothing this year. A covered, in-network procedure has an allowed amount of $6,000. What does the patient owe?',
    replies: ['$1,200', '$2,000', '$1,000', '$6,000'],
    right: 1,
    why: 'Deductible first: $1,000. The rest is $5,000, and 20% of that is $1,000. The patient owes $2,000, assuming the out-of-pocket maximum is higher.',
  },
  {
    ask: 'A 66-year-old works for a company with 300 employees. He has the employer’s plan and Medicare. Which pays first?',
    replies: ['Medicare Part A', 'Medicaid', 'Neither; he must choose one', 'The employer’s plan'],
    right: 3,
    why: 'For a working person 65 or older at an employer with 20 or more employees, the employer plan is primary and Medicare is secondary.',
  },
  {
    ask: 'A group is paid $50 per member per month for 3,000 members. In one month its members’ care costs $135,000. What is the group’s result for the month?',
    replies: ['A surplus of $15,000', 'A loss of $15,000', 'A surplus of $135,000', 'It breaks even'],
    right: 0,
    why: 'Income: 3,000 × $50 = $150,000. Cost: $135,000. The result is a surplus of $15,000, and one bad month could reverse it.',
  },
  {
    ask: 'Hospital A had 30 readmissions among 200 discharges. Hospital B had 50 among 500. Which statement is correct?',
    replies: ['B is worse because it had more readmissions', 'The two rates are equal', 'A’s rate is 5 percentage points higher than B’s', 'A’s rate is 5 times B’s'],
    right: 2,
    why: 'A’s rate is 30 ÷ 200 = 15%. B’s is 50 ÷ 500 = 10%. The gap is 5 percentage points. Counts alone mislead; rates compare fairly.',
  },
  {
    ask: 'A letter from an insurer says “This is not a bill.” What is it?',
    replies: ['A bill from the hospital', 'A refund check', 'The insurer’s statement of how a claim was processed', 'A prior authorization'],
    right: 2,
    why: 'An explanation of benefits records what was billed, allowed and paid, and what the patient owes. It is not a request for payment.',
  },
  {
    ask: 'A patient is admitted as an inpatient on Tuesday and discharged Thursday, after Monday in observation. How many days count toward Original Medicare’s three-day rule?',
    replies: ['Two', 'Three', 'Four', 'One'],
    right: 0,
    why: 'Tuesday and Wednesday count. Monday was observation, and the day of discharge is not counted. Two is fewer than the three required.',
  },
  {
    ask: 'Which public document must a nonprofit hospital publish at least every three years to describe its community’s health needs?',
    replies: ['A chargemaster', 'A Form W-4', 'A prior authorization list', 'A community health needs assessment'],
    right: 3,
    why: 'The community health needs assessment is required of nonprofit hospitals and public. It is a good first source for any planner.',
  },
  {
    ask: 'Plan A: $2,520 a year in premiums, $400 spent on care in a healthy year, all under the deductible. Plan B: $3,600 premiums and $400 of care. Which costs less that year?',
    replies: ['Plan B, because of its lower deductible', 'Plan A, because its premium savings outweigh the difference in cost sharing', 'They cost the same', 'It cannot be told'],
    right: 1,
    why: 'Plan A totals $2,920 and Plan B $4,000. In a year with little care, the lower premium wins. In a year with big care, the lower deductible may win.',
  },
  {
    ask: 'A student’s draft says the hospital “made a $7 million profit,” using revenue minus expenses from a tax return, with no year. What is the best fix?',
    replies: ['Round it to $10 million', 'Delete the number', 'Call it a surplus (revenue minus expenses) for the named year, with the source', 'Compare it with another hospital in another year'],
    right: 2,
    why: 'A figure should be called what it is, with its year and source, so a reader can check it. “Profit” is a judgment, and a missing year makes it unusable.',
  },
  {
    ask: 'Where should the recommendation go in a briefing for a busy board member?',
    replies: ['First, as the bottom line, with the evidence after', 'Last, after all the facts', 'Only in an appendix', 'Nowhere; the reader will decide'],
    right: 0,
    why: 'A busy reader may read only the opening lines. Lead with the recommendation and let the facts support it. Name its trade-off and its risk.',
  },
];
