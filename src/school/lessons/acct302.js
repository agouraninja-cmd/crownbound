// ACCT 302 — Auditing. Professor Imelda Strzelecki, the Balance Room, in the Counting House.
// Sixteen lessons in four units and the final test; the shape is written at the top of ./index.js.
// Standards named are the real ones (AICPA for private companies, the PCAOB for public ones);
// the thresholds used in the worked examples (a 5% materiality benchmark, a 5% tolerable
// deviation rate) are common rules of thumb, and the lessons say so.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'acct302-1',
    title: 'What an audit is and who relies on it',
    minutes: 13,
    goals: [
      'Say what an audit gives and what it does not',
      'Tell an audit from a review and a compilation',
      'Name who relies on audited statements and who sets the rules',
    ],
    steps: [
      {
        say: 'Welcome to Auditing. A company says it earned five million dollars. Who checks? A stranger from outside, called an auditor. That is our subject.',
        board: {
          title: 'ACCT 302 · Auditing',
          lines: [
            'An audit is an independent examination of financial statements',
            'The auditor gives an OPINION: are they fairly presented?',
            '“In all material respects,” under the accounting rules',
          ],
        },
      },
      {
        say: 'First, who does what. Management prepares the financial statements and is responsible for them. The auditor does not write them; she examines them.',
        board: {
          title: 'Two roles',
          lines: [
            'Management: prepares the statements, owns them',
            'Auditor: independent; tests them; gives an opinion',
            'Same numbers, two different jobs',
          ],
        },
      },
      { say: 'Why is that needed? A lender or investor sits outside the company, and its managers want to look good. An independent check closes that gap.' },
      { say: 'So who relies on audited numbers? Banks making loans, investors buying shares, suppliers granting credit, regulators, and buyers pricing a purchase.' },
      {
        say: 'Now the key limit. An audit gives reasonable assurance: a high level, but not a guarantee.' },
      { say: 'It is not a search for every error, and it does not predict the future. Keep that in mind all semester.',
        board: {
          title: 'Reasonable assurance, not a guarantee',
          lines: [
            'Auditors test samples, not every entry',
            'Many numbers are estimates and judgments',
            'Colluding people can hide things',
            'High assurance, still not absolute',
          ],
        },
      },
      {
        check: {
          ask: 'After a clean audit, a company’s statements turn out to contain a small error in an estimate. Does that mean the audit failed?',
          replies: ['Yes, an audit guarantees no errors', 'Not necessarily: it gives reasonable assurance of no MATERIAL misstatement', 'Yes, auditors check every entry', 'No, because audits only look at cash'],
          right: 1,
          why: 'An audit aims at material misstatement, with reasonable assurance, using samples. A small immaterial error does not mean the audit was done wrongly.',
        },
      },
      {
        say: 'Accountants offer three levels of service on statements. Each gives a different amount of assurance, and the label tells readers how far to trust it.',
        board: {
          title: 'Three levels of service',
          lines: [
            'Audit: reasonable assurance; testing and an opinion',
            'Review: limited assurance; mostly inquiry and analysis',
            'Compilation: no assurance; arranging the numbers',
            'More assurance means more work and a higher fee',
          ],
        },
      },
      {
        check: {
          ask: 'A small shop owner wants an accountant to arrange her books into statements, with no testing or opinion. Which service is that?',
          replies: ['An audit', 'A review', 'A compilation', 'An internal audit'],
          right: 2,
          why: 'A compilation presents the owner’s numbers in statement form with no assurance. A review adds limited assurance, and an audit adds testing and an opinion.',
        },
      },
      {
        say: 'Who makes the rules? For private companies in the U.S., the AICPA sets auditing standards. For public companies, a board called the PCAOB does.',
        board: {
          title: 'Who sets the rules',
          lines: [
            'Private companies: AICPA auditing standards',
            'Public companies: PCAOB standards, overseen by the SEC',
            'PCAOB was created by the Sarbanes-Oxley Act of 2002',
            'Public companies must file audited statements',
          ],
        },
      },
      { say: 'Not every audit is of a company’s statements. An internal audit is done by the company’s own staff. Government audits check public money.' },
      { say: 'We study the financial statement audit, done by an outside firm. It is the one most people mean by the word audit.' },
      { say: 'The heart of it is independence, in fact and in appearance.' },
      { say: 'That means no ownership in the client, no management role there, and no pay that depends on the result.' },
      {
        say: 'Here is the shape of an audit, and the order of this course. Accept the client, plan and assess risk, test controls, gather evidence, then report.',
        board: {
          title: 'The audit, in five moves',
          lines: [
            '1. Accept the client; confirm independence',
            '2. Plan; assess risk and set materiality',
            '3. Understand and test internal controls',
            '4. Gather evidence; test the numbers',
            '5. Form an opinion and report',
          ],
        },
      },
      {
        lab: {
          title: 'Following one sale through the trail',
          at: 0,
          intro: 'Come over to the demonstration table. Beatrix has laid out one sale, from order to bank. A matching trail is what lets us trust a number.',
          steps: [
            { do: 'Start with the customer’s purchase order', see: 'Order 2207: 40 saddle bags at $25 each, $1,000 in all. It is dated June 3 and signed by the customer’s buyer.' },
            {
              do: 'Find the proof the goods left the building',
              ask: 'Which paper shows the 40 bags were actually shipped?',
              replies: ['The company’s sales invoice', 'The shipping document', 'The bank deposit slip'],
              right: 1,
              why: 'An invoice says a sale was billed. The shipping document shows the goods really left, which is the proof a sale occurred.',
            },
            { do: 'Match the invoice and the bank deposit', see: 'The invoice is $1,000 and so is the deposit, three weeks later. Beatrix: “Order, shipment, invoice, cash. The trail is complete, and I can believe that number.”' },
            {
              do: 'Look at a second sale with a missing shipping document',
              ask: 'There is an invoice for $8,000 but no shipping record. What does Beatrix do?',
              replies: ['Accept it, since the invoice exists', 'Dig in: the sale may not have happened or may be recorded early', 'Delete the sale from the ledger'],
              right: 1,
              why: 'A gap in the trail is where an auditor looks harder. Auditors do not delete entries; they find out why the support is missing and report it.',
            },
          ],
          record: 'In your own words: why does an auditor care that order, shipment, invoice and cash match?',
          after: 'A matching trail is evidence. A gap is a question. That is what auditors do all day.',
        },
      },
      { explain: { ask: 'In your own words: what does an audit give a reader, and what does it NOT give?', look: ['reasonable assurance', 'opinion', 'independent', 'material', 'guarantee', 'samples'], model: 'An audit gives an independent opinion, with reasonable assurance, that the statements are fairly presented in all material respects. It is not a guarantee: it uses samples and judgment, and it cannot promise there are no errors or fraud.' } },
      { pause: 'Questions about the roles, the three levels of service, or who sets the rules?' },
    ],
    recap: [
      'Management prepares the statements; the independent auditor examines them and gives an opinion.',
      'An audit gives reasonable assurance, not a guarantee; a review gives limited assurance; a compilation gives none.',
      'The AICPA sets standards for private company audits and the PCAOB for public ones.',
      'Independence, in fact and in appearance, is what makes an audit worth anything.',
    ],
    words: [
      { term: 'audit', means: 'an independent examination of statements, ending in an opinion' },
      { term: 'reasonable assurance', means: 'a high but not absolute level of comfort' },
      { term: 'independence', means: 'no ties that would bend the auditor’s judgment' },
      { term: 'review', means: 'a service with limited assurance, mostly inquiry and analysis' },
      { term: 'compilation', means: 'arranging a client’s numbers into statements, with no assurance' },
      { term: 'PCAOB', means: 'the board that sets audit standards for public companies' },
      { term: 'misstatement', means: 'an error or fraud that makes the statements wrong' },
    ],
    homework: {
      deed: 'Find a public company’s audit report and read its opinion paragraph',
      how: 'Search the SEC’s EDGAR for a company you know, open its latest annual report (Form 10-K) and find the report of the independent registered public accounting firm. Write down the auditor’s name and the key sentence of the opinion.',
      link: 'https://www.sec.gov/edgar/search/',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'acct302-2',
    title: 'Risk, materiality and internal controls',
    minutes: 14,
    goals: [
      'Use the audit risk model to decide how much to test',
      'Set a materiality amount and a lower performance level',
      'Test an internal control and spot a weakness',
    ],
    steps: [
      {
        say: 'An auditor cannot test everything. So the first question is: where could this be wrong, and how badly? Effort goes where the risk is.',
        board: {
          title: 'The audit risk model',
          lines: [
            'Audit risk = inherent × control × detection',
            'Inherent risk: how likely, before any controls',
            'Control risk: the controls fail to stop it',
            'Detection risk: the auditor’s tests miss it',
          ],
        },
      },
      { say: 'Inherent risk is the nature of the item. Cash is easy to steal. An estimate, like what customers will never pay, is subjective.' },
      { say: 'Control risk is about the company’s own systems. If controls are weak or ignored, a mistake can get through. The auditor tests them to find out.' },
      {
        say: 'Here is the neat part. The auditor cannot change inherent or control risk. The auditor controls only detection risk, by how much testing is done.',
        board: {
          title: 'Setting the dial',
          lines: [
            'Target audit risk, say 5%',
            'Inherent and control risk high: set detection risk LOW',
            'Low detection risk = more testing, bigger samples',
            'Risk low: less testing is enough',
          ],
        },
      },
      {
        check: {
          ask: 'Inventory is easy to miscount, and the warehouse controls are weak. What should the auditor do?',
          replies: ['Test less, to save time', 'Set detection risk low and test more', 'Skip it, since it is risky', 'Rely on management’s word'],
          right: 1,
          why: 'High inherent and control risk means the auditor must lower detection risk. That means more and better testing of the area.',
        },
      },
      {
        say: 'Next, materiality. An error is material if it could change the decision of a reasonable user of the statements. Both its size and its nature count.',
        board: {
          title: 'Materiality',
          lines: [
            'Planning materiality: often about 5% of pre-tax income',
            'A starting rule of thumb, not a law',
            'Pre-tax income $800,000 × 5% = $40,000',
            'Performance materiality: set LOWER, such as 75% = $30,000',
          ],
        },
      },
      { say: 'Why a lower performance level? Many small errors could add up. A lower working number leaves room for the ones the tests will miss.' },
      {
        check: {
          ask: 'Materiality is $40,000. An error of $9,000 would turn a small loss into a small profit. Could it still matter?',
          replies: ['No, it is under $40,000', 'Yes: it changes what users see, so its nature can make it material', 'No, only totals matter', 'Yes, every error is material'],
          right: 1,
          why: 'Size is not the only test. Flipping a loss into a profit, hiding a loan covenant breach or covering up fraud can matter even when the amount is small.',
        },
      },
      {
        say: 'Now internal control: the system a company builds to keep numbers reliable, protect assets and follow the rules. A standard guide is COSO.',
        board: {
          title: 'COSO: five parts of control',
          lines: [
            '1. Control environment (tone at the top)',
            '2. Risk assessment',
            '3. Control activities (the actual checks)',
            '4. Information and communication',
            '5. Monitoring',
          ],
        },
      },
      { say: 'The first part matters most. If managers shrug at the rules, staff will too. Auditors call this the tone at the top.' },
      { say: 'The best known control is segregation of duties. Three jobs go to three people: authorizing a transaction, recording it, and holding the asset.' },
      { say: 'Other controls: approvals before payment, bank reconciliations, locks on cash and inventory, and one person checking another’s work.' },
      { say: 'Why does fraud happen? Often three things meet: pressure, opportunity and a way to rationalize it. Controls can remove the opportunity.' },
      {
        check: {
          ask: 'One clerk opens the mail, lists the checks, posts the receipts and makes the deposit. Which control is missing?',
          replies: ['A bank reconciliation', 'Segregation of duties', 'An approval limit', 'A locked inventory room'],
          right: 1,
          why: 'One person controls the whole cycle, so a missing check could be hidden. Splitting the work among people lets each catch the other’s mistakes or theft.',
        },
      },
      { say: 'Controls have limits. Two people can collude, a manager can override them, and people make honest mistakes. So assurance stays reasonable.' },
      {
        lab: {
          title: 'Testing the purchase controls',
          at: 1,
          intro: 'Come over to the great ledgers. Beatrix will test the control that pays suppliers: no payment without a match of order, receiving report and invoice.',
          steps: [
            { do: 'Pull payment number one', see: 'Order 4410: 20 chairs. Receiving report: 20 chairs. Supplier invoice: 20 chairs, $1,600. All three agree. The control worked.' },
            {
              do: 'Pull payment number two',
              ask: 'The invoice bills 25 chairs, the receiving report shows 20, and the company paid for 25. What is it?',
              replies: ['Fine: the invoice governs', 'An exception: it paid for 5 chairs it never received'],
              right: 1,
              why: 'Payment was made without a match. That is a control deviation: the match was skipped or overridden.',
            },
            {
              do: 'Pull payment number three',
              ask: 'There is no purchase order, and the same person approved and recorded it. What is weak?',
              replies: ['Authorization and segregation of duties', 'The supplier’s prices', 'The bank’s records'],
              right: 0,
              why: 'A payment with no order and one person doing the approving and recording breaks both authorization and the split of duties.',
            },
            {
              do: 'Decide what the sample means',
              ask: 'Two of the 25 payments tested had exceptions, more than she planned to accept. What does Beatrix conclude?',
              replies: ['Controls are reliable; two is nothing', 'She cannot rely on them as much, so she tests the balances more', 'The company must have committed fraud'],
              right: 1,
              why: 'Too many exceptions mean the control cannot be relied on fully. The auditor widens the direct testing of the balances, called substantive tests. Exceptions are not proof of fraud.',
            },
          ],
          record: 'Describe one control you have seen in a store, a club or a job, and how it could fail.',
          after: 'Test the control; if it holds, test less. If it fails, test more. That is the logic of the whole audit.',
        },
      },
      {
        solve: {
          title: 'Performance materiality',
          prompt: 'Pre-tax income is $800,000. Planning materiality is 5% of it. Performance materiality is set at 75% of planning materiality. What is performance materiality?',
          answer: 30000,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$30,000'],
          hints: [
            'Planning materiality first: 5% of $800,000.',
            'Planning materiality is $40,000.',
            'Take 75% of $40,000.',
          ],
          solution: 'Planning materiality = 5% × 800,000 = $40,000. Performance materiality = 75% × 40,000 = $30,000.',
        },
      },
      {
        solve: {
          title: 'Setting detection risk',
          prompt: 'The auditor wants audit risk of 5%. Inherent risk is judged at 100% (1.0) and control risk at 50% (0.5). Audit risk = IR × CR × DR. What detection risk can the auditor accept, in percent?',
          answer: 10,
          tolerance: 0.1,
          unit: 'percent',
          accept: ['10%'],
          hints: [
            'Rearrange the model: DR = audit risk ÷ (IR × CR).',
            'IR × CR = 1.0 × 0.5 = 0.5.',
            '0.05 ÷ 0.5 = 0.10, which is 10%.',
          ],
          solution: 'DR = AR ÷ (IR × CR) = 0.05 ÷ (1.0 × 0.5) = 0.05 ÷ 0.5 = 0.10, or 10%. If control risk were higher, the allowed detection risk would be smaller and testing larger.',
          after: 'Weaker controls shrink what you may accept. More testing is the price.',
        },
      },
      { note: { prompt: 'In your own words: how does the strength of a company’s controls change how much the auditor tests?', example: 'If the controls work, I can…' } },
      { pause: 'Questions about the risk model, materiality or the controls?' },
    ],
    recap: [
      'Audit risk is inherent risk times control risk times detection risk; the auditor sets detection risk by how much testing is done.',
      'Materiality is what could change a reader’s decision; performance materiality is set lower to leave room for undetected errors.',
      'Internal control follows the COSO framework; segregation of duties splits authorizing, recording and holding assets.',
      'Test the controls: if they hold, test less; if they fail, test the numbers more.',
    ],
    words: [
      { term: 'inherent risk', means: 'how likely an error is before any controls' },
      { term: 'control risk', means: 'the chance the company’s controls fail to stop an error' },
      { term: 'detection risk', means: 'the chance the auditor’s tests miss an error' },
      { term: 'materiality', means: 'the size or nature of an error that could change a user’s decision' },
      { term: 'internal control', means: 'a company’s system for reliable numbers and protected assets' },
      { term: 'segregation of duties', means: 'splitting authorizing, recording and holding among people' },
      { term: 'COSO', means: 'the widely used framework for internal control' },
      { term: 'fraud triangle', means: 'pressure, opportunity and rationalization' },
    ],
    homework: {
      deed: 'Map who authorizes, records and holds cash in a place you know',
      how: 'Choose a place with money: a store register, a club treasury, a job. Write who authorizes spending, who records it and who holds the cash. Are two of them the same person? Write one control you would add.',
      link: 'https://www.coso.org',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'acct302-3',
    title: 'Evidence, sampling and testing',
    minutes: 14,
    goals: [
      'Judge evidence by how sufficient and how reliable it is',
      'Match a test to the assertion and the direction it needs',
      'Project a sample’s errors to a population',
    ],
    steps: [
      {
        say: 'An opinion is only as good as the evidence behind it. Auditors need enough evidence, and the right kind. Those two ideas have names.',
        board: {
          title: 'Evidence: two tests',
          lines: [
            'Sufficient: enough of it (quantity)',
            'Appropriate: relevant and reliable (quality)',
            'More of weak evidence does not fix weak evidence',
          ],
        },
      },
      {
        say: 'Some evidence is more reliable than other evidence. Here is the order of trust. It guides every choice the auditor makes about what to ask for.',
        board: {
          title: 'More reliable evidence',
          lines: [
            'Outside the company beats inside',
            'Seen directly beats told about',
            'Originals beat copies',
            'Evidence from strong controls beats weak controls',
          ],
        },
      },
      {
        check: {
          ask: 'To prove a $50,000 receivable exists, which is stronger evidence?',
          replies: ['The company’s own invoice copy', 'A written confirmation from the customer', 'The manager’s explanation', 'An email forwarded by the clerk'],
          right: 1,
          why: 'A reply sent directly to the auditor by the customer is outside, direct evidence. Documents and explanations from inside the company are weaker.',
        },
      },
      {
        say: 'Every number makes claims, called assertions. The auditor tests each claim. Learn these classic five, because every test is aimed at one of them.',
        board: {
          title: 'The assertions',
          lines: [
            'Existence: the asset is real; the sale happened',
            'Completeness: nothing is left out',
            'Rights and obligations: it is ours, or we owe it',
            'Valuation: it is at the right amount',
            'Presentation: it is shown and disclosed properly',
          ],
        },
      },
      { say: 'The tools are few. Inspect documents and assets. Observe a process. Ask. Confirm with outsiders. Recalculate. Reperform. Compare with an expectation.' },
      { say: 'Asking questions, called inquiry, is never enough alone. A good answer must be backed up by something you can see, count or confirm with someone else.' },
      {
        say: 'Direction matters. To test existence, go from the ledger to the documents. To test completeness, go from the documents to the ledger.',
        board: {
          title: 'Which direction?',
          lines: [
            'Existence: ledger → documents (is the entry real?)',
            'Completeness: documents → ledger (was it all recorded?)',
            'Tracing the wrong way tests the wrong assertion',
          ],
        },
      },
      {
        check: {
          ask: 'The auditor wants to know whether all shipments were billed. Where does she start?',
          replies: ['At the sales ledger, checking each entry', 'At the shipping documents, tracing each to an invoice', 'At the bank statement', 'At the owner’s forecast'],
          right: 1,
          why: 'To find sales that were never recorded, begin with shipments and see whether each reached the ledger. Starting from the ledger cannot reveal what is missing.',
        },
      },
      { say: 'You cannot test every item, so you sample. Statistical or judgment-based, it must represent the whole. Random picks help avoid bias.' },
      { say: 'Sample size grows when the tolerable error is small, when errors are expected, or when you want more confidence. Risky areas get bigger samples.' },
      {
        say: 'Then you project. A sample covers $100,000 of a $2,000,000 population and holds $2,000 of overstatement. Scale that up to the whole.',
        board: {
          title: 'Projecting a sample',
          lines: [
            'Error rate: 2,000 ÷ 100,000 = 2%',
            'Population $2,000,000 × 2% = $40,000 projected error',
            'Tolerable misstatement: $30,000',
            '40,000 > 30,000: the sample says NOT acceptable',
          ],
        },
      },
      { say: 'When the projection beats the tolerable amount, the auditor asks the client to correct the account, or widens the testing. She does not simply hope.' },
      { say: 'For controls the question is how often one failed. Four failures in 50 items is 8%. Compare it with a tolerable rate, often near 5%.' },
      { say: 'Two habits finish it. Write it all in workpapers, since unrecorded work cannot be shown. And keep professional skepticism: a questioning mind.' },
      {
        lab: {
          title: 'Counting the petty cash fund',
          at: 2,
          intro: 'Come to the vault door. Tomas is opening the petty cash box. Beatrix will count it unannounced, which is real observation evidence.',
          steps: [
            { do: 'Count the bills and coins in the box', see: 'The cash on hand is $187.40. The fund is meant to hold $500.00 in all, part cash and part signed receipts.' },
            { do: 'Add up the paid-out vouchers', see: 'The vouchers show $305.10 spent on postage, coffee and repairs. Cash plus vouchers: $492.50. Beatrix writes down the number.' },
            {
              do: 'Compare the total with the fund',
              ask: 'The fund should be $500.00. What is the difference?',
              replies: ['$7.50 over', '$7.50 short', '$12.50 short'],
              right: 1,
              why: '500.00 − 492.50 = $7.50 short. Some money or some receipts are missing.',
            },
            {
              do: 'Decide what Beatrix does next',
              ask: 'The amount is tiny. What does a skeptical auditor do?',
              replies: ['Ignore it, since it is immaterial', 'Ask for the cause, note it, and check whether it is a pattern', 'Add $7.50 to the box herself'],
              right: 1,
              why: 'One small gap may be nothing, but the cause matters and it could signal weak control over the box. Skepticism means asking and documenting. Auditors never fix the books themselves.',
            },
          ],
          record: 'What evidence would you want to prove the cash in a shop till at closing is real?',
          after: 'A surprise count is direct evidence the auditor made herself. That is among the strongest kinds.',
        },
      },
      {
        solve: {
          title: 'Projecting the error',
          prompt: 'A sample covers $100,000 of a $2,000,000 population and has $2,000 of overstatement. What is the projected error for the whole population?',
          answer: 40000,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$40,000'],
          hints: [
            'Find the error rate in the sample.',
            '2,000 ÷ 100,000 is 2%.',
            'Apply 2% to the $2,000,000 population.',
          ],
          solution: 'Error rate = 2,000 ÷ 100,000 = 2%. Projected error = 2% × 2,000,000 = $40,000. Equivalent: the population is 20 times the sample, and 20 × 2,000 = 40,000.',
        },
      },
      {
        solve: {
          title: 'The deviation rate',
          prompt: 'To test a control, Beatrix checks 50 items and finds the control failed in 4. What is the sample deviation rate, in percent?',
          answer: 8,
          tolerance: 0.01,
          unit: 'percent',
          accept: ['8%'],
          hints: [
            'Divide the failures by the items tested.',
            '4 ÷ 50 = 0.08.',
            'Write 0.08 as a percent.',
          ],
          solution: 'Deviation rate = 4 ÷ 50 = 0.08, or 8%. With a tolerable rate near 5%, the control cannot be relied on as hoped, so more substantive testing is needed.',
          after: 'An 8% result against a 5% limit: control not reliable. Test the numbers harder.',
        },
      },
      { explain: { ask: 'In your own words: why is a customer’s own confirmation stronger evidence than the company’s invoice?', look: ['outside', 'independent', 'direct', 'reliable', 'inside'], model: 'The confirmation comes straight from an outside party, so the company cannot change it. Evidence from outside the company, seen directly, is more reliable than the company’s own papers or explanations.' } },
      { pause: 'Questions about evidence, assertions, direction of testing or sampling?' },
    ],
    recap: [
      'Evidence must be sufficient in amount and appropriate in quality; outside, direct, original evidence is the most reliable.',
      'Tests aim at assertions such as existence and completeness, and direction matters: ledger to documents or the reverse.',
      'Inquiry alone is never enough; back answers with something seen, counted or confirmed.',
      'Project a sample’s errors to the population and compare with the tolerable amount; compare control failures with a tolerable rate.',
    ],
    words: [
      { term: 'assertion', means: 'a claim in the statements the auditor tests, like existence' },
      { term: 'confirmation', means: 'direct written proof from an outside party' },
      { term: 'inquiry', means: 'asking questions; weak without backup' },
      { term: 'substantive test', means: 'a test of the balances and transactions themselves' },
      { term: 'tolerable misstatement', means: 'the most error the auditor will accept in an account' },
      { term: 'deviation', means: 'a failure of a control in a tested item' },
      { term: 'professional skepticism', means: 'a questioning mind and an alert eye for the unexpected' },
      { term: 'workpapers', means: 'the auditor’s written record of what was done and found' },
    ],
    homework: {
      deed: 'Test ten of your own transactions against receipts and note exceptions',
      how: 'Open a bank or card statement. Pick ten transactions without choosing favorites, for example every third line. For each one find a receipt, an email or a note that backs it up. Record how many you could support and how many are exceptions.',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'acct302-4',
    title: 'Audit reports and professional ethics',
    minutes: 13,
    goals: [
      'Read the four kinds of audit opinion',
      'Match a finding to the right opinion',
      'Spot threats to independence and name the ethical duties',
    ],
    steps: [
      {
        say: 'Everything an auditor does leads to one thing: the report. Most readers see only this. So it is worth knowing exactly what each kind of opinion says.',
        board: {
          title: 'Four kinds of opinion',
          lines: [
            'Unmodified (“clean”): fairly presented',
            'Qualified: fair EXCEPT for one matter',
            'Adverse: NOT fairly presented',
            'Disclaimer: auditor cannot give an opinion',
          ],
        },
      },
      { say: 'The clean opinion says the statements present fairly, in all material respects, the financial position and results, under U.S. accounting standards.' },
      { say: 'Notice the careful words. It does not say accurate or perfect. It says fairly, in all material respects. That is reasonable assurance in print.' },
      {
        say: 'When the auditor finds a problem, the opinion depends on two things: is it material, and is it pervasive, meaning spread through the statements?',
        board: {
          title: 'Which opinion?',
          lines: [
            'Material, but confined to one area: qualified',
            'Material and pervasive: adverse',
            'Cannot get evidence, confined to one area: qualified',
            'Cannot get evidence, pervasive: disclaimer',
          ],
        },
      },
      {
        check: {
          ask: 'Inventory is overstated by a material amount, only in one account, and management refuses to correct it. What opinion fits?',
          replies: ['Unmodified', 'Qualified: fair except for the inventory', 'Adverse', 'Disclaimer'],
          right: 1,
          why: 'The problem is material but confined to one area, so the auditor says the statements are fair EXCEPT for it. Adverse is for pervasive misstatement.',
        },
      },
      { say: 'A report today puts the opinion first, then the basis for it. It also says what management is responsible for and what the auditor is responsible for.' },
      { say: 'Auditors also judge going concern: will the company likely survive the next year or so?' },
      { say: 'If there is serious doubt, it must be disclosed, and the report says so. A reader should never be surprised by a collapse.' },
      { say: 'Reports on public companies also describe critical audit matters: the hardest, most subjective parts of the audit, where judgment was toughest.' },
      {
        check: {
          ask: 'A client will not let the auditor observe inventory or see its records, and this affects nearly everything. Which opinion fits?',
          replies: ['Unmodified', 'Qualified', 'Adverse', 'Disclaimer of opinion'],
          right: 3,
          why: 'When evidence is missing across the statements, the auditor cannot form an opinion at all, and says so. A disclaimer is not a judgment that the statements are wrong.',
        },
      },
      {
        say: 'Now ethics. The profession’s code rests on a few duties. They are what make an auditor’s signature worth something to a stranger.',
        board: {
          title: 'The auditor’s duties',
          lines: [
            'Integrity: honest, straightforward',
            'Objectivity: free of bias and conflict',
            'Independence: in fact and in appearance',
            'Due care: competent and diligent work',
            'Professional skepticism: a questioning mind',
          ],
        },
      },
      {
        say: 'Independence faces threats. Self-interest: owning client stock. Self-review: auditing books you kept. Also familiarity, advocacy, intimidation.',
        board: {
          title: 'Threats to independence',
          lines: [
            'Self-interest: own stock, fees hang on the result',
            'Self-review: audit your own work',
            'Familiarity: too close to the client’s people',
            'Advocacy: arguing for the client. Intimidation: pressure',
          ],
        },
      },
      { say: 'The safeguards: decline the work, remove the conflict, add a second reviewer.' },
      { say: 'For public clients the law also bars some extra services and requires an independent audit committee.' },
      { say: 'Auditors also keep client information confidential, unless the law, a court or professional standards require otherwise. Trust runs both ways.' },
      {
        check: {
          ask: 'A firm keeps a client’s books all year and then audits those same books. What is the main threat?',
          replies: ['Familiarity only', 'Self-review: the firm would be checking its own work', 'Intimidation', 'No threat; it knows the books well'],
          right: 1,
          why: 'Auditing numbers you produced is a self-review threat, since you are unlikely to find your own mistakes. Knowing the books well does not make that independent.',
        },
      },
      {
        lab: {
          title: 'Reading three audit reports',
          at: 0,
          intro: 'Come to the demonstration table. Beatrix has three real-style opinion paragraphs. Read each carefully and name the opinion.',
          steps: [
            {
              do: 'Read the first paragraph',
              ask: '“…present fairly, in all material respects, the financial position… in accordance with U.S. GAAP.” Which opinion?',
              replies: ['Unmodified', 'Qualified', 'Disclaimer'],
              right: 0,
              why: 'No exceptions and no refusal: this is the clean, unmodified opinion.',
            },
            {
              do: 'Read the second paragraph',
              ask: '“Except for the effects of the inventory matter described below, the statements present fairly…” Which opinion?',
              replies: ['Unmodified', 'Qualified', 'Adverse'],
              right: 1,
              why: 'The words “except for” are the mark of a qualified opinion: fair, apart from one confined matter.',
            },
            {
              do: 'Read the third paragraph',
              ask: '“We do not express an opinion on the financial statements.” Why would an auditor write this?',
              replies: ['The statements were wrong', 'Enough evidence could not be obtained', 'The fee was unpaid'],
              right: 1,
              why: 'A disclaimer means the auditor could not get enough evidence to form an opinion. It is not a finding that the statements are false.',
            },
            { do: 'Look at the signature block', see: 'Each report is signed by the firm and dated the day the evidence was complete. Beatrix: “The signature says I stand behind this. That is why I do not sign easily.”' },
          ],
          record: 'Would you trust a company more after a clean opinion, or after a qualified one? Why?',
          after: 'A few careful words carry the whole audit. Learn to read them and you can read any annual report.',
        },
      },
      {
        solve: {
          title: 'Adding up the uncorrected errors',
          prompt: 'Inventory is overstated $14,000, receivables overstated $9,000 and an expense understated $21,000, none of it corrected. What is the total? Materiality is $40,000.',
          answer: 44000,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$44,000'],
          hints: [
            'Add the three uncorrected errors together.',
            '14,000 + 9,000 = 23,000.',
            '23,000 + 21,000 gives the total. Compare it with $40,000.',
          ],
          solution: '14,000 + 9,000 + 21,000 = $44,000. That is more than the $40,000 materiality, so together the uncorrected errors are material even though each one is smaller.',
          after: 'Small errors add up. Auditors weigh the total as well as each error.',
        },
      },
      {
        solve: {
          title: 'Which opinion?',
          prompt: 'Those $44,000 of errors are material but only in inventory, receivables and one expense, not pervasive. Management will not correct them. Which opinion is given? Type one word.',
          answer: 'qualified',
          accept: ['a qualified opinion', 'qualified opinion'],
          hints: [
            'Is it material? Yes. Is it pervasive? No.',
            'Material but confined to a few areas points to “fair, except for…”.',
            'The word is qualified.',
          ],
          solution: 'The total is material, but not pervasive, so the auditor says the statements are fair EXCEPT for those matters: a qualified opinion. If it were pervasive the opinion would be adverse.',
        },
      },
      { note: { prompt: 'In your own words: what is the difference between a qualified opinion and a disclaimer of opinion?', example: 'A qualified opinion says… but a disclaimer says…' } },
      { pause: 'Questions about the opinions, independence or the auditor’s duties?' },
    ],
    recap: [
      'There are four opinions: unmodified, qualified, adverse and disclaimer, set by whether a problem is material and pervasive.',
      'A clean opinion says “fairly, in all material respects”, never “accurate” or “perfect”.',
      'The auditor’s duties are integrity, objectivity, independence, due care and professional skepticism.',
      'Independence is threatened by self-interest, self-review, familiarity, advocacy and intimidation, and each has safeguards.',
    ],
    words: [
      { term: 'unmodified opinion', means: 'the clean opinion: statements fairly presented' },
      { term: 'qualified opinion', means: 'fair, except for one stated material matter' },
      { term: 'adverse opinion', means: 'statements are not fairly presented' },
      { term: 'disclaimer', means: 'no opinion, because enough evidence could not be gathered' },
      { term: 'pervasive', means: 'spread through many parts of the statements' },
      { term: 'going concern', means: 'the company’s ability to keep operating for about a year' },
      { term: 'critical audit matter', means: 'a hard audit judgment described in a public company report' },
    ],
    homework: {
      deed: 'Read one real audit report and name its opinion and one key matter',
      how: 'Open a public company’s annual report (Form 10-K) on SEC EDGAR or its investor page. Find the audit report. Write: the firm, the date, which of the four opinions it is, and one critical audit matter, if listed, in your own words.',
      link: 'https://www.sec.gov/edgar/search/',
    },
  },

  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'acct302-5',
    title: 'Practice: materiality and risk on a real client',
    minutes: 13,
    goals: [
      'Choose a materiality benchmark that fits the client',
      'Use preliminary analytics to find where the risk is',
      'Catch the planning mistakes auditors really make',
    ],
    steps: [
      {
        say: 'Unit one gave you risk and materiality. Now a real client with messy numbers. We start with the plan, because the plan decides the rest.',
        board: {
          title: 'ACCT 302 · Practice: Plan a Real Audit',
          lines: [
            'Pick the right materiality benchmark',
            'Compare this year with last to find risk',
            'Then hunt the planning mistakes',
          ],
        },
      },
      { say: 'Meet Hartwell Outfitters, a chain of outdoor shops. Revenue is $12 million. Pre-tax income fell from $900,000 last year to $150,000 this year.' },
      {
        say: 'Five percent of pre-tax income is the usual start. But income here swung hard and is nearly gone. A tiny benchmark would make the audit endless.',
        board: {
          title: 'Choosing a benchmark',
          lines: [
            'Steady profit: about 5% of pre-tax income',
            'Near break-even or a loss: 0.5%–1% of revenue',
            'Asset-heavy, little income: 1%–2% of total assets',
            'Nonprofit: often 0.5%–2% of total expenses',
            'Rules of thumb; firms set their own',
          ],
        },
      },
      { say: 'The benchmark must fit what readers watch. Lenders to Hartwell watch sales and stock, and its profit this year says little about its size.' },
      { say: 'So for Hartwell many auditors would use revenue instead. Half a percent of $12 million is $60,000. Write down why you chose it. Reviewers will ask.' },
      {
        check: {
          ask: 'A city food bank has almost no profit or loss by design. Which benchmark fits it best?',
          replies: ['5% of pre-tax income', 'A share of total expenses', 'Its number of volunteers', 'The bank balance on one day'],
          right: 1,
          why: 'A nonprofit aims to spend what it raises, so income is near zero. Its total expenses show the size of its activity, so a small share of them is a common benchmark.',
        },
      },
      { say: 'Next, preliminary analytics. Before testing anything, put this year beside last year and ask: what moved, and does the story explain it?' },
      {
        say: 'Hartwell’s sales fell 4%, yet its gross margin rose six points. Prices did not rise. That gap is a risk. Costs may be understated or stock overstated.',
        board: {
          title: 'Hartwell: this year beside last',
          lines: [
            'Revenue: $12.5M → $12.0M (down 4%)',
            'Gross margin: 38% → 44%',
            'Inventory: $2.1M → $2.9M, while sales fell',
            'Receivables days: 31 → 52',
            'Each odd move is a question for the plan',
          ],
        },
      },
      { say: 'Stock that piles up while sales fall may be slow or outdated. Receivables that take longer to collect may include doubtful or invented sales.' },
      { say: 'You do not conclude anything yet. An analytic points; testing proves. You write each odd move as a risk and link it to the work that will answer it.' },
      {
        lab: {
          title: 'Reading Hartwell’s numbers for risk',
          at: 1,
          intro: 'Come to the great ledgers. Beatrix has this year and last year side by side. Help her decide where the audit should dig.',
          steps: [
            { do: 'Read the two years', see: 'Revenue $12.5M then $12.0M. Cost of goods sold $7.75M then $6.72M. Inventory $2.1M then $2.9M. Store count unchanged at 14.' },
            {
              do: 'Work out this year’s gross margin',
              ask: 'Revenue $12.0M and cost of goods sold $6.72M. What is the gross margin?',
              replies: ['38%', '44%', '56%'],
              right: 1,
              why: 'Gross profit is 12.0 − 6.72 = $5.28M, and 5.28 ÷ 12.0 = 44%. Last year it was 38%.',
            },
            {
              do: 'Ask the client why',
              ask: 'The controller says “we just bought better.” What does Beatrix do with that answer?',
              replies: ['Accept it and move on', 'Note it, then look for evidence such as supplier prices', 'Call it fraud'],
              right: 1,
              why: 'An explanation is evidence only when it is backed up. She checks supplier invoices and cost changes before she believes it.',
            },
            { do: 'Write the risk in the plan', see: 'Beatrix writes: “Margin up six points with falling sales. Risk: inventory and cost of sales. Response: attend the count, test pricing, test cutoff.”' },
          ],
          record: 'In your own words: why is an explanation from the client not enough by itself?',
          after: 'Odd numbers become a written risk with a planned response. That is a real audit plan.',
        },
      },
      {
        say: 'Here are the planning mistakes reviewers find again and again. Learn to see them in your own work first.',
        board: {
          title: 'Four planning mistakes',
          lines: [
            'Using last year’s materiality without a fresh look',
            'A benchmark that swings, like a near-zero profit',
            'An analytic with no expectation set first',
            'A risk listed but no test planned to answer it',
          ],
        },
      },
      { say: 'The third one is subtle. Decide what you expect before you look. Otherwise every number seems fine, because you explain it after the fact.' },
      {
        check: {
          ask: 'Beatrix lists “receivables days up from 31 to 52” as a risk, but no procedure follows it. What is wrong?',
          replies: ['Nothing; listing it is enough', 'Every risk needs a planned response, such as confirmations', 'Receivables are never risky', 'She should delete the risk'],
          right: 1,
          why: 'A risk written down but never answered leaves the audit open. Each assessed risk should link to tests that address it, such as confirmations and testing collections.',
        },
      },
      {
        solve: {
          title: 'Materiality on revenue',
          prompt: 'Hartwell’s profit is near zero, so the auditor uses 0.5% of revenue. Revenue is $12,000,000. What is planning materiality?',
          answer: 60000,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$60,000'],
          hints: [
            '0.5% is 0.005.',
            'Multiply 12,000,000 by 0.005.',
          ],
          solution: '0.5% × 12,000,000 = 0.005 × 12,000,000 = $60,000. Five percent of this year’s $150,000 income would have been only $7,500, far too small for a $12 million business.',
          after: '$60,000, with the reason written beside it. That is how a reviewer wants to see it.',
        },
      },
      {
        solve: {
          title: 'Receivables days',
          prompt: 'Receivables at year end are $1,710,000 and revenue is $12,000,000. Days sales outstanding = receivables ÷ revenue × 365. What is it, to the nearest day?',
          answer: 52,
          unit: 'days',
          hints: [
            'Divide 1,710,000 by 12,000,000 first.',
            'That is 0.1425. Multiply by 365.',
          ],
          solution: '1,710,000 ÷ 12,000,000 = 0.1425. 0.1425 × 365 = 52.0 days. Last year it was 31, so customers are taking three weeks longer to pay.',
        },
      },
      { explain: { ask: 'In your own words: why might an auditor use revenue instead of pre-tax income to set materiality?', look: ['profit', 'break-even', 'swing', 'stable', 'size'], model: 'When profit is near zero or swings a lot, 5% of it is tiny and unstable. Revenue is steadier and shows the size of the business, so a small share of revenue gives a sensible materiality.' } },
      { pause: 'Questions about benchmarks, the analytics, or turning a risk into a test?' },
      { say: 'Good planning saves weeks. An hour spent here tells the team where to send its best people, and where a light touch is enough.' },
      { say: 'For homework you will run the same analytics on a real company. Its numbers are public, and they tell a story if you set an expectation first.' },
    ],
    recap: [
      'Choose a materiality benchmark that fits: income when steady, revenue or assets when profit is near zero, expenses for a nonprofit.',
      'Preliminary analytics compare years with an expectation set first; odd moves become written risks.',
      'An analytic points and testing proves; a client’s explanation needs evidence behind it.',
      'Every risk in the plan links to a test that answers it.',
    ],
    words: [
      { term: 'benchmark', means: 'the base, such as income or revenue, that materiality is a share of' },
      { term: 'preliminary analytics', means: 'comparing numbers at the start of an audit to find risk' },
      { term: 'gross margin', means: 'gross profit as a share of revenue' },
      { term: 'days sales outstanding', means: 'receivables ÷ revenue × 365: how long customers take to pay' },
      { term: 'expectation', means: 'what the auditor predicts a number should be, before looking' },
    ],
    homework: {
      deed: 'Run preliminary analytics on a real company’s two years',
      how: 'On SEC EDGAR, open a company’s latest 10-K. Copy revenue, cost of sales, receivables and inventory for both years into a spreadsheet. Before you calculate, write what you expect. Then work out gross margin and receivables days, and write one risk an auditor should test.',
      link: 'https://www.sec.gov/edgar/search/',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'acct302-6',
    title: 'Practice: testing a control with a sample',
    minutes: 13,
    goals: [
      'Plan a test of a control: population, deviation and sample size',
      'Judge a sample’s deviation rate against the tolerable rate',
      'Avoid the sampling mistakes that spoil a test',
    ],
    steps: [
      {
        say: 'Last unit you saw a control tested. Now you will plan one yourself, from the population to the answer. This is called attribute sampling.',
        board: {
          title: 'ACCT 302 · Practice: Test a Control',
          lines: [
            'What is the control, and what is a failure?',
            'Which population, and how many to test?',
            'Count the failures and judge',
          ],
        },
      },
      { say: 'The client is Hartwell again. The control: every supplier payment over $5,000 is approved by the controller before it is paid.' },
      {
        say: 'Before you pick a single item, write these four things down. Most bad tests go wrong here, not later.',
        board: {
          title: 'Plan the test',
          lines: [
            'Control: payments over $5,000 approved first',
            'Deviation: no approval, or approved after payment',
            'Population: ALL payments over $5,000 this year',
            'Tolerable rate: the most failures you can accept, e.g. 5%',
          ],
        },
      },
      { say: 'The tolerable deviation rate is a judgment. If you plan to rely heavily on the control, set it low. Five percent is a common rule of thumb.' },
      {
        say: 'Sample size comes from tables in the AICPA sampling guide or firm software. Lower tolerable rates and more expected errors mean bigger samples.',
        board: {
          title: 'Sample size, 95% confidence, 5% tolerable',
          lines: [
            'Expect 0% deviations: about 59 items',
            'Expect 1% deviations: about 93 items',
            'Expect more: the sample grows fast',
            'Pick items at random across the whole year',
          ],
        },
      },
      { say: 'Random means every payment had a chance. Spread the picks over all twelve months, not just December, or you only learn about December.' },
      {
        check: {
          ask: 'Beatrix wants to test the approval control for the whole year. Which way of picking is sound?',
          replies: ['The 59 largest payments', 'Random picks across all twelve months', 'Whatever is on top of the file', 'Only last month’s payments'],
          right: 1,
          why: 'Random selection across the whole period lets the result stand for the population. The largest items or one month alone could miss how the control worked the rest of the year.',
        },
      },
      { say: 'Now she tests 60 payments and finds 1 with no approval. The sample rate is 1 out of 60, about 1.7%. Well under 5%? Yes. But wait.' },
      {
        say: 'A sample is not the whole. The true rate could be higher. So auditors add an allowance for sampling risk and compare that upper limit.',
        board: {
          title: 'Judging the result',
          lines: [
            'Sample rate: 1 ÷ 60 = 1.7%',
            'Upper limit, from the table: about 7.7%',
            '7.7% is over the 5% tolerable rate',
            'So: rely on the control less; test balances more',
          ],
        },
      },
      { say: 'That surprises people. A sample rate under the limit can still fail the test, once sampling risk is counted. The upper limit is what you judge.' },
      { say: 'Also look at the WHY of each deviation. A payment sneaked through by the person who also records payments is worse than a lost signature.' },
      {
        check: {
          ask: 'Item 23 in the sample has no supporting papers at all. The client cannot find them. How should Beatrix count it?',
          replies: ['Skip it and pick another', 'As a deviation', 'As passed, since it was probably fine', 'Leave it out of the count'],
          right: 1,
          why: 'Missing support means she cannot show the control worked, so it counts as a deviation. Swapping it for an easier item would bias the sample.',
        },
      },
      {
        say: 'Three more mistakes to avoid: testing the wrong population, stopping when the first items pass, and quietly widening the tolerable rate afterwards.',
      },
      {
        solve: {
          title: 'The sample deviation rate',
          prompt: 'Beatrix tests 80 payments for approval and finds 3 without it. What is the sample deviation rate, in percent? Give one decimal place.',
          answer: 3.75,
          tolerance: 0.06,
          unit: 'percent',
          accept: ['3.8', '3.8%', '3.75%'],
          hints: [
            'Rate = deviations ÷ items tested.',
            '3 ÷ 80 = 0.0375. Turn it into a percent.',
          ],
          solution: '3 ÷ 80 = 0.0375 = 3.75%, about 3.8%. Next she reads the upper limit from the table, adding the allowance for sampling risk, and compares that with her tolerable rate.',
        },
      },
      {
        solve: {
          title: 'Pass or fail?',
          prompt: 'The tolerable rate is 5%. With the allowance for sampling risk, the upper deviation limit for this sample is about 9.6%. Can Beatrix rely on the control as planned? Type yes or no.',
          answer: 'no',
          accept: ['no, she cannot', 'cannot'],
          hints: [
            'Compare the upper limit, not the sample rate, with the tolerable rate.',
            '9.6% is more than 5%.',
          ],
          solution: 'The upper limit, about 9.6%, is over the 5% tolerable rate, so the control cannot be relied on as planned. She reduces reliance and does more substantive testing of the payments and payables.',
          after: 'Judge the upper limit. That one habit separates a real test from a guess.',
        },
      },
      { note: { prompt: 'In your own words: why is a sample rate under the tolerable rate not always a pass?', example: 'Because a sample is only part of…' } },
      { pause: 'Questions about planning the test, sample sizes or judging the result?' },
      { say: 'Your homework is a small control test of your own. Pick a habit you claim to keep, and test whether it really held.' },
    ],
    recap: [
      'Plan first: the control, what counts as a deviation, the whole population, and the tolerable rate.',
      'Pick items at random across the whole period; sample size grows as tolerable rate falls or expected errors rise.',
      'Judge the upper deviation limit, with sampling risk added, against the tolerable rate.',
      'Missing support is a deviation; never swap a hard item for an easy one.',
    ],
    words: [
      { term: 'attribute sampling', means: 'testing a sample for whether a control was done, yes or no' },
      { term: 'deviation', means: 'one instance where a control was not done as designed' },
      { term: 'tolerable deviation rate', means: 'the highest failure rate the auditor can accept and still rely on the control' },
      { term: 'upper deviation limit', means: 'the sample rate plus an allowance for sampling risk' },
      { term: 'sampling risk', means: 'the chance a sample gives a different answer than the whole would' },
      { term: 'population', means: 'every item the conclusion is meant to cover' },
    ],
    homework: {
      deed: 'Test one of your own habits as an auditor would test a control',
      how: 'Choose a rule you set yourself, such as “I log every purchase” or “I check my bank app each Sunday.” Write the control, what a deviation is and the population (last month). Pick 15 days or items at random, test each, and write the deviation rate and what you conclude.',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'acct302-7',
    title: 'Practice: confirmations, bank reconciliations and cutoff',
    minutes: 14,
    goals: [
      'Run a confirmation and handle a customer who does not reply',
      'Test a bank reconciliation to the bank’s own records',
      'Find sales and costs recorded in the wrong year',
    ],
    steps: [
      {
        say: 'Today three tests every staff auditor runs in their first busy season: confirmations, the bank reconciliation, and cutoff. Hands on.',
        board: {
          title: 'ACCT 302 · Practice: Three Workhorse Tests',
          lines: [
            'Confirmations: ask outsiders directly',
            'Bank reconciliation: does cash really agree?',
            'Cutoff: is each item in the right year?',
          ],
        },
      },
      { say: 'A confirmation asks an outside party to state a balance straight to the auditor. Banks and customers are the usual ones.' },
      {
        say: 'The auditor controls the whole trip. She checks the address, sends the request herself, and the answer comes back to her, not to the client.',
        board: {
          title: 'Running a confirmation',
          lines: [
            'Positive: the customer replies either way',
            'Negative: reply only if the balance is wrong (weaker)',
            'Auditor sends and receives; client never touches it',
            'Banks: often through an electronic platform',
            'No reply: alternative procedures',
          ],
        },
      },
      { say: 'Many bank confirmations now go through secure online platforms, such as Confirmation.com. It saves weeks and is harder to fake.' },
      { say: 'If a customer never replies, you do not just accept the balance. Look at cash received after year end for that invoice, and the shipping papers.' },
      {
        check: {
          ask: 'The client offers to collect the signed confirmations from customers and hand them over. What should the auditor say?',
          replies: ['Yes, it saves time', 'No: replies must come straight to the auditor', 'Yes, if the controller signs them too', 'Only for small balances'],
          right: 1,
          why: 'If the client handles the replies, it could change or forge them. A confirmation is strong evidence only because it comes directly from the outside party to the auditor.',
        },
      },
      {
        say: 'Next, cash. The client prepares a bank reconciliation. The auditor tests it: each item is traced to the bank statement and to records after year end.',
        board: {
          title: 'Testing the bank reconciliation',
          lines: [
            'Bank balance: agree to the bank confirmation',
            'Deposits in transit: appear in the bank early in January?',
            'Outstanding checks: clear in January?',
            'Old outstanding checks: ask why',
            'Adjusted bank must equal adjusted books',
          ],
        },
      },
      { say: 'Old outstanding checks deserve a look too. A check written in March and never cashed may be lost, or may be unclaimed money owed to the state.' },
      { say: 'A trick to watch for: a deposit in transit that never shows up, or one that does but is really a transfer from another account. That can hide a theft.' },
      {
        lab: {
          title: 'Testing year-end cutoff',
          at: 2,
          intro: 'Come to the vault door. The year-end shipping log is kept here. Beatrix will test whether sales landed in the right year.',
          steps: [
            { do: 'Open the shipping log', see: 'The last shipment of the year is number 8812 on December 31. Number 8813 went out January 2. That is the dividing line.' },
            {
              do: 'Check invoice 30417',
              ask: 'Invoice 30417 for $12,500 is booked December 31, but it bills shipment 8815, sent January 3. Which year is that sale?',
              replies: ['This year, as booked', 'Next year; this year’s revenue is overstated', 'Neither year'],
              right: 1,
              why: 'The goods left on January 3, so control passed then. Booking it on December 31 pulls next year’s sale into this year.',
            },
            { do: 'Check the receiving side', see: 'Receiving report 5520 shows $9,000 of stock arrived December 30, but the supplier’s invoice was booked in January. Year-end payables and costs are short.' },
            {
              do: 'Decide the scope',
              ask: 'She found two cutoff errors in ten days of log. What should she do next?',
              replies: ['Stop; two is enough', 'Widen the test around year end and propose corrections', 'Ignore the receiving error'],
              right: 1,
              why: 'Errors in a cutoff test suggest more. She tests further either side of year end and proposes adjustments for what she finds.',
            },
          ],
          record: 'Write why a sale pushed into the wrong year could tempt a manager near a bonus date.',
          after: 'The shipping and receiving logs are the clock. Match every invoice to the clock.',
        },
      },
      {
        say: 'Cutoff asks one question of every sale and every bill near year end: did it belong to this year or the next? The logs answer it.',
        board: {
          title: 'Cutoff, both ways',
          lines: [
            'Sales: shipped by Dec 31? Then this year',
            'Purchases: received by Dec 31? Then this year’s cost and debt',
            'Test a few days either side of year end',
            'Match invoice numbers to shipping and receiving logs',
          ],
        },
      },
      { say: 'Managers near a bonus or a loan covenant feel pressure to pull sales in early. That is why cutoff sits near the top of every revenue plan.' },
      { say: 'The search for unrecorded liabilities is cutoff for bills. Look at payments made in January and February. Was any for something received in December?' },
      {
        check: {
          ask: 'A $7,000 repair bill is paid February 3 for work done December 20. It is not in year-end payables. What is it?',
          replies: ['Fine: it was paid in February', 'An unrecorded liability for the old year', 'Revenue', 'A prepaid expense'],
          right: 1,
          why: 'The work was done in December, so the cost and the debt belong to that year. Missing it understates expenses and payables, which flatters the statements.',
        },
      },
      {
        solve: {
          title: 'The adjusted bank balance',
          prompt: 'The bank shows $48,200 at year end. A deposit of $5,300 made December 31 reached the bank January 2. Checks totaling $7,850 had not cleared. What is the adjusted bank balance?',
          answer: 45650,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$45,650'],
          hints: [
            'Add deposits in transit; subtract outstanding checks.',
            '48,200 + 5,300 = 53,500.',
            '53,500 − 7,850.',
          ],
          solution: 'Adjusted bank = 48,200 + 5,300 − 7,850 = $45,650. The adjusted book balance must equal it; any difference is an error to find.',
        },
      },
      {
        solve: {
          title: 'Cutoff and income',
          prompt: 'The $12,500 sale from the lab cost $7,500 to make, and both were booked in the old year. By how much was the old year’s gross profit overstated?',
          answer: 5000,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$5,000'],
          hints: [
            'Both the sale and its cost move to the new year.',
            'Gross profit on the sale is 12,500 − 7,500.',
          ],
          solution: 'Moving the sale out removes $12,500 of revenue and $7,500 of cost of sales from the old year, so gross profit falls by 12,500 − 7,500 = $5,000.',
          after: 'Cutoff errors move both sides of a sale. Always follow the cost too.',
        },
      },
      { explain: { ask: 'In your own words: how would you test whether a customer’s balance is real if they never answer your confirmation?', look: ['after year end', 'cash', 'shipping', 'invoice', 'alternative'], model: 'I would use alternative procedures: look for the customer’s payment of that invoice after year end, and check the shipping papers and invoice that support the sale.' } },
      { pause: 'Questions about confirmations, the bank reconciliation or cutoff?' },
      { say: 'For homework you will reconcile your own account. It is the same test, and it is a habit worth keeping for life.' },
    ],
    recap: [
      'A confirmation is strong because the auditor sends it and the outside party replies straight to her; no reply calls for alternative procedures.',
      'Test a bank reconciliation by tracing each item to the bank and to what clears after year end.',
      'Cutoff tests match invoices to shipping and receiving logs; a wrong-year sale moves revenue and cost alike.',
      'The search for unrecorded liabilities checks later payments for old-year bills.',
    ],
    words: [
      { term: 'confirmation', means: 'a statement from an outside party sent straight to the auditor' },
      { term: 'positive confirmation', means: 'a request the recipient answers whether or not they agree' },
      { term: 'deposit in transit', means: 'cash recorded by the company but not yet by the bank' },
      { term: 'outstanding check', means: 'a check written but not yet cleared by the bank' },
      { term: 'cutoff', means: 'recording each transaction in the period it belongs to' },
      { term: 'unrecorded liability', means: 'a debt for the period that was left off the books' },
    ],
    homework: {
      deed: 'Reconcile one of your own accounts to its statement',
      how: 'Take last month’s statement for a bank, card or payment app account. List what your own records (or memory, or receipts) say you spent and received. Note items in transit and anything that does not match. Write the adjusted balance on both sides and explain any difference. Black out account numbers before you share it.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'acct302-8',
    title: 'Practice: sampling a balance and judging the errors',
    minutes: 13,
    goals: [
      'Pick a dollar-unit sample from an account balance',
      'Project a sample’s errors onto the whole account',
      'Sum the uncorrected errors and judge them against materiality',
    ],
    steps: [
      {
        say: 'Controls tell you how to test. Now you test a balance itself, a sample of dollars, and judge what the errors mean for the whole account.',
        board: {
          title: 'ACCT 302 · Practice: Sample a Balance',
          lines: [
            'Monetary unit sampling: every dollar a chance',
            'Find errors in the sample',
            'Project them, add them up, judge',
          ],
        },
      },
      { say: 'Hartwell’s receivables are $2,400,000 across 900 customer accounts. Big accounts carry more dollars, so they should be more likely to be picked.' },
      {
        say: 'That is monetary unit sampling. Treat each dollar as an item. Divide the balance by the sample size to get an interval, then pick a dollar in each.',
        board: {
          title: 'Monetary unit sampling',
          lines: [
            'Interval = book value ÷ sample size',
            '$2,400,000 ÷ 60 = $40,000',
            'Random start, then every $40,000th dollar',
            'The account holding that dollar is tested',
            'Accounts over $40,000: tested in full',
          ],
        },
      },
      { say: 'Why test the big ones in full? An account larger than the interval is sure to be hit at least once. Easier to test it all.' },
      {
        check: {
          ask: 'With a $40,000 interval, which account is certain to be selected?',
          replies: ['A $900 account', 'A $65,000 account', 'A $39,000 account', 'An account with a zero balance'],
          right: 1,
          why: 'An account bigger than the interval must contain at least one chosen dollar. A zero balance has no dollars, which is why this method is poor at finding understatements.',
        },
      },
      { say: 'That last point matters. Dollar sampling hunts overstatement. To find missing items, start from outside records, like shipping logs, and trace in.' },
      {
        say: 'Now the errors. Suppose an account on the books at $5,000 should be $4,000. That is a 20% error in that account, called its tainting.',
        board: {
          title: 'Projecting an error',
          lines: [
            'Tainting = error ÷ book value',
            '$1,000 ÷ $5,000 = 20%',
            'Projected error = tainting × interval',
            '20% × $40,000 = $8,000',
            'Accounts over the interval: the actual error only',
          ],
        },
      },
      { say: 'Beatrix tests 60 accounts by asking customers to confirm, and by checking invoices and later payments. One account is wrong.' },
      { say: 'Why multiply by the interval? Each sampled account stands for a whole interval of dollars. A 20% error there suggests about 20% across that stretch.' },
      { say: 'Then she adds an allowance for sampling risk, as with controls, using the firm’s tables or software. The result is the upper limit on misstatement.' },
      {
        say: 'All found errors go on one sheet: the summary of uncorrected misstatements. Factual errors, judgment differences and projections, side by side.',
        board: {
          title: 'Summary of uncorrected misstatements',
          lines: [
            'Factual: a plain error, such as a sum wrong',
            'Judgmental: a difference over an estimate',
            'Projected: what the sample suggests elsewhere',
            'Total them; compare with materiality',
            'Ask management to correct; record what it refuses',
          ],
        },
      },
      { say: 'The usual mistakes: forgetting to project, dividing by the wrong number, and netting an overstatement against an understatement so both vanish.' },
      {
        check: {
          ask: 'She finds receivables overstated by $30,000 and payables overstated by $28,000. Net assets are off by only $2,000. Should she report the net only?',
          replies: ['Yes, the net is what counts', 'No: list both; each may matter alone and they hit different lines', 'Yes, if they are in the same month', 'No, she should ignore both'],
          right: 1,
          why: 'Offsetting hides errors that matter on their own: each one distorts its own line and ratios such as the current ratio. Each goes on the summary in full.',
        },
      },
      {
        solve: {
          title: 'The sampling interval',
          prompt: 'Inventory is on the books at $3,150,000. Beatrix will test 75 items by monetary unit sampling. What is the sampling interval?',
          answer: 42000,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$42,000'],
          hints: [
            'Interval = book value ÷ sample size.',
            '3,150,000 ÷ 75.',
          ],
          solution: 'Interval = 3,150,000 ÷ 75 = $42,000. Any inventory line over $42,000 is tested in full.',
        },
      },
      {
        solve: {
          title: 'The projected error',
          prompt: 'With a $40,000 interval, one sampled account was booked at $2,500 but should be $2,000. What is the projected error from it?',
          answer: 8000,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$8,000'],
          hints: [
            'Tainting is the error ÷ book value: 500 ÷ 2,500.',
            'That is 20%. Multiply by the interval.',
          ],
          solution: 'Error = 2,500 − 2,000 = $500. Tainting = 500 ÷ 2,500 = 20%. Projected error = 20% × 40,000 = $8,000.',
          after: 'A $500 slip, projected to $8,000. That is why small errors in a sample are taken seriously.',
        },
      },
      {
        solve: {
          title: 'Material or not?',
          prompt: 'The summary shows $14,000 factual, $11,000 judgmental and $23,000 projected misstatement, none corrected. Materiality is $40,000. What is the total uncorrected misstatement?',
          answer: 48000,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$48,000'],
          hints: [
            'Add all three kinds together.',
            '14,000 + 11,000 + 23,000.',
          ],
          solution: 'Total = 14,000 + 11,000 + 23,000 = $48,000, more than $40,000 materiality. Beatrix asks management to correct; if they refuse, the opinion may need to be modified.',
        },
      },
      { say: 'If management corrects the errors, the summary shrinks. If not, the total stays, and a material total can change the opinion.' },
      { note: { prompt: 'In your own words: why does a $500 error in one sampled account become $8,000 when projected?', example: 'Each sampled account stands for…' } },
      { pause: 'Questions about picking dollars, projecting errors or the summary?' },
    ],
    recap: [
      'Monetary unit sampling picks dollars, so big balances are more likely chosen; items over the interval are tested in full.',
      'Tainting is error ÷ book value; projected error is tainting × interval.',
      'Dollar sampling finds overstatement well and understatement poorly; trace from outside records to find what is missing.',
      'List factual, judgmental and projected errors in full, total them and compare with materiality.',
    ],
    words: [
      { term: 'monetary unit sampling', means: 'a sample where each dollar has an equal chance of selection' },
      { term: 'sampling interval', means: 'book value ÷ sample size; the step between chosen dollars' },
      { term: 'tainting', means: 'an item’s error as a share of its book value' },
      { term: 'projected misstatement', means: 'the error a sample suggests in the untested part' },
      { term: 'summary of uncorrected misstatements', means: 'the list of all errors found and not fixed' },
    ],
    homework: {
      deed: 'Sample a month of your spending and project the error',
      how: 'Total last month’s spending in your records. Split the total into 10 equal intervals, pick a random start, and find the purchase holding each chosen dollar. Check each against its receipt or statement line. Work out any tainting, project it, and write one line on what it says about your records.',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'acct302-9',
    title: 'On the job: revenue, fraud risk and journal entries',
    minutes: 14,
    goals: [
      'Say why revenue and management override are fraud risks on every audit',
      'Test journal entries for the marks of a made-up number',
      'Report a red flag to your senior in a clear, calm email',
    ],
    steps: [
      {
        say: 'Unit three is the job itself. Today’s case: a software client, a big last quarter, and a senior who wants to know if the revenue is real.',
        board: {
          title: 'ACCT 302 · On the Job: Revenue and Fraud Risk',
          lines: [
            'The client: Brightline Software, a subscription business',
            'The worry: Q4 sales jumped 40%',
            'Your tools: the general ledger, a spreadsheet, skepticism',
          ],
        },
      },
      { say: 'The standards say it plainly. On every audit, the auditor presumes revenue is a fraud risk, unless she can show why it is not, and writes it down.' },
      { say: 'A second risk is present on every audit, with no way out: management override of controls. The people at the top can step around the checks.' },
      {
        say: 'So the team meets before fieldwork and asks: if someone here wanted to cook the books, how would they do it? That talk is required, and it is useful.',
        board: {
          title: 'Fraud risks, always on the list',
          lines: [
            'Revenue recognition: presumed a fraud risk',
            'Management override: present on every audit',
            'A team talk: how could the books be cooked here?',
            'Professional skepticism all the way through',
            'U.S. standards: AU-C 240 (private), AS 2401 (public)',
          ],
        },
      },
      { say: 'At Brightline the CFO’s bonus doubles if yearly sales pass $20 million. They reached $20.4 million. That is pressure, sitting in plain view.' },
      {
        check: {
          ask: 'Which fact at Brightline gives the strongest PRESSURE in the fraud triangle?',
          replies: ['The office moved buildings', 'The CFO’s bonus doubles just past this year’s sales', 'The company uses cloud software', 'Sales staff work from home'],
          right: 1,
          why: 'A bonus that hinges on a number just barely reached is classic pressure. It does not prove fraud, but it tells the auditor where to look harder.',
        },
      },
      {
        say: 'Override often shows up in journal entries: manual entries posted outside the normal flow. The standards require the auditor to test them.',
        board: {
          title: 'Journal entries worth a look',
          lines: [
            'Posted at odd times: weekends, late nights, after close',
            'Round amounts, like exactly $250,000',
            'By people who seldom post, or by senior managers',
            'To seldom-used accounts, or revenue with odd offsets',
            'Little or no description',
          ],
        },
      },
      { say: 'Today this is done with data. Export the whole ledger into a spreadsheet or an audit tool such as IDEA, then filter for the marks on the board.' },
      { say: 'Another screen is Benford’s law. In many natural sets of numbers about 30% start with a 1 and under 5% with a 9. Made-up numbers often break that.' },
      { say: 'Benford is a screen, not proof. Prices set at $99 or fixed fees break it honestly. A screen picks what to examine; you still examine it.' },
      {
        lab: {
          title: 'Filtering Brightline’s journal entries',
          at: 1,
          intro: 'Come to the great ledgers. Beatrix has Brightline’s fourth quarter of journal entries, 4,200 lines. Let us find the few worth reading.',
          steps: [
            { do: 'Filter for entries after the quarter closed', see: 'Eleven entries were posted January 4–6 but dated December 31. Nine are routine accruals. Two credit revenue.' },
            {
              do: 'Read the two revenue entries',
              ask: 'Both are exactly $200,000, posted by the CFO, with the note “Q4 adj.” Which is the best next step?',
              replies: ['Accept them; the CFO is senior', 'Ask for the contracts and proof of delivery behind them', 'Reverse them yourself'],
              right: 1,
              why: 'Round, late, senior, vague: every mark on the board. She asks for the support. Auditors do not change the client’s books; they gather evidence.',
            },
            { do: 'Read the support', see: 'The contracts are dated January 12, after year end. The customers had not signed by December 31. The $400,000 belongs in next year, if at all.' },
            {
              do: 'Decide who hears first',
              ask: 'This may be fraud by the CFO. Whom does Beatrix tell first?',
              replies: ['The CFO, to ask why', 'Her senior and the engagement partner', 'A friend at another firm'],
              right: 1,
              why: 'Possible fraud by senior management goes up the audit team, who decide how to raise it with those charged with governance. Telling the CFO first could let evidence vanish.',
            },
          ],
          record: 'Write the three marks that made those two entries stand out, and why each one matters.',
          after: 'Filter, read, ask for support, then escalate. That is journal entry testing on a real engagement.',
        },
      },
      {
        say: 'Last, telling someone. Your email to your senior is facts, the risk, what you did and what you need. No adjectives, no accusations.',
        board: {
          title: 'Escalating a finding',
          lines: [
            'What you found, with amounts and dates',
            'Why it matters: the risk or the rule',
            'What you have done so far',
            'What you need: a decision, a contact, more time',
            'Keep it factual; let the evidence speak',
          ],
        },
      },
      { say: 'Note what you do NOT write: “the CFO is a crook.” You may be wrong, and your email may be read in a lawsuit one day. Facts only.' },
      {
        check: {
          ask: 'Which line belongs in Beatrix’s email to her senior?',
          replies: ['“The CFO is clearly faking sales.”', '“Two $200,000 revenue entries dated Dec 31 rest on contracts signed Jan 12.”', '“Something feels off here.”', '“I fixed the entries for them.”'],
          right: 1,
          why: 'It states the fact, the amounts and the dates, which is what a senior needs to act. Opinions and fixes to the client’s books do not belong.',
        },
      },
      {
        solve: {
          title: 'Benford’s first digit',
          prompt: 'Brightline posted 2,000 expense amounts. Under Benford’s law about 30.1% should start with the digit 1. How many is that, to the nearest whole number?',
          answer: 602,
          unit: 'entries',
          hints: [
            'Multiply 2,000 by 0.301.',
            '2,000 × 0.3 = 600, plus 2,000 × 0.001 = 2.',
          ],
          solution: '2,000 × 0.301 = 602. If only 300 start with a 1 and many start with 7, 8 or 9, the auditor looks closer at who posted them and why.',
        },
      },
      {
        solve: {
          title: 'The effect on sales',
          prompt: 'Remove the two $200,000 entries from Brightline’s reported $20,400,000 of sales. What are the corrected sales?',
          answer: 20000000,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$20,000,000', '20 million', '$20 million'],
          hints: [
            'The two entries total $400,000.',
            '20,400,000 − 400,000.',
          ],
          solution: '20,400,000 − 400,000 = $20,000,000. That is not above $20 million, so the bonus target would not have been passed. That is exactly why it matters.',
          after: 'The entries were just big enough to cross the line. Pressure and the numbers agree.',
        },
      },
      { explain: { ask: 'In your own words: why does an auditor test journal entries even when the company’s controls seem to work?', look: ['override', 'management', 'controls', 'manual', 'fraud'], model: 'Because managers at the top can override the controls, usually by posting manual journal entries. Strong everyday controls do not stop that, so the auditor tests the entries directly for odd timing, amounts and posters.' } },
      { pause: 'Questions about fraud risk, journal entry testing or how to raise a finding?' },
      { say: 'Your homework uses a public case. Real frauds are written up by the SEC, and reading one teaches the red flags better than any list.' },
    ],
    recap: [
      'Revenue is presumed a fraud risk and management override is present on every audit; both must be addressed.',
      'Journal entries are tested for odd timing, round amounts, unusual posters and accounts, and thin descriptions.',
      'Data tools and Benford’s law are screens that pick what to examine; the support behind an entry is the proof.',
      'A finding goes up to your senior as facts, risk, what you did and what you need.',
    ],
    words: [
      { term: 'management override', means: 'managers stepping around controls, often by manual entries' },
      { term: 'journal entry testing', means: 'filtering and examining manual entries for signs of fraud' },
      { term: 'Benford’s law', means: 'the expected pattern of first digits in many natural sets of numbers' },
      { term: 'professional skepticism', means: 'a questioning mind that asks for evidence, not just answers' },
      { term: 'escalate', means: 'to raise a finding to someone with the authority to act' },
      { term: 'red flag', means: 'a sign that calls for a closer look, not proof by itself' },
    ],
    homework: {
      deed: 'Read one SEC fraud case and list its red flags',
      how: 'On the SEC website, open the Litigation Releases or Accounting and Auditing Enforcement Releases and pick one revenue case. Read the summary. List three red flags an auditor could have seen, and for each, one test that would have caught it. About half a page.',
      link: 'https://www.sec.gov/enforcement-litigation/litigation-releases',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'acct302-10',
    title: 'On the job: the inventory count at the warehouse',
    minutes: 14,
    goals: [
      'Observe a client’s inventory count and make test counts both ways',
      'Spot damaged, slow or someone else’s stock and value it correctly',
      'Work safely in a warehouse and write up the count',
    ],
    steps: [
      {
        say: 'Today you leave the office. It is December 31 at Calder Feed & Supply, and you are attending the year-end count in their warehouse.',
        board: {
          title: 'ACCT 302 · On the Job: The Inventory Count',
          lines: [
            'The client counts; the auditor observes and tests',
            'Test counts both ways',
            'Watch for damage, slow stock and consignments',
          ],
        },
      },
      { say: 'Inventory is often a seller’s biggest asset, and easy to inflate. So U.S. standards expect the auditor to attend the count when it is material.' },
      { say: 'The client’s staff do the counting, following written count instructions. You read those instructions the week before and judge if they are sound.' },
      {
        say: 'Safety first. A warehouse has forklifts, high racking and loading docks. Dress for it and follow the client’s rules, every time.',
        board: {
          title: 'Warehouse safety',
          lines: [
            'Closed-toe shoes, often a hi-vis vest; hard hat if required',
            'Stay out of forklift lanes; make eye contact with drivers',
            'Never climb racking; ask staff to bring items down',
            'Sign in and out; know the exits',
          ],
        },
      },
      {
        say: 'Now the test counts. They run in two directions, and each answers a different question about the records.',
        board: {
          title: 'Test counts, both ways',
          lines: [
            'Sheet to floor: is listed stock really there? (existence)',
            'Floor to sheet: is stock on the floor listed? (completeness)',
            'Record your counts in your own workpaper',
            'Differences: recount with client staff present',
          ],
        },
      },
      {
        check: {
          ask: 'You pick 25 pallets on the floor and find each on the count sheets. Which assertion did that test?',
          replies: ['Existence', 'Completeness', 'Valuation', 'Presentation'],
          right: 1,
          why: 'Starting from the floor and finding the item on the sheets shows that what is there was recorded. That is completeness. Sheet to floor tests existence.',
        },
      },
      {
        say: 'Before the count starts, check the setup. Is the warehouse frozen, with no goods moving in or out? Are tags numbered, and every tag accounted for?',
        board: {
          title: 'Before the count begins',
          lines: [
            'Read the count instructions: are they sound?',
            'Shipping and receiving stopped during the count',
            'Prenumbered tags; every tag accounted for',
            'Two-person teams: one counts, one checks',
            'Note the last shipping and receiving numbers',
          ],
        },
      },
      { say: 'Watch the counters too. Are they counting, or copying numbers from last year? A team that writes without looking is a team you test harder.' },
      { say: 'Keep your eyes open as you walk. Torn bags, water stains, dust on boxes no one has moved in a year. Each one is a question about value.' },
      { say: 'Stock that cannot sell at cost must be written down. Under U.S. GAAP, most inventory is carried at the lower of cost and net realizable value.' },
      { say: 'Also ask whose goods these are. Stock held for someone else, on consignment, is not the client’s, even though it sits on the client’s shelves.' },
      { say: 'And note the last shipping and receiving document numbers used before the count. Later, they let you test cutoff, as you did last unit.' },
      {
        lab: {
          title: 'Test counts at Calder Feed',
          at: 2,
          intro: 'Through the vault door is the storeroom, set out like Calder’s warehouse. Beatrix has the count sheets. Count with her.',
          steps: [
            { do: 'Pick a line from the count sheet', see: 'Tag 104: “Layer feed, 50 lb bags, 1,200.” On the floor, Beatrix counts 1,140 bags. The pallet in the back row was counted twice.' },
            {
              do: 'Count from the floor',
              ask: 'Twelve pallets of horse feed carry a sign: “Held for Ridge Farm.” They are not on the sheets. What should she do?',
              replies: ['Add them to the count', 'Ask: if they are consigned or sold, leaving them off is right', 'Ignore the sign'],
              right: 1,
              why: 'Goods held for another party are not the client’s inventory. She confirms the arrangement and notes it, so they are left out on purpose, not by accident.',
            },
            { do: 'Walk the back corner', see: 'Forty bags of mineral supplement, water-stained, the dates two years old. A clerk says they have not sold since spring.' },
            {
              do: 'Decide what to write',
              ask: 'What does Beatrix note about the stained supplement?',
              replies: ['Nothing; it is counted', 'A possible write-down to net realizable value', 'Remove it from the floor herself'],
              right: 1,
              why: 'Damaged, slow stock may sell for less than it cost. She notes it so the valuation work tests whether a write-down is needed.',
            },
          ],
          record: 'List what you would write in your count memo: one difference, one item for valuation, and the cutoff numbers.',
          after: 'Count, look, ask, write it down. A good count memo saves days of arguing in February.',
        },
      },
      {
        say: 'Back at the office, you write the count memo. It is the record a reviewer, or a court, will read to know what you saw that day.',
        board: {
          title: 'The count memo',
          lines: [
            'Who counted, where, and how',
            'Your test counts and any differences',
            'Damaged, slow or consigned stock',
            'The last shipping and receiving numbers',
            'Your conclusion on the count',
          ],
        },
      },
      { say: 'Later, your test counts are traced to the final inventory list, so no one can quietly change a number after you have left.' },
      { say: 'Write it the same day, while it is fresh. Notes written a week later are memories, not evidence.' },
      {
        check: {
          ask: 'At the count, the client’s manager asks you to skip the back room because it is “just old stuff.” What do you do?',
          replies: ['Skip it; it is old', 'Look anyway, politely, and note the request', 'Leave the count early', 'Count it as zero'],
          right: 1,
          why: 'A request to avoid an area is itself a reason to look. Stay polite, do the work and record that the request was made.',
        },
      },
      {
        solve: {
          title: 'The count difference',
          prompt: 'Tag 104 lists 1,200 bags of layer feed. The test count found 1,140. Each bag cost $18. By how much is inventory overstated on that tag?',
          answer: 1080,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$1,080'],
          hints: [
            'Find the bag difference first: 1,200 − 1,140.',
            '60 bags × $18.',
          ],
          solution: '1,200 − 1,140 = 60 bags. 60 × $18 = $1,080 overstated. One double-counted pallet; the auditor asks the client to correct the sheet and widens testing if more turn up.',
        },
      },
      {
        solve: {
          title: 'Lower of cost and net realizable value',
          prompt: 'The 40 stained bags cost $30 each. They can be sold for $24 each, less $2 a bag to clear them out. What write-down is needed?',
          answer: 320,
          unit: 'dollars',
          accept: ['$320'],
          hints: [
            'Net realizable value is the selling price less costs to sell: 24 − 2.',
            'NRV is $22, so each bag loses 30 − 22 = $8.',
          ],
          solution: 'NRV = 24 − 2 = $22 a bag. Cost is $30, so each bag is written down $8. 40 × $8 = $320.',
          after: 'A small write-down, but the habit is the point: cost is the ceiling, not a promise.',
        },
      },
      { note: { prompt: 'In your own words: what is the difference between counting sheet to floor and floor to sheet?', example: 'Sheet to floor proves… floor to sheet proves…' } },
      { pause: 'Questions about the count, test counts or valuing damaged stock?' },
    ],
    recap: [
      'When inventory is material, the auditor attends the count, judges the instructions and makes test counts.',
      'Sheet to floor tests existence; floor to sheet tests completeness.',
      'Watch for damaged or slow stock (lower of cost and net realizable value) and goods that belong to someone else.',
      'Work safely, note the cutoff numbers and write a clear count memo.',
    ],
    words: [
      { term: 'inventory observation', means: 'the auditor attending and testing the client’s count' },
      { term: 'test count', means: 'an item the auditor counts personally and compares with the sheets' },
      { term: 'net realizable value', means: 'expected selling price less the costs to sell' },
      { term: 'consignment', means: 'goods held by one business but owned by another' },
      { term: 'count memo', means: 'the workpaper describing the count and the auditor’s tests' },
    ],
    homework: {
      deed: 'Count one shelf or cupboard both ways and write a count memo',
      how: 'Pick a pantry shelf, a supply closet you are allowed to use, or your own bookshelf. Make a list first. Then test it sheet to floor and floor to sheet. Note differences, anything damaged or expired, and anything that is not yours. Write a short count memo of five lines.',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'acct302-11',
    title: 'On the job: workpapers, review and the audit file',
    minutes: 13,
    goals: [
      'Build a workpaper another auditor could follow without asking you',
      'Use tickmarks, cross-references and sign-offs as a team does',
      'Write a clear conclusion and clear a reviewer’s notes',
    ],
    steps: [
      {
        say: 'If it is not written down, it was not done. That is the oldest rule in auditing. Today: the workpaper, the file, and the review.',
        board: {
          title: 'ACCT 302 · On the Job: Workpapers and Review',
          lines: [
            'The workpaper is the proof the work was done',
            'Another auditor must follow it without asking you',
            'Every paper is reviewed by someone senior',
          ],
        },
      },
      { say: 'The standard is simple to say. An experienced auditor with no link to the job should understand what was done, what was found and what was concluded.' },
      {
        say: 'A good workpaper has five parts. Reviewers look for all five, and missing any one is the most common note you will get.',
        board: {
          title: 'Five parts of a workpaper',
          lines: [
            'Purpose: what this paper tests, and which assertion',
            'Source: where the data came from, and the date',
            'Procedure: what you did, step by step',
            'Results: what you found, exceptions included',
            'Conclusion: what it means for the account',
          ],
        },
      },
      {
        say: 'Tickmarks are small symbols beside numbers that say what you did. A legend at the foot of the paper explains each one.',
        board: {
          title: 'A tickmark legend',
          lines: [
            '✓  Agreed to the supplier invoice',
            'F  Footed: the column re-added',
            'B  Traced to the bank statement',
            'C  Confirmed with the customer',
            'X  Exception: see note below',
          ],
        },
      },
      { say: 'Use the firm’s own symbols, the same way every time, so any reviewer reads your marks at a glance.' },
      { say: 'Marks only help if they are honest. Never tick a number you did not actually check. A false tickmark is a false record.' },
      { say: 'Cross-references link papers. The bank balance on the cash lead sheet points to the confirmation, and the confirmation points back.' },
      {
        check: {
          ask: 'A workpaper shows a column of numbers covered in check marks, but no legend. What is wrong?',
          replies: ['Nothing; check marks are standard', 'No one can tell what each mark means was done', 'It has too many numbers', 'It needs a color'],
          right: 1,
          why: 'Without a legend a tickmark proves nothing. The reviewer, or a regulator years later, cannot tell whether a number was agreed, recomputed or just looked at.',
        },
      },
      {
        say: 'Today the file is electronic, in audit software such as CaseWare or a firm’s own system. Each paper is signed off by its preparer, then its reviewer.',
        board: {
          title: 'The audit file',
          lines: [
            'Preparer signs off, then a senior reviews',
            'Review notes are answered and cleared, not deleted',
            'File assembled after the report: 60 days (AICPA), 45 (PCAOB)',
            'Kept at least 5 years (AICPA), 7 years (PCAOB)',
            'Client data protected: no personal email or USB sticks',
          ],
        },
      },
      { say: 'After the file is assembled, nothing may be quietly changed. A later addition is dated, signed and explained. Altering old papers is serious.' },
      { say: 'Review notes are not a grade. They are questions. Answer each one with what you did, add evidence where it is missing, and keep your tone plain.' },
      {
        lab: {
          title: 'Clearing a reviewer’s notes',
          at: 1,
          intro: 'Come to the great ledgers. Beatrix has her receivables workpaper back from the senior with three notes. Help her clear them.',
          steps: [
            { do: 'Read the first note', see: '“Source? Which aging report, run on what date?” Beatrix adds: “Aged receivables report, run by the controller Jan 8, agreed to the ledger total of $2,400,000.”' },
            {
              do: 'Read the second note',
              ask: '“Conclusion missing.” Which conclusion is right for the paper?',
              replies: ['“Looks fine.”', '“Receivables exist and are fairly stated: the $8,000 projected error is not material.”', '“Done.”'],
              right: 1,
              why: 'A conclusion ties the results to the assertion and to materiality. “Looks fine” tells the reviewer nothing he can rely on.',
            },
            {
              do: 'Read the third note',
              ask: '“One confirmation was never returned. Alternative work?” What does she add?',
              replies: ['She deletes the note', 'The January payment of that invoice, traced to the bank, with a tickmark', 'A line saying the customer is reliable'],
              right: 1,
              why: 'Clear the note with evidence: a later cash receipt, traced and marked. Deleting a note or giving an opinion without evidence does not clear it.',
            },
            { do: 'Sign off and send back', see: 'Beatrix answers each note, signs as preparer again, and sends it up. The senior clears all three the next morning.' },
          ],
          record: 'Write the conclusion you would put on a workpaper that tested ten receipts with no exceptions.',
          after: 'Answer every note with evidence and a plain sentence. Reviewers remember who does that.',
        },
      },
      {
        say: 'Here is what reviewers write most often. Learn the list and you can review your own papers before anyone else does.',
        board: {
          title: 'The commonest review notes',
          lines: [
            '“Source?” — where did this number come from?',
            '“Legend?” — what does this mark mean?',
            '“Conclusion?” — what does it all mean?',
            '“Exception follow-up?” — what did you do about it?',
            '“Tie-out?” — does it agree to the lead sheet?',
          ],
        },
      },
      { say: 'Two habits will make you a staff auditor seniors ask for: write the conclusion before you move on, and state exceptions instead of hiding them.' },
      { say: 'And a word on data. Client files hold payroll, bank and personal details. Use only firm systems and never take a shortcut with someone’s private data.' },
      {
        check: {
          ask: 'Two weeks after the file was assembled, a senior wants to add a missing confirmation quietly to an old paper. What is right?',
          replies: ['Add it quietly; it is true', 'Add it as a dated, signed addition that says why and when', 'Leave it out forever', 'Replace the whole paper'],
          right: 1,
          why: 'After assembly, changes must show who added what, when and why. A quiet change to a closed file can look like covering up, and regulators treat it so.',
        },
      },
      {
        solve: {
          title: 'Footing a client schedule',
          prompt: 'Beatrix re-adds (foots) the client’s list of five receivables: $412,300, $98,750, $1,204,600, $366,150 and $318,200. The client’s total says $2,410,000. What is the difference?',
          answer: 10000,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$10,000'],
          hints: [
            'Add the five amounts carefully.',
            'They total $2,400,000.',
            '2,410,000 − 2,400,000.',
          ],
          solution: '412,300 + 98,750 + 1,204,600 + 366,150 + 318,200 = $2,400,000. The client’s total is $10,000 too high. She marks the footing with a tickmark, notes the difference and asks why.',
          after: 'Never trust a total you did not foot. That is a ten-second test that finds real errors.',
        },
      },
      {
        code: {
          title: 'A workpaper conclusion',
          kind: 'write',
          prompt: 'Write the conclusion for Beatrix’s receivables workpaper: what was tested, what was found, how it compares with materiality, and what it means. Two to four sentences.',
          starter: 'Looks fine.',
          tests: [
            { name: 'Between 30 and 100 words', words: [30, 100] },
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: 'Names what was tested (sample or confirmations)', uses: '\\b(sample|sampled|confirm\\w*|tested)\\b', flags: 'i' },
            { name: 'Compares with materiality', uses: '\\bmateriality\\b', flags: 'i' },
            { name: 'Gives an amount', uses: '\\$\\s?\\d' },
            { name: 'No vague “looks fine”', lacks: 'looks (fine|good|ok)', flags: 'i' },
          ],
          hints: [
            'Start with what you did: “We confirmed 60 customer balances selected by monetary unit sampling.”',
            'Then the result with its amount, the comparison with materiality, and the conclusion about the account.',
          ],
          solution: 'We confirmed 60 customer balances selected by monetary unit sampling and traced one non-response to cash received in January. One error of $500 was found, which projects to $8,000. This is below performance materiality of $30,000. We conclude that accounts receivable exist and are fairly stated at year end.',
          review: 'Look for the procedure, the result with an amount, the comparison with materiality and a conclusion tied to the assertion, all in plain sentences.',
          after: 'That conclusion lets a reviewer sign off without a single question.',
        },
      },
      { note: { prompt: 'In your own words: why must a workpaper make sense to an auditor who was never on the job?', example: 'Because years later…' } },
      { pause: 'Questions about workpapers, tickmarks or review notes?' },
    ],
    recap: [
      'A workpaper shows purpose, source, procedure, results and conclusion, clear to an outside experienced auditor.',
      'Tickmarks need a legend; cross-references link the papers; preparer and reviewer both sign off.',
      'Review notes are cleared with evidence; after assembly, any change is dated, signed and explained.',
      'Foot every total, write every conclusion, and protect the client’s data.',
    ],
    words: [
      { term: 'workpaper', means: 'the auditor’s record of a procedure, its results and conclusion' },
      { term: 'tickmark', means: 'a small symbol showing what was done to a number' },
      { term: 'cross-reference', means: 'a note linking one workpaper to another' },
      { term: 'footing', means: 're-adding a column of numbers to check its total' },
      { term: 'review note', means: 'a reviewer’s question on a workpaper, to be answered and cleared' },
      { term: 'documentation completion', means: 'the deadline to assemble the final audit file after the report' },
    ],
    homework: {
      deed: 'Make one real workpaper with tickmarks and a conclusion',
      how: 'In a spreadsheet, take last month’s purchases from one account. Add a purpose, a source and a procedure at the top. Foot the total, agree five items to receipts with a tickmark and a legend, and write a two-sentence conclusion. Save it as a PDF.',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'acct302-12',
    title: 'On the job: telling the client what you found',
    minutes: 14,
    goals: [
      'Rank a control problem: deficiency, significant deficiency or material weakness',
      'Write a finding with its condition, risk and recommendation',
      'Hold your ground ethically when a client pushes back',
    ],
    steps: [
      {
        say: 'The work is done. Now you tell people what you found. Today: ranking a control problem, writing it up, and standing firm when a client objects.',
        board: {
          title: 'ACCT 302 · On the Job: Reporting Findings',
          lines: [
            'How serious is the control problem?',
            'Who must hear it, and in what form?',
            'How to write it, and how to hold your ground',
          ],
        },
      },
      {
        say: 'Control problems come in three levels. The test is not what went wrong, but what COULD go wrong, and how badly.',
        board: {
          title: 'Three levels of control problem',
          lines: [
            'Deficiency: a control is missing or does not work',
            'Significant deficiency: needs the board’s attention',
            'Material weakness: a reasonable possibility a material',
            '   misstatement is not prevented or caught in time',
          ],
        },
      },
      { say: 'Most findings are plain deficiencies: a form not signed, a reconciliation done late. They matter, but they go in a lighter letter.' },
      { say: 'Notice: a material weakness can exist even when no error was found. If the gap could let a material error through, the risk itself is the finding.' },
      {
        check: {
          ask: 'Anyone in accounting can post a journal entry of any size with no review, and the accounts are large. No error was found. What is it likely to be?',
          replies: ['Nothing, since no error was found', 'A material weakness, if a material error could slip through unnoticed', 'A minor note only', 'Fraud'],
          right: 1,
          why: 'The level depends on what could happen. Unreviewed entries of any size could let a material error through, so it may well be a material weakness even with no error found.',
        },
      },
      {
        say: 'Who hears it? Significant deficiencies and material weaknesses go in writing to management and those charged with governance: the audit committee.',
        board: {
          title: 'Who hears what',
          lines: [
            'Significant deficiencies, material weaknesses: in writing',
            'To management and the board or audit committee',
            'Smaller points: often a management letter',
            'Larger public companies: an opinion on controls too (SOX 404)',
          ],
        },
      },
      { say: 'For larger U.S. public companies, the auditor also gives an opinion on internal control. A material weakness there means an adverse control opinion.' },
      {
        say: 'Every finding is written the same way, so readers can act fast. Firms call the parts different names, but the bones are these.',
        board: {
          title: 'Writing a finding',
          lines: [
            'Condition: what you found, with facts',
            'Criteria: what should happen (the policy or standard)',
            'Effect: the risk or the cost',
            'Recommendation: a practical fix',
            'Management response: what they will do, and by when',
          ],
        },
      },
      { say: 'Write for a busy manager. Short, specific, no blame. “Three of 60 payments lacked approval” beats “approval controls are poor.”' },
      { say: 'The management response matters. A finding with an owner and a date gets fixed. A finding with neither shows up again next year.' },
      { say: 'Before anything goes in writing, talk to the client. A finding should never be a surprise. They may have evidence you missed.' },
      {
        lab: {
          title: 'The closing meeting',
          at: 0,
          intro: 'Come to the demonstration table. Beatrix and her senior are meeting Calder Feed’s controller to go over the draft findings.',
          steps: [
            { do: 'Present the first finding', see: 'The senior reads it: “Payments over $5,000 require controller approval. 3 of 60 tested lacked it. Risk: unauthorized payments.” The controller nods and agrees to fix it.' },
            {
              do: 'Hear the pushback',
              ask: 'The controller says: “Drop the inventory finding, or we will find a cheaper firm next year.” What is this?',
              replies: ['A normal negotiation', 'An intimidation threat to independence', 'A self-review threat'],
              right: 1,
              why: 'Pressure on the auditor through fees or the threat of losing the client is an intimidation threat. The finding stands on its evidence, not on the client’s wishes.',
            },
            {
              do: 'Decide what to do',
              ask: 'What does the senior do?',
              replies: ['Drop the finding to keep the client', 'Keep it, offer to look at any new evidence, and tell the partner', 'Argue loudly until the controller gives in'],
              right: 1,
              why: 'Stay calm and courteous, keep the finding unless evidence changes it, and tell the partner, who may raise it with the audit committee. That is the ethical path.',
            },
            { do: 'Agree the next steps', see: 'The controller cools down and promises a response by Friday. The senior writes down what was said and when, for the file.' },
          ],
          record: 'Write what you would say, in one calm sentence, if a client asked you to drop a finding.',
          after: 'Courteous, firm and on the record. That is how professionals handle pressure.',
        },
      },
      { say: 'If pressure ever goes further, to hiding a fraud, you do not go along. You go to the partner and the firm’s ethics office. That is what they are for.' },
      {
        check: {
          ask: 'Which finding is written the way a manager can act on?',
          replies: ['“Controls are weak and staff seem careless.”', '“3 of 60 payments over $5,000 lacked approval; require approval in the payment system.”', '“Some issues were noted.”', '“The controller should be fired.”'],
          right: 1,
          why: 'It gives the condition with numbers and a practical fix. Blame, vague words and personnel advice do not help anyone act.',
        },
      },
      {
        code: {
          title: 'An email to the controller',
          kind: 'write',
          prompt: 'Write a short email to Calder Feed’s controller about the payment approval finding: the condition with numbers, the risk, a recommendation, and a request for her response by a date.',
          starter: 'Hi, your controls are bad. Fix them.',
          tests: [
            { name: 'Between 60 and 160 words', words: [60, 160] },
            { name: 'Gives the numbers (like 3 of 60)', uses: '\\b\\d+\\s+(of|out of)\\s+\\d+\\b', flags: 'i' },
            { name: 'Names the risk', uses: '\\b(risk|unauthorized)\\b', flags: 'i' },
            { name: 'Makes a recommendation', uses: '\\b(recommend|suggest|propose)\\w*', flags: 'i' },
            { name: 'Asks for a response', uses: '\\b(respon\\w*|reply)\\b', flags: 'i' },
            { name: 'No blame words', lacks: '\\b(bad|careless|lazy|incompetent|terrible)\\b', flags: 'i' },
          ],
          hints: [
            'Open with the purpose, then the condition: “We tested 60 supplier payments over $5,000 and found 3 without controller approval.”',
            'Add the risk, one practical recommendation, and “Could you send your response by Friday, March 6?”',
          ],
          solution: 'Hi Dana,\n\nThank you for your help this week. We tested 60 supplier payments over $5,000 and found that 3 of 60 were paid without your approval. The risk is that an unauthorized or incorrect payment could go out unnoticed. We recommend setting the payment system to block any payment over $5,000 until it is approved. Could you send your response, with the action you plan and a target date, by Friday, March 6? We will include it with the finding.\n\nBest regards,\nBeatrix',
          review: 'Look for the condition with numbers, a clear risk, one practical recommendation, a request for a response with a date, and a courteous tone with no blame.',
          after: 'Facts, risk, fix, a date. The controller can act on that the same day.',
        },
      },
      { say: 'Next year’s audit starts with this year’s findings. The first thing a senior checks is whether last year’s fixes were really made.' },
      { explain: { ask: 'In your own words: what makes a control problem a material weakness rather than a smaller deficiency?', look: ['reasonable possibility', 'material', 'prevented', 'detected', 'could'], model: 'It is a material weakness when there is a reasonable possibility that a material misstatement would not be prevented or caught in time. It is about what could get through, not only what did.' } },
      { pause: 'Questions about ranking deficiencies, writing findings or handling pushback?' },
    ],
    recap: [
      'Control problems are deficiencies, significant deficiencies or material weaknesses, ranked by what could go wrong and how badly.',
      'Significant deficiencies and material weaknesses go in writing to management and those charged with governance.',
      'A finding gives condition, criteria, effect, recommendation and management’s response, in plain words without blame.',
      'Under pressure, stay courteous, keep the finding unless evidence changes it, and tell the partner.',
    ],
    words: [
      { term: 'control deficiency', means: 'a control that is missing or does not work as designed' },
      { term: 'significant deficiency', means: 'a control problem serious enough to merit governance attention' },
      { term: 'material weakness', means: 'a control problem that could let a material misstatement through' },
      { term: 'those charged with governance', means: 'the board or audit committee overseeing management' },
      { term: 'management letter', means: 'a letter with the auditor’s smaller recommendations' },
      { term: 'management response', means: 'management’s written plan to fix a finding' },
    ],
    homework: {
      deed: 'Write up one finding on a process you know, in five parts',
      how: 'Pick a process you see in real life: a club’s spending, a shop’s returns, your household bills. Write one finding with condition, criteria, effect, recommendation and the response you would want. Keep it under 200 words, with no names. If it is a real group, you may share it kindly with its leader.',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'acct302-13',
    title: 'Your project: plan a practice audit',
    minutes: 13,
    goals: [
      'Choose a real set of records and write the scope of your practice audit',
      'Set materiality and name the risks of misstatement',
      'Write an audit program: each risk, its assertion and its test',
    ],
    steps: [
      {
        say: 'Four lessons, one project. You will audit a real month of money records, plan to finish, and end with a file and a report you can show.',
        board: {
          title: 'ACCT 302 · Your Project: Plan It',
          lines: [
            'The project: a practice audit of one month of real records',
            'Step 1, today: plan it',
            'Step 2 do it · 3 check and improve · 4 finish and show',
          ],
        },
      },
      { say: 'Pick records you may see: your own budget sheet or app for a month, a side job’s sales log, or a club treasury with the treasurer’s written okay.' },
      { say: 'What you audit are the records’ own totals: money in, money out, and the ending balance they claim. Your evidence: bank statements and receipts.' },
      {
        say: 'One honest point first. An auditor must be independent, and you are not independent of your own records. So this is practice, and the report says so.',
        board: {
          title: 'Be honest about what this is',
          lines: [
            'A practice audit, not an audit opinion',
            'You report procedures and findings, not “fairly presented”',
            'Like a real “agreed-upon procedures” report',
            'Someone else’s records: written permission first',
            'Black out account numbers and names in anything shared',
          ],
        },
      },
      {
        check: {
          ask: 'You audit your own budget sheet. Why should your report not say the records are “fairly presented in all material respects”?',
          replies: ['That phrase is only for banks', 'You are not independent, so you cannot give an audit opinion', 'Budget sheets are never material', 'It would take too long to write'],
          right: 1,
          why: 'An opinion is only worth something from an independent auditor. You can honestly report what you did and found, as an agreed-upon procedures report does.',
        },
      },
      {
        say: 'Next, scope. Write it in two sentences: whose records, which month, and which totals you will test. Small and finished beats big and stalled.',
        board: {
          title: 'The scope note',
          lines: [
            'Records: e.g. my budget spreadsheet',
            'Period: one month, e.g. October',
            'Totals tested: money in, money out, ending balance',
            'Evidence: bank or app statement, receipts, messages',
            'Under 80 transactions is plenty',
          ],
        },
      },
      { say: 'Then materiality. Your records are small, so the number is small. Two percent of the month’s spending is a sensible start for a personal ledger.' },
      { say: 'Write the reason beside it, as you did in unit two. And set performance materiality lower, so small errors cannot hide under it together.' },
      {
        say: 'Now the risks. Ask where your records are most likely wrong. For most people the answers are the same few, and they are good starting risks.',
        board: {
          title: 'Common risks in personal records',
          lines: [
            'Cash and small card buys never recorded (completeness)',
            'Subscriptions and auto-pays forgotten (completeness)',
            'A transfer counted as spending, or twice (occurrence)',
            'Refunds missed; amounts typed wrong (accuracy)',
            'Items dated in the wrong month (cutoff)',
          ],
        },
      },
      { say: 'Beside each risk, note the evidence you will need, so you can gather it all at once: statements, receipts, order emails.' },
      { say: 'For each risk, name its assertion and the test that answers it. That list is your audit program, the same document a real team works from.' },
      {
        lab: {
          title: 'Planning a club treasury audit',
          at: 0,
          intro: 'Come to the demonstration table. Beatrix is helping a chess club plan a practice audit of its treasurer’s October records. Plan it with her.',
          steps: [
            { do: 'Read the club’s October records', see: 'Dues collected $640, spending $1,150 on a tournament, ending balance $2,310. The treasurer keeps a spreadsheet and a bank account. Some dues are paid in cash.' },
            {
              do: 'Set materiality',
              ask: 'Beatrix uses 2% of the month’s spending of $1,150. What is materiality, to the dollar?',
              replies: ['$23', '$115', '$230'],
              right: 0,
              why: '2% × 1,150 = $23. Small records, small materiality. She writes the reason beside it.',
            },
            {
              do: 'Pick the biggest risk',
              ask: 'Cash dues are counted by the treasurer alone. Which risk stands out?',
              replies: ['Dues collected in cash but never recorded', 'The bank charging too much interest', 'Spending dated in the wrong year'],
              right: 0,
              why: 'Cash handled by one person can go unrecorded. That is a completeness risk, so she plans to trace the members’ dues list to the deposits.',
            },
            { do: 'Write the program line', see: 'Beatrix writes: “Risk: cash dues not recorded. Assertion: completeness. Test: trace the 32 members on the dues list to recorded deposits.”' },
          ],
          record: 'Write one line of your own program: a risk, its assertion and its test.',
          after: 'Risk, assertion, test. Three columns, and the plan writes itself.',
        },
      },
      {
        check: {
          ask: 'Your risk is “subscriptions forgotten.” Which test answers it?',
          replies: ['Check that each spreadsheet line has a receipt', 'Go through the bank statement and find each charge in the spreadsheet', 'Re-add the spreadsheet total', 'Ask yourself if you remember them'],
          right: 1,
          why: 'Forgotten items are a completeness risk, so you start from the outside record, the bank statement, and trace into your spreadsheet. Starting from the spreadsheet cannot find what is missing.',
        },
      },
      {
        solve: {
          title: 'Your project’s materiality',
          prompt: 'Your October records show $2,400 spent. Materiality is 2% of spending, and performance materiality is 75% of that. What is performance materiality?',
          answer: 36,
          unit: 'dollars',
          accept: ['$36'],
          hints: [
            'Materiality first: 2% of $2,400.',
            'That is $48. Take 75% of it.',
          ],
          solution: 'Materiality = 2% × 2,400 = $48. Performance materiality = 75% × 48 = $36. Any single error of $36 or more gets a closer look.',
          after: '$36. Write it at the top of your program, with the reason.',
        },
      },
      { say: 'Last, a timetable. Put four dates in your calendar, one per step. Each step should fit in one sitting of under an hour.' },
      { note: { prompt: 'Write your project’s scope note in two sentences: whose records, which month, and which totals you will test.', example: 'I will test my own budget spreadsheet for October. I will test total money in, total money out and the ending balance against my bank statement.' } },
      { pause: 'Questions about choosing records, materiality or writing the program?' },
      { say: 'Your homework is this plan, done in real life. Next lesson you carry out the tests and document them as workpapers.' },
    ],
    recap: [
      'This is a practice audit: you report procedures and findings, not an opinion, because you are not independent.',
      'A scope note names the records, the month, the totals tested and the evidence.',
      'Set materiality from spending, with a lower performance materiality and the reason written down.',
      'The audit program links each risk to its assertion and the test that answers it.',
    ],
    words: [
      { term: 'audit program', means: 'the list of risks, assertions and tests the auditor will carry out' },
      { term: 'agreed-upon procedures', means: 'a service that reports what was done and found, with no opinion' },
      { term: 'scope', means: 'what the work covers: the records, the period and the tests' },
      { term: 'performance materiality', means: 'a working amount below materiality, used to plan tests' },
      { term: 'completeness', means: 'the assertion that everything that happened was recorded' },
    ],
    homework: {
      deed: 'Project step 1: scope, materiality, risks and an audit program',
      how: '1. Choose one month of records you may see (ask permission if they are not yours). 2. Write a two-sentence scope note. 3. Set materiality and performance materiality, with the reason. 4. List four risks. 5. In a spreadsheet, write the audit program: risk, assertion, test, one row each. Save it in a project folder.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'acct302-14',
    title: 'Your project: carry out the tests',
    minutes: 14,
    goals: [
      'Trace and vouch a sample in both directions',
      'Reconcile the records to the bank and foot every total',
      'Document each test as a workpaper with tickmarks and exceptions',
    ],
    steps: [
      {
        say: 'Today you do the work in your program. You will test in both directions, reconcile to the bank, and record every result as you go.',
        board: {
          title: 'ACCT 302 · Your Project: Do It',
          lines: [
            'Foot the totals first',
            'Trace from the bank in; vouch from the records out',
            'Reconcile the ending balance',
            'Write it down as you go',
          ],
        },
      },
      { say: 'Start with the quick win: foot every total in your records. Formulas break, rows get skipped. A wrong sum is the cheapest error to find.' },
      {
        say: 'Then the two directions you learned in unit two. Each answers a different risk from your program.',
        board: {
          title: 'Two directions',
          lines: [
            'Vouch: record → receipt or statement (did it happen?)',
            'Trace: statement → record (was everything recorded?)',
            'Vouch tests occurrence and accuracy',
            'Trace tests completeness',
          ],
        },
      },
      { say: 'Work from a copy of your records, never the original. You will mark it up, and you want the first version untouched for comparison.' },
      { say: 'Do the trace in full if you can. One month of bank lines is often under a hundred. Tick each one as you find it in your records.' },
      {
        check: {
          ask: 'You tick every bank line and find a $14.99 charge that is not in your spreadsheet. What kind of error is it?',
          replies: ['An occurrence error', 'A completeness error: a real charge left out', 'A footing error', 'Not an error'],
          right: 1,
          why: 'The charge happened but was not recorded, so the records are incomplete. It is exactly what tracing from the statement is meant to find.',
        },
      },
      {
        say: 'For vouching, pick a sample. Take every item over your performance materiality, then a random handful of the rest. A spreadsheet’s RAND helps.',
        board: {
          title: 'Choosing a vouching sample',
          lines: [
            'Every item over performance materiality: test all',
            'Then 10 to 15 at random from the rest',
            'Spreadsheet: add =RAND(), sort, take the top rows',
            'Keep the sorted list: it shows how you picked',
          ],
        },
      },
      { say: 'For each item, find the receipt, the order email, or the statement line, and check the date, the amount and what it was for.' },
      { say: 'Watch for transfers between your own accounts. Moving money to savings is not spending. Counting it as spending is an occurrence error.' },
      {
        say: 'Then the reconciliation. Your records’ ending balance should agree with the bank’s, after items in transit. You did this in lesson seven.',
        board: {
          title: 'The reconciliation',
          lines: [
            'Bank ending balance',
            '+ deposits in transit − payments not yet cleared',
            '= adjusted bank balance',
            'Compare with the ending balance in your records',
            'Every difference explained or listed as an error',
          ],
        },
      },
      { say: 'Write it down as you go, not afterwards. Each test is a workpaper: purpose, source, procedure, results, conclusion, as in lesson eleven.' },
      { say: 'Exceptions are not failures of yours. They are the findings. Write each one down with its amount, even the small ones; you will judge them next time.' },
      {
        check: {
          ask: 'A $60 restaurant charge has no receipt, but the bank line shows the place and date. What do you record?',
          replies: ['Delete the line from the records', 'The bank line as evidence of occurrence, and note there is no receipt', 'Mark it an error worth $60', 'Make up a receipt'],
          right: 1,
          why: 'The bank statement is outside evidence that it happened. Note the missing receipt, which is a small control point, but it is not a misstatement.',
        },
      },
      {
        solve: {
          title: 'Your reconciliation',
          prompt: 'The bank shows $1,284.50 on October 31. A $200 deposit made Oct 31 shows Nov 1. A $45.50 payment has not cleared. Your records say $1,425.00. What is the unexplained difference?',
          answer: 14,
          unit: 'dollars',
          accept: ['$14', '14.00'],
          hints: [
            'Adjusted bank = 1,284.50 + 200 − 45.50.',
            'That is $1,439.00. Compare it with $1,425.00.',
          ],
          solution: 'Adjusted bank = 1,284.50 + 200 − 45.50 = $1,439.00. Records say $1,425.00, so $14.00 is unexplained. Go looking: perhaps a refund or a fee missed in the records.',
          after: 'A $14 gap is a lead. Find the line it came from.',
        },
      },
      {
        solve: {
          title: 'The size of your sample',
          prompt: 'Your month has 72 spending items. Six are over your $36 performance materiality and will all be tested. You will add 12 at random from the rest. How many items will you vouch in all?',
          answer: 18,
          unit: 'items',
          hints: [
            'Add the items tested in full to the random picks.',
            '6 + 12.',
          ],
          solution: '6 large items tested in full + 12 random picks = 18 items vouched. The random 12 come from the other 66.',
        },
      },
      { explain: { ask: 'In your own words: why do you trace from the bank into your records, rather than only checking your records against receipts?', look: ['completeness', 'missing', 'outside', 'recorded'], model: 'Checking my records against receipts only tests what I recorded. To find what I left out, I have to start from an outside record, the bank statement, and look for each line in my records. That tests completeness.' } },
      { pause: 'Questions about the sample, the two directions or the reconciliation?' },
      { say: 'Your homework is the fieldwork itself. Bring back workpapers, not just answers: next time you judge what you found.' },
    ],
    recap: [
      'Foot every total first; formulas and skipped rows cause real errors.',
      'Trace from the bank to test completeness; vouch from the records to test occurrence and accuracy.',
      'Test every item over performance materiality and a random sample of the rest, and keep how you picked.',
      'Reconcile the ending balance, and document each test, with every exception, as you go.',
    ],
    words: [
      { term: 'vouching', means: 'testing a recorded item back to its evidence' },
      { term: 'tracing', means: 'following evidence forward to see it was recorded' },
      { term: 'exception', means: 'an item where the test did not come out as expected' },
      { term: 'fieldwork', means: 'carrying out the audit tests and gathering evidence' },
      { term: 'occurrence', means: 'the assertion that recorded items really happened' },
    ],
    homework: {
      deed: 'Project step 2: foot, trace, vouch and reconcile one month',
      how: '1. Foot every total in your records. 2. Trace each bank line into your records, ticking each. 3. Pick your vouching sample (large items plus random) and vouch each to a receipt or statement line. 4. Reconcile the ending balance. 5. Save each test as a workpaper with a tickmark legend and every exception listed. Black out account numbers.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'acct302-15',
    title: 'Your project: judge the findings and improve',
    minutes: 13,
    goals: [
      'Total your findings and judge them against materiality',
      'Find the root cause of each finding and fix the control, not only the number',
      'Review your own workpapers as a senior would',
    ],
    steps: [
      {
        say: 'You have done the tests. Now you judge what you found, fix what caused it, and review your own file before anyone else reads it.',
        board: {
          title: 'ACCT 302 · Your Project: Check and Improve',
          lines: [
            'Sum the findings; compare with materiality',
            'Ask why each happened: the root cause',
            'Review your file as your toughest senior would',
          ],
        },
      },
      { say: 'Make one sheet, your own summary of misstatements, as in lesson eight. One row per finding: what, how much, which direction, which total it changes.' },
      {
        say: 'Then judge. Each finding against performance materiality, and the total against materiality. Do not net overstatements against understatements.',
        board: {
          title: 'Your summary of findings',
          lines: [
            'One row per finding: what, amount, direction',
            'Which total it changes: in, out, or balance',
            'Each one vs performance materiality',
            'The total vs materiality',
            'Corrected? Mark yes or no',
          ],
        },
      },
      {
        check: {
          ask: 'You found a $14.99 subscription left out, a $200 transfer counted as spending, and a $9 typo. Which is the biggest?',
          replies: ['The subscription', 'The transfer counted as spending', 'The typo', 'They are all the same size'],
          right: 1,
          why: 'The transfer overstates spending by $200, far above a $48 materiality. The other two are small, though they still go on the summary.',
        },
      },
      { say: 'Correcting the numbers is the easy half. The real improvement is asking why each error happened, so next month it does not happen again.' },
      {
        say: 'Auditors call this the root cause. Keep asking why until you reach something you can change: a habit, a step, a setting.',
        board: {
          title: 'Finding the root cause',
          lines: [
            'Finding: a subscription missing from my records',
            'Why? It renews on its own, with no email I read',
            'Why? I only record what I remember paying',
            'Root cause: no step that starts from the bank',
            'Fix: a weekly 10-minute match of bank to records',
          ],
        },
      },
      {
        say: 'Before you call the file done, run your own review. Use the five commonest notes from lesson eleven as a checklist, paper by paper.',
        board: {
          title: 'Your self-review checklist',
          lines: [
            'Source: where each number came from, and its date',
            'Legend: every tickmark explained',
            'Conclusion: written on every workpaper',
            'Exceptions: each followed up, with an amount',
            'Tie-out: the summary agrees to the workpapers',
          ],
        },
      },
      { say: 'Fresh eyes help. Leave the file a day, then review it, or ask a friend to read it and tell you where they got lost.' },
      { say: 'A good fix is a control, small enough to keep. A weekly bank match. A rule that transfers get their own category. A receipt photo at the till.' },
      {
        lab: {
          title: 'Reviewing a workpaper as a senior',
          at: 1,
          intro: 'Come to the great ledgers. Beatrix has a student’s project file. Review it the way her own senior reviews hers.',
          steps: [
            { do: 'Open the vouching workpaper', see: 'Eighteen items, tickmarks beside each, a legend at the foot. But no line says how the twelve random items were picked.' },
            {
              do: 'Write the review note',
              ask: 'Which note should Beatrix write?',
              replies: ['“Sloppy work.”', '“How were the 12 random items selected? Please attach the sorted list.”', '“Looks fine.”'],
              right: 1,
              why: 'A good review note is a specific, answerable question. The student can clear it by attaching the RAND-sorted list.',
            },
            { do: 'Open the summary of findings', see: 'Three findings listed. The total is $223.99, against materiality of $48. The conclusion says “records are fine.”' },
            {
              do: 'Judge the conclusion',
              ask: 'What is wrong with “records are fine”?',
              replies: ['Nothing; the errors were small', 'The total is over materiality, so the conclusion does not follow', 'It should be longer'],
              right: 1,
              why: '$223.99 is well over $48. Unless the errors were corrected, the records’ spending total was materially wrong, and the conclusion must say so.',
            },
          ],
          record: 'Write one review note you expect a senior would write on your own file.',
          after: 'Review yourself first. It is the fastest way to get better, and seniors notice.',
        },
      },
      { say: 'Then tie out. Each finding on your summary should point to the workpaper that found it, and each total should agree to the records.' },
      { say: 'If any finding has no clear root cause, say so. “Cause unknown, watch next month” is honest; a guessed cause is not.' },
      { say: 'Fix what the review finds. Then correct the records, and mark on your summary which findings were corrected, just as a client would.' },
      { say: 'If you audited a club’s records, share findings with the treasurer kindly and privately first, as in lesson twelve. They are a partner, not a suspect.' },
      {
        solve: {
          title: 'Total of the findings',
          prompt: 'Your summary lists: a missed subscription of $14.99, a $200 transfer counted as spending, and a $9 typo that overstated a purchase. What is the total of the findings, in dollars?',
          answer: 223.99,
          tolerance: 0.01,
          unit: 'dollars',
          accept: ['$223.99'],
          hints: [
            'Add all three amounts; do not net them.',
            '14.99 + 200 + 9.',
          ],
          solution: '14.99 + 200 + 9 = $223.99. Against $48 materiality the total is material, mostly from the transfer. The subscription understates spending and the other two overstate it; list each in full.',
        },
      },
      {
        solve: {
          title: 'Corrected spending',
          prompt: 'Your records said October spending was $2,400. Add the missed $14.99 subscription, take out the $200 transfer, and remove the $9 overstatement. What is corrected spending?',
          answer: 2205.99,
          tolerance: 0.01,
          unit: 'dollars',
          accept: ['$2,205.99'],
          hints: [
            'Start at 2,400. The subscription adds; the transfer and the typo subtract.',
            '2,400 + 14.99 − 200 − 9.',
          ],
          solution: '2,400 + 14.99 − 200 − 9 = $2,205.99. That is the spending your report will show after corrections.',
          after: 'Now the number is right, and the fix will keep it right.',
        },
      },
      {
        check: {
          ask: 'Which is the best improvement after finding a forgotten subscription?',
          replies: ['Correct October and move on', 'Correct October and add a weekly bank-to-records match', 'Cancel every subscription', 'Stop keeping records'],
          right: 1,
          why: 'Correcting the number fixes October. Adding a small control that starts from the bank fixes the cause, so November is right too.',
        },
      },
      { note: { prompt: 'Write the root cause of your biggest finding and the small control you will add to stop it happening again.', example: 'My biggest finding was… It happened because… From now on I will…' } },
      { pause: 'Questions about judging findings, root causes or reviewing your own file?' },
    ],
    recap: [
      'List every finding in full on one summary; judge each against performance materiality and the total against materiality.',
      'Correcting the number fixes one month; fixing the root cause with a small control fixes the next.',
      'Review your own file with the common review notes before anyone else does.',
      'Share findings on someone else’s records kindly and privately first.',
    ],
    words: [
      { term: 'root cause', means: 'the underlying reason an error happened, which a fix can address' },
      { term: 'corrected misstatement', means: 'an error found and fixed in the records' },
      { term: 'self-review', means: 'checking your own work against a reviewer’s standards before handing it in' },
      { term: 'remediation', means: 'the fix put in place to stop a finding recurring' },
    ],
    homework: {
      deed: 'Project step 3: summary of findings, root causes and a fix',
      how: '1. Make a summary of findings: each with amount, direction and the total it changes. 2. Total them and compare with materiality. 3. For your two biggest, ask why until you reach a root cause, and write one small control for each. 4. Review your file against the five common review notes and clear each one. 5. Correct the records and mark what was corrected.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'acct302-16',
    title: 'Your project: report it and show it',
    minutes: 14,
    goals: [
      'Write a short practice audit report of procedures and findings',
      'Present your project on a résumé and in an interview, honestly',
      'Know the next steps into auditing as a career',
    ],
    steps: [
      {
        say: 'The last step: a report someone can read in two minutes, a file that backs it up, and the words to tell an employer what you did.',
        board: {
          title: 'ACCT 302 · Your Project: Finish and Show',
          lines: [
            'A one-page report of procedures and findings',
            'A tidy file behind it',
            'A résumé line and an interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Your report follows the shape of a real agreed-upon procedures report. No opinion: what you did, what you found, and the fixes made.',
        board: {
          title: 'Your one-page report',
          lines: [
            'Title and scope: whose records, which month',
            'Procedures: footing, tracing, vouching, reconciling',
            'Findings: each with its amount; the total vs materiality',
            'Corrections and the controls you added',
            'A clear line: a practice audit, not an opinion',
          ],
        },
      },
      { say: 'Keep findings in numbers and plain words. “Spending was overstated $200 by a transfer to savings” tells a reader everything in one line.' },
      {
        check: {
          ask: 'Which closing line fits a practice audit of your own records?',
          replies: ['“In our opinion, the records are fairly presented.”', '“These procedures are not an audit, and no opinion is expressed.”', '“The records are guaranteed correct.”', '“Audited by a CPA.”'],
          right: 1,
          why: 'You are not independent and not licensed, so you report procedures and findings and say plainly that no opinion is given. Real agreed-upon procedures reports say much the same.',
        },
      },
      { say: 'Read your draft once as a stranger would. Could they tell what you tested, what went wrong and what you changed? If not, cut and clarify.' },
      { say: 'Tidy the file. One folder: the scope note, the program, the workpapers, the summary of findings and the report. Black out anything private.' },
      { say: 'Now the résumé. Start with a strong verb, say what you did, put in a number, and never claim more than you did. No “audited” and no “CPA.”' },
      {
        say: 'In an interview, tell it as a story. Interviewers for audit jobs ask about exactly this: attention to detail and finding a problem.',
        board: {
          title: 'Telling it in an interview',
          lines: [
            'Situation: I tested a month of real records',
            'Task: find errors and fix their cause',
            'Action: traced every bank line, vouched 18 items',
            'Result: found $224 of errors and added a weekly check',
            'What I learned: start from outside evidence',
          ],
        },
      },
      { say: 'That shape is often called STAR: situation, task, action, result. Add what you learned. Practice it aloud once; it gets easier fast.' },
      {
        say: 'Where does auditing lead? Two big paths. External audit in a public accounting firm, and internal audit inside a company or a government.',
        board: {
          title: 'Next steps',
          lines: [
            'External audit: start as an audit associate at a CPA firm',
            'Internal audit: the CIA certification (from the IIA)',
            'IT audit: the CISA certification (from ISACA)',
            'CPA exam: Auditing (AUD) is one of three core sections',
            'Licensure rules differ: check your state board',
          ],
        },
      },
      { say: 'The CPA exam has three core sections, Auditing, Financial Accounting and Regulation, plus one discipline you choose. Each state sets license rules.' },
      { say: 'Many firms hire interns in the junior year of college for busy season, January to April. It is the usual door into external audit.' },
      {
        check: {
          ask: 'You want to audit companies’ IT systems and data security. Which certification fits that path best?',
          replies: ['CISA', 'CIA', 'A real estate license', 'A notary commission'],
          right: 0,
          why: 'The CISA, from ISACA, is the common certification for IT audit. The CIA is for internal audit broadly, and the CPA for public accounting.',
        },
      },
      { say: 'Learn the tools too. Strong spreadsheet skills first, then data tools like Power BI, SQL or Python. Audit work today is more and more done with data.' },
      {
        lab: {
          title: 'Reading a finished practice report',
          at: 0,
          intro: 'Come to the demonstration table. Beatrix has the chess club’s finished report. Read it as the club’s board would.',
          steps: [
            { do: 'Read the scope and procedures', see: '“We traced all 41 October bank lines to the treasurer’s spreadsheet, vouched 15 items to receipts, and reconciled the ending balance of $2,310.”' },
            {
              do: 'Read the findings',
              ask: '“Cash dues of $40 from two members were deposited but not recorded.” Which assertion failed?',
              replies: ['Completeness', 'Occurrence', 'Valuation'],
              right: 0,
              why: 'Money that came in was left out of the records, so the records were incomplete. Tracing from the bank found it.',
            },
            { do: 'Read the fix', see: '“The treasurer now writes a receipt for every cash payment and the secretary matches the receipt book to deposits each month.”' },
            {
              do: 'Read the last line',
              ask: 'The report ends: “This was not an audit and no opinion is expressed.” Why include it?',
              replies: ['To sound modest', 'So no reader relies on it as an independent audit', 'Because the law forbids club reports'],
              right: 1,
              why: 'It tells readers exactly how much assurance they have. Honest labels are the whole point of the three levels of service from lesson one.',
            },
          ],
          record: 'Write the one-sentence finding from your own project you are proudest of.',
          after: 'Clear scope, clear findings, a fix, and an honest label. That report is ready for any board.',
        },
      },
      {
        code: {
          title: 'Your résumé line',
          kind: 'write',
          prompt: 'Write one résumé line for your project. Start with a strong verb, say what you tested, include a number, and claim no more than you did.',
          starter: 'Did an audit of my money.',
          tests: [
            { name: 'Between 12 and 40 words', words: [12, 40] },
            { name: 'Starts with an action verb', uses: '^\\s*(Tested|Traced|Vouched|Reconciled|Performed|Planned|Reviewed|Identified|Documented|Designed|Conducted|Analyzed|Examined|Built|Completed|Found)\\b' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Makes no claim to be a CPA or an audit opinion', lacks: '\\b(CPA|opinion|audited)\\b', flags: 'i' },
          ],
          hints: [
            'Begin with a verb like Tested, Reconciled or Performed.',
            'Say what you tested and the tool, then a number: items vouched, dollars of errors found.',
          ],
          solution: 'Performed a practice audit of one month of personal financial records in Google Sheets: traced 64 bank transactions, vouched 18 items, and identified $224 of errors.',
          review: 'Look for a strong opening verb, what was tested, the tool, a real number, and no claim beyond the work.',
          after: 'A reader knows exactly what you can do. That is all a résumé line must do.',
        },
      },
      {
        solve: {
          title: 'Your error rate',
          prompt: 'You vouched 18 items and found 2 with errors. What share of the vouched items had errors, in percent, to the nearest whole number?',
          answer: 11,
          unit: 'percent',
          accept: ['11%'],
          hints: [
            'Divide 2 by 18.',
            '2 ÷ 18 = 0.111.',
          ],
          solution: '2 ÷ 18 = 0.111, or 11%. A number like this, with the fix you added, makes a strong last line in your report.',
        },
      },
      { explain: { ask: 'In your own words: how would you describe this project to an interviewer without overstating it?', look: ['practice', 'traced', 'vouched', 'found', 'fixed'], model: 'I did a practice audit of a month of real records. I traced every bank line, vouched a sample to receipts, found and corrected the errors, and added a weekly check. It was not a formal audit, but it used the same methods.' } },
      { pause: 'Questions about the report, the résumé line, or where auditing can take you?' },
      { say: 'You have planned, tested, judged and reported. That is an audit’s whole shape, done with your own hands. Well done.' },
    ],
    recap: [
      'A practice report gives scope, procedures, findings, corrections and controls, and says plainly that it is not an opinion.',
      'A résumé line starts with a verb, names what you tested, has a number and claims no more than you did.',
      'Tell the project in an interview as situation, task, action, result and what you learned.',
      'Next steps: an audit associate role, the CPA exam’s AUD section, or the CIA and CISA; check your state’s license rules.',
    ],
    words: [
      { term: 'practice report', means: 'a written report of procedures and findings with no opinion' },
      { term: 'STAR', means: 'situation, task, action, result: a way to tell a work story' },
      { term: 'CPA', means: 'certified public accountant, licensed by a state' },
      { term: 'CIA', means: 'Certified Internal Auditor, from the Institute of Internal Auditors' },
      { term: 'CISA', means: 'Certified Information Systems Auditor, from ISACA' },
    ],
    homework: {
      deed: 'Project step 4: write the report, add your résumé line, tell it aloud',
      how: '1. Write a one-page report: scope, procedures, findings with amounts, total vs materiality, corrections, controls added, and “This was not an audit and no opinion is expressed.” 2. Put the report and workpapers in one folder; black out private details. 3. Add your résumé line. 4. Say your STAR story aloud once, or record it on your phone.',
      link: 'https://www.aicpa-cima.com/resources/landing/cpa-exam',
    },
  },
];

export const EXAM = [
  {
    ask: 'A bank asks what an audit really promises about the borrower’s statements. What is the best answer?',
    replies: [
      'A guarantee that there are no errors',
      'Reasonable assurance of no material misstatement',
      'That fraud was found if any existed',
      'A forecast of next year’s profit',
    ],
    right: 1,
    why: 'An audit gives reasonable assurance, high but not absolute, about material misstatement. It is not a guarantee and it does not forecast.',
  },
  {
    ask: 'An accountant presents a client’s numbers as statements and gives no assurance on them. What is this service?',
    replies: [
      'An audit',
      'A review',
      'A compilation',
      'A forensic audit',
    ],
    right: 2,
    why: 'A compilation arranges the client’s numbers with no assurance. A review gives limited assurance, and an audit gives reasonable assurance.',
  },
  {
    ask: 'The auditor judges inherent risk at 1.0 and control risk at 0.8, and wants audit risk of 4%. What detection risk can she accept?',
    replies: [
      '5%',
      '3.2%',
      '8%',
      '0.5%',
    ],
    right: 0,
    why: 'DR = AR ÷ (IR × CR) = 0.04 ÷ (1.0 × 0.8) = 0.05, or 5%.',
  },
  {
    ask: 'The cashier takes the money, records the sale and also makes the bank deposit. Which control is missing?',
    replies: [
      'A going-concern review',
      'Confirmation of receivables',
      'A quarterly dividend',
      'Segregation of duties',
    ],
    right: 3,
    why: 'Holding the cash, recording it and depositing it should be split among people, so one cannot hide a theft.',
  },
  {
    ask: 'The auditor wants to prove that all of a company’s sales were recorded. Which direction should she test?',
    replies: [
      'From the ledger to the shipping documents',
      'From the shipping documents to the ledger',
      'From the bank statement to the budget',
      'From the budget to the ledger',
    ],
    right: 1,
    why: 'To catch omissions, start with the source documents and see whether each reached the ledger. Starting from the ledger cannot find what was never entered.',
  },
  {
    ask: 'A sample covering $50,000 of a $1,000,000 population contains $1,500 of overstatement. What is the projected error?',
    replies: [
      '$1,500',
      '$15,000',
      '$30,000',
      '$75,000',
    ],
    right: 2,
    why: 'The error rate is 1,500 ÷ 50,000 = 3%. Applied to $1,000,000 that is $30,000.',
  },
  {
    ask: 'Which piece of evidence is generally the most reliable?',
    replies: [
      'A bank’s confirmation sent straight to the auditor',
      'A manager’s verbal answer',
      'A photocopy of the company’s invoice',
      'A spreadsheet the client prepared',
    ],
    right: 0,
    why: 'Evidence from an outside party, delivered directly to the auditor, is hard for the client to alter. Inside papers and spoken answers are weaker.',
  },
  {
    ask: 'The statements contain a material error in one account only, and management will not correct it. What opinion fits?',
    replies: [
      'Unmodified',
      'Adverse',
      'Qualified',
      'Disclaimer',
    ],
    right: 2,
    why: 'Material but confined: the auditor says the statements are fair except for that matter, which is a qualified opinion.',
  },
  {
    ask: 'The client will not provide records and the missing evidence affects nearly all of the statements. What opinion does the auditor give?',
    replies: [
      'Unmodified',
      'No opinion: a disclaimer',
      'Qualified',
      'Adverse',
    ],
    right: 1,
    why: 'When pervasive evidence cannot be obtained the auditor cannot form an opinion and issues a disclaimer, which is not a finding that the statements are wrong.',
  },
  {
    ask: 'A firm keeps a client’s accounting records and then audits them. Which threat to independence is the clearest?',
    replies: [
      'Intimidation',
      'Advocacy',
      'Familiarity',
      'Self-review',
    ],
    right: 3,
    why: 'The firm would be examining numbers it produced itself, so it is unlikely to find its own mistakes. That is a self-review threat.',
  },
  {
    ask: 'A retailer’s profit fell to nearly zero this year, though its sales are steady at $12 million. Which materiality benchmark is most sensible?',
    replies: [
      'A small share of revenue, such as 0.5%',
      '5% of this year’s pre-tax income',
      'Last year’s materiality, unchanged',
      'The largest single sale of the year',
    ],
    right: 0,
    why: 'When profit is near zero, 5% of it is tiny and unstable. Revenue is steadier and shows the size of the business, so a small share of it is a common choice.',
  },
  {
    ask: 'Testing an approval control, the sample deviation rate is 1.7% but the upper deviation limit is 7.7%. The tolerable rate is 5%. What should the auditor conclude?',
    replies: [
      'Rely on the control fully, since 1.7% is under 5%',
      'The company has committed fraud',
      'Rely on the control less and do more substantive testing',
      'Drop the deviation and test another item',
    ],
    right: 2,
    why: 'The auditor judges the upper limit, which adds an allowance for sampling risk. At 7.7% it is above the 5% tolerable rate, so the control cannot be relied on as planned.',
  },
  {
    ask: 'Why must a customer’s confirmation reply go straight to the auditor and not through the client?',
    replies: [
      'Customers prefer writing to auditors',
      'It is cheaper to post',
      'The client is not allowed to know the balance',
      'So the client cannot change or forge the reply',
    ],
    right: 3,
    why: 'A confirmation is strong evidence because it comes directly from an outside party. If the client handles it, it could be altered.',
  },
  {
    ask: 'A sale shipped on January 3 is recorded on December 31 of the prior year. What does this cutoff error do to the prior year?',
    replies: [
      'Understates its revenue',
      'Overstates its revenue and its gross profit',
      'Has no effect, since the year is over',
      'Overstates its cash only',
    ],
    right: 1,
    why: 'The goods left in January, so the sale belongs to the new year. Booking it early pulls revenue, and the profit on it, into the old year.',
  },
  {
    ask: 'With a $40,000 sampling interval, an account booked at $5,000 is found to be worth $4,000. What is the projected misstatement from it?',
    replies: [
      '$1,000',
      '$4,000',
      '$8,000',
      '$40,000',
    ],
    right: 2,
    why: 'Tainting is 1,000 ÷ 5,000 = 20%. Projected misstatement is tainting × interval: 20% × 40,000 = $8,000.',
  },
  {
    ask: 'Which journal entry most deserves a closer look in a fraud-focused test?',
    replies: [
      'A round $200,000 revenue entry posted by the CFO after year end with the note “adj.”',
      'A monthly depreciation entry generated by the system',
      'A routine payroll entry posted on the usual day',
      'An entry recording a supplier invoice matched to a receiving report',
    ],
    right: 0,
    why: 'Round amounts, a senior poster, late timing, revenue and a vague description are all marks of possible management override.',
  },
  {
    ask: 'At an inventory count the auditor picks pallets on the floor and looks for each on the count sheets. Which assertion does this test?',
    replies: [
      'Existence',
      'Valuation',
      'Rights and obligations',
      'Completeness',
    ],
    right: 3,
    why: 'Starting from the goods on the floor and finding them on the sheets shows that what is there was recorded: completeness. Sheet to floor tests existence.',
  },
  {
    ask: 'Two weeks after the audit file was assembled, a missing document turns up. What is the right way to add it?',
    replies: [
      'Slip it into the old workpaper quietly',
      'As a dated, signed addition that says what was added and why',
      'Leave it out, since the file is closed',
      'Rewrite the whole workpaper with a new date',
    ],
    right: 1,
    why: 'After assembly, changes must be documented with who, when and why. A quiet change to a closed file can look like a cover-up.',
  },
  {
    ask: 'No error was found, but anyone in accounting can post entries of any size with no review, and the accounts are large. What may this be?',
    replies: [
      'Nothing, because no error was found',
      'Only a matter for next year',
      'A material weakness, if a material error could get through unnoticed',
      'A self-review threat',
    ],
    right: 2,
    why: 'A material weakness is about what could happen: a reasonable possibility that a material misstatement is not prevented or caught in time. No error need have been found.',
  },
  {
    ask: 'A student completes a practice audit of his own budget records. Which line belongs in his report?',
    replies: [
      '“This was not an audit, and no opinion is expressed.”',
      '“In our opinion, the records are fairly presented.”',
      '“Audited by a certified public accountant.”',
      '“The records are guaranteed free of error.”',
    ],
    right: 0,
    why: 'He is not independent of his own records or licensed, so he reports procedures and findings and says plainly that no opinion is given.',
  },
];
