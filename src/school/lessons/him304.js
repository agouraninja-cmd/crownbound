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
];
