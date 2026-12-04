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
];
