// HCA 303 — Health Law & Ethics. Professor Chidinma Ezeigwe, the Stewardship
// Room in the Commonweal Hall at Heartsease (stations: the demonstration table,
// the whiteboard wall; Winston the hospital controller). The manager's view of
// the law: negligence and malpractice (the four elements, vicarious liability,
// res ipsa loquitur, incident reports, disclosure, risk management); the
// Anti-Kickback Statute and the Stark Law; compliance programs, the False
// Claims Act and EMTALA; and ethics committees and a method for hard cases
// (the four topics). United States law and practice, as it is today; where
// states differ the lessons say so. It builds on HSCI 102's first look at the
// four principles and at negligence. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'hca303-1',
    title: 'Negligence, malpractice and risk management',
    minutes: 13,
    goals: [
      'Apply the four elements of negligence to a case, one at a time',
      'Say when a hospital is liable for what its staff and doctors do',
      'Name the habits that lower risk: reports, honest records, disclosure',
    ],
    steps: [
      {
        say: 'Welcome to the Stewardship Room, and to HCA 303. You met negligence in HSCI 102. Today you see it from the manager’s chair.',
        board: {
          title: 'HCA 303 · Lesson 1: Negligence and Risk',
          lines: [
            'The four elements a patient must prove',
            'When the hospital pays for someone else’s mistake',
            'Incident reports, honest records, disclosure',
            'Risk management: fewer injuries, fewer lawsuits',
          ],
        },
      },
      { say: 'A hurt patient who sues usually names the clinician and the hospital. A manager has two jobs: understand the case, and prevent it.' },
      {
        say: 'Here is what the patient must prove. All four. If one fails, the case fails.',
        board: {
          title: 'Negligence: four elements',
          lines: [
            'DUTY: a care relationship exists',
            'BREACH: care fell below the standard of care',
            'CAUSATION: the breach caused the harm',
            'DAMAGES: real harm, countable in money',
            'Proved by a preponderance: more likely than not',
          ],
        },
      },
      { say: 'The standard of care is what a reasonably careful clinician in that field would do in the same situation. Not the best one. Not a perfect one.' },
      { say: 'In most states a patient needs an expert witness to say where that line is. An expert can say a bad outcome was still good care.' },
      { say: 'Causation has two halves. First: but for the breach, would the harm have happened? Second: was the harm a foreseeable result?' },
      {
        check: {
          ask: 'A clinic skips a standard test. Experts agree the test would have found nothing, and treatment would have been identical. Which element fails?',
          replies: ['Duty', 'Breach', 'Causation', 'Damages'],
          right: 2,
          why: 'The skipped test may be a breach, but nothing changed because of it. No “but for” link between breach and harm means no negligence claim.',
        },
      },
      {
        lab: {
          title: 'Four boxes for one fall',
          at: 1,
          intro: 'Come to the whiteboard wall. Winston has a real kind of case drawn on it. We will test the four boxes, one at a time.',
          steps: [
            {
              do: 'Box one: duty',
              see: 'Mrs. Hale, 81, was admitted to the unit for pneumonia and assigned to one nurse. A hospital patient is owed care, so duty is easy here.',
            },
            {
              do: 'Box two: breach',
              ask: 'Mrs. Hale pressed her call light. Nobody came for 40 minutes. Unit policy says five. Is this likely a breach?',
              replies: ['Probably yes: a careful nurse would answer or send help', 'No: the nurse was busy', 'Only if Mrs. Hale had died'],
              right: 0,
              why: 'Being busy explains a delay; it does not remove the duty. A policy is evidence of the standard, and an expert would weigh it. Death is not needed for breach.',
            },
            {
              do: 'Box three: causation',
              ask: 'She got up alone to reach the bathroom and fell. Which question tests causation?',
              replies: ['Was the nurse tired that day?', 'But for the 40-minute wait, would she have fallen?', 'Does the hospital have a fall policy?'],
              right: 1,
              why: 'Causation asks whether the breach actually led to the harm. If she got up only because no one came, the “but for” link is strong.',
            },
            {
              do: 'Box four: damages',
              see: 'A broken hip: surgery, rehab, weeks of lost independence. Bills are economic damages. Pain and lost independence are non-economic. Some states cap that second kind. Check your state.',
            },
            {
              do: 'Ask what a manager does',
              ask: 'Which response goes after the root of the problem?',
              replies: ['Fire the nurse', 'Review staffing and how call lights are answered', 'Remove the call lights'],
              right: 1,
              why: 'One nurse with too many patients will repeat this. Look at the system: staffing, call light alerts, rounding. Blame alone leaves the cause in place.',
            },
          ],
          record: 'In your own words: why is “the nurse was busy” not a defense to the breach box?',
          after: 'That is how a lawyer reads a chart, and how a risk manager reads it first. All four boxes must hold.',
        },
      },
      {
        say: 'Now the question a hospital cares about most: who pays? Often the hospital does, even though it did not touch the patient.',
        board: {
          title: 'Who can be liable',
          lines: [
            'The clinician: for his or her own negligence',
            'The employer: respondeat superior — “let the master answer”',
            'The hospital itself: careless hiring, credentialing, staffing',
            'Contractors: often not the hospital’s, but see “apparent agency”',
          ],
        },
      },
      { say: 'Respondeat superior means an employer is liable for an employee’s negligence done within the job. A hospital answers for its nurses.' },
      { say: 'The hospital can also be directly negligent: giving privileges to a doctor it never checked, or running a unit with unsafe staffing.' },
      { say: 'Doctors are often contractors. But a patient in the ER may reasonably think the doctor is the hospital’s. Many states then hold the hospital liable.' },
      {
        check: {
          ask: 'A nurse employed by the hospital gives the wrong dose on shift and a patient is harmed. Besides the nurse, who can the patient usually sue?',
          replies: ['No one else', 'The hospital, as her employer', 'Only the nurse’s family', 'Only the pharmacy supplier'],
          right: 1,
          why: 'Respondeat superior: the employer answers for an employee’s negligence within the scope of the job. The hospital is the usual deep pocket.',
        },
      },
      { say: 'One more rule. Sometimes harm is so unlikely without a mistake that a jury may infer one. Res ipsa loquitur: “the thing speaks for itself.”' },
      {
        say: 'A surgical sponge found in a patient’s abdomen is the classic case. Surgery should not leave one. Now, how a hospital lowers its risk.',
        board: {
          title: 'Risk management habits',
          lines: [
            'Incident report: facts only, to risk management',
            'Never in the chart: do not note “incident report filed”',
            'Never alter a record. A late entry is dated and labeled',
            'Report near misses: the flaw is free to fix',
            'Tell the patient the truth early, with an apology',
          ],
        },
      },
      { say: 'An incident report is a plain, factual account sent to the risk office. Keep it out of the medical record, so its protections are not weakened.' },
      { say: 'Protections for these reviews differ by state, and federal law shields work product reported to a patient safety organization. Know yours.' },
      { say: 'Never change a record after the fact. A late entry must say it is late, with the date and time. An altered chart can sink a defensible case.' },
      { say: 'Disclosure: tell a harmed patient what happened and what comes next. Many states have apology laws limiting how sympathy can be used in court.' },
      {
        check: {
          ask: 'A nurse realizes she charted a dose at the wrong time yesterday. What is the right fix?',
          replies: ['Overwrite the old entry quietly', 'Tear out the page and rewrite it', 'Ask a coworker to change it', 'Add a labeled late entry with today’s date and time'],
          right: 3,
          why: 'A correction is added and labeled; the original stays readable. Hidden changes look like a cover-up, and juries treat them that way.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the four elements in your own words, then name which one you think is hardest for a patient to prove.',
          example: 'Duty, breach, causation, damages. Causation can be hard, because the patient was already sick.',
        },
      },
      { say: 'Next time: the two federal laws that decide when a hospital’s relationships with doctors become a crime.' },
    ],
    recap: [
      'Negligence: duty, breach of the standard of care, causation, damages. The patient must prove all four.',
      'A hospital answers for its employees (respondeat superior) and for its own choices in hiring, credentialing and staffing.',
      'Res ipsa loquitur: some harm, like a sponge left behind, suggests a mistake on its face.',
      'Report incidents and near misses, never alter a record, and disclose harm honestly. Rules vary by state.',
    ],
    words: [
      { term: 'standard of care', means: 'what a reasonably careful clinician would do in the same situation' },
      { term: 'causation', means: 'the link showing the breach actually led to the harm' },
      { term: 'respondeat superior', means: 'an employer is liable for an employee’s negligence within the job' },
      { term: 'res ipsa loquitur', means: '“the thing speaks for itself”: the harm itself suggests negligence' },
      { term: 'incident report', means: 'a factual internal report of an event or near miss, sent to risk management' },
      { term: 'near miss', means: 'an error caught before it reaches the patient' },
      { term: 'disclosure', means: 'telling a patient honestly about an error or harm' },
      { term: 'statute of limitations', means: 'the deadline for filing a lawsuit; it varies by state' },
    ],
    homework: {
      deed: 'Look up your state’s deadline for a medical malpractice lawsuit',
      how: 'Search “[your state] medical malpractice statute of limitations” on a state legislature or bar association page, not a law firm ad. Write down the deadline, whether the clock starts at injury or discovery, and whether the state caps non-economic damages.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'hca303-2',
    title: 'Fraud and abuse: Anti-Kickback and Stark laws',
    minutes: 13,
    goals: [
      'Describe what the Anti-Kickback Statute forbids and who can break it',
      'Describe the Stark Law: who, what and why intent does not matter',
      'Tell which law an arrangement raises, and spot a fair market value problem',
    ],
    steps: [
      {
        say: 'Hospitals and doctors work together all day. Two federal laws decide when that teamwork becomes a crime or a penalty. You must know both.',
        board: {
          title: 'HCA 303 · Lesson 2: Fraud and Abuse',
          lines: [
            'Fraud, abuse and why referrals are special',
            'Anti-Kickback Statute: no pay for referrals',
            'Stark Law: no self-referral for certain services',
            'Safe harbors, exceptions, fair market value',
          ],
        },
      },
      { say: 'Fraud is deliberate deception to get paid. Abuse is practice that wastes money without clear intent to cheat. These laws go after both.' },
      { say: 'Why referrals? A doctor decides which lab, imaging center or home health agency a patient uses. If money rides on that choice, advice can bend.' },
      {
        say: 'First the Anti-Kickback Statute. It is a criminal law, and it is about intent.',
        board: {
          title: 'Anti-Kickback Statute',
          lines: [
            'No one may knowingly and willfully offer, pay, ask or take',
            'anything of value to induce or reward referrals',
            'of items or services paid by a federal health program',
            'Felony: up to 10 years and $100,000 a violation',
            'Both the payer and the receiver can be guilty',
          ],
        },
      },
      { say: 'Federal health programs means Medicare, Medicaid and the like. “Anything of value” is broad: cash, gifts, free staff, a lease far below market rent.' },
      { say: 'In many courts it is enough if one purpose of a payment is to induce referrals. A real service does not wash a bad purpose clean.' },
      { say: 'Regulations list safe harbors: arrangements protected if you meet every condition. Bona fide employees and fair market value deals are examples.' },
      {
        check: {
          ask: 'A lab pays a clinic $20 for each Medicare patient the clinic sends. The invoice calls it a “processing fee.” What is the problem?',
          replies: ['Nothing: it is in writing', 'It is payment for referrals, and the label does not matter', 'Only the lab broke the law', 'Only the clinic broke the law'],
          right: 1,
          why: 'Substance beats the label. A payment per referral of federal program patients is what the Anti-Kickback Statute targets, and both sides risk liability.',
        },
      },
      {
        say: 'Now Stark, named for the congressman who wrote it. It is a civil law with no intent requirement, and that makes it unforgiving.',
        board: {
          title: 'The Stark Law',
          lines: [
            'A physician may not refer Medicare patients for',
            '“designated health services” (DHS) to an entity with which',
            'the doctor or an immediate family member has a',
            'financial relationship — unless an exception fits',
            'The entity may not bill. No intent needed.',
          ],
        },
      },
      { say: 'A financial relationship is ownership, or a pay arrangement of any kind: salary, rent, a consulting deal. Immediate family counts.' },
      { say: 'DHS includes lab tests, imaging like MRI and CT, physical therapy, durable equipment, home health, outpatient drugs, and hospital services.' },
      { say: 'Penalties include refunding payments, civil fines, and exclusion from federal programs. Exclusion can end a hospital or a career.' },
      {
        say: 'Put them side by side. Most mistakes come from mixing them up.',
        board: {
          title: 'Anti-Kickback vs. Stark',
          lines: [
            'WHO: anyone  |  Stark: physicians (and family)',
            'WHAT: any federal program item  |  Stark: DHS, Medicare',
            'INTENT: knowing and willful  |  Stark: none needed',
            'LAW: criminal and civil  |  Stark: civil',
            'SHIELD: safe harbors  |  Stark: exceptions',
          ],
        },
      },
      { say: 'Both ask the same thing of a deal: is the money for real work at a fair price, not for sending patients? That is fair market value.' },
      { say: 'Fair market value is what informed parties would pay in an arm’s-length deal, ignoring the volume or value of referrals. Get it in writing.' },
      {
        lab: {
          title: 'Four contracts on the wall',
          at: 1,
          intro: 'Come to the whiteboard wall. Winston has a stack of contracts for review. Which law does each one raise? Think before you read his note.',
          steps: [
            {
              do: 'Read contract one',
              ask: 'Dr. Lee owns 25% of an imaging center and refers Medicare patients there for MRIs. No exception fits. What is the first problem?',
              replies: ['Stark: a self-referral for a designated service', 'HIPAA privacy', 'Nothing: she is a real doctor'],
              right: 0,
              why: 'Ownership is a financial relationship and MRI is DHS. Stark applies with no proof of intent. The Anti-Kickback Statute could apply too if intent shows.',
            },
            {
              do: 'Read contract two',
              ask: 'A home health agency pays a clinic’s referral coordinator, not a doctor, $50 per Medicare patient sent. Which law is the main risk?',
              replies: ['Stark', 'Neither: she is not a doctor', 'Anti-Kickback: pay for referrals, doctor or not'],
              right: 2,
              why: 'Stark covers physician referrals. The Anti-Kickback Statute covers anyone who pays or takes anything of value for referrals, and a per-patient fee is its core case.',
            },
            {
              do: 'Read contract three',
              ask: 'The hospital employs Dr. Park under a written salary at fair market value, not tied to referrals. How does that look?',
              replies: ['Always illegal', 'Fine: a bona fide employment arrangement fits an exception', 'Illegal unless she refers nobody'],
              right: 1,
              why: 'Employment for real work, at fair market pay, set in writing and not tied to referrals, fits the employment exception and safe harbor. Hospitals may employ doctors.',
            },
            {
              do: 'Read contract four',
              see: 'A hospital rents a physician’s spare office for twice the going rate “to keep her happy.” Winston circles the rent in red: far above fair market value.',
            },
            {
              do: 'Name the red flag',
              ask: 'Why is the rent a problem?',
              replies: ['Leases are never allowed', 'Rent above market value can be disguised payment for referrals', 'It is in writing'],
              right: 1,
              why: 'Anything over fair market value is value given for something else, and referrals are the usual suspect. A manager checks rent, salaries and fees against market.',
            },
          ],
          record: 'In your own words: how would you tell Stark and the Anti-Kickback Statute apart in one breath?',
          after: 'You just did what a hospital’s compliance office does on every physician deal: who, what, intent, and is the price fair.',
        },
      },
      {
        check: {
          ask: 'A hospital asks whether a deal needs to show anyone intended to induce referrals before it violates Stark. What is the answer?',
          replies: ['Yes, intent is required, as with the Anti-Kickback Statute', 'No: Stark liability does not depend on intent', 'Only for hospitals', 'Only if money was exchanged'],
          right: 1,
          why: 'Stark is strict liability. A prohibited referral with a financial relationship and no exception is a violation, even if everyone meant well.',
        },
      },
      { say: 'Many states have their own versions that cover private insurance too. Your state may reach where the federal laws stop.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the three questions you would ask about any deal between a hospital and a physician before signing it.',
          example: 'Is the work real? Is the price fair market value? Does anything depend on how many patients are sent?',
        },
      },
      { say: 'Next time: how a hospital builds a program to catch these problems, the law behind whistleblowers, and the ER’s special duty.' },
    ],
    recap: [
      'The Anti-Kickback Statute is a criminal law against knowingly and willfully paying or taking anything of value for federal program referrals.',
      'Stark bars a doctor’s Medicare referrals for designated services to an entity the doctor or family has a financial tie to, unless an exception fits.',
      'Stark needs no intent. The Anti-Kickback Statute does.',
      'Safe harbors and exceptions protect deals at fair market value for real work, in writing, not tied to referrals.',
    ],
    words: [
      { term: 'kickback', means: 'anything of value given or taken to induce or reward referrals' },
      { term: 'safe harbor', means: 'a rule that protects an arrangement from the Anti-Kickback Statute if all conditions are met' },
      { term: 'Stark Law', means: 'the federal ban on certain physician self-referrals of Medicare patients' },
      { term: 'designated health services', means: 'DHS: lab, imaging, therapy, equipment, home health, drugs and hospital services under Stark' },
      { term: 'referral', means: 'a doctor sending a patient to another provider or service' },
      { term: 'fair market value', means: 'the price informed, unrelated parties would pay, ignoring referrals' },
      { term: 'exclusion', means: 'being barred from participating in federal health programs' },
    ],
    homework: {
      deed: 'Read one real kickback or Stark settlement and summarize it',
      how: 'Open the HHS Office of Inspector General’s enforcement actions page and choose one Anti-Kickback or Stark case. Write four lines: who was involved, what the arrangement was, which law, and what the penalty was.',
      link: 'https://oig.hhs.gov/fraud/enforcement/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'hca303-3',
    title: 'Compliance programs, False Claims Act, EMTALA',
    minutes: 14,
    goals: [
      'List the seven elements of an effective compliance program',
      'Explain the False Claims Act, its treble damages and its whistleblowers',
      'Say what a hospital with an emergency department owes under EMTALA',
    ],
    steps: [
      {
        say: 'You know the rules. Now: how does a hospital make sure thousands of employees follow them? That is a compliance program.',
        board: {
          title: 'HCA 303 · Lesson 3: Compliance and Duties',
          lines: [
            'Seven elements of an effective compliance program',
            'The False Claims Act and whistleblowers',
            'EMTALA: the duty to every patient at the ER door',
          ],
        },
      },
      { say: 'A compliance program does not promise no mistakes. It shows that the hospital looked for them, fixed them, and tried to prevent them.' },
      {
        say: 'Federal guidance from the Office of Inspector General lays out seven elements. Learn them as a checklist.',
        board: {
          title: 'Seven elements',
          lines: [
            '1 Code of conduct, policies and procedures',
            '2 Compliance officer and committee',
            '3 Training and education  ·  4 A hotline',
            '5 Auditing and monitoring',
            '6 Fair discipline  ·  7 Quick corrective action',
          ],
        },
      },
      { say: 'The compliance officer should have real independence, reporting to the CEO and the board, not buried under the CFO or the general counsel.' },
      { say: 'The hotline must let staff report without fear. Anonymous reports help. Punishing a person who reports in good faith is itself unlawful.' },
      { say: 'Monitoring includes screening staff each month against the federal exclusion list. Billing for an excluded person’s work can make claims unpayable.' },
      {
        check: {
          ask: 'A hospital samples 30 outpatient bills a month and compares the codes to the chart. Which element is this?',
          replies: ['Training', 'The hotline', 'Auditing and monitoring', 'Discipline'],
          right: 2,
          why: 'Checking a sample against the record to find errors before outsiders do is auditing and monitoring. Training teaches; audits check.',
        },
      },
      {
        say: 'Now the law with the biggest teeth. The False Claims Act covers anyone who knowingly submits a false claim to the government.',
        board: {
          title: 'False Claims Act',
          lines: [
            '“Knowingly”: knows, ignores on purpose, or is reckless',
            'No intent to cheat needed',
            'Damages are TRIPLED, plus a penalty per claim',
            'Whistleblower (qui tam) sues for the government',
            'The whistleblower may get 15–30% of what is recovered',
          ],
        },
      },
      { say: 'False claims in health care: care never given, upcoding to a higher-paying code, unnecessary care, or claims tainted by a kickback.' },
      { say: 'Keeping an overpayment counts too. Once a hospital identifies money it was overpaid, it generally must report and return it within 60 days.' },
      { say: 'A qui tam suit is filed under seal. The government investigates, then decides whether to step in. The whistleblower is protected from retaliation.' },
      {
        solve: {
          title: 'Triple damages',
          prompt: 'A hospital knowingly billed Medicare for 30 claims. Each was paid $2,000 more than it should have been. Under the False Claims Act, damages are tripled. Ignore the per-claim penalty. What is the damages figure?',
          answer: 180000,
          unit: 'dollars',
          accept: ['$180,000', '180,000'],
          hints: [
            'Find the government’s actual loss first: 30 claims times $2,000.',
            'The loss is $60,000. Triple it.',
          ],
          solution: 'Actual damages: 30 × $2,000 = $60,000. The False Claims Act triples that: 3 × $60,000 = $180,000. A penalty for each claim, adjusted every year for inflation, comes on top.',
          after: 'That is why a small billing habit can become a ruinous case. Most hospitals settle, and many cases start with a whistleblower.',
        },
      },
      {
        check: {
          ask: 'A billing manager ignores three warnings that a code is wrong and keeps using it. Is that “knowingly” under the False Claims Act?',
          replies: ['No: she meant no harm', 'No: only deliberate lies count', 'Yes, deliberately ignoring or reckless disregard counts', 'Only if she personally profited'],
          right: 2,
          why: 'The law covers actual knowledge, deliberate ignorance and reckless disregard. No specific intent to defraud is required. Warnings ignored are strong evidence.',
        },
      },
      {
        say: 'The last law is about patients, not payments. EMTALA, passed in 1986, is the Emergency Medical Treatment and Labor Act.',
        board: {
          title: 'EMTALA',
          lines: [
            'Applies to Medicare hospitals with an emergency department',
            'Anyone who comes and asks for care gets a screening exam',
            'If an emergency condition exists: stabilize, or transfer',
            'Ability to pay may not delay screening or treatment',
            'Includes active labor',
          ],
        },
      },
      { say: 'The screening exam looks for an emergency medical condition, and it must be the same exam any patient with those symptoms would get.' },
      { say: 'Stabilize means treat as far as the hospital can. If it lacks the capability, it may transfer, with strict steps and a willing receiving hospital.' },
      { say: 'Penalties: fines on the hospital and doctors, and the hospital can lose Medicare. A harmed patient may also sue the hospital.' },
      {
        lab: {
          title: 'A patient at the ER desk',
          at: 0,
          intro: 'Come to the demonstration table. We will walk a patient through the emergency desk, and see where a hospital goes wrong.',
          steps: [
            {
              do: 'Greet Mr. Diaz',
              see: 'He is gray and sweating, with a hand on his chest. The desk clerk says, “Insurance card, please, before the nurse sees you.”',
            },
            {
              do: 'Stop and ask',
              ask: 'What does EMTALA require first?',
              replies: ['A screening exam, whatever his insurance', 'Proof of insurance', 'A call to his regular doctor'],
              right: 0,
              why: 'Anyone who comes to the ER and asks for care gets a medical screening exam. Questions about payment cannot delay it.',
            },
            {
              do: 'Run the screening',
              see: 'The ECG shows signs of a heart attack. An emergency medical condition exists. The hospital must now stabilize him within its capability.',
            },
            {
              do: 'Check the cath lab',
              ask: 'This hospital has no cath lab. A bigger hospital 20 miles away accepts him. What is the right move?',
              replies: ['Send him in a taxi right away', 'Stabilize, then an appropriate transfer with records and qualified transport', 'Ask if he can pay before deciding'],
              right: 1,
              why: 'The hospital treats as far as it can, then transfers properly: a physician’s certification, the receiving hospital’s agreement, records sent, qualified staff and equipment.',
            },
            {
              do: 'Fix the desk',
              see: 'The manager’s fix: registration waits until screening has begun, a script for the desk, training, and a log of near misses for the compliance team.',
            },
          ],
          record: 'In your own words: why must registration wait until after the screening exam has begun?',
          after: 'That is EMTALA in one case: screen, stabilize, transfer safely. Every ER desk should know it by heart.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: what is the False Claims Act, and why do whistleblowers matter to it?',
          look: ['false claim', 'government', 'triple', 'whistleblower'],
          model: 'It makes it illegal to knowingly submit false claims to the government. Damages are tripled plus a penalty per claim. A whistleblower can sue for the government and share in what is recovered, which is how many frauds come to light.',
        },
      },
      { say: 'Next time: what to do when the law is silent and the people involved disagree: ethics committees and hard cases.' },
    ],
    recap: [
      'Seven elements: policies, an independent compliance officer, training, a hotline, auditing, discipline and quick corrective action.',
      'The False Claims Act reaches knowing, deliberately ignorant or reckless false claims, triples damages and rewards whistleblowers.',
      'Hospitals must report and return identified overpayments, generally within 60 days.',
      'EMTALA: every person who asks gets a screening exam, then stabilization or a proper transfer, whatever he can pay.',
    ],
    words: [
      { term: 'compliance program', means: 'a system of policies, training and checks that helps an organization follow the law' },
      { term: 'False Claims Act', means: 'the federal law against knowingly submitting false claims for government payment' },
      { term: 'qui tam', means: 'a lawsuit a private whistleblower brings on the government’s behalf' },
      { term: 'upcoding', means: 'billing a higher-paying code than the care given' },
      { term: 'overpayment', means: 'money received that the provider was not entitled to; it must be returned' },
      { term: 'EMTALA', means: 'the federal law requiring ER screening and stabilization for anyone who comes' },
      { term: 'medical screening exam', means: 'the exam that decides whether an emergency condition exists' },
      { term: 'stabilize', means: 'treat an emergency condition so the patient will not worsen during transfer' },
    ],
    homework: {
      deed: 'Grade a hospital’s code of conduct against the seven elements',
      how: 'Find a hospital’s public code of conduct or compliance page. For each of the seven elements, mark found, partly, or not visible. Write two sentences on what is strongest and what you would ask the compliance officer about.',
      link: 'https://oig.hhs.gov/compliance/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'hca303-4',
    title: 'Ethics committees and hard cases',
    minutes: 14,
    goals: [
      'Say what a hospital ethics committee does, and what it does not',
      'Work a hard case with the four topics: indications, preferences, quality of life, context',
      'Write a short recommendation that names the patient’s own wishes',
    ],
    steps: [
      {
        say: 'You’ve met rules that say what you must do. Today is for what the rules leave open, when good people disagree at a bedside.',
        board: {
          title: 'HCA 303 · Lesson 4: Hard Cases',
          lines: [
            'Law is a floor; ethics asks what we ought to do',
            'The ethics committee: who, what and limits',
            'The four topics method',
            'A recommendation, in writing',
          ],
        },
      },
      { say: 'Law, ethics and risk management overlap but are different. The law says what you may not do. Ethics asks what is right. Risk asks what could go wrong.' },
      { say: 'A hospital ethics committee advises on hard cases, helps write policy and teaches staff. Accreditors expect hospitals to have such a process.' },
      { say: 'It is a team: doctors, nurses, social work, a chaplain, an administrator, often a lawyer and a community member. Its advice is not binding.' },
      { say: 'Anyone can ask for a consult: the patient, family or any staff member. A manager keeps it easy to reach and fair, not a tool for the lawyers.' },
      {
        say: 'Committees need a method, or the loudest voice wins. A widely taught one has four topics.',
        board: {
          title: 'The four topics',
          lines: [
            'MEDICAL INDICATIONS: diagnosis, prognosis, goals of care',
            'PATIENT PREFERENCES: capacity, what he wants or would want',
            'QUALITY OF LIFE: as the patient sees it',
            'CONTEXT: family, law, policy, money, resources',
          ],
        },
      },
      { say: 'It does not give an answer by itself. It makes sure the facts, the patient’s values, and the setting are all on the table before anyone decides.' },
      {
        say: 'If a patient has capacity, his choice stands, even one the team dislikes. If he lacks it, a surrogate decides as the patient would have.',
        board: {
          title: 'Who decides',
          lines: [
            'Capacity: can he understand, reason and choose?',
            'Yes: his choice stands, even a refusal',
            'No: a surrogate, in the order state law sets',
            'Usual order: spouse, adult children, parents, siblings',
            'The test: what would HE want, not what would I want',
          ],
        },
      },
      {
        check: {
          ask: 'A patient with decision-making capacity refuses a treatment his doctors believe is best. The ethics consultant should first…',
          replies: ['Override him, since the doctors are experts', 'Make sure he understands the choice, and then respect it', 'Ask the family to overrule him', 'Wait until he loses capacity'],
          right: 1,
          why: 'Autonomy comes first for a patient with capacity: confirm he understands the risks, explore why, and respect the decision. The team may disagree but may not override.',
        },
      },
      { say: 'The order varies, so check your state’s list and forms. A surrogate uses substituted judgment; if his wishes are unknown, his best interests.' },
      {
        lab: {
          title: 'The four topics on a hard case',
          at: 1,
          intro: 'Come to the whiteboard wall. Winston has a case in four boxes, the kind a committee sees. Fill in each one before you decide anything.',
          steps: [
            {
              do: 'Topic one: indications',
              see: 'Mr. Reyes, 82, had a severe stroke and is on a ventilator. Neurology sees little hope he will speak or swallow again. His wife and their son are at his bedside.',
            },
            {
              do: 'Topic two: preferences',
              ask: 'He has no written directive and cannot decide. Who speaks for him, and what is the test?',
              replies: ['His son, because he is the most insistent', 'The doctor, because she knows medicine', 'His wife, the first surrogate in state law, saying what he would want'],
              right: 2,
              why: 'State law names the surrogate, and the surrogate uses substituted judgment. The test is his wishes, not who is loudest or what the team prefers.',
            },
            {
              do: 'Hear his own words',
              see: 'His wife says, “After his brother’s stroke, he told us: never on a machine.” A friend of forty years remembers the same words. That is real evidence of his wishes.',
            },
            {
              do: 'Topic three: quality of life',
              see: 'He loved talking with friends and working in his garden. His wife says he called a life without that “not a life.” Neurology doubts he will do either again.',
            },
            {
              do: 'Topic four: context',
              see: 'Their son lives far away and feels guilty. State law ranks a spouse above adult children. Hospital policy allows withdrawing a ventilator when a surrogate decides.',
            },
            {
              do: 'Draft the advice',
              ask: 'What should the committee advise?',
              replies: ['Follow his wife, since his wishes are clear, and hold a family meeting', 'Keep the ventilator forever, because stopping would be killing', 'Let the hospital’s attorney decide for the family'],
              right: 0,
              why: 'Honoring a patient’s refusal of treatment is not killing. Follow his wishes, bring in the son with care and time, and add palliative support. The attorney advises, not decides.',
            },
          ],
          record: 'In your own words: which of the four topics decided this case, and why?',
          after: 'Notice what you did: you put his wishes first, and you still cared for the son. That is how a committee earns trust.',
        },
      },
      {
        say: 'Two more facts help. Withholding a treatment and withdrawing one are ethically equivalent. And a DNR order means no CPR, not no care.',
        board: {
          title: 'Words to use correctly',
          lines: [
            'Advance directive: wishes written down in advance',
            'Health care proxy: a person named to decide for you',
            'DNR: do not attempt CPR. All other care continues',
            'POLST: portable medical orders for the seriously ill',
          ],
        },
      },
      { say: 'In Cruzan, in 1990, the Supreme Court said a state may require clear and convincing proof of a patient’s wishes. So written directives matter.' },
      { say: 'Hard cases are not only at the bedside. A scarce bed, a staff cut, a billing error: all call for the same careful method.' },
      { say: 'In shortages, fair process matters: criteria set ahead of time, made public, applied the same way to everyone, and open to appeal.' },
      {
        check: {
          ask: 'A patient with no capacity and no directive has a wife and two adult children who disagree. In most states, who decides first?',
          replies: ['The loudest child', 'The attending physician alone', 'The spouse, usually first in the state’s order', 'The hospital’s lawyer'],
          right: 2,
          why: 'Most states list the spouse first, then adult children. The surrogate decides as the patient would have. Check your state’s list; it can differ.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the committee’s recommendation',
          kind: 'write',
          prompt: 'Write the committee’s recommendation for Mr. Reyes in three to six sentences. Start with `Recommendation:`. Name his own wishes, say who decides for him, and suggest one support, such as a family meeting.',
          starter: 'Recommendation: ',
          tests: [
            { name: 'Starts with Recommendation:', uses: '^\\s*Recommendation:', flags: 'i' },
            { name: 'Names his wishes', uses: 'wish|would want|preference|told', flags: 'i' },
            { name: 'Says who decides for him', uses: 'wife|spouse|surrogate|proxy', flags: 'i' },
            { name: 'Offers a support or next step', uses: 'meeting|conversation|palliative|chaplain|counsel|support', flags: 'i' },
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: '35 to 110 words', words: [35, 110] },
          ],
          hints: [
            'Lead with what he told his family, and that his wife is his surrogate under the state’s order.',
            'Then say what the team does: follow his wishes, and offer the son a family meeting and palliative care.',
          ],
          solution: 'Recommendation: The team should follow Mr. Reyes’s own wishes. His wife, his legal surrogate, reports that he said he never wanted to live on a machine, and a friend heard the same. She should decide for him on that basis. We recommend a family meeting with palliative care so his son is heard and supported before any change is made.',
          review: 'A good recommendation puts the patient’s wishes first, names the right decision-maker, and adds a kind next step for the people who are struggling. It gives advice, not an order.',
          after: 'Clear, short and kind. A committee that writes like that gets its advice read.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how is an ethics committee different from the hospital’s lawyers?',
          look: ['advice', 'patient', 'wishes', 'law'],
          model: 'The lawyers protect the hospital and say what the law requires. The ethics committee advises about what is right for this patient, starting from his own wishes. Its advice is not binding, and it is open to anyone who asks.',
        },
      },
      { say: 'That is the class: the law that shapes care, and the ethics for when the law runs out. A manager who knows both keeps the focus on the patient.' },
    ],
    recap: [
      'An ethics committee is a multidisciplinary team that advises on hard cases and policy. Its advice is not binding.',
      'The four topics: medical indications, patient preferences, quality of life, and context.',
      'A patient with capacity decides. For one without it, a surrogate uses substituted judgment, in the order your state sets.',
      'Withholding and withdrawing treatment are ethically equivalent, and a DNR order does not mean stopping care.',
    ],
    words: [
      { term: 'ethics committee', means: 'a team that advises on hard cases, helps write policy, and teaches staff' },
      { term: 'surrogate', means: 'a person who decides for a patient who cannot' },
      { term: 'substituted judgment', means: 'deciding as the patient would have decided' },
      { term: 'advance directive', means: 'a written statement of a person’s wishes about future care' },
      { term: 'health care proxy', means: 'a person a patient names to make medical decisions' },
      { term: 'DNR', means: 'a do-not-resuscitate order: no CPR, while other care continues' },
      { term: 'POLST', means: 'a medical order about life-sustaining treatment for the seriously ill' },
    ],
    homework: {
      deed: 'Name a health care proxy and tell them what you would want',
      how: 'Look up your state’s health care proxy or advance directive form. Choose a person you trust, and talk with them for ten minutes about what you would and would not want. Fill out the form if you are ready; either way, write down what you said.',
      link: 'https://www.caringinfo.org/',
    },
  },
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'hca303-5',
    title: 'A messy negligence case, sorted',
    minutes: 14,
    goals: [
      'Sort the facts of a messy case into duty, breach, causation and damages',
      'Reduce a patient’s recovery by his own share of fault, in pure and modified states',
      'Tell when the real problem is informed consent and not careless care',
    ],
    steps: [
      {
        say: 'Welcome back. Unit one gave you the tools. This unit is practice, and today’s case has messy facts, like a real chart.',
        board: {
          title: 'HCA 303 · Practice: Messy Facts',
          lines: [
            'Sort a case into the four boxes',
            'When the patient shares the blame',
            'Informed consent: a separate question',
            'Check your own work',
          ],
        },
      },
      { say: 'Real charts do not arrive sorted by element. A good reviewer reads the whole story first, then files each fact where it belongs.' },
      {
        say: 'Here is the habit. It works for a clinic case or a hospital case.',
        board: {
          title: 'Case review habit',
          lines: [
            '1 Read the whole timeline before judging',
            '2 File each fact: duty, breach, cause or harm',
            '3 Note what is missing, not only what is there',
            '4 Ask what an expert would say',
            '5 Name the weakest box in one line',
          ],
        },
      },
      { say: 'Meet Mr. Okoye, 58. On Friday he went to urgent care with chest pain. The doctor read his ECG as normal and sent him home with antacids.' },
      { say: 'Sunday night he reached the hospital in a heart attack. A cardiologist says Friday’s ECG showed a pattern a careful doctor would flag.' },
      { say: 'One more fact. The clinic left a Saturday message: come back if the pain continues. He did not call back, and waited until Sunday night.' },
      {
        check: {
          ask: 'Which fact goes in the BREACH box for the urgent care?',
          replies: ['He missed the Saturday call', 'The doctor read an ECG as normal that a careful doctor would flag', 'He lost three weeks of work', 'He came in on a Friday'],
          right: 1,
          why: 'Breach is care below the standard, and an expert says a careful doctor would have flagged that ECG. His missed call belongs to a different idea. Lost work is damages.',
        },
      },
      {
        say: 'That last fact is a new idea. A patient’s own carelessness can shrink what he recovers. The rule is called comparative negligence.',
        board: {
          title: 'When the patient shares fault',
          lines: [
            'A jury assigns percentages of fault',
            'PURE: damages drop by his share, however large',
            'MODIFIED: barred past a set line, 50% or 51% by state',
            'A few states bar a patient with any fault at all',
            'Check your state. The homework does.',
          ],
        },
      },
      { say: 'Here is how to work it. Find the total damages first, as if he had no fault. Then take off his percentage.' },
      {
        solve: {
          title: 'Pure comparative fault',
          prompt: 'A jury finds Mr. Okoye’s total damages are $250,000. It finds him 30% at fault for waiting. The state uses pure comparative fault. What does he recover?',
          answer: 175000,
          unit: 'dollars',
          accept: ['$175,000', '175,000'],
          hints: [
            'His share of fault is 30%, so the urgent care’s share is 70%.',
            'Take 70% of $250,000, or take off 30% of it.',
          ],
          solution: '30% × $250,000 = $75,000 taken off. $250,000 − $75,000 = $175,000. Same as 70% × $250,000.',
          after: 'Notice the order: total damages first, then his share off. A jury does the same.',
        },
      },
      { say: 'In a modified state there is a cliff. A patient over 50% at fault recovers nothing, whatever the damages. Same facts, other state, other result.' },
      {
        check: {
          ask: 'A state bars recovery when the patient is over 50% at fault. A jury finds damages of $100,000 and the patient 55% at fault. What does he recover?',
          replies: ['$45,000', '$0', '$55,000', '$100,000'],
          right: 1,
          why: 'Over the 50% line, a modified state gives him nothing. In a pure state he would get $45,000. This is why you look up the state first.',
        },
      },
      { say: 'Now a different question. Sometimes the care was fine, and the claim is that the patient was never told enough. That is informed consent.' },
      {
        say: 'Consent is a conversation, not a signature.',
        board: {
          title: 'Informed consent',
          lines: [
            'The diagnosis and the proposed treatment',
            'The main risks and benefits',
            'Alternatives, including doing nothing',
            'Then he chooses freely, with time to ask',
            'A signed form is evidence, not the whole thing',
          ],
        },
      },
      { say: 'States differ on the test. Some ask what a reasonable patient would want to know. Others ask what a reasonable doctor would tell.' },
      {
        check: {
          ask: 'A patient signs a consent form at the front desk and first meets the surgeon in the operating room. A known complication follows. What is weakest?',
          replies: ['The form is a legal document', 'Surgery always has risks', 'No one explained the risks and alternatives to him before he signed', 'He signed it'],
          right: 2,
          why: 'Informed means he was told. A form signed at the desk with no talk is weak proof. The hospital’s lawyer would rather have a chart note of the conversation.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Sort the Okoye case',
          kind: 'write',
          prompt: 'Write a four-line summary of Mr. Okoye’s case. Start each line with `Duty:`, `Breach:`, `Causation:` and `Damages:`. In one line, mention his own part in the delay.',
          starter: 'Duty: \nBreach: \nCausation: \nDamages: ',
          tests: [
            { name: 'A Duty line', uses: '^\\s*Duty:', flags: 'im' },
            { name: 'A Breach line', uses: '^\\s*Breach:', flags: 'im' },
            { name: 'A Causation line', uses: '^\\s*Causation:', flags: 'im' },
            { name: 'A Damages line', uses: '^\\s*Damages:', flags: 'im' },
            { name: 'Mentions his own part', uses: 'call|waited|own fault|his share|comparative', flags: 'i' },
            { name: '30 to 90 words', words: [30, 90] },
          ],
          hints: [
            'Duty is easy: he was the urgent care’s patient. Breach is the ECG misread against what a careful doctor would flag.',
            'Causation asks whether the delay in treatment worsened the heart damage. Mention the missed call on one of the lines.',
          ],
          solution: 'Duty: Mr. Okoye was a patient of the urgent care, so it owed him reasonable care.\nBreach: The doctor read an ECG as normal that a careful doctor would flag.\nCausation: An expert must say the missed warning delayed treatment and added heart damage, though he also waited after a call.\nDamages: Hospital care, lost work and lasting heart damage, reduced by his share if he waited.',
          review: 'Each fact is filed in the right box, the missed call is treated as the patient’s share of fault and not as the urgent care’s breach, and the lines are short.',
          after: 'Four boxes, filed, and his own part named. That is a reviewer’s first page.',
        },
      },
      {
        note: {
          prompt: 'Which box would you most easily file a fact into by mistake? Write how you will catch that error next time.',
          example: 'I might put the missed call under breach. I will ask whose duty each fact is about.',
        },
      },
      { say: 'Next, kickbacks and Stark on harder deals. You will screen contracts the way a compliance office does.' },
    ],
    recap: [
      'Read the whole case, file each fact in duty, breach, causation or damages, and name the weakest box.',
      'Comparative negligence reduces a patient’s recovery by his share. In a modified state, too large a share bars recovery.',
      'Informed consent is about what the patient was told: risks, benefits and alternatives. A signature alone is weak.',
      'Always look up your state’s rules. The same facts can end differently in different states.',
    ],
    words: [
      { term: 'comparative negligence', means: 'reducing a patient’s recovery by his own share of fault' },
      { term: 'pure comparative', means: 'a state rule that reduces damages by his share, however large' },
      { term: 'modified comparative', means: 'a state rule that bars recovery above a set share, often 50%' },
      { term: 'informed consent', means: 'agreement to care after being told the risks, benefits and alternatives' },
      { term: 'expert witness', means: 'a professional who tells the court what the standard of care is' },
      { term: 'total damages', means: 'the whole harm in money, before any reduction for the patient’s fault' },
    ],
    homework: {
      deed: 'Find your state’s comparative fault rule and test it on one case',
      how: '1. Search “[your state] comparative negligence rule” on a state court, legislature or bar association page, not a law firm ad.\n2. Write down whether it is pure, modified (50% or 51%), or contributory.\n3. Run the Okoye numbers ($250,000, 30% at fault) through it and write the result.\n4. Save the page with your answer.',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'hca303-6',
    title: 'Screening a deal: kickback or Stark?',
    minutes: 14,
    goals: [
      'Run any physician deal through a five-question screen',
      'Check a payment against fair market value with simple arithmetic',
      'Spot the paper trail a legitimate deal needs',
    ],
    steps: [
      {
        say: 'In unit one you learned two laws. Now you screen real deals with them. The goal is a habit you can run in a few minutes.',
        board: {
          title: 'HCA 303 · Practice: Screening Deals',
          lines: [
            'A five-question screen',
            'Fair market value, with arithmetic',
            'The paper trail every deal needs',
            'Red flags that mean stop and call counsel',
          ],
        },
      },
      {
        say: 'Here are the five questions. Ask them in order for any deal that touches a physician or a referral source.',
        board: {
          title: 'The five-question screen',
          lines: [
            '1 Who pays whom, and for what real work?',
            '2 Is a doctor or a doctor’s family member involved?',
            '3 Does federal program business (Medicare) follow?',
            '4 Is the price fair market value?',
            '5 Is it written, signed, and not tied to referrals?',
          ],
        },
      },
      { say: 'Questions 2 and 3 tell you if Stark is in play. All five tell you if the Anti-Kickback Statute worries you. When unsure, ask counsel before you sign.' },
      { say: 'You will not memorize every exception. You will learn to see the shape of a deal and know when to stop and ask.' },
      { say: 'Question 4 is where numbers come in. Fair market value is a range of what unrelated parties would pay, not a single magic number.' },
      { say: 'For space, compare rent per square foot with local market rent. For services, compare an hourly rate with survey data and pay for similar work.' },
      {
        solve: {
          title: 'Rent above the market',
          prompt: 'A physician rents 1,200 square feet of office space to the hospital. Local market rent for similar space is $25 per square foot per year. The hospital pays $3,500 a month. How much a year is above market value?',
          answer: 12000,
          unit: 'dollars',
          accept: ['$12,000', '12,000'],
          hints: [
            'Market rent for the year: 1,200 × $25.',
            'The hospital pays $3,500 × 12 a year. Subtract market from that.',
          ],
          solution: 'Market: 1,200 × $25 = $30,000 a year. Paid: $3,500 × 12 = $42,000. Difference: $42,000 − $30,000 = $12,000 above market.',
          after: 'Twelve thousand dollars a year with no reason to pay it is what an investigator calls value for referrals.',
        },
      },
      { say: 'Above market is the red flag everyone remembers. Below market is one too: a hospital that charges a referring doctor too little rent is giving a gift.' },
      {
        check: {
          ask: 'A hospital leases space to a referring surgeon for half the market rate. Is that a concern?',
          replies: ['No: only overpaying is a concern', 'Yes: below-market rent is value given to a referral source', 'No: leases are always safe', 'Only if the surgeon is a relative'],
          right: 1,
          why: 'Value can flow either way. An undercharge is a gift to someone who refers patients. Fair market value protects both directions.',
        },
      },
      {
        say: 'Question 5 is the paper trail. Most safe harbors and exceptions ask for the same few things.',
        board: {
          title: 'The paper trail',
          lines: [
            'Written and signed BEFORE the work or lease starts',
            'Describes the real work or space, in detail',
            'Pay is set in advance, at fair market value',
            'Not based on volume or value of referrals',
            'Term of at least a year (check the exact exception)',
          ],
        },
      },
      { say: 'And a fifth habit: evidence. A medical director paid for 20 hours a month needs time logs showing those hours were worked. No log, no proof.' },
      { say: 'Common mistakes: a handshake deal, a contract signed months after work began, pay that moves with patient counts, and a relative nobody checked.' },
      {
        check: {
          ask: 'A hospital pays a cardiologist a monthly stipend as “medical director.” The contract is signed, but nothing records any hours worked. What is the gap?',
          replies: ['No proof the work was actually done', 'Cardiologists cannot be directors', 'Monthly pay is not allowed', 'Stipends must be paid in cash'],
          right: 0,
          why: 'Pay with no evidence of work looks like pay for something else. A time log and a short report each month are the proof auditors ask for.',
        },
      },
      {
        say: 'A word on gifts. The Anti-Kickback Statute has no small-gift pass, and Stark caps a hospital’s non-cash gifts to a doctor at a small yearly total.',
        board: {
          title: 'Gifts and meals',
          lines: [
            'Treat any gift to a referral source as a risk',
            'Follow your written policy, tracked per doctor',
            'Never tie a gift to how many patients he sends',
            'Cash and cash equivalents: do not',
          ],
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'The red-flag note',
          kind: 'write',
          prompt: 'A hospital will pay a referring surgeon $42,000 a year for office space worth $30,000, with no written lease yet. Write a three-to-five-sentence note to the compliance office. Start with `Concern:`.',
          starter: 'Concern: ',
          tests: [
            { name: 'Starts with Concern:', uses: '^\\s*Concern:', flags: 'i' },
            { name: 'Names fair market value', uses: 'fair market|market (value|rent|rate)', flags: 'i' },
            { name: 'Mentions the missing lease', uses: 'written|lease|signed|contract', flags: 'i' },
            { name: 'Mentions referrals', uses: 'refer', flags: 'i' },
            { name: '3 to 5 sentences', sentences: [3, 5] },
            { name: '35 to 100 words', words: [35, 100] },
          ],
          hints: [
            'Say what is wrong with the rent: it is $12,000 above the market figure.',
            'Say what paper is missing and why a referring surgeon makes both problems more serious. End with what you ask the office to do.',
          ],
          solution: 'Concern: The proposed rent of $42,000 a year is $12,000 above the market figure of $30,000 for this space. There is no written lease, and the surgeon refers patients to our hospital. Paying above fair market value to a referral source can look like payment for referrals. Please review this deal and hold the payments until a signed lease and a fair market value check are in place.',
          review: 'A good note states the gap with numbers, names the missing paper and the referral link, and asks for a clear action.',
          after: 'Short, specific, with numbers and a request. A compliance officer can act on that in minutes.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what are the five questions, and which one needs arithmetic?',
          look: ['who pays', 'doctor', 'federal', 'fair market value', 'written'],
          model: 'Who pays whom for what real work; is a doctor or family involved; does federal program business follow; is the price fair market value, which needs arithmetic; and is it written and not tied to referrals.',
        },
      },
      { say: 'Next time, how a compliance office tests a hospital’s own bills: samples, error rates and overpayments.' },
    ],
    recap: [
      'Screen every deal with five questions: who pays whom, doctor involved, federal business, fair market value, written and not tied to referrals.',
      'Fair market value is checked with arithmetic. Above market and below market are both red flags.',
      'A legitimate deal has a signed, detailed contract, pay set in advance, and evidence that the work was done.',
      'When in doubt, hold the payment and ask counsel. Do not sign first.',
    ],
    words: [
      { term: 'volume or value of referrals', means: 'how many patients, or how much business, a doctor sends; pay may not depend on it' },
      { term: 'medical director agreement', means: 'a contract paying a doctor for real administrative work at a hospital or unit' },
      { term: 'time log', means: 'a record of the hours worked, kept as proof for a services contract' },
      { term: 'arm’s length', means: 'a deal between parties acting independently, each for its own interest' },
      { term: 'red flag', means: 'a warning sign that a deal needs closer review' },
      { term: 'hold', means: 'to stop payments or signing until a concern is cleared' },
    ],
    homework: {
      deed: 'Run the five-question screen on a real OIG advisory opinion',
      how: '1. Open the OIG advisory opinions page and pick one opinion that has a short summary.\n2. Copy the five questions onto a page.\n3. Answer each for the arrangement in the opinion.\n4. Write two lines on what made it acceptable or risky. Keep the page.',
      link: 'https://oig.hhs.gov/compliance/advisory-opinions/',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'hca303-7',
    title: 'Audit practice: error rates and overpayments',
    minutes: 14,
    goals: [
      'Run a small billing audit: sample, compare, count, calculate the error rate',
      'Estimate the dollars at stake and know when the 60-day clock matters',
      'Write an audit finding that names the cause and a fix',
    ],
    steps: [
      {
        say: 'Last unit you learned that auditing and monitoring is one of the seven elements. Today you do a small audit, start to finish.',
        board: {
          title: 'HCA 303 · Practice: Audits',
          lines: [
            'Sample, compare, count',
            'Error rate and dollars at stake',
            'Root cause, not just blame',
            'When money must be returned',
          ],
        },
      },
      {
        say: 'An audit asks one question: does what we billed match what the chart shows we did? Five steps answer it.',
        board: {
          title: 'A five-step audit',
          lines: [
            '1 Pick a risk (one service, one provider, one month)',
            '2 Pull a random sample of claims',
            '3 Compare each claim to the chart',
            '4 Count errors and sort them by type',
            '5 Report rate, dollars and the cause',
          ],
        },
      },
      { say: 'Random matters. A reviewer who picks the claims he likes will find what he expects. Use a random draw from a list, and write down how you drew it.' },
      { say: 'Types of error: no documentation, a wrong code, a code higher than the chart supports, a duplicate bill, and a service never given.' },
      { say: 'Underbilling is an error too. A chart that supports a higher code than was billed means money left on the table. Log that finding too.' },
      {
        solve: {
          title: 'The error rate',
          prompt: 'An auditor reviews a random sample of 40 outpatient claims and finds 6 with errors. What is the error rate, as a percent?',
          answer: 15,
          unit: 'percent',
          accept: ['15%', '15 percent'],
          hints: [
            'Error rate is errors divided by claims reviewed.',
            '6 ÷ 40 = 0.15. Write it as a percent.',
          ],
          solution: '6 ÷ 40 = 0.15, which is 15%.',
          after: 'Fifteen percent is high. Many organizations set a threshold, often near 5%, above which they dig deeper.',
        },
      },
      {
        say: 'Before dollars, a word on how to record what you find. A simple log makes the rest easy.',
        board: {
          title: 'The audit log',
          lines: [
            'Claim number (never the patient’s name in the email)',
            'What was billed, and what the chart supports',
            'Error type: none, wrong, higher, duplicate, missing',
            'Dollar difference, plus or minus',
            'Reviewer initials and the date',
          ],
        },
      },
      { say: 'Now dollars. A simple estimate multiplies the claims in the group, the error rate, and the average overpayment per error.' },
      {
        solve: {
          title: 'Dollars at stake',
          prompt: 'The sample came from 2,000 claims last quarter. The error rate was 15%, and the average overpayment per erroneous claim was $80. About how much was overpaid?',
          answer: 24000,
          unit: 'dollars',
          accept: ['$24,000', '24,000'],
          hints: [
            'How many claims likely had errors? 15% of 2,000.',
            '300 claims times $80 each.',
          ],
          solution: '15% × 2,000 = 300 claims with errors. 300 × $80 = $24,000.',
          after: 'Real audits use a statistically valid sample and a statistician for the extrapolation. This simple estimate tells you how big the problem is.',
        },
      },
      {
        check: {
          ask: 'An auditor finds the same visit billed twice. What type of error is this?',
          replies: ['Downcoding', 'A duplicate bill, and it needs a refund', 'A documentation shortfall', 'Not an error: both were paid'],
          right: 1,
          why: 'Billing the same service twice is a duplicate, and the second payment is an overpayment that must be returned.',
        },
      },
      {
        say: 'Now the money. Once a provider has identified an overpayment, the rule you met in unit one says to report and return it.',
        board: {
          title: 'The 60-day rule',
          lines: [
            'Identified: you know of it, or ignore clear signs',
            'Report and return, generally within 60 days',
            'A prompt, good-faith investigation can pause the clock',
            'Ask counsel before relying on the pause',
            'Keeping it can become a False Claims Act problem',
          ],
        },
      },
      { say: 'Choose the sample size to fit the risk. Thirty to fifty claims is a common starting point for a first look at one service.' },
      { say: 'So a finding does not sit in a drawer. The compliance officer logs it, the refund is made, and the date is written down.' },
      { say: 'Look for the cause. If six errors share one cause, a template that fills in the highest code, fix the template, not just the six bills.' },
      {
        check: {
          ask: 'Four of six errors in an audit come from one coder using an old code table. What is the best first response?',
          replies: ['Fire the coder', 'Say nothing, since only six claims were off', 'Update the code table, retrain, and refund the overpayments', 'Wait for the next audit'],
          right: 2,
          why: 'The cause is a tool and a gap in training. Fix both, return the money, and re-audit later to confirm the fix worked.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'The audit finding',
          kind: 'write',
          prompt: 'Write a three-to-six-sentence audit finding for the compliance committee. Use these facts: 40 claims sampled, 6 errors, 15%, about $24,000 overpaid, cause: an old code table. Start with `Finding:`.',
          starter: 'Finding: ',
          tests: [
            { name: 'Starts with Finding:', uses: '^\\s*Finding:', flags: 'i' },
            { name: 'Gives the error rate', uses: '15\\s*%|15 percent|error rate', flags: 'i' },
            { name: 'Gives the dollars', uses: '24,?000', flags: 'i' },
            { name: 'Names the cause', uses: 'code table|cause', flags: 'i' },
            { name: 'Recommends an action', uses: 'recommend|should|will|propose', flags: 'i' },
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: '35 to 110 words', words: [35, 110] },
          ],
          hints: [
            'First sentence: what you reviewed and what you found, with the rate.',
            'Then the estimate of dollars, the cause, and what you recommend: fix, retrain, refund and re-audit.',
          ],
          solution: 'Finding: We reviewed a random sample of 40 outpatient claims and found 6 with errors, an error rate of 15%. We estimate about $24,000 was overpaid last quarter. Four of the errors trace to an old code table. We recommend updating the table, retraining the coder, refunding the overpayments within 60 days, and re-auditing in three months.',
          review: 'A good finding gives the sample, the rate, the dollars, the cause, and the actions with a time, in plain words.',
          after: 'That paragraph could go straight to a committee. It gives them the size, the cause and the fix.',
        },
      },
      {
        note: {
          prompt: 'Why is it better to find the cause than to blame the person who made the error? Write two sentences.',
          example: 'Blame hides the cause, and the same error returns with the next person. A fixed tool prevents it for everyone.',
        },
      },
      { say: 'Next, hard cases again, with capacity, confidentiality and a shortage.' },
    ],
    recap: [
      'An audit samples randomly, compares claims to charts, counts errors by type and reports the rate, the dollars and the cause.',
      'Error rate is errors divided by claims reviewed. A simple estimate of dollars is claims times rate times average overpayment.',
      'Once an overpayment is identified, report and return it, generally within 60 days. A pause is possible; ask counsel.',
      'Fix the cause, not only the claims, and re-audit to prove the fix held.',
    ],
    words: [
      { term: 'random sample', means: 'claims drawn by chance so each had an equal chance of being chosen' },
      { term: 'error rate', means: 'errors found divided by claims reviewed' },
      { term: 'duplicate billing', means: 'billing the same service twice' },
      { term: 'downcoding', means: 'billing a lower code than the chart supports' },
      { term: 'root cause', means: 'the underlying reason errors happen, such as a tool or a gap in training' },
      { term: 'extrapolation', means: 'using a sample’s error rate to estimate the whole group' },
      { term: 're-audit', means: 'checking again after a fix to see whether the errors are gone' },
    ],
    homework: {
      deed: 'Audit your own household bills for errors',
      how: '1. Collect your last 10 bills of one kind (utility, phone, a clinic’s explanation of benefits, or store receipts).\n2. Compare each to what you used or received.\n3. Record how many have an error and compute the error rate.\n4. If you find an error, write its cause in one line.\n5. Keep the sheet.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'hca303-8',
    title: 'Hard cases: capacity, secrets and shortages',
    minutes: 14,
    goals: [
      'Tell capacity from disagreement, and judge it for one decision at a time',
      'Know when a patient’s information may be shared to prevent harm',
      'Apply a fair process to a case with too few beds',
    ],
    steps: [
      {
        say: 'You have the four topics from unit one. Now we use them on three new kinds of hard case. Hard cases are about practice, not memory.',
        board: {
          title: 'HCA 303 · Practice: Hard Cases',
          lines: [
            'Capacity: can he decide this?',
            'Confidentiality and its limits',
            'Scarce resources and fair process',
            'Write the advice',
          ],
        },
      },
      { say: 'Case one. Mrs. Lindqvist, 74, has diabetes and an infected toe. The surgeon advises amputation. She says no: “My feet are fine, I walk daily.”' },
      { say: 'Her nurse notes she was confused about the date today. Is she incapable? A refusal alone never proves it. A clinician must assess this decision.' },
      {
        say: 'Capacity is judged for one decision at a time, not for the whole person. Clinicians usually look for four abilities.',
        board: {
          title: 'Four abilities of capacity',
          lines: [
            'UNDERSTAND the facts of her condition and options',
            'APPRECIATE that they apply to her',
            'REASON about the choices and their consequences',
            'EXPRESS a clear, steady choice',
            'Capacity can come and go; ask again if it changes',
          ],
        },
      },
      { say: '“My feet are fine” may mean she does not appreciate that the infection is hers. That calls for a careful talk and maybe a specialist, not an override.' },
      {
        check: {
          ask: 'A patient with capacity refuses a treatment the team thinks is best. What does the law and ethics generally allow?',
          replies: ['The team may override her', 'Her family may overrule her', 'Her decision stands, after the team confirms she understands', 'The hospital may sedate her'],
          right: 2,
          why: 'A patient with capacity may refuse treatment, even a life-saving one. The team’s job is to be sure she understands, and to keep offering care and comfort.',
        },
      },
      { say: 'Here the team arranges a calm talk, a consult, and her daughter present if she wishes. If the infection is stable, time is on the team’s side.' },
      { say: 'Case two is about secrets. A patient tells his counselor he plans to hurt a named coworker tonight. The rule here is a hard one.' },
      {
        say: 'Confidentiality is strong but not absolute.',
        board: {
          title: 'Confidentiality and its limits',
          lines: [
            'HIPAA allows sharing to treat, pay and run the hospital',
            'It also allows disclosure to prevent a serious, imminent threat',
            'Some states make a warning a legal duty; others permit it',
            'Share only what is needed, with the right people',
            'Write down what you shared and why',
          ],
        },
      },
      {
        check: {
          ask: 'A patient tells his therapist he intends to harm a coworker tonight. What is the best course?',
          replies: ['Keep it secret, since therapy is private', 'Post it on staff chat', 'Follow policy and state law: involve a supervisor, warn, share only what is needed', 'Wait to see if he calms down'],
          right: 2,
          why: 'A serious, imminent threat is a recognized limit. Your state decides whether warning is a duty. Involve a supervisor and counsel, share the minimum and write it down.',
        },
      },
      { say: 'Case three is a shortage. During a surge the hospital has one open ICU bed and two patients who both need it. Who gets it?' },
      { say: 'Wrong answers tempt: whoever came first, has better insurance, or seems more important. Fairness asks for a process set ahead of time.' },
      {
        say: 'A fair process has four features. A manager helps build it before any crisis.',
        board: {
          title: 'Fair process for scarce resources',
          lines: [
            'Criteria set ahead and based on likely benefit',
            'Made public and applied the same to everyone',
            'Decided by a team, not one tired clinician',
            'Open to appeal, and reviewed afterward',
            'Never based on wealth, status, or disability alone',
          ],
        },
      },
      {
        check: {
          ask: 'Which approach to the single ICU bed is fairest?',
          replies: ['Give it to whoever is wealthier', 'Give it to the patient with the more important job', 'Apply the hospital’s posted criteria on likely benefit, through a triage team', 'First come, first served, always'],
          right: 2,
          why: 'Fairness comes from a process set before the crisis: same criteria for all, a team decision and a way to appeal. Wealth and status are never the test.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Advice for Mrs. Lindqvist',
          kind: 'write',
          prompt: 'Write a three-to-six-sentence recommendation for Mrs. Lindqvist’s team. Start with `Recommendation:`. Address capacity, her wishes, and one support.',
          starter: 'Recommendation: ',
          tests: [
            { name: 'Starts with Recommendation:', uses: '^\\s*Recommendation:', flags: 'i' },
            { name: 'Addresses capacity', uses: 'capacity|understand|appreciate', flags: 'i' },
            { name: 'Respects her choice', uses: 'respect|her (choice|decision|wishes)|her own', flags: 'i' },
            { name: 'Offers a support', uses: 'meeting|conversation|daughter|specialist|consult|palliative|social work', flags: 'i' },
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: '35 to 110 words', words: [35, 110] },
          ],
          hints: [
            'Say first that capacity is judged for this decision, and the team should assess whether she understands and appreciates it.',
            'Then say her decision stands if she has capacity, and suggest a calm talk with her daughter present and a specialist consult.',
          ],
          solution: 'Recommendation: The team should assess Mrs. Lindqvist’s capacity for this decision, checking that she understands the infection and appreciates that it is hers. If she has capacity, her choice stands, even if the team disagrees. We suggest a calm conversation with her daughter present, a specialist consult, and continued comfort and wound care whatever she decides.',
          review: 'A good recommendation addresses capacity for this decision, honors her wishes if she has it, and offers a kind next step without an order.',
          after: 'You judged capacity without calling her confused, and kept the door open. That is what a committee wants.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is capacity judged for one decision at a time?',
          look: ['decision', 'understand', 'appreciate', 'change'],
          model: 'A person may be able to decide some things and not others, and capacity can come and go. So it is judged for the specific decision, by checking that she can understand, appreciate, reason and express a choice.',
        },
      },
      { say: 'That ends practice. In unit three you will do the work the way hospitals do, starting with an event report.' },
    ],
    recap: [
      'Capacity is judged for one decision at a time: understand, appreciate, reason and express a choice. Refusing is not incapacity.',
      'A patient with capacity may refuse treatment. The team confirms she understands, and keeps offering support.',
      'Confidentiality has limits, such as a serious and imminent threat. Your state decides whether warning is a duty. Share only what is needed.',
      'Scarce resources need a fair process set ahead: public criteria, a team decision and a way to appeal.',
    ],
    words: [
      { term: 'capacity', means: 'the ability to make a particular medical decision' },
      { term: 'appreciate', means: 'to see that the facts apply to oneself' },
      { term: 'duty to warn', means: 'a duty, in some states, to warn someone a patient threatens' },
      { term: 'minimum necessary', means: 'sharing only the least information needed for the purpose' },
      { term: 'triage', means: 'sorting patients by need and likely benefit when resources are limited' },
      { term: 'fair process', means: 'criteria set ahead, applied equally, with a team decision and an appeal' },
    ],
    homework: {
      deed: 'Write a four-topics worksheet for a case from the news',
      how: '1. Find a short news story about a hard hospital decision (capacity, refusal, a shortage).\n2. Make four boxes: medical indications, preferences, quality of life, context.\n3. Fill in each box from the story only, noting what is not known.\n4. Write a three-sentence recommendation. Keep the page.',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'hca303-9',
    title: 'Case: a medication error, from report to review',
    minutes: 14,
    goals: [
      'Follow an adverse event from the first report through disclosure to a root cause review',
      'Choose strong fixes over weak ones, and compute an event rate per 1,000 patient days',
      'Write the handoff to the patient safety committee in plain, blame-free words',
    ],
    steps: [
      {
        say: 'Welcome to unit three: on the job. Each lesson is one case, the tools people use, and the message you send at the end. Today you are the risk manager.',
        board: {
          title: 'HCA 303 · On the Job: Event Review',
          lines: [
            'The case: a wrong-patient insulin dose',
            'Report, protect the patient, disclose',
            'Root cause review and strong fixes',
            'The email to the patient safety committee',
          ],
        },
      },
      { say: 'It is 9 a.m. A nurse manager calls. Overnight, Mr. Barros was given insulin meant for his roommate. His blood sugar fell dangerously low.' },
      { say: 'He spent the night in the ICU and is awake and recovering this morning. The night nurse is shaken. The family does not know yet.' },
      {
        say: 'Your first hour has an order. You do these before you try to understand why.',
        board: {
          title: 'The first hour',
          lines: [
            '1 Is the patient safe now?',
            '2 File the event in the reporting system',
            '3 Secure evidence: the pen, the vial, scan logs',
            '4 Tell the attending and the chief nursing officer',
            '5 Plan disclosure to the patient and family',
          ],
        },
      },
      { say: 'The event report goes into the hospital’s event reporting system. It holds facts only: what, when, where, who was told. No blame, no guesses.' },
      { say: 'Secure the evidence early. Ask IT to preserve the scan logs, because electronic records keep a trail of who scanned what, and logs can roll over.' },
      {
        check: {
          ask: 'Which line belongs in the event report?',
          replies: ['The nurse was careless and should be fired', 'At 10 p.m. he got another patient’s dose; glucose was 38 at 11 p.m.', 'This will probably become a lawsuit', 'The family seems angry'],
          right: 1,
          why: 'An event report states observable facts with times and values. Opinions about blame and predictions about lawsuits do not belong, and they can hurt later.',
        },
      },
      {
        say: 'Next, how serious is it? The Joint Commission, which accredits most hospitals, has a name for the worst events.',
        board: {
          title: 'Sentinel events',
          lines: [
            'A safety event causing death, permanent harm,',
            'or severe temporary harm',
            'Severe temporary harm: life-threatening, needs a',
            'higher level of care',
            'Needs a thorough review within 45 business days',
          ],
        },
      },
      { say: 'Mr. Barros’s ICU stay fits severe temporary harm. Many states also require hospitals to report serious events to the state. Check yours.' },
      { say: 'Disclosure comes early, not after the lawyers decide. The attending and a risk manager sit with the family and say what happened and what is next.' },
      {
        check: {
          ask: 'Who should tell Mr. Barros what happened, and when?',
          replies: ['No one, until a lawsuit letter arrives', 'The billing office, with his next statement', 'His attending, with risk management’s help, soon after he is stable', 'The night nurse, alone, today'],
          right: 2,
          why: 'Honest, early disclosure by the responsible physician, with support, is best for the patient and the relationship. A nurse alone should not carry it.',
        },
      },
      { say: 'Now the review. A root cause analysis asks why, not who. Its team: a nurse, a pharmacist, IT, a leader, and the person closest to the event.' },
      {
        say: 'A simple tool is the five whys. Keep asking why until you reach something you can fix.',
        board: {
          title: 'Five whys',
          lines: [
            'Why the wrong dose? Drawn up for the next bed',
            'Why? Two look-alike pens on one tray',
            'Why not caught? The barcode scan was skipped',
            'Why skipped? The scanner is slow and often down',
            'Cause: tools and workflow, not one bad nurse',
          ],
        },
      },
      { say: 'A just culture sorts behavior: honest error is consoled, risky shortcuts are coached, reckless acts are disciplined. A broken scanner is not hers.' },
      {
        say: 'Then comes the action plan. Not all fixes are equal.',
        board: {
          title: 'Strong and weak fixes',
          lines: [
            'STRONG: make the error impossible (a forcing function)',
            'STRONG: simplify or separate (distinct bins and pens)',
            'MIDDLE: checklists, double checks, software alerts',
            'WEAK: training, memos and reminders',
            'Lead with strong fixes, name an owner and a date',
          ],
        },
      },
      {
        check: {
          ask: 'Which fix is the strongest?',
          replies: ['An email reminding nurses to scan', 'Retraining every nurse this month', 'A new policy memo about insulin', 'A system that will not release a dose without a successful scan'],
          right: 3,
          why: 'A forcing function removes the chance of skipping the step. Reminders, training and memos depend on memory and fade. They help only as a supplement.',
        },
      },
      { say: 'A review also uses numbers. Raw counts mislead, because a big unit has more events. The common measure is events per 1,000 patient days.' },
      {
        solve: {
          title: 'A rate per 1,000 patient days',
          prompt: 'A unit had 3 falls with injury last quarter. It cared for patients for 1,500 patient days in that time. How many falls with injury per 1,000 patient days?',
          answer: 2,
          unit: 'per 1,000 patient days',
          hints: [
            'Rate per 1,000 = events ÷ patient days × 1,000.',
            '3 ÷ 1,500 = 0.002, and 0.002 × 1,000 is the rate.',
          ],
          solution: '3 ÷ 1,500 = 0.002. 0.002 × 1,000 = 2 falls with injury per 1,000 patient days.',
          after: 'Now two units can be compared fairly, and so can one unit next quarter.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'The handoff email',
          kind: 'write',
          prompt: 'Write a five-to-nine-sentence email to the patient safety committee about Mr. Barros’s event. Start with `Subject:`. Say what happened, that it was disclosed, the likely cause, and one strong fix. Do not blame the nurse.',
          starter: 'Subject: ',
          tests: [
            { name: 'Starts with Subject:', uses: '^\\s*Subject:', flags: 'i' },
            { name: 'Says what happened', uses: 'insulin|dose|Barros', flags: 'i' },
            { name: 'Says it was disclosed', uses: 'disclos|told the (patient|family)|met with', flags: 'i' },
            { name: 'Names a cause', uses: 'cause|scanner|scan|look-alike|workflow', flags: 'i' },
            { name: 'Proposes a fix', uses: 'recommend|propose|will|plan', flags: 'i' },
            { name: 'Does not blame the nurse', lacks: 'careless|lazy|negligent nurse|fire the|her fault', flags: 'i' },
            { name: '5 to 9 sentences', sentences: [5, 9] },
            { name: '60 to 150 words', words: [60, 150] },
          ],
          hints: [
            'Start with the facts: who, what, when, and the harm. Then say the family was told.',
            'Give the cause as a system problem (the slow scanner, look-alike pens) and propose a strong fix with an owner and a date.',
          ],
          solution: 'Subject: Sentinel event review, wrong-patient insulin, Unit 4B\nOvernight, Mr. Barros received an insulin dose ordered for his roommate. His glucose fell to 38 and he spent the night in the ICU. He is awake and recovering. His attending and I disclosed the event to him and his family this morning. The review so far points to look-alike pens stored together and a barcode scanner that is slow and often down. We recommend a system change so a dose cannot be released without a successful scan, and separate bins for each pen type. Facilities and nursing will own the work, with a report to this committee in 30 days.',
          review: 'A good handoff gives facts, the harm, disclosure, a system cause and a strong fix with owners, without blaming the nurse.',
          after: 'Facts, cause, fix, owner. A committee can act on that, and the nurse is treated fairly.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a root cause review ask “why” instead of “who”?',
          look: ['system', 'cause', 'blame', 'again'],
          model: 'Blaming one person leaves the cause in place, so the same error happens again with someone else. Asking why finds the tools and workflows that let it happen, and fixing those prevents it for everyone.',
        },
      },
      { say: 'Next, a contract lands on your desk, and you decide whether the hospital may sign it.' },
    ],
    recap: [
      'In the first hour: protect the patient, file a factual event report, secure the evidence, tell leaders, and plan disclosure.',
      'Serious harm can make an event a sentinel event, with a thorough review due in 45 business days. Check your state’s reporting rules too.',
      'Ask why, not who. Strong fixes remove the chance of error; training and memos are weak on their own.',
      'Use rates, such as events per 1,000 patient days, to compare fairly.',
    ],
    words: [
      { term: 'event report', means: 'a factual internal account of a safety event, filed in the reporting system' },
      { term: 'sentinel event', means: 'a safety event causing death, permanent harm or severe temporary harm' },
      { term: 'root cause analysis', means: 'a team review that looks for why an event happened' },
      { term: 'just culture', means: 'an approach that separates human error, risky behavior and reckless acts' },
      { term: 'forcing function', means: 'a design that makes a wrong action impossible or very hard' },
      { term: 'patient days', means: 'the total days patients were in care, used as a base for rates' },
    ],
    homework: {
      deed: 'Run a five-whys on one small failure from your own week',
      how: '1. Pick a small failure: a missed deadline, a late bill, a forgotten task.\n2. Write it at the top of a page, then ask why five times, one line each.\n3. Circle the cause you can change.\n4. Choose one strong fix (a setting, an automatic reminder, a changed layout) over a weak one (trying harder).\n5. Set it up and keep the page.',
      link: 'https://psnet.ahrq.gov/',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'hca303-10',
    title: 'Case: a medical director contract on your desk',
    minutes: 14,
    goals: [
      'Review a draft physician contract with a checklist',
      'Compute an hourly rate and compare it with a fair market value range',
      'Write a memo that holds a deal until it is fixed',
    ],
    steps: [
      {
        say: 'This case is a contract. A manager rarely drafts one alone, but you are often the person who notices a problem before it is signed.',
        board: {
          title: 'HCA 303 · On the Job: The Contract',
          lines: [
            'The case: a medical director for cardiology',
            'A nine-point checklist',
            'Fair market value in hours and dollars',
            'The memo to the general counsel',
          ],
        },
      },
      { say: 'The cardiology unit needs a medical director. Dr. Sato, who sends many patients to the hospital, has offered to take the role.' },
      { say: 'The CFO sends you a one-page draft: $20,000 a month, duties “as needed,” and a note that Dr. Sato has been “getting started” for two weeks.' },
      { say: 'Dr. Sato expects to spend about 20 hours a month. No time log exists. Your job: say whether this can be signed.' },
      {
        say: 'Hospitals use a checklist. Read the draft against each line.',
        board: {
          title: 'Nine-point contract check',
          lines: [
            '1 Right parties named  ·  2 Specific duties and hours',
            '3 Pay fixed in advance  ·  4 Fair market value on file',
            '5 Signed before work starts  ·  6 A term of a year or more',
            '7 No link to referrals  ·  8 How either side may end it',
            '9 Time logs and a monthly report',
          ],
        },
      },
      { say: '“Duties as needed” fails line 2. Vague duties let a payment float free of work, and then pay can look like payment for something else.' },
      { say: 'Two weeks of work before signing fails line 5. Counsel can sometimes fix it, but you do not just pay and hope no one notices.' },
      {
        check: {
          ask: 'Which checklist problems does the draft show right away?',
          replies: ['Only the pay amount', 'Vague duties, work started before signing, and no time log', 'The doctor’s name is spelled wrong', 'Nothing: a CFO sent it'],
          right: 1,
          why: 'Three lines fail on the face of the draft: specific duties, signed before work, and a time log. Who sent it does not matter to the law.',
        },
      },
      {
        say: 'Now the dollars. Fair market value comes from outside evidence, not from what the doctor would like.',
        board: {
          title: 'Where the evidence comes from',
          lines: [
            'Published physician compensation surveys',
            'An independent valuation letter',
            'What the hospital pays others for similar work',
            'Keep the page or letter in the contract file',
          ],
        },
      },
      {
        solve: {
          title: 'The hourly rate',
          prompt: 'The draft pays $20,000 a month for about 20 hours of work a month. What hourly rate is that?',
          answer: 1000,
          unit: 'dollars an hour',
          accept: ['$1,000', '1,000'],
          hints: [
            'Divide the monthly pay by the monthly hours.',
            '$20,000 ÷ 20 hours.',
          ],
          solution: '$20,000 ÷ 20 hours = $1,000 an hour.',
          after: 'A thousand dollars an hour is a number that should make anyone stop and ask where it came from.',
        },
      },
      { say: 'Suppose a published survey for this kind of role shows about $225 an hour. That figure is only an example. A real file holds the real survey page.' },
      {
        solve: {
          title: 'The gap in a year',
          prompt: 'At $225 an hour for 20 hours a month, what would fair market value be per month? Then find how much per YEAR the draft pays above it. Type the yearly amount.',
          answer: 186000,
          unit: 'dollars a year',
          accept: ['$186,000', '186,000'],
          hints: [
            'Market per month: $225 × 20 = $4,500. The draft pays $20,000.',
            'Monthly gap: $20,000 − $4,500 = $15,500. Multiply by 12.',
          ],
          solution: 'Market: $225 × 20 = $4,500 a month. Gap: $20,000 − $4,500 = $15,500 a month. × 12 = $186,000 a year above market.',
          after: 'That is the kind of gap an investigator would ask a hospital to explain.',
        },
      },
      {
        say: 'A few tools make this routine in a real hospital.',
        board: {
          title: 'Tools of the trade',
          lines: [
            'A contract database: no contract, no payment',
            'Survey data or an independent valuation letter',
            'Time log template and monthly activity report',
            'Legal review against Stark and Anti-Kickback rules',
            'An annual review of every physician arrangement',
          ],
        },
      },
      { say: 'The strongest control is simple: accounts payable may not pay a physician unless a signed contract is in the database. It stops informal deals.' },
      {
        check: {
          ask: 'Which pay formula is a red flag?',
          replies: ['A fixed $4,500 a month for 20 documented hours', 'An hourly rate with a cap on hours', '$4,500 a month plus $50 for each patient admitted to cardiology', 'A fixed annual fee reviewed each year'],
          right: 2,
          why: 'Pay that rises with admissions is tied to the volume of referrals. It is the pattern both laws target. Fixed pay for documented work is the safe shape.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'The memo to counsel',
          kind: 'write',
          prompt: 'Write a four-to-seven-sentence memo to the general counsel about the Sato draft. Start with `Memo:`. Name the problems, the pay figure and what you ask to happen before payment.',
          starter: 'Memo: ',
          tests: [
            { name: 'Starts with Memo:', uses: '^\\s*Memo:', flags: 'i' },
            { name: 'Mentions fair market value', uses: 'fair market|survey|valuation', flags: 'i' },
            { name: 'Mentions hours or time logs', uses: 'hours|time log|timesheet', flags: 'i' },
            { name: 'Mentions signing', uses: 'signed|signature|written|before', flags: 'i' },
            { name: 'Asks for a hold', uses: 'hold|pause|not (pay|sign)|until', flags: 'i' },
            { name: '4 to 7 sentences', sentences: [4, 7] },
            { name: '60 to 140 words', words: [60, 140] },
          ],
          hints: [
            'Say what the draft pays and what rate that works out to, and that it is far above the survey figure.',
            'Name the missing items (specific duties, a time log, a signature before work) and ask counsel to hold payment until they are fixed.',
          ],
          solution: 'Memo: The draft medical director agreement with Dr. Sato pays $20,000 a month for about 20 hours, which is $1,000 an hour. The survey figure we hold is about $225 an hour, so the draft is far above fair market value. Duties are listed only as “as needed,” no time log exists, and Dr. Sato began work two weeks before any signature. Dr. Sato also refers many patients to us, so these gaps raise Stark and Anti-Kickback concerns. I ask that we hold payment and signing until duties, hours, a fair market value support and a signed agreement are in place.',
          review: 'A good memo states the numbers, names the missing paper, links the referral concern, and asks for a specific hold.',
          after: 'Numbers, gaps and a clear request. Counsel can act on that today.',
        },
      },
      {
        note: {
          prompt: 'Write the three questions you will ask about any physician contract before it is signed.',
          example: 'What real work does it pay for? What is the evidence the price is fair? Is anything tied to referrals?',
        },
      },
      { say: 'Next, a hotline rings and someone says the billing looks wrong. You will log it, scope it and not jump to blame.' },
    ],
    recap: [
      'Check a physician contract against a list: duties, fixed pay, fair market value, signed first, a term, no referral link, time logs.',
      'Hourly rate is monthly pay divided by monthly hours. Compare it with survey or valuation evidence kept in the file.',
      'Pay tied to admissions or referrals is a red flag. Fixed pay for documented work is the safe shape.',
      'Hold payment and tell counsel before signing. A contract database and an accounts payable rule stop informal deals.',
    ],
    words: [
      { term: 'compensation survey', means: 'published data on what comparable roles are paid' },
      { term: 'independent valuation', means: 'an outside expert’s opinion on fair market value' },
      { term: 'contract database', means: 'a system that tracks every signed agreement' },
      { term: 'time log', means: 'a record of hours worked on a services contract' },
      { term: 'general counsel', means: 'the organization’s chief lawyer' },
      { term: 'term', means: 'the length of time a contract runs' },
    ],
    homework: {
      deed: 'Check a sample medical director agreement against the nine points',
      how: '1. Find a free sample medical director or services agreement from a professional association, university or government page.\n2. Copy the nine-point checklist onto a page.\n3. Mark each point as covered, partly, or missing in the sample.\n4. Write the three biggest gaps in two lines each.\n5. Do not use any real person’s contract. Keep the page.',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'hca303-11',
    title: 'Case: a hotline call about billing',
    minutes: 14,
    goals: [
      'Handle a hotline report: log it, protect the caller, scope the review',
      'Read a pattern in billing data without treating it as proof',
      'Write a neutral first entry in a case log',
    ],
    steps: [
      {
        say: 'A compliance hotline is only useful if people trust it. Today you take a call, and then you decide what to do about it.',
        board: {
          title: 'HCA 303 · On the Job: The Hotline',
          lines: [
            'The case: “every visit is billed at the top level”',
            'Log, protect, scope',
            'Reading a pattern in the data',
            'A neutral case log entry',
          ],
        },
      },
      { say: 'Monday morning, the hotline system shows an anonymous call. The caller says she works in billing at Dr. Weir’s clinic.' },
      { say: 'She says almost every visit is billed at the highest level, even short ones. She is afraid to give her name.' },
      {
        say: 'Your first day has a plan.',
        board: {
          title: 'The first day',
          lines: [
            '1 Log the call exactly as given',
            '2 Do not try to find out who she is',
            '3 Tell the compliance officer and counsel',
            '4 Preserve records: no deleting, no edits',
            '5 Decide the scope of a first review',
          ],
        },
      },
      { say: 'Anonymity is part of the promise. Retaliation against someone who reports in good faith is unlawful, and discovering the caller’s identity invites it.' },
      { say: 'Counsel often directs a review so that parts of it stay privileged. Ask early who should lead it. Preserve means a hold on records, not a hunt.' },
      {
        check: {
          ask: 'A manager says, “I think I know who called, so I’ll talk to her.” What should you do?',
          replies: ['Let him, it is faster', 'Ask him to stop and protect the caller’s anonymity and report any retaliation', 'Ask her to prove it', 'Delete the call from the log'],
          right: 1,
          why: 'Do not let anyone hunt for the reporter. Protect anonymity, and treat any hint of retaliation as a serious matter for the compliance officer.',
        },
      },
      {
        say: 'Now the subject. Office visits for established patients carry codes 99211 to 99215. The top level, 99215, is for the most complex visits.',
        board: {
          title: 'Office visit levels',
          lines: [
            '99212  ·  99213  ·  99214  ·  99215',
            'Higher level = more complex visit, or more time',
            'Chosen by decision making or total time',
            'The chart must support the level billed',
          ],
        },
      },
      { say: 'Since 2021, the level is chosen by the visit’s medical decision making or by total time on the date. The chart must support whichever one is used.' },
      { say: 'Claims go out on standard forms: the CMS-1500 for a doctor’s professional claim, and the UB-04 for a hospital’s facility claim.' },
      { say: 'Start with data. What share of Dr. Weir’s visits are billed 99215? Then compare with similar doctors in the same specialty.' },
      {
        solve: {
          title: 'The share at the top level',
          prompt: 'Of 200 established-patient visits last quarter, Dr. Weir billed 150 at 99215. What percent is that? Suppose similar doctors bill about 15%.',
          answer: 75,
          unit: 'percent',
          accept: ['75%', '75 percent'],
          hints: [
            'Share = top-level visits ÷ all visits.',
            '150 ÷ 200 = 0.75.',
          ],
          solution: '150 ÷ 200 = 0.75, or 75%. That is far above the 15% of similar doctors, which is a reason to look closer, not a finding.',
          after: 'A signal, not a verdict. The next step is a chart review.',
        },
      },
      {
        check: {
          ask: 'Dr. Weir bills 75% of visits at 99215, and peers bill 15%. What does this show?',
          replies: ['Proof of fraud', 'A reason to review a sample of charts, since sicker patients may explain some of it', 'That the caller lied', 'Nothing at all'],
          right: 1,
          why: 'A pattern points where to look. Some practices see sicker patients, so only a chart review by a qualified coder can tell if the level was supported.',
        },
      },
      {
        say: 'The review has steps, and it has a way to end.',
        board: {
          title: 'Review and outcome',
          lines: [
            'A certified coder reviews a sample of charts',
            'Not supported: refund overpayments, generally in 60 days',
            'Fix the cause: training, templates, oversight',
            'Serious cases: counsel considers self-disclosure',
            'Close the loop with the caller if a code was left',
          ],
        },
      },
      { say: 'For serious problems there are formal routes. The OIG has a Self-Disclosure Protocol, and CMS has one for Stark. Counsel decides when to use them.' },
      { say: 'Also keep a screening habit: check every employee and vendor against the OIG’s exclusion list each month, so no excluded person’s work is billed.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'The first log entry',
          kind: 'write',
          prompt: 'Write the first entry in the case log, three to six sentences, facts only. Start with `Log:`. Say who called, what was said, the 99215 figure, and what happens next. No loaded words such as fraud.',
          starter: 'Log: ',
          tests: [
            { name: 'Starts with Log:', uses: '^\\s*Log:', flags: 'i' },
            { name: 'Says the call was anonymous', uses: 'anonymous|caller', flags: 'i' },
            { name: 'Gives the 99215 figure', uses: '99215|75\\s*%|75 percent', flags: 'i' },
            { name: 'Says what happens next', uses: 'review|pending|verify|investigat|next', flags: 'i' },
            { name: 'Uses no loaded words', lacks: '\\b(fraud|fraudulent|cheat\\w*|lying|liar|crook\\w*|guilty|stealing)\\b', flags: 'i' },
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: '35 to 100 words', words: [35, 100] },
          ],
          hints: [
            'State only what was said and when: an anonymous caller said most visits at one clinic are billed at the top level.',
            'Add the data point, 150 of 200 visits, and say a certified coder will review a sample of charts. Leave out opinions.',
          ],
          solution: 'Log: On Monday the hotline received an anonymous call from a caller who said she works in billing at Dr. Weir’s clinic. She said most visits are billed at the highest level. A first look at claims shows 150 of 200 established-patient visits billed at 99215, against about 15% for similar doctors. The compliance officer and counsel have been told. A certified coder will review a sample of charts, and records are on hold while the review is pending.',
          review: 'A good log entry is neutral and factual, includes the data point, and states the next step without judging anyone.',
          after: 'Neutral and complete. If this log is read years from now, it will still be fair to everyone in it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a high share of top-level visits not proof of a problem?',
          look: ['pattern', 'sicker', 'chart', 'review'],
          model: 'It is a signal. Some doctors see sicker patients and may support a high level. Only a qualified reviewer comparing the charts to the coding rules can say if the level was supported.',
        },
      },
      { say: 'Next, a privacy breach: a lost laptop, a snooping clerk, and a letter to patients.' },
    ],
    recap: [
      'On a hotline report: log it exactly, protect the caller’s anonymity, tell compliance and counsel, and preserve records.',
      'Retaliation against a good-faith reporter is unlawful. Never let anyone hunt for the caller.',
      'A data pattern is a reason to review charts, not a verdict. A certified coder compares charts to the rules.',
      'When overpayments are found, return them, fix the cause, and let counsel weigh self-disclosure. Keep the log neutral.',
    ],
    words: [
      { term: 'hotline', means: 'a line, often anonymous, for reporting compliance concerns' },
      { term: 'retaliation', means: 'punishing someone for reporting a concern in good faith' },
      { term: 'E/M code', means: 'a code for an evaluation and management visit, such as 99213 or 99215' },
      { term: 'CMS-1500', means: 'the standard claim form for a professional’s services' },
      { term: 'UB-04', means: 'the standard claim form for a hospital’s facility services' },
      { term: 'exclusion list', means: 'the OIG’s list of people barred from federal health programs' },
      { term: 'self-disclosure', means: 'reporting a problem to the government before it finds it' },
    ],
    homework: {
      deed: 'Grade a public hotline page and log a made-up call',
      how: '1. Find a hospital or health system’s public ethics and compliance hotline page.\n2. Check: is it anonymous, open day and night, in several languages, and does it state non-retaliation?\n3. Give each a mark and write one line on what you would improve.\n4. Write a neutral log entry (three sentences) for a made-up call. Do not use any real name.\n5. Keep both pages.',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'hca303-12',
    title: 'Case: a privacy breach and a patient notice',
    minutes: 14,
    goals: [
      'Decide whether an incident is a reportable breach, using the risk assessment',
      'Count the 60-day deadline and know who must be told',
      'Write a plain-language notice to affected patients',
    ],
    steps: [
      {
        say: 'Privacy is the law managers meet most often. HIPAA protects health information, and a manager has to know what to do when it leaks.',
        board: {
          title: 'HCA 303 · On the Job: A Breach',
          lines: [
            'The case: a stolen laptop, and a snooping clerk',
            'The four-factor risk assessment',
            'Who must be told, and by when',
            'The notice a patient reads',
          ],
        },
      },
      { say: 'Two incidents reach you in one week. First, an access audit shows a clerk opened her neighbor’s chart. She had no work reason, and she told no one.' },
      { say: 'Second, an employee’s unencrypted laptop was stolen from a parked car. It held names and diagnoses for 240 patients.' },
      {
        say: 'HIPAA starts from a presumption: an impermissible use or disclosure is a breach unless you show a low probability the information was compromised.',
        board: {
          title: 'Breach risk assessment',
          lines: [
            '1 What kind of information, and how identifiable?',
            '2 Who used or got it?',
            '3 Was it actually looked at or taken?',
            '4 How far has the risk been reduced?',
            'Low probability of compromise: not a reportable breach',
          ],
        },
      },
      { say: 'The clerk viewed the chart on purpose. The information was seen, by a person with no need. That is a breach, and the patient must be told.' },
      { say: 'There are narrow exceptions, such as an unintentional, good-faith look by a staff member acting in her job. Curiosity is not one.' },
      {
        check: {
          ask: 'A clerk opens a neighbor’s chart out of curiosity, tells no one, and does nothing with it. Is this a breach?',
          replies: ['No: she told no one', 'No: she works here', 'Yes: she had no job reason, so it is an impermissible use that likely needs notice', 'Only if she posts it online'],
          right: 2,
          why: 'Access without a job need is an impermissible use. “I told no one” is not a defense. The risk assessment rarely shows a low probability when the chart was read.',
        },
      },
      {
        say: 'The laptop case turns on one question: was the data encrypted? Properly encrypted data is not “unsecured,” so a theft may not trigger notice.',
        board: {
          title: 'Who is told, and when',
          lines: [
            'Patients: without unreasonable delay, within 60 days',
            'HHS: at the same time if 500 or more people',
            'HHS: under 500, report within 60 days after year end',
            'The media: if more than 500 in one state',
            'Count from the day the breach is discovered',
          ],
        },
      },
      { say: 'Our laptop was not encrypted, so notice is required. With 240 patients, HHS is told through the smaller-breach route, after the year ends.' },
      { say: 'Do not wait for the full 60 days. The rule says without unreasonable delay. Sixty days is an outer limit, not a target.' },
      {
        solve: {
          title: 'Counting to day 60',
          prompt: 'A breach is discovered on April 10. Day 0 is April 10. The 60th day after it falls in June. What date in June is that? Type the number.',
          answer: 9,
          unit: 'June __',
          accept: ['June 9', 'Jun 9', '9th'],
          hints: [
            'April has 30 days, so April 30 is day 20. May 31 is day 51.',
            'Day 60 is 9 days after May 31.',
          ],
          solution: 'April 10 plus 20 days is April 30. Plus 31 days is May 31, day 51. Nine more days is June 9, day 60.',
          after: 'Put the date on the case file and the manager’s calendar the day you find out.',
        },
      },
      {
        check: {
          ask: 'An encrypted laptop holding patient records is stolen. The key was not stored with it. What is the best answer?',
          replies: ['Always notify the media', 'Do nothing and tell no one', 'Retrain every employee', 'It may not be a reportable breach, but document the assessment'],
          right: 3,
          why: 'Properly encrypted data is not “unsecured,” so notice may not be required. Still, write down the assessment and the reasons. The file is your proof.',
        },
      },
      { say: 'The manager handles fixes too: a sanctions policy applied equally, access audits, encryption on every device, and training with real examples.' },
      { say: 'Vendors matter too. A billing company that handles patient data is a business associate and needs a written agreement. Its breaches reach you.' },
      {
        say: 'Last, the notice. It has required parts, and it must be plain.',
        board: {
          title: 'What the notice says',
          lines: [
            'What happened, with the dates',
            'What kinds of information were involved',
            'What patients can do to protect themselves',
            'What we are doing about it',
            'How to reach us (toll-free number, email or web)',
          ],
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'The patient notice',
          kind: 'write',
          prompt: 'Write the opening of the notice for the 240 patients, four to eight sentences. Start with `Dear patient,`. Say what happened, what information, what we are doing, and how to call. Be plain and kind.',
          starter: 'Dear patient, ',
          tests: [
            { name: 'Starts with Dear patient,', uses: '^\\s*Dear patient,', flags: 'i' },
            { name: 'Says what happened', uses: 'laptop|stolen|theft', flags: 'i' },
            { name: 'Says what information', uses: 'name|diagnos|information', flags: 'i' },
            { name: 'Says what we are doing', uses: 'we (are|have|will)|our', flags: 'i' },
            { name: 'Gives a way to call', uses: 'call|phone|contact|reach us', flags: 'i' },
            { name: 'Says sorry', uses: 'sorry|apolog', flags: 'i' },
            { name: '4 to 8 sentences', sentences: [4, 8] },
            { name: '50 to 130 words', words: [50, 130] },
          ],
          hints: [
            'Say first what happened, in plain words: a work laptop was stolen from a car, with a date.',
            'Say which information was on it, what the hospital is doing, what the patient can do, and a phone number. Say you are sorry.',
          ],
          solution: 'Dear patient, On June 3 a laptop belonging to one of our employees was stolen from a parked car. It held your name and diagnosis, but no Social Security number or bank information. We are sorry this happened. We have reported the theft to the police, and we now encrypt every laptop. You can watch your insurance statements for services you did not receive. If you have questions, please call our privacy office at 555-0100 any weekday.',
          review: 'A good notice is plain and honest, names the information involved, apologizes and gives a real way to call.',
          after: 'Plain, honest and kind, with a number that works. That is a notice people actually read.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is “she told no one” not a defense when a clerk snoops?',
          look: ['job', 'need', 'impermissible', 'access'],
          model: 'HIPAA allows staff to use health information only for their jobs. Looking without a job reason is an impermissible use, and the harm is the access itself, whether or not anything is repeated.',
        },
      },
      { say: 'Next is unit four, your project: a compliance and ethics starter kit for a small clinic, done in four sittings.' },
    ],
    recap: [
      'An impermissible use or disclosure is presumed a breach unless a four-factor assessment shows a low probability of compromise.',
      'Snooping without a job reason is a breach. “She told no one” is not a defense.',
      'Notify patients without unreasonable delay, within 60 days; HHS and media follow by size. Encryption may mean no notice, with a written assessment.',
      'A good notice says what happened, what information, what patients can do, what you are doing and how to call.',
    ],
    words: [
      { term: 'HIPAA', means: 'the federal law protecting the privacy and security of health information' },
      { term: 'breach', means: 'an impermissible use or disclosure of protected health information' },
      { term: 'risk assessment', means: 'the four-factor review of whether information was compromised' },
      { term: 'encryption', means: 'scrambling data so it cannot be read without a key' },
      { term: 'business associate', means: 'a vendor that handles patient information for a provider' },
      { term: 'sanctions policy', means: 'rules for disciplining staff who break privacy rules' },
    ],
    homework: {
      deed: 'Read a real privacy notice and write your own notice opening',
      how: '1. Find a public breach notice letter, such as one posted by a state attorney general or in a news story.\n2. Check it against the five parts on the board and mark each found or missing.\n3. Write a six-sentence notice opening for a made-up breach at a made-up clinic.\n4. Do not use any real patient’s name. Keep both pages.',
      link: 'https://www.hhs.gov/hipaa/index.html',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'hca303-13',
    title: 'Project: plan a compliance and ethics starter kit',
    minutes: 14,
    goals: [
      'Choose a small clinic to build for and name the six pieces of the kit',
      'Score legal risks by likelihood times impact and put them in order',
      'Set a four-sitting schedule and label the project honestly',
    ],
    steps: [
      {
        say: 'Welcome to unit four. For four lessons you build one thing you can keep: a Compliance and Ethics Starter Kit for a small clinic. Today you plan it.',
        board: {
          title: 'HCA 303 · Project: The Starter Kit',
          lines: [
            'A kit for a small clinic, in six short pieces',
            'Sitting 1 plan · 2 draft · 3 test · 4 finish',
            'Done in your own life, on paper or a computer',
            'Public information only, never private records',
          ],
        },
      },
      { say: 'Pick a small organization you know from the outside: a family doctor’s office, a dental practice, a physical therapy clinic or a pharmacy. Choose one.' },
      {
        say: 'You will use public facts and sensible guesses. You will never ask for a patient’s name or a real private document. Here are the six pieces.',
        board: {
          title: 'The six pieces',
          lines: [
            '1 A one-page risk map',
            '2 A code of conduct',
            '3 A rule on gifts, referrals and fair deals',
            '4 Steps for an incident, a privacy breach, a hotline call',
            '5 An ethics case card (the four topics)  ·  6 A cover note',
          ],
        },
      },
      {
        say: 'Keep each piece short on purpose. A staff of ten will read one page. They will not read forty.',
        board: {
          title: 'Keep it small',
          lines: [
            'About 150 words a piece',
            'One action in each sentence',
            'Plain words a new hire understands',
            'Everything else goes in the cover note',
          ],
        },
      },
      { say: 'A good risk map has your top five risks, each with its score, one line on why, and a role that owns it. Nothing more.' },
      { say: 'Label it honestly on the cover: “Training project, not legal advice.” A real clinic would have a lawyer and a compliance professional review it.' },
      { say: 'Start with the risk map. List the laws that actually touch your clinic: privacy, billing accuracy, referral rules, consent, safety reporting.' },
      {
        check: {
          ask: 'A small dental office has no emergency department. Which law on your list probably does not apply to it?',
          replies: ['HIPAA privacy rules', 'EMTALA, which covers hospital emergency departments', 'Informed consent', 'The False Claims Act, if it bills a government program'],
          right: 1,
          why: 'EMTALA applies to Medicare hospitals with an emergency department. A small office should still tell a patient in an emergency to call 911, but EMTALA is not its law.',
        },
      },
      {
        say: 'Then score each risk with two small numbers. This turns a worry into an order of work.',
        board: {
          title: 'Scoring a risk',
          lines: [
            'Likelihood: 1 rare · 2 possible · 3 likely this year',
            'Impact: 1 small · 2 serious · 3 severe harm or fines',
            'Score = likelihood × impact',
            '6 to 9: address first  ·  3 to 4: plan  ·  1 to 2: watch',
          ],
        },
      },
      {
        solve: {
          title: 'Score a risk',
          prompt: 'Staff snooping in charts at the clinic is likely this year (likelihood 3) and its impact is serious (2). What is its score?',
          answer: 6,
          hints: [
            'Multiply likelihood by impact.',
            '3 × 2.',
          ],
          solution: 'Score = likelihood × impact = 3 × 2 = 6, in the “address first” range.',
          after: 'A six goes high on the map, and it goes into your privacy and incident pages.',
        },
      },
      {
        check: {
          ask: 'Billing codes score 6, a vendor contract scores 4, and outdated parking signs score 2. In what order do you work?',
          replies: ['Parking signs, then the vendor contract, then billing codes', 'The vendor contract, then parking signs, then billing codes', 'In alphabetical order', 'Billing codes, then the vendor contract, then parking signs'],
          right: 3,
          why: 'The highest score goes first. Scores are a way to choose, and they can change as you learn more.',
        },
      },
      { say: 'Use real sources. HHS explains HIPAA, and the OIG has published compliance guidance for small physician practices. Note each page you use.' },
      { say: 'If you can, ask someone who works in a clinic: which rule is hardest to follow, and where do staff report a problem? Never ask for private details.' },
      { say: 'Last, the schedule. Plan four sittings of 25 to 45 minutes each, and put them on your calendar today. A project with no dates is a wish.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'The project plan',
          kind: 'write',
          prompt: 'Write a three-to-six-sentence plan. Start with `Project:`. Name the clinic type, the six pieces, your top risk and the four sittings. Say it is not legal advice.',
          starter: 'Project: ',
          tests: [
            { name: 'Starts with Project:', uses: '^\\s*Project:', flags: 'i' },
            { name: 'Names a risk', uses: 'risk', flags: 'i' },
            { name: 'Gives a schedule', uses: 'sitting|week|schedule|days|calendar', flags: 'i' },
            { name: 'Says it is not legal advice', uses: 'not legal advice|training project', flags: 'i' },
            { name: 'Mentions the pieces', uses: 'six|code of conduct|risk map|kit', flags: 'i' },
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: '40 to 110 words', words: [40, 110] },
          ],
          hints: [
            'Start with the clinic you chose and what the kit will contain.',
            'Name your highest-scored risk, give the four sittings, and end with the honest label.',
          ],
          solution: 'Project: I am building a compliance and ethics starter kit for a small family practice. It has six pieces: a risk map, a code of conduct, a gifts and referrals rule, incident and hotline steps, an ethics case card and a cover note. My top risk is staff snooping in charts, which scores 6. I will work in four sittings over two weeks: plan, draft, test and finish. It is a training project, not legal advice.',
          review: 'A good plan names the clinic, the six pieces, the top risk and the schedule, and carries the honest label.',
          after: 'That paragraph is your contract with yourself. Put it at the top of your folder.',
        },
      },
      {
        note: {
          prompt: 'Which clinic will you pick, and which risk worries you most for it? Write two sentences.',
          example: 'A family doctor’s office. Staff looking at charts without a reason worries me most, because it is likely and serious.',
        },
      },
      { say: 'Next, you draft the pieces. A rough draft done is worth more than a perfect plan.' },
    ],
    recap: [
      'The kit has six short pieces: risk map, code of conduct, gifts and referrals rule, incident and hotline steps, ethics card, cover note.',
      'Score each risk as likelihood times impact, and work the highest scores first.',
      'Use public sources and never real patient information. Label the kit “Training project, not legal advice.”',
      'Put four dated sittings on your calendar. A plan without dates is a wish.',
    ],
    words: [
      { term: 'risk map', means: 'a one-page list of risks with a score for each' },
      { term: 'likelihood', means: 'how probable a risk is in the coming year' },
      { term: 'impact', means: 'how serious the harm would be if the risk happened' },
      { term: 'scope', means: 'what a project covers and what it leaves out' },
      { term: 'starter kit', means: 'a short set of basic policies a small organization can begin with' },
    ],
    homework: {
      deed: 'Plan your starter kit: clinic, five scored risks and four dates',
      how: '1. Choose a clinic type and write one line on who works there and what they do.\n2. List five legal or ethical risks and score each likelihood × impact. Rank them.\n3. List the public pages you will use.\n4. Put four sittings on your calendar.\n5. Write your three-sentence plan and save everything in one folder named “Starter Kit.”',
      link: 'https://www.hhs.gov/hipaa/index.html',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'hca303-14',
    title: 'Project: draft the pages in plain language',
    minutes: 14,
    goals: [
      'Write a policy page with a purpose, who it covers, clear rules and who to call',
      'Turn a vague sentence into one a busy person can follow',
      'Estimate the drafting time for your pieces and finish the first four',
    ],
    steps: [
      {
        say: 'Today you draft. A staff member reads these pages at a busy desk, so your job is to make the right action easy to see.',
        board: {
          title: 'HCA 303 · Project: Drafting',
          lines: [
            'The anatomy of a policy page',
            'Plain words, short sentences',
            'The gifts and referrals rule',
            'Incident steps anyone can follow',
          ],
        },
      },
      {
        say: 'Every policy page has the same five parts. Use them every time.',
        board: {
          title: 'Anatomy of a policy',
          lines: [
            'PURPOSE: one sentence on why it exists',
            'WHO: whom the rule covers',
            'RULES: short “you must” and “you may not” lines',
            'ASK: who to talk to, with a name or role',
            'NO RETALIATION: you will not be punished for asking',
          ],
        },
      },
      {
        say: 'The code of conduct is your front page. It is short and it sets the tone.',
        board: {
          title: 'Code of conduct page',
          lines: [
            'We put the patient first and follow the law',
            'We keep patient information private',
            'We bill only for care that was given',
            'We ask when unsure, and we speak up when we see a problem',
          ],
        },
      },
      { say: 'Write the rule first and the reason second. People remember the rule, and a reason only helps once they have it.' },
      { say: 'Write at about an eighth-grade reading level or lower. Short sentences, active verbs, and “you.” This is not weaker. It is clearer.' },
      {
        say: 'Compare two versions of the same rule.',
        board: {
          title: 'Vague and clear',
          lines: [
            'VAGUE: Staff should attempt to avoid perceived conflicts.',
            'CLEAR: Tell your manager before you accept any gift',
            'from a vendor or a referral source.',
            'The clear one says who acts, what to do, and when.',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence is the clearest rule?',
          replies: ['Gifts should be approached with caution where possible', 'Staff are encouraged to consider the appearance of gifts', 'You may not accept cash or gift cards from any vendor or referring doctor', 'Gift matters may be reviewed from time to time'],
          right: 2,
          why: 'It names who, what is forbidden, and the exact items. The others use soft words that leave a busy person guessing.',
        },
      },
      { say: 'The gifts page needs this class’s ideas: nothing of value for referrals, fair market pay for real work, and everything in writing.' },
      { say: 'Say it without a statute number. A front desk worker needs “do not,” “tell,” and a name to call. The law behind it goes in your cover note.' },
      { say: 'Your incident page is steps for a bad day: the patient comes first, tell your manager, write the facts, use the hotline if you are afraid to.' },
      { say: 'Privacy goes on the same page: you look only at charts you need for your job, and a lost device or wrong fax goes to the privacy contact the same day.' },
      {
        check: {
          ask: 'An incident page says, “Report problems in a timely manner.” What is wrong with it?',
          replies: ['It is too long', 'It names no step, person or time, so a busy person cannot act', 'It mentions problems', 'It is too clear'],
          right: 1,
          why: 'A rule must say who, to whom and when: “Tell your manager the same day.” “Timely” can mean anything.',
        },
      },
      { say: 'Now plan your time. Writing takes longer than people expect, and the thinking counts. Count your own pace.' },
      {
        solve: {
          title: 'How long to draft',
          prompt: 'You draft about 15 words a minute, counting thinking time. Four pieces of 150 words each are due this sitting. About how many minutes of drafting is that?',
          answer: 40,
          unit: 'minutes',
          hints: [
            'Total words: 4 × 150.',
            '600 words ÷ 15 words a minute.',
          ],
          solution: '4 × 150 = 600 words. 600 ÷ 15 = 40 minutes.',
          after: 'Forty minutes fits one sitting. If your pace is slower, draft three pieces and leave the card for the next sitting.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'The gifts and referrals rule',
          kind: 'write',
          prompt: 'Write the rules part of your gifts and referrals page, four to seven sentences, in plain words. Start with `Gifts and referrals:`. Use must or may not. Cover referrals, fair market value, and who to ask.',
          starter: 'Gifts and referrals: ',
          tests: [
            { name: 'Starts with Gifts and referrals:', uses: '^\\s*Gifts and referrals:', flags: 'i' },
            { name: 'Uses must, may not or do not', uses: '\\bmust\\b|may not|do not|never', flags: 'i' },
            { name: 'Covers referrals', uses: 'refer', flags: 'i' },
            { name: 'Mentions fair market value or a fair price', uses: 'fair market|fair price|market (value|rate)', flags: 'i' },
            { name: 'Says who to ask', uses: 'manager|compliance|privacy|officer|supervisor', flags: 'i' },
            { name: 'Avoids soft words', lacks: 'try to|where possible|attempt to|if feasible', flags: 'i' },
            { name: '4 to 7 sentences', sentences: [4, 7] },
            { name: '50 to 120 words', words: [50, 120] },
          ],
          hints: [
            'Begin with what is forbidden: payments or gifts in exchange for sending or taking patients.',
            'Add that any deal with a doctor or vendor must be in writing at a fair market price, and tell staff whom to ask first.',
          ],
          solution: 'Gifts and referrals: You may not give or accept anything of value in return for sending or receiving patients. You may not accept cash or gift cards from any vendor or referring doctor. Any deal with a doctor or vendor must be in writing, for real work, at a fair market price. Never let a payment depend on how many patients someone sends. Tell your manager before you accept any gift. If you are unsure, ask the compliance contact before you answer.',
          review: 'A good rule is short, uses must and may not, names fair market value and writing, and tells staff whom to ask.',
          after: 'That page could be read in thirty seconds. Notice how every sentence tells someone what to do.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why should a policy page avoid words like “should attempt” and “where possible”?',
          look: ['clear', 'busy', 'action', 'guess'],
          model: 'Soft words leave a busy person guessing what to do. Clear words such as must, may not and tell your manager say who acts and what to do, so people follow them.',
        },
      },
      { say: 'Next, you test the draft, because the first draft always has holes.' },
    ],
    recap: [
      'A policy page has five parts: purpose, who it covers, rules, who to ask, and no retaliation.',
      'Write at about an eighth-grade level with short sentences and “you.” Use must, may not and tell your manager.',
      'Name who, what and when. Words like “timely” and “where possible” leave people guessing.',
      'Estimate your drafting time from your own pace, and draft in sittings you can finish.',
    ],
    words: [
      { term: 'policy', means: 'a written rule that tells people what to do and what not to do' },
      { term: 'plain language', means: 'short, clear writing aimed at an eighth-grade reading level or lower' },
      { term: 'purpose statement', means: 'one sentence saying why a policy exists' },
      { term: 'conflict of interest', means: 'a personal interest that could pull a person’s judgment away from the job' },
      { term: 'draft', means: 'a first version, written to be improved' },
    ],
    homework: {
      deed: 'Draft four pages: code of conduct, gifts rule, incident steps, ethics card',
      how: '1. Write each page in about 150 words using the five parts: purpose, who, rules, ask, no retaliation.\n2. The ethics card lists the four topics with one question each.\n3. Read each aloud once and shorten any sentence you stumble on.\n4. Save the four pages in your Starter Kit folder. Do not use real patient or employer information.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'hca303-15',
    title: 'Project: test the kit and improve it',
    minutes: 14,
    goals: [
      'Test the kit against the seven elements and three realistic scenarios',
      'Rewrite a vague rule into one that tells a person what to do',
      'Get a real reader’s feedback and use it',
    ],
    steps: [
      {
        say: 'A draft is a guess. Today you test it three ways, and fix what breaks. Real compliance work is mostly this: test, find the gap, fix.',
        board: {
          title: 'HCA 303 · Project: Testing',
          lines: [
            'Coverage: the seven elements',
            'Scenarios: three bad days',
            'Plain language: read it aloud',
            'A real reader’s feedback',
          ],
        },
      },
      { say: 'Test one is coverage. Put the seven elements down the page and write where your kit covers each. Be honest about blanks.' },
      {
        say: 'Here is the map. A small clinic will not have everything, but it should know what is missing.',
        board: {
          title: 'Coverage map',
          lines: [
            'Code of conduct and policies: pieces 2 to 4',
            'A compliance contact: named in the cover note',
            'Training: a plan to review the kit yearly',
            'A hotline or safe way to report: piece 4',
            'Auditing: a monthly check; discipline; fixing problems',
          ],
        },
      },
      { say: 'Test two is scenarios. Pick three bad days and walk your pages through each, line by line. See if a new staff member could follow them.' },
      {
        say: 'Use these three. They match the cases you worked in this class.',
        board: {
          title: 'Three scenarios',
          lines: [
            'A vendor offers the front desk $200 concert tickets',
            'A clerk opens her neighbor’s chart for no reason',
            'A patient with chest pain walks in with no insurance',
            'Does your kit give a clear, correct first step?',
          ],
        },
      },
      { say: 'The third matters. A small clinic is not under EMTALA, but staff must not send away a patient in danger. Call 911 and stay with him.' },
      {
        check: {
          ask: 'Scenario test: the kit says “contact someone” when a chart is snooped. What is the weakness?',
          replies: ['It names no person or time', 'It is too long', 'It mentions charts', 'It uses the word chart'],
          right: 0,
          why: 'A step must name who to tell and when, such as the privacy contact the same day. Otherwise a new employee cannot act on it.',
        },
      },
      {
        solve: {
          title: 'Scenario score',
          prompt: 'Your kit gave a clear, correct first step in 2 of the 3 scenarios. What percent of the scenarios did it handle?',
          answer: 66.7,
          tolerance: 0.5,
          unit: 'percent',
          accept: ['67%', '67', '66.7%', '66.7 percent'],
          hints: [
            '2 divided by 3.',
            '2 ÷ 3 = 0.667.',
          ],
          solution: '2 ÷ 3 = 0.667, about 67%. The scenario it missed shows you which page to fix first.',
          after: 'Not a grade, just a pointer. Fix the missed scenario, then test again.',
        },
      },
      { say: 'Test three is plain language. Read each page aloud. Wherever you stumble, shorten the sentence or swap the word.' },
      { say: 'Test four is a real reader. Hand one page to a friend or relative and ask: what must you do, and whom do you call? Do not explain it first.' },
      {
        check: {
          ask: 'Your reader says, “I would not know whom to call.” What is the best response?',
          replies: ['Tell her to read it again', 'Explain it to her and move on', 'Treat it as a gap and add a named contact or role to the page', 'Delete the page'],
          right: 2,
          why: 'Feedback you did not ask for in advance is the most useful kind. If a reader cannot act, the page failed, and the fix is on the page.',
        },
      },
      {
        say: 'Every test ends in a fix. Record each one the same way so you can see your own progress.',
        board: {
          title: 'The fix list',
          lines: [
            'FOUND: what failed in the test',
            'WHERE: which page or element',
            'CHANGE: the new words, copied in',
            'DATE: when you changed it',
            'RETEST: run the same test again',
          ],
        },
      },
      { say: 'Keep honest limits in the cover note: not reviewed by a lawyer, based on U.S. law and public sources, state rules differ, review it every year.' },
      { say: 'Keep a change list too: what you found, what you changed, and the date. It shows how you work, and it is the best thing to talk about in an interview.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Fix the vague rule',
          kind: 'write',
          prompt: 'Rewrite this vague sentence into a clear rule of one to three sentences: “Staff should try to avoid conflicts of interest where possible.” Say what to do, and whom to tell.',
          starter: 'Staff should try to avoid conflicts of interest where possible.',
          tests: [
            { name: 'Drops the soft words', lacks: 'try to|where possible|should|attempt|if possible', flags: 'i' },
            { name: 'Uses a clear verb', uses: '\\bmust\\b|may not|do not|tell|report|disclose', flags: 'i' },
            { name: 'Names a person or role', uses: 'manager|compliance|officer|supervisor|privacy', flags: 'i' },
            { name: 'Gives a time', uses: 'before|same day|within|first|today|right away', flags: 'i' },
            { name: '1 to 3 sentences', sentences: [1, 3] },
            { name: '12 to 60 words', words: [12, 60] },
          ],
          hints: [
            'Say what a conflict looks like in one example, such as a family member’s business.',
            'Then tell the person what to do and when: tell the manager before you act.',
          ],
          solution: 'If a family member owns a business that sells to the clinic, tell your manager before you take part in the decision. You may not vote on or approve that purchase. The manager records the conflict and picks someone else to decide.',
          review: 'A good rewrite replaces soft words with a clear action, a named person and a time.',
          after: 'The rewrite says who does what and when. A new hire could follow it on day one.',
        },
      },
      {
        note: {
          prompt: 'Name one gap your own tests would find in your kit, and the page where you will fix it.',
          example: 'The incident page names no person. I will add the privacy contact’s role to page 4.',
        },
      },
      { say: 'Next, the last sitting: assemble the kit, describe it honestly, and say it out loud.' },
    ],
    recap: [
      'Test a kit four ways: coverage against the seven elements, three scenarios, a read-aloud, and a real reader’s feedback.',
      'A scenario fails when its first step names no person or time. Fix the page, then test again.',
      'A reader who cannot act means the page failed, and the fix goes on the page.',
      'Keep honest limits and a change list. They show how you work.',
    ],
    words: [
      { term: 'coverage map', means: 'a list showing where a document covers each required element' },
      { term: 'scenario test', means: 'walking a realistic case through a policy to see if it works' },
      { term: 'gap', means: 'something a policy should cover but does not' },
      { term: 'change list', means: 'a dated record of what was found and changed' },
      { term: 'limits note', means: 'an honest statement of what a document does not do' },
    ],
    homework: {
      deed: 'Test the kit, fix three gaps and get a real reader’s note',
      how: '1. Make the coverage map for the seven elements and mark each covered, partly, or missing.\n2. Walk the three scenarios through your pages and write the first step each gives.\n3. Hand one page to a friend or relative, ask what they must do and whom to call, and write down their answer.\n4. Fix at least three gaps and record them in a change list with the date.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'hca303-16',
    title: 'Project: finish it, show it and say it',
    minutes: 14,
    goals: [
      'Assemble the kit as one clean, honest file',
      'Write a truthful résumé line for an independent project',
      'Give a 60-second interview answer and choose your next steps',
    ],
    steps: [
      {
        say: 'This is the last sitting. You finish the kit, learn how to describe it honestly, and plan what comes next in this field.',
        board: {
          title: 'HCA 303 · Project: Finish and Show',
          lines: [
            'Assemble one clean file',
            'A truthful résumé line',
            'A 60-second interview answer',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Finishing is a checklist. Go down it before you call the kit done.',
        board: {
          title: 'Finishing checklist',
          lines: [
            'Cover note first: purpose, limits, date, contact',
            'Then the other five pieces, in order, with headings',
            'No real patient, employee or employer information',
            'The “Training project, not legal advice” label',
            'One file, named clearly, saved as a PDF',
          ],
        },
      },
      { say: 'Name the file something a stranger understands, such as “Small Clinic Compliance Starter Kit, v1.” Put the date on the cover.' },
      { say: 'Never include a real private document from a job or a clinic, even blacked out. A portfolio piece must be entirely yours.' },
      {
        say: 'Now the résumé. Employers read it in seconds. Label the project as what it is and use a verb that shows what you did.',
        board: {
          title: 'A résumé line',
          lines: [
            'LABEL: Independent project',
            'VERB: Drafted, built, designed, tested',
            'WHAT: a six-page compliance and ethics kit',
            'CHECK: tested against 3 scenarios, revised 3 gaps',
            'Never claim a job, title or license you did not hold',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is honest and strong?',
          replies: ['Independent project: drafted a six-page starter kit and tested it against 3 scenarios', 'Compliance officer at a small clinic', 'Expert in health law and ethics', 'Wrote policies for a hospital'],
          right: 0,
          why: 'It labels the project, uses a clear verb and gives a check you can prove. The others claim a job, expertise or work you did not do.',
        },
      },
      { say: 'Numbers help when they are true: pages, scenarios tested, gaps fixed. Never invent a number. If you cannot count it, leave it out.' },
      {
        say: 'An interview answer has four parts. Aim for about a minute.',
        board: {
          title: 'The 60-second answer',
          lines: [
            'PROBLEM: what small clinics struggle with',
            'ACTION: what I built, in one breath',
            'CHECK: how I tested and what changed',
            'LEARNED: one lesson, and what I would do next',
          ],
        },
      },
      {
        solve: {
          title: 'How much fits in a minute',
          prompt: 'You speak at about 130 words a minute. A 90-second answer fits about how many words?',
          answer: 195,
          unit: 'words',
          hints: [
            '90 seconds is 1.5 minutes.',
            '130 × 1.5.',
          ],
          solution: '90 seconds = 1.5 minutes. 130 words × 1.5 = 195 words.',
          after: 'So a one-minute answer is only 130 words. That is shorter than you think.',
        },
      },
      {
        check: {
          ask: 'An interviewer asks about your project. Which answer part do most beginners forget?',
          replies: ['The name of the file', 'The font', 'How they tested it and what they changed', 'The date'],
          right: 2,
          why: 'Showing that you tested and revised proves you can find your own gaps. That is what employers want in compliance work.',
        },
      },
      { say: 'For a portfolio, put the PDF where a person can open it, such as a free cloud folder or your own page. Give the link only to people you choose.' },
      { say: 'Next steps. Entry roles near this work: patient access, health information, billing and coding, and compliance assistant.' },
      { say: 'Learn next: HIPAA, medical coding basics and how Medicare pays. The CHC credential from the Health Care Compliance Association asks for experience.' },
      { say: 'For management, see the American College of Healthcare Executives. Many managers earn a master’s degree; law school leads to health law.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'The résumé line',
          kind: 'write',
          prompt: 'Write a one-or-two-sentence résumé line for your kit. Start with `Independent project:`. Use a verb like drafted or built, say what you made, and give one number that is true.',
          starter: 'Independent project: ',
          tests: [
            { name: 'Starts with Independent project:', uses: '^\\s*Independent project:', flags: 'i' },
            { name: 'Uses an action verb', uses: 'drafted|built|designed|created|wrote|developed|tested', flags: 'i' },
            { name: 'Includes a number', uses: '\\d|\\b(six|three|four|five|seven)\\b', flags: 'i' },
            { name: 'Names the subject', uses: 'compliance|ethics|clinic|kit', flags: 'i' },
            { name: 'Claims no job or license', lacks: 'compliance officer|certified|licensed|employed|worked as', flags: 'i' },
            { name: '1 to 2 sentences', sentences: [1, 2] },
            { name: '15 to 45 words', words: [15, 45] },
          ],
          hints: [
            'Start with the label, then a verb: drafted a six-page compliance and ethics kit.',
            'Add how you checked it, with a true number, such as three scenarios tested.',
          ],
          solution: 'Independent project: Drafted a six-page compliance and ethics starter kit for a small clinic, then tested it against 3 realistic scenarios and revised 3 gaps.',
          review: 'A good résumé line is labeled as independent work, uses a strong verb, and gives true numbers without claiming a job.',
          after: 'Short, true and specific. A hiring manager can picture exactly what you did.',
        },
      },
      {
        explain: {
          ask: 'In your own words: say your project in a 60-second answer. Cover the problem, what you built, how you tested it, and what you learned.',
          look: ['problem', 'built', 'tested', 'learned'],
          model: 'Small clinics often have no written rules for gifts, privacy or incidents. I built a six-page starter kit, tested it against three bad-day scenarios and a real reader, and fixed three gaps. I learned that a rule must name who acts and when.',
        },
      },
      { say: 'You began with negligence and ethics and ended with a kit a clinic could use after review. That is a real step toward protecting patients.' },
    ],
    recap: [
      'Finish with a checklist: cover note, six pieces, no real private information, the honest label, one clean PDF.',
      'A résumé line for a project names it as independent work, uses a strong verb, and gives only true numbers.',
      'A 60-second answer has four parts: problem, action, check and lesson. Include how you tested and fixed it.',
      'Next steps: entry roles in health information, patient access, billing or compliance, plus HIPAA, coding and Medicare basics.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of work samples you can show an employer' },
      { term: 'independent project', means: 'work done on your own, labeled as such on a résumé' },
      { term: 'version', means: 'a numbered copy of a document, such as v1' },
      { term: 'credential', means: 'a certificate showing training or tested knowledge' },
      { term: 'CHC', means: 'Certified in Healthcare Compliance, a credential from the Health Care Compliance Association' },
      { term: 'health information', means: 'the field that manages patient records and their accuracy and privacy' },
    ],
    homework: {
      deed: 'Finish the kit as a PDF, add a résumé line, and say your answer aloud',
      how: '1. Write the cover note (purpose, limits, date, version, your named compliance contact), put it first with the other five pieces, and save one file as a PDF with a clear name and date.\n2. Run down the finishing checklist and tick each item.\n3. Write your résumé line and save it in the folder.\n4. Say your 60-second answer out loud once, timed with a phone, and trim it to a minute.\n5. Share the PDF with one trusted person and ask for one comment.',
      link: 'https://www.hcca-info.org/',
    },
  },
];

export const EXAM = [
  {
    ask: 'An experienced surgeon operates carefully and a known complication occurs. Experts agree any careful surgeon would have done the same. Which negligence element is missing?',
    replies: ['Breach of the standard of care', 'Duty', 'Damages', 'Venue'],
    right: 0,
    why: 'Care at the level a reasonably careful surgeon would give meets the standard. A bad outcome alone is not a breach, so the claim fails.',
  },
  {
    ask: 'A hospital-employed nurse makes a charting error that harms a patient on shift. Why can the hospital be liable even though it did not make the error?',
    replies: ['Hospitals are always liable for every bad outcome', 'Because the patient paid the hospital', 'Because nurses are not licensed', 'Respondeat superior: an employer answers for an employee’s negligence in the job'],
    right: 3,
    why: 'Respondeat superior makes an employer liable for an employee’s negligence within the scope of employment, whether or not the employer did anything wrong itself.',
  },
  {
    ask: 'After an error, a nurse wants to note in the patient’s chart that an incident report was filed. What is the better practice?',
    replies: ['Skip it; send the report to risk management, and chart only the facts of care', 'Do it, so the record is complete', 'Ask the patient to approve the wording', 'Mail it to the patient'],
    right: 0,
    why: 'Chart what happened and what care was given. The incident report goes to risk management separately, which helps protect its privilege.',
  },
  {
    ask: 'A physician’s imaging center pays her $100 for each Medicare patient she sends it. Which element makes this the Anti-Kickback Statute’s core case?',
    replies: ['It involves a hospital', 'It is in a state with an apology law', 'It is a payment tied to referrals of federal program patients', 'It is a civil dispute'],
    right: 2,
    why: 'Paying or taking something of value to induce referrals of federally paid care is what the statute forbids. Written labels do not change that.',
  },
  {
    ask: 'Dr. Ames owns half of a physical therapy clinic and refers her Medicare patients there. She never meant to profit from referrals. Under Stark…',
    replies: ['It is fine because she had no intent', 'It is a violation unless an exception fits, whatever her intent', 'It is fine because therapy is not a designated service', 'Only a criminal court can decide'],
    right: 1,
    why: 'Physical therapy is a designated health service, and ownership is a financial relationship. Stark has no intent element: no exception means a violation.',
  },
  {
    ask: 'A hospital keeps $40,000 it has just discovered Medicare overpaid it. Which is the safest course?',
    replies: ['Keep it quietly: it was Medicare’s mistake', 'Spend it on safety equipment first', 'Wait for Medicare to ask', 'Report and return it, generally within 60 days of identifying it'],
    right: 3,
    why: 'Knowingly keeping an identified overpayment can create False Claims Act liability. The rule is to report and return it, generally within 60 days.',
  },
  {
    ask: 'A compliance officer who answers only to the hospital’s CFO is a concern in an effective program because…',
    replies: ['CFOs are not allowed to supervise anyone', 'Officers should report to the CEO and board to keep their independence', 'Compliance should report to the lawyers', 'Compliance has no reporting line'],
    right: 1,
    why: 'Federal guidance expects a compliance officer with independence and direct access to the CEO and board. Under the CFO, financial pressure could bend the checks.',
  },
  {
    ask: 'A woman in active labor arrives at a Medicare hospital’s ER with no insurance. What does EMTALA require?',
    replies: ['Payment arrangements before any care', 'A transfer to a charity hospital at once', 'A screening exam and stabilizing care, whatever her ability to pay', 'Care only if a doctor knows her'],
    right: 2,
    why: 'EMTALA covers anyone who comes to the ER, including women in labor. The hospital must screen and stabilize first; payment questions cannot delay it.',
  },
  {
    ask: 'In a case, the wife says her husband once told her he never wanted to live on a machine. Under the four topics, where does that fact mainly belong?',
    replies: ['Patient preferences', 'Medical indications', 'Context', 'Quality of life only'],
    right: 0,
    why: 'What the patient wanted or would want is patient preferences, and it is the guide for a surrogate using substituted judgment.',
  },
  {
    ask: 'What is true of a hospital ethics committee’s advice on a hard case?',
    replies: ['It is a binding order', 'It replaces the court', 'It is advice that helps decisions be made carefully', 'It must favor the hospital’s lawyers'],
    right: 2,
    why: 'Ethics committees consult and recommend. The decision belongs to the patient or surrogate with the clinicians, so their advice is not binding.',
  },
  {
    ask: 'A jury finds a patient’s damages are $200,000 and the patient 60% at fault. The state bars recovery when the patient is over 50% at fault. What does he recover?',
    replies: ['$80,000', '$120,000', '$200,000', '$0'],
    right: 3,
    why: 'Over the 50% line, a modified comparative state gives him nothing. In a pure comparative state he would recover $80,000, which is why you check the state.',
  },
  {
    ask: 'A hospital pays a physician $4,000 a month to rent 1,000 square feet. Market rent is $30 per square foot per year. How much a year is above fair market value?',
    replies: ['$6,000', '$12,000', '$18,000', '$48,000'],
    right: 2,
    why: 'Market is 1,000 × $30 = $30,000 a year. Paid is $4,000 × 12 = $48,000. The difference, $18,000, is the red flag to explain.',
  },
  {
    ask: 'An auditor reviews a random sample of 50 claims and finds 8 with errors. What is the error rate?',
    replies: ['8%', '16%', '6%', '25%'],
    right: 1,
    why: 'Error rate is errors divided by claims reviewed: 8 ÷ 50 = 0.16, or 16%.',
  },
  {
    ask: 'An audit shows the hospital was overpaid by Medicare for several claims. What is generally required once the overpayment is identified?',
    replies: ['Report and return it, generally within 60 days', 'Keep it until Medicare asks', 'Spend it on safety first', 'Return it only if a whistleblower sues'],
    right: 0,
    why: 'Keeping an identified overpayment can lead to False Claims Act liability. The usual rule is to report and return it within 60 days, with a possible pause for a prompt investigation.',
  },
  {
    ask: 'After a patient is harmed by connecting tubes to the wrong port, which fix is strongest?',
    replies: ['Remind staff to double-check', 'Post a warning sign', 'Retrain all nurses', 'Switch to connectors that physically cannot join the wrong tubes'],
    right: 3,
    why: 'A forcing function removes the chance of the error. Reminders, signs and training depend on memory and fade.',
  },
  {
    ask: 'A manager says, “I think I know who called the hotline, so I’ll ask her about it.” What should the compliance officer do?',
    replies: ['Let him, it saves time', 'Ask her to put the report in writing', 'Stop him, protect the caller’s anonymity, and watch for retaliation', 'Close the case'],
    right: 2,
    why: 'Trust in the hotline depends on anonymity and no retaliation. Hunting for the reporter can silence future reports and can be unlawful retaliation.',
  },
  {
    ask: 'An unencrypted laptop with patient records is stolen. If the laptop had been properly encrypted and the key not stolen, what would change?',
    replies: ['Nothing; notice is always required', 'The data would not be “unsecured,” so notice may not be required, with a written assessment', 'The media must be told twice', 'HIPAA would not apply'],
    right: 1,
    why: 'Properly encrypted data is not unsecured protected health information. Notification may not be needed, though the assessment should be written down.',
  },
  {
    ask: 'Which résumé line honestly describes an independent class project?',
    replies: ['Independent project: drafted a six-page clinic compliance kit and tested it against 3 scenarios', 'Compliance officer for a small clinic', 'Certified health law expert', 'Managed a hospital’s compliance program'],
    right: 0,
    why: 'It labels the work as independent, uses a clear verb and gives a check that can be proved. The others claim a job, a credential or work that was not done.',
  },
  {
    ask: 'Risk A has likelihood 3 and impact 1. Risk B has likelihood 2 and impact 3. Which comes first, and by what scores?',
    replies: ['A, with 4 against 5', 'A, with 3 against 2', 'B, with 6 against 3', 'They tie at 6'],
    right: 2,
    why: 'Score = likelihood × impact. B is 2 × 3 = 6 and A is 3 × 1 = 3, so B is addressed first.',
  },
  {
    ask: 'Which sentence is the clearest rule for a busy front desk?',
    replies: ['Gifts should be handled with care where possible', 'Tell your manager before you accept any gift from a vendor', 'Staff are encouraged to be mindful of gifts', 'Gifts may be reviewed periodically'],
    right: 1,
    why: 'It names who acts, what to do and when. The others use soft words that leave a person guessing.',
  },
];
