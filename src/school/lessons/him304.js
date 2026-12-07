// HIM 304 — Revenue Cycle & Reimbursement. Professor Mateo Brzezinski, the
// Records Room (the Commonweal Hall, Heartsease). How a visit becomes a
// payment: registration to payment, claims and how payers pay (fee schedules,
// DRGs), denials, audits and appeals, and charge capture and clean claims.
// United States practice as it is today; contracts and state rules differ,
// and the lessons say so. Its stations: 0 the demonstration table, 1 the file
// shelves (Gus, the records clerk), 2 the coding desk (Priyanka, the medical
// coder). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'him304-1',
    title: 'From registration to payment: the revenue cycle',
    minutes: 13,
    goals: [
      'Name the stages of the revenue cycle, from front end to back end',
      'Explain allowed amount, deductible, copay and coinsurance',
      'Work out what a patient owes, what the plan pays and what is written off',
    ],
    steps: [
      {
        say: 'Welcome to the last class of the series. I’m Professor Brzezinski. A hospital pays its nurses before it is paid. Today is how the money comes back.',
        board: {
          title: 'HIM 304 · Lesson 1: The revenue cycle',
          lines: [
            'The cycle, front end to back end',
            'Registration and insurance checks',
            'Claims and payers',
            'Who owes what: allowed amount, deductible, coinsurance',
          ],
        },
      },
      { say: 'The revenue cycle is every step that turns a visit into a payment, from the first phone call to the last dollar. One broken step stalls the money.' },
      {
        say: 'People divide it into three parts. Learn what happens in each.',
        board: {
          title: 'The revenue cycle',
          lines: [
            'Front end: schedule, register, verify coverage, authorize',
            'Middle: document the care, capture charges, code',
            'Back end: send the claim, payer decides, post payment',
            'Then: follow up on denials, bill the patient',
          ],
        },
      },
      { say: 'The front end is registration. A clerk takes the name, birth date and insurance card, then checks the coverage is active: eligibility verification.' },
      { say: 'Some services also need prior authorization: the payer’s approval before the service is given. Without it, the payer may refuse to pay later.' },
      {
        check: {
          ask: 'A patient arrives for a scheduled MRI. Her plan requires prior authorization, and no one asked for it. What is the most likely result?',
          replies: ['The claim is paid at a reduced rate', 'The claim is denied for no authorization, even though the MRI was needed', 'The payer approves it after the fact'],
          right: 1,
          why: 'Payers that require approval in advance usually deny without it. The care was right, but the paperwork was missing. This is why the front end matters.',
        },
      },
      { say: 'Mistakes at the front travel all the way down. A misspelled name or wrong ID number may not hurt until the claim bounces weeks later.' },
      { say: 'In the middle, the care is written up, each service or supply gets a charge, and a coder assigns codes from the notes. You learned that in HIM 301.' },
      { say: 'At the back end, the claim goes out. Physicians use the CMS-1500 form and hospitals the UB-04. Both travel electronically as 837 files.' },
      { say: 'The payer then decides: pay, pay part, or deny. It sends a remittance advice back to the hospital and an explanation of benefits to the patient.' },
      {
        say: 'Now the money words. You need them exactly, because a patient’s bill is built from them.',
        board: {
          title: 'Who pays what',
          lines: [
            'Charge: the hospital’s list price',
            'Allowed amount: what the plan’s contract says it is worth',
            'Deductible: what the patient pays first, each year',
            'Copay: a flat fee. Coinsurance: a percent of what remains',
            'Contractual adjustment: charge minus allowed, written off',
          ],
        },
      },
      {
        check: {
          ask: 'An in-network hospital charges $2,000. The plan’s allowed amount is $1,200. May the hospital bill the patient the other $800?',
          replies: ['Yes, it is the hospital’s price', 'No, it is a contractual adjustment the hospital writes off', 'Only after thirty days'],
          right: 1,
          why: 'By contract, an in-network hospital accepts the allowed amount as payment in full, patient share included. The $800 difference is written off.',
        },
      },
      {
        say: 'Let me work one. Charge $800. Allowed $500. The deductible is already met. Coinsurance is 20%.',
        board: {
          title: 'Worked example',
          lines: [
            'Charge $800, allowed $500, deductible met, coinsurance 20%',
            'Patient: 20% × $500 = $100',
            'Plan pays: $500 − $100 = $400',
            'Written off: $800 − $500 = $300',
            'Check: $100 + $400 + $300 = $800',
          ],
        },
      },
      {
        say: 'One more with the deductible in it. Charge $900, allowed $500, $100 of deductible left, coinsurance 20%. Patient: $100 + 20% of $400 = $180.',
      },
      {
        solve: {
          title: 'What does the patient owe?',
          prompt: 'In-network charge $1,000. The plan’s allowed amount is $600. The patient has $200 of deductible left, then pays 20% coinsurance on the rest of the allowed amount. How much does the patient owe?',
          answer: 280,
          tolerance: 0.5,
          unit: 'dollars',
          accept: ['$280', '280.00'],
          hints: [
            'Start from the allowed amount, $600, not the charge. The first $200 is deductible.',
            'Deductible $200. What is left is $600 − $200 = $400. Coinsurance is 20% of that. Add the two parts.',
          ],
          solution: 'Patient: deductible $200 + 20% × ($600 − $200) = $200 + $80 = $280. The plan pays $600 − $280 = $320. The hospital writes off $1,000 − $600 = $400.',
          after: 'That three-way split is the bill, the payment and the write-off. Every account in the hospital ends up in one of those three places.',
        },
      },
      {
        lab: {
          title: 'Following one visit',
          at: 0,
          intro: 'Come to the demonstration table. A slate shows a registration window, and beside it, a claim waiting in the queue. We follow one patient through.',
          steps: [
            {
              do: 'Check in at the registration window',
              see: 'A clerk scans an insurance card, keys in the birth date and sends an eligibility request. Seconds later: coverage active, $30 copay, $1,500 deductible with $400 met.',
            },
            {
              do: 'Collect the copay',
              see: 'The clerk takes $30 at the window. Money collected before the patient leaves is the easiest money a hospital ever gets.',
            },
            {
              do: 'Open the claim in the queue',
              see: 'It carries the patient’s name, ID number, the date of service, the codes and the charges. Each of those was keyed or coded by someone earlier in the day.',
            },
            {
              do: 'Compare the card to the claim',
              ask: 'The card says Katherine Wu. The claim says Catherine Wu. What will the payer’s system probably do?',
              replies: ['Reject or deny it as a mismatch', 'Pay it anyway', 'Quietly correct the name'],
              right: 0,
              why: 'Payers match name, birth date and ID number against their own records. A mismatch can stop the claim at the door and cost days or weeks.',
            },
          ],
          record: 'In your own words: why does a small registration error cost money days later?',
          after: 'A hospital that gets the front end right sends fewer problem claims down the line.',
        },
      },
      {
        check: {
          ask: 'A physician’s office is billing for an office visit on paper. Which claim form does it use?',
          replies: ['UB-04', 'CMS-1500', 'Form W-2'],
          right: 1,
          why: 'The CMS-1500 is the professional claim form for physicians and other practitioners. Hospitals bill their facility services on the UB-04.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is registration called the front end, and why do mistakes there cost money later?',
          look: ['front', 'registration', 'insurance', 'claim', 'denied', 'eligibility', 'later'],
          model: 'Registration is the first step of the cycle. It captures the patient’s identity and coverage. If a name or ID is wrong, or authorization is missing, the error rides along unnoticed and the claim is denied weeks later, when it costs more to fix.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we open the claim itself, and how a payer decides what to pay.' },
    ],
    recap: [
      'The cycle runs front end (registration, eligibility), middle (documentation, charges, coding) and back end (claim, payment, follow-up).',
      'Errors made at registration travel with the claim and cost the most when they surface as denials.',
      'A patient’s bill starts from the allowed amount: deductible, then copay or coinsurance. The rest is written off.',
      'Physicians bill on the CMS-1500 and hospitals on the UB-04, electronically as 837 files.',
    ],
    words: [
      { term: 'revenue cycle', means: 'every step from scheduling a visit to collecting the payment' },
      { term: 'eligibility', means: 'whether a patient’s coverage is active for the date of service' },
      { term: 'prior authorization', means: 'the payer’s approval of a service before it is given' },
      { term: 'allowed amount', means: 'what the payer’s contract says a service is worth' },
      { term: 'deductible', means: 'what the patient pays first each year before coinsurance begins' },
      { term: 'coinsurance', means: 'a percent of the allowed amount the patient pays' },
      { term: 'contractual adjustment', means: 'the charge minus the allowed amount, written off' },
      { term: 'remittance advice', means: 'the payer’s explanation of what it paid and why' },
    ],
    homework: {
      deed: 'Read a real explanation of benefits line by line',
      how: 'Find an explanation of benefits (EOB) from your own insurance or a family member’s, with permission, or a sample online. Circle four numbers: the amount billed, the allowed amount, what the plan paid and what the patient owes. The write-off is the amount billed minus the allowed amount. Check that the plan’s payment, the patient’s share and the write-off add up to the amount billed. If they do not, find the line that explains the gap.',
      link: 'https://www.healthcare.gov/glossary/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'him304-2',
    title: 'Claims, DRGs and fee schedules',
    minutes: 14,
    goals: [
      'Name the main parts of a claim',
      'Calculate payment under a fee schedule and under a DRG',
      'Explain why a documented complication changes a DRG, and why a query must never lead',
    ],
    steps: [
      {
        say: 'A claim is a bill written in the payer’s language. Today you learn to read it, and how payers turn it into a dollar figure.',
        board: {
          title: 'HIM 304 · Lesson 2: Claims, DRGs, fee schedules',
          lines: [
            'The parts of a claim',
            'Fee schedules and RVUs',
            'DRGs: one payment for one stay',
            'Documentation, queries and honest coding',
          ],
        },
      },
      {
        say: 'Every claim answers the same questions: who was treated, who pays, who gave the care, what was done, why, how much, when and where.',
        board: {
          title: 'The parts of a claim',
          lines: [
            'Patient and insurance ID numbers: who, who pays',
            'Provider and facility NPI: who gave the care',
            'Procedure codes (CPT) and charges: what, how much',
            'Diagnosis codes (ICD-10-CM): why it was needed',
            'Dates and place of service: when and where',
          ],
        },
      },
      { say: 'The NPI is the National Provider Identifier, ten digits. Every provider and facility that bills has one, and claims use it instead of a name.' },
      { say: 'Notice the pair: procedure and diagnosis. The diagnosis is the reason the service was needed. A payer reads the two together for medical necessity.' },
      {
        check: {
          ask: 'A claim lists a CT scan of the head. The only diagnosis on it is a sprained ankle. What will a payer’s checks likely say?',
          replies: ['Fine, any diagnosis will do', 'The diagnosis does not support the scan, so it may be denied', 'The scan will be paid twice'],
          right: 1,
          why: 'Payers test whether the diagnosis justifies the procedure. A sprained ankle does not call for a head CT, so the claim is flagged for medical necessity.',
        },
      },
      { say: 'How the payer pays depends on the contract. Four ways cover most of what you will see.' },
      {
        say: 'Here is the map of payment methods.',
        board: {
          title: 'How payers pay',
          lines: [
            'Fee schedule: a set price for each service',
            'DRG: one flat payment for a whole inpatient stay',
            'Per diem: a set amount for each day in the hospital',
            'Capitation: a fixed monthly payment per member',
          ],
        },
      },
      { say: 'Start with fee schedules. Medicare’s physician fee schedule gives each service relative value units, RVUs: work, practice cost and malpractice cost.' },
      {
        say: 'Add up the RVUs and multiply by a dollar figure called the conversion factor. Many private contracts are a percent of the Medicare amount.',
        board: {
          title: 'Fee schedule payment',
          lines: [
            'Payment = total RVUs × conversion factor',
            'Medicare also adjusts for the local cost of care',
            'Sample: 2.5 RVUs × $34 = $85',
            'Real values are reset by Medicare every year',
          ],
        },
      },
      {
        check: {
          ask: 'A visit has 4.0 total RVUs, and the conversion factor in a sample contract is $30. What is the payment?',
          replies: ['$7.50', '$34', '$120', '$1,200'],
          right: 2,
          why: 'Payment = RVUs × conversion factor = 4.0 × $30 = $120. Dividing instead of multiplying gives $7.50, which is not a price anyone pays.',
        },
      },
      { say: 'Hospitals are paid differently for a stay. Medicare’s inpatient system, since 1983, pays one amount per discharge, set by a DRG.' },
      { say: 'A program called a grouper reads the principal diagnosis, secondary diagnoses, procedures and discharge status from the codes. It returns one MS-DRG.' },
      {
        say: 'Each MS-DRG has a relative weight: 1.0 is an average case. Heavier cases weigh more. Payment is roughly the weight times the hospital’s base rate.',
        board: {
          title: 'DRG payment',
          lines: [
            'Payment ≈ relative weight × the hospital’s base rate',
            'Sample: 0.9 × $6,000 = $5,400',
            'Pneumonia has three levels: 195, 194, 193',
            '195 no CC/MCC · 194 with CC · 193 with MCC',
            'Weights are updated every year',
          ],
        },
      },
      { say: 'A CC is a complication or comorbidity, and an MCC is a major one. Acute respiratory failure is an MCC, if the provider documents and treats it.' },
      {
        check: {
          ask: 'A hospital’s actual cost for a DRG stay is $10,000. The DRG pays a flat $8,400. How much does the hospital receive?',
          replies: ['$10,000', '$8,400', '$1,600'],
          right: 1,
          why: 'A DRG is a flat payment, whatever the stay costs. Efficient stays leave a margin and costly ones lose money. The $1,600 is the hospital’s loss.',
        },
      },
      {
        solve: {
          title: 'The DRG payment',
          prompt: 'A patient is grouped into a DRG with a relative weight of 1.4. The hospital’s base rate is $6,000. What is the approximate payment for the stay?',
          answer: 8400,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$8,400', '8400.00'],
          hints: [
            'Payment is the relative weight times the base rate.',
            '1.4 × 6,000. Do 6,000 + 0.4 × 6,000 if it helps.',
          ],
          solution: 'Payment ≈ weight × base rate = 1.4 × $6,000 = $8,400. A sample worked once on the board: 0.9 × $6,000 = $5,400. Real payments add wage and other adjustments.',
          after: 'That is why one documented complication can matter. It can move a case to a heavier DRG.',
        },
      },
      {
        lab: {
          title: 'One condition, one DRG',
          at: 2,
          intro: 'Come over to the coding desk. Priyanka has a pneumonia stay on her screen. She wants to show you how one line in the chart moves the DRG.',
          steps: [
            {
              do: 'Group the stay as it is charted',
              see: 'The grouper returns DRG 195, pneumonia without CC or MCC, with a sample weight of 0.7. Priyanka says the chart lists pneumonia and nothing else.',
            },
            {
              do: 'Read the notes from day two',
              see: 'Nurses charted oxygen at 6 liters, a breathing rate of 32 and a face mask. The doctor’s notes never name the condition behind them.',
            },
            {
              do: 'Decide what Priyanka may code',
              ask: 'Can she code respiratory failure from the nurses’ notes?',
              replies: ['Yes, a nurse documented it', 'No. Only the provider’s diagnosis is coded, so she sends a query', 'Yes, from the oxygen order'],
              right: 1,
              why: 'Coders do not diagnose. A diagnosis counts only when the provider documents it. The way to ask is a query.',
            },
            {
              do: 'Read Priyanka’s query',
              see: '“Dr. Hale, the chart shows oxygen at 6 L, a rate of 32 and a face mask. Can you clarify the clinical significance? Options: acute respiratory failure; hypoxemia only; other, please specify; unable to determine.”',
            },
            {
              do: 'Read the doctor’s answer and regroup',
              see: 'The doctor writes “acute hypoxic respiratory failure, treated with oxygen.” The grouper now returns DRG 193, pneumonia with MCC, with a sample weight of 1.5.',
            },
            {
              do: 'Judge the change',
              ask: 'Why is the higher payment legitimate?',
              replies: ['Because the coder chose the heavier DRG', 'Because it pays more', 'Because the condition was real, treated and documented by the provider'],
              right: 2,
              why: 'The payment follows the documented care. The query gave the doctor choices, including “unable to determine,” and led nowhere.',
            },
          ],
          record: 'In your own words: what makes Priyanka’s query fair, and what would make it leading?',
          after: 'A leading query pushes toward a diagnosis. A good one only asks the doctor to say what is true.',
        },
      },
      { say: 'The other side is serious. Coding a condition that was not there, to raise payment, is upcoding. It can be fraud under the False Claims Act.' },
      {
        note: {
          prompt: 'Explain in two sentences why a documented complication changes a DRG’s payment, and why that is fair.',
          example: 'A sicker patient needs more care, so the DRG weighs more. It is fair only when the provider documented a real, treated condition.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: what happens when the payer says no.' },
    ],
    recap: [
      'A claim names the patient, the payer, the provider’s NPI, the procedures with charges, and the diagnoses that justify them.',
      'A fee schedule pays total RVUs times a conversion factor. A DRG pays one flat amount per inpatient stay.',
      'A DRG payment is roughly the relative weight times a base rate. A documented CC or MCC can raise the weight.',
      'A query asks and never leads. Coding a condition that was not there, to be paid more, is upcoding.',
    ],
    words: [
      { term: 'claim', means: 'the bill sent to a payer, with codes and charges' },
      { term: 'NPI', means: 'National Provider Identifier: a ten-digit number for each provider' },
      { term: 'fee schedule', means: 'a list of what a payer pays for each service' },
      { term: 'RVU', means: 'relative value unit: a service’s weight in a fee schedule' },
      { term: 'conversion factor', means: 'the dollars paid per RVU' },
      { term: 'DRG', means: 'diagnosis-related group: one flat payment for an inpatient stay' },
      { term: 'MCC', means: 'major complication or comorbidity, which raises a DRG’s weight' },
      { term: 'upcoding', means: 'coding something more serious than the facts support' },
    ],
    homework: {
      deed: 'Calculate three payments from a sample fee schedule and DRG table',
      how: 'On paper, invent a mini fee schedule with three services and their RVUs, and pick a conversion factor. Compute each payment. Then invent two DRGs with weights and a base rate, and compute both. Write one sentence on what would be unfair to change about a diagnosis to move from the first DRG to the second.',
      link: 'https://www.cms.gov/medicare/payment/prospective-payment-systems/acute-inpatient-pps',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'him304-3',
    title: 'Denials, audits and appeals',
    minutes: 14,
    goals: [
      'Tell a rejection from a denial, and a soft denial from a hard one',
      'Read a remittance’s group code and reason code, and judge whether an appeal is worth it',
      'Describe an appeal, and what to do if an audit finds an overpayment',
    ],
    steps: [
      {
        say: 'A payer reads a claim and does one of three things: pays, pays part, or denies. A denial is often not a no. Often it means fix this.',
        board: {
          title: 'HIM 304 · Lesson 3: Denials, audits, appeals',
          lines: [
            'Rejections and denials',
            'Reading a remittance',
            'Appeals, with deadlines',
            'Audits and overpayments',
          ],
        },
      },
      {
        say: 'First, a distinction that saves hours. A rejection is not a denial.',
        board: {
          title: 'Rejection, soft denial, hard denial',
          lines: [
            'Rejection: bounced at the door (format, missing field)',
            'Fix it and send it again. No appeal.',
            'Soft denial: processed, but fixable (missing info)',
            'Hard denial: usually final (late filing, not covered)',
          ],
        },
      },
      { say: 'A rejected claim never entered the payer’s decision. Fix the error and resubmit. A denial was processed and refused, so you correct or appeal it.' },
      {
        say: 'The payer’s answer comes as a remittance. Each adjustment has a group code and a reason code. Learn the common ones.',
        board: {
          title: 'Reading a remittance',
          lines: [
            'Group: CO provider write-off · PR patient owes',
            'Reason 1 deductible · 2 coinsurance · 3 copay',
            'Reason 45: charge exceeds fee schedule (contract)',
            'Reason 50: not medically necessary',
            'Reason 29: filing time limit passed · 197: no authorization',
          ],
        },
      },
      { say: 'Most lines are routine. CO-45 is just the contract at work, the contractual adjustment from earlier. The ones to look into are 50, 29 and 197.' },
      {
        check: {
          ask: 'A remittance line reads PR-2, $60. What does it mean?',
          replies: ['The hospital writes off $60', 'The patient owes $60 in coinsurance', 'The claim was denied for $60'],
          right: 1,
          why: 'PR means patient responsibility, and reason 2 is coinsurance. Group CO would mean a provider write-off, so PR-2 is a bill for the patient.',
        },
      },
      { say: 'The most common denials start at the front: registration, eligibility and authorization. Coding and documentation come next, then late filing.' },
      { say: 'Good teams track the denial rate, denials divided by claims sent, and work the causes. Appeals fix one claim. Fixing the cause fixes the next hundred.' },
      {
        say: 'A worked example. Then you decide whether an appeal is worth it.',
        board: {
          title: 'Denial rate and the value of an appeal',
          lines: [
            'Denial rate = denied claims ÷ claims sent',
            '1,250 sent, 100 denied: 100 ÷ 1,250 = 8%',
            'Expected value = chance of winning × amount − cost',
            '$1,000 claim, 50% chance, $40 cost: $500 − $40 = $460',
          ],
        },
      },
      {
        solve: {
          title: 'Is the appeal worth it?',
          prompt: 'A $2,400 claim was denied. In your hospital’s history, 60% of appeals of this kind of denial are overturned. An appeal costs $60 of staff time. What is the expected net gain from appealing?',
          answer: 1380,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$1,380', '1380.00'],
          hints: [
            'Expected value is the chance of winning times the amount, minus what the appeal costs.',
            '0.60 × 2,400 = 1,440. Now subtract the $60 cost.',
          ],
          solution: 'Expected net gain = 0.60 × $2,400 − $60 = $1,440 − $60 = $1,380. At that rate, appealing is clearly worth the staff time.',
          after: 'An appeal that is cheap and likely to win should never be skipped. The team that skips them is giving money away.',
        },
      },
      { say: 'Appeals have strict deadlines. In original Medicare, the first level, a redetermination, must be requested within 120 days of receiving the notice.' },
      {
        say: 'Medicare has five levels, and other payers have their own. Check the letter and the contract each time.',
        board: {
          title: 'Original Medicare Part A and B appeals',
          lines: [
            '1. Redetermination by the Medicare contractor',
            '2. Reconsideration by an independent contractor',
            '3. Hearing before an administrative law judge',
            '4. Review by the Medicare Appeals Council',
            '5. Federal court',
          ],
        },
      },
      {
        lab: {
          title: 'Building an appeal',
          at: 1,
          intro: 'Come over to the file shelves. Gus has a denial letter and a folder. He says the hospital has a case, but the proof is somewhere in the paper.',
          steps: [
            {
              do: 'Read the denial letter',
              see: 'It reads CO-197, no authorization on file, for a knee MRI on March 3. Gus says “They claim we never asked.”',
            },
            {
              do: 'Search the folder',
              see: 'A phone log: authorization approved February 27, reference AU-88123, entered by a scheduler. The number was never attached to the claim.',
            },
            {
              do: 'Choose the next move',
              ask: 'What should the team do?',
              replies: ['Appeal with the reference number and the phone log', 'Write the claim off', 'Bill the patient for the whole MRI'],
              right: 0,
              why: 'The hospital has proof the approval existed. An appeal, or a corrected claim if the payer allows one, puts it in front of the payer. Writing off gives up money it earned.',
            },
            {
              do: 'Look at the letter’s date',
              see: 'The letter gives 90 days from its date to appeal. Gus writes the last day on the folder tab in red marker.',
            },
            {
              do: 'Ask why the red tab matters',
              ask: 'Why mark the deadline so loudly?',
              replies: ['A late appeal is almost always lost, however right it is', 'Red markers are easier to find', 'It makes the patient pay'],
              right: 0,
              why: 'Payers enforce deadlines strictly. A perfect case filed on day 91 usually loses, so the team treats the date as part of the work.',
            },
          ],
          record: 'In your own words: what goes in a good appeal packet?',
          after: 'A strong appeal states the facts, cites the policy and attaches the proof. It does not argue feelings.',
        },
      },
      { say: 'Not all checking comes before payment. Payers and the government audit claims afterwards. Recovery audit contractors are paid from what they recover.' },
      { say: 'If an audit finds an overpayment, the payer takes it back, often out of later payments: recoupment. A hospital may appeal that too.' },
      { say: 'A hospital that finds a Medicare overpayment itself must generally report and return it within 60 days of identifying it. Check the current rule.' },
      {
        check: {
          ask: 'A clearinghouse bounces a claim back because the patient’s ZIP code is missing. What is the right step?',
          replies: ['File a formal appeal', 'Write the claim off', 'Add the ZIP and send the claim again'],
          right: 2,
          why: 'This is a rejection, not a denial. The payer never decided on it. Fix the missing field and resubmit. An appeal is for a processed denial.',
        },
      },
      {
        check: {
          ask: 'Your hospital’s own review shows Medicare paid $20,000 too much on a set of claims. What should the hospital do?',
          replies: ['Keep it, since the payer’s system made the error', 'Wait for the payer to ask', 'Report and return it within the required time'],
          right: 2,
          why: 'Keeping money you know is not yours is a False Claims Act risk with Medicare. The right course is to report and return it, with advice from compliance.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is it smarter to fix the cause of denials than to appeal each one?',
          look: ['cause', 'front', 'registration', 'prevent', 'denial rate', 'appeal'],
          model: 'An appeal fixes a single claim and costs staff time. A cause, such as missing authorization at registration, produces denials over and over. Fixing it at the source prevents the whole group, so the denial rate falls and the team spends less on rework.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time, the other side of the coin: getting claims right the first time.' },
    ],
    recap: [
      'A rejection bounces before the payer decides: fix and resend. A denial was processed: correct it or appeal. Hard denials are usually final.',
      'A remittance gives a group code (CO provider, PR patient) and a reason code, such as 1, 2, 3, 45, 50, 29 or 197.',
      'Denial rate is denied claims divided by claims sent. An appeal is worth it when chance of winning times amount beats its cost.',
      'Appeals have strict deadlines. An overpayment the hospital finds must generally be reported and returned within 60 days.',
    ],
    words: [
      { term: 'rejection', means: 'a claim bounced for format or missing data before the payer decides' },
      { term: 'denial', means: 'a processed claim that the payer refuses to pay in whole or part' },
      { term: 'reason code', means: 'a standard number on a remittance saying why an amount was adjusted' },
      { term: 'denial rate', means: 'denied claims divided by claims sent' },
      { term: 'appeal', means: 'a formal request that the payer reconsider a denial' },
      { term: 'recovery audit contractor', means: 'a firm paid from what it recovers by finding Medicare overpayments' },
      { term: 'overpayment', means: 'money a payer paid that the provider was not owed' },
      { term: 'recoupment', means: 'a payer taking back an overpayment, often from later payments' },
    ],
    homework: {
      deed: 'Draft an appeal letter for a sample denial',
      how: 'Use this case: a $1,800 emergency room claim was denied as not medically necessary (reason 50). The patient arrived with chest pain and an abnormal ECG. In five or six sentences, write an appeal that names the claim, the reason cited, the facts from the chart and the proof you would attach. Keep it factual: no anger and no guessing. Then list the deadline you would need to check.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'him304-4',
    title: 'Charge capture and clean claims',
    minutes: 14,
    goals: [
      'Explain charge capture and the chargemaster',
      'Find the errors that make a claim unclean, and compute a first-pass rate',
      'Name the practices that keep billing honest',
    ],
    steps: [
      {
        say: 'We end where money begins: with the charge. If a service is never charged, it is never billed, and no one will ever notice it was missed.',
        board: {
          title: 'HIM 304 · Lesson 4: Charge capture and clean claims',
          lines: [
            'The chargemaster and charge capture',
            'What it costs to miss a charge',
            'The clean claim, and what makes one dirty',
            'Compliance: billing honestly',
          ],
        },
      },
      { say: 'Every hospital keeps a master list of what it can bill: each service, supply and room. It is the chargemaster. Entries get used thousands of times.' },
      {
        say: 'Here is how a few entries look. The prices are samples.',
        board: {
          title: 'A few chargemaster rows (sample prices)',
          lines: [
            'CBC with differential · CPT 85025 · rev 0300 · $38',
            'Chest X-ray, 2 views · CPT 71046 · rev 0320 · $210',
            'Venipuncture · CPT 36415 · rev 0300 · $18',
            'Revenue code: the department. CPT: the service.',
          ],
        },
      },
      { say: 'A revenue code is a four-digit code on a hospital claim that says which department the charge belongs to, such as laboratory or radiology.' },
      { say: 'Charge capture is how a service gets onto the patient’s account. Some capture is automatic: a resulted lab order drops its charge. Some is manual.' },
      { say: 'Manual capture is where things slip: a charge sheet for a procedure, the supplies used in an operating room, a dressing the nurse applied.' },
      { say: 'Two errors matter. A missed charge is lost revenue. A wrong or duplicate charge is overbilling, a compliance risk. Daily reconciliation finds both.' },
      {
        solve: {
          title: 'What a missed supply costs',
          prompt: 'A unit uses a supply item priced at $85 and forgets to charge it for 12 patients a week. Counting 52 weeks, how many dollars in charges are lost in a year?',
          answer: 53040,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$53,040', '53040.00'],
          hints: [
            'First find the weekly loss: 12 patients times $85.',
            '12 × 85 = 1,020 a week. Multiply by 52 weeks.',
          ],
          solution: 'Weekly: 12 × $85 = $1,020. Yearly: $1,020 × 52 = $53,040 in charges. What is actually collected depends on the contract, but the lost billing is real.',
          after: 'No one made a mistake that anyone could see. That is exactly how revenue leaks.',
        },
      },
      {
        say: 'Next: the clean claim. That is a claim with no errors and nothing missing, which can be paid on its first submission without anyone touching it.',
        board: {
          title: 'The clean claim',
          lines: [
            'Clean: payable on the first pass, no rework',
            'First-pass rate = claims paid first time ÷ claims sent',
            '940 of 1,000 paid first time = 94%',
            'Each dirty claim costs staff time and delays payment',
          ],
        },
      },
      {
        check: {
          ask: 'A team sent 2,000 claims this month. 1,840 were paid on the first submission. What is its first-pass rate?',
          replies: ['8%', '92%', '1,840%', '16%'],
          right: 1,
          why: '1,840 ÷ 2,000 = 0.92, so 92%. The other 160 claims, 8%, needed rework. The number to watch is the one that shows how many stayed clean.',
        },
      },
      {
        say: 'Why do claims go dirty? The same few reasons, again and again.',
        board: {
          title: 'Why claims go dirty',
          lines: [
            'Patient name, birth date or ID does not match the payer',
            'Authorization number missing',
            'Diagnosis does not support the service',
            'Codes billed apart that belong together (unbundling)',
            'Missing or wrong modifier, or past the filing deadline',
          ],
        },
      },
      { say: 'Before a claim leaves, software called a scrubber tests it against rules. Some of them are from CMS’s National Correct Coding Initiative, NCCI.' },
      { say: 'NCCI lists code pairs that should not be billed together, since one is part of the other. Billing a bundled procedure’s parts apart is unbundling.' },
      { say: 'A modifier is a two-character addition to a code that tells the payer something about the service, like modifier 59 for a distinct procedure.' },
      {
        check: {
          ask: 'A biller finds a claim held by an edit. She could add modifier 59 and it would pass, but the two procedures were not distinct. What should she do?',
          replies: ['Add it, since scrubbers are often wrong', 'Not add it: a modifier must state a true fact, so check the record', 'Add it and make a note in the chart'],
          right: 1,
          why: 'A modifier is a statement to the payer. If it is not true, the claim is false. The honest fix is to check the record, correct the codes or ask the coder.',
        },
      },
      {
        lab: {
          title: 'Scrubbing a claim',
          at: 2,
          intro: 'Come over to the coding desk. Priyanka has a claim on her screen that the scrubber stopped. Let’s find out what is wrong with it.',
          steps: [
            {
              do: 'Compare the patient with the insurance card',
              ask: 'The card shows Marisol Vega, born 07/19/1988. The claim shows 07/19/1998. What happens?',
              replies: ['The payer’s match fails and the claim bounces', 'It is paid anyway', 'The payer corrects it'],
              right: 0,
              why: 'Name, birth date and ID are matched against the payer’s file. One wrong digit can fail the match, so the claim is sent back or denied.',
            },
            {
              do: 'Read the service lines against the diagnoses',
              see: 'One line is a CT of the head. The only diagnosis on the claim is a sprained ankle. Priyanka says the reason does not support the test.',
            },
            {
              do: 'Decide what Priyanka does with that line',
              ask: 'What is the right next step?',
              replies: ['Add a head injury code so it passes', 'Check the chart: add the code only if it is documented, otherwise hold and query', 'Delete the sprained ankle'],
              right: 1,
              why: 'A code is added because the chart says so, never because it makes a claim pass. If the chart is silent, she holds the claim and sends the provider a query.',
            },
            {
              do: 'Check the dates',
              see: 'Admitted March 4, discharged March 6. A lab line is dated March 9. Priyanka marks it as a likely wrong date and phones the lab.',
            },
            {
              do: 'Run the scrubber again',
              see: 'After the chart check, the right date and the doctor’s documented head injury, the screen shows “Clean claim: ready to send.” Priyanka says that took ten minutes, not ten days.',
            },
          ],
          record: 'In your own words: why does Priyanka never add a code only because it would make the claim pass?',
          after: 'Ten minutes before the claim goes out saves weeks after. Billing teams call it fixing it upstream.',
        },
      },
      { say: 'All this rests on honest billing. Hospitals run compliance programs built on seven elements set out by the government’s Office of Inspector General.' },
      {
        say: 'I have paired the seven into five lines. Notice that most of it is about people, not software.',
        board: {
          title: 'An effective compliance program',
          lines: [
            'Written policies, and a compliance officer and committee',
            'Training for everyone who touches a claim',
            'A safe way to report a concern',
            'Auditing and monitoring',
            'Discipline that is enforced, and fixing what is found',
          ],
        },
      },
      {
        note: {
          prompt: 'Write one rule you would give a new biller so that every claim is honest and complete.',
          example: 'Code and bill only what the chart documents, and never add a code or a modifier just to get past an edit.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the series. A clean chart becomes a clean claim, and a clean claim keeps the lights on so care can go on.' },
    ],
    recap: [
      'The chargemaster lists every billable item with its price, code and revenue code. Charge capture puts services on the account.',
      'A missed charge loses revenue, and a wrong or duplicate charge is overbilling. Daily reconciliation catches both.',
      'A clean claim is paid on the first pass. First-pass rate is claims paid first time divided by claims sent.',
      'Never unbundle, never add a code or modifier just to pass an edit. Compliance programs rely on people and on audits.',
    ],
    words: [
      { term: 'chargemaster', means: 'a hospital’s master list of billable items, with prices and codes' },
      { term: 'charge capture', means: 'getting each service and supply onto the patient’s account' },
      { term: 'revenue code', means: 'a code on a hospital claim naming the department of a charge' },
      { term: 'clean claim', means: 'a claim with no errors, payable on the first submission' },
      { term: 'first-pass rate', means: 'the share of claims paid on the first submission' },
      { term: 'scrubber', means: 'software that checks a claim against rules before it is sent' },
      { term: 'unbundling', means: 'billing parts of a procedure separately when one code covers all' },
      { term: 'modifier', means: 'a two-character addition to a code that clarifies the service' },
    ],
    homework: {
      deed: 'Compare a hospital’s posted prices for one service',
      how: 'Hospitals in the U.S. must post their prices online under the federal price transparency rule. Find a local hospital’s price page. Pick one common service, such as a chest X-ray or a blood count. Write down the cash price and the amounts for two insurers. Then write two sentences on why one hospital can have several prices for the same service.',
      link: 'https://www.cms.gov/priorities/key-initiatives/hospital-price-transparency',
    },
  },
  // ═════════════════════════════════════════════ Unit 2 · Practice (lessons 5–8)

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'him304-5',
    title: 'Practice: estimating what a patient will owe',
    minutes: 13,
    goals: [
      'Build a patient estimate from the allowed amount and the plan’s running totals',
      'Apply the deductible, the coinsurance and the out-of-pocket maximum in the right order',
      'Catch the mistakes that make estimates wrong before a patient sees them',
    ],
    steps: [
      {
        say: 'In lesson 1 you split one bill three ways. Today you do it the way a hospital’s estimate desk does, with harder numbers and a patient waiting.',
        board: {
          title: 'HIM 304 · Lesson 5: Estimating a patient’s share',
          lines: [
            'Start from the allowed amount',
            'Read the plan’s running totals',
            'Deductible, then coinsurance, then the cap',
            'Check the estimate before you say it',
          ],
        },
      },
      { say: 'Patients ask one question before almost every planned service: how much will this cost me? A good answer is a skill, and it is learned by doing.' },
      { say: 'The plan keeps running totals for each member, called accumulators: deductible met, and how much is paid toward the yearly cap.' },
      {
        say: 'Here is the order. Do it the same way every time, and most mistakes never happen.',
        board: {
          title: 'The estimate, in order',
          lines: [
            '1 Allowed amount for the service (not the charge)',
            '2 Deductible still owed: the patient pays that first',
            '3 Coinsurance on what is left of the allowed amount',
            '4 Add a copay if the plan has one for this service',
            '5 Cap the total at what is left of the out-of-pocket max',
          ],
        },
      },
      { say: 'The out-of-pocket maximum is the most a patient pays in a plan year for covered in-network care. Once it is reached, the plan pays 100%.' },
      {
        say: 'A worked one. Allowed $2,400 for outpatient surgery. Deductible $1,000 with $250 met. Coinsurance 20%. Out-of-pocket left: $3,000.',
        board: {
          title: 'Worked example',
          lines: [
            'Deductible still owed: $1,000 − $250 = $750',
            'Rest of allowed: $2,400 − $750 = $1,650',
            'Coinsurance: 20% × $1,650 = $330',
            'Patient: $750 + $330 = $1,080 (under the $3,000 cap)',
            'Plan pays: $2,400 − $1,080 = $1,320',
          ],
        },
      },
      {
        solve: {
          title: 'Your turn: an imaging estimate',
          prompt: 'A CT scan’s allowed amount is $1,500. The patient’s deductible is $2,000, and $1,100 of it is met. After the deductible she pays 30% coinsurance. She has $4,000 left before her out-of-pocket maximum. What is her share?',
          answer: 1080,
          tolerance: 0.5,
          unit: 'dollars',
          accept: ['$1,080', '1080.00'],
          hints: [
            'Deductible still owed: $2,000 − $1,100 = $900. She pays that first.',
            'What is left of the allowed amount is $1,500 − $900 = $600. Take 30% of it and add the $900.',
          ],
          solution: 'Deductible owed: $900. Rest: $1,500 − $900 = $600. Coinsurance: 30% × $600 = $180. Share: $900 + $180 = $1,080, well under the $4,000 left. The plan pays $420.',
          after: 'Right. Notice how much of that is deductible. Early in the plan year, patients pay most of the first bills themselves.',
        },
      },
      { say: 'Now the cap. It matters late in the year, and for big stays. Forgetting it is the mistake that frightens a patient for no reason.' },
      {
        check: {
          ask: 'Deductible met. Allowed $3,000, coinsurance 30%, and only $300 left before the out-of-pocket maximum. What does the patient owe?',
          replies: ['$900', '$300', '$0'],
          right: 1,
          why: 'Coinsurance would be $900, but the cap stops it at the $300 left. The plan pays the other $2,700. After this, covered in-network care is paid in full for the year.',
        },
      },
      {
        lab: {
          title: 'Building an estimate at the desk',
          at: 0,
          intro: 'Come to the demonstration table. The estimate tool is open, and a patient on the phone wants a price for a knee arthroscopy next week.',
          steps: [
            { do: 'Look up the allowed amount', see: 'The tool reads the payer’s contract: the procedure’s allowed amount is $3,200. The chargemaster price, $7,900, sits beside it in gray.' },
            { do: 'Read the plan’s accumulators', see: 'The eligibility reply shows a $1,500 deductible with $1,500 met, 20% coinsurance, and $5,000 out-of-pocket maximum with $4,200 paid.' },
            {
              do: 'Work the patient’s share',
              ask: 'What is the estimate?',
              replies: ['$640', '$800', '$1,580'],
              right: 0,
              why: 'The deductible is met, so 20% × $3,200 = $640. The cap has $800 left, so $640 stands. The surgeon and the anesthesia team may bill on their own as well.',
            },
            { do: 'Write the estimate down', see: 'The tool prints it: the service, the allowed amount, the share, the date, and a line that it is an estimate and other providers may bill separately.' },
          ],
          record: 'In your own words: why does an estimate say which providers it leaves out?',
          after: 'That is the real job. And the line about other providers saves you an angry phone call later.',
        },
      },
      {
        say: 'These are the mistakes I see most. Look for them in your own work before anyone else does.',
        board: {
          title: 'Estimate mistakes',
          lines: [
            'Using the charge instead of the allowed amount',
            'Old accumulators: a claim from last week not yet counted',
            'Coinsurance taken before the deductible',
            'Forgetting the out-of-pocket cap',
            'Leaving out the doctors who bill separately',
          ],
        },
      },
      { say: 'Check your work two ways. The patient’s share plus the plan’s share must equal the allowed amount. And the share can never pass the cap left.' },
      {
        check: {
          ask: 'An estimate says the patient owes $700 and the plan $900, for an allowed amount of $1,500. What do you know?',
          replies: ['Nothing is wrong', 'Something is wrong: the two shares should add to $1,500', 'The plan is paying a bonus'],
          right: 1,
          why: '$700 + $900 is $1,600, not $1,500. The shares of one allowed amount must add up to it. Find the slip before the patient hears the number.',
        },
      },
      { say: 'For a patient with no insurance, or paying cash, U.S. law asks for a good-faith estimate of the expected charges, given before a scheduled service.' },
      { say: 'That comes from the No Surprises Act. We will use it on the job in lesson 12. For now: an estimate is a promise of care, so make it careful.' },
      {
        note: {
          prompt: 'Write the order you use to estimate a patient’s share, and the two checks you do before you say it.',
          example: 'Allowed amount, deductible left, coinsurance on the rest, any copay, then the cap. Check: shares add to allowed; share no more than the cap left.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we turn to the money coming back: reading a remittance line by line and making it balance.' },
    ],
    recap: [
      'Start from the allowed amount, never the charge. Read the plan’s accumulators: deductible met and out-of-pocket paid.',
      'Order: deductible still owed, coinsurance on the rest, any copay, then cap at the out-of-pocket maximum left.',
      'Check that the patient’s and plan’s shares add to the allowed amount, and say which providers bill separately.',
      'Uninsured or cash patients are owed a good-faith estimate before a scheduled service, under the No Surprises Act.',
    ],
    words: [
      { term: 'accumulator', means: 'a plan’s running total of deductible met and out-of-pocket paid for a member' },
      { term: 'out-of-pocket maximum', means: 'the most a member pays in a plan year for covered in-network care' },
      { term: 'patient estimate', means: 'a written forecast of what a patient will owe for a planned service' },
      { term: 'good-faith estimate', means: 'the expected charges a provider must give an uninsured or cash patient' },
      { term: 'plan year', means: 'the twelve months over which a plan’s deductible and cap are counted' },
    ],
    homework: {
      deed: 'Estimate three bills from a real Summary of Benefits and Coverage',
      how: '1. Find your own plan’s Summary of Benefits and Coverage (on your insurer’s site). If you have no plan, search cms.gov for a sample completed SBC and use that.\n2. Write down its deductible, coinsurance and out-of-pocket maximum.\n3. Make up three allowed amounts ($400, $2,500, $12,000) and estimate your share of each in order, as if they came in that order in one year.\n4. Check each: the two shares add to the allowed amount, and the total never passes the cap.',
      link: 'https://www.healthcare.gov/glossary/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'him304-6',
    title: 'Practice: posting and balancing a remittance',
    minutes: 13,
    goals: [
      'Post a remittance line: payment, adjustments and the patient’s balance',
      'Prove each line balances: charge equals paid plus all adjustments',
      'Spot an underpayment by comparing what was paid to the contract',
    ],
    steps: [
      {
        say: 'You can read a remittance’s codes. Today you post one, the way a payment poster does, and prove that every dollar is accounted for.',
        board: {
          title: 'HIM 304 · Lesson 6: Posting a remittance',
          lines: [
            'The electronic remittance: the 835',
            'Post the payment, the write-off, the patient share',
            'Prove each line balances',
            'Catch an underpayment',
          ],
        },
      },
      { say: 'Most remittances arrive electronically as an 835 file, the partner of the 837 claim. The money itself usually arrives separately, by direct deposit.' },
      { say: 'A poster first matches the deposit to the remittance. If the bank shows $48,210 and the 835 totals $48,210, the batch can be posted.' },
      { say: 'Posting means recording, on each patient’s account, what the payer paid, what is written off, and what moves to the patient to pay.' },
      {
        say: 'Every line obeys one rule. If it does not, stop: something was missed or mistyped.',
        board: {
          title: 'The balancing rule',
          lines: [
            'Charge = paid + every adjustment on the line',
            'CO adjustments: written off by the hospital',
            'PR adjustments: moved to the patient’s balance',
            'OA or PI: look closer before you post',
          ],
        },
      },
      {
        say: 'A worked line. Charge $1,500. Paid $780. CO-45 $600. PR-2 $120. Check: $780 + $600 + $120 = $1,500. It balances.',
        board: {
          title: 'One line, posted',
          lines: [
            'Payment: $780 to the account',
            'CO-45 $600: contractual write-off',
            'PR-2 $120: coinsurance, now the patient’s balance',
            'Balance owed by the payer: $0',
          ],
        },
      },
      {
        solve: {
          title: 'Find the missing adjustment',
          prompt: 'A line shows: charge $2,200, paid $1,040, CO-45 $900, and one PR-1 adjustment for the deductible whose amount was smudged on the paper copy. How much is the PR-1 deductible?',
          answer: 260,
          tolerance: 0.5,
          unit: 'dollars',
          accept: ['$260', '260.00'],
          hints: [
            'Use the rule: charge = paid + every adjustment.',
            '$2,200 − $1,040 − $900.',
          ],
          solution: '$2,200 = $1,040 + $900 + PR-1, so PR-1 = $2,200 − $1,040 − $900 = $260. That $260 moves to the patient as deductible.',
          after: 'The rule found the number for you. That is why posters balance every line.',
        },
      },
      {
        check: {
          ask: 'A line reads CO-97, $150, and nothing paid on it. What does that tell you?',
          replies: ['The patient owes $150', 'It is bundled into another paid service, so the patient is not billed', 'The claim was late'],
          right: 1,
          why: 'Reason 97 means the service is bundled into another one paid on the claim. In the CO group it is a write-off. Check the bundling was right, but never bill the patient for it.',
        },
      },
      { say: 'Now the part most new posters miss. A line can balance perfectly and still be wrong, because the payer paid less than the contract says.' },
      {
        say: 'The payer’s allowed amount is paid plus patient share. Compare it with the expected amount from the contract. A gap is an underpayment.',
        board: {
          title: 'The second check: the contract',
          lines: [
            'Allowed by payer = paid + patient share',
            'Expected = the contract’s amount for the code',
            'Allowed below expected: underpayment, request it',
            'Allowed above expected: overpayment, return it',
          ],
        },
      },
      { say: 'Most hospitals load their contracts into a contract management program that works out the expected amount for every claim and flags gaps.' },
      {
        lab: {
          title: 'Posting a paper remittance',
          at: 1,
          intro: 'Come over to the file shelves. Gus has a paper remittance from a small payer that still mails them. We post two lines and check them.',
          steps: [
            { do: 'Read line 1', see: 'Office visit. Charge $250. Paid $112. CO-45 $110. PR-3 $28. Gus adds it on a scrap: $112 + $110 + $28 = $250.' },
            {
              do: 'Compare line 1 to the contract',
              ask: 'The contract’s expected amount is $140. The payer allowed $112 + $28. Is it paid right?',
              replies: ['Yes, allowed $140 matches the contract', 'No, it is underpaid by $28', 'No, it is overpaid'],
              right: 0,
              why: 'Allowed = paid + patient share = $112 + $28 = $140, the contract’s amount. The CO-45 is the right write-off.',
            },
            { do: 'Read line 2', see: 'X-ray. Charge $400. Paid $96. CO-45 $280. PR-2 $24. It balances: $96 + $280 + $24 = $400.' },
            {
              do: 'Compare line 2 to the contract',
              ask: 'The contract’s expected amount for the X-ray is $150. What do you find?',
              replies: ['It is paid right', 'Underpaid by $30: allowed was $120', 'Overpaid by $30'],
              right: 1,
              why: 'Allowed = $96 + $24 = $120, against $150 expected. The write-off was $30 too big. Flag it for an underpayment request, not a silent write-off.',
            },
          ],
          record: 'In your own words: how can a line balance and still be paid wrong?',
          after: 'A balanced line proves the arithmetic. Only the contract proves the payment. Posters who check both find real money.',
        },
      },
      {
        solve: {
          title: 'Size the underpayment',
          prompt: 'One payer underpaid the same lab test on 40 claims last month. The contract’s expected amount is $38, and the payer allowed $31 each time. How much is owed to the hospital in all?',
          answer: 280,
          tolerance: 0.5,
          unit: 'dollars',
          accept: ['$280', '280.00'],
          hints: [
            'Find the gap on one claim first.',
            '($38 − $31) × 40.',
          ],
          solution: 'Gap per claim: $38 − $31 = $7. Over 40 claims: $7 × 40 = $280. One appeal of the pattern, with the list attached, asks for all of it.',
          after: 'Small gaps repeat. That is why teams report underpayments by payer and code, not one claim at a time.',
        },
      },
      { say: 'Overpayments run the other way. Money paid that the contract does not owe must be returned, never kept as a lucky day.' },
      { say: 'When there is a second payer, the first one’s remittance goes with the claim to the second. That is coordination of benefits.' },
      {
        check: {
          ask: 'After the primary pays, $200 sits as PR coinsurance. The patient has secondary insurance. What happens next?',
          replies: ['Bill the patient $200 at once', 'Send the claim to the secondary with the primary’s remittance', 'Write the $200 off'],
          right: 1,
          why: 'The secondary may pay some or all of the patient’s share. Bill it first, with the primary’s payment details. Only what is left after the secondary goes to the patient.',
        },
      },
      {
        note: {
          prompt: 'Write the balancing rule, and the second check that catches an underpayment.',
          example: 'Charge = paid + every adjustment. Then allowed (paid + patient share) must match the contract’s expected amount.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: payment methods on harder cases, with the coding desk. DRGs, fee schedules and the documentation behind them.' },
    ],
    recap: [
      'The 835 remittance tells what was paid on each line. Posting records the payment, the write-off and the patient’s share.',
      'Every line must balance: charge equals paid plus every adjustment. If not, something was missed or mistyped.',
      'Allowed is paid plus patient share. Compare it with the contract: a gap is an underpayment to request, not to write off.',
      'With a second payer, send the claim on with the first payer’s remittance before billing the patient.',
    ],
    words: [
      { term: '835', means: 'the electronic remittance advice file a payer sends back about a claim' },
      { term: 'payment posting', means: 'recording payments, adjustments and patient balances on accounts' },
      { term: 'expected amount', means: 'what the contract says a service should be paid in all' },
      { term: 'underpayment', means: 'a payment below the contract’s expected amount' },
      { term: 'coordination of benefits', means: 'the rules for which of two plans pays first and how the second pays' },
    ],
    homework: {
      deed: 'Balance every line of a real explanation of benefits',
      how: '1. Find an explanation of benefits (EOB) of your own, from your insurer’s website or app. If you have none, make one up from the lines in this lesson.\n2. For each line, write the charge, the allowed amount, what the plan paid and what you owe.\n3. Prove each line: charge = plan paid + discount + your share + anything marked not covered.\n4. Write one sentence on anything that does not balance or that you would ask about. Keep your member ID off anything you share.',
      link: 'https://www.healthcare.gov/glossary/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'him304-7',
    title: 'Practice: DRGs and fee schedules on real cases',
    minutes: 14,
    goals: [
      'Price a physician service under a contract set as a percent of Medicare',
      'Tell a facility claim from a professional claim for the same visit',
      'See how documentation moves a DRG, and how a compliant query asks for it',
    ],
    steps: [
      {
        say: 'You know the formulas. Today the cases are messier, the way they come to a real desk: two bills for one visit, and a chart that is not quite clear.',
        board: {
          title: 'HIM 304 · Lesson 7: Payment on real cases',
          lines: [
            'Contracts priced off Medicare',
            'One visit, two claims: facility and professional',
            'Documentation and the DRG',
            'The compliant query',
          ],
        },
      },
      { say: 'Many private contracts do not have their own price list. They pay a percent of what Medicare would pay, such as 130% of the fee schedule.' },
      {
        say: 'So you work it in two steps: the Medicare amount from the RVUs, then the contract’s percent. Here it is with sample numbers.',
        board: {
          title: 'Percent-of-Medicare, worked',
          lines: [
            'Total RVUs 2.5 × conversion factor $33.00 = $82.50',
            'Contract pays 140% of Medicare',
            '$82.50 × 1.40 = $115.50 allowed',
            'Real RVUs also carry a geographic adjustment',
          ],
        },
      },
      {
        solve: {
          title: 'A contract at 130% of Medicare',
          prompt: 'A visit has 3.2 total RVUs. Use a sample conversion factor of $33.00. The payer’s contract pays 130% of the Medicare amount. What is the allowed amount, to the cent?',
          answer: 137.28,
          tolerance: 0.01,
          unit: 'dollars',
          accept: ['$137.28'],
          hints: [
            'First the Medicare amount: 3.2 × $33.00.',
            '$105.60 × 1.30.',
          ],
          solution: 'Medicare amount: 3.2 × $33.00 = $105.60. Contract: $105.60 × 1.30 = $137.28.',
          after: 'Good. When Medicare’s numbers change each January, these contracts change with them, which is why billers watch the yearly fee schedule.',
        },
      },
      { say: 'Next, one visit to a hospital-owned clinic often makes two claims. The doctor bills a professional claim. The hospital bills a facility claim.' },
      { say: 'Medicare’s physician fee schedule has two rates for this. In a facility the practice expense RVUs are lower: the hospital is paid for the room.' },
      {
        check: {
          ask: 'A patient gets two bills for one clinic visit in a hospital’s outpatient building, one from the doctor and one from the hospital. Is that a duplicate?',
          replies: ['Yes, one should be refunded', 'Not by itself: hospital-owned clinics often bill a professional and a facility claim', 'Yes, the payer will deny both'],
          right: 1,
          why: 'The doctor’s claim pays for the doctor’s work. The hospital’s pays for the space, staff and supplies. It is real, and patients deserve to be told in advance.',
        },
      },
      { say: 'Now DRGs. You know a documented and treated MCC can move a stay to a higher DRG. The hard part is the chart where it is almost said, but not quite.' },
      {
        say: 'Heart failure shows it well. The words the provider writes change the code, and the code changes the DRG.',
        board: {
          title: 'Same disease, three ways of writing it',
          lines: [
            '“CHF,” no type or timing: I50.9, not a CC',
            '“Chronic systolic heart failure”: I50.22, a CC',
            '“Acute on chronic systolic HF”: I50.23, an MCC',
            'Only the provider can say which it is',
          ],
        },
      },
      { say: 'When the signs in the chart point one way but the words are vague, a clinical documentation specialist asks the provider. That is a query.' },
      {
        say: 'A query must be compliant. Industry guidance from AHIMA and ACDIS sets the rules.',
        board: {
          title: 'A compliant query',
          lines: [
            'Shows the clinical signs from the chart',
            'Offers reasonable choices, plus other and undetermined',
            'Never leads to one answer',
            'Never mentions payment or the DRG',
          ],
        },
      },
      {
        lab: {
          title: 'A query at the coding desk',
          at: 2,
          intro: 'Come over to the coding desk. Priyanka has a pneumonia stay where the heart failure is written only as “CHF.” Let’s see what she does.',
          steps: [
            { do: 'Read the chart’s signs', see: 'An echo shows an ejection fraction of 30%. A raised BNP. IV furosemide twice a day for three days. Swollen legs. The provider’s notes say only “CHF.”' },
            {
              do: 'Choose the query wording',
              ask: 'Which query is compliant?',
              replies: ['Please document acute on chronic systolic heart failure.', 'Signs listed. Please clarify the type and acuity of the CHF: options, other, undetermined.', 'Adding acute HF would raise the DRG. Please consider it.'],
              right: 1,
              why: 'It lists the evidence and asks an open question with fair options. The first leads to one answer. The third mentions money, which a query must never do.',
            },
            { do: 'Read the provider’s answer', see: 'The provider adds to the notes: acute on chronic systolic heart failure, treated with IV diuretics. Priyanka codes I50.23.' },
            {
              do: 'Group the stay again',
              ask: 'Pneumonia is still the principal diagnosis. Which DRG fits now?',
              replies: ['DRG 195, pneumonia without CC or MCC', 'DRG 193, pneumonia with MCC', 'A heart failure DRG'],
              right: 1,
              why: 'An MCC was documented and treated, so the pneumonia stay groups to 193. It is legitimate because the provider said so and the chart supports it.',
            },
          ],
          record: 'In your own words: what makes a query compliant?',
          after: 'The money followed the truth, not the other way round. Had the provider written “undetermined,” Priyanka would code exactly that.',
        },
      },
      {
        check: {
          ask: 'A coder sees signs of malnutrition in a dietitian’s note, but no provider has diagnosed it. What should happen?',
          replies: ['Code it from the dietitian’s note', 'Send the provider a compliant query', 'Ignore it, since it may raise payment'],
          right: 1,
          why: 'Diagnoses are coded from the provider’s documentation. A query lets the provider decide. Ignoring real signs is wrong too: an accurate record matters both ways.',
        },
      },
      { say: 'A query can also show a diagnosis is NOT supported. Then the code comes off. The aim is a true record, not a higher one.' },
      { say: 'Track the queries: how many were sent, how many were answered, and how often the provider agreed. A query nobody answers helps no one.' },
      {
        explain: {
          ask: 'Explain why a query must never mention payment, even when the documentation is truly missing.',
          look: ['lead', 'provider', 'documentation', 'fraud', 'judgment'],
          model: 'Mentioning payment pushes the provider toward the answer that pays more. The diagnosis must come from the provider’s clinical judgment and the chart, or it can become upcoding and a fraud risk.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time you work a queue of denials, decide which come first, and write a real appeal.' },
    ],
    recap: [
      'Many contracts pay a percent of Medicare: price the service from its RVUs, then apply the percent.',
      'A hospital-owned clinic visit can bring two claims: the doctor’s professional claim and the hospital’s facility claim.',
      'The provider’s exact words decide the code: “CHF” alone is not a CC; acute on chronic systolic HF is an MCC.',
      'A compliant query shows the signs, offers fair choices with other and undetermined, never leads and never names money.',
    ],
    words: [
      { term: 'percent of Medicare', means: 'a contract that pays a set percent of the Medicare fee schedule amount' },
      { term: 'professional claim', means: 'the claim for a clinician’s own work, on the CMS-1500 or its 837P form' },
      { term: 'facility claim', means: 'the hospital’s claim for space, staff and supplies, on the UB-04 or 837I' },
      { term: 'CDI', means: 'clinical documentation integrity: making sure the chart says what happened, fully' },
      { term: 'query', means: 'a written question to a provider asking to clarify the documentation' },
    ],
    homework: {
      deed: 'Look up one service in Medicare’s physician fee schedule',
      how: '1. Open Medicare’s Physician Fee Schedule Look-Up Tool (free, no account).\n2. Search one common code, such as 99213 (an office visit for an established patient).\n3. Write down its total RVUs and its facility and non-facility prices for your area.\n4. Work out what a contract paying 125% of Medicare would allow, and write two sentences on why the facility price is lower.',
      link: 'https://www.cms.gov/medicare/physician-fee-schedule/search',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'him304-8',
    title: 'Practice: working a denial queue and an appeal',
    minutes: 14,
    goals: [
      'Order a queue of denials by deadline, dollars and the chance of winning',
      'Find the root cause behind a pile of denials and count it',
      'Write a short, complete appeal letter with its evidence',
    ],
    steps: [
      {
        say: 'Monday morning, your queue holds forty denials. You cannot work them all today. Today you learn which first, and how to write the appeal.',
        board: {
          title: 'HIM 304 · Lesson 8: The denial queue',
          lines: [
            'Sort the queue',
            'Look for the cause behind the pile',
            'Write the appeal: short, complete, on time',
            'Track what came back',
          ],
        },
      },
      {
        say: 'Sort the queue the same way every time.',
        board: {
          title: 'Which denial first?',
          lines: [
            '1 Deadlines: anything near its appeal or filing limit',
            '2 Rejections and simple fixes: resubmit today',
            '3 Value: dollars × chance of winning − cost',
            '4 Patterns: many denials with one cause',
          ],
        },
      },
      {
        check: {
          ask: 'Claim A is $6,000 with 50 days left to appeal. Claim B is $900 with 4 days left. Both are strong. Which do you start first today?',
          replies: ['Claim A, it is worth more', 'Claim B, its deadline is days away', 'Neither, wait for more denials'],
          right: 1,
          why: 'A missed deadline turns a winnable $900 into $0. Send B today; A still has weeks. Then give A your best work.',
        },
      },
      { say: 'Next, look past the single claim. Group the queue by reason code. Often a few causes make most of the denials.' },
      {
        say: 'Here is last month’s queue, counted by cause.',
        board: {
          title: 'Denials by cause, last month',
          lines: [
            'No authorization (197): 46',
            'Eligibility or wrong ID: 38',
            'Medical necessity (50): 22',
            'Bundling and modifiers: 14',
            'Other: 20. Total: 140 of 2,000 claims sent',
          ],
        },
      },
      {
        solve: {
          title: 'The front end’s share',
          prompt: 'Of 140 denials last month, 46 were for missing authorization and 38 for eligibility or a wrong ID, both front-end causes. What percent of all the denials began at the front end?',
          answer: 60,
          tolerance: 0.1,
          unit: 'percent',
          accept: ['60%'],
          hints: [
            'Add the two front-end causes.',
            '(46 + 38) ÷ 140.',
          ],
          solution: '46 + 38 = 84 front-end denials. 84 ÷ 140 = 0.60, so 60%. The denial rate overall is 140 ÷ 2,000 = 7%.',
          after: 'Six in ten began at registration. Appeals win money back; a fix at the front desk stops it being lost.',
        },
      },
      { say: 'The denial rate here is 140 of 2,000, or 7%. Many hospitals aim for 5% or less, so this team has work to do.' },
      { say: 'That is a root cause analysis in small: count by cause, find the biggest, and send it to the team who can fix it, with the numbers.' },
      { say: 'Now the appeal. A good one is short. It names the claim, says exactly why the denial is wrong, and proves it with attached records.' },
      {
        say: 'Every appeal letter carries these parts.',
        board: {
          title: 'The appeal letter',
          lines: [
            'Patient, member ID, claim number, date of service',
            'The denial and its reason code',
            'Why it is wrong, in two or three sentences',
            'The evidence, listed and attached',
            'The request: reprocess and pay',
          ],
        },
      },
      { say: 'Quote the payer’s own policy if you can. A medical necessity denial is answered with the chart and the policy’s criteria, side by side.' },
      {
        check: {
          ask: 'Which sentence belongs in an appeal letter?',
          replies: ['Your company always denies our claims unfairly.', 'The enclosed notes show two failed courses of therapy, which meets your policy’s criteria.', 'Please pay because the patient is upset.'],
          right: 1,
          why: 'It ties the evidence to the payer’s rule. Anger and sympathy do not overturn denials. Facts that meet the policy do.',
        },
      },
      {
        code: {
          title: 'Write an appeal letter',
          kind: 'write',
          prompt: 'Claim 55021 for an MRI of the lumbar spine on March 3 was denied as not medically necessary (reason 50). The chart shows six weeks of failed physical therapy and new leg weakness. Write the appeal letter’s body.',
          starter: '',
          tests: [
            { name: 'Between 80 and 220 words', words: [80, 220] },
            { name: 'Names the claim number', uses: '55021' },
            { name: 'Names medical necessity', uses: 'medical(ly)? necess', flags: 'i' },
            { name: 'Lists the evidence enclosed or attached', uses: 'enclos|attach', flags: 'i' },
            { name: 'Asks for the claim to be reprocessed or reconsidered', uses: 'reprocess|reconsider|overturn', flags: 'i' },
            { name: 'Keeps a professional tone', lacks: 'unfair|ridiculous|always deny', flags: 'i' },
          ],
          hints: [
            'Start with the claim: number, service, date, and the denial reason.',
            'Then say in two or three sentences why it was medically necessary, using the chart’s facts.',
            'List what is enclosed, and end with a clear request to reprocess and pay.',
          ],
          solution: 'We are appealing the denial of claim 55021, an MRI of the lumbar spine on March 3, denied under reason code 50 as not medically necessary.\n\nThe MRI was medically necessary. The patient completed six weeks of physical therapy without improvement, and the provider then found new weakness in the left leg, a sign of possible nerve compression. These findings meet the criteria in your lumbar imaging policy for advanced imaging.\n\nEnclosed are the physical therapy notes, the provider’s exam note documenting the leg weakness, and the order for the MRI. We ask you to reconsider the denial and reprocess the claim for payment.',
          review: 'It names the claim and the denial, ties the chart’s facts to the payer’s criteria, lists the enclosures and makes a clear, polite request.',
          after: 'That letter would stand a fair chance. Short, specific, proven. Keep a copy and mark the date you sent it.',
        },
      },
      { say: 'Before you send it, check the deadline once more, the claim number twice, and that every record you name is really attached.' },
      { say: 'Last, track every appeal: sent date, deadline, answer, and money recovered. The win rate by cause tells you which appeals are worth the time.' },
      {
        note: {
          prompt: 'Write your own order for working a denial queue, in four short lines.',
          example: 'Deadlines first. Simple fixes resubmitted today. Then highest value. Then count by cause and send the biggest to the team who can fix it.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends the practice unit. Next unit, on the job: the people, the tools and the days of a real revenue cycle team.' },
    ],
    recap: [
      'Work deadlines first, then simple fixes, then value: dollars times the chance of winning, less the cost.',
      'Count denials by cause. A few causes usually make most of them, and the fix belongs with the team that causes them.',
      'An appeal names the claim and the denial, ties the chart to the payer’s policy, lists its evidence and asks clearly.',
      'Track every appeal: dates, answers and money recovered, so you learn which appeals pay.',
    ],
    words: [
      { term: 'work queue', means: 'a list of accounts or denials waiting for someone to act on them' },
      { term: 'root cause analysis', means: 'finding and fixing the reason a problem keeps happening' },
      { term: 'appeal letter', means: 'a written request asking a payer to reverse a denial, with evidence' },
      { term: 'overturn rate', means: 'the share of appeals that win and get the claim paid' },
    ],
    homework: {
      deed: 'Write a one-page appeal for a made-up denial, and its tracking log',
      how: '1. Invent a patient and a denied claim (never a real person’s): a service, a date, a denial reason such as 50 or 197.\n2. Write a one-page appeal letter with every part on the board: the claim, the denial, why it is wrong, the evidence listed, the request.\n3. Make a small table to track it: sent date, deadline, answer, money recovered.\n4. Read the letter aloud and cut every sentence that does not help the payer decide.',
      link: 'https://www.medicare.gov/claims-appeals',
    },
  },
  // ═════════════════════════════════════════════ Unit 3 · On the Job (lessons 9–12)

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'him304-9',
    title: 'On the job: patient access at the front desk',
    minutes: 14,
    goals: [
      'Register a patient for a planned service: identity, coverage and authorization',
      'Decide which of two plans pays first, and when Medicaid pays',
      'Follow the rules that protect patients, emergency care and financial help included',
    ],
    steps: [
      {
        say: 'This unit is the job itself. Today you sit at the front desk, which hospitals call patient access. It is where most denials are born or prevented.',
        board: {
          title: 'HIM 304 · Lesson 9: Patient access',
          lines: [
            'The case: a knee MRI next Tuesday',
            'Identity, coverage, coordination of benefits',
            'Prior authorization',
            'Estimate, financial help and the emergency rule',
          ],
        },
      },
      { say: 'The case. Rosa Alvarez, 34, is scheduled for an MRI of her right knee next Tuesday. She changed jobs last month and has a new insurance card.' },
      {
        say: 'Patient access works from a checklist. Every hospital’s differs a little, but these lines are on all of them.',
        board: {
          title: 'Pre-registration checklist',
          lines: [
            'Confirm identity: name, birth date, photo ID',
            'Scan both sides of every insurance card',
            'Verify eligibility: an electronic 270, answered by a 271',
            'Check if the service needs prior authorization',
            'Give an estimate, and offer financial counseling',
          ],
        },
      },
      { say: 'A new job means a new card, so the old ID number is wrong. Using the number already on file is one of the most common causes of denials.' },
      {
        say: 'If a patient has two plans, the coordination of benefits rules decide who pays first. Here are the ones you meet most.',
        board: {
          title: 'Who pays first',
          lines: [
            'A patient’s own plan before a plan as a dependent',
            'A child with two parents’ plans: the birthday rule',
            'Medicare and a large employer plan: often the employer',
            'Medicaid: always last, the payer of last resort',
          ],
        },
      },
      { say: 'Rosa has only her new job’s plan, so it is primary. The rules matter on the next patient, who may have two cards in her wallet.' },
      {
        check: {
          ask: 'A 10-year-old is on both parents’ job plans. Mom’s birthday is in March, Dad’s in August. Under the usual birthday rule, which plan is primary?',
          replies: ['Dad’s, because he is older', 'Mom’s, because her birthday comes earlier in the year', 'Whichever plan is cheaper'],
          right: 1,
          why: 'The birthday rule makes primary the plan of the parent whose birthday, month and day, comes first in the calendar year. Divorce or a court order can change it.',
        },
      },
      {
        lab: {
          title: 'Pre-registering Rosa for her MRI',
          at: 0,
          intro: 'Come to the demonstration table. The registration screen is open with Rosa’s old account. Let’s get her ready before Tuesday.',
          steps: [
            { do: 'Send the eligibility check on the old card', see: 'The 271 comes back: coverage terminated at the end of last month. The old ID would have been denied.' },
            { do: 'Enter the new card and check again', see: 'Coverage active. Deductible $2,000, $0 met, since the plan year just began. Coinsurance 20%. MRI: prior authorization required.' },
            {
              do: 'Look for the authorization',
              ask: 'No authorization is on file. The ordering doctor’s office must send the clinical reasons. What do you do?',
              replies: ['Let the MRI go ahead and hope', 'Request it with the doctor’s office; reschedule if not approved in time', 'Ask Rosa to pay in full instead'],
              right: 1,
              why: 'The order and the reasons come from the doctor; the request goes through the payer’s portal or an electronic 278. Without approval in time, move the date rather than risk a denial.',
            },
            {
              do: 'Work her estimate',
              ask: 'The contract allows $1,100 for the MRI. What is Rosa’s estimate?',
              replies: ['$220', '$1,100', '$880'],
              right: 1,
              why: 'She has met none of her $2,000 deductible, so she pays the whole $1,100 allowed amount. The plan pays nothing yet, but it counts toward her deductible.',
            },
          ],
          record: 'Write the three things you found that would have caused a denial or a surprise.',
          after: 'An old card, a missing authorization and a deductible not yet met. You caught all three before she lay down in the scanner.',
        },
      },
      { say: 'Rosa says $1,100 is more than she can pay at once. Now financial counseling comes in: a payment plan, or the hospital’s financial assistance policy.' },
      { say: 'Nonprofit hospitals in the U.S. must have a written financial assistance policy under IRS rules, and must tell patients about it.' },
      {
        say: 'And one rule overrides everything at the front desk, in the emergency department.',
        board: {
          title: 'EMTALA: the emergency rule',
          lines: [
            'Anyone who comes to the ED gets a medical screening exam',
            'Stabilizing care if they have an emergency',
            'Payment questions must not delay either',
            'Registration may happen, but never as a gate',
          ],
        },
      },
      {
        check: {
          ask: 'A man arrives at the ED with chest pain. Before triage, a clerk asks for his insurance card and a $150 copay. What is wrong?',
          replies: ['Nothing, it saves time later', 'Payment questions must not delay his screening and care under EMTALA', 'The copay should be $200'],
          right: 1,
          why: 'Under the federal EMTALA law, a hospital ED may not delay a medical screening exam or stabilizing care to ask about payment. Billing comes after.',
        },
      },
      { say: 'A good front desk is kind and exact at once. Patients remember who explained their bill before they got it.' },
      {
        solve: {
          title: 'Point-of-service collection',
          prompt: 'Later in the year, Rosa needs a physical therapy evaluation. Allowed: $240. She has $150 of deductible left, then 20% coinsurance. The desk asks for her estimated share at check-in. How much is that?',
          answer: 168,
          tolerance: 0.5,
          unit: 'dollars',
          accept: ['$168', '168.00'],
          hints: [
            'Deductible first: $150. What is left of $240?',
            '$150 + 20% × ($240 − $150).',
          ],
          solution: 'Deductible $150. Rest: $240 − $150 = $90. Coinsurance: 20% × $90 = $18. Share: $150 + $18 = $168.',
          after: 'Collected kindly at the desk, that is money that never needs a statement, a phone call or a collection letter.',
        },
      },
      { say: 'Every number you collect at the desk, write on a receipt. A patient who paid $168 must see that $168 on her next statement.' },
      {
        explain: {
          ask: 'Explain to a new front-desk clerk why scanning a new insurance card matters, even for a patient who has been here many times.',
          look: ['eligibility', 'ID', 'denial', 'coverage', 'change'],
          model: 'Coverage changes with jobs and plan years. An old ID number makes the claim fail eligibility and be denied. Scanning the new card and checking eligibility again prevents it.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we follow the claims after they leave: the business office, its numbers and the report a manager asks for on Monday.' },
    ],
    recap: [
      'Patient access confirms identity, scans every card, verifies eligibility and checks prior authorization before the service.',
      'Coordination of benefits decides who pays first: a child’s primary plan by the birthday rule; Medicaid pays last.',
      'Give an estimate and offer help: payment plans and, at nonprofit hospitals, a required financial assistance policy.',
      'Under EMTALA, payment questions may never delay an ED patient’s screening exam or stabilizing care.',
    ],
    words: [
      { term: 'patient access', means: 'the hospital team that schedules, registers and checks coverage' },
      { term: '270/271', means: 'the electronic eligibility question and the payer’s answer' },
      { term: '278', means: 'the electronic request for a prior authorization' },
      { term: 'birthday rule', means: 'a child’s primary plan is the parent’s whose birthday comes first in the year' },
      { term: 'financial assistance policy', means: 'a hospital’s written rules for free or reduced-price care' },
      { term: 'EMTALA', means: 'the federal law requiring emergency screening and stabilizing care regardless of payment' },
    ],
    homework: {
      deed: 'Write a front-desk checklist and script for a planned visit',
      how: '1. Write a one-page pre-registration checklist for a planned service of your choice (an MRI, a surgery, a sleep study).\n2. Under it, write a short script: what the clerk says to ask for the new card, explain prior authorization and give an estimate.\n3. Add the line that offers financial counseling.\n4. Find one real hospital’s financial assistance policy online and write down its income limit for free care.',
      link: 'https://www.cms.gov/medical-bill-rights',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'him304-10',
    title: 'On the job: the business office and its numbers',
    minutes: 13,
    goals: [
      'Read an accounts receivable aging report',
      'Work out days in A/R and the net collection rate',
      'Report the week’s numbers to a manager in a short, clear email',
    ],
    steps: [
      {
        say: 'Today you work in the business office. Your manager asks for one thing: how is our money doing this week? Here is how teams answer it.',
        board: {
          title: 'HIM 304 · Lesson 10: The business office',
          lines: [
            'Accounts receivable and the aging report',
            'Days in A/R',
            'Net collection rate',
            'A Monday email to the manager',
          ],
        },
      },
      { say: 'Accounts receivable, A/R, is money billed and not yet collected. It is the hospital’s money still out in the world.' },
      { say: 'Teams work from an aging report: what is owed, sorted by how long since it was billed. Old money is harder to collect every week it waits.' },
      {
        say: 'Here is this week’s aging report, in sample numbers.',
        board: {
          title: 'A/R aging, all payers',
          lines: [
            '0–30 days: $2.6 million',
            '31–60 days: $1.0 million',
            '61–90 days: $0.4 million',
            'Over 90 days: $0.5 million',
            'Total A/R: $4.5 million',
          ],
        },
      },
      { say: 'Watch the over-90 bucket. Many teams aim to keep it under about 15 to 20% of the total. Here it is $0.5 of $4.5 million, about 11%.' },
      {
        say: 'Days in A/R says how many days of billing are still uncollected. Fewer is better.',
        board: {
          title: 'Days in A/R',
          lines: [
            'Average daily charges = charges in a period ÷ its days',
            'Days in A/R = total A/R ÷ average daily charges',
            'Many hospitals aim for under about 45 to 50 days',
          ],
        },
      },
      {
        solve: {
          title: 'Days in A/R',
          prompt: 'Total A/R is $4.5 million. Gross charges over the last 90 days were $9.0 million. What is days in A/R?',
          answer: 45,
          tolerance: 0.1,
          unit: 'days',
          accept: ['45 days'],
          hints: [
            'Average daily charges: $9.0 million ÷ 90.',
            '$4.5 million ÷ $100,000 a day.',
          ],
          solution: 'Average daily charges = $9,000,000 ÷ 90 = $100,000. Days in A/R = $4,500,000 ÷ $100,000 = 45 days.',
          after: '45 days: about a month and a half of billing still out. If it climbs week by week, something upstream is stuck.',
        },
      },
      {
        say: 'The second number is the net collection rate: of the money you are owed after contract write-offs, how much did you actually collect?',
        board: {
          title: 'Net collection rate',
          lines: [
            'Payments ÷ (charges − contractual adjustments)',
            'It leaves out the write-offs the contracts require',
            'Around 95% or better is often called healthy',
          ],
        },
      },
      {
        check: {
          ask: 'Charges were $1.2 million, contractual adjustments $400,000, and payments $760,000. What is the net collection rate?',
          replies: ['63%', '95%', '76%'],
          right: 1,
          why: 'Net collection rate = payments ÷ (charges − contractual adjustments) = $760,000 ÷ $800,000 = 95%. Dividing by gross charges ignores the contracts.',
        },
      },
      { say: 'The missing few percent are denials written off, bad debt and money nobody followed up. Each has an owner who can shrink it.' },
      { say: 'Two numbers you already know join them: the denial rate and the clean claim rate. Four numbers tell most of the story.' },
      { say: 'The tools are ordinary. Most teams pull these from the billing system’s reports into a spreadsheet, and many build a simple dashboard.' },
      {
        check: {
          ask: 'Days in A/R rose from 42 to 51 in a month, while charges stayed flat. Which is the most useful first question?',
          replies: ['Did we hire too many coders?', 'Which payer or which step is slower, and since when?', 'Should we raise prices?'],
          right: 1,
          why: 'A rise with flat charges means money is coming in slower. Split it by payer and by step: a stuck batch, a new denial pattern or a payer slowing down.',
        },
      },
      { say: 'Now tell it. A manager wants the change first, then the numbers, then what you will do. Three short paragraphs, no more.' },
      {
        code: {
          title: 'The Monday email',
          kind: 'write',
          prompt: 'Write a short email to your manager with this week’s numbers: days in A/R 45 (last month 42), net collection rate 95%, denial rate 7%, A/R over 90 days 11%. Say what is up, why if you know, and what you will do.',
          starter: '',
          tests: [
            { name: 'Between 70 and 180 words', words: [70, 180] },
            { name: 'Gives days in A/R', uses: '45' },
            { name: 'Gives the denial rate', uses: '7 ?%', flags: 'i' },
            { name: 'Names a next step', uses: 'will|plan|next', flags: 'i' },
            { name: 'Has a subject or greeting line', uses: 'subject|hi|hello|dear', flags: 'i' },
          ],
          hints: [
            'Lead with the most important number and its direction.',
            'Give the four numbers in a short list or one sentence each.',
            'End with what you will do next and when you will report again.',
          ],
          solution: 'Subject: Revenue cycle numbers, week of June 9\n\nHi Lena,\n\nDays in A/R rose to 45, up from 42 last month. Most of the rise is one payer whose payments slowed after a system change on their side.\n\nThe rest is steady: net collection rate 95%, denial rate 7%, and A/R over 90 days at 11% of the total.\n\nNext steps: I will call the payer’s provider line today and list the claims older than 30 days. I will also send the front desk last month’s authorization denials. I will report again next Monday.\n\nThanks,\nSam',
          review: 'It leads with the change that matters, gives the numbers plainly, explains the likely cause and commits to a next step and a date.',
          after: 'A manager can read that in thirty seconds and knows exactly where things stand. That is the skill.',
        },
      },
      {
        note: {
          prompt: 'Write the formulas for days in A/R and the net collection rate, each in one line.',
          example: 'Days in A/R = total A/R ÷ average daily charges. Net collection rate = payments ÷ (charges − contractual adjustments).',
        },
      },
      { pause: PAUSE },
      { say: 'Next time you sit with the compliance team: an audit of real claims, and what to do with what it finds.' },
    ],
    recap: [
      'A/R is money billed and not yet collected. The aging report sorts it by age; watch the over-90 bucket.',
      'Days in A/R = total A/R ÷ average daily charges. Fewer days means money comes in faster.',
      'Net collection rate = payments ÷ (charges − contractual adjustments). Around 95% or better is often called healthy.',
      'Report the numbers, the change, the likely cause and the next step, in a few lines a manager can read fast.',
    ],
    words: [
      { term: 'accounts receivable', means: 'money billed and not yet collected' },
      { term: 'aging report', means: 'a report of money owed, grouped by how long since it was billed' },
      { term: 'days in A/R', means: 'total A/R divided by average daily charges' },
      { term: 'net collection rate', means: 'payments divided by what was owed after contractual adjustments' },
      { term: 'bad debt', means: 'money a patient owed that was finally written off as not collectible' },
      { term: 'KPI', means: 'key performance indicator: a number a team watches to judge its work' },
    ],
    homework: {
      deed: 'Build a small A/R dashboard in a spreadsheet',
      how: '1. In Google Sheets or Excel, make up a month of sample numbers: charges, contractual adjustments, payments, denials, claims sent, and A/R in four aging buckets.\n2. Add formulas for days in A/R, net collection rate, denial rate and the over-90 share.\n3. Make one chart of the aging buckets.\n4. Write a five-line Monday email from your own numbers, as in today’s lesson.',
      link: 'https://www.hfma.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'him304-11',
    title: 'On the job: a coding and billing audit',
    minutes: 14,
    goals: [
      'Run a small internal audit: sample claims and compare them with the chart',
      'Work out the claim error rate and the dollar error rate',
      'Handle what an audit finds: corrections, refunds, education and reporting',
    ],
    steps: [
      {
        say: 'Today you join the compliance team for a quarterly audit. You learned the seven parts of a compliance program. This is one of them, done in real life.',
        board: {
          title: 'HIM 304 · Lesson 11: An internal audit',
          lines: [
            'Choose a sample of claims',
            'Compare each claim with the chart',
            'Count the errors, both ways',
            'Fix, refund, teach and report',
          ],
        },
      },
      { say: 'An internal audit is the hospital checking itself before a payer or the government does. Finding your own mistakes is always cheaper.' },
      {
        say: 'Here is how a small audit runs.',
        board: {
          title: 'The audit plan',
          lines: [
            'Pick the area: one service, one coder, one risk',
            'Draw a random sample, often 20 to 50 claims',
            'Read each chart and code it yourself, blind',
            'Compare: codes, units, modifiers, charges',
            'Count errors that overpaid and that underpaid',
          ],
        },
      },
      { say: 'Random matters. If you only pick claims that look odd, your error rate says nothing about the rest of the work.' },
      {
        say: 'Write down before you start what counts as an error, so nobody argues about it afterwards.',
        board: {
          title: 'What counts as an error',
          lines: [
            'A code the chart does not support, or a missed one',
            'Wrong units, or a modifier with no reason in the chart',
            'A charge that does not match the chargemaster',
            'Count it whether it overpaid or underpaid',
          ],
        },
      },
      { say: 'Payers’ edits help you choose risks. Medicare’s NCCI edits list code pairs that should not be billed together, and the most units that make sense.' },
      { say: 'Modifier 59 says two services were truly separate. It can override a pair edit, so it is watched closely. X modifiers such as XS say more exactly why.' },
      {
        lab: {
          title: 'Auditing three claims',
          at: 2,
          intro: 'Come over to the coding desk. Priyanka pulled three claims from the sample. We read each chart and compare it with what was billed.',
          steps: [
            {
              do: 'Claim 1: a wound repair',
              ask: 'The chart describes one 4 cm cut on the arm. The claim bills two repair codes with modifier 59. Is that right?',
              replies: ['Yes, 59 makes it fine', 'No, one wound was billed as two: an overpayment', 'No, it was underbilled'],
              right: 1,
              why: 'Nothing in the chart shows a separate second wound. Modifier 59 is only for truly distinct services. This is an overpayment to correct and refund.',
            },
            {
              do: 'Claim 2: an office visit',
              ask: 'The note supports a level 4 visit, 99214. The claim shows 99213. What is this?',
              replies: ['An underbilling error: correct it if still within the filing limit', 'Fine, lower is always safe', 'An overpayment'],
              right: 0,
              why: 'Coding below the record is an error too. It loses earned money, and a pattern of it skews data. Accuracy means both directions.',
            },
            { do: 'Claim 3: a chest X-ray', see: 'Two views documented, two views billed, the diagnosis supports it, the charge matches the chargemaster. No error.' },
            { do: 'Write the findings', see: 'Priyanka logs each: claim, what was billed, what the chart supports, the dollar difference, and who coded it, for teaching, not for blame.' },
          ],
          record: 'Why does an audit count underbilling as an error too?',
          after: 'Two of three had something wrong, in opposite directions. That is common, and it is why audits look at both.',
        },
      },
      {
        check: {
          ask: 'An audit of 30 claims finds 4 with errors. What is the claim error rate?',
          replies: ['4%', 'About 13.3%', '30%'],
          right: 1,
          why: 'Claim error rate = claims with errors ÷ claims reviewed = 4 ÷ 30 ≈ 0.133, about 13.3%. Many teams aim for coding accuracy of 95% or better.',
        },
      },
      { say: 'The claim error rate counts mistakes. The dollar error rate says how much money they moved, which is what a payer asks about.' },
      {
        solve: {
          title: 'The dollar error rate',
          prompt: 'The 30 audited claims were paid $18,600 in all. The errors overpaid $1,240 and underpaid $310. What percent of the dollars paid were overpaid?',
          answer: 6.67,
          tolerance: 0.05,
          unit: 'percent',
          accept: ['6.67%', '6.7%'],
          hints: [
            'Use only the overpayment for this rate: $1,240.',
            '$1,240 ÷ $18,600 × 100.',
          ],
          solution: '$1,240 ÷ $18,600 ≈ 0.0667, so about 6.67% of the dollars were overpaid. The $310 underpaid is tracked on its own and corrected too.',
          after: 'Now the team knows where the money went wrong, and by how much. That shapes the next step.',
        },
      },
      {
        say: 'What follows an audit is as important as the audit.',
        board: {
          title: 'After the audit',
          lines: [
            'Correct the claims that can still be corrected',
            'Refund overpayments: Medicare’s rule is generally 60 days',
            'Teach the people involved, with examples',
            'Re-audit later to see if the fix held',
            'Big or deliberate problems go to the compliance officer',
          ],
        },
      },
      { say: 'Most errors are honest: a new code, a template that fills in too much. Fix those with teaching. Deliberate billing for what did not happen is fraud.' },
      { say: 'Anyone who sees possible fraud should report it to the compliance officer or the hotline. Federal law protects employees from retaliation for that.' },
      {
        check: {
          ask: 'A coworker says a manager told her to add modifier 59 whenever the scrubber flags a pair. What should she do?',
          replies: ['Do it, the manager decides', 'Report it to the compliance officer or the hotline', 'Quit without saying anything'],
          right: 1,
          why: 'Adding a modifier to get past an edit, without a separate service in the chart, is a known fraud pattern. Compliance exists to hear this, and retaliation is against the law.',
        },
      },
      {
        explain: {
          ask: 'Explain why a hospital audits itself with a random sample, and what it should do with an overpayment it finds.',
          look: ['random', 'error rate', 'refund', '60 days', 'teach'],
          model: 'A random sample shows how accurate the work really is. An overpayment found must be corrected and refunded, for Medicare generally within 60 days, and the people involved taught so it stops.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time, the hardest conversation in the revenue cycle: a patient on the phone, upset about a bill.' },
    ],
    recap: [
      'An internal audit draws a random sample, codes each chart blind and compares it with what was billed.',
      'Claim error rate = claims with errors ÷ claims reviewed. The dollar error rate says how much money the errors moved.',
      'Count errors both ways. Correct claims, refund overpayments (Medicare: generally 60 days), teach, and re-audit.',
      'Report possible fraud to compliance or the hotline. Federal law protects employees who do.',
    ],
    words: [
      { term: 'internal audit', means: 'a hospital’s own review of its claims against its records' },
      { term: 'random sample', means: 'claims picked by chance, so the results speak for the rest' },
      { term: 'NCCI edits', means: 'Medicare’s lists of code pairs not billed together and of unit limits' },
      { term: 'modifier 59', means: 'a modifier saying a service was distinct from another on the same day' },
      { term: 'error rate', means: 'the share of audited claims, or dollars, found to be wrong' },
      { term: 'compliance hotline', means: 'a way to report a concern, often anonymously, without retaliation' },
    ],
    homework: {
      deed: 'Read the OIG’s compliance guidance and write a five-step audit plan',
      how: '1. Open the HHS Office of Inspector General’s compliance pages and read the summary of its General Compliance Program Guidance.\n2. Pick one risk area for a made-up clinic (for example, modifier 59, or high-level office visits).\n3. Write a five-step audit plan: the area, the sample size and how you will pick it at random, what you will compare, what counts as an error, and what happens after.\n4. Add one sentence on how staff can report a concern.',
      link: 'https://oig.hhs.gov/compliance/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'him304-12',
    title: 'On the job: explaining a bill to a patient',
    minutes: 14,
    goals: [
      'Take a patient’s billing call: identity first, then the bill, step by step',
      'Explain the patient protections of the No Surprises Act',
      'Offer the right help: itemized bill, payment plan, financial assistance',
    ],
    steps: [
      {
        say: 'Last lesson of the unit. Your phone rings: a patient with a bill she cannot understand and cannot afford. This is the job too, and it matters most.',
        board: {
          title: 'HIM 304 · Lesson 12: A patient’s bill',
          lines: [
            'Identity before anything else',
            'Statement, EOB and itemized bill',
            'The No Surprises Act',
            'Help: plans, assistance, honesty',
          ],
        },
      },
      { say: 'The case. Dana Price calls about a $1,640 bill for her son’s ED visit. She says she has insurance and thought it was covered.' },
      { say: 'First, before you say anything about the account, confirm who she is. HIPAA protects the account like the chart. Check at least two identifiers.' },
      { say: 'Her son is 15, and she is his parent and the guarantor, the person responsible for the bill. You may discuss the account with her.' },
      {
        say: 'Then help her read the three documents patients mix up.',
        board: {
          title: 'Three papers',
          lines: [
            'EOB, from the insurer: what it allowed, paid, and her share',
            'Statement, from the hospital: what she owes now',
            'Itemized bill: every charge, line by line, on request',
            'The statement should match the EOB’s patient share',
          ],
        },
      },
      { say: 'Here her EOB shows an allowed amount of $2,050, with $1,640 applied to her deductible. The statement matches. The bill is right, just painful.' },
      {
        check: {
          ask: 'A patient’s statement says $1,640, but his EOB for the same visit shows a patient share of $940. What do you do?',
          replies: ['Tell him to pay the statement', 'Look into it: the statement should match the EOB, so the account may need correcting', 'Tell him to call his insurer'],
          right: 1,
          why: 'A gap means something is off: a payment not posted, a write-off missed, or a second claim. Find it yourself rather than sending him around.',
        },
      },
      { say: 'Now the law that protects patients from surprise bills, in effect since January 2022 in the U.S.: the No Surprises Act.' },
      {
        say: 'Learn its main protections well enough to explain them plainly.',
        board: {
          title: 'The No Surprises Act',
          lines: [
            'Emergency care: in-network cost sharing, even out of network',
            'Out-of-network doctors at an in-network hospital, usually too',
            'No balance billing in those cases',
            'Uninsured or cash: a good-faith estimate before care',
            'Bill $400+ over the estimate: the patient may dispute it',
          ],
        },
      },
      {
        solve: {
          title: 'Can the patient dispute?',
          prompt: 'An uninsured patient got a good-faith estimate of $1,200 for a scheduled procedure from one hospital. The hospital’s bill is $1,650. By how many dollars does the bill exceed the estimate?',
          answer: 450,
          tolerance: 0.5,
          unit: 'dollars',
          accept: ['$450', '450.00'],
          hints: [
            'Subtract the estimate from the bill.',
            '$1,650 − $1,200, then compare it with $400.',
          ],
          solution: '$1,650 − $1,200 = $450. That is $400 or more over the estimate from one provider, so she may start the federal patient-provider dispute process, generally within 120 days of the bill.',
          after: 'So she qualifies. Tell her where to start it, and that she should keep the estimate and the bill.',
        },
      },
      { say: 'Dana’s bill is correct, so the law does not change it. But you can still help her pay it.' },
      {
        say: 'Offer every kind of help the hospital has.',
        board: {
          title: 'Ways to help',
          lines: [
            'A payment plan she can keep, often with no interest',
            'Screening for the financial assistance policy',
            'Checking for Medicaid or other coverage she may qualify for',
            'An itemized bill if she wants to review the charges',
          ],
        },
      },
      { say: 'Be honest about later. The big U.S. credit bureaus do not report paid medical debt or medical collections under $500. Rules change; check.' },
      {
        check: {
          ask: 'Dana asks you to just take $500 off because the bill is unfair. The bill is correct. What is the best answer?',
          replies: ['Take it off to keep her happy', 'Explain it is correct, then offer a payment plan and a financial assistance screening', 'Tell her there is nothing you can do'],
          right: 1,
          why: 'Discounts must follow written policy, applied to everyone alike. The plan and the assistance policy are real help she may well qualify for.',
        },
      },
      {
        code: {
          title: 'Reply to a patient’s message',
          kind: 'write',
          prompt: 'Dana writes through the patient portal: “Why do I owe $1,640? I have insurance!” Write a kind, plain reply explaining the deductible and offering two kinds of help.',
          starter: '',
          tests: [
            { name: 'Between 70 and 170 words', words: [70, 170] },
            { name: 'Explains the deductible', uses: 'deductible', flags: 'i' },
            { name: 'Offers a payment plan', uses: 'payment plan', flags: 'i' },
            { name: 'Offers financial assistance', uses: 'financial assistance|financial help|charity', flags: 'i' },
            { name: 'Avoids jargon codes', lacks: '\\bCO-|\\bPR-|CARC|835', flags: 'i' },
          ],
          hints: [
            'Start by thanking her and saying you looked at the account.',
            'Explain in one or two sentences that the insurer applied the amount to her deductible.',
            'Offer a payment plan and a financial assistance screening, and say how to start each.',
          ],
          solution: 'Hi Ms. Price,\n\nThank you for writing. I looked at your son’s emergency visit on May 2. Your insurance processed the claim and allowed $2,050. Because your plan’s deductible had not been met yet this year, $1,640 was applied to it, and that is the amount you owe. Your insurer’s explanation of benefits shows the same amount.\n\nI know this is a lot at once. We can set up a payment plan with no interest, and you may qualify for our financial assistance program, which lowers or removes bills based on income. Reply here or call us, and I can start either today.\n\nWarmly,\nPatient Financial Services',
          review: 'It is kind and plain, explains the deductible without codes, shows the bill agrees with the EOB, and offers two real kinds of help with a next step.',
          after: 'That message answers the question, keeps her trust and opens two doors. It is better than any discount you could invent.',
        },
      },
      {
        note: {
          prompt: 'Write the order you follow on a patient’s billing call, from hello to the next step.',
          example: 'Confirm identity. Ask what she sees. Compare statement and EOB. Explain plainly. Offer a plan and assistance. Agree on a next step.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends On the Job. Next unit is yours: one real project, carried from a plan to a finished piece you can show.' },
    ],
    recap: [
      'Confirm identity with two identifiers before discussing any account, and check the caller may hear it.',
      'The EOB, the statement and the itemized bill are different papers; the statement should match the EOB’s patient share.',
      'The No Surprises Act limits surprise out-of-network bills and gives uninsured patients estimates and a $400 dispute line.',
      'Help within policy: payment plans, financial assistance screening and coverage checks. Never invent discounts.',
    ],
    words: [
      { term: 'guarantor', means: 'the person responsible for paying a patient’s account' },
      { term: 'statement', means: 'the hospital’s bill to the patient for what is owed now' },
      { term: 'itemized bill', means: 'a bill listing every charge, line by line' },
      { term: 'balance billing', means: 'billing a patient the difference between a charge and the plan’s allowed amount' },
      { term: 'No Surprises Act', means: 'the U.S. law, in effect since 2022, protecting patients from surprise bills' },
      { term: 'payment plan', means: 'an agreement to pay a balance in parts over time' },
    ],
    homework: {
      deed: 'Write a plain-language guide to a medical bill for a friend',
      how: '1. Read the federal page on your rights against surprise medical bills.\n2. Write a one-page guide for a friend or family member: what an EOB is, what a statement is, how to ask for an itemized bill, and the No Surprises Act protections in plain words.\n3. Add three questions to ask when calling a billing office.\n4. Share it with one person and write down one thing they found unclear.',
      link: 'https://www.cms.gov/medical-bill-rights',
    },
  },

  // ═════════════════════════════════════════════ Unit 4 · Your Project (lessons 13–16)

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'him304-13',
    title: 'Your project: plan a cost check for one service',
    minutes: 13,
    goals: [
      'Choose one real, common medical service and find its billing code',
      'Gather the sources: your plan’s benefits, an insurer’s tool, hospital price files',
      'Write a project plan you can finish in four short sittings',
    ],
    steps: [
      {
        say: 'For four lessons you build one project and keep it: a cost check for one medical service, the way a revenue cycle analyst would do it for a patient.',
        board: {
          title: 'HIM 304 · Lesson 13: Plan your project',
          lines: [
            'The project: what one service would really cost',
            'Pick the service and its code',
            'Gather the sources',
            'Write the plan, and keep it small',
          ],
        },
      },
      { say: 'At the end you will have a spreadsheet and a one-page guide: what the service costs at two hospitals, what a patient would pay, and why.' },
      {
        say: 'Here are the four steps, one a lesson. Each homework is that step, done in real life.',
        board: {
          title: 'The project in four steps',
          lines: [
            'Lesson 13: plan it. Service, code, sources',
            'Lesson 14: do it. The estimate spreadsheet',
            'Lesson 15: check it. Against a real tool, and a reader',
            'Lesson 16: finish it. One page, and your story',
          ],
        },
      },
      { say: 'Choose a common, planned service, the kind people can shop for: an MRI of the knee, a sleep study, a blood panel, a physical therapy visit.' },
      { say: 'Find its code. An MRI of the knee without contrast is CPT 73721. Hospital price pages and insurers’ tools both search by code or by plain name.' },
      {
        say: 'Then gather your sources. All are free and public, or yours.',
        board: {
          title: 'Your sources',
          lines: [
            'Your plan’s Summary of Benefits and Coverage, or a sample',
            'Your insurer’s online cost estimator, if you have a plan',
            'Two hospitals’ price transparency pages',
            'Medicare’s fee schedule, as a yardstick',
          ],
        },
      },
      {
        say: 'U.S. hospitals must post their standard charges online, in a file and in a shopper-friendly list or tool.',
        board: {
          title: 'What a hospital price page shows',
          lines: [
            'The gross charge: the chargemaster price',
            'The discounted cash price',
            'The rate negotiated with each insurer and plan',
            'The lowest and highest negotiated rates',
          ],
        },
      },
      { say: 'Most health plans must also offer members an online tool that estimates their own cost for a service before they get it.' },
      { say: 'Keep it safe. Use only your own plan’s details, or a sample. Never put a member ID, a real patient’s name or anyone else’s bill in the project.' },
      {
        check: {
          ask: 'Which service suits this project best?',
          replies: ['An emergency visit after a car crash', 'A scheduled MRI of the knee', 'Every service a hospital offers'],
          right: 1,
          why: 'A planned service can be shopped for and has a clear code. Emergencies cannot be shopped, and every service at once would never finish.',
        },
      },
      { say: 'Some price files are huge and hard to read. Search the hospital’s shopper tool first, and the file only if you must.' },
      { say: 'Prices for one code can differ a great deal between hospitals, even for the same insurer. Your project will show how much, in real numbers.' },
      {
        solve: {
          title: 'Reading two price files',
          prompt: 'Hospital A’s price file shows a negotiated rate of $1,180 for CPT 73721 with your plan. Hospital B’s shows $640. You still owe $1,500 of your deductible. How much more would you pay at Hospital A than at Hospital B?',
          answer: 540,
          tolerance: 0.5,
          unit: 'dollars',
          accept: ['$540', '540.00'],
          hints: [
            'With $1,500 of deductible left, you pay the whole allowed amount at either hospital.',
            '$1,180 − $640.',
          ],
          solution: 'Both rates are under the $1,500 of deductible left, so you would pay the whole negotiated rate: $1,180 at A and $640 at B. The difference is $1,180 − $640 = $540.',
          after: 'That is the heart of your project: the same scan, the same plan, a different bill. Real numbers make the point better than any lecture.',
        },
      },
      {
        check: {
          ask: 'Your plan’s summary lists a $1,500 deductible and 20% coinsurance, but no out-of-pocket maximum. What do you do?',
          replies: ['Leave the cap out of the project', 'Look again: most plans must have one, often on the SBC’s first page', 'Guess one'],
          right: 1,
          why: 'Under the Affordable Care Act most plans have a yearly out-of-pocket limit, and the SBC shows it near the top. Find it rather than guess.',
        },
      },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write your plan: the service and its code, your plan’s deductible, coinsurance and out-of-pocket maximum (or a sample’s), the two hospitals, and what your one page will show.',
          starter: '',
          tests: [
            { name: 'Between 60 and 160 words', words: [60, 160] },
            { name: 'Names the code (a CPT code)', uses: 'CPT|\\b\\d{5}\\b', flags: 'i' },
            { name: 'Names the deductible', uses: 'deductible', flags: 'i' },
            { name: 'Names the coinsurance', uses: 'coinsurance', flags: 'i' },
            { name: 'Names the out-of-pocket maximum', uses: 'out-of-pocket', flags: 'i' },
            { name: 'Names two hospitals or a comparison', uses: 'hospital', flags: 'i' },
          ],
          hints: [
            'Start with the service in plain words and its CPT code.',
            'Give the plan’s three numbers: deductible, coinsurance, out-of-pocket maximum.',
            'Name the two hospitals and say what the one page will tell a reader.',
          ],
          solution: 'My service is an MRI of the knee without contrast, CPT 73721. I will use a sample plan with a $1,500 deductible, 20% coinsurance and a $6,000 out-of-pocket maximum, with nothing met yet this year. I will compare two hospitals near me using their price transparency pages: the cash price and the rate negotiated with the sample plan. I will build a spreadsheet that estimates what a patient pays at each, and check it with an insurer’s tool. My one page will show the two prices, the patient’s share at each, and three tips for asking before a scan.',
          review: 'It names one service and its code, the plan’s three numbers, the two hospitals and what the final page will show. Small enough to finish.',
          after: 'That is your plan. When a decision comes up later, check it against this paragraph.',
        },
      },
      {
        note: {
          prompt: 'Write one line for each decision you made today: service, code, plan numbers, the two hospitals.',
          example: 'Service: knee MRI. Code: 73721. Plan: $1,500 deductible, 20%, $6,000 cap. Hospitals: the two nearest me.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time you build the spreadsheet that turns those numbers into a patient’s share.' },
    ],
    recap: [
      'The project: a cost check for one common, planned service, at two hospitals, under one plan.',
      'Find the service’s code, then gather the SBC, an insurer’s estimator, two hospitals’ price files and Medicare’s fee schedule.',
      'Hospitals must post cash prices and negotiated rates. The same code can cost very different amounts.',
      'Use only your own plan or a sample. No member IDs, no real patients, no one else’s bills.',
    ],
    words: [
      { term: 'shoppable service', means: 'a service that can be scheduled ahead, so prices can be compared' },
      { term: 'price transparency', means: 'the U.S. rule that hospitals post their standard charges online' },
      { term: 'negotiated rate', means: 'the price a hospital and an insurer agreed for a service' },
      { term: 'discounted cash price', means: 'the price a hospital charges a patient paying without insurance' },
      { term: 'SBC', means: 'Summary of Benefits and Coverage: a plan’s standard short description' },
    ],
    homework: {
      deed: 'Project step 1: choose the service and gather the sources',
      how: '1. Choose one planned service and find its CPT code.\n2. Save your plan’s Summary of Benefits and Coverage, or a sample one, and write down the deductible, coinsurance and out-of-pocket maximum.\n3. Find two hospitals’ price transparency pages and write down the cash price and, if listed, a negotiated rate for your code.\n4. Write your one-paragraph plan in a new document in a project folder, with the date and where each number came from.',
      link: 'https://www.cms.gov/priorities/key-initiatives/hospital-price-transparency',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'him304-14',
    title: 'Your project: build the estimate spreadsheet',
    minutes: 14,
    goals: [
      'Lay out an estimate spreadsheet with its inputs kept apart from its formulas',
      'Write one formula for the patient’s share: deductible, coinsurance and the cap',
      'Add the second bill a patient often forgets: the professional fee',
    ],
    steps: [
      {
        say: 'Today you build the working part of your project: a spreadsheet that turns your sources into a patient’s share at each hospital.',
        board: {
          title: 'HIM 304 · Lesson 14: Build the estimate',
          lines: [
            'Inputs in one place, formulas in another',
            'One formula for the patient’s share',
            'The facility and the professional fee',
            'A row for each hospital',
          ],
        },
      },
      { say: 'Use Google Sheets or Excel. Both are free to use, and every revenue cycle office in the country uses one of them all day long.' },
      {
        say: 'Keep the inputs apart, at the top, each in its own labeled cell. Then a change in one number changes every answer below it.',
        board: {
          title: 'The inputs',
          lines: [
            'B1 Deductible left',
            'B2 Coinsurance (as 0.2 for 20%)',
            'B3 Out-of-pocket left',
            'Each hospital’s row: its allowed amount in column B',
          ],
        },
      },
      { say: 'Now the share, in the order you have used since lesson 5: deductible, then coinsurance on the rest, then the cap. One formula does all three.' },
      {
        say: 'Here it is, for a hospital whose allowed amount is in B6.',
        board: {
          title: 'The patient’s share',
          lines: [
            'Deductible part: MIN($B$1, B6)',
            'Coinsurance part: $B$2 * MAX(0, B6 - $B$1)',
            'Share: MIN($B$3, deductible part + coinsurance part)',
            'Plan pays: B6 - share',
          ],
        },
      },
      { say: 'In words: the patient pays the deductible first, up to the allowed amount, then coinsurance on the rest, and never more than the cap left.' },
      { say: 'The dollar signs keep the inputs fixed when you copy the formula down to the next hospital’s row. Forgetting them is the most common slip.' },
      {
        lab: {
          title: 'Building the sheet',
          at: 0,
          intro: 'Come to the demonstration table. A blank spreadsheet is open on the slate. We build it together and try it on a scan.',
          steps: [
            { do: 'Type the inputs', see: 'B1: 400 deductible left. B2: 0.3 coinsurance. B3: 900 out-of-pocket left. Each has a label in column A.' },
            { do: 'Enter Hospital A’s allowed amount', see: 'B6: 2,600, the rate negotiated with this plan, copied from the hospital’s price file with the date beside it.' },
            {
              do: 'Work the formula by hand first',
              ask: 'Deductible part $400, coinsurance 30% of $2,200 = $660. Before the cap that is $1,060. What is the share?',
              replies: ['$1,060', '$900', '$660'],
              right: 1,
              why: 'Only $900 of the out-of-pocket maximum is left, so the cap holds the share to $900. The plan pays $2,600 − $900 = $1,700.',
            },
            { do: 'Enter the formula and compare', see: 'The cell shows 900. The sheet agrees with the hand sum, so the formula can be trusted on the next row.' },
          ],
          record: 'Write your share formula in words, in the order the sheet works it.',
          after: 'Always work one case by hand before trusting a formula. If the two disagree, the formula is the one to doubt.',
        },
      },
      {
        check: {
          ask: 'You copy the share formula down a row, and the new row reads deductible from B2 instead of B1. What went wrong?',
          replies: ['The allowed amount is too high', 'The $ signs were left off, so the input reference moved', 'The spreadsheet is broken'],
          right: 1,
          why: 'Without $B$1, copying the formula shifts the reference down one row. Fixed references keep every row pointed at the same inputs.',
        },
      },
      { say: 'Now the part most estimates miss. A scan has two bills: the hospital’s facility fee, and the radiologist who reads it, billing separately.' },
      { say: 'The professional part of an imaging code is often shown with modifier 26, for the reading only. Put it on its own row and add it in.' },
      {
        solve: {
          title: 'Facility and reading together',
          prompt: 'At Hospital B the facility allowed amount is $640 and the radiologist’s reading is $95. The patient has $200 of deductible left, then 20% coinsurance, with plenty left before the cap. What does the patient pay for both together?',
          answer: 307,
          tolerance: 0.5,
          unit: 'dollars',
          accept: ['$307', '307.00'],
          hints: [
            'Add the two allowed amounts first: $640 + $95.',
            '$200 + 20% × ($735 − $200).',
          ],
          solution: 'Total allowed: $640 + $95 = $735. Deductible $200. Rest: $735 − $200 = $535. Coinsurance: 20% × $535 = $107. Share: $200 + $107 = $307.',
          after: 'Without the reading fee the estimate would say $288. A $19 surprise is small, but on a surgery the second bills can be large.',
        },
      },
      { say: 'If a hospital posts no rate for your plan, use its discounted cash price and mark the row clearly, so no one mistakes it for an insured price.' },
      {
        say: 'Lay the finished sheet out so a stranger can read it.',
        board: {
          title: 'A sheet anyone can read',
          lines: [
            'One row a hospital: facility, professional, total',
            'Columns: allowed, patient share, plan pays',
            'A source and date beside every price',
            'One chart: patient share at each hospital',
          ],
        },
      },
      {
        check: {
          ask: 'Why write the source and date beside every price you copy in?',
          replies: ['It makes the sheet longer', 'Prices change, so a reader can check where and when each came from', 'The law requires it in every spreadsheet'],
          right: 1,
          why: 'Price files and contracts are updated. A dated source lets you, or anyone, check the number and refresh it later.',
        },
      },
      {
        note: {
          prompt: 'Write down the three inputs and the one formula your sheet uses, as you would explain them to a coworker.',
          example: 'Deductible left, coinsurance, out-of-pocket left. Share = the smaller of the cap left and the deductible part plus coinsurance on the rest.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time you check it: against a real estimator, against cases you can work in your head, and with a reader.' },
    ],
    recap: [
      'Keep inputs in labeled cells at the top and formulas below, with $ signs so copies keep pointing at the inputs.',
      'Share = MIN(cap left, MIN(deductible left, allowed) + coinsurance × MAX(0, allowed − deductible left)).',
      'Work one case by hand first. If the sheet and your sum disagree, doubt the formula.',
      'Add the professional fee, such as the radiologist’s reading, on its own row. Write a source and date beside every price.',
    ],
    words: [
      { term: 'input cell', means: 'a labeled cell holding a number that formulas read' },
      { term: 'absolute reference', means: 'a cell reference with $ signs that stays fixed when a formula is copied' },
      { term: 'facility fee', means: 'the hospital’s charge for its space, staff and equipment' },
      { term: 'professional fee', means: 'the clinician’s separate charge for their own work, such as reading a scan' },
      { term: 'modifier 26', means: 'marks the professional part of a service, such as reading an imaging study' },
    ],
    homework: {
      deed: 'Project step 2: build the estimate spreadsheet for your service',
      how: '1. In Google Sheets or Excel, put your plan’s three inputs at the top, each labeled.\n2. Add a row for each hospital with its facility and professional allowed amounts (or the cash price, if no negotiated rate is posted), and a source and date for each.\n3. Write the share formula, work one row by hand, and check the sheet agrees.\n4. Add a column for what the plan pays and one chart of the patient’s share at each hospital. Save it in your project folder.',
      link: 'https://support.microsoft.com/en-us/office/switch-between-relative-absolute-and-mixed-references-dfec08cd-ae65-4f56-839e-5f0d8d0baca9',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'him304-15',
    title: 'Your project: check it and make it better',
    minutes: 13,
    goals: [
      'Test the spreadsheet on cases whose answers you already know',
      'Compare your estimate with a real estimator and explain the gap',
      'Have a reader try it, and improve what confused them',
    ],
    steps: [
      {
        say: 'Your sheet works on one case. Today you find out whether it works on every case, and whether a stranger can use it. That is what checking means.',
        board: {
          title: 'HIM 304 · Lesson 15: Check and improve',
          lines: [
            'Test cases with known answers',
            'Compare with a real estimator',
            'Explain every gap',
            'A reader tries it',
          ],
        },
      },
      { say: 'Start with test cases, the way software teams do. Pick inputs where you already know the answer, and see whether the sheet gets it.' },
      {
        say: 'These four cases catch most mistakes in a share formula.',
        board: {
          title: 'Four test cases',
          lines: [
            'Allowed below the deductible left: share = allowed',
            'Deductible met: share = coinsurance × allowed',
            'Cap hit: share = out-of-pocket left',
            'Allowed of zero: share = 0',
          ],
        },
      },
      {
        check: {
          ask: 'Deductible left $1,000, coinsurance 20%, plenty of cap left. Allowed $600. The sheet says $120. What is wrong?',
          replies: ['Nothing, 20% of $600 is $120', 'The sheet skipped the deductible: the patient owes all $600', 'The sheet should say $720'],
          right: 1,
          why: 'All $600 is under the $1,000 deductible left, so the patient pays it all. A share of $120 means the formula took coinsurance before the deductible.',
        },
      },
      {
        solve: {
          title: 'A test case with the cap',
          prompt: 'Test inputs: deductible already met, coinsurance 30%, out-of-pocket left $250. Allowed amount $1,400. What share should the sheet show?',
          answer: 250,
          tolerance: 0.5,
          unit: 'dollars',
          accept: ['$250', '250.00'],
          hints: [
            'Coinsurance alone would be 30% × $1,400.',
            '$420 is more than the $250 left, so the cap decides.',
          ],
          solution: 'Deductible met, so coinsurance: 30% × $1,400 = $420. That passes the $250 left before the cap, so the share is $250, and the plan pays $1,150.',
          after: 'If your sheet shows $420 here, the MIN with the cap is missing. Fix it now, before anyone relies on the page.',
        },
      },
      { say: 'Next, a real tool. If you have a plan, run the same service in your insurer’s cost estimator and set its answer beside yours.' },
      {
        say: 'Your numbers will rarely match exactly. The skill is explaining why.',
        board: {
          title: 'Why estimates differ',
          lines: [
            'The tool includes a fee yours left out, or the reverse',
            'Its accumulators are newer than the numbers you used',
            'A different place of service: hospital or imaging center',
            'Rates updated since you copied them',
          ],
        },
      },
      { say: 'Write each gap down with its likely reason. A gap you can explain is a finding. A gap you cannot explain is a bug to chase.' },
      {
        check: {
          ask: 'Your estimate for the MRI is $640 and the insurer’s tool says $735. Your sheet has no row for the radiologist. What is the likely reason?',
          replies: ['The insurer made a mistake', 'Your sheet is missing the radiologist’s professional fee', 'The hospital raised its price'],
          right: 1,
          why: 'A $95 gap, the size of a reading fee, with no professional row in your sheet, points to the missing fee. Add the row and compare again.',
        },
      },
      { say: 'If you have no plan, compare with Medicare’s fee schedule instead. A hospital rate far above it is a finding worth a line on your page.' },
      { say: 'Then a reader. Hand the sheet and a draft of your page to a friend or family member, and ask them to find what one patient would pay.' },
      { say: 'Do not help. Watch where they stop or guess. Each pause is a label to rewrite or a step to explain, not a failing of theirs.' },
      {
        say: 'Keep a short change log: what you tested, what you found, what you changed. It is also the best proof of your care in an interview.',
        board: {
          title: 'A change log entry',
          lines: [
            'Date: what was tested',
            'What was found, with the numbers',
            'What was changed, and the result after',
          ],
        },
      },
      { say: 'Last, check privacy once more. Nothing in the sheet or page should show a member ID, a real patient, or anyone’s bill but your own.' },
      {
        code: {
          title: 'Write your check-up log',
          kind: 'write',
          prompt: 'Write the change log for your project: the test cases you ran, how your estimate compared with a real tool, what a reader found, and what you changed.',
          starter: '',
          tests: [
            { name: 'Between 60 and 170 words', words: [60, 170] },
            { name: 'Mentions the test cases', uses: 'test', flags: 'i' },
            { name: 'Compares with a tool or estimator', uses: 'tool|estimator', flags: 'i' },
            { name: 'Mentions the reader', uses: 'reader|friend|sister|brother|mother|father|roommate|classmate', flags: 'i' },
            { name: 'Says what was changed or fixed', uses: 'chang|fix|added|rewr', flags: 'i' },
          ],
          hints: [
            'List the four test cases and say which ones passed the first time.',
            'Give your estimate and the tool’s, and the reason for the gap.',
            'Say what your reader stumbled on, and what you changed because of it.',
          ],
          solution: 'I ran four test cases. Three passed; the cap case showed $420 instead of $250, so I fixed the formula to take the smaller of the share and the out-of-pocket left. My estimate for the knee MRI at Hospital B was $640; the insurer’s estimator said $735. The $95 gap was the radiologist’s reading fee, so I added a professional fee row. My roommate tried the sheet and could not tell which cells to type in, so I colored the input cells yellow and added a line of instructions. I rechecked that no member ID appears anywhere.',
          review: 'It names the tests and the one that failed, explains the gap with the tool, reports what the reader found and what changed.',
          after: 'That log shows a real analyst at work: tested, compared, fixed, and honest about it.',
        },
      },
      {
        note: {
          prompt: 'Write the one improvement your reader’s trial led to, and why you would not have found it alone.',
          example: 'My reader could not find the input cells. I knew where they were, so I never saw the problem. Now they are yellow with a line of instructions.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time you finish it: the one-page guide, and how to tell this project to an employer.' },
    ],
    recap: [
      'Test the formula on cases with known answers: under the deductible, deductible met, cap hit, and zero.',
      'Compare with a real estimator. Explain each gap: a missing fee, newer accumulators, a different place or new rates.',
      'Let a reader try it without help. Each pause is a label to rewrite or a step to explain.',
      'Keep a change log of tests, findings and fixes, and check once more that nothing private is in it.',
    ],
    words: [
      { term: 'test case', means: 'an input whose right answer you know, used to check a formula' },
      { term: 'edge case', means: 'an input at a limit, such as zero or a cap, where formulas often break' },
      { term: 'variance', means: 'the gap between two numbers that should agree, such as two estimates' },
      { term: 'change log', means: 'a dated list of what was tested, found and changed' },
    ],
    homework: {
      deed: 'Project step 3: test the sheet, compare it, and have someone try it',
      how: '1. Run the four test cases from the board through your sheet and fix anything that fails.\n2. If you have a plan, run your service through your insurer’s cost estimator and write down the gap and its likely reason.\n3. Ask one person to find what a patient would pay using your sheet, without help, and note where they paused.\n4. Make at least one improvement and write a short change log in your project folder.',
      link: 'https://www.healthcare.gov/glossary/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'him304-16',
    title: 'Your project: finish it and show it',
    minutes: 13,
    goals: [
      'Turn the spreadsheet into a one-page guide a patient could use',
      'Name the project on a résumé and tell it in an interview',
      'Choose what to learn next in revenue cycle work',
    ],
    steps: [
      {
        say: 'Last lesson of the class. Today you finish your project, put it where people can see it, and learn to say what you did in one breath.',
        board: {
          title: 'HIM 304 · Lesson 16: Finish and show it',
          lines: [
            'The one-page guide',
            'A résumé line',
            'The interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'The one page has a reader: a patient deciding where to have a scan. Write for them, in plain words, numbers first.',
        board: {
          title: 'The one-page guide',
          lines: [
            'The service in plain words, and its code',
            'The price at each hospital, and the patient’s share',
            'What is included, and what bills separately',
            'Three questions to ask before booking',
            'Sources and dates, at the foot',
          ],
        },
      },
      { say: 'Lead with the finding, not the method. “The same knee MRI would cost you $735 at one hospital and $1,275 at another” is a sentence people remember.' },
      { say: 'Say plainly that it is an estimate, not a quote, and that the patient should confirm with the insurer and the hospital before booking.' },
      {
        check: {
          ask: 'Which opening line suits a patient reading your page?',
          replies: ['I used MIN and MAX formulas in a spreadsheet', 'The same knee MRI could cost you $735 at one hospital or $1,275 at another', 'Revenue cycle management is a complex field'],
          right: 1,
          why: 'It leads with what matters to the reader, in real numbers. How you built it belongs in your change log and your interview, not at the top of the page.',
        },
      },
      { say: 'Now the résumé. One line, with an action, the work and a number. Employers skim; a concrete result catches the eye.' },
      {
        say: 'Here is the shape, and one project told that way.',
        board: {
          title: 'A résumé line',
          lines: [
            'Action + what you built + the number it showed',
            'Built a patient cost estimator for knee MRI at two hospitals',
            'Found a $540 difference in patient share for one plan',
            'Tested on four edge cases; matched an insurer tool',
          ],
        },
      },
      { say: 'In an interview, tell it as a story in four parts: the situation, your task, what you did, and the result. People call that the STAR method.' },
      { say: 'Have one honest mistake ready. The missing radiologist fee, found by comparing with a real tool, is a better story than a project that went perfectly.' },
      {
        code: {
          title: 'Your project summary',
          kind: 'write',
          prompt: 'Write a short summary of your project for a portfolio or a cover letter: the situation, what you did, the result in numbers, and one thing you fixed along the way.',
          starter: '',
          tests: [
            { name: 'Between 70 and 170 words', words: [70, 170] },
            { name: 'Gives a result in dollars', uses: '\\$\\s?\\d', flags: 'i' },
            { name: 'Names the spreadsheet or estimate', uses: 'spreadsheet|estimat', flags: 'i' },
            { name: 'Mentions a fix or check', uses: 'fix|found|test|check|compar', flags: 'i' },
            { name: 'Written in the first person', uses: '\\bI\\b' },
          ],
          hints: [
            'Situation: why this matters to patients.',
            'Action: what you built and how you checked it.',
            'Result: the numbers, and one thing you fixed when a check failed.',
          ],
          solution: 'Patients rarely know what a scan will cost until the bill comes. I built a spreadsheet that estimates a patient’s share for a knee MRI, CPT 73721, at two local hospitals, using their posted negotiated rates and a sample plan’s deductible, coinsurance and out-of-pocket maximum. I tested the formula on four edge cases and compared it with an insurer’s online estimator; the comparison showed I had left out the radiologist’s reading fee, so I added it. The finished guide shows the same scan costing a patient $735 at one hospital and $1,275 at the other, with three questions to ask before booking.',
          review: 'It has the situation, the work, the check that caught a mistake and a result in dollars, in under 170 words.',
          after: 'Put that under the project’s name in your portfolio. It shows the whole cycle: plan, build, check, show.',
        },
      },
      {
        solve: {
          title: 'The number for your résumé',
          prompt: 'With $1,500 of deductible left, the patient pays the whole allowed amount. Hospital A: facility $1,180 plus reading $95. Hospital B: facility $640 plus reading $95. What is the difference in the patient’s share?',
          answer: 540,
          tolerance: 0.5,
          unit: 'dollars',
          accept: ['$540', '540.00'],
          hints: [
            'Add each hospital’s two bills: A is $1,275, B is $735.',
            '$1,275 − $735.',
          ],
          solution: 'A: $1,180 + $95 = $1,275. B: $640 + $95 = $735. Both are under the $1,500 deductible left, so the patient pays each in full. Difference: $1,275 − $735 = $540. The same reading fee at both cancels out.',
          after: 'One clear number, checked twice. That is what makes a résumé line believable.',
        },
      },
      {
        say: 'Then what next. Revenue cycle work has well-known credentials, each from a professional body.',
        board: {
          title: 'What to learn next',
          lines: [
            'CRCR: HFMA’s revenue cycle representative credential',
            'CPC: AAPC’s outpatient coding credential',
            'CCS or RHIT: AHIMA’s coding and records credentials',
            'Excel or Sheets beyond the basics: pivot tables',
          ],
        },
      },
      { say: 'Each has its own rules: some need an accredited program, some only an exam. Read the body’s own page before you plan a year around one.' },
      {
        check: {
          ask: 'An interviewer asks what went wrong in your project. What is the strongest answer?',
          replies: ['Nothing went wrong', 'I missed the reading fee; an insurer’s tool caught it, and I added it', 'The hospitals’ data was bad'],
          right: 1,
          why: 'It is honest and shows the habit employers want: you checked your work against something real, found the gap and fixed it.',
        },
      },
      { say: 'Entry jobs to search for: patient access representative, billing specialist, payment poster, denials specialist, charge capture analyst.' },
      {
        explain: {
          ask: 'Explain your project to someone who has never heard of the revenue cycle, in three or four sentences.',
          look: ['estimate', 'hospital', 'deductible', 'checked', 'patients'],
          model: 'I worked out what one scan would really cost a patient at two hospitals, using their posted prices and an insurance plan’s deductible and coinsurance. I checked my spreadsheet against cases I knew and an insurer’s tool, and fixed a missing fee. The same scan cost very different amounts. I wrote a one-page guide so patients know what to ask.',
        },
      },
      { pause: PAUSE },
      { say: 'That is HIM 304, and the series. You can follow a dollar from the front desk to the bank, and help a patient understand it. Well done.' },
    ],
    recap: [
      'The one-page guide leads with the finding in numbers, says what bills separately, and that it is an estimate.',
      'A résumé line is action, what you built and a number. Tell it in interviews as situation, task, action, result.',
      'An honest mistake found by checking is a strong part of the story.',
      'Next steps: credentials such as CRCR, CPC, CCS or RHIT, and stronger spreadsheet skills.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your finished work that you can show an employer' },
      { term: 'STAR method', means: 'telling a work story as situation, task, action and result' },
      { term: 'CRCR', means: 'Certified Revenue Cycle Representative, a credential from HFMA' },
      { term: 'CPC', means: 'Certified Professional Coder, a credential from AAPC' },
      { term: 'RHIT', means: 'Registered Health Information Technician, a credential from AHIMA' },
    ],
    homework: {
      deed: 'Project step 4: finish the one-page guide and write your résumé line',
      how: '1. Write the one-page guide from your sheet: the service and code, the prices and the patient’s share at each hospital, what bills separately, three questions to ask, and your sources with dates.\n2. Save it as a PDF in your project folder with the spreadsheet and the change log.\n3. Write one résumé line and a four-part STAR story about the project.\n4. Show the page to one person who might use it, and note one thing they will ask before their next scan.',
      link: 'https://www.hfma.org',
    },
  },
];

export const EXAM = [
  {
    ask: 'A patient’s plan requires prior authorization for a scheduled CT scan. No one got it before the scan. What is the most likely outcome?',
    replies: ['The claim is paid in full', 'The patient is refunded the full price', 'The claim is denied for no authorization', 'The payer adds the authorization itself'],
    right: 2,
    why: 'Payers that require approval in advance usually deny without it, even when the scan was right for the patient. Reason 197 is how that denial is often coded.',
  },
  {
    ask: 'An in-network hospital charges $3,000 and the plan’s allowed amount is $1,800. How much is written off as a contractual adjustment?',
    replies: ['$1,200', '$1,800', '$3,000', '$4,800'],
    right: 0,
    why: 'Contractual adjustment = charge minus allowed amount = $3,000 − $1,800 = $1,200. The hospital accepts the allowed amount as payment in full.',
  },
  {
    ask: 'A sample fee schedule gives a service 5.0 total RVUs. The conversion factor is $32. What does the payer pay?',
    replies: ['$6.40', '$27', '$37', '$160'],
    right: 3,
    why: 'Payment = total RVUs × conversion factor = 5.0 × $32 = $160. Dividing would give $6.40, which is nothing like a payment.',
  },
  {
    ask: 'A DRG has a relative weight of 2.0 and the hospital’s base rate is $5,500. What is the approximate payment?',
    replies: ['$2,750', '$11,000', '$7,500', '$5,500'],
    right: 1,
    why: 'Payment ≈ weight × base rate = 2.0 × $5,500 = $11,000. A weight of 1.0 would be the average case, paid at the base rate.',
  },
  {
    ask: 'What can legitimately move a pneumonia stay from DRG 195 to the higher-paying DRG 193?',
    replies: ['The coder choosing the heavier DRG', 'Adding a code that nobody treated', 'A major complication documented by the provider and treated', 'A longer length of stay alone'],
    right: 2,
    why: 'DRG 193 is pneumonia with an MCC. It applies when the provider documents a real major complication and it was treated. Length of stay does not decide it.',
  },
  {
    ask: 'A remittance line reads PR-3, $40. What does it say?',
    replies: ['The patient owes a $40 copay', 'The hospital writes off $40', 'The claim was denied as a duplicate', 'The payer is recouping $40'],
    right: 0,
    why: 'PR is patient responsibility, and reason 3 is copay. CO is the group used for provider write-offs.',
  },
  {
    ask: 'A claim is bounced by the clearinghouse before it reaches the payer, because a required field is blank. What is the right step?',
    replies: ['File a first-level appeal', 'Fill in the field and resubmit', 'Write the claim off', 'Bill the patient'],
    right: 1,
    why: 'This is a rejection, not a denial. The payer never decided on the claim. Correct the error and send it again.',
  },
  {
    ask: 'A $1,800 claim is denied. 50% of appeals of this kind succeed, and an appeal costs $50 of staff time. What is the expected net gain from appealing?',
    replies: ['$900', '$950', '$1,750', '$850'],
    right: 3,
    why: 'Expected net gain = 0.50 × $1,800 − $50 = $900 − $50 = $850. The $900 forgets the cost of the appeal.',
  },
  {
    ask: 'A hospital’s own review finds that Medicare overpaid it $20,000. What should it do?',
    replies: ['Report and return it within the required time', 'Keep it, since the payer made the mistake', 'Spend it on the department that earned it', 'Wait to see if the payer notices'],
    right: 0,
    why: 'Keeping money you know is not yours is a False Claims Act risk. The hospital should report and return the overpayment, generally within 60 days of identifying it.',
  },
  {
    ask: 'Which of these is a compliance problem?',
    replies: ['Reconciling the day’s charges against orders', 'Running a scrubber before sending claims', 'Billing the steps of a procedure separately when one code covers it all', 'Training staff on documentation'],
    right: 2,
    why: 'Billing the parts of a bundled procedure separately is unbundling, and it inflates payment. The other three are the work of keeping billing honest.',
  },
  {
    ask: 'Deductible met, coinsurance 20%, and $500 left before the out-of-pocket maximum. The allowed amount is $4,000. What does the patient owe?',
    replies: ['$800', '$500', '$4,000', '$0'],
    right: 1,
    why: 'Coinsurance would be 20% × $4,000 = $800, but only $500 is left before the cap, so the patient owes $500 and the plan pays $3,500.',
  },
  {
    ask: 'A remittance line shows charge $900, paid $410, CO-45 $380 and PR-2 $110. The contract’s expected amount is $560. What do you find?',
    replies: ['The line does not balance', 'It is paid exactly right', 'It is overpaid by $40', 'It balances but is underpaid by $40'],
    right: 3,
    why: '$410 + $380 + $110 = $900, so it balances. But allowed = paid + patient share = $520, against $560 expected: an underpayment of $40 to request.',
  },
  {
    ask: 'A provider wrote only “CHF.” The chart shows a low ejection fraction and IV diuretics. Which query is compliant?',
    replies: ['One listing the signs and asking type and acuity, with other and undetermined as options', 'One asking the provider to write acute on chronic systolic heart failure', 'One explaining that a more specific diagnosis would raise the DRG', 'No query: the coder picks the code from the signs'],
    right: 0,
    why: 'A compliant query shows the clinical signs and offers fair choices without leading. It never names one answer or mentions payment, and coders never diagnose from signs.',
  },
  {
    ask: 'Your denial queue holds a $5,000 claim with 60 days left to appeal and a $700 claim with 3 days left. Both are strong. Which do you send first?',
    replies: ['The $5,000 claim, for its value', 'Neither until the month ends', 'The $700 claim, before its deadline passes', 'Write both off'],
    right: 2,
    why: 'A missed deadline turns a winnable claim into nothing. Send the $700 appeal today; the larger one still has weeks for your best work.',
  },
  {
    ask: 'A child is on both parents’ job plans. Dad’s birthday is in January, Mom’s in June. Under the usual birthday rule, which plan pays first?',
    replies: ['Mom’s, because she is older', 'The plan with the lower deductible', 'Medicaid, if the child qualifies', 'Dad’s, because his birthday comes first in the year'],
    right: 3,
    why: 'The birthday rule makes primary the plan of the parent whose birthday, by month and day, comes first in the year. Medicaid always pays last.',
  },
  {
    ask: 'Total A/R is $3.0 million and gross charges over the last 90 days were $7.2 million. What is days in A/R, rounded?',
    replies: ['24 days', '38 days', '42 days', '90 days'],
    right: 1,
    why: 'Average daily charges = $7.2 million ÷ 90 = $80,000. Days in A/R = $3,000,000 ÷ $80,000 = 37.5, about 38 days.',
  },
  {
    ask: 'An internal audit reviews 40 randomly chosen claims and finds 6 with errors. What is the claim error rate?',
    replies: ['15%', '6%', '40%', '85%'],
    right: 0,
    why: 'Claim error rate = claims with errors ÷ claims reviewed = 6 ÷ 40 = 15%. Coding accuracy is then 85%, below the 95% many teams aim for.',
  },
  {
    ask: 'An uninsured patient got a good-faith estimate of $2,000 from one hospital. The bill is $2,500. What does the No Surprises Act allow?',
    replies: ['Nothing, estimates are never binding', 'Only a lawsuit', 'She may use the federal dispute process, as the bill is $400 or more over', 'The hospital must cancel the bill'],
    right: 2,
    why: 'When a bill from one provider is at least $400 above its good-faith estimate, an uninsured or self-pay patient may start the patient-provider dispute process, generally within 120 days.',
  },
  {
    ask: 'A patient’s parent calls about a correct bill she cannot afford and asks for $500 off. What is the best response?',
    replies: ['Take $500 off to keep her happy', 'Explain the bill, then offer a payment plan and a financial assistance screening', 'Send the account to collections at once', 'Tell her to call her insurer'],
    right: 1,
    why: 'Discounts must follow written policy applied to everyone alike. A payment plan and a screening for the financial assistance policy are real help she may qualify for.',
  },
  {
    ask: 'Your estimate spreadsheet says $640 for a scan, and the insurer’s estimator says $735. Your sheet has no row for the radiologist. What is the likely cause?',
    replies: ['The insurer’s tool is wrong', 'The hospital changed its price today', 'The coinsurance was entered as 20 instead of 0.2', 'The sheet leaves out the radiologist’s separate reading fee'],
    right: 3,
    why: 'Imaging often brings two bills: the facility and the radiologist who reads it. A gap the size of a reading fee, with no professional row, points to the missing fee.',
  },
];
