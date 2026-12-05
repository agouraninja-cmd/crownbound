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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'cyb303-5',
    title: 'Scoring Risks Honestly: Inherent, Residual and Bias',
    minutes: 13,
    goals: [
      'Score a risk before and after a control, and tell inherent from residual risk',
      'Spot the common scoring mistakes: everything a 3, double counting, and recency',
      'Work out whether one control beats another on net yearly benefit',
    ],
    steps: [
      {
        say: 'You know how to score a risk. Today we make you good at it, on a small business, with the mistakes people really make.',
        board: {
          title: 'CYB 303 · Lesson 5: Scoring honestly',
          lines: [
            'One case: a bakery with online orders',
            'Inherent risk and residual risk',
            'Four scoring mistakes',
            'Which control gives more for the money?',
          ],
        },
      },
      { say: 'The case. A bakery takes orders on a website run by a vendor. The owner keeps a customer list on one laptop and takes cards on a small reader.' },
      {
        say: 'Say the score in two stages. Inherent risk is the score with no controls. Residual risk is the score after the controls you really have.',
        board: {
          title: 'Two scores for each risk',
          lines: [
            'Inherent: as if no controls existed',
            'Controls: what is actually in place today',
            'Residual: the score that remains',
            'Only a control that works lowers the score',
          ],
        },
      },
      { say: 'Why two scores? Because the gap between them shows what each control is worth, and the second one shows what is left to fix.' },
      { say: 'Example. The laptop is stolen from the shop. Inherent: likelihood 4, impact 4, score 16. Now add full-disk encryption and a lock on the door.' },
      { say: 'Encryption cuts the impact of a theft, because thieves cannot read the list. Impact falls from 4 to 1. Likelihood stays 4. Residual score: 4.' },
      { say: 'Notice what moved. A control usually lowers one number, not both. Say which one it lowers, and you can defend the new score.' },
      {
        check: {
          ask: 'A bakery adds a weekly backup of its order data. It does not stop ransomware from arriving. What does the backup mainly lower?',
          replies: ['Likelihood of the attack', 'Impact of the attack', 'Both equally', 'Neither, since the risk is unchanged'],
          right: 1,
          why: 'A backup does not keep attackers out, but it lets you recover, so the harm is smaller. It lowers impact. Be honest about which number a control moves.',
        },
      },
      {
        say: 'Four mistakes show up again and again. Learn to catch them in your own work and in other people’s registers.',
        board: {
          title: 'Four scoring mistakes',
          lines: [
            'Everything a 3: no real ranking',
            'Scoring a control you only plan to add',
            'Double counting one risk in two rows',
            'Recency: scoring the story from last week’s news',
          ],
        },
      },
      { say: 'Everything a 3 is the most common. Fix it with a rule: if two risks tie, ask which one you would fix first, and move one a point.' },
      { say: 'Planned controls do not count. A password manager the owner means to buy does not lower today’s score. Score what exists, and note the plan.' },
      {
        check: {
          ask: 'A register lists "phished email login" and "stolen customer list through email" as two separate rows with the same cause. What is this?',
          replies: ['Good coverage', 'Double counting one risk', 'Residual risk', 'A transferred risk'],
          right: 1,
          why: 'One weakness, an email login that can be phished, leads to both harms. Listing it twice inflates the total and splits the fix. Keep one row and name both impacts.',
        },
      },
      {
        lab: {
          title: 'Score the bakery’s register twice',
          at: 0,
          intro: 'Back to the demonstration table. Three cards for the bakery. For each, give an inherent score, then a residual score once its control is counted.',
          steps: [
            {
              do: 'Card 1: phished login to the order account',
              see: 'Inherent: likelihood 4, impact 4, score 16. In place: an authenticator-app code on every login. That cuts likelihood to 2, so the residual is 2 × 4 = 8.',
            },
            {
              do: 'Card 2: the card reader tampered with',
              see: 'Inherent: likelihood 2, impact 3, score 6. In place: the reader sits locked in a drawer overnight and is checked each morning. Residual: likelihood 1, so 3.',
            },
            {
              do: 'Card 3: owner plans to buy cyber insurance',
              ask: 'The policy is not bought yet. What do you score for the ransomware row today?',
              replies: ['Lower impact, because insurance is coming', 'The same inherent score, and note the plan', 'Zero, because it is planned'],
              right: 1,
              why: 'Only controls that exist change the score. Write the plan and its date next to the row so it is not lost, and rescore when the policy is signed.',
            },
            {
              do: 'Compare the residual scores',
              ask: 'Residuals are 8, 3 and 16 (ransomware, untouched). Which row gets attention first?',
              replies: ['Card 2, it has the lowest score', 'Card 1, it was highest before', 'The ransomware row, residual 16'],
              right: 2,
              why: 'Rank by residual risk. The earlier phishing control did its job, and ransomware is now the biggest gap.',
            },
          ],
          record: 'In your own words: why do you rank the register by residual score and not inherent?',
          after: 'Inherent shows what a control is worth. Residual shows what is left to fix. You need both, and you rank by the second.',
        },
      },
      { say: 'The fourth mistake, recency. A big breach is in the news, so everyone scores it a 5. Ask: what is the chance for us, from our own history?' },
      {
        say: 'Now the money check, with two controls to compare. The better one is not the cheaper or the stronger. It is the one with the larger net benefit.',
        board: {
          title: 'Net benefit of a control',
          lines: [
            'ALE before − ALE after = the yearly drop',
            'Net benefit = the drop − the control’s yearly cost',
            'Pick the larger net benefit',
            'If it is negative, the control costs more than it saves',
          ],
        },
      },
      {
        solve: {
          title: 'The bakery’s expected loss',
          prompt: 'The customer list and order data are worth $80,000 to the bakery. A breach would cost about 40% of that, and one is expected about once every four years. What is the ALE in dollars a year?',
          answer: 8000,
          unit: 'dollars a year',
          hints: [
            'SLE first: $80,000 × 0.40.',
            'SLE is $32,000. Once every four years is an ARO of 0.25. Multiply.',
          ],
          solution: 'SLE = $80,000 × 0.40 = $32,000. ARO = 1 ÷ 4 = 0.25. ALE = $32,000 × 0.25 = $8,000 a year.',
          after: 'Eight thousand a year of expected loss. Now compare two ways to cut it.',
        },
      },
      {
        solve: {
          title: 'Which control wins?',
          prompt: 'Control A costs $2,000 a year and cuts the ALE from $8,000 to $4,000. Control B costs $1,500 a year and cuts it to $5,500. What is the net yearly benefit of the better control, in dollars?',
          answer: 2000,
          unit: 'dollars a year',
          hints: [
            'For each control: ALE drop, then take away its cost.',
            'A: drop 4,000, less 2,000 is 2,000. B: drop 2,500, less 1,500 is 1,000. Which is larger?',
          ],
          solution: 'A: drop $4,000 − cost $2,000 = $2,000 net. B: drop $2,500 − cost $1,500 = $1,000 net. A is better, at $2,000 a year.',
          after: 'The cheaper control lost. Always compare the net benefit, not the price tag.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is residual risk, and why must you be honest about which controls really exist?',
          look: ['residual', 'control', 'score', 'plan'],
          model: 'Residual risk is what is left after the controls that are actually in place. A control that is only planned does not count, or the score hides a real gap.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Inherent risk is the score with no controls; residual risk is what remains after the controls that really exist. Rank by residual.',
      'A control usually lowers one number, likelihood or impact. Say which.',
      'Watch for everything-a-3, planned controls counted as real, double counting and recency.',
      'Compare controls by net benefit: the drop in ALE minus the yearly cost. The cheaper one does not always win.',
    ],
    words: [
      { term: 'inherent risk', means: 'the risk score as if no controls were in place' },
      { term: 'residual risk', means: 'the risk that remains after the controls that really exist' },
      { term: 'double counting', means: 'listing one risk twice under different names, which inflates the total' },
      { term: 'recency bias', means: 'scoring a risk high because it was in the news lately' },
      { term: 'net benefit', means: 'a control’s drop in annual loss minus its yearly cost' },
    ],
    homework: {
      deed: 'Score five risks in your own life twice: before and after controls',
      how: '1. Open the five-row register you made in lesson 1 (or start a new one). 2. Add two columns: residual likelihood and residual impact. 3. For each row, write the control you really have today, not one you plan. 4. Rescore with the control counted, and note which number it moved. 5. Sort by residual score and circle the top row. Save the sheet.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'cyb303-6',
    title: 'Mapping Controls to a Framework and Finding Gaps',
    minutes: 14,
    goals: [
      'Map a list of real controls onto the six NIST CSF functions',
      'Rate maturity honestly, and turn the gaps into a ranked to-do list',
      'Work out how complete a program is against a checklist, as a percentage',
    ],
    steps: [
      {
        say: 'Today you use a framework the way a consultant does: take what a company has, map it to the framework, and find what is missing.',
        board: {
          title: 'CYB 303 · Lesson 6: Gap analysis',
          lines: [
            'The case: a 25-person design studio',
            'Map controls to the six functions',
            'Rate each function from 0 to 3',
            'Rank the gaps, then fix the biggest',
          ],
        },
      },
      { say: 'The studio has 25 people, designs for clients, and has no security staff. A partner asked: where do we stand, and what do we do first?' },
      {
        say: 'That is a gap analysis. Three steps. List what exists. Map each item to a function. Rate each function, then compare it with where you want to be.',
        board: {
          title: 'The gap analysis in three steps',
          lines: [
            '1. List the controls that exist today',
            '2. Map each one to a CSF function',
            '3. Rate each function: 0 none · 1 ad hoc · 2 written · 3 checked',
            'Current profile versus target profile',
          ],
        },
      },
      { say: 'Why a gap analysis? Because "are we secure?" has no answer, but "which function is weakest?" does, and you can act on it.' },
      { say: 'The ratings matter. A 1 means someone does it when they remember. A 2 means it is written down. A 3 means someone checks that it happens.' },
      { say: 'Write one line of evidence beside every rating: a document, a screenshot, a name. A rating with no evidence is a guess.' },
      { say: 'Be strict. Many companies call a thing "done" because a person did it once. If there is no written step and no check, it is a 1 at best.' },
      {
        check: {
          ask: 'The studio backs up laptops when someone remembers. There is no written schedule and no one checks. What rating is that?',
          replies: ['3, since backups exist', '2, since it is mostly done', '1, since it is ad hoc', '0, since it is not perfect'],
          right: 2,
          why: 'It happens, but only by habit: nothing is written and no one checks. That is a 1. A 2 needs a written schedule, and a 3 needs someone who confirms it.',
        },
      },
      {
        lab: {
          title: 'Rate the studio against the six functions',
          at: 2,
          intro: 'To the watch wall. Zeke put the studio’s facts on screen. Map each fact to a function and rate that function.',
          steps: [
            {
              do: 'Fact: no list of laptops, phones or software',
              ask: 'Which function is weak here, and what rating fits?',
              replies: ['Identify, rated 0', 'Detect, rated 2', 'Recover, rated 3'],
              right: 0,
              why: 'Knowing your assets is Identify. With no list at all, the rating is 0.',
            },
            {
              do: 'Fact: staff use a password manager and app-based codes',
              see: 'That is Protect. It is written in the onboarding sheet, but nobody checks that everyone turned it on. Rating: 2.',
            },
            {
              do: 'Fact: nobody reads any alert or log',
              ask: 'Is the studio any good at Detect?',
              replies: ['Yes, the tools make logs', 'No: logs nobody reads detect nothing, rating 0', 'Yes, once a year is enough'],
              right: 1,
              why: 'Detect means noticing an attack soon. A log that is never read does not detect anything.',
            },
            {
              do: 'Fact: the partners never discussed who decides on security',
              see: 'That is Govern. No owner, no policy, no budget line. Rating: 0.',
            },
            {
              do: 'Rank the gaps by what to fix first',
              ask: 'With limited time, where does the studio start?',
              replies: ['Respond and Recover plans, because they are fun', 'Govern and Identify, since everything else depends on them', 'Buy a detection tool'],
              right: 1,
              why: 'An owner and an asset list come first. Without them you cannot choose or check the rest. Tools come later.',
            },
          ],
          record: 'In your own words: why is the asset list a good first fix for almost every small company?',
          after: 'Two zeros at the start of the chain, Govern and Identify. That is a plan any partner can understand.',
        },
      },
      { say: 'Now compare with a target. A studio needs a lower bar than a bank. A target might say: rated 2 everywhere by next year, and 3 for Protect.' },
      { say: 'The CIS Controls give a ready checklist for a small team. Implementation group 1 has 56 safeguards, the basics every organization should do.' },
      {
        say: 'You can count your coverage against a list like that. It gives you one number to track. It is rough, since safeguards differ, but it shows progress.',
        board: {
          title: 'Coverage against a checklist',
          lines: [
            'Coverage % = safeguards in place ÷ safeguards in the list × 100',
            'Count only what exists and works',
            'Example: 28 of 56 = 50%',
            'Re-count every quarter and compare',
          ],
        },
      },
      {
        check: {
          ask: 'A team finds 14 of the 56 IG1 safeguards in place. A year later, 35 are. What is the change in coverage?',
          replies: ['From 14% to 35%', 'From 25% to 62.5%', 'From 25% to 35%', 'From 14% to 62.5%'],
          right: 1,
          why: '14 ÷ 56 is 25%, and 35 ÷ 56 is 62.5%. Divide by the list’s size, 56, and not by 100.',
        },
      },
      {
        solve: {
          title: 'Studio coverage',
          prompt: 'After the gap analysis, the studio counts 42 of the 56 CIS IG1 safeguards in place and working. What percentage of the list is covered?',
          answer: 75,
          unit: 'percent',
          hints: [
            'Divide the safeguards in place by 56.',
            '42 ÷ 56 = 0.75. Turn it into a percent.',
          ],
          solution: '42 ÷ 56 = 0.75, so 75% of IG1 is covered. The other 14 safeguards are the to-do list.',
          after: 'And a good rule: the 14 missing ones are a list, not a failure. Rank them by risk.',
        },
      },
      {
        say: 'Rank the gaps by risk and by effort. A cheap fix to a big gap goes first. Here is a simple way to sort the list.',
        board: {
          title: 'Ranking the gaps',
          lines: [
            'Big gap, small effort: do this month',
            'Big gap, big effort: plan and fund it',
            'Small gap, small effort: fill in spare time',
            'Small gap, big effort: leave for later',
          ],
        },
      },
      { say: 'The last step is the ranked list. Do not hand over a long list of everything wrong. Hand over the top five, in order, each with an owner and a date.' },
      {
        solve: {
          title: 'The studio’s ratings',
          prompt: 'The studio’s six function ratings are Govern 0, Identify 0, Protect 2, Detect 0, Respond 1, Recover 2. What is the average rating, to one decimal place? Type just the number.',
          answer: 0.8,
          tolerance: 0.05,
          hints: [
            'Add the six ratings.',
            'The sum is 5. Divide by 6.',
          ],
          solution: 'Sum = 0 + 0 + 2 + 0 + 1 + 2 = 5. Average = 5 ÷ 6 = 0.83, about 0.8. The average hides that three functions are at zero, so show the six, not one.',
          after: 'An average can hide the zeros. Show the six ratings next to it.',
        },
      },
      {
        note: {
          prompt: 'Write the three steps of a gap analysis and what a rating of 1, 2 and 3 means.',
          example: 'list, map, rate · 1 ad hoc, 2 written, 3 checked',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A gap analysis lists what exists, maps it to a framework’s functions, rates each, and compares with a target.',
      'Rate strictly: 1 is ad hoc, 2 is written, 3 is written and checked. A thing done once with no check is a 1 at best.',
      'Coverage % = safeguards in place ÷ safeguards in the list. CIS IG1 has 56 safeguards.',
      'Hand over a ranked top five with owners and dates. Govern and Identify usually come first.',
    ],
    words: [
      { term: 'gap analysis', means: 'comparing what you have with what a framework or target calls for, to list what is missing' },
      { term: 'maturity', means: 'how reliably a practice is done: ad hoc, written, or checked' },
      { term: 'current profile', means: 'a picture of where the program stands today' },
      { term: 'target profile', means: 'a picture of where the program aims to be' },
      { term: 'implementation group', means: 'a level of the CIS Controls matched to an organization’s size and risk' },
    ],
    homework: {
      deed: 'Run a six-function gap analysis on your own household',
      how: '1. Draw six boxes: Govern, Identify, Protect, Detect, Respond, Recover. 2. In each, list what your household really does (for example a list of devices, a password manager, backups, a plan if a phone is lost). 3. Rate each box 0 to 3 using today’s rule: 1 ad hoc, 2 written, 3 checked. 4. Circle the two lowest and write one step each. Keep the page.',
      link: 'https://www.nist.gov/cyberframework',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'cyb303-7',
    title: 'Which Rule, Which Clock: Compliance Practice',
    minutes: 14,
    goals: [
      'Decide which of HIPAA, PCI DSS and GDPR could apply to a business, and why',
      'Count a notification deadline correctly, in days and in hours',
      'Cut a rule’s scope by holding less data',
    ],
    steps: [
      {
        say: 'In lesson three you met three rule books. Today is practice on cases: which rule applies, when the clock starts, and what you do on day one.',
        board: {
          title: 'CYB 303 · Lesson 7: Which rule, which clock',
          lines: [
            'Scoping: what data, whose, where',
            'Counting deadlines',
            'The first-day checklist after a breach',
            'Shrinking scope by holding less',
          ],
        },
      },
      { say: 'Compliance work is mostly careful sorting and careful counting. You will make fewer mistakes if you work in the same order each time.' },
      { say: 'The first move in any compliance question is the same. Ask three things: what kind of data, whose data, and where are those people?' },
      {
        say: 'Health data of patients points to HIPAA. Card numbers point to PCI DSS. People in the EU point to GDPR. One business can be under all three at once.',
        board: {
          title: 'Three scoping questions',
          lines: [
            'What data? Health, card numbers, names and emails',
            'Whose? Patients, shoppers, staff, children',
            'Where? Which states and countries',
            'Then: which rule books could apply?',
            'Then: ask counsel before you act on it',
          ],
        },
      },
      { say: 'I will say it again: you are not giving legal advice. You are doing the first sort so that the lawyer’s hour is spent on the hard part.' },
      {
        check: {
          ask: 'A dental office keeps patient records and takes card payments at the front desk. Which rule books may apply?',
          replies: ['Only PCI DSS', 'HIPAA and PCI DSS', 'Only GDPR', 'None, since it is a small office'],
          right: 1,
          why: 'Patient records are protected health information, so HIPAA. Card payments bring in PCI DSS. Small size does not remove either one.',
        },
      },
      {
        lab: {
          title: 'Triage three businesses',
          at: 2,
          intro: 'Watch wall again. Zeke lists three small businesses. For each, decide which rule books may apply, and write the first clock you would watch.',
          steps: [
            {
              do: 'Business 1: a yoga studio selling classes online',
              see: 'It holds names, emails and card payments through a hosted page. Customers are in the U.S. only. PCI DSS applies in a light form. HIPAA does not apply. GDPR does not apply. State privacy and breach laws may.',
            },
            {
              do: 'Business 2: a physical therapy clinic that bills insurers',
              ask: 'Which rule is the main one for the patient records?',
              replies: ['PCI DSS', 'HIPAA', 'GDPR'],
              right: 1,
              why: 'A clinic that bills insurers electronically is a HIPAA covered provider, and its records are protected health information. HIPAA is the main rule. Card payments add PCI DSS.',
            },
            {
              do: 'Business 3: a U.S. software firm with subscribers in France',
              ask: 'Does GDPR matter, and what is the first clock?',
              replies: ['No, it is a U.S. firm', 'Yes: it offers a service to people in the EU, so the 72-hour notice may apply', 'Only if it has a French office'],
              right: 1,
              why: 'GDPR reaches firms outside the EU that offer services to people there. The 72 hours to tell the regulator runs from the moment the firm becomes aware of a breach.',
            },
          ],
          record: 'In your own words: how do you decide which rule books to ask a lawyer about?',
          after: 'Data, people, place. Three questions sort most cases, and the lawyer gets a short list instead of a blank page.',
        },
      },
      {
        say: 'Now clocks. Two types. Days, like the HIPAA 60. Hours, like the GDPR 72. Both start when the company discovers the breach, not when it happened.',
        board: {
          title: 'Counting a deadline',
          lines: [
            'Start: when you discover, or become aware',
            'HIPAA: 60 calendar days at most, without unreasonable delay',
            'GDPR: 72 hours to the regulator, weekends included',
            'Count calendar days, not working days',
            'Write the start and the deadline on the wall',
          ],
        },
      },
      {
        say: 'Once the clock is running, the first day follows a pattern. Learn it, because the first day is when most mistakes are made.',
        board: {
          title: 'The first day after a breach',
          lines: [
            'Write down the time you became aware',
            'Contain it, but keep the evidence',
            'Call counsel and the incident lead',
            'Start the notice clocks on the wall',
            'Say little outside, until you know the facts',
          ],
        },
      },
      { say: 'A trap: "became aware" is a real legal idea. It is when you have reasonable certainty of a breach, not when someone first sent a worried email.' },
      { say: 'So log the time the moment you know. A time stamped in the incident log is what the regulator will read.' },
      {
        solve: {
          title: 'The HIPAA clock, again',
          prompt: 'A clinic discovers a reportable breach on November 20. Counting 60 calendar days, what is the last day to notify the affected people? Type it like Jan 5.',
          answer: 'Jan 19',
          accept: ['January 19', 'Jan. 19', 'Jan 19th', 'January 19th', '1/19', '01/19', '19 Jan', '19 January'],
          hints: [
            'November has 30 days. From November 20, 10 days reach November 30.',
            '10 days to Nov 30, then 31 for December makes 41. You need 19 more days into January.',
          ],
          solution: 'Nov 20 + 10 days = Nov 30. + 31 days = Dec 31 (41 days). + 19 days = Jan 19 (60 days). The rule says without unreasonable delay, so Jan 19 is the outer limit, not the target.',
          after: 'Counting across a month end is where people slip. Write each step down.',
        },
      },
      {
        check: {
          ask: 'A company becomes aware of a breach on Friday at 4 PM. Under GDPR’s 72-hour rule, when does the notice to the regulator fall due?',
          replies: ['Monday at 9 AM', 'Monday at 4 PM', 'Tuesday at 4 PM', 'Friday of next week'],
          right: 1,
          why: '72 hours is exactly three days, and weekends count. Friday 4 PM plus three days is Monday 4 PM. Late notices need a reason given with them.',
        },
      },
      { say: 'Counsel and the insurer need to hear early, too. Many cyber insurance policies require notice quickly, and may offer a breach coach.' },
      { say: 'Scope can shrink. If you never store card numbers, most of the heavy PCI DSS work stays with the processor, and you answer a short form.' },
      { say: 'A hosted payment page does it. The shopper types the card into the processor’s page, not yours. Less data, less to protect, less to report.' },
      {
        solve: {
          title: 'The GDPR ceiling, a new company',
          prompt: 'The maximum fine for a serious violation is the higher of €20 million or 4% of worldwide annual turnover. A company has €300 million in turnover. What is the maximum, in millions of euros?',
          answer: 20,
          unit: 'million euros',
          hints: [
            'Work out 4% of €300 million.',
            '4% of 300 is 12. Compare 12 with 20. The law says the higher one.',
          ],
          solution: '4% × €300 million = €12 million. That is less than €20 million, so the higher figure, €20 million, is the ceiling.',
          after: 'Under €500 million turnover, the flat €20 million is the ceiling. Above it, the percentage is.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does the clock start when a company becomes aware, and why should it log that time?',
          look: ['aware', 'log', 'regulator', 'time'],
          model: 'The deadline runs from when the company becomes aware of the breach. A time stamp in the incident log shows when that was, which is what a regulator will ask for.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Scope with three questions: what data, whose, and where. Then list which rule books could apply and ask counsel.',
      'Clocks start when you discover or become aware. HIPAA is 60 calendar days; GDPR is 72 hours, weekends included.',
      'Log the time you became aware. Count across month ends carefully.',
      'Holding less data shrinks scope. A hosted payment page keeps card numbers off your own systems.',
    ],
    words: [
      { term: 'scope', means: 'the systems, data and people a rule or an audit applies to' },
      { term: 'becoming aware', means: 'the moment a company has reasonable certainty that a breach has happened' },
      { term: 'regulator', means: 'the government body that enforces a data law' },
      { term: 'hosted payment page', means: 'a payment form run by the processor, so card numbers never touch your servers' },
      { term: 'calendar days', means: 'every day counted, weekends and holidays included' },
    ],
    homework: {
      deed: 'Scope a real small business against three rule books',
      how: '1. Choose a small business you know well (a shop, a clinic, a club you could ask about) and use only public facts. 2. Write what kind of data it likely holds, whose it is, and where those people live. 3. For HIPAA, PCI DSS and GDPR, write "likely", "maybe" or "no", with one reason each. 4. Write the first clock you would watch after a breach. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'cyb303-8',
    title: 'Policy Rewrites and Audit Evidence Practice',
    minutes: 14,
    goals: [
      'Rewrite a vague policy into firm, checkable rules',
      'Test a sample of evidence and state the exception rate',
      'Write an audit finding that is fair, specific and factual',
    ],
    steps: [
      {
        say: 'Lesson four gave you the four documents and how an audit runs. Today you do both jobs: write a policy people can follow, then audit one.',
        board: {
          title: 'CYB 303 · Lesson 8: Policy and evidence',
          lines: [
            'Make a vague policy checkable',
            'Why "should" cannot be audited',
            'Sampling and the exception rate',
            'Writing a fair finding',
          ],
        },
      },
      { say: 'Here is a policy from a real-looking company: "Passwords should be strong and changed sometimes." It sounds fine. It cannot be audited at all.' },
      { say: 'This is the most common failure of a policy: it states good wishes. Good wishes are fine in a poster. A policy needs rules you can prove.' },
      { say: 'Ask of every sentence: could an auditor check this? "Strong" and "sometimes" have no number. "Should" is not a requirement.' },
      {
        say: 'A checkable rule has a number or a yes-or-no test. Modern guidance, such as NIST’s, favors length over odd symbols, and no forced changes.',
        board: {
          title: 'Checkable password rules',
          lines: [
            'Length: at least 12 characters, longer is better',
            'Check new passwords against lists of leaked ones',
            'Multi-factor sign-in on all email and admin accounts',
            'Change a password only if it may be exposed',
            'Store them in an approved password manager',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence can an auditor actually test?',
          replies: ['Passwords should be hard to guess', 'Staff must use a password of at least 12 characters', 'Security is everyone’s job', 'Be careful with accounts'],
          right: 1,
          why: 'Twelve characters is a number: the auditor can check a setting or a sample. The others are good sentiments but give nothing to test.',
        },
      },
      {
        code: {
          title: 'Rewrite the weak password policy',
          kind: 'write',
          prompt: 'Rewrite "Passwords should be strong and changed sometimes" as a short policy of 40 to 110 words. Use firm words, give a minimum length as a number, require multi-factor sign-in, and say who checks.',
          starter: 'Passwords should be strong and changed sometimes.',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Uses "must" at least twice', count: '\\bmust\\b', min: 2, flags: 'i' },
            { name: 'Gives a minimum length as a number (12 to 16 characters)', uses: '\\b(12|13|14|15|16)\\b[^.]*\\bcharacters?\\b', flags: 'i' },
            { name: 'Requires multi-factor sign-in', uses: 'multi-?factor|\\bMFA\\b|two-?step|two-?factor', flags: 'i' },
            { name: 'Says who checks', uses: '\\b(IT|security|manager|administrator|auditor|help desk)\\b[^.]*\\b(check|review|audit|verif|monitor)|\\b(check|review|audit|verif|monitor)[a-z]*\\b[^.]*\\b(IT|security|manager|administrator|help desk)\\b', flags: 'i' },
            { name: 'No soft words (should, try to, sometimes, maybe)', lacks: '\\b(should|try to|sometimes|maybe)\\b', flags: 'i' },
          ],
          hints: [
            'Open with the rule everyone can test: a minimum length as a number, then multi-factor.',
            'Use "must" in each rule, then add one sentence saying who checks, such as the IT manager or the security team.',
          ],
          solution: 'All staff passwords must be at least 12 characters long. Staff must not reuse a password from another site. Staff must turn on multi-factor sign-in for email and every admin account. Staff must store passwords in the approved password manager. A password must be changed only if it may be exposed. The IT manager checks these settings every quarter and reports gaps to the security lead.',
          review: 'Every sentence testable: a number, a firm word, an owner, and no hedging.',
          after: 'Now an auditor can check it, and so can a staff member.',
        },
      },
      { say: 'Always give a reason in a policy’s first line. People follow a rule more often when they know why it exists.' },
      { say: 'Read your finished policy aloud to one person. If they cannot say what they must do after hearing it once, shorten it.' },
      { say: 'Part two: the audit. You are checking one rule: every backup must be test-restored once a quarter, and the result recorded in a ticket.' },
      {
        say: 'You cannot read all the evidence, so you sample. State the rule, pick the sample, count the exceptions, and give the rate as a fraction of the sample.',
        board: {
          title: 'From sample to finding',
          lines: [
            'Rule: what must happen, written down',
            'Population: how many items there were',
            'Sample: how many you checked, chosen at random',
            'Exceptions: how many failed the rule',
            'Rate = exceptions ÷ sample',
          ],
        },
      },
      {
        lab: {
          title: 'Audit the backup test rule',
          at: 1,
          intro: 'Network bench. Anneke runs the backups. Here are tickets from the past year. Check whether every quarterly restore test was done and recorded.',
          steps: [
            {
              do: 'Ask for the list of restore tests',
              see: 'Anneke prints four rows, one for each quarter. For three, a ticket shows the date, what was restored and who checked it. For one, there is no ticket at all.',
            },
            {
              do: 'Check the evidence on the three',
              see: 'Two tickets show a file restored and opened. The third says "restore completed" with no sign it was ever opened or compared.',
            },
            {
              do: 'Count the exceptions',
              ask: 'Out of four required tests, how many fully meet the rule?',
              replies: ['Three', 'Two', 'Four'],
              right: 1,
              why: 'Only two tickets show a file restored and checked. One has no evidence, and one does not show the restore was confirmed. Two of four met the rule.',
            },
            {
              do: 'Write the finding',
              ask: 'Which wording is a fair finding?',
              replies: ['The team is careless about backups', 'The rule needs four recorded tests a year. Two of four were evidenced, two were not', 'Backups are broken'],
              right: 1,
              why: 'A finding states the rule, the facts and the count, with no blame. "Careless" and "broken" are guesses the evidence does not support.',
            },
          ],
          record: 'In your own words: what are the three parts of a fair finding?',
          after: 'The rule, the facts and the count. A finding like that cannot be argued with, and it points straight at the fix.',
        },
      },
      {
        solve: {
          title: 'The exception rate',
          prompt: 'An auditor samples 25 new user accounts to check that each was approved in a ticket first. Three of the 25 had no earlier approval. What is the exception rate, as a percentage?',
          answer: 12,
          unit: 'percent',
          hints: [
            'Exceptions divided by the sample size.',
            '3 ÷ 25 = 0.12. Turn it into a percent.',
          ],
          solution: '3 ÷ 25 = 0.12, so 12% of the sample were exceptions.',
          after: 'A sample is an estimate. 12% in the sample does not prove 12% of all accounts, but it is a good reason to look further.',
        },
      },
      {
        check: {
          ask: 'An audit finds one missing approval in a sample of 25. What is the best next step?',
          replies: ['Ignore it, since it is only one', 'Report it with the counts, and ask for a larger sample or a fix', 'Fire the manager', 'Call it a failed audit'],
          right: 1,
          why: 'One exception is worth stating precisely. A larger sample shows whether it is a slip or a habit. Neither ignoring it nor a harsh verdict is supported by the evidence.',
        },
      },
      { say: 'Auditors also test whether evidence is real: dated, from the system, and not made up afterward. Evidence made later is a serious problem.' },
      {
        say: 'Before you write your next policy or your next finding, run through a short check. Four questions catch most weak drafts.',
        board: {
          title: 'Four questions for any draft',
          lines: [
            'Could someone check it? How?',
            'Does it use a number or a yes-or-no test?',
            'Who owns it, and when is it reviewed?',
            'Is it fair, with facts and no blame?',
          ],
        },
      },
      { say: 'Now you know both sides. A good policy writer thinks like an auditor. Before writing any rule, ask how you would prove it was followed.' },
      {
        note: {
          prompt: 'Write three words that make a policy sentence vague, and what to put in their place.',
          example: 'should, strong, sometimes: must, 12 characters, every quarter',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A rule an auditor can test has a firm word, a number or a yes-or-no test, and an owner. "Should be strong" cannot be audited.',
      'Modern password guidance favors length, multi-factor sign-in and checking against leaked passwords over forced changes.',
      'In an audit, state the rule, the population, the sample and the exceptions. The rate is exceptions ÷ sample.',
      'A fair finding states the rule, the facts and the count, and does not blame anyone.',
    ],
    words: [
      { term: 'population', means: 'all the items an audit could check, such as every account created this quarter' },
      { term: 'sample', means: 'the smaller set of items an auditor actually checks' },
      { term: 'exception', means: 'a sampled item that did not meet the rule' },
      { term: 'exception rate', means: 'exceptions divided by the sample size' },
      { term: 'evidence', means: 'a record that shows a control worked: a ticket, a log, a dated screenshot' },
    ],
    homework: {
      deed: 'Audit one of your own habits against a written rule',
      how: '1. Write one firm rule for yourself, such as "my phone and laptop must back up every week". 2. Gather evidence for the last 8 weeks: backup dates, screenshots, a calendar. 3. Count how many weeks meet the rule and write the exception rate. 4. Write one fair finding with the rule, the facts and the count. 5. Fix the cause, for example set a reminder. Keep the page.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'cyb303-9',
    title: 'On the Job: Answering a Customer’s Security Questionnaire',
    minutes: 14,
    goals: [
      'Answer a vendor security questionnaire with evidence, not hopes',
      'Say what a SOC 2 report and an ISO 27001 certificate show, and read the key parts',
      'Write a clear, honest cover email that sends the answers',
    ],
    steps: [
      {
        say: 'The first real task of many security and compliance people: a customer sends a spreadsheet of 60 questions, and the sale waits on your answers.',
        board: {
          title: 'CYB 303 · Lesson 9: The questionnaire',
          lines: [
            'The case: a clinic wants to buy your software',
            'Questions, evidence, honest answers',
            'Reading a SOC 2 report',
            'The cover email',
          ],
        },
      },
      { say: 'The case. You work at a small firm that makes appointment-reminder software. A dental group wants to buy it, and its IT manager sent a questionnaire.' },
      { say: 'This is routine. Buyers ask every vendor, because a vendor that holds their patients’ data becomes part of their own risk.' },
      {
        say: 'The questions come in a spreadsheet, often from a standard list, such as the CAIQ from the Cloud Security Alliance or the SIG from Shared Assessments.',
        board: {
          title: 'What a questionnaire asks',
          lines: [
            'Do you have a written security policy?',
            'Is data encrypted in transit and at rest?',
            'Do staff use multi-factor sign-in?',
            'Do you test your backups? How often?',
            'Do you have a breach plan? Notice timelines?',
          ],
        },
      },
      { say: 'The golden rule: answer with what is true today, and point to evidence. A "yes" with nothing behind it can lose a deal later, or end in a lawsuit.' },
      {
        say: 'Work the sheet in a fixed order. This keeps a long questionnaire from turning into a week of guesswork.',
        board: {
          title: 'Working a questionnaire',
          lines: [
            '1. Read it all; mark what needs an engineer',
            '2. Reuse answers from your library, after a check',
            '3. Ask the owner for evidence for each yes',
            '4. Mark gaps as partly, with a plan and date',
            '5. Have a second person read it before sending',
          ],
        },
      },
      { say: 'A second reader catches overstatements. The person who wrote an answer often reads it kindly, and an outsider reads it as the customer will.' },
      { say: 'Customers often sign your answers into the contract. Overstating is not just awkward. A false answer can break the agreement.' },
      {
        check: {
          ask: 'A question asks, "Do all staff use multi-factor sign-in?" It is true for 90% of staff. What is the honest answer?',
          replies: ['Yes, since nearly all do', 'No, since not all do', 'Partly: 90% do, and the rest by a stated date, with evidence', 'Leave it blank'],
          right: 2,
          why: 'An honest, specific answer beats a round "yes". Say what is true, give the number, and state the plan. Buyers respect that, and nobody can later call it false.',
        },
      },
      {
        lab: {
          title: 'Answer five questions, with evidence',
          at: 1,
          intro: 'At the network bench, Anneke acts as your engineer. Ask her for evidence behind each answer before you type it.',
          steps: [
            {
              do: 'Question: Is data encrypted at rest?',
              see: 'Anneke shows the cloud provider’s console: database encryption is on, with a dated screenshot. You answer yes and cite the screenshot.',
            },
            {
              do: 'Question: Do you test your backups?',
              ask: 'Anneke says "we do it when we remember". How do you answer?',
              replies: ['Yes, regularly', 'No scheduled test yet; a quarterly test starts next month', 'Not applicable'],
              right: 1,
              why: 'It happens only by habit, so "regularly" would be false. State the real position and the dated plan. Customers value honesty over polish.',
            },
            {
              do: 'Question: Do you have a written breach plan?',
              see: 'A plan exists, two pages, approved last spring, with a phone tree. You attach it, and note that it was last practiced in a drill in October.',
            },
            {
              do: 'Question: Do you hold a SOC 2 report?',
              ask: 'The company has a SOC 2 Type I from last year, and a Type II is underway. How do you answer?',
              replies: ['Yes, SOC 2 certified', 'Type I issued last year; Type II in progress, due next spring', 'No'],
              right: 1,
              why: 'A SOC 2 is a report, not a certificate, and Type I and Type II differ. Name the exact one you hold and the date.',
            },
          ],
          record: 'In your own words: why is a precise, honest "partly" better than a round "yes"?',
          after: 'Evidence beside every answer. That also makes the next questionnaire much faster, since you can reuse it.',
        },
      },
      {
        say: 'Many buyers will ask for your SOC 2 report instead. You should know how to read one, since you will also read your vendors’. It has four main parts.',
        board: {
          title: 'Reading a SOC 2 report',
          lines: [
            'Auditor’s opinion: unqualified is the clean result',
            'Management’s assertion: what the company claims',
            'System description: what was audited, and where',
            'Tests of controls: each control and its result',
            'Exceptions: where a test found a problem',
          ],
        },
      },
      { say: 'Read the exceptions first, then the scope. A clean opinion on a very narrow scope means little. And check the dates the report covers.' },
      { say: 'ISO 27001 is a certificate, with a scope statement. Ask what the certificate covers: one office, or the product your data is in?' },
      {
        check: {
          ask: 'Your vendor’s SOC 2 report has a clean opinion, but the system description leaves out the product you use. What does that mean?',
          replies: ['You are fully covered', 'The report may not cover the product that holds your data, so ask', 'The vendor must be insecure', 'SOC 2 does not apply to software'],
          right: 1,
          why: 'A report only speaks for what it audited. If your product is outside the scope, the clean opinion tells you nothing about it. Ask the vendor.',
        },
      },
      { say: 'Now the reply. Keep it short and factual. Say what you attach, what is in progress, and who to ask. Do not oversell. Never write "100% secure".' },
      {
        code: {
          title: 'Write the cover email',
          kind: 'write',
          prompt: 'Write a cover email of 70 to 150 words to the clinic’s IT manager, Ms. Reyes, sending the completed questionnaire. Attach the SOC 2 Type I and the breach plan, say the Type II is in progress, and offer a call. Do not overclaim.',
          starter: 'Hi, here are our answers. We are totally secure and fully certified.',
          tests: [
            { name: 'Between 70 and 150 words', words: [70, 150] },
            { name: 'Greets Ms. Reyes by name', uses: 'Reyes' },
            { name: 'Says what is attached', uses: 'attach' },
            { name: 'Names the SOC 2 report', uses: 'SOC ?2', flags: 'i' },
            { name: 'Says the Type II is in progress', uses: 'Type II[^.]*\\b(progress|underway|under way|expected|due|planned)\\b|\\b(progress|underway|under way)\\b[^.]*Type II', flags: 'i' },
            { name: 'Offers a call or meeting', uses: '\\b(call|meeting|meet|talk|chat)\\b', flags: 'i' },
            { name: 'No overclaiming (totally, 100%, unhackable, guarantee, fully certified)', lacks: 'totally|100 ?%|unhackable|guarantee|fully certified|completely secure', flags: 'i' },
          ],
          hints: [
            'Open with Ms. Reyes’s name and what you are sending. Name each attachment.',
            'Then say the Type II is in progress and when, and offer a call. Leave out any word like "totally" or "guarantee".',
          ],
          solution: 'Hello Ms. Reyes, thank you for your patience. I have attached our completed security questionnaire, along with our SOC 2 Type I report and our two-page breach response plan. Our SOC 2 Type II audit is in progress, and we expect the report next spring. Two answers are marked as partly met, with the dates we expect to finish them. I would be glad to walk your team through any answer on a call this week. Please tell me what time suits you.',
          review: 'Short, specific, honest about what is in progress, with evidence attached and a clear offer.',
          after: 'No hype, and nothing they could hold against you later. That is how trust is built in this work.',
        },
      },
      { say: 'Keep a library of past answers and evidence, reviewed each quarter. Most questionnaires repeat, so it saves hours and keeps your answers consistent.' },
      {
        note: {
          prompt: 'Write the honest-answer rule in your own words, with one example of a precise answer.',
          example: 'Say what is true today, show the evidence, and name the plan and its date.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A security questionnaire asks about policies, encryption, sign-in, backups and breach plans. Answer with what is true today and point to evidence.',
      'Customers may sign your answers into the contract, so a precise "partly, with a date" beats a round "yes".',
      'Read a SOC 2 report’s exceptions and scope first. A clean opinion covers only what was audited, over the dates stated.',
      'Send the answers with a short, factual email. Keep a library of reviewed answers and evidence.',
    ],
    words: [
      { term: 'security questionnaire', means: 'a list of questions a customer sends a vendor to judge its security' },
      { term: 'SOC 2 report', means: 'an outside accountant’s report testing a company’s security controls' },
      { term: 'unqualified opinion', means: 'the auditor’s clean result: the controls were described fairly and worked' },
      { term: 'exception', means: 'a point where a control test found a problem' },
      { term: 'scope statement', means: 'the list of what a report or certificate covers' },
      { term: 'CAIQ', means: 'a standard cloud security questionnaire from the Cloud Security Alliance' },
    ],
    homework: {
      deed: 'Answer ten security questions about your own setup, with evidence',
      how: '1. Open a spreadsheet and make columns: question, honest answer, evidence, plan and date. 2. Write ten questions a buyer might ask a small team about yours (backups, encryption, sign-in, updates, lost devices). 3. Answer each truthfully and note the evidence (a screenshot or a setting). 4. Mark any gap "partly" with a date. 5. Save it as your first answer library.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'cyb303-10',
    title: 'On the Job: Taking Risks to a Manager and Asking for Budget',
    minutes: 14,
    goals: [
      'Turn a risk register into a heat map and a short ranked list for leaders',
      'Ask for budget in dollars of risk reduced, with a clear decision wanted',
      'Record a risk acceptance properly: owner, reason and an end date',
    ],
    steps: [
      {
        say: 'A register is for people who decide. Today is the meeting: a manager gives you ten minutes, and you leave with a decision.',
        board: {
          title: 'CYB 303 · Lesson 10: Risks to a manager',
          lines: [
            'The case: the practice manager’s ten minutes',
            'From register to heat map',
            'Ask in dollars and decisions',
            'Risk acceptance, written down',
          ],
        },
      },
      { say: 'The case. You are the new IT and security lead at a 40-person clinic network. Your register has nineteen rows. The practice manager has ten minutes.' },
      { say: 'Do not walk her through nineteen rows. Leaders need a few things: what are the biggest risks, what do they cost, and what do you need from me?' },
      {
        say: 'A heat map helps. It is a grid with likelihood on one side and impact on the other, with each risk placed on it, and the corners colored.',
        board: {
          title: 'The heat map',
          lines: [
            'Likelihood across, impact up, each 1 to 5',
            'Red corner: likely and severe, top right',
            'Place each risk by its residual scores',
            'Show only the top five to seven',
            'Look at red first, then yellow',
          ],
        },
      },
      { say: 'Your tools are simple: a spreadsheet for the register and the grid, slides or one page for the meeting, and a ticket for each fix you win.' },
      { say: 'It is easy to make in a spreadsheet: a five-by-five grid, with each risk’s short name in its cell. It shows at a glance where the trouble clusters.' },
      {
        lab: {
          title: 'Plot the clinic’s risks on a heat map',
          at: 0,
          intro: 'To the demonstration table. A 5 by 5 grid is drawn. Four cards for the clinic. Place each one on it.',
          steps: [
            {
              do: 'Place card 1: unpatched patient web portal (3 × 5)',
              see: 'Likelihood 3, impact 5: score 15. It lands near the top of the grid, a little right of center. Red.',
            },
            {
              do: 'Place card 2: staff share one front-desk login (4 × 3)',
              see: 'Likelihood 4, impact 3: score 12. It lands in the middle band, right side. Yellow, and cheap to fix.',
            },
            {
              do: 'Place card 3: a printer on the guest Wi-Fi (3 × 1)',
              ask: 'Where does this one belong, and is it worth meeting time?',
              replies: ['Red, discuss first', 'Low corner, leave it off the slide', 'Top row, since printers are risky'],
              right: 1,
              why: 'Likelihood 3, impact 1 scores 3, in the low corner. A manager’s ten minutes go to red and yellow. Keep it in the register but off the slide.',
            },
            {
              do: 'Choose the lead item for the meeting',
              ask: 'Which risk do you open with?',
              replies: ['The cheap shared-login fix', 'The patient portal, in the red', 'The printer'],
              right: 1,
              why: 'Lead with the biggest risk, the red one. You may also mention the cheap yellow fix, since it is a quick win she can approve on the spot.',
            },
          ],
          record: 'In your own words: why show only the top five to seven risks to a manager?',
          after: 'Few items, ranked, with one at the top. Leaders can act on that.',
        },
      },
      {
        say: 'Now the ask. Do not say "we need a better firewall". Say what the risk costs, what you propose, what it costs, and what you want decided.',
        board: {
          title: 'The ask, in four lines',
          lines: [
            'Risk: the portal could be breached; about $60,000 a year',
            'Proposal: patching service and web firewall',
            'Cost: $9,000 a year; drops the loss to about $12,000',
            'Decision wanted: approve $9,000 by Friday',
          ],
        },
      },
      { say: 'Say what you need in the manager’s words, not yours. Not "vulnerability management", but "fixing the weak spot on the patient web page".' },
      { say: 'Numbers help, but be honest about them. Say they are estimates, show how you got them, and invite her to challenge the assumptions.' },
      {
        solve: {
          title: 'Is the ask worth it?',
          prompt: 'The portal’s ALE is $60,000 a year. The proposed fix costs $9,000 a year and brings the ALE down to $12,000. What is the net yearly benefit, in dollars?',
          answer: 39000,
          unit: 'dollars a year',
          hints: [
            'The drop in ALE: $60,000 minus $12,000.',
            'The drop is $48,000. Take away the $9,000 cost.',
          ],
          solution: 'Drop in ALE = $60,000 − $12,000 = $48,000. Net benefit = $48,000 − $9,000 = $39,000 a year. A clear yes.',
          after: 'Thirty-nine thousand a year is a number a manager can weigh against other uses of the money.',
        },
      },
      {
        check: {
          ask: 'The manager says she cannot fund the fix this year. What is the correct way to record the decision?',
          replies: ['Delete the risk from the register', 'Record a risk acceptance, with owner, reason and an end date', 'Lower its score so it looks smaller', 'Do nothing and hope'],
          right: 1,
          why: 'Choosing to live with a risk is allowed, if the person with authority decides, and it is written down with a reason and a date to review. Hiding it is not acceptance.',
        },
      },
      {
        say: 'A risk acceptance is a short form, kept in the register. It protects both sides, since it shows the risk was seen and a leader chose it.',
        board: {
          title: 'A risk acceptance records',
          lines: [
            'The risk, in one sentence, and its score',
            'Who accepts it: a named person with the authority',
            'Why: the reason, and what limits the harm now',
            'End date: when it is reviewed again',
            'Signature and date',
          ],
        },
      },
      { say: 'Whatever she decides, thank her and write it down. Then tell the people who must act on it. A decision nobody hears about changes nothing.' },
      {
        check: {
          ask: 'You have nineteen risks. The manager has ten minutes. What do you bring?',
          replies: ['All nineteen rows, in full', 'A heat map, the top few risks, one clear ask', 'A list of every tool you could buy', 'Only the cheapest fixes'],
          right: 1,
          why: 'A short ranked view with one decision to make fits her time. The full register stays available if she wants to look at it.',
        },
      },
      { say: 'The end date matters. An acceptance with no review date quietly becomes a permanent decision that nobody remembers making.' },
      {
        code: {
          title: 'Write the manager’s one-page ask',
          kind: 'write',
          prompt: 'Write a short memo of 80 to 160 words to the practice manager. Name the top risk and its yearly cost, propose the fix with its cost, and say the decision you need and by when. Keep it plain.',
          starter: 'We have a lot of risks and need a better firewall soon.',
          tests: [
            { name: 'Between 80 and 160 words', words: [80, 160] },
            { name: 'Names the risk (portal, patching or breach)', uses: 'portal|patch|breach', flags: 'i' },
            { name: 'Gives a dollar figure at least twice', count: '\\$\\s?\\d[\\d,]*', min: 2 },
            { name: 'States a decision wanted', uses: '\\b(approve|decide|decision|sign off|authori[sz]e)\\b', flags: 'i' },
            { name: 'Gives a date or deadline', uses: '\\b(by|before|until)\\b[^.]*\\b(Monday|Tuesday|Wednesday|Thursday|Friday|week|month|[A-Z][a-z]+ \\d{1,2})\\b', flags: 'i' },
            { name: 'Says the figures are estimates', uses: 'estimate|approximate|about|roughly', flags: 'i' },
          ],
          hints: [
            'Lead with the risk and what it could cost in a year, as an estimate.',
            'Then the fix and its cost, then the decision you need and the day you need it by.',
          ],
          solution: 'The patient portal has a known weakness that criminals use. I estimate a breach could cost the clinic about $60,000 a year in expected loss. I propose a patching service and a web firewall, at about $9,000 a year. I expect that to cut the expected loss to roughly $12,000. I need you to approve the $9,000 by Friday, so we can start next week. If you decide not to fund it, I will record a risk acceptance for you to sign.',
          review: 'Risk, dollars, fix, cost, decision and date, in plain words, with estimates marked as estimates.',
          after: 'A manager can answer that in one line. That is the goal of the whole meeting.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why must a risk acceptance have a named owner and an end date?',
          look: ['owner', 'date', 'review', 'decision'],
          model: 'A named owner shows a leader with authority chose the risk, and an end date forces a review, so the decision does not quietly become permanent.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Bring leaders a short ranked list, not the whole register. A heat map plots residual likelihood against impact.',
      'Ask in four lines: the risk and its yearly cost, the proposal, its cost, and the decision wanted by a date.',
      'Estimates are fine if you say so and show how you got them. Net benefit is the drop in ALE minus the yearly cost.',
      'If leaders decline, record a risk acceptance with a named owner, a reason, an end date and a signature.',
    ],
    words: [
      { term: 'heat map', means: 'a grid of likelihood against impact on which each risk is placed' },
      { term: 'risk acceptance', means: 'a written decision by a named leader to live with a risk for now' },
      { term: 'risk owner', means: 'the person accountable for a risk and its treatment' },
      { term: 'quick win', means: 'a cheap fix that removes a real risk soon' },
      { term: 'decision wanted', means: 'the single choice you ask a leader to make, with a date' },
    ],
    homework: {
      deed: 'Make a heat map and a one-page ask from your own register',
      how: '1. Open your register from earlier lessons. 2. In a spreadsheet, draw a 5 by 5 grid and place your top five risks by residual score. 3. Pick the biggest and write a four-line ask: risk and cost, fix, cost of the fix, decision wanted by a date. 4. Show it to a friend or family member and ask what they would decide. 5. Save the grid and the ask.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'cyb303-11',
    title: 'On the Job: A Privacy Request and a Breach Notice',
    minutes: 14,
    goals: [
      'Handle a person’s request to delete or see their data: verify, log, check, answer',
      'Keep an incident log that shows when the breach clock started',
      'Write a plain-language notice to people whose data was exposed',
    ],
    steps: [
      {
        say: 'Two jobs a compliance person does all the time: answer a person who asks what you hold about them, and write to people when their data got out.',
        board: {
          title: 'CYB 303 · Lesson 11: Privacy requests and notices',
          lines: [
            'The case: a customer asks you to delete her data',
            'Verify, log, check, answer',
            'The incident log and the clock',
            'Writing a notice people can understand',
          ],
        },
      },
      { say: 'The case. A woman in Ireland emails an online shop: "Delete everything you hold about me." That is a GDPR erasure request, and a clock has started.' },
      { say: 'A U.S. state may give a similar right. California’s law lets residents see, correct and delete their data, and other states have followed.' },
      {
        say: 'Handle it in the same order each time. Never skip the first step: you do not hand over or delete data until you know the person is who they say.',
        board: {
          title: 'Handling a privacy request',
          lines: [
            '1. Log it: date received, who, what was asked',
            '2. Verify the person is who they claim',
            '3. Find the data in every system, backups included',
            '4. Check what the law lets you, or makes you, keep',
            '5. Answer in time, and record what you did',
          ],
        },
      },
      { say: 'The reply time is short. Under GDPR it is one month, extendable by two more for complex requests if you tell the person. Check your state’s limits.' },
      { say: 'Step four needs thought. Some data you must keep, such as tax records or a dispute. You delete the rest and tell her why you kept some.' },
      {
        check: {
          ask: 'An email arrives from a Gmail address asking to see all data held on "Jane Park". The sender has given no proof. What do you do first?',
          replies: ['Send everything at once', 'Log it and verify the sender’s identity first', 'Ignore it', 'Delete the account'],
          right: 1,
          why: 'Sending a person’s data to the wrong person is itself a breach. Log the request, then verify using details you already hold, such as a reply to the account email.',
        },
      },
      {
        lab: {
          title: 'Run the request, then log a breach',
          at: 2,
          intro: 'At the watch wall, Zeke has the shop’s request log open. Work the request, then deal with a breach found the same afternoon.',
          steps: [
            {
              do: 'Log the erasure request',
              see: 'You enter: received March 3, name, "erase all personal data", the account email, and a due date of April 3, one month on.',
            },
            {
              do: 'Verify and search',
              see: 'You reply to the account’s own email and she confirms. A search finds her in the shop database, the email tool and the support tickets.',
            },
            {
              do: 'Check what must be kept',
              ask: 'Her two orders were paid by card. The shop must keep invoices for tax. What do you do?',
              replies: ['Delete everything, tax or not', 'Delete her profile and tickets, keep the invoices, and tell her why', 'Refuse the whole request'],
              right: 1,
              why: 'Erasure has limits. Where a law requires a record, keep only that and delete the rest. Telling the person what you kept and why is part of a good answer.',
            },
            {
              do: 'Zeke reports odd traffic: a breach is likely',
              see: 'At 2:15 PM Zeke confirms an attacker copied the customer table. You open the incident log and write 14:15, "breach confirmed by Zeke" as the time of awareness.',
            },
            {
              do: 'Start the clock',
              ask: 'GDPR gives 72 hours to the regulator. When is the deadline?',
              replies: ['Three days later at 2:15 PM', 'Next morning', 'Seven days later'],
              right: 0,
              why: '72 hours is three days, so the deadline is the same time three days later, 2:15 PM, weekends included. Write it on the wall beside the log.',
            },
          ],
          record: 'In your own words: why do you log the exact time the breach was confirmed?',
          after: 'The log is evidence. It shows when you knew, what you did and when, which is what regulators ask for.',
        },
      },
      {
        say: 'When people must be told, the notice has a job: help them protect themselves. It should be short, in plain words, and say five things.',
        board: {
          title: 'A breach notice says',
          lines: [
            'What happened, and when it was found',
            'What information was involved',
            'What you are doing about it',
            'What the person can do (change a password, freeze credit)',
            'Who to contact, with a phone number',
          ],
        },
      },
      { say: 'Avoid legal fog. Do not write "an unauthorized third party may have accessed certain data". Write what happened, as plainly as the facts allow.' },
      { say: 'Never blame the victims, and never guess. If you do not yet know, say so, and say when you will update them. Do not promise what you cannot keep.' },
      {
        check: {
          ask: 'Which sentence belongs in a good breach notice?',
          replies: ['A third party may have accessed some data', 'Names and email addresses were copied on March 3. Passwords were not. Change yours here', 'We take your privacy very seriously', 'No action is needed'],
          right: 1,
          why: 'It says what was taken, what was not, and what to do. The other lines are vague or empty comfort. People need facts and a next step.',
        },
      },
      {
        code: {
          title: 'Write the breach notice',
          kind: 'write',
          prompt: 'Write a notice of 90 to 170 words to customers of an online shop. On March 3 an attacker copied names and email addresses. Passwords and card numbers were not taken. Say what happened, what you are doing, what customers can do, and who to contact.',
          starter: 'An unauthorized party may have accessed certain information. We take your privacy very seriously.',
          tests: [
            { name: 'Between 90 and 170 words', words: [90, 170] },
            { name: 'Says when (March 3)', uses: 'March 3' },
            { name: 'Says what was taken (names and email addresses)', uses: 'names?[^.]*email|email[^.]*names?', flags: 'i' },
            { name: 'Says what was not taken (passwords, card numbers)', uses: '(passwords?|card)[^.]*\\b(not|no)\\b|\\b(not|no)\\b[^.]*\\b(passwords?|card)', flags: 'i' },
            { name: 'Tells customers what they can do', uses: '\\b(you can|we recommend|please|change your|watch for|be alert)\\b', flags: 'i' },
            { name: 'Gives a way to contact (email, phone or contact)', uses: '\\b(contact|call|phone|email us|write to|reach us)\\b', flags: 'i' },
            { name: 'No empty comfort or legal fog (take your privacy very seriously, unauthorized third party)', lacks: 'very seriously|unauthori[sz]ed (third )?part', flags: 'i' },
          ],
          hints: [
            'Say plainly what happened and when, then what was taken and what was not.',
            'Then what the shop is doing, what customers can do, and a way to reach you.',
          ],
          solution: 'On March 3 an attacker copied a list of customer names and email addresses from our shop. Passwords and card numbers were not taken. We closed the way the attacker got in, and we are working with outside experts and have told the data protection authority. You can expect more spam, so please be careful with unexpected emails that mention our shop. We recommend you change your password if you reuse it elsewhere. If you have questions, contact us by phone at the number on our website or by email.',
          review: 'Plain, specific, honest about what was and was not taken, and gives people a next step and a contact.',
          after: 'No fog and no spin. A person reading that knows what to do next.',
        },
      },
      {
        solve: {
          title: 'The response date',
          prompt: 'A GDPR erasure request arrives on March 3. The one-month limit counts to the same day of the next month. What is the due date? Type it like Jan 5.',
          answer: 'April 3',
          accept: ['Apr 3', 'Apr. 3', 'April 3rd', 'Apr 3rd', '4/3', '04/03', '3 April', '3 Apr'],
          hints: [
            'One month on from March 3 is the same day of the next month.',
            'The next month after March is April.',
          ],
          solution: 'One month from March 3 is April 3. If the request were complex, the law allows a further extension, but you must tell the person within the first month.',
          after: 'Put the due date in the log on the day the request arrives.',
        },
      },
      { say: 'Tools you may meet: a shared inbox for requests, a ticket for each, and a spreadsheet register. Some firms use a privacy tool to find the data.' },
      {
        say: 'Whoever does this job needs a calm routine. A short checklist on the wall keeps you from skipping a step when the day is busy.',
        board: {
          title: 'Notice clocks to keep on the wall',
          lines: [
            'GDPR regulator: 72 hours from awareness',
            'HIPAA: affected people within 60 days',
            'PCI: tell your bank and card brands at once',
            'U.S. states: their own deadlines; ask counsel',
            'Insurer: check the policy’s notice rule',
          ],
        },
      },
      { say: 'Keep a record of requests and notices, with dates and what you did. A register of requests shows an auditor that the process works.' },
      {
        note: {
          prompt: 'List the five steps of handling a privacy request, in order.',
          example: 'log, verify, find, check what to keep, answer in time',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Handle a privacy request in order: log it, verify the person, find the data everywhere, check what must be kept, answer in time.',
      'GDPR gives one month to reply, extendable by two for complex requests, with notice. State laws set their own limits.',
      'Log the exact time a breach is confirmed. That starts the notice clocks and is evidence later.',
      'A breach notice says what happened, what was involved, what you are doing, what the person can do, and who to contact, in plain words.',
    ],
    words: [
      { term: 'erasure request', means: 'a person’s request that you delete the personal data you hold about them' },
      { term: 'verify identity', means: 'confirm a requester is who they claim before giving or deleting data' },
      { term: 'incident log', means: 'the dated record of what happened in an incident and what was done' },
      { term: 'breach notice', means: 'the message telling affected people, in plain words, what happened and what to do' },
      { term: 'data protection authority', means: 'the regulator that enforces GDPR in a country' },
    ],
    homework: {
      deed: 'Make a privacy request about your own data, and log it like a professional',
      how: '1. Pick one company you have an account with, and find its privacy page. 2. Use its official form or privacy email to ask what data it holds about you (an access request). 3. Log the date you sent it and the date by which you expect an answer. 4. Keep the reply when it comes, and note how long it took. Only ever ask about your own data.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'cyb303-12',
    title: 'On the Job: Audit Season, Evidence and Honest Records',
    minutes: 14,
    goals: [
      'Work through an auditor’s evidence request list, assigning an owner to each item',
      'Collect good evidence: dated, from the system, and tied to the control',
      'Refuse to alter or backfill records, and respond to a finding with a plan',
    ],
    steps: [
      {
        say: 'The audit has been booked. For the next six weeks you are the person who gets the evidence together. This is a big part of a compliance job.',
        board: {
          title: 'CYB 303 · Lesson 12: Audit season',
          lines: [
            'The case: a first SOC 2 Type II audit',
            'The evidence request list',
            'What good evidence looks like',
            'Never backfill. Then answer the findings.',
          ],
        },
      },
      { say: 'The case. A software company starts its first SOC 2 Type II audit, which covers months of work. The auditor sent a list of requests.' },
      { say: 'Some companies use tools that gather evidence from their systems. You still need to know good evidence, or you cannot judge what the tool shows.' },
      {
        say: 'Treat the request list like a project plan: each row has an owner and a due date, tracked weekly. Auditors call it the PBC list, "prepared by client".',
        board: {
          title: 'Working the request list',
          lines: [
            'One row per request, tied to a control',
            'Owner: the person who can produce it',
            'Due date, with time for review',
            'Status: not started, in progress, ready, sent',
            'Review it before the auditor sees it',
          ],
        },
      },
      { say: 'Good evidence has four marks. It is dated. It comes from the system itself, not retyped. It shows the control working. And it covers the audit period.' },
      {
        say: 'A dated screenshot of a setting beats a typed sentence. An export of the list of users beats a promise that access is reviewed.',
        board: {
          title: 'Good evidence versus weak evidence',
          lines: [
            'Dated screenshot or system export, with names',
            'Ticket showing approval before the change',
            'Meeting notes with date and attendees',
            'Weak: "we always do this"; an undated note',
            'Weak: a document written after the audit began',
          ],
        },
      },
      {
        check: {
          ask: 'For "access is reviewed every quarter", which evidence is strongest?',
          replies: ['An email saying "we review access"', 'A dated export of the user list with the reviewer’s sign-off and the removals made', 'A policy page that says reviews happen', 'A verbal promise'],
          right: 1,
          why: 'The export shows who had access and the sign-off shows someone checked. The removals show the review had effect. The policy only says it should happen.',
        },
      },
      {
        lab: {
          title: 'Triage the evidence requests',
          at: 1,
          intro: 'Network bench. Anneke has the auditor’s list open. Decide what you can send, what is weak, and what to do about one tempting shortcut.',
          steps: [
            {
              do: 'Request 1: proof the laptops are encrypted',
              see: 'Anneke exports a report from the device manager: 42 laptops, 41 encrypted, 1 not. It is dated today and lists each laptop by name.',
            },
            {
              do: 'Handle the one that is not encrypted',
              ask: 'One laptop shows as not encrypted. What do you do?',
              replies: ['Hide that row from the export', 'Send the true report, fix the laptop, and send a new report showing the fix', 'Send nothing'],
              right: 1,
              why: 'Send the honest report with the fix and the date. An auditor expects a few exceptions. Hiding a row is dishonest, and discovery is far worse than the exception.',
            },
            {
              do: 'Request 2: the quarterly access review for last quarter',
              see: 'Nobody did one. The review that is on file is for this month, done last week because the audit was coming.',
            },
            {
              do: 'Decide how to present it',
              ask: 'A teammate suggests re-dating the new review to last quarter. What do you say?',
              replies: ['Fine, nobody will notice', 'No. Send the real one with its real date, and note that the control began this month', 'Delete the request'],
              right: 1,
              why: 'Changing dates on records is falsifying evidence. It can end a career and a company’s audit. A true record of a late start is a finding you can fix. A fake is a scandal.',
            },
          ],
          record: 'In your own words: why is it better to show a gap honestly than to backfill a record?',
          after: 'Honest evidence and a fix plan is a normal outcome. Altered records are the one thing an auditor can never forgive.',
        },
      },
      { say: 'The rule is simple and absolute. You never change, backdate or invent a record. You may create new evidence with today’s date, and explain it.' },
      { say: 'When the auditor finds an exception, you respond in writing. State the facts, the cause, the fix, the owner and the date. Keep it short.' },
      {
        check: {
          ask: 'An auditor finds one laptop without disk encryption. Which management response is best?',
          replies: ['We disagree, since the laptop is rarely used', 'The laptop was encrypted June 5; new ones now encrypt before issue', 'This was a one-time glitch and will not occur again', 'No comment'],
          right: 1,
          why: 'It states the cause, the fix with a date and proof, and the change that prevents a repeat. Excuses and promises that cannot be proved do not close a finding.',
        },
      },
      {
        solve: {
          title: 'How far along is the list?',
          prompt: 'The auditor’s list has 48 requests. By week three, 30 are ready and 6 more are in progress. What percentage of the list is ready? Round to a whole number.',
          answer: 62.5,
          tolerance: 0.5,
          unit: 'percent',
          accept: ['63', '62', '63%'],
          hints: [
            'Only the ready ones count: 30 of 48.',
            '30 ÷ 48 = 0.625. Turn it into a percent.',
          ],
          solution: '30 ÷ 48 = 0.625, so 62.5%, about 63%, are ready. The 6 in progress do not count until they are ready, which leaves 12 not yet started.',
          after: 'Only count what is ready. Work in progress is not evidence.',
        },
      },
      {
        code: {
          title: 'Write the management response',
          kind: 'write',
          prompt: 'The auditor found that 3 of 25 sampled new accounts had no approval ticket first. Write a response of 60 to 130 words: the fact, the cause, the fix, an owner and a date.',
          starter: 'We disagree with this finding. It will not happen again.',
          tests: [
            { name: 'Between 60 and 130 words', words: [60, 130] },
            { name: 'States the fact (3 of 25)', uses: '3 (of|out of) 25|three (of|out of) (the )?25|12 ?%', flags: 'i' },
            { name: 'Gives a cause', uses: '\\b(because|cause|caused|due to|reason|resulted from)\\b', flags: 'i' },
            { name: 'Describes a fix (ticket, approval, required, block, step)', uses: '\\b(require|required|will now|block|workflow|step|check|enforce)', flags: 'i' },
            { name: 'Names an owner', uses: '\\b(manager|lead|owner|director|officer|team)\\b', flags: 'i' },
            { name: 'Gives a date', uses: '\\b(by|on|before)\\b[^.]*\\b(month|January|February|March|April|May|June|July|August|September|October|November|December|Monday|Friday|week|quarter)\\b', flags: 'i' },
            { name: 'No denial or empty promise (disagree, will not happen again)', lacks: 'disagree|will not happen again|never again', flags: 'i' },
          ],
          hints: [
            'Start with the fact: three of the 25 sampled accounts had no earlier approval.',
            'Add the cause, the fix, who owns it, and the date the fix is done.',
          ],
          solution: 'We agree with the finding. Three of the 25 sampled accounts were created before an approval ticket existed. The cause was that the account tool did not require a ticket number. The IT manager will change the tool so an account cannot be created without an approved ticket, and will review all accounts made this quarter. The change will be live by the end of the month, and we will send a screenshot of the setting as evidence.',
          review: 'It agrees with the facts, states cause, fix, owner and date, and promises evidence.',
          after: 'That response can be closed. Facts, a fix and proof are what auditors want.',
        },
      },
      { say: 'Start early. Evidence for a control is easiest to collect the day it happens, and hardest to rebuild months later from memory.' },
      { say: 'Some auditors will walk you through their findings before the report is final. Listen, ask for the evidence they used, and correct real mistakes.' },
      {
        say: 'Last, what a finished audit leaves you. A report, a list of fixes and a calendar. Treat them as your program’s plan for the next year.',
        board: {
          title: 'After the audit',
          lines: [
            'Fix each finding by its date, and keep proof',
            'Put evidence collection on the calendar all year',
            'Share the report with those who must see it',
            'Hold a short review: what slowed us down?',
          ],
        },
      },
      { say: 'After the audit, the real work begins. Controls that were done only for the auditor will lapse. Build the evidence into the routine, all year.' },
      {
        explain: {
          ask: 'In your own words: what is good evidence, and why must you never backdate or alter a record?',
          look: ['dated', 'system', 'honest', 'record'],
          model: 'Good evidence is dated, comes from the system, shows the control working and covers the period. Altering a record is falsifying evidence, and an honest gap can be fixed.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Work the auditor’s request list like a project: one row per request, an owner, a due date and a status, and review before sending.',
      'Good evidence is dated, comes straight from the system, shows the control working and covers the audit period.',
      'Never change, backdate or invent a record. An honest gap with a fix plan is a normal outcome; falsified evidence is not.',
      'A management response gives the fact, the cause, the fix, an owner and a date, and attaches proof.',
    ],
    words: [
      { term: 'PBC list', means: 'the auditor’s list of evidence "prepared by client"' },
      { term: 'evidence', means: 'a dated record from a system that shows a control working' },
      { term: 'audit period', means: 'the stretch of time an audit reports on' },
      { term: 'management response', means: 'the company’s written answer to an audit finding' },
      { term: 'backdating', means: 'writing an earlier date on a record, which is falsifying it' },
      { term: 'control owner', means: 'the person who runs a control and can produce its evidence' },
    ],
    homework: {
      deed: 'Build an evidence folder for three of your own security habits',
      how: '1. Pick three habits: for example phone updates on, backups running, a password manager in use. 2. For each, save a dated screenshot or export as proof. Never include passwords or private data. 3. Name each file with the habit and the date. 4. Write one line per file saying what it proves. 5. Set a reminder to refresh the folder in three months.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'cyb303-13',
    title: 'Your Project, Step 1: Plan a Small Security Program',
    minutes: 13,
    goals: [
      'Choose a real place for your project and write a one-paragraph charter for it',
      'List its assets and the data it holds, without writing down any secrets',
      'Define what "done" looks like for four sittings of work',
    ],
    steps: [
      {
        say: 'For four lessons you build one real thing and keep it: a small security program for a place where you have permission. This is step one, the plan.',
        board: {
          title: 'CYB 303 · Lesson 13: Plan the project',
          lines: [
            'Project: a one-binder security program',
            'Step 1 plan · 2 do · 3 check · 4 show',
            'Choose the place, write the charter',
            'List assets; define "done"',
          ],
        },
      },
      { say: 'Here is the project in one sentence. Pick a small place, such as your household, a club or a friend’s tiny business. Then run the whole cycle on it.' },
      {
        say: 'Over four sittings you will produce four things. Together they are a small program you could show an employer, because they are what the job produces.',
        board: {
          title: 'What you will make',
          lines: [
            'A charter: scope, goal, owner, dates',
            'An asset list and a risk register',
            'A framework gap table and a one-page policy',
            'A self-audit with evidence, and a summary page',
          ],
        },
      },
      { say: 'Choose carefully. The best place is one you can see all of and can change. Your own household works well. A club you help run works too.' },
      { say: 'Two rules. Use only what you have permission to look at. Never put a password, key or account number in your files. Describe things; copy no secrets.' },
      {
        check: {
          ask: 'You want to use a friend’s small shop as your project. What must you have before looking at its systems?',
          replies: ['Nothing, since it is only a project', 'Their clear permission, in writing, for what you will look at', 'A login you found', 'A promise to keep it secret'],
          right: 1,
          why: 'You may look only at what you have permission for. Written permission also sets the limits, and protects them and you. A household is simpler, since it is yours.',
        },
      },
      {
        say: 'Before the charter, a word on why plans matter in this work. A program with no scope and no dates is a wish. A program with both is a project.',
        board: {
          title: 'A plan answers five questions',
          lines: [
            'What is covered, and what is not?',
            'What does done look like?',
            'Who owns it?',
            'When is each part due?',
            'How will I check it worked?',
          ],
        },
      },
      { say: 'Small scope wins. A finished program for three devices beats a half-finished one for a whole house. You can widen it later, in a second round.' },
      {
        check: {
          ask: 'Which project scope is best for a first attempt?',
          replies: ['Every device and account my extended family owns', 'My own household’s phones, laptops, router and main accounts', 'A national bank', 'Only a one-line goal with no limits'],
          right: 1,
          why: 'Pick a place you can see all of and change. Too big never finishes, and no limits never ends. A household is real and complete.',
        },
      },
      { say: 'Next, the charter. It is one short paragraph. It says what the program covers, why, who owns it, and when each part is due.' },
      {
        lab: {
          title: 'Scope a pretend project',
          at: 0,
          intro: 'At the demonstration table, three cards describe a pretend project for a family. Decide what is in the scope, and what is out.',
          steps: [
            {
              do: 'Read the card: the Moreno household',
              see: 'Four people, three phones, two laptops, a shared tablet, a home router, a photo library, a streaming account and online banking for two adults.',
            },
            {
              do: 'Decide the scope',
              ask: 'Which scope is best for a first project?',
              replies: ['Everything the family owns, including their jobs’ laptops', 'Their personal devices and accounts, leaving out work laptops', 'Only the router'],
              right: 1,
              why: 'Work laptops belong to employers and have their own rules. A scope you control end to end is realistic, and big enough to learn from.',
            },
            {
              do: 'List the assets',
              see: 'You write: phones (3), laptops (2), tablet, router, photos, email accounts (4), banking (2), streaming, backups. You note where each lives. No passwords go on the list.',
            },
            {
              do: 'Define "done"',
              ask: 'Which statement defines done well?',
              replies: ['Make the family secure', 'A register of 8 risks, a gap table, one policy and a self-audit, by the end of the month', 'Buy security software'],
              right: 1,
              why: 'Done must be something you can see and check. "Secure" never ends. A list of products and dates does.',
            },
          ],
          record: 'In your own words: why should the project’s "done" be a list of things you can check?',
          after: 'A clear scope and a clear done. Most projects fail at this step, and yours will not.',
        },
      },
      { say: 'The asset list needs a second column: what data lives there. Photos, bank records, school records, health information, the router’s settings.' },
      { say: 'Also note who owns each asset, and who depends on it. Your grandmother’s tablet is an asset too, and she will not read a policy. That matters later.' },
      {
        say: 'Last piece of planning: your calendar. Four sittings of 30 to 45 minutes each. Put them on a real calendar this week, or the project will not happen.',
        board: {
          title: 'Four sittings',
          lines: [
            'This lesson: charter and asset list',
            'Next: register, gap table and policy',
            'Then: self-audit, evidence, fixes',
            'Last: summary page, résumé line, story',
          ],
        },
      },
      {
        code: {
          title: 'Write the project charter',
          kind: 'write',
          prompt: 'Write a charter of 60 to 130 words for your own project. Name the place, the goal, the owner (you), what is in scope and what is out, and the date it is due. Make "done" something you could check.',
          starter: 'I will make my house secure.',
          tests: [
            { name: 'Between 60 and 130 words', words: [60, 130] },
            { name: 'Names a place (household, family, club, team, shop)', uses: 'household|family|club|team|shop|home|office', flags: 'i' },
            { name: 'Says what is in scope', uses: 'scope|cover|covers|includes|include', flags: 'i' },
            { name: 'Says what is left out', uses: 'out of scope|not (cover|include)|excludes?|leave out|leaves out|except', flags: 'i' },
            { name: 'Gives a due date or deadline', uses: '\\b(by|before|due|until)\\b[^.]*\\b(week|month|Monday|Friday|January|February|March|April|May|June|July|August|September|October|November|December|\\d{1,2}/\\d{1,2})\\b', flags: 'i' },
            { name: 'Lists what will be delivered (register, policy, audit)', uses: 'register', flags: 'i' },
            { name: 'No vague goal words (make it secure, totally safe)', lacks: 'make (it|my \\w+) secure|totally safe|completely secure', flags: 'i' },
          ],
          hints: [
            'Start with the place and the goal, then say what the program covers and what it leaves out.',
            'Name what you will deliver, such as a risk register, a policy and a self-audit, and the date.',
          ],
          solution: 'This project builds a small security program for my household. The owner is me. It covers our four phones, two laptops, the router and our email and banking accounts. It leaves out work laptops and anything my parents’ employers manage. By the end of this month I will deliver an asset list, a risk register of eight risks, a framework gap table, a one-page policy and a self-audit with evidence. The project is done when each item exists and I can show it.',
          review: 'Scope in and out, owner, deliverables and a date, with a "done" that can be checked.',
          after: 'That paragraph is your contract with yourself. Keep it where you will see it.',
        },
      },
      { say: 'Tell one person about your project. Saying it aloud makes it real, and a friend who asks "how is it going?" helps more than any tool.' },
      {
        explain: {
          ask: 'In your own words: what are the four things your project will produce, and what makes "done" checkable?',
          look: ['register', 'policy', 'audit', 'date'],
          model: 'It produces an asset list and risk register, a gap table and policy, and a self-audit with evidence. Done is checkable when each item exists and has a due date.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The project is a small security program for a place you have permission to look at: a household, a club or a tiny business.',
      'Plan it: a charter with scope in and out, an owner and dates; an asset list with its data; and a "done" you can check.',
      'Never put a password or an account number in your files. Describe things; do not copy secrets.',
      'Put four sittings on a real calendar this week, or the project will not happen.',
    ],
    words: [
      { term: 'charter', means: 'a short statement of a project’s scope, goal, owner and dates' },
      { term: 'scope', means: 'what a project covers, and what it leaves out' },
      { term: 'asset list', means: 'a list of what is worth protecting and where it lives' },
      { term: 'deliverable', means: 'a thing a project will produce that you can show' },
    ],
    homework: {
      deed: 'Project step 1: write your charter and asset list',
      how: '1. Choose your place (your household is simplest). 2. Write the charter paragraph: place, goal, owner, scope in and out, deliverables and a date. 3. Make an asset list in a spreadsheet: asset, where it lives, what data it holds, who owns it. Include no passwords. 4. Put your next three sittings on a calendar. 5. Save both files in a folder named for the project.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'cyb303-14',
    title: 'Your Project, Step 2: Build the Register, Gap Table, Policy',
    minutes: 14,
    goals: [
      'Write eight risks about your own place, each with scores and a treatment',
      'Rate the six framework functions for it, with a line of evidence each',
      'Write a one-page policy with firm, checkable rules',
    ],
    steps: [
      {
        say: 'You have a charter and an asset list. Now the doing. This is the longest sitting. Take your time, and write things down as you go.',
        board: {
          title: 'CYB 303 · Lesson 14: Do the work',
          lines: [
            'A register of eight risks',
            'A six-function gap table',
            'A one-page policy',
            'Use what you learned in lessons 5 to 8',
          ],
        },
      },
      { say: 'Start with the register. Look at your asset list, and for each important asset ask: what could go wrong, and how? Eight rows is plenty.' },
      {
        say: 'Write each risk as a sentence: because of this weakness, this threat could harm this asset. That keeps rows specific and avoids double counting.',
        board: {
          title: 'Eight risks, each with',
          lines: [
            'A sentence: because of X, Y could harm Z',
            'Likelihood and impact, 1 to 5, inherent',
            'The control you really have, then residual',
            'Treatment: reduce, transfer, avoid or accept',
            'An owner and a date to act or review',
          ],
        },
      },
      { say: 'Good household risks: a lost phone, a reused password, a phished email, photos only on one drive, an unpatched router, a child’s shared tablet.' },
      { say: 'Score inherent first, with no controls. Then write the control you really have. Then score again. Keep honest: planned controls do not count.' },
      {
        check: {
          ask: 'Your family’s photos exist only on one laptop. You plan to buy a drive next month. What is the residual risk today?',
          replies: ['Low, since a drive is planned', 'The same as inherent, since no backup exists yet', 'Zero', 'Cannot be scored'],
          right: 1,
          why: 'Only controls that really exist change the score. Write the plan and its date beside the row, and rescore when the drive is in use.',
        },
      },
      {
        solve: {
          title: 'The cost of your top risk',
          prompt: 'Your family photos and records are worth about $5,000 to you. A drive failure would lose 80% of them, and you expect it about once every 8 years. What is the ALE, in dollars a year?',
          answer: 500,
          unit: 'dollars a year',
          hints: [
            'SLE is $5,000 × 0.80.',
            'SLE is $4,000. Once in 8 years is 0.125 a year. Multiply.',
          ],
          solution: 'SLE = $5,000 × 0.80 = $4,000. ARO = 1 ÷ 8 = 0.125. ALE = $4,000 × 0.125 = $500 a year. A $100 a year backup service is worth it if it removes most of that.',
          after: 'Even at home, the arithmetic tells you whether a fix is worth its price.',
        },
      },
      {
        say: 'Pick your eight risks with care. Choose from the assets that matter most, and vary the kinds: a device, an account, data, and a person.',
        board: {
          title: 'Where to find your eight risks',
          lines: [
            'Lost or stolen devices',
            'Accounts: reused or phished passwords',
            'Data: no backup, or one copy only',
            'Home network: router, guests, old devices',
            'People: who falls for a scam, who has no plan',
          ],
        },
      },
      {
        check: {
          ask: 'Which risk statement is written the right way?',
          replies: ['Hackers are bad', 'Because the photos exist on one drive, a failure could lose all family photos', 'Security risk number three', 'The password is weak'],
          right: 1,
          why: 'It names a weakness (one copy), a threat (a failure) and an asset (the photos). That makes it scoreable and fixable.',
        },
      },
      { say: 'Now the gap table. Six boxes: Govern, Identify, Protect, Detect, Respond, Recover. In each, list what your place really does, and rate it 0 to 3.' },
      { say: 'Remember the ratings: 1 ad hoc, 2 written, 3 written and checked. Beside each, write one line of evidence, such as a setting you can show.' },
      { say: 'For a household, Govern is simply: who decides and who is told. It is often a zero. A shared note saying who handles what is already a good start.' },
      {
        say: 'The policy is last, and it should be one page. It turns your worst risks into rules your household or club can follow without help.',
        board: {
          title: 'A one-page policy',
          lines: [
            'Purpose: one sentence',
            'Scope: who and what it covers',
            'Five to eight rules, each with "must"',
            'Who is responsible; what happens after a slip',
            'Review: the date it will be read again',
          ],
        },
      },
      {
        code: {
          title: 'Write three of your policy’s rules',
          kind: 'write',
          prompt: 'Write three rules of 40 to 100 words in all for your own place. Each must use "must", be something you could check, and use a number or a yes-or-no test. Add who checks them.',
          starter: 'Everyone should be careful with passwords and backups.',
          tests: [
            { name: 'Between 40 and 100 words', words: [40, 100] },
            { name: 'Uses "must" at least three times', count: '\\bmust\\b', min: 3, flags: 'i' },
            { name: 'Uses a number in the rules', uses: '\\b\\d+\\b', flags: '' },
            { name: 'Says who checks or reviews', uses: '\\b(check|checks|review|reviews|audit|audits|verify|verifies)\\b', flags: 'i' },
            { name: 'No soft words (should, try to, be careful, maybe)', lacks: '\\b(should|try to|maybe|ideally)\\b|be careful', flags: 'i' },
          ],
          hints: [
            'Pick the three biggest risks in your register and write one rule for each, with a number in it.',
            'End with one sentence saying who checks, and how often.',
          ],
          solution: 'Every family device must have a screen lock of at least 6 digits. Every email account must use multi-factor sign-in. Our photos must exist in two places, with one copy off the home network. I will check the lock and backup settings on the first Sunday of every month and write the result in our shared note.',
          review: 'Three firm rules, each testable with a number or yes-or-no, and one named checker.',
          after: 'Those three rules, tested monthly, will do more than any product.',
        },
      },
      { say: 'If a risk is hard to score, write your reasons beside it and move on. A rough score with a reason beats a blank row. You revisit it in step three.' },
      { say: 'Keep every file in the project folder, with the date in its name. By the end of this sitting you should have a register, a gap table and a policy.' },
      {
        explain: {
          ask: 'In your own words: why do you score a risk twice, and why must the second score count only controls that really exist?',
          look: ['inherent', 'residual', 'control', 'exist'],
          model: 'The first score shows the risk with no controls and the second shows what is left. Counting a control that is only planned would hide a real gap.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Write each of eight risks as a sentence, score inherent and residual honestly, and give each a treatment, an owner and a date.',
      'Rate Govern, Identify, Protect, Detect, Respond and Recover from 0 to 3, with a line of evidence for each rating.',
      'A one-page policy has a purpose, scope, firm checkable rules, an owner and a review date.',
      'Even at home, ALE shows whether a fix is worth its price.',
    ],
    words: [
      { term: 'risk statement', means: 'a sentence that names a weakness, a threat and an asset' },
      { term: 'treatment', means: 'the choice for a risk: reduce, transfer, avoid or accept' },
      { term: 'evidence line', means: 'a note beside a rating naming the proof, such as a setting you can show' },
      { term: 'review date', means: 'the date a policy or a decision will be read again' },
    ],
    homework: {
      deed: 'Project step 2: build your register, gap table and policy',
      how: '1. Open your asset list. Write eight risk sentences, each with inherent and residual scores, the control you really have, a treatment and a date. 2. Make the six-function gap table with a 0 to 3 rating and an evidence line for each. 3. Write a one-page policy with a purpose, scope, five to eight "must" rules, who checks, and a review date. 4. Save all three with today’s date in their names.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'cyb303-15',
    title: 'Your Project, Step 3: Self-Audit, Evidence and Fixes',
    minutes: 14,
    goals: [
      'Audit your own policy by testing a sample of your own evidence',
      'Write a fair finding and a fix with an owner and a date',
      'Rescore the register after fixes and compare it with the first scores',
    ],
    steps: [
      {
        say: 'You wrote the program. Now you check that it is real. An honest self-audit is the step that turns a document into something that works.',
        board: {
          title: 'CYB 303 · Lesson 15: Check and improve',
          lines: [
            'Test your own rules against evidence',
            'Write findings, fixes, owners and dates',
            'Fix the top gap, then rescore',
            'Ask someone else to read it',
          ],
        },
      },
      { say: 'Take your policy’s three or four firmest rules. For each, ask: how would I prove it was followed in the last month? Then go and collect that proof.' },
      {
        say: 'Gather evidence as an auditor would: dated, from the device or account itself, and showing the rule working. Never include a secret in it.',
        board: {
          title: 'Evidence for a home program',
          lines: [
            'Screenshot of the setting, with the date visible',
            'Backup history showing the last runs',
            'List of devices with their update status',
            'A note of who was told, and when',
            'Hide passwords, codes and account numbers',
          ],
        },
      },
      { say: 'Do the evidence run in one sitting, with a checklist beside you. Tick each rule as you find proof, and write down the ones where you cannot.' },
      {
        say: 'A short checklist keeps the self-audit honest. For each rule you test, run through the same four questions, and write the answers down.',
        board: {
          title: 'Four questions per rule',
          lines: [
            'What does the rule say, in its own words?',
            'What proof do I have, and what is its date?',
            'Does the proof show the rule working?',
            'Met, partly met, or exception?',
          ],
        },
      },
      { say: 'Be your own tough auditor. If you are not sure a rule was followed, count it as an exception. You will not impress anyone with a perfect score.' },
      {
        check: {
          ask: 'Your policy says every device must update monthly. You find two of five devices behind. How do you record it?',
          replies: ['Hide it, since the policy is yours', 'An exception: 2 of 5 devices (40%) not updated, with the fix and a date', 'A failed audit', 'Change the policy to say "sometimes"'],
          right: 1,
          why: 'State the rule, the facts and the count. Then fix it. Weakening the rule to match the facts defeats the purpose of checking.',
        },
      },
      {
        lab: {
          title: 'Audit a family’s policy',
          at: 1,
          intro: 'Network bench. Anneke has the Morenos’ policy and their evidence folder. Be the auditor, and test three rules.',
          steps: [
            {
              do: 'Rule 1: phones must use a 6-digit lock',
              see: 'Three phones, three screenshots of the lock setting, dated this month. All three pass.',
            },
            {
              do: 'Rule 2: photos must exist in two places',
              see: 'The photo app shows a cloud copy, but the second copy on a drive was last updated eight months ago. That is a gap.',
            },
            {
              do: 'Write the finding for rule 2',
              ask: 'Which wording is a fair finding?',
              replies: ['The family is careless', 'The rule needs two current copies. The drive copy is eight months old', 'Backups are broken'],
              right: 1,
              why: 'A finding states the rule and the facts, with no blame. This one points straight to the fix: update the drive copy.',
            },
            {
              do: 'Rule 3: every email account must use multi-factor sign-in',
              ask: 'Three of four accounts show it on. One old account shows nothing. How do you count it?',
              replies: ['A pass, since most are on', 'An exception: 1 of 4, until a screenshot shows it on', 'Not applicable'],
              right: 1,
              why: 'No evidence means it cannot be counted as met. Fixing it takes five minutes, and the new screenshot closes the finding.',
            },
          ],
          record: 'In your own words: why count a rule as an exception when you cannot show evidence for it?',
          after: 'Three rules tested, two real gaps found, both with small fixes. That is what a good first audit looks like.',
        },
      },
      { say: 'Now write each exception as a finding. The rule, the facts, the count. Then, beside it, the fix, the owner and the date.' },
      { say: 'Write down the date of this audit and the date of the next. A program that is checked once a year, or once a quarter, stays alive.' },
      { say: 'Findings are not failures. Every real program has them, and listing them is what makes it a program. Hiding them is what makes it a story.' },
      { say: 'Fix the cheap ones now. A five-minute fix with a new screenshot closes a finding the same day. Plan the bigger ones, with dates you will keep.' },
      {
        solve: {
          title: 'Your audit result',
          prompt: 'You tested 5 rules in your policy. 3 are fully evidenced, 1 has partial evidence and 1 has none. If only fully evidenced rules count as met, what percentage are met?',
          answer: 60,
          unit: 'percent',
          hints: [
            'Count only the fully evidenced rules: 3.',
            '3 ÷ 5 = 0.6. Turn it into a percent.',
          ],
          solution: '3 of 5 rules are fully evidenced: 3 ÷ 5 = 0.6, so 60% are met. The partial and the missing one are the findings to fix.',
          after: 'Sixty percent, honestly earned, is a better starting point than a made-up hundred.',
        },
      },
      {
        say: 'After the fixes, go back to the register. Rescore each risk you changed, with the new control counted. Put the old and new scores side by side.',
        board: {
          title: 'Before and after',
          lines: [
            'Keep the first residual score in its own column',
            'Add the new score after the fix, with the date',
            'Sum or average the scores for a single view',
            'Note what moved and why',
            'Pick the next top risk for next month',
          ],
        },
      },
      { say: 'Then get one outside reader. Give your policy to a family member or friend and ask: could you follow this without my help? Fix what they trip over.' },
      {
        check: {
          ask: 'After fixing two gaps, your risk scores drop from a total of 96 to 72. What is the change?',
          replies: ['A 24% drop', 'A 25% drop', 'A 33% drop', 'A 75% drop'],
          right: 1,
          why: '96 − 72 = 24, and 24 ÷ 96 = 0.25, so 25%. The drop is measured against where you started, which is 96.',
        },
      },
      {
        note: {
          prompt: 'Write your own audit result in one sentence: how many rules you tested, how many were met, and your top fix.',
          example: 'I tested 5 rules, 3 are met, and my first fix is updating the photo backup.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Audit your own program: collect dated evidence from the device or account for each rule, and hide any secrets.',
      'Count a rule with no evidence as an exception. State the rule, the facts and the count, then a fix with an owner and a date.',
      'Fix the cheap gaps now, plan the larger ones, and rescore the register with the new controls counted.',
      'Ask an outside reader to follow your policy without help. What they trip over is what to fix.',
    ],
    words: [
      { term: 'self-audit', means: 'checking your own program against your own rules, using evidence' },
      { term: 'evidence folder', means: 'a folder of dated proof that your controls work, with no secrets in it' },
      { term: 'finding', means: 'a stated gap between a rule and what the evidence shows' },
      { term: 'rescore', means: 'scoring a risk again after a control or a fix is in place' },
    ],
    homework: {
      deed: 'Project step 3: audit your program and fix the top gaps',
      how: '1. Pick four rules from your policy. For each, collect dated evidence (screenshots with no passwords or codes). 2. Mark each rule met, partial or exception, and write the exception rate. 3. Write each exception as a finding with a fix, owner and date. 4. Do the quick fixes today, take a new screenshot of each. 5. Rescore your register and give it to one person to read.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'cyb303-16',
    title: 'Your Project, Step 4: Show It and Name It on a Résumé',
    minutes: 13,
    goals: [
      'Put the project on one summary page that a stranger can follow',
      'Write résumé bullets with action, number and result, and tell the story in an interview',
      'Name the next steps for learning in governance, risk and compliance',
    ],
    steps: [
      {
        say: 'You have a plan, a program and an audit. The last step many people skip: make it easy for others to see what you did and why it matters.',
        board: {
          title: 'CYB 303 · Lesson 16: Finish and show it',
          lines: [
            'A one-page summary',
            'Résumé bullets with numbers',
            'Telling the story in an interview',
            'What to learn next',
          ],
        },
      },
      { say: 'Start with the summary page. A hiring manager gives it two minutes, so put the answer first: what you built, for whom, and what changed.' },
      {
        say: 'One page, five parts. Keep the language plain. Someone who has never heard of a risk register should still understand what you did.',
        board: {
          title: 'The one-page summary',
          lines: [
            'The project in a sentence, with its scope',
            'What you found: top risks and gap ratings',
            'What you did: policy, controls, fixes',
            'The result: scores before and after, audit rate',
            'What you will do next',
          ],
        },
      },
      { say: 'Numbers carry weight. "Cut total risk score from 96 to 72" says more than "improved security". If you have numbers, put them first.' },
      { say: 'Be careful with privacy. Use first names or "my household", leave out addresses, and show only what you are happy for a stranger to read.' },
      {
        check: {
          ask: 'Which line is best for a project summary?',
          replies: ['I made my home very secure', 'Built a household security program: 8 risks scored, 5 rules audited, risk down 25%', 'Learned a lot about security', 'Helped my family with computers'],
          right: 1,
          why: 'It states what, how much, and the result with numbers. The others are true but give a reader nothing to check or remember.',
        },
      },
      {
        say: 'For a résumé, each bullet is one line: an action verb, what you did, and a number or result. Aim for two or three bullets about this project.',
        board: {
          title: 'A strong résumé bullet',
          lines: [
            'Start with a verb: built, scored, audited, wrote',
            'Say what and how many',
            'End with the result',
            'Example: Audited 5 household security rules; closed 2 gaps',
            'Never claim what you did not do',
          ],
        },
      },
      { say: 'Be honest about its size. It is a personal project, and you should call it one. A real small program, honestly described, still shows judgment.' },
      {
        code: {
          title: 'Write two résumé bullets',
          kind: 'write',
          prompt: 'Write two résumé bullets (about 30 to 70 words in all) about your project. Each starts with an action verb and includes a number. Say it was a personal project, and do not exaggerate.',
          starter: 'Responsible for all security at home. Made everything very secure.',
          tests: [
            { name: 'Between 30 and 70 words', words: [30, 70] },
            { name: 'Two bullets (two paragraphs or lines)', uses: '\\n', flags: '' },
            { name: 'Uses an action verb (built, scored, audited, wrote, drafted, mapped, created)', uses: '\\b(built|scored|audited|wrote|drafted|mapped|created|designed|tested|reduced)\\b', flags: 'i' },
            { name: 'Includes at least two numbers', count: '\\d+', min: 2 },
            { name: 'Says it was a personal or household project', uses: 'personal|household|home|family|club', flags: 'i' },
            { name: 'No exaggeration (very secure, expert, world-class, fully secure)', lacks: 'very secure|expert|world-?class|fully secure|completely secure|responsible for all', flags: 'i' },
          ],
          hints: [
            'Start each line with a verb such as built or audited, then say what and how many.',
            'Put two numbers in, for example the risks scored and a percentage, and mention that it was a household project.',
          ],
          solution: 'Built a personal security program for my household, scoring 8 risks and mapping controls to the six NIST CSF functions.\nAudited 5 home security rules against dated evidence, closed 2 gaps, and cut my total risk score by 25%.',
          review: 'Each bullet has an action verb, a number and a result, and is honest about being a personal project.',
          after: 'Those two lines are true, checkable and specific. Employers read hundreds of vaguer ones.',
        },
      },
      {
        say: 'In an interview, tell it as a short story. Interviewers like a clear pattern, and this one fits any project you ever do.',
        board: {
          title: 'The story in four beats',
          lines: [
            'Situation: the place and what was at stake',
            'Task: what you set out to do',
            'Action: what you did, with one detail',
            'Result: the numbers, and what you learned',
          ],
        },
      },
      { say: 'Keep the portfolio folder tidy and dated. A year from now you will want to reuse it, and so will the next person you help.' },
      { say: 'Prepare one more thing: a lesson you learned. For example, the asset list showed forgotten devices, or a "done" rule had no evidence.' },
      { say: 'Next, learning. Entry credentials include CompTIA Security+ and ISC2’s Certified in Cybersecurity. Governance often leads to ISACA’s CISA and CISM.' },
      { say: 'Those later ones ask for work experience. Meanwhile read the NIST CSF 2.0 pages, and offer to help a small group write a policy.' },
      {
        check: {
          ask: 'Asked about your project in an interview, which answer is best?',
          replies: ['It was easy', 'Scored eight risks, audited five rules, fixed two gaps. Risk fell 25%', 'I cannot share details', 'I read about it'],
          right: 1,
          why: 'It tells the story with a result and shows judgment: you found problems in your own work and fixed them. Specific numbers make it believable.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how will you tell your project’s story in an interview, in four beats?',
          look: ['situation', 'task', 'action', 'result'],
          model: 'Situation: my household’s security. Task: build a small program. Action: score risks, write a policy and audit it. Result: total risk fell by a quarter, and I learned that evidence is what makes a rule real.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Put the project on one page: what you built, what you found, what you did, the result in numbers, and what is next.',
      'A résumé bullet starts with an action verb, says what and how many, and ends with a result. Call a personal project a personal project.',
      'Tell the story in four beats: situation, task, action, result, plus one lesson you learned.',
      'Keep learning: CompTIA Security+ or ISC2 Certified in Cybersecurity first; CISA and CISM come after work experience.',
    ],
    words: [
      { term: 'summary page', means: 'a one-page account of a project: what, findings, actions, results and next steps' },
      { term: 'action verb', means: 'a verb such as built, audited or wrote that starts a résumé bullet' },
      { term: 'portfolio', means: 'a collection of your work that you can show to others' },
      { term: 'behavioral story', means: 'a short answer in four beats: situation, task, action, result' },
      { term: 'Security+', means: 'an entry-level security certification from CompTIA' },
      { term: 'CISA', means: 'ISACA’s Certified Information Systems Auditor credential, which asks for work experience' },
    ],
    homework: {
      deed: 'Project step 4: finish your summary page and résumé bullets',
      how: '1. Write the one-page summary: the project and scope, top risks, what you did, the result in numbers, next steps. Leave out private details. 2. Write two résumé bullets with a verb and a number each, and say it was a personal project. 3. Say your four-beat story aloud once while recording it on your phone, and listen back. 4. Save the summary, the bullets and your register in one portfolio folder. 5. Show it to one person.',
      link: 'https://www.nist.gov/cyberframework',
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
  {
    ask: 'A laptop theft risk scores likelihood 4, impact 4 with no controls. After full-disk encryption, impact falls to 1. What is the residual score, and what did the control lower?',
    replies: ['4, and it lowered impact', '8, and it lowered likelihood', '16, as nothing changed', '1, and it lowered both'],
    right: 0,
    why: 'Encryption does not stop theft but stops reading the data, so impact falls from 4 to 1 and likelihood stays 4. The residual is 4 × 1 = 4.',
  },
  {
    ask: 'A manager plans to buy insurance next month. The register still shows a high ransomware risk. What do you score today?',
    replies: ['Lower the impact now, since insurance is planned', 'Score zero until the policy is signed', 'Score as today, with the plan and its date noted', 'Remove the row until then'],
    right: 2,
    why: 'Only controls that really exist change the score. Keep the plan and date beside the row, and rescore when the policy is in place.',
  },
  {
    ask: 'A control costs $2,500 a year and cuts the ALE from $9,000 to $5,000. A second costs $1,000 and cuts it to $7,000. Which gives more net yearly benefit?',
    replies: ['The first, net $1,500', 'The second, net $1,000', 'They tie', 'The second, since it costs less'],
    right: 0,
    why: 'First: drop $4,000 − cost $2,500 = $1,500. Second: drop $2,000 − cost $1,000 = $1,000. Compare net benefit, not the price.',
  },
  {
    ask: 'A studio backs up laptops only when someone remembers. Nothing is written down and no one checks. On the 0 to 3 maturity scale this is…',
    replies: ['3', '2', '0', '1'],
    right: 3,
    why: 'It happens, but only by habit: it is ad hoc, which is a 1. A 2 needs a written step, and a 3 needs a written step that someone checks.',
  },
  {
    ask: 'A team has 35 of the 56 CIS IG1 safeguards in place and working. What percentage of the list is covered?',
    replies: ['35%', '56%', '62.5%', '80%'],
    right: 2,
    why: 'Divide by the size of the list: 35 ÷ 56 = 0.625, which is 62.5%. Dividing by 100 would mix up the count and the list.',
  },
  {
    ask: 'A company becomes aware of a personal data breach on Friday at 5 PM. By GDPR’s 72-hour rule, the notice to the regulator falls due on…',
    replies: ['Monday at 9 AM', 'Wednesday at 5 PM', 'Monday at 5 PM', 'The following Friday'],
    right: 2,
    why: '72 hours is exactly three days, and weekends count. Friday 5 PM plus three days is Monday 5 PM.',
  },
  {
    ask: 'A policy says "Passwords should be strong and changed sometimes." Why can an auditor not test it?',
    replies: ['It is too long', 'It has no firm word, number or yes-or-no test', 'Policies cannot be audited', 'It names no manager'],
    right: 1,
    why: '"Should", "strong" and "sometimes" give nothing to measure. A rule such as "must be at least 12 characters" can be checked.',
  },
  {
    ask: 'An auditor samples 20 accounts and finds 3 created before approval. A fair finding states the rule, the facts and…',
    replies: ['A verdict on the manager’s character', 'That 3 of 20 (15%) were exceptions, with no blame', 'That the policy is useless', 'Nothing more, as 3 is small'],
    right: 1,
    why: 'A finding gives the rule, the facts and the count: 3 ÷ 20 = 15%. It does not blame anyone, and it points to the fix.',
  },
  {
    ask: 'A customer’s questionnaire asks if you test your backups. You do so only now and then. The best honest answer is…',
    replies: ['Yes, regularly', 'Not applicable', 'No', 'Not on a schedule yet; a quarterly test starts next month'],
    right: 3,
    why: 'Say what is true today and what you will do, with a date. A round "yes" can later be called false, and a bare "no" leaves out the plan.',
  },
  {
    ask: 'Auditors ask for proof that access was reviewed last quarter. Nobody did it, but a teammate offers to date this month’s review last quarter. You should…',
    replies: ['Agree, since it helps the audit', 'Send the real review with its real date and note the control began this month', 'Delete the request', 'Say the review happened but is lost'],
    right: 1,
    why: 'Changing a record’s date is falsifying evidence. An honest late start is a finding you can fix, and falsified evidence can end an audit and a career.',
  },
];
