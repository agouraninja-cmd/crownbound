// ACCT 302 — Auditing. Professor Imelda Strzelecki, the Balance Room, in the Counting House.
// Four lessons and the final test; the shape is written at the top of ./index.js.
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
];
