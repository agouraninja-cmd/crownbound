// CYB 303 — Security Risk, Governance & Compliance. Professor Ilse
// Brandvold, the Watch Room (the Slate Vault, Coppercrown). Measuring risk and
// keeping a risk register, the frameworks (NIST CSF 2.0, CIS Controls,
// ISO 27001), the rules (HIPAA, PCI DSS, GDPR and breach notices) and policies,
// audits and a security program. Its stations: 0 the demonstration table
// (scoring risks), 1 the network bench (Anneke, as an auditor sampling
// evidence), 2 the watch wall (Zeke: mapping controls, the breach clock). The
// shape of a lesson is in ./index.js.
//
// Facts a critic should check first: NIST CSF 2.0 (2024) has six functions
// including Govern; CIS Controls v8 has 18 controls; ISO/IEC 27001:2022's
// Annex A has 93 controls; HIPAA: 60 days; GDPR: 72 hours and the greater of
// €20 million or 4% of worldwide annual turnover; PCI DSS: 12 requirements.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'cyb303-1',
    title: 'Measuring Risk: Likelihood, Impact and a Risk Register',
    minutes: 14,
    goals: [
      'Score a risk by likelihood and impact, and rank several risks',
      'Choose a treatment for a risk: reduce, transfer, avoid or accept',
      'Work out an annual loss, and decide if a control is worth its cost',
    ],
    steps: [
      {
        say: 'Welcome back. No scanners today. Today is the work that decides where the money and hours go. It starts with: what could go wrong, and how badly?',
        board: {
          title: 'CYB 303 · Lesson 1: Measuring risk',
          lines: [
            'Asset, threat, vulnerability',
            'Risk = likelihood × impact',
            'The risk register',
            'Reduce, transfer, avoid or accept',
          ],
        },
      },
      { say: 'Every manager asks the same thing about security: is it worth the money? Risk work gives you numbers to answer with.' },
      { say: 'You cannot protect everything equally. A company that tries ends up protecting nothing well. Risk work is how you choose.' },
      {
        say: 'Four words, and learn them exactly. An asset is something worth protecting. A threat can harm it. A vulnerability is the weakness a threat could use.',
        board: {
          title: 'The vocabulary',
          lines: [
            'Asset: customer database',
            'Threat: a criminal who wants the data',
            'Vulnerability: no multi-factor on the admin login',
            'Risk: the chance the threat uses the weakness, and the harm',
          ],
        },
      },
      { say: 'Say the risk in one sentence: because of this weakness, this threat could harm this asset. If you cannot say it, you have not found the risk yet.' },
      { say: 'A threat with no vulnerability is not much of a risk. A weakness with no threat is not much either. Risk lives where they meet an asset that matters.' },
      {
        say: 'To compare risks, give each two scores from 1 to 5: how likely it is, and how much it would hurt. Multiply them. That is the risk score.',
        board: {
          title: 'A 5 × 5 scoring',
          lines: [
            'Likelihood: 1 rare · 3 possible · 5 almost certain',
            'Impact: 1 minor · 3 serious · 5 severe',
            'Score = likelihood × impact (1 to 25)',
            '1–5 low · 6–12 medium · 15–25 high',
          ],
        },
      },
      {
        check: {
          ask: 'A risk has likelihood 4 and impact 3. A second has likelihood 2 and impact 5. Which scores higher?',
          replies: ['The first, with 12', 'The second, with 10', 'They tie', 'The second, because impact always wins'],
          right: 0,
          why: '4 × 3 = 12 and 2 × 5 = 10, so the first is higher. A simple product does not let a big impact override everything, so teams often treat a 5 in impact with extra care.',
        },
      },
      {
        check: {
          ask: 'An old test server holds no real data and is not on the internet. A criminal could, in theory, reach it. Which element makes this a low risk?',
          replies: ['The threat is missing', 'The asset is of little value, and exposure is low', 'The vulnerability is the only thing that counts', 'The risk register is empty'],
          right: 1,
          why: 'Risk needs a threat, a weakness and an asset that matters. Here the asset is of little worth and hard to reach, so both likelihood and impact are low.',
        },
      },
      {
        lab: {
          title: 'Score four risks and rank them',
          at: 0,
          intro: 'Come to the demonstration table. Four cards lie here, each a risk for a small clinic. We will score them and decide the order.',
          steps: [
            {
              do: 'Score card A: phishing steals a login',
              see: 'It happens to clinics all the time: likelihood 4. Stolen mail login exposes some patient messages: impact 3. Score 4 × 3 = 12, medium.',
            },
            {
              do: 'Score card B: the public web server is unpatched',
              see: 'A known flaw, exposed to the internet: likelihood 3. It leads to the patient database: impact 5. Score 3 × 5 = 15, high.',
            },
            {
              do: 'Score card C and D',
              see: 'C, a lost laptop with full-disk encryption: likelihood 3, impact 1, score 3. D, a flood in the server room: likelihood 1, impact 5, score 5. Both low.',
            },
            {
              do: 'Rank the four',
              ask: 'Which risk do you treat first?',
              replies: ['A, the most common', 'B, the highest score', 'D, the scariest to imagine'],
              right: 1,
              why: 'B scores 15, the highest. Ranking by score keeps the team from chasing the dramatic risk or the familiar one over the real one.',
            },
            {
              do: 'Choose a treatment for card D',
              ask: 'The flood is rare but costly, and cheap insurance exists. What is buying it called?',
              replies: ['Reducing the risk', 'Transferring the risk', 'Accepting the risk'],
              right: 1,
              why: 'Insurance moves part of the financial loss to someone else. That is transfer. It does not make a flood less likely.',
            },
          ],
          record: 'In your own words: why rank risks by score rather than by which one worries you most?',
          after: 'Scores are judgment, and two people may differ by a point. Writing the reason next to the score is what makes it useful.',
        },
      },
      { say: 'All of this goes in a risk register. A table: the risk, its owner, its likelihood and impact, its score, the treatment chosen, and a review date.' },
      {
        say: 'For each risk you pick one of four treatments. Then you score it again with the control in place. What is left is the residual risk.',
        board: {
          title: 'Four treatments',
          lines: [
            'Reduce: add a control (patch, MFA, backup)',
            'Transfer: share the loss (insurance, a contract)',
            'Avoid: stop the activity that creates the risk',
            'Accept: knowingly live with it (a manager signs)',
            'Residual risk = what is left after the control',
          ],
        },
      },
      { say: 'Accepting is allowed, but it must be a decision by someone with the authority, written down. Ignoring a risk is not accepting it.' },
      { say: 'Sometimes you need money, not scores. First the single loss: asset value times the exposure factor, the share of it lost in one event.' },
      {
        say: 'Then multiply by how many times a year it is expected, the annual rate of occurrence. Once in ten years is 0.1.',
        board: {
          title: 'Quantifying risk',
          lines: [
            'SLE = asset value × exposure factor',
            'ALE = SLE × ARO (annual rate of occurrence)',
            'Control is worth it if: drop in ALE > yearly cost',
            'Example: $100,000 × 30% = $30,000 per event',
            'Once in 10 years: ARO 0.1, so ALE = $3,000',
          ],
        },
      },
      {
        solve: {
          title: 'Annual loss expectancy',
          prompt: 'A file server holds data worth $200,000. A ransomware attack would destroy about 25% of its value, and one is expected about once every five years. What is the ALE in dollars?',
          answer: 10000,
          unit: 'dollars a year',
          hints: [
            'First the single loss expectancy: asset value times the exposure factor. 25% is 0.25.',
            'SLE = $200,000 × 0.25 = $50,000. Once every five years is 0.2 a year. Multiply.',
          ],
          solution: 'SLE = $200,000 × 25% = $50,000. ARO = 1 ÷ 5 = 0.2 a year. ALE = $50,000 × 0.2 = $10,000 a year.',
          after: 'Ten thousand a year of expected loss. Now we can ask what a control is worth.',
        },
      },
      {
        solve: {
          title: 'Is the control worth it?',
          prompt: 'A backup and filtering service costs $3,000 a year and would cut the ARO of that ransomware from 0.2 to 0.05. The SLE is still $50,000. What is the net yearly benefit in dollars?',
          answer: 4500,
          unit: 'dollars a year',
          hints: [
            'Find the new ALE: $50,000 × 0.05.',
            'The old ALE was $10,000 and the new is $2,500, a drop of $7,500. Take away the $3,000 cost.',
          ],
          solution: 'New ALE = $50,000 × 0.05 = $2,500. Old ALE was $10,000, so the drop is $7,500. Net benefit = $7,500 − $3,000 = $4,500 a year. Worth buying.',
          after: 'It works only as well as the guesses behind it. Show the numbers and let people challenge them.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is the difference between a threat, a vulnerability and a risk?',
          look: ['threat', 'vulnerability', 'asset', 'likelihood'],
          model: 'A threat is something that could cause harm, a vulnerability is a weakness it could use, and a risk is the chance that it happens times the harm to an asset that matters.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Risk comes from a threat meeting a vulnerability in an asset that matters; score it as likelihood × impact.',
      'A risk register lists each risk with an owner, score, treatment and review date.',
      'Treat a risk by reducing, transferring, avoiding or accepting it. Accepting is a written decision, and some residual risk always remains.',
      'ALE = SLE × ARO. A control is worth buying when it cuts the ALE by more than it costs a year.',
    ],
    words: [
      { term: 'asset', means: 'anything of value that needs protection: data, systems, people, reputation' },
      { term: 'threat', means: 'anything or anyone that could harm an asset' },
      { term: 'vulnerability', means: 'a weakness that a threat could use' },
      { term: 'risk register', means: 'the table of known risks, their scores, owners and treatments' },
      { term: 'residual risk', means: 'the risk that remains after a control is in place' },
      { term: 'SLE', means: 'single loss expectancy: asset value × exposure factor' },
      { term: 'ARO', means: 'annual rate of occurrence: how many times a year an event is expected (once in 5 years = 0.2)' },
      { term: 'ALE', means: 'annual loss expectancy: SLE × annual rate of occurrence' },
    ],
    homework: {
      deed: 'Build a five-row risk register for your own digital life',
      how: 'In a spreadsheet, make columns: risk, likelihood (1–5), impact (1–5), score, treatment (reduce, transfer, avoid, accept), and what you will do. Fill five rows, such as a stolen phone, a hacked email account, a failed hard drive, photos with no backup, a reused password. Sort by score and do the top one this week.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'cyb303-2',
    title: 'Frameworks: NIST CSF, CIS Controls and ISO 27001',
    minutes: 13,
    goals: [
      'Name the six functions of the NIST Cybersecurity Framework and sort controls under them',
      'Say what the CIS Controls and their implementation groups are for',
      'Explain how ISO 27001 differs: it is a standard a company can be certified against',
    ],
    steps: [
      {
        say: 'Last time you ranked risks. Now, what do you do about them? You do not invent a program from nothing. You start from a framework others have tested.',
        board: {
          title: 'CYB 303 · Lesson 2: Frameworks',
          lines: [
            'NIST Cybersecurity Framework 2.0',
            'CIS Controls v8',
            'ISO/IEC 27001',
            'Framework, standard and law: not the same',
          ],
        },
      },
      { say: 'Teams that follow a common framework can compare notes, hire people who already know the vocabulary, and show customers a recognized plan.' },
      { say: 'A framework is a shared checklist and language. It tells you what a complete program covers, so you can see what is missing and show it to others.' },
      {
        say: 'The NIST Cybersecurity Framework came from the U.S. government and is free to use. Version 2.0 came out in 2024 and has six functions.',
        board: {
          title: 'NIST CSF 2.0: six functions',
          lines: [
            'Govern: strategy, roles, policy, risk decisions',
            'Identify: know your assets and risks',
            'Protect: safeguards, access, training, backups',
            'Detect: find attacks quickly',
            'Respond and Recover: act on it, then restore',
          ],
        },
      },
      { say: 'Govern is the new one in 2.0. It puts leadership in the loop: someone senior owns the program, and the risk choices are theirs.' },
      { say: 'The CSF is voluntary for most private companies, yet widely used. It also uses profiles: where you are now, and where you want to be.' },
      {
        check: {
          ask: 'A company has great firewalls and training, but no plan for what to do after a breach. Which functions are weakest?',
          replies: ['Identify and Protect', 'Respond and Recover', 'Govern only', 'Detect only'],
          right: 1,
          why: 'Firewalls and training are Protect. Not having a plan for after a breach is the gap in Respond and Recover. A framework shows you the hole you were not looking at.',
        },
      },
      {
        lab: {
          title: 'Sort six controls into the six functions',
          at: 2,
          intro: 'Over to the watch wall. Zeke has six controls on screen. Match each to the function it belongs to.',
          steps: [
            {
              do: 'Read control 1: an asset inventory',
              ask: 'A list of every laptop and server. Which function is this?',
              replies: ['Identify', 'Detect', 'Recover'],
              right: 0,
              why: 'You cannot protect what you do not know you have. Knowing the assets is the Identify function.',
            },
            {
              do: 'Read control 2: multi-factor sign-in',
              see: 'Every account must prove itself twice. That is a safeguard that stops attacks before they succeed: Protect.',
            },
            {
              do: 'Read control 3: alerts on odd logins',
              ask: 'An alert fires when a login arrives from a new country. Which function is this?',
              replies: ['Protect', 'Detect', 'Govern'],
              right: 1,
              why: 'Finding out that something is happening is Detect. It does not stop the login, it tells you.',
            },
            {
              do: 'Read controls 4 and 5',
              see: 'Control 4, a breach plan with a phone tree, put into action, is Respond. Control 5, bringing systems back from clean backups in a set order, is Recover.',
            },
            {
              do: 'Read control 6: the board approves the security policy',
              ask: 'Where does a director’s sign-off on policy sit?',
              replies: ['Govern', 'Protect', 'Identify'],
              right: 0,
              why: 'Who is accountable and who decides risk are Govern questions. They shape every other function.',
            },
          ],
          record: 'In your own words: give one example of a control for each of Identify, Protect and Detect.',
          after: 'With controls sorted this way, a gap shows up at once. Leave one function empty and you have found a risk.',
        },
      },
      { say: 'The CIS Controls come from the nonprofit Center for Internet Security. Version 8 has 18 controls, written as things to do, basics first.' },
      {
        say: 'They start with the basics, and the basics are where many common attacks are stopped. The first six are what a small team does first.',
        board: {
          title: 'CIS Controls v8 (the first six of 18)',
          lines: [
            '1 Inventory of enterprise assets',
            '2 Inventory of software assets',
            '3 Data protection',
            '4 Secure configuration',
            '5 Account management · 6 Access control',
          ],
        },
      },
      { say: 'They come in three implementation groups. IG1 is essential cyber hygiene for small teams with little security staff. IG3 is for large, high-risk ones.' },
      {
        say: 'ISO 27001 is different in kind: an international standard for an information security management system, an ISMS. A company can be certified to it.',
        board: {
          title: 'ISO/IEC 27001',
          lines: [
            'A management system: plan, do, check, improve',
            'Scope, risk assessment, Statement of Applicability',
            'Annex A (2022 edition): 93 controls in four themes',
            'Certified by an accredited outside auditor',
            'Certificate lasts three years, with yearly checks',
          ],
        },
      },
      { say: 'The CSF and CIS Controls are guides you use. ISO 27001 is one a company can be certified to. Customers ask for the certificate, so companies get it.' },
      {
        check: {
          ask: 'A customer wants proof, from an outside party, that your security management meets a recognized standard. Which fits best?',
          replies: ['Saying you follow the NIST CSF', 'An ISO 27001 certificate from an accredited auditor', 'A copy of your firewall rules', 'The CIS Controls list'],
          right: 1,
          why: 'The CSF and CIS are guidance you can follow but nobody certifies you for them. ISO 27001 certification comes from an outside audit. That is the proof a customer can rely on.',
        },
      },
      { say: 'Do not confuse these with laws. A framework is advice. A standard is a bar you agree to meet. A law is a rule you must meet. Next time: the laws.' },
      {
        note: {
          prompt: 'List the six NIST CSF 2.0 functions in order, with a few words for each.',
          example: 'Govern, Identify, Protect, Detect, Respond, Recover',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'NIST CSF 2.0 has six functions: Govern, Identify, Protect, Detect, Respond, Recover. Use them to sort controls and find gaps.',
      'The CIS Controls v8 are 18 prioritized actions; implementation group 1 is the basics for small teams.',
      'ISO 27001 is a standard for a security management system, and an outside auditor can certify a company against it.',
      'A framework is guidance, a standard is a bar you agree to meet (by choice or by contract), and a law is a rule you must follow.',
    ],
    words: [
      { term: 'framework', means: 'a shared structure of security activities used to build and judge a program' },
      { term: 'NIST CSF', means: 'the Cybersecurity Framework: Govern, Identify, Protect, Detect, Respond, Recover' },
      { term: 'CIS Controls', means: 'a prioritized list of 18 security actions, with three implementation groups' },
      { term: 'ISO 27001', means: 'the international standard for an information security management system' },
      { term: 'ISMS', means: 'information security management system: policies, risk work and controls run as a cycle' },
      { term: 'profile', means: 'in the CSF, a picture of where you are now or where you aim to be' },
    ],
    homework: {
      deed: 'Score a pretend company against the six NIST functions',
      how: 'Pick a small business you know, a club or a shop. Draw six boxes labeled Govern, Identify, Protect, Detect, Respond and Recover. In each, write what it has today, and rate it 0 to 3. Circle the weakest function and write one first step to improve it. Use the free NIST CSF 2.0 quick-start guides for help.',
      link: 'https://www.nist.gov/cyberframework',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'cyb303-3',
    title: 'The Rules: HIPAA, PCI DSS, GDPR and Breach Notices',
    minutes: 14,
    goals: [
      'Say who each of HIPAA, PCI DSS and GDPR applies to, and what each requires',
      'Work out a notification deadline from the day a breach is discovered',
      'Tell a law from an industry standard, and know to check state and local rules',
    ],
    steps: [
      {
        say: 'Some security is a choice. Some is the law. Today: three rules every security person meets, and what happens in the days after a breach.',
        board: {
          title: 'CYB 303 · Lesson 3: The rules',
          lines: [
            'HIPAA: health information, U.S.',
            'PCI DSS: payment cards, by contract',
            'GDPR: personal data of people in the EU',
            'Breach notices and their clocks',
          ],
        },
      },
      { say: 'Three different kinds of rule: a law with fines from a government, a standard enforced by a contract, and a law that reaches across borders.' },
      { say: 'I am not a lawyer, and you will not be one after this hour. The skill is knowing which rules might apply, so you can ask the right person.' },
      {
        say: 'HIPAA is a U.S. law about health information. It covers health plans, most health care providers, and the companies that handle their data for them.',
        board: {
          title: 'HIPAA',
          lines: [
            'Who: covered entities and their business associates',
            'What: protected health information (PHI)',
            'Privacy Rule: who may see or share it',
            'Security Rule: safeguards for electronic PHI',
            'Breach Notification Rule: tell people',
          ],
        },
      },
      { say: 'Its Security Rule asks for administrative, physical and technical safeguards: a risk analysis, access controls, audit logs, training.' },
      {
        say: 'After a breach of unsecured health information, you must tell the affected people without unreasonable delay and within 60 days of discovering it.',
        board: {
          title: 'HIPAA breach notice',
          lines: [
            'Tell affected people: within 60 days of discovery',
            '500 or more people: tell HHS (the federal health department) too',
            'More than 500 in one state: also tell local media',
            'Fewer than 500: report to HHS once a year',
            'Properly encrypted data: generally no notice needed',
          ],
        },
      },
      {
        check: {
          ask: 'A clinic’s stolen laptop held patient records protected by strong full-disk encryption. What does HIPAA generally say about notifying?',
          replies: ['Notify everyone, as for any loss', 'Properly encrypted data is generally not a reportable breach', 'No law applies to laptops', 'Notify only the police'],
          right: 1,
          why: 'HIPAA’s breach rule is about unsecured information. Data encrypted to the accepted standard is treated as secured. That is why encryption is such a good control.',
        },
      },
      {
        say: 'PCI DSS is not a law. It is the card industry’s security standard, set by the card brands and enforced through the contracts shops sign to take cards.',
        board: {
          title: 'PCI DSS',
          lines: [
            'Who: anyone who stores, handles or sends card data',
            '12 requirements: network, configuration, access, testing',
            'Never store the card’s security code (CVV) after approval',
            'Stored card numbers must be unreadable',
            'Small shops validate by questionnaire, large ones by an auditor',
          ],
        },
      },
      { say: 'The best way to meet it is to hold less. Use a hosted payment page, so card numbers go to the processor, not your servers. Less data, less scope.' },
      {
        say: 'GDPR is the European Union’s data protection law, applied since 2018. It also reaches outside firms that offer goods or services to people in the EU.',
        board: {
          title: 'GDPR',
          lines: [
            'Personal data: anything that identifies a person',
            'Rights: see it, correct it, have it erased',
            'Collect only what you need, keep it only as long',
            'Breach: tell the regulator within 72 hours of becoming aware',
            'Fines: up to €20M or 4% of worldwide turnover, if higher',
          ],
        },
      },
      { say: 'The 72 hours runs from when you become aware, weekends included. If a breach is unlikely to risk people, no notice is needed, but you still record it.' },
      { say: 'If it is likely to be a high risk to people, you must also tell them, without undue delay.' },
      {
        lab: {
          title: 'One breach, three rule books',
          at: 2,
          intro: 'Back at the watch wall. Zeke has a case up. A U.S. online shop that ships to Germany had its customer database stolen.',
          steps: [
            {
              do: 'Read the case',
              see: 'The database held names, addresses, orders and saved card numbers for 8,000 customers, about a quarter of them in Germany. The shop found the theft on Tuesday at 9 AM.',
            },
            {
              do: 'Check HIPAA',
              ask: 'Does HIPAA apply to this shop’s customer data?',
              replies: ['Yes, any personal data counts as HIPAA data', 'No, it is a shop, not a health provider or plan', 'Only for the German customers'],
              right: 1,
              why: 'HIPAA covers health plans, most health providers and their business partners. A shop’s order history is not protected health information.',
            },
            {
              do: 'Check GDPR',
              ask: 'The shop sells to people in Germany. Does GDPR matter?',
              replies: ['No, it only covers companies based in Europe', 'Yes: it offers goods to people in the EU, so GDPR may apply, with its 72-hour notice', 'Only if the shop opens a German office'],
              right: 1,
              why: 'GDPR reaches firms outside the EU that offer goods or services to people there. Ask counsel at once about the 72-hour notice, which runs from Tuesday 9 AM.',
            },
            {
              do: 'Check PCI DSS',
              see: 'Saved card numbers mean PCI DSS applies. The rules ban keeping the card’s security code after approval. The shop must tell its bank and expect an investigation.',
            },
          ],
          record: 'In your own words: which clock would you write on the wall first, and why?',
          after: 'One breach, two rule books, plus the breach law of each state where customers live. Counsel sorts out the rest.',
        },
      },
      { say: 'A rule of thumb for every law: know what data you hold, know whose it is, and keep only what you need. You cannot lose what you never collected.' },
      { say: 'Do not forget the states. All 50 U.S. states have breach notice laws, with different deadlines and triggers. Check yours, and ask counsel.' },
      {
        solve: {
          title: 'The GDPR fine ceiling',
          prompt: 'The higher of 4% of worldwide annual turnover or €20 million is the maximum for a serious GDPR violation. A company has €600 million in turnover. What is the maximum fine, in millions of euros?',
          answer: 24,
          unit: 'million euros',
          hints: [
            'Work out 4% of €600 million first.',
            '4% of 600 is 24. Compare it with 20 and take the larger.',
          ],
          solution: '4% × €600 million = €24 million. That is larger than €20 million, and the law says the higher figure, so the maximum is €24 million.',
          after: 'Below €500 million in turnover, the €20 million figure is the larger one.',
        },
      },
      {
        solve: {
          title: 'The HIPAA deadline',
          prompt: 'A clinic discovers a reportable breach on March 1. What is the latest date, counting 60 calendar days, to notify the affected people? Type it like Jan 5.',
          answer: 'April 30',
          accept: ['Apr 30', 'Apr. 30', 'April 30th', 'Apr 30th', '4/30', '04/30', '30 April', '30 Apr'],
          hints: [
            'March has 31 days. March 1 plus 30 days is March 31.',
            'From March 31, count 30 more days into April.',
          ],
          solution: 'March 1 plus 30 days is March 31. Another 30 days is April 30. That is the outer limit, and the rule says "without unreasonable delay", so do it sooner.',
          after: 'The deadline is the last day, not a goal. Most clinics notify long before it.',
        },
      },
      {
        check: {
          ask: 'A small shop must follow PCI DSS but misses it. Who is the most likely to enforce it against the shop?',
          replies: ['The FBI, because it is federal law', 'The shop’s bank and card brands, through its merchant contract', 'The EU regulator', 'The local police'],
          right: 1,
          why: 'PCI DSS is an industry standard enforced by contract. The shop can be fined, or lose the ability to take cards. It is not a statute, though some states point to it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: which of HIPAA, PCI DSS and GDPR is not a law, and who enforces it?',
          look: ['PCI', 'contract', 'card', 'standard'],
          model: 'PCI DSS is not a law. It is a security standard set by the card brands and enforced through the merchant’s contract with its bank, with fines or loss of the right to take cards.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'HIPAA protects health information in the U.S.; breaches of unsecured data must be notified within 60 days, and encryption generally exempts.',
      'PCI DSS is an industry standard, enforced by contract, for anyone handling card data. Hold less card data to shrink the work.',
      'GDPR covers personal data of people in the EU: notice to the regulator within 72 hours, fines up to €20 million or 4% of turnover if higher.',
      'Every U.S. state has its own breach law. Check the deadlines for your state and ask counsel.',
    ],
    words: [
      { term: 'HIPAA', means: 'the U.S. law protecting health information held by providers, plans and their partners' },
      { term: 'PHI', means: 'protected health information: health data tied to a person' },
      { term: 'PCI DSS', means: 'the card industry’s security standard for anyone who handles payment card data' },
      { term: 'GDPR', means: 'the EU’s data protection law covering the personal data of people in the EU' },
      { term: 'personal data', means: 'any information that can identify a person' },
      { term: 'breach notification', means: 'the duty to tell people and regulators within a set time after a breach' },
    ],
    homework: {
      deed: 'Look up your state’s breach notification law',
      how: 'Search for your state’s data breach notification law, using the state attorney general’s website. Write down who must be told, what counts as personal information, and how many days a company has. Then check one company you use for its privacy policy and see whether it names GDPR or a state privacy law.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'cyb303-4',
    title: 'Policies, Audits and Building a Security Program',
    minutes: 14,
    goals: [
      'Tell a policy, a standard, a procedure and a guideline apart, and write a clear policy',
      'Describe how an audit works, and what evidence an auditor wants',
      'Lay out the first steps of a security program for a small organization',
    ],
    steps: [
      {
        say: 'Rules in a framework do nothing until people follow them. Today is how you put them on paper, prove they are followed, and run it as a program.',
        board: {
          title: 'CYB 303 · Lesson 4: Policies, audits, programs',
          lines: [
            'Policy, standard, procedure, guideline',
            'Writing a clear policy',
            'Audits: show the evidence',
            'Building a program from nothing',
          ],
        },
      },
      {
        say: 'People mix up four documents. Keep them straight and you will write better ones. They differ in how firm they are and how detailed.',
        board: {
          title: 'Four kinds of document',
          lines: [
            'Policy: what and why; management approves; short',
            'Standard: the specific rule that meets the policy',
            'Procedure: the step-by-step how',
            'Guideline: advice, not required',
          ],
        },
      },
      { say: 'Why separate them? A policy changes rarely. Procedures change when the software does. Mixed together, you rewrite the whole document every time.' },
      { say: 'Example. Policy: all laptops must be encrypted. Standard: full-disk encryption with an approved product. Procedure: the steps to switch it on.' },
      {
        check: {
          ask: 'Which sentence is a procedure rather than a policy?',
          replies: ['Company data must be protected', '1. Open settings. 2. Select Security. 3. Turn on disk encryption', 'Staff are encouraged to lock screens', 'All laptops must be encrypted'],
          right: 1,
          why: 'A procedure is numbered steps for how to do something. "Must be protected" and "must be encrypted" are policy statements, and "encouraged" is a guideline.',
        },
      },
      {
        say: 'A good policy is short and plain. People will not read ten pages of legalese. It has a few parts, and it uses firm words.',
        board: {
          title: 'A good policy has',
          lines: [
            'Purpose: why it exists, one sentence',
            'Scope: who and what it covers',
            'Rules: use "must", not "should" or "try to"',
            'Roles: who is responsible for what',
            'Enforcement: what happens if it is broken',
          ],
        },
      },
      {
        code: {
          title: 'Write a short USB drive policy',
          kind: 'write',
          prompt: 'Write a short policy for a clinic on USB drives, in 50 to 120 words. State the purpose and who it covers. Use firm words ("must"). Say who is responsible and what happens if it is broken. A weak draft is below.',
          starter: 'People should try to be careful with USB drives and maybe not plug in strange ones.',
          tests: [
            { name: 'Between 50 and 120 words', words: [50, 120] },
            { name: 'Uses "must" at least twice', count: '\\bmust\\b', min: 2, flags: 'i' },
            { name: 'Says who it covers ("covers" or "applies to" all staff…)', uses: '\\b(covers|applies to|applicable to)\\b[^.]*\\b(staff|employees|contractors|workers|volunteers|everyone)\\b', flags: 'i' },
            { name: 'Names who is responsible (a manager or the IT or security team)', uses: '\\b(manager|IT (manager|team|department|staff)|security (officer|team|lead)|help desk|administrator|director)\\b', flags: 'i' },
            { name: 'Says what happens if broken', uses: 'disciplin|violation|consequence|breach of this policy|terminat|penalt', flags: 'i' },
            { name: 'No soft words (should, try to, maybe, ideally)', lacks: '\\b(should|try to|maybe|ideally)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the purpose: why does the clinic care about USB drives? Patient data.',
            'Then the rules: what staff must and must not do. Then who checks, and the consequence.',
          ],
          solution: 'The purpose of this policy is to keep patient information from leaving the clinic or arriving with malware. It covers all staff and contractors. Staff must not plug in a USB drive that the clinic did not issue. Staff must store patient data only on encrypted, approved drives. The IT manager is responsible for issuing drives and checking use. A violation of this policy may lead to disciplinary action.',
          review: 'Clear purpose, scope, firm "must" rules, a named owner, a consequence, and no hedging words.',
          after: 'Firm words, short sentences, a named owner. People can follow that.',
        },
      },
      { say: 'Policies fail in two ways: unread because they are too long, or ignored because nobody checks them. Short and checked beats long and shelved.' },
      { say: 'Now audits. An audit is an independent check that you do what you say. Internal auditors work for you. External ones come from outside.' },
      {
        say: 'The auditor’s rule of thumb: if it is not evidenced, it did not happen. They ask for proof, test a sample, and write findings.',
        board: {
          title: 'How an audit runs',
          lines: [
            '1. Scope: what is being audited, against what',
            '2. Request evidence: policies, logs, tickets, lists',
            '3. Test a sample, not everything',
            '4. Findings: where practice did not match the rule',
            '5. You respond with a fix and a date',
          ],
        },
      },
      {
        lab: {
          title: 'Be the auditor: sample the evidence',
          at: 1,
          intro: 'Come to the network bench. Anneke plays the company, and you play the auditor. Does the account policy really get followed?',
          steps: [
            {
              do: 'Read the policy',
              see: 'It says: every new employee account must be approved by a manager in a ticket before it is created. That is the rule you are testing.',
            },
            {
              do: 'Ask for the list of 40 new accounts this quarter',
              see: 'Anneke prints a list of 40 accounts. You cannot check every one, so you pick a random sample of five and ask for their tickets.',
            },
            {
              do: 'Check the five tickets',
              see: 'Four tickets show a manager’s approval dated before the account was created. One has an approval dated two days after the account already existed.',
            },
            {
              do: 'Write the finding',
              ask: 'How do you describe the fifth one?',
              replies: ['The policy is perfect, ignore one', 'An exception: approval was not given before creation, in 1 of 5 sampled', 'A criminal act by the manager'],
              right: 1,
              why: 'An auditor states facts: what the rule required, what the sample showed, and how many. One exception in five is worth a fix and a larger sample, not a verdict.',
            },
            {
              do: 'Ask for the response',
              ask: 'What does the company owe you in reply?',
              replies: ['An apology', 'A fix, an owner and a date', 'A new policy of ten pages'],
              right: 1,
              why: 'A finding closes when the company names the fix, who owns it and when it will be done, and later shows the evidence that it was.',
            },
          ],
          record: 'In your own words: why does an auditor test a sample, and what makes the finding fair?',
          after: 'Plain facts, no blame, and a clear fix. That is how audits improve a company.',
        },
      },
      { say: 'You will hear of SOC 2 reports too. An outside accountant tests your controls against set criteria and writes a report customers can read.' },
      { say: 'A Type I report says controls were well designed on one day. A Type II says they worked over a period, often months. Customers trust Type II more.' },
      {
        say: 'Last, putting it together. A security program is not a tool you buy. It is people, a plan and a rhythm, started small. A sensible start:',
        board: {
          title: 'Starting a program',
          lines: [
            '1. Get a sponsor: a leader who owns the program',
            '2. Inventory your assets and data',
            '3. Run a risk assessment; fill the register',
            '4. Pick a framework; set a target; write policies',
            '5. Quick wins: MFA, patching, backups. Then measure',
          ],
        },
      },
      { say: 'In a large firm that leader is the CISO, the chief information security officer. In a small one it may be the owner or an IT lead.' },
      {
        check: {
          ask: 'A 30-person company with no security staff is starting a program. Which first step is the best?',
          replies: ['Buy the most expensive firewall', 'List its assets and data, then fix the top risks like MFA and backups', 'Write a 100-page policy manual', 'Wait for an incident'],
          right: 1,
          why: 'You cannot guard what you have not listed, and the cheap basics stop many common attacks. Tools and manuals come after you know your risks.',
        },
      },
      { say: 'Measure the program. Count things that change: time to patch, staff who report a phishing test, backups restored in a drill. Tell leaders.' },
      { note: { prompt: 'Write the five parts of a good policy, from memory.', example: 'purpose, scope, rules, roles, enforcement' } },
      { pause: PAUSE },
    ],
    recap: [
      'A policy says what and why, a standard gives the specific rule, a procedure gives the steps, and a guideline is advice.',
      'A good policy is short and has a purpose, scope, firm rules, roles and enforcement.',
      'An audit tests evidence on a sample; a finding states the rule, the facts and the count. The company replies with a fix, an owner and a date.',
      'Start a program small: a sponsor, an inventory, a risk assessment, a framework, quick wins, and measures.',
    ],
    words: [
      { term: 'policy', means: 'a short, management-approved statement of what must be done and why' },
      { term: 'standard', means: 'a specific required rule that meets a policy' },
      { term: 'procedure', means: 'step-by-step instructions for doing a task' },
      { term: 'guideline', means: 'advice that is recommended but not required' },
      { term: 'audit', means: 'an independent check that practice matches the rules' },
      { term: 'finding', means: 'an audit result where practice did not match the rule' },
      { term: 'SOC 2', means: 'an outside accountant’s report on a company’s controls; Type II covers a period' },
      { term: 'CISO', means: 'chief information security officer: the leader responsible for the security program' },
    ],
    homework: {
      deed: 'Write a one-page password policy for a small club or team',
      how: 'Write one page with five parts: purpose, scope, the rules (use "must"), who is responsible, and what happens if it is broken. Cover length, a password manager, multi-factor sign-in and what to do if an account is stolen. Show it to someone and ask whether they could follow it without help.',
    },
  },
];

export const EXAM = [
  {
    ask: "A company’s database holds valuable customer records. It has no multi-factor login, and criminals target such databases. In risk terms, the missing multi-factor login is the…",
    replies: ["Vulnerability", "Asset", "Threat", "Residual risk"],
    right: 0,
    why: "The database is the asset and the criminals are the threat. A weakness the threat could use, such as no multi-factor login, is the vulnerability.",
  },
  {
    ask: "Risk A has likelihood 5 and impact 2. Risk B has likelihood 2 and impact 4. Using likelihood × impact, which statement is right?",
    replies: ["A scores 7 and B scores 6", "Both score 10", "A scores 10 and B scores 8", "B scores higher"],
    right: 2,
    why: "5 × 2 = 10 and 2 × 4 = 8. A ranks above B, though a team may still look closely at B because its impact is the higher.",
  },
  {
    ask: "A company buys cyber insurance against a ransomware loss. Which treatment is this?",
    replies: ["Accept", "Avoid", "Reduce", "Transfer"],
    right: 3,
    why: "Insurance shifts part of the financial loss to another party. It does not stop an attack, so it is transfer, not reduce.",
  },
  {
    ask: "An asset is worth $300,000. An event would destroy 20% of it and is expected once every four years. What is the ALE?",
    replies: ["$60,000", "$15,000", "$75,000", "$240,000"],
    right: 1,
    why: "SLE = $300,000 × 20% = $60,000. ARO = 0.25. ALE = $60,000 × 0.25 = $15,000 a year.",
  },
  {
    ask: "Which NIST CSF 2.0 function covers a company’s asset inventory?",
    replies: ["Identify", "Detect", "Recover", "Respond"],
    right: 0,
    why: "Knowing your assets and risks is Identify. Detect finds attacks, Respond acts on them, and Recover restores service.",
  },
  {
    ask: "A customer asks for independent proof that a company’s security management meets a recognized standard. Which is the best fit?",
    replies: ["A copy of the NIST CSF", "A list of the company’s firewalls", "An ISO 27001 certificate from an accredited auditor", "The CIS Controls list"],
    right: 2,
    why: "ISO 27001 is a standard an accredited outside auditor can certify a company against. The CSF and CIS are guidance nobody certifies you for.",
  },
  {
    ask: "A small business has no security staff. Which part of the CIS Controls is meant for it?",
    replies: ["Implementation group 3", "Control 18 only", "It is for large companies only", "Implementation group 1"],
    right: 3,
    why: "IG1 is essential cyber hygiene for small organizations with limited security help. IG3 is for large, high-risk organizations.",
  },
  {
    ask: "A U.S. dentist’s office learns that unencrypted patient records were stolen. Roughly how long does HIPAA give it to notify the patients?",
    replies: ["24 hours", "No later than 60 days after discovery, and without unreasonable delay", "72 hours", "One year"],
    right: 1,
    why: "HIPAA’s breach rule says without unreasonable delay and no later than 60 days after discovery. The 72-hour figure is GDPR’s, for the regulator.",
  },
  {
    ask: "Which statement about PCI DSS is correct?",
    replies: ["It is a federal criminal law", "It applies only in the EU", "It is a card industry standard enforced through merchant contracts", "It requires storing the card security code"],
    right: 2,
    why: "PCI DSS is set by the card brands and enforced by contract. The card’s security code must not be stored after approval.",
  },
  {
    ask: "Which sentence is a policy statement, as opposed to a guideline or a procedure?",
    replies: ["All staff must lock their screens when leaving a desk", "Staff might consider locking their screens", "Step 1: press Windows + L", "Locking is a good idea"],
    right: 0,
    why: "A policy states a firm rule with \"must\". \"Might consider\" and \"good idea\" are guidelines, and numbered steps are a procedure.",
  },
];
