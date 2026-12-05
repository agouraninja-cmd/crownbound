// LAW 301 — Civil Procedure. Professor Araceli Zamudio, the Moot Court at
// Gavelrock (stations: 0 the bench, 1 the witness stand, 2 the jury box; Odessa
// the clerk, Dutch the bailiff, Walt the witness). The rules of a civil lawsuit,
// mostly the Federal Rules of Civil Procedure: the right court, pleadings,
// discovery, and ending the case. American law as it is today; where states
// differ the lesson says so. The running case is Ortiz v. Fastlane Delivery: a
// van, a red light on Mill Street, and Walt, who saw it. The shape of a lesson
// is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'law301-1',
    title: 'The right court: jurisdiction and venue',
    minutes: 13,
    goals: [
      'Decide whether a civil case can be heard in federal court',
      'Explain personal jurisdiction in your own words',
      'Tell venue apart from the other two gates',
    ],
    steps: [
      {
        say: 'Welcome to Civil Procedure. Before a court can decide who is right, it has to be the right court. That is today’s whole lesson.',
        board: {
          title: 'LAW 301 · Lesson 1: The Right Court',
          lines: [
            'Three gates, in this order:',
            '1. Subject-matter jurisdiction: this KIND of case?',
            '2. Personal jurisdiction: power over THIS defendant?',
            '3. Venue: which courthouse in the system?',
          ],
        },
      },
      { say: 'Our case all semester: a Fastlane delivery van ran a red light on Mill Street and hurt Maria Ortiz. Walt, over there, saw it. Where can she sue?' },
      { say: 'Gate one: subject-matter jurisdiction, a court’s power over a kind of case. State courts hear almost anything. Federal courts have limited power.' },
      {
        say: 'Two main doors lead into federal court. Congress wrote them down in 28 U.S.C. sections 1331 and 1332.',
        board: {
          title: 'The two main doors',
          lines: [
            'Federal question: the claim arises under federal law',
            'Diversity: every plaintiff is from a different state',
            '  than every defendant (complete diversity), AND',
            '  more than $75,000 is at stake',
          ],
        },
      },
      { say: 'Maria sues for negligence under Ohio law. That is a state-law claim, so there is no federal question. Her only way in is diversity.' },
      {
        say: 'Citizenship counts, not just address. A person is a citizen where she is domiciled: where she lives and means to stay. A corporation has two homes.',
        board: {
          title: 'Whose state is it?',
          lines: [
            'Person: the state of her domicile',
            'Corporation: where it is incorporated',
            '  AND where its headquarters is (the “nerve center”)',
            'Complete diversity: no plaintiff shares a state',
            '  with ANY defendant',
          ],
        },
      },
      { say: 'Fastlane is incorporated in Delaware and run from Columbus, Ohio: a citizen of both. Maria is an Ohioan. Same state, no diversity.' },
      { say: 'So Maria sues in an Ohio state court. Most states copied the Federal Rules, so we will use them as our map for the rest of this class.' },
      {
        check: {
          ask: 'A Florida plaintiff sues a New York driver and a Florida repair shop together, for $200,000, on a state-law claim. Is there diversity?',
          replies: [
            'Yes: the plaintiff differs from the driver',
            'No: the Florida shop shares her state, so diversity is not complete',
            'No: $200,000 is too little',
            'Yes: more than $75,000 is at stake',
          ],
          right: 1,
          why: 'Diversity must be complete. One defendant from the plaintiff’s own state ruins it, however large the claim.',
        },
      },
      { say: 'It must be MORE than $75,000, not exactly that. The court takes the plaintiff’s good-faith number unless she legally cannot recover more.' },
      { say: 'Parties cannot agree to subject-matter jurisdiction, and a court can notice its absence at any time, even on appeal. Silence does not fix it.' },
      { say: 'One more move. If a plaintiff sues in state court on a case federal court could hear, a defendant may usually remove it within 30 days of service.' },
      {
        say: 'Gate two: personal jurisdiction, the court’s power over the defendant. It comes in two kinds.',
        board: {
          title: 'Personal jurisdiction',
          lines: [
            'General: the defendant is “at home” in the state',
            '  (a person’s domicile; a company’s home states)',
            'Specific: the claim arises from the defendant’s own',
            '  contacts with the state (International Shoe, 1945)',
            'Contacts must be purposeful, and the suit fair',
          ],
        },
      },
      {
        check: {
          ask: 'A Michigan driver for Fastlane crashes into Maria in Ohio. She sues him in Ohio. Does an Ohio court have personal jurisdiction?',
          replies: [
            'No: he lives in Michigan, so only Michigan can sue him',
            'Only if he agrees to it',
            'Yes: his driving in Ohio is the contact, and the claim arises from it',
            'No: a driver is never subject to another state’s courts',
          ],
          right: 2,
          why: 'Specific jurisdiction: he acted in Ohio on purpose, and the claim comes from that act. Where he lives does not limit where he can be sued for what he did.',
        },
      },
      { say: 'Personal jurisdiction is the defendant’s right, so it can be waived. Leave it out of your first response (Rule 12(h)) and it is gone.' },
      {
        say: 'Gate three: venue. Which courthouse, once the court has power. Federal venue is in 28 U.S.C. section 1391.',
        board: {
          title: 'Venue (federal)',
          lines: [
            'Proper where any defendant lives (if all live in one state)',
            'Or where a substantial part of the events happened',
            'Wrong venue: dismissed or transferred (§ 1406)',
            'Convenience transfer is separate (§ 1404)',
          ],
        },
      },
      { say: 'Venue is waived like personal jurisdiction if you don’t object. And the cure for wrong venue is usually a move, not a loss: a transfer.' },
      {
        check: {
          ask: 'Two years into a federal case, everyone realizes the court never had subject-matter jurisdiction. What happens?',
          replies: [
            'The court must dismiss: the parties could not waive it',
            'Nothing: waiting two years waived it',
            'It is fixed if both sides sign a consent',
            'Only the defendant may raise it now',
          ],
          right: 0,
          why: 'The Constitution and Congress limit federal courts, and no party can enlarge that power. Even a late discovery ends the case there.',
        },
      },
      {
        lab: {
          title: 'The judge’s three gates',
          at: 0,
          intro: 'Come up to the bench. Odessa has three motions, and each stops a case at a different gate. You tell her which.',
          steps: [
            {
              do: 'Open the first motion',
              ask: 'A Georgia plaintiff sues a Georgia defendant in federal court for $500,000 on a state contract. Which gate stops it?',
              replies: [
                'Subject-matter jurisdiction: no diversity, no federal question',
                'Personal jurisdiction',
                'Venue',
              ],
              right: 0,
              why: 'Same state on both sides and no federal law: the federal court has no power over this kind of case, whatever the money.',
            },
            {
              do: 'Open the second motion',
              ask: 'An Arizona supplier, with no dealings in Vermont, is sued in Vermont over a sale made in Arizona. Which gate?',
              replies: [
                'Subject-matter jurisdiction',
                'Personal jurisdiction',
                'Venue',
              ],
              right: 1,
              why: 'It has no contacts with Vermont and the claim does not arise from any. Vermont’s courts have no power over that defendant.',
            },
            {
              do: 'Open the third motion',
              ask: 'The court has power over case and defendant, but it sits in a district where nobody lives and nothing happened. Which gate?',
              replies: [
                'Subject-matter jurisdiction',
                'Personal jurisdiction',
                'Venue',
              ],
              right: 2,
              why: 'Power is not the issue: this is the wrong courthouse. The usual cure is a transfer to a proper district.',
            },
            {
              do: 'Hand the motions back',
              see: 'Odessa stamps each with the date and time. “Three gates, three cures,” she says. “Wrong kind of case can’t be waived. The other two can.”',
            },
          ],
          record: 'In your own words: how do the three gates differ?',
          after: 'Run those three gates on every case you read. A great claim in the wrong court is still a lost day.',
        },
      },
      {
        solve: {
          title: 'Which cases fit diversity?',
          prompt: 'Six state-law cases, plaintiff v. defendant. How many can be filed in federal court on diversity? (a) OH v. a corporation incorporated in DE, headquartered in OH, $90,000. (b) TX v. OR, $60,000. (c) TX v. OR and TX, $200,000. (d) TX v. a corporation incorporated in NV, headquartered in OR, $75,001. (e) CA v. NY, $75,000. (f) GA v. ME, $120,000.',
          answer: 2,
          hints: [
            'Check two things for each: is every defendant from a different state than the plaintiff, and is the amount MORE than $75,000?',
            '(a) shares Ohio. (b) is too small. (c) has a Texas defendant. (e) is exactly $75,000. That leaves (d) and (f).',
          ],
          solution: '(a) Ohio on both sides: no. (b) $60,000: too small. (c) a Texas defendant: not complete. (d) TX v. NV and OR, over $75,000: yes. (e) exactly $75,000 is not more: no. (f) GA v. ME, $120,000: yes. Two.',
          after: 'Complete diversity and the amount, every time. A lawyer checks both before drafting a word.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: why can a defendant waive personal jurisdiction but not subject-matter jurisdiction?',
          look: ['power', 'court', 'waive', 'consent', 'defendant'],
          model: 'Personal jurisdiction protects the defendant, so he can give it up by staying silent or consenting. Subject-matter jurisdiction limits what a court can do at all, so no party can add to it.',
        },
      },
      { say: 'That is the first week of every civil procedure course: right court, right defendant, right courthouse. Next, how the case actually begins.' },
    ],
    recap: [
      'Three gates: subject-matter jurisdiction, personal jurisdiction, and venue. A case must pass all three.',
      'Federal court needs a federal question, or complete diversity and over $75,000. A corporation is a citizen of where it is incorporated and based.',
      'Personal jurisdiction asks about the defendant’s purposeful contacts. Subject-matter jurisdiction can never be waived; the other two gates can.',
    ],
    words: [
      { term: 'subject-matter jurisdiction', means: 'a court’s power to hear a particular kind of case' },
      { term: 'personal jurisdiction', means: 'a court’s power over a particular defendant' },
      { term: 'diversity', means: 'plaintiffs and defendants are citizens of different states, with more than $75,000 at stake' },
      { term: 'federal question', means: 'a claim that arises under federal law' },
      { term: 'venue', means: 'the proper courthouse or district for a case' },
      { term: 'removal', means: 'a defendant’s move of a case from state to federal court' },
      { term: 'domicile', means: 'the place a person lives and intends to stay' },
    ],
    homework: {
      deed: 'Find the jurisdiction and venue paragraphs in a real federal complaint',
      how: 'On CourtListener, search for a recent civil complaint in federal court (try “negligence complaint”). On its first pages find three things: the court’s name, the paragraph that says why the court has jurisdiction, and the one that says why venue is proper. Copy them into your notebook.',
      link: 'https://www.courtlistener.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'law301-2',
    title: 'Pleadings: the complaint, service and the answer',
    minutes: 14,
    goals: [
      'Plead facts in a complaint, not just conclusions',
      'Name the ways to serve a defendant and count the answer’s deadline',
      'Respond to a complaint by admitting, denying or pleading a defense',
    ],
    steps: [
      {
        say: 'Last time we found the right court. Now the case begins, on paper. The papers a case starts with are called pleadings.',
        board: {
          title: 'Lesson 2: Pleadings',
          lines: [
            '1. The complaint is filed with the clerk',
            '2. The summons and complaint are SERVED',
            '3. The defendant files an answer',
            'Every step has a rule, and a clock',
          ],
        },
      },
      { say: 'A suit starts when the plaintiff files a complaint with the court (Rule 3). The clerk, Odessa here, issues a summons: the court’s order to respond.' },
      {
        say: 'The complaint must be short and plain. Rule 8(a) asks for three things.',
        board: {
          title: 'Rule 8(a): what a complaint holds',
          lines: [
            '1. Why the court has jurisdiction',
            '2. A short, plain statement of the claim',
            '   showing she is entitled to relief',
            '3. A demand for relief: what she wants',
          ],
        },
      },
      { say: 'The claim must be plausible. Since Twombly and Iqbal, a complaint needs facts that make liability believable, not labels. Number each paragraph.' },
      {
        check: {
          ask: 'Which sentence belongs in Maria’s complaint as a FACT, not a conclusion?',
          replies: [
            'Fastlane’s driver was reckless and is liable',
            'Maria deserves compensation',
            'On May 4, the van ran the red light at Mill and Oak and hit Maria’s car',
            'The defendant acted negligently',
          ],
          right: 2,
          why: 'It says who did what, where and when, so a judge can picture a breach of care. The others are labels with no facts behind them.',
        },
      },
      { say: 'Rule 11 backs this up. By signing, a lawyer certifies the facts have support and the legal claims are not frivolous. Sanctions can follow.' },
      { say: 'There is mercy in Rule 11: the other side must wait 21 days after serving a sanctions motion before filing it, so a bad paper can be withdrawn.' },
      {
        say: 'Next, service of process: a defendant must be formally told. A non-party at least 18 does it, and the plaintiff has 90 days after filing.',
        board: {
          title: 'Serving a person (Rule 4)',
          lines: [
            'Personal delivery to the defendant, or',
            'At his home, with a person of suitable age',
            '  and discretion who LIVES there, or',
            'To an agent authorized to receive it, or',
            'By a method your state allows',
          ],
        },
      },
      { say: 'A company is served through an officer or agent. Miss the 90 days without good cause and the case can be dismissed without prejudice.' },
      { say: 'Many suits skip the process server. Under Rule 4(d), the plaintiff asks the defendant to waive formal service, and he gets more time.' },
      {
        check: {
          ask: 'A process server leaves the papers at Dale’s home with his 25-year-old roommate, who lives there. Is this good service?',
          replies: [
            'No: only Dale personally can be served',
            'Yes: a resident of suitable age and discretion at his home qualifies',
            'No: service must be by mail',
            'Yes, but only if the roommate signs a receipt',
          ],
          right: 1,
          why: 'Rule 4(e) allows leaving the papers at the defendant’s dwelling with someone of suitable age and discretion who lives there. A signed receipt is not required.',
        },
      },
      {
        say: 'The clock now runs on the defendant. An answer is due 21 days after service. If service was waived, 60 days after the request was sent.',
        board: {
          title: 'Counting days (Rule 6)',
          lines: [
            'Do not count the day of service',
            'Then count EVERY day, weekends too',
            'Count the last day; but if it is a Saturday,',
            '  Sunday or holiday, run to the next weekday',
          ],
        },
      },
      {
        say: 'An answer goes paragraph by paragraph: admit, deny, or say you lack knowledge, which counts as a denial. Silence admits.',
        board: {
          title: 'The answer (Rules 8 and 13)',
          lines: [
            'Admit, deny, or lack knowledge: every paragraph',
            'Admit what is true; deny only the rest',
            'Affirmative defenses go IN the answer',
            '  (limitations, contributory negligence, release…)',
            'A related counterclaim must be raised now',
          ],
        },
      },
      { say: 'An affirmative defense says: even if that’s true, I still win. Plead it or lose it. A compulsory counterclaim, from the same events, is the same.' },
      { say: 'And if a defendant ignores the summons, the clerk enters a default, then a judgment. A court can undo a default for good cause. Do not count on that.' },
      {
        lab: {
          title: 'Answering Maria’s complaint',
          at: 0,
          intro: 'Come up to the bench. Odessa has Maria’s complaint. You are Fastlane’s lawyer: answer it, paragraph by paragraph.',
          steps: [
            {
              do: 'Read paragraph 1',
              ask: '“Maria Ortiz lives in Franklin County, Ohio.” Your client has no idea. Best response?',
              replies: [
                'Admit it',
                'Deny it',
                'Say you lack knowledge to form a belief; that counts as a denial',
              ],
              right: 2,
              why: 'Rule 8(b)(5) lets a party who truly lacks information say so. Admitting a fact you don’t know, or denying it, would be dishonest.',
            },
            {
              do: 'Read paragraph 2',
              ask: '“On May 4, Fastlane’s van, driven by Dale, ran the red light on Mill Street.” The records show the date and driver; the light is disputed. Response?',
              replies: [
                'Deny the whole paragraph',
                'Admit the date, driver and place; deny it ran a red light',
                'Stay silent to keep options open',
              ],
              right: 1,
              why: 'Rule 8(b)(4): admit the part that is true and deny the rest. A blanket denial of a true fact is the kind of thing Rule 11 punishes.',
            },
            {
              do: 'Skip paragraph 3 by mistake',
              ask: 'Paragraph 3 says, “Dale was working for Fastlane.” You forget to answer it. What is the effect?',
              replies: [
                'Nothing; it is ignored',
                'The paragraph is treated as admitted',
                'The case is dismissed',
              ],
              right: 1,
              why: 'Under Rule 8(b)(6), an allegation not denied is admitted. Fastlane would be bound to that fact for the whole case.',
            },
            {
              do: 'Add the defense',
              ask: 'Fastlane says Maria was looking at her phone. Where does that go?',
              replies: [
                'In the answer, as an affirmative defense',
                'Nowhere, until trial',
                'In a separate lawsuit',
              ],
              right: 0,
              why: 'Contributory (or comparative) negligence is named in Rule 8(c) as an affirmative defense. It belongs in the answer, or it may be lost.',
            },
            {
              do: 'File the answer',
              see: 'Odessa stamps it with the date and the time. “Twenty-one days is twenty-one days,” she says. “I stamp the minute the clock stopped.”',
            },
          ],
          record: 'In your own words: what are your three choices for each paragraph?',
          after: 'Admit what is true, deny what is not, and plead the defenses. The answer sets the issues for the whole case.',
        },
      },
      {
        solve: {
          title: 'When is the answer due?',
          prompt: 'On Monday, January 5, 2026, Maria’s lawyer mails Dale a request to waive service. Dale signs the waiver and returns it. His answer is then due 60 days after the request was sent. What day of March is that?',
          answer: 6,
          unit: 'March',
          accept: ['March 6', 'Mar 6', 'March 6, 2026'],
          hints: [
            'Don’t use 21 days: waiver gives 60. Count from January 5; the day of the event isn’t counted.',
            'January 5 plus 26 days is January 31. February 2026 has 28 days, so 54 days takes you to February 28. Six more.',
          ],
          solution: 'Jan 5 + 26 = Jan 31. Plus 28 = Feb 28 (54 days). Six more days: March 6. That is a Friday, so no weekend rule applies.',
          after: 'A waiver buys time. A 21-day count from the same date would have been January 26: thirty-nine days off.',
        },
      },
      {
        code: {
          title: 'Plead the facts',
          kind: 'write',
          prompt: 'Write Maria’s first three numbered paragraphs, each its own paragraph, then a one-sentence demand. Facts: May 4, 2025; Mill Street and Oak Avenue; Fastlane van driven by Dale Pruitt; he ran a red light and hit her car; her wrist broke; medical bills $12,400.',
          starter: '1. The defendant was negligent and owes me money.',
          tests: [
            { name: 'Numbered paragraph 1', uses: '^\\s*1\\.', flags: 'm' },
            { name: 'Numbered paragraph 2', uses: '^\\s*2\\.', flags: 'm' },
            { name: 'Numbered paragraph 3', uses: '^\\s*3\\.', flags: 'm' },
            { name: 'States the date', uses: 'May 4, 2025' },
            { name: 'States the place', uses: 'Mill Street' },
            { name: 'States the red light', uses: 'red light' },
            { name: 'States the injury and the cost', uses: 'wrist[\\s\\S]*12,400|12,400[\\s\\S]*wrist' },
            { name: 'Ends with a demand for relief', uses: '(demands?|requests?|seeks?|asks?)[^.]*(judgment|damages|compensation)', flags: 'i' },
            { name: '60 to 170 words', words: [60, 170] },
          ],
          hints: [
            'Put one set of facts in each paragraph: who the parties are, what happened, what harm followed.',
            '1. Plaintiff Maria Ortiz lives in Ohio. 2. On May 4, 2025, at Mill Street and Oak Avenue, a Fastlane van driven by Dale Pruitt ran a red light and … 3. Her wrist … $12,400.',
          ],
          solution: '1. Plaintiff Maria Ortiz is a resident of Franklin County, Ohio. Defendant Fastlane Delivery employs Dale Pruitt as a driver.\n\n2. On May 4, 2025, at the intersection of Mill Street and Oak Avenue, a Fastlane van driven by Dale Pruitt entered the intersection against a red light and struck Plaintiff’s car.\n\n3. The collision broke Plaintiff’s wrist. Her medical bills so far are $12,400.\n\nPlaintiff demands judgment against Defendant for damages in an amount that fully compensates her.',
          review: 'A good complaint pleads who, what, when and where, in plain numbered paragraphs. It states the red light as an event, not as “negligence,” and it names the injury and the cost. The demand says what she wants.',
          after: 'That is plausible: a judge can see the collision. Facts first; the label “negligence” comes after.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write a one-line rule of thumb for each: complaint, service, answer. What must each do?',
          example: 'Complaint: facts, not labels. Service: formal, on time. Answer: respond to every paragraph, plead defenses.',
        },
      },
      { say: 'Good. Every pleading is a promise to the court and a notice to the other side. Next: the stage of a lawsuit where most of the work happens.' },
    ],
    recap: [
      'A complaint states jurisdiction, a plausible claim in facts rather than labels, and the relief sought. The lawyer’s signature carries Rule 11 duties.',
      'A non-party must serve the defendant, or someone allowed to receive service, within 90 days of filing. Waiving service buys the defendant time.',
      'An answer is due 21 days after service (60 if waived). It admits, denies or claims no knowledge of each paragraph, and pleads defenses.',
    ],
    words: [
      { term: 'complaint', means: 'the paper that starts a lawsuit by stating the claim and what the plaintiff wants' },
      { term: 'summons', means: 'the court’s order telling a defendant to respond to a lawsuit' },
      { term: 'service of process', means: 'formally delivering the summons and complaint to the defendant' },
      { term: 'answer', means: 'the defendant’s written response to the complaint' },
      { term: 'affirmative defense', means: 'a reason the defendant wins even if the plaintiff’s facts are true' },
      { term: 'counterclaim', means: 'a claim the defendant makes against the plaintiff in the same case' },
      { term: 'default', means: 'a party’s loss for failing to respond in time' },
    ],
    homework: {
      deed: 'Mark up a real complaint: facts, conclusions, and the demand',
      how: 'Find a short civil complaint from a federal court on CourtListener. With two colors of highlighter or two fonts, mark sentences that state facts and sentences that only state conclusions. Then find the demand for relief and write down what the plaintiff asked for. Twenty minutes.',
      link: 'https://www.courtlistener.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'law301-3',
    title: 'Discovery: getting the facts from the other side',
    minutes: 14,
    goals: [
      'Say what is discoverable and what is protected',
      'Choose the right discovery tool for a need',
      'Explain what happens when a party hides, loses or ignores evidence',
    ],
    steps: [
      {
        say: 'Trials used to be won by ambush. Now the rules make both sides show their cards first. That is discovery, and it is most of the work in a civil case.',
        board: {
          title: 'Lesson 3: Discovery',
          lines: [
            'Scope: any nonprivileged matter relevant to a claim',
            '  or defense, and proportional to the case',
            'It need not be admissible to be discoverable',
            'Why? So trials turn on facts, not surprise',
          ],
        },
      },
      { say: 'Proportional is the key word. A court weighs the stakes, the money, who holds the information, and whether the burden beats the likely benefit.' },
      { say: 'It starts with a meeting, Rule 26(f). Each side then hands over the basics unasked: witnesses, documents, damages and insurance.' },
      {
        say: 'Then come the tools. Each has its own rule and its own best use.',
        board: {
          title: 'The tools of discovery',
          lines: [
            'Interrogatories (R. 33): written questions, under oath',
            'Document requests (R. 34): papers, emails, data',
            'Admissions (R. 36): admit or deny a stated fact',
            'Depositions (R. 30): live questions, under oath',
            'Exams (R. 35): physical or mental, by court order',
          ],
        },
      },
      { say: 'Interrogatories: 25 at most, subparts included. Answers come in writing, under oath, in 30 days. Good for names, dates and who knows what.' },
      { say: 'Document requests reach papers, emails, texts, photos and databases. The other side produces them, or objects with specifics, in 30 days.' },
      { say: 'The duty to keep evidence starts when a lawsuit is reasonably expected, not when filed. Deleting texts once a claim looms can lose the case.' },
      {
        check: {
          ask: 'Maria’s lawyer wants the names of everyone in the van, and wants Dale to swear to them. Which tool is the best fit?',
          replies: [
            'A physical exam',
            'Interrogatories: written questions answered under oath',
            'A request for admission',
            'A subpoena to the court clerk',
          ],
          right: 1,
          why: 'Interrogatories are cheap, written, and sworn: ideal for names and basic facts. Admissions pin down facts you already know. Exams are for health.',
        },
      },
      { say: 'Requests for admission shrink the trial: “Admit this letter is a true copy.” Answer in 30 days or it is admitted, and the admission is conclusive.' },
      { say: 'Depositions are the big event: a witness answers live, under oath, with a court reporter taking every word. No judge is in the room.' },
      {
        say: 'A deposition has limits. Each side gets ten, and each lasts one day of seven hours. A non-party must be forced with a subpoena.',
        board: {
          title: 'Depositions (Rule 30)',
          lines: [
            'Live questions, under oath, word for word',
            'Ten per side; one day of 7 hours each',
            'Parties come on notice; others by subpoena',
            'Used at trial to impeach, sometimes as evidence',
          ],
        },
      },
      {
        say: 'Some things you may hold back. Attorney–client talk is privileged. So are documents prepared for the lawsuit by or for a party: work product.',
        board: {
          title: 'Withholding evidence',
          lines: [
            'Attorney–client privilege: confidential legal advice',
            'Work product (R. 26(b)(3)): prepared for the lawsuit',
            'Withheld items go on a privilege log (R. 26(b)(5))',
            'A court can compel; the loser often pays the costs',
          ],
        },
      },
      { say: 'But you must say what you hold. Under Rule 26(b)(5) you list each withheld item, enough that the other side can test the claim: a privilege log.' },
      { say: 'If a side stalls, the other must first try to work it out, then ask the judge to compel. The loser of that motion often pays the winner’s costs.' },
      {
        check: {
          ask: 'Fastlane gets ten requests to admit and never answers. After 30 days, what is the effect?',
          replies: [
            'Nothing: Maria must file a motion to compel',
            'The court enters judgment on the whole case',
            'Each of the ten matters is admitted automatically',
            'The requests expire',
          ],
          right: 2,
          why: 'Rule 36(a)(3): a matter is admitted unless a written answer or objection arrives within 30 days. A court can later allow withdrawal, but do not count on it.',
        },
      },
      {
        lab: {
          title: 'Deposing Walt',
          at: 1,
          intro: 'Come to the witness stand. Walt is here for a practice deposition. You are Fastlane’s lawyer, and your goal is to learn everything he knows.',
          steps: [
            {
              do: 'Swear him in',
              see: 'Walt raises his right hand. The court reporter’s stenotype clicks like a quiet piano chord; every word will be written down. A real deposition happens in a conference room, with no judge and no bailiff.',
            },
            {
              do: 'Ask your first question',
              ask: 'You want everything Walt knows. Which opening question works best?',
              replies: [
                'You saw the van run the red light, didn’t you?',
                'Please tell me everything you saw that afternoon, from when you got to the corner.',
                'Did anything happen?',
              ],
              right: 1,
              why: 'A deposition is for learning, not arguing. An open question gets a full story. A leading question gets only “yes,” and you learn nothing new.',
            },
            {
              do: 'Close the door on surprises',
              ask: 'Walt finishes his story. Before moving on, what should you ask?',
              replies: [
                'Is there anything else you remember about what you saw?',
                'Thank you; that is all.',
                'You are sure that is everything, because I will use it against you?',
              ],
              right: 0,
              why: 'Ask until he runs dry, so nothing new comes out at trial. “Anything else?” is the lawyer’s way of closing the door.',
            },
            {
              do: 'Hear an objection',
              ask: 'Maria’s lawyer says, “Objection, form.” What does Walt do?',
              replies: [
                'Stops until a judge rules',
                'Answers anyway; the objection is noted for a judge to decide later',
                'Leaves the room',
              ],
              right: 1,
              why: 'In most depositions the witness answers after an objection. The judge decides later whether the answer may be used. The exception: he may refuse to reveal privileged information.',
            },
            {
              do: 'Read it back',
              see: 'The reporter prints the transcript and Walt signs it. “If he says something different at trial,” Odessa says, “this is how you catch him. His own sworn words.”',
            },
          ],
          record: 'In your own words: what does a lawyer want from a deposition?',
          after: 'Learn everything, and lock it in under oath. Everything he says now can be read back to him at trial.',
        },
      },
      {
        solve: {
          title: 'Who is deemed to admit?',
          prompt: 'Fastlane serves 10 requests for admission on Maria. Within 30 days she serves written answers: she admits 5, denies 2, and objects to 1, giving her reasons. She says nothing at all about the last 2. How many matters are now admitted?',
          answer: 7,
          hints: [
            'Which of the ten matters did she respond to in writing within 30 days, and which did she ignore?',
            'Denials and a written objection count as responses. Only the ignored ones are admitted by default, plus the five she admitted.',
          ],
          solution: 'The 5 she admitted are admitted. The 2 denied and the 1 objected-to were answered in time, so they are not admitted. The 2 she ignored are deemed admitted under Rule 36(a)(3): 5 + 2 = 7.',
          after: 'Two forgotten lines and two facts are conceded for good. This is why calendars and checklists matter.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: why do the rules make each side reveal its evidence before trial?',
          look: ['surprise', 'facts', 'settle', 'fair', 'trial'],
          model: 'So that the case is decided on the facts, not on who springs a surprise. When both sides know what the proof is, many cases settle, and the ones that go to trial are about what really is in dispute.',
        },
      },
      { say: 'Discovery ends when the facts are in. Now the court asks what is actually left to decide, and that is next time.' },
    ],
    recap: [
      'Discovery reaches any nonprivileged information relevant to a claim or defense and proportional to the case. It need not be admissible.',
      'Tools: interrogatories (25), document requests, admissions (ignore them and they are admitted), depositions (ten per side, seven hours) and exams.',
      'Privileged and work-product material may be withheld but must be logged. Destroying evidence after a suit is foreseeable can bring sanctions.',
    ],
    words: [
      { term: 'discovery', means: 'the stage where each side gets evidence and information from the other' },
      { term: 'interrogatory', means: 'a written question the other side must answer under oath' },
      { term: 'deposition', means: 'a witness’s sworn, recorded answers to a lawyer’s live questions' },
      { term: 'request for admission', means: 'a request to admit or deny a fact; ignored requests are admitted' },
      { term: 'subpoena', means: 'a court order that a person produce evidence or testify' },
      { term: 'work product', means: 'documents prepared for the lawsuit, protected from discovery' },
      { term: 'privilege log', means: 'a list describing documents withheld as privileged' },
    ],
    homework: {
      deed: 'Plan the discovery for a small dispute from your own life',
      how: 'Pick a real or imagined dispute (a security deposit, a bad repair, a late refund). Write five interrogatories you would send, three documents you would ask for, and one fact you would ask the other side to admit. Say which you would ask first and why. Twenty minutes.',
      link: 'https://www.law.cornell.edu/rules/frcp/rule_26',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'law301-4',
    title: 'Ending the case: motions, trial and appeal',
    minutes: 14,
    goals: [
      'Say what a motion to dismiss and summary judgment each test',
      'Explain who decides what at a civil trial',
      'Describe how and when an appeal is taken',
    ],
    steps: [
      {
        say: 'Most civil cases that are filed never reach a verdict. They settle, or a judge ends them. Today you learn each way out and the question each one asks.',
        board: {
          title: 'Lesson 4: Ending the Case',
          lines: [
            'Motion to dismiss: are the complaint’s facts enough?',
            'Summary judgment: does the evidence leave a dispute?',
            'Trial: who decides the disputed facts?',
            'Appeal: did the court make a legal error?',
          ],
        },
      },
      { say: 'First, the motion to dismiss. Rule 12(b) lists the grounds: the three gates, bad service, failure to state a claim. It comes before the answer.' },
      { say: 'The famous one is 12(b)(6), failure to state a claim. The judge assumes the complaint’s facts are true and asks if they make a plausible claim.' },
      { say: 'Suppose Maria’s complaint says only, “Dale was negligent and I was hurt.” Conclusions. A judge would likely dismiss, usually allowing her to amend.' },
      {
        check: {
          ask: 'A judge is deciding a 12(b)(6) motion. What does she do?',
          replies: [
            'Weighs which witness is more believable',
            'Assumes the pleaded facts are true and asks whether they state a plausible claim',
            'Reads the depositions',
            'Waits to hear the evidence at trial',
          ],
          right: 1,
          why: 'It tests the paper, not the proof. No evidence is weighed. If the facts as pleaded would win, the case goes on, even if they are false.',
        },
      },
      { say: '“With prejudice” means the plaintiff cannot file again. “Without prejudice” means she can. A pleading defect usually brings the second.' },
      {
        say: 'Summary judgment is later, after discovery, under Rule 56. Now the court looks at proof, not words.',
        board: {
          title: 'Summary judgment (Rule 56)',
          lines: [
            'Granted if there is NO genuine dispute of material fact',
            '  and the movant wins as a matter of law',
            'Proof: depositions, documents, sworn declarations',
            'Facts viewed in the light most favorable to the opponent',
            'The judge does not weigh credibility',
          ],
        },
      },
      { say: 'Material means it could change the outcome under the law. Genuine means a reasonable jury could find for the other side on this evidence.' },
      { say: 'The side with the burden of proof must have evidence. If Maria has none that Dale was driving for Fastlane, Fastlane can point to that gap and win.' },
      { say: 'And a party opposing the motion cannot rest on her complaint. She must show actual evidence that creates a real dispute.' },
      {
        check: {
          ask: 'Walt swears the light was red. Dale swears it was yellow. No camera. Maria and Fastlane both ask for summary judgment on that point. What happens?',
          replies: [
            'Granted for Fastlane, since it was sued',
            'Granted for Maria, since Walt is neutral',
            'Denied: the conflict is genuine and material, so a jury must decide whom to believe',
            'Dismissed under 12(b)(6)',
          ],
          right: 2,
          why: 'Deciding who is telling the truth is the jury’s job. A judge does not weigh credibility on summary judgment.',
        },
      },
      {
        say: 'Trial. Federal money cases get a jury under the Seventh Amendment, but demand one in writing within 14 days of the last pleading or it is waived.',
        board: {
          title: 'Who decides what',
          lines: [
            'JUDGE: the law, and what evidence is allowed in',
            'JURY: the facts, and who to believe',
            'Federal civil jury: 6 to 12 people',
            'Verdict must be unanimous unless the parties agree',
            'Burden: more likely than not (preponderance)',
          ],
        },
      },
      { say: 'The usual order: jury selection, openings, plaintiff’s evidence, defendant’s, closings, instructions, verdict. We practice those in LAW 402.' },
      { say: 'A judge can take a case from the jury: under Rule 50, if no reasonable jury could find for one side, the other wins. Renew it within 28 days.' },
      { say: 'A serious trial error can earn a new trial (Rule 59), also asked within 28 days. A final judgment bars suing again on the same claim.' },
      {
        say: 'And appeal. A party appeals to the circuit court by filing a notice within 30 days after judgment is entered, and usually only from a final judgment.',
        board: {
          title: 'Appeal',
          lines: [
            'Notice of appeal: 30 days after judgment entered',
            '  (60 if the United States is a party)',
            'Reviews the record: no new witnesses',
            'Law: reviewed fresh (de novo)',
            'Facts: only for clear error; discretion: abuse',
          ],
        },
      },
      {
        check: {
          ask: 'The appeals court asks whether the trial judge read a statute correctly. Which standard of review applies?',
          replies: [
            'Clear error',
            'Abuse of discretion',
            'De novo: legal questions are decided fresh',
            'Proof beyond a reasonable doubt',
          ],
          right: 2,
          why: 'Questions of law get a fresh look. Fact findings are reviewed only for clear error. Rulings that rest on the judge’s discretion, such as scheduling, only for abuse.',
        },
      },
      {
        lab: {
          title: 'Sit in the jury box',
          at: 2,
          intro: 'Come over to the jury box and take a chair. A trial divides the work between the judge and the twelve chairs you are looking at.',
          steps: [
            {
              do: 'Sit in the first chair',
              see: 'From here you see the witness stand, the bench and both counsel tables. Dutch says, “Only what happens in this room counts: nothing you read, nothing you hear outside.”',
            },
            {
              do: 'Decide the facts',
              ask: 'The testimony conflicts about the color of the light. Who decides which version is true?',
              replies: ['The jury', 'The judge', 'The bailiff'],
              right: 0,
              why: 'Finding the facts and judging witnesses’ credibility is the jury’s job. The judge handles the law.',
            },
            {
              do: 'Hear the law',
              ask: 'Who tells you what “negligence” means?',
              replies: ['The lawyers in closing', 'The judge, in the instructions', 'Each juror, privately'],
              right: 1,
              why: 'Lawyers argue. The judge instructs on the law, and the jury applies it to the facts.',
            },
            {
              do: 'Vote',
              ask: 'A federal civil jury of 8 and no agreement between the parties: how many must agree on the verdict?',
              replies: ['Five, a majority', 'Six', 'All eight'],
              right: 2,
              why: 'Under Rule 48(b), a federal civil verdict must be unanimous unless the parties stipulate otherwise. Many state courts accept less. Check your state.',
            },
          ],
          record: 'In your own words: what are the judge’s two jobs and the jury’s one?',
          after: 'Judge: law and evidence. Jury: facts. Keep that line sharp and every motion in this unit will make sense.',
        },
      },
      {
        solve: {
          title: 'The appeal deadline',
          prompt: 'The trial court’s final judgment is entered on the docket on Thursday, October 1, 2026. No one is the United States. The notice of appeal is due within 30 days. What day of November is the last day, counting weekends?',
          answer: 2,
          unit: 'November',
          accept: ['November 2', 'Nov 2', 'Nov. 2'],
          hints: [
            'Don’t count October 1 itself. Count 30 days after it. Check what day of the week the 30th day is.',
            'October has 31 days, so day 30 is October 31, 2026, a Saturday. A weekend last day runs to the next weekday.',
          ],
          solution: 'Oct 1 + 30 days = Oct 31, a Saturday. When the last day is a Saturday, Sunday or holiday, the period runs to the next weekday: Monday, November 2.',
          after: 'Appeal deadlines are the least forgiving in the law. Miss it and the right is gone, however good the case.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: what question does a motion to dismiss ask, and what does summary judgment ask?',
          example: 'Dismiss: if every fact in the complaint is true, is there a claim? Summary judgment: does the evidence leave a real dispute?',
        },
      },
      { say: 'That is civil procedure: the right court, the pleadings, discovery, and the ways a case ends. Next, evidence, and then you will try a case yourself.' },
    ],
    recap: [
      '12(b)(6) takes the complaint’s facts as true. Summary judgment tests the evidence: no genuine dispute of material fact, and the law favors the movant.',
      'At a jury trial the judge decides law and what comes in; the jury decides facts. Federal civil verdicts must be unanimous unless the parties agree.',
      'A notice of appeal is due 30 days after judgment is entered. The appeal reviews the record: law is reviewed fresh, facts only for clear error.',
    ],
    words: [
      { term: 'motion to dismiss', means: 'a request to end a case because the complaint fails as a matter of law' },
      { term: 'summary judgment', means: 'judgment for one side when the evidence shows no genuine dispute of material fact' },
      { term: 'burden of proof', means: 'the duty to prove a point; in most civil cases, more likely than not' },
      { term: 'verdict', means: 'the jury’s decision on the facts' },
      { term: 'with prejudice', means: 'a dismissal that bars filing the same claim again' },
      { term: 'de novo', means: 'reviewed fresh, with no deference to the court below' },
      { term: 'claim preclusion', means: 'the rule that a final judgment bars suing again on the same claim' },
    ],
    homework: {
      deed: 'Find your state’s answer and appeal deadlines and compare them to federal ones',
      how: 'On your state court system’s website, find the number of days a defendant has to answer a complaint and the number of days to file a notice of appeal from a civil judgment. Write them beside the federal numbers (21 and 30). Note whether your state counts weekends. Fifteen minutes.',
      link: 'https://www.uscourts.gov/rules-policies',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'law301-5',
    title: 'Drill: the gates, removal and the forum-defendant rule',
    minutes: 13,
    goals: [
      'Work out the citizenship of an LLC and of a corporation correctly',
      'Decide whether a state case can be removed to federal court',
      'Catch the late-removal and missing-consent mistakes',
    ],
    steps: [
      {
        say: 'Lesson one gave you the three gates. Today is reps: harder cases, the mistakes people really make, and a way to check your own answer.',
        board: {
          title: 'Lesson 5: Drill the Gates',
          lines: [
            'Run every case in the same order:',
            '1. Who are the parties, and where is each a citizen?',
            '2. Federal question, or diversity and over $75,000?',
            '3. Personal jurisdiction, then venue',
            '4. If it is in state court: can it be removed?',
          ],
        },
      },
      { say: 'Worked case. Dana, an Oregonian, sues Brightwell LLC for $120,000 on a state contract claim. Brightwell has two members: one Oregonian, one Texan.' },
      {
        say: 'An LLC is not treated like a corporation. It takes the citizenship of every one of its members, and its state of organization does not count.',
        board: {
          title: 'Citizenship, by kind of party',
          lines: [
            'Person: state of domicile',
            'Corporation: state of incorporation + headquarters state',
            'LLC or partnership: every member’s citizenship',
            '  (a member that is itself a company: look through it)',
          ],
        },
      },
      { say: 'So Brightwell is a citizen of Oregon and Texas. Dana is an Oregonian. Same state on both sides, no diversity, and Dana belongs in state court.' },
      {
        check: {
          ask: 'A Utah plaintiff sues an LLC with two members, one a Utah citizen and one a Nevada citizen, for $200,000 on a state claim. Diversity?',
          replies: [
            'Yes: the LLC is organized in Delaware',
            'Yes: the other member lives in Nevada',
            'No: one member is a Utah citizen, so the LLC is one too',
            'No: LLCs can never be in federal court',
          ],
          right: 2,
          why: 'An LLC has every member’s citizenship. One Utah member means a Utah LLC against a Utah plaintiff: not complete diversity.',
        },
      },
      {
        say: 'Second slip: the well-pleaded complaint rule. A federal question must show in the plaintiff’s own claim, not in the defendant’s defense.',
        board: {
          title: 'Federal question: where to look',
          lines: [
            'Look at the plaintiff’s own claim',
            'A federal DEFENSE does not create federal jurisdiction',
            'Claim under a federal statute: yes',
            'State-law claim, federal defense: no',
          ],
        },
      },
      {
        say: 'Now removal. A defendant sued in state court may move the case to the federal court there, if the plaintiff could have filed in federal court.',
        board: {
          title: 'Removal: the rules to check',
          lines: [
            'Federal court must have jurisdiction over the case',
            'Notice of removal within 30 days of service',
            'Every served defendant must agree',
            'Diversity only: no defendant a citizen of the forum state',
            'Diversity only: within one year of filing, usually',
          ],
        },
      },
      { say: 'Worked case. Suppose Maria were a Texan and sued Fastlane in Ohio state court. Diversity exists, and the money is enough. Can Fastlane remove?' },
      { say: 'No. Fastlane is an Ohio citizen, and the suit is in Ohio. The forum-defendant rule bars diversity removal by a defendant from the forum state.' },
      {
        check: {
          ask: 'An Iowa plaintiff sues a Kansas company in Iowa state court, $200,000, state-law claim. Can the company remove?',
          replies: [
            'No: the forum-defendant rule blocks it',
            'Yes: complete diversity, over $75,000, and no defendant is from Iowa',
            'No: removal is only for federal questions',
            'Only if the plaintiff agrees',
          ],
          right: 1,
          why: 'The Kansas company is not a citizen of the forum state, so the forum-defendant rule does not apply. Diversity is complete and the amount is enough.',
        },
      },
      { say: 'Counting the 30 days: the clock starts when the defendant is served, and Rule 6 counts it. Served Monday, June 1, the last day is Wednesday, July 1.' },
      { say: 'One more trap. If there are several defendants, each one served must join in the removal. A single defendant cannot drag the others along.' },
      {
        check: {
          ask: 'Two defendants, both from states other than the plaintiff’s, are sued in state court. One wants to remove; the other refuses. Result?',
          replies: [
            'The first may remove alone',
            'Removal fails: every served defendant must consent',
            'Removal succeeds if the judge likes it',
            'The case is split in two',
          ],
          right: 1,
          why: 'The rule of unanimity: all properly joined and served defendants must agree. A defendant who stays out blocks removal.',
        },
      },
      { say: 'If a case is removed wrongly, the plaintiff has 30 days after the notice to move to remand for a defect like lateness. After that, it is waived.' },
      {
        solve: {
          title: 'Which of these can be removed?',
          prompt: 'State-law claims over $75,000; all defendants agree to remove. A New York plaintiff sues: (a) a New Jersey company, in New Jersey state court; (b) a Texas company, in New Jersey state court; (c) a Delaware corporation headquartered in New Jersey, in New York state court; (d) a New York company and a Texas company, in Connecticut state court; (e) an Ohio company, in Michigan state court. How many',
          answer: 3,
          hints: [
            'For each, check complete diversity first, then whether any defendant is a citizen of the state where the suit was filed.',
            '(a) has a forum defendant. (d) has a New York defendant, so there is no diversity. That leaves (b), (c) and (e).',
          ],
          solution: '(a) NJ defendant sued in NJ: forum-defendant rule bars removal. (b) removable. (c) citizen of DE and NJ, sued in NY: removable. (d) a NY defendant shares the plaintiff’s state: no diversity. (e) removable. Three.',
          after: 'Parties first, then amount, then the forum. That order catches nearly every removal trap.',
        },
      },
      {
        lab: {
          title: 'The remand motions',
          at: 0,
          intro: 'Come up to the bench. Fastlane removed Maria’s case, and she has filed three different motions to remand. You rule on the timing.',
          steps: [
            {
              do: 'Open the first motion',
              ask: 'Fastlane removed on day 45 after service. Maria moved to remand on day 20 after the removal, for lateness. Ruling?',
              replies: ['Denied: too late to object', 'Granted: removal came after 30 days and she objected in time', 'Granted only if Fastlane agrees'],
              right: 1,
              why: 'Removal is due within 30 days of service. A motion on that defect made within 30 days of the notice of removal is timely.',
            },
            {
              do: 'Open the second motion',
              ask: 'Same late removal, but Maria objects on day 40 after the removal. Ruling?',
              replies: ['Granted: lateness always wins', 'Denied: she waited more than 30 days, so the defect is waived', 'Sent to the jury'],
              right: 1,
              why: 'A motion to remand for any defect other than lack of subject-matter jurisdiction must come within 30 days of the notice of removal.',
            },
            {
              do: 'Open the third motion',
              ask: 'Six months in, it turns out there was no complete diversity. Maria moves to remand. Ruling?',
              replies: ['Denied: it is too late', 'Granted: if jurisdiction is missing, the case goes back at any time before final judgment', 'Denied: Fastlane objects'],
              right: 1,
              why: 'Subject-matter jurisdiction cannot be waived. When it is missing, the federal court must send the case back, however late.',
            },
            {
              do: 'Sign the orders',
              see: 'Odessa stamps them. “Same case, three clocks,” she says. “Defects of procedure have a 30-day window. A defect of power has none.”',
            },
          ],
          record: 'In your own words: why does lateness get 30 days to object but lack of jurisdiction does not?',
          after: 'Procedure can be waived, power cannot. You will see that line again in every unit.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your own checklist for a case you have just been handed: the questions you will ask, in order.',
          example: '1. Who? Where are they citizens? 2. Federal question or diversity? 3. Amount? 4. Contacts? 5. Venue? 6. Can it be removed?',
        },
      },
      { say: 'Keep that list. Next time you open a complaint, run it before you read a word of the story. The story can wait; the court cannot.' },
    ],
    recap: [
      'An LLC takes every member’s citizenship; a corporation takes its state of incorporation and its headquarters state.',
      'Removal needs federal jurisdiction, a notice within 30 days of service, consent of every served defendant and, in diversity, no forum defendant.',
      'A remand motion on a procedural defect must come within 30 days of removal; a lack of subject-matter jurisdiction can be raised at any time.',
    ],
    words: [
      { term: 'forum-defendant rule', means: 'a diversity case cannot be removed if a served defendant is from the state where it was filed' },
      { term: 'notice of removal', means: 'the paper a defendant files to move a case from state to federal court' },
      { term: 'remand', means: 'a federal court’s order sending a removed case back to state court' },
      { term: 'well-pleaded complaint', means: 'the rule that a federal question must appear in the plaintiff’s own claim' },
      { term: 'unanimity (removal)', means: 'the rule that all served defendants must agree to remove' },
    ],
    homework: {
      deed: 'Run the gates and the removal check on three real federal cases',
      how: '1) On CourtListener, search for three recent federal civil cases where the first page says “Notice of Removal.” 2) For each, write down the plaintiff and defendants, their states, the amount claimed and the basis for removal. 3) Note whether the notice was filed within 30 days of service. 4) Write one sentence on anything that surprised you.',
      link: 'https://www.courtlistener.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'law301-6',
    title: 'Drill: pleading, amending and the answer clock',
    minutes: 14,
    goals: [
      'Compute when an answer is due, including after a motion to dismiss',
      'Say when a pleading can be amended without permission',
      'Answer allegations paragraph by paragraph the way the rules require',
    ],
    steps: [
      {
        say: 'Pleadings are where cases are lost by accident: a missed day, an answer that admits too much, an amendment too late. Today we drill them.',
        board: {
          title: 'Lesson 6: Pleading Drill',
          lines: [
            'Answer: 21 days after service (60 if service was waived)',
            'A Rule 12 motion pauses the answer clock',
            'Amend once as of right, then by consent or leave',
            'Sign nothing you have not checked (Rule 11)',
          ],
        },
      },
      { say: 'Worked case. Maria files Monday, March 2. Fastlane’s registered agent is served Wednesday, March 11. Twenty-one days later is Wednesday, April 1.' },
      { say: 'On March 30, Fastlane files a motion to dismiss for failure to state a claim. That stops the answer clock. The judge denies it on Tuesday, April 14.' },
      {
        say: 'Under Rule 12(a)(4), the answer is then due 14 days after the court denies the motion. Fourteen days from April 14 is Tuesday, April 28.',
        board: {
          title: 'The answer clock',
          lines: [
            'Served: 21 days to answer',
            'Waiver of service: 60 days from when the request was sent',
            'Rule 12 motion filed: clock stops',
            'Motion denied: 14 days to answer',
            'Weekend or holiday last day: next business day',
          ],
        },
      },
      {
        check: {
          ask: 'A defendant files a Rule 12(b)(6) motion on day 10 after service. The judge denies it on Monday, June 8. When is the answer due?',
          replies: ['June 15', 'On the original 21st day', 'Monday, June 22', 'July 8'],
          right: 2,
          why: 'Fourteen days after the denial: June 8 plus 14 is Monday, June 22. The motion paused the clock; it did not cancel the duty.',
        },
      },
      { say: 'Now amending. A party may amend once without permission: within 21 days after serving the pleading, or 21 days after the answer or a Rule 12 motion.' },
      { say: 'After that, a party needs written consent or the court’s leave. Leave is freely given when justice requires, but long delay can lose it.' },
      {
        check: {
          ask: 'Maria served her complaint March 2. Fastlane served its answer March 20. Can Maria amend on April 6 without permission?',
          replies: [
            'Yes: it is within 21 days after the answer was served',
            'No: she must always get the judge’s leave',
            'No: after an answer, amendments are forbidden',
            'Only if Fastlane signs a consent',
          ],
          right: 0,
          why: 'Rule 15(a)(1)(B) lets her amend once as of right within 21 days after service of the answer. April 6 is day 17.',
        },
      },
      {
        say: 'Rule 11 is the signature rule. A lawyer who signs a paper certifies it is not for delay, its law is warranted and its facts have support.',
        board: {
          title: 'Rule 11 in plain words',
          lines: [
            'Your signature certifies a reasonable inquiry',
            'Claims must have a basis in law and fact',
            'A motion for sanctions is served on the other side first',
            'It is not filed for 21 days: time to withdraw or fix',
            'This waiting period is the “safe harbor”',
          ],
        },
      },
      { say: 'The safe harbor matters in practice. If a lawyer has pleaded something shaky and withdraws it within those 21 days, the sanctions motion goes nowhere.' },
      { say: 'Answers have their own discipline. Admit what is true, deny what is false, and say “lacks knowledge or information” when you honestly cannot know.' },
      {
        say: 'An allegation you fail to deny is admitted, except damages. And a defense like the statute of limitations must be pleaded in the answer.',
        board: {
          title: 'Three answers, three results',
          lines: [
            '“Admitted”: the fact is out of the case',
            '“Denied”: the plaintiff must prove it',
            '“Lacks knowledge or information…”: treated as denied',
            'Silence: treated as admitted',
            'Affirmative defenses (Rule 8(c)) go in the answer',
          ],
        },
      },
      {
        check: {
          ask: 'Fastlane’s answer is silent on a paragraph saying Dale drove a Fastlane van. The van was Fastlane’s. What is the effect?',
          replies: [
            'The paragraph is treated as admitted',
            'The paragraph is treated as denied',
            'The court will ask Dale',
            'Nothing: silence is neutral',
          ],
          right: 0,
          why: 'Under Rule 8(b)(6), an allegation that requires a response and is not denied is admitted. A lawyer must go through every paragraph.',
        },
      },
      { say: 'One more tool. A counterclaim from the same event as the plaintiff’s claim is compulsory: plead it in this case or lose it.' },
      {
        solve: {
          title: 'Count the answer day',
          prompt: 'A defendant is served on Monday, May 4, 2026, and files no Rule 12 motion. Memorial Day, a legal holiday, is Monday, May 25, 2026. What day of May is the last day to answer?',
          answer: 26,
          unit: 'May',
          accept: ['May 26', 'May 26, 2026'],
          hints: [
            'Count 21 days after May 4. Do not count May 4 itself.',
            'Day 21 is Monday, May 25, which is a legal holiday, so the period runs to the next day that is not a weekend or holiday.',
          ],
          solution: 'May 4 + 21 days = Monday, May 25, Memorial Day, a legal holiday. Under Rule 6(a)(1)(C) the period runs until the next day that is not a Saturday, Sunday or holiday: Tuesday, May 26.',
          after: 'Always check the last day against the calendar. One holiday can move a deadline.',
        },
      },
      {
        code: {
          title: 'Answer three allegations',
          kind: 'write',
          prompt: 'You are Fastlane’s lawyer. Answer these, one short paragraph each. (1) Fastlane is a Delaware corporation headquartered in Columbus, Ohio (true). (2) On May 14, Dale ran a red light on Mill Street (disputed). (3) Maria has had back pain every day since the collision (you cannot know).',
          starter: '',
          tests: [
            { name: 'Three paragraphs, one for each allegation', paragraphs: [3, 3] },
            { name: 'Admits the true allegation', uses: 'admit', flags: 'i' },
            { name: 'Denies the disputed allegation', uses: 'den(y|ied|ies)', flags: 'i' },
            { name: 'Says it lacks knowledge for the third', uses: 'lacks? knowledge or information', flags: 'i' },
            { name: 'Stays short', words: [20, 130] },
          ],
          hints: [
            'The first paragraph should admit. It is true, and fighting it only costs credibility.',
            'The third is something only Maria can know. The rules give you a phrase for that: “lacks knowledge or information sufficient to form a belief.”',
          ],
          solution: '1. Admitted.\n\n2. Denied.\n\n3. Defendant lacks knowledge or information sufficient to form a belief about the truth of this allegation and therefore denies it.',
          review: 'Look for: admitting what is plainly true, denying only what is disputed, using the lacks-knowledge phrase for what the defendant cannot know, and no argument or story in an answer.',
          after: 'That is a real answer in miniature: short, paragraph by paragraph, and no speeches.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: why is it dangerous to answer a complaint with one blanket denial, or to ignore a paragraph?',
          look: ['admit', 'deny', 'true', 'paragraph', 'sanction'],
          model: 'An ignored paragraph is treated as admitted, and a blanket denial of facts you know are true can bring sanctions. The rules require an honest, paragraph-by-paragraph answer.',
        },
      },
      { say: 'Good. In the next lesson we move to discovery, where the same discipline shows up as limits, objections and what you can hold back.' },
    ],
    recap: [
      'An answer is due 21 days after service, or 14 days after a Rule 12 motion is denied; a weekend or holiday last day rolls to the next business day.',
      'A pleading can be amended once as of right within 21 days of serving it, or of the other side’s answer or motion; after that, consent or leave.',
      'Admit what is true, deny what is false, plead lack of knowledge honestly, and remember that silence is admission and a signature is a certification.',
    ],
    words: [
      { term: 'amend as of right', means: 'change a pleading once without needing permission' },
      { term: 'leave of court', means: 'the judge’s permission to do something the rules do not allow automatically' },
      { term: 'safe harbor', means: 'the 21 days in which a Rule 11 target can withdraw a paper and avoid sanctions' },
      { term: 'affirmative defense', means: 'a defense, like the statute of limitations, that the defendant must raise in the answer' },
      { term: 'compulsory counterclaim', means: 'a claim against the plaintiff from the same event that must be filed in this case or be lost' },
      { term: 'tolling', means: 'pausing a deadline while something else is pending' },
    ],
    homework: {
      deed: 'Write a mock answer to a real complaint’s first ten paragraphs',
      how: '1) On CourtListener, open a short, public federal complaint from a business dispute. 2) Copy its first ten numbered paragraphs into a document. 3) Under each, write “Admitted,” “Denied,” or “Lacks knowledge or information,” and a few words on why. 4) Mark the two paragraphs you found hardest and say what you would need to find out. This is practice only, for no real party.',
      link: 'https://www.courtlistener.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'law301-7',
    title: 'Drill: discovery scope, limits and objections',
    minutes: 13,
    goals: [
      'Apply the scope and the numeric limits of discovery to a fresh request',
      'Draft a specific objection and a narrower request',
      'Know which deposition objections are lost if not made on the spot',
    ],
    steps: [
      {
        say: 'Discovery is where most of the work of a lawsuit happens, and where most of the fights are. Today, the limits and the objections, by the numbers.',
        board: {
          title: 'Lesson 7: Discovery Drill',
          lines: [
            'Scope: relevant to a claim or defense, and proportional',
            'No discovery before the Rule 26(f) conference',
            'Written responses due in 30 days',
            '25 interrogatories, 10 depositions a side, 7 hours each',
          ],
        },
      },
      { say: 'Scope first. Rule 26(b)(1): anything nonprivileged and relevant to a claim or defense, and proportional to the stakes and the burden.' },
      { say: 'Worked case. Maria’s lawyer asks Fastlane for “all documents about Fastlane.” No honest client can answer that, and a judge will not enforce it.' },
      {
        say: 'A good objection is specific, and a good request is narrow. Watch the repair: the objection names the problem and the request is rewritten to fit.',
        board: {
          title: 'Fixing an overbroad request',
          lines: [
            'Bad: “All documents about Fastlane”',
            'Objection: overbroad, no time or subject limit',
            'Better: “Dale Reyes’s route log and dispatch records',
            '  for May 14, 2025”',
            'State whether you are withholding anything',
          ],
        },
      },
      {
        check: {
          ask: 'Which request is most likely to survive an overbreadth objection?',
          replies: [
            'All emails sent by any Fastlane employee since 2015',
            'Everything related to the lawsuit',
            'Dale Reyes’s route and dispatch records for May 14, 2025',
            'All documents about Fastlane',
          ],
          right: 2,
          why: 'It names a person, a kind of document and a day. The others have no limit in time or subject, so they are too broad and not proportional.',
        },
      },
      { say: 'Now the numbers. Each party gets 25 interrogatories, counting discrete subparts. Depositions: 10 per side, each limited to one day of 7 hours.' },
      { say: 'The parties may stipulate to more, or the court may allow more. But a lawyer who simply serves more has handed the other side an objection.' },
      { say: 'Timing: written requests get 30 days to answer. A request for admission left unanswered is deemed admitted. Cases are lost by silence.' },
      {
        say: 'Here is the whole written side on one board. Keep the 30 days in mind, because every one of these clocks starts when the request is served.',
        board: {
          title: 'Written discovery at a glance',
          lines: [
            'Interrogatories: answered in writing, under oath',
            'Requests for production: documents, with specific objections',
            'Requests for admission: answer in 30 days or be deemed admitted',
            'Depositions: live, under oath, one day of 7 hours',
          ],
        },
      },
      {
        say: 'A good objection has three parts: the ground, why it fits this request, and what you will hand over anyway. Copied boilerplate annoys judges.',
        board: {
          title: 'A good objection',
          lines: [
            '1. The ground: overbroad, privileged, not proportional',
            '2. Why it applies to THIS request',
            '3. What you will produce anyway',
            'Say whether anything is being withheld (Rule 34(b)(2)(C))',
          ],
        },
      },
      { say: 'Judges see the same string of objections pasted under every request. They read it as stalling. Specific beats long, every time.' },
      {
        check: {
          ask: 'Maria’s lawyer served 22 interrogatories and wants to serve 6 more without permission. What is the problem?',
          replies: [
            'None: the limit is 50',
            'The total would be 28, over the limit of 25, absent agreement or leave',
            'Interrogatories can only be served once',
            'The limit applies only to depositions',
          ],
          right: 1,
          why: 'Rule 33(a)(1) caps interrogatories at 25 including discrete subparts. Twenty-eight needs a stipulation or the court’s permission.',
        },
      },
      {
        say: 'Privilege is the other main objection. Attorney–client privilege covers confidential legal advice; work product covers a lawyer’s case preparation.',
        board: {
          title: 'Withholding properly',
          lines: [
            'Say the privilege exists, in the response itself',
            'Describe what you withhold without revealing it',
            'Rule 26(b)(5): a privilege log, in practice',
            'Facts are not privileged, only the communication',
          ],
        },
      },
      {
        check: {
          ask: 'Maria told her lawyer the light was red. Fastlane asks in a deposition, “What did you tell your lawyer?” Can she be made to answer?',
          replies: [
            'Yes: she is the plaintiff',
            'Yes: the light’s color is a fact',
            'No: the conversation is privileged, though the fact of the red light itself is not',
            'Only if she signs a waiver of the whole case',
          ],
          right: 2,
          why: 'The private conversation is privileged. But the underlying fact, that the light was red, is something she can be asked about directly.',
        },
      },
      { say: 'Before discovery begins, the parties confer under Rule 26(f) and plan it. No discovery goes out before that meeting, unless the court allows.' },
      { say: 'If a response is inadequate, a lawyer cannot just run to the judge. Rule 37(a)(1) requires a good-faith conference, certified in the motion.' },
      {
        solve: {
          title: 'How many are over the limit?',
          prompt: 'Maria’s side served 22 interrogatories, counting subparts, and then drafts 6 more. The limit is 25 without agreement or leave. By how many does the total exceed the limit?',
          answer: 3,
          hints: [
            'Add what was served to what is planned.',
            '22 + 6 = 28. Subtract the limit of 25.',
          ],
          solution: '22 + 6 = 28 total. The limit is 25. The total is over by 28 − 25 = 3. She can drop three, or ask for a stipulation or the court’s leave.',
          after: 'Count the subparts too. A request with “(a) through (d)” may be four questions, not one.',
        },
      },
      {
        lab: {
          title: 'Objections at Walt’s deposition',
          at: 1,
          intro: 'Walt is in the witness chair for a practice deposition. Opposing counsel will object, and you decide how the witness should respond.',
          steps: [
            {
              do: 'Hear the first question',
              ask: 'Counsel says, “Objection, form,” to a question. What does Walt do?',
              replies: ['Refuses to answer', 'Answers the question, subject to the objection', 'Walks out'],
              right: 1,
              why: 'Rule 30(c)(2): the testimony is taken subject to objections. A witness is told not to answer only to protect a privilege or to apply a court order.',
            },
            {
              do: 'Hear the second question',
              ask: 'The question asks what Walt discussed privately with his own lawyer. What should his lawyer do?',
              replies: ['Say nothing', 'Instruct him not to answer, to preserve the privilege', 'Let him guess'],
              right: 1,
              why: 'Preserving a privilege is one of the few reasons a lawyer may instruct a witness not to answer.',
            },
            {
              do: 'Hear the third question',
              ask: 'A question is confusing and leading, and nobody objects to its form. Weeks later, can counsel object to it on that ground?',
              replies: ['Yes, any time', 'No: an objection to the form of a question is waived if not made at the deposition', 'Only on appeal'],
              right: 1,
              why: 'Rule 32(d)(3)(B): errors in the form of a question that could have been fixed on the spot are waived if not raised then. Relevance objections are not.',
            },
            {
              do: 'Close the record',
              see: 'The reporter’s stenotype goes quiet. “Object to form on the record, every time,” Odessa says, “or the chance is gone.”',
            },
          ],
          record: 'In your own words: which objections are made at the deposition, and which can wait?',
          after: 'The fight over the question usually happens in the room. The fight over its relevance can wait for the judge.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Pick one request or question from today and rewrite it so it would survive an objection.',
          example: 'From “all documents about the crash” to “the dispatch log and dash-cam video for May 14, 2025.”',
        },
      },
      { say: 'Specific requests, specific objections, honest counting. Those three habits will carry you through most of a discovery fight.' },
    ],
    recap: [
      'Discovery must be relevant to a claim or defense and proportional; a narrow, specific request survives an overbreadth objection.',
      'The limits: 25 interrogatories, 10 depositions a side of 7 hours, 30 days to respond; an unanswered request for admission is deemed admitted.',
      'Claim privilege in the response and log it; make a form objection at the deposition, where the witness still answers unless privilege is at stake.',
    ],
    words: [
      { term: 'proportional', means: 'worth the burden and cost, given the stakes and what the information will show' },
      { term: 'overbroad', means: 'asking for far more than is relevant, with no limit in time or subject' },
      { term: 'privilege log', means: 'a list describing documents withheld as privileged, without revealing their contents' },
      { term: 'work product', means: 'material a lawyer prepares in anticipation of litigation, which is protected' },
      { term: 'meet and confer', means: 'a good-faith talk between lawyers to settle a discovery dispute before asking the judge' },
      { term: 'deemed admitted', means: 'treated as true because a request for admission was not answered in time' },
    ],
    homework: {
      deed: 'Write five narrow requests for production for a made-up car-crash case',
      how: '1) Imagine you represent Maria. 2) Write five requests for production aimed at Fastlane, each naming a kind of document, a person or place, and a date range. 3) For each, write one sentence on why it is relevant. 4) Read them back and cross out any that could be called overbroad, then fix them.',
      link: 'https://www.law.cornell.edu/rules/frcp/rule_26',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'law301-8',
    title: 'Drill: summary judgment, post-trial motions and deadlines',
    minutes: 14,
    goals: [
      'Decide whether a summary judgment record shows a genuine dispute',
      'Tell the post-trial motions apart and name their deadlines',
      'Work out when a notice of appeal is due after a post-judgment motion',
    ],
    steps: [
      {
        say: 'The last drill is the endgame: summary judgment, the motions after a verdict, and the deadline that cannot be missed, the appeal.',
        board: {
          title: 'Lesson 8: The Endgame Drill',
          lines: [
            'Summary judgment (Rule 56): no genuine dispute',
            'Judgment as a matter of law (Rule 50): during trial',
            'New trial / amend judgment (Rule 59): 28 days',
            'Notice of appeal: 30 days, paused by a timely 59 motion',
          ],
        },
      },
      { say: 'Worked case. Fastlane moves for summary judgment. It says the light was yellow, and attaches a dash-cam clip and Dale’s sworn statement.' },
      { say: 'Maria responds with Walt’s sworn declaration. Walt saw the light turn red before the van entered. The judge must view the evidence in Maria’s favor.' },
      {
        say: 'A real Rule 56 motion is built from parts. The key part is a list of undisputed facts, each with a citation to the record. No cite, no fact.',
        board: {
          title: 'A summary judgment motion, assembled',
          lines: [
            'Notice of motion and a proposed order',
            'Memorandum of law: the rule and the argument',
            'Statement of undisputed facts, each cited',
            'Exhibits: depositions, declarations, documents',
          ],
        },
      },
      {
        say: 'A dispute is genuine if a reasonable jury could find for either side. Two conflicting sworn accounts of a material fact defeat the motion.',
        board: {
          title: 'Rule 56, in order',
          lines: [
            'Cite the record: depositions, declarations, documents',
            'Declarations must rest on personal knowledge',
            'Evidence is read in favor of the non-movant',
            'Judge does not weigh credibility',
            'Unavailable facts: ask to wait under Rule 56(d)',
          ],
        },
      },
      {
        check: {
          ask: 'Fastlane’s motion says only, “Maria cannot prove Dale was careless,” and cites no evidence. Maria offers Walt’s declaration. Result?',
          replies: [
            'Granted: she carries the burden',
            'Denied: she has evidence, and a reasonable jury could find carelessness',
            'Granted: Walt is not a party',
            'Granted because the motion was timely',
          ],
          right: 1,
          why: 'A movant can point to a lack of evidence, but here Maria produced a sworn eyewitness. That is enough for a reasonable jury, so there is a genuine dispute.',
        },
      },
      { say: 'Summary judgment can win for a defendant too. If the plaintiff has no evidence of an element she must prove, like causation, the defendant can say so.' },
      { say: 'After trial the motions change names. Judgment as a matter of law, Rule 50, is raised before the jury gets the case, then renewed within 28 days.' },
      { say: 'A motion for a new trial, or to alter or amend the judgment, under Rule 59, is due within 28 days after judgment is entered. Miss it and it is gone.' },
      {
        check: {
          ask: 'A verdict is entered Monday, June 1. Fastlane wants a Rule 59 new-trial motion. By when must it be filed?',
          replies: ['June 15', 'June 29, which is 28 days later', 'July 1', 'Any time before the appeal'],
          right: 1,
          why: 'Rule 59(b) and (e) allow 28 days from entry of judgment. June 1 plus 28 days is Monday, June 29.',
        },
      },
      {
        say: 'The appeal clock is 30 days from entry of judgment, but a timely post-trial motion pauses it. A new 30 days begins when the court rules.',
        board: {
          title: 'Appeal clock, with a post-judgment motion',
          lines: [
            'Judgment entered: start the 30 days',
            'Timely Rule 50(b) or 59 motion: clock stops',
            'Court rules on the motion: new 30 days run',
            'Only a final judgment can be appealed (§ 1291)',
            'Partial judgments need a Rule 54(b) finding',
          ],
        },
      },
      { say: 'Why only final judgments? Appeal courts do not want cases in pieces. With few exceptions, a party waits until the trial court is done.' },
      {
        say: 'Here are the motions after judgment side by side. Rule 60(b), relief from a judgment, covers later mistakes, with longer deadlines.',
        board: {
          title: 'After the verdict',
          lines: [
            'Rule 50(b): renewed judgment as a matter of law; 28 days',
            'Rule 59(a): new trial; 28 days',
            'Rule 59(e): alter or amend the judgment; 28 days',
            'Rule 60(b): mistake, new evidence, fraud; within a year for some',
          ],
        },
      },
      { say: 'A judge cannot extend most of the 28-day deadlines at all. A paralegal who calendars them the day judgment is entered is worth a great deal.' },
      {
        solve: {
          title: 'The tolled appeal deadline',
          prompt: 'Final judgment is entered Monday, June 1, 2026. Maria files a timely Rule 59 motion on Friday, June 19. The court denies it on Monday, July 13, 2026. The notice of appeal is due 30 days after that order. What day of August is the last day?',
          answer: 12,
          unit: 'August',
          accept: ['August 12', 'Aug 12', 'Aug. 12'],
          hints: [
            'The 30 days run from the order on the Rule 59 motion, not from June 1.',
            'July 13 plus 18 days is July 31. Twelve more days gets you into August.',
          ],
          solution: 'The timely Rule 59 motion paused the clock. It restarts on July 13, the day the motion was denied. July 13 + 30 days = Wednesday, August 12, 2026, a weekday.',
          after: 'The pause is for a timely motion only. A motion filed on day 29 after judgment gives no pause at all.',
        },
      },
      {
        lab: {
          title: 'Pick the motion',
          at: 0,
          intro: 'Come up to the bench. Odessa has four stacks of papers. For each, tell me which motion it is and what the judge asks.',
          steps: [
            {
              do: 'Open the first stack',
              ask: 'Before the answer, Fastlane says Maria’s complaint states no plausible claim. Which motion?',
              replies: ['Summary judgment', 'Motion to dismiss under Rule 12(b)(6)', 'New trial'],
              right: 1,
              why: 'It tests the pleading alone, before any evidence. Facts are assumed true.',
            },
            {
              do: 'Open the second stack',
              ask: 'After discovery, with depositions attached, Fastlane says nothing is really disputed. Which motion?',
              replies: ['Summary judgment under Rule 56', 'Motion to dismiss', 'Motion to remand'],
              right: 0,
              why: 'Now the judge looks at proof, not words. No genuine dispute of material fact, and the law favors the movant.',
            },
            {
              do: 'Open the third stack',
              ask: 'After a verdict for Maria, Fastlane says the verdict is against the weight of the evidence. Which motion, and its deadline?',
              replies: ['Rule 59 new trial, within 28 days of judgment', 'Rule 12, within 21 days', 'Rule 68, any time'],
              right: 0,
              why: 'A new-trial motion under Rule 59(b) is due 28 days after judgment is entered.',
            },
            {
              do: 'Stack the files',
              see: 'Odessa squares the papers and stamps them. “Same case, four moments,” she says. “Know which moment you are in and you know which motion fits.”',
            },
          ],
          record: 'In your own words: what stage does each of these motions belong to?',
          after: 'Name the stage first, then the motion. The rules are organized by moment.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: why does a judge deciding summary judgment never decide who is more believable?',
          look: ['jury', 'credibility', 'dispute', 'reasonable', 'trial'],
          model: 'Choosing between witnesses is the jury’s job. If a reasonable jury could believe either side, there is a genuine dispute and the case must go to trial.',
        },
      },
      { say: 'That closes the drills: gates, days, answers, limits and the endgame. Next, how people do this work for a living.' },
    ],
    recap: [
      'Conflicting sworn accounts of a material fact mean summary judgment is denied; the judge does not weigh credibility.',
      'Rule 50(b) and Rule 59 motions are due 28 days after judgment; each belongs to a stage of the case.',
      'A notice of appeal is due 30 days after judgment, or after the ruling on a timely post-trial motion; usually only final judgments can be appealed.',
    ],
    words: [
      { term: 'genuine dispute', means: 'a disagreement about a fact on which a reasonable jury could go either way' },
      { term: 'judgment as a matter of law', means: 'a ruling that no reasonable jury could find for a party (Rule 50)' },
      { term: 'new trial', means: 'a second trial ordered because of an error or an unfair verdict (Rule 59)' },
      { term: 'final judgment', means: 'a decision that ends the case in the trial court, so it can be appealed' },
      { term: 'declaration', means: 'a written statement made under penalty of perjury, used in place of live testimony' },
    ],
    homework: {
      deed: 'Build a deadline table for a made-up judgment date',
      how: '1) Pick a made-up judgment date in the next year. 2) In a spreadsheet, list these deadlines and compute each: notice of appeal (30 days), Rule 50(b) renewed motion (28), Rule 59 new trial (28), Rule 59(e) amend judgment (28). 3) Mark any that land on a weekend or a federal holiday and move them to the next business day. 4) Check yourself against a calendar.',
      link: 'https://www.law.cornell.edu/rules/frcp/rule_6',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'law301-9',
    title: 'A new matter: intake, conflicts and the first calendar',
    minutes: 13,
    goals: [
      'Say what a paralegal may and may not do with a new client',
      'Run an intake, a conflict check and a limitations calendar in order',
      'Write an intake memo a supervising lawyer can act on',
    ],
    steps: [
      {
        say: 'Now the real work. Units one and two taught the rules. Here is what people paid to use them do on the first day of a new case.',
        board: {
          title: 'Lesson 9: A New Matter',
          lines: [
            'A client calls. Before anything is filed:',
            '1. Intake: names and basics, then the story',
            '2. Conflict check: can the firm take it?',
            '3. Engagement letter, then the deadline calendar',
            '4. Preserve the evidence, then report to the lawyer',
          ],
        },
      },
      { say: 'You work at Hale & Park, a small firm in Columbus. Maria Ortiz has called about the van on Mill Street, and you are the one who picks up.' },
      {
        say: 'First, your lane. A paralegal works under a lawyer’s supervision. The lawyer gives the advice and decides; you make the careful work possible.',
        board: {
          title: 'Your lane',
          lines: [
            'You do: gather facts, organize papers, calendar, draft',
            'You do not: give legal advice or predict results',
            'You do not: set fees or accept a case',
            'You do not: sign for the lawyer or speak for the client',
            'Why: practicing law without a license is illegal in every state',
          ],
        },
      },
      {
        check: {
          ask: 'Maria asks you on the phone, “Do I have a good case?” What do you say?',
          replies: [
            'Yes, a red-light crash is an easy win',
            'It depends; I would guess about $50,000',
            'I can’t advise you on that; I’ll take down the facts so the attorney can review them',
            'You should settle quickly',
          ],
          right: 2,
          why: 'Judging a case is legal advice, and only a lawyer may give it. You gather facts and promise nothing, which protects her and the firm.',
        },
      },
      {
        say: 'Now the intake form, so nothing is missed. Take the names and a bare outline first. After the conflict check clears, take her full story in her words.',
        board: {
          title: 'The intake form',
          lines: [
            'Who: the client, the other side, witnesses, insurers',
            'What happened, where, and the date and time',
            'Injuries and treatment, as she describes them',
            'Photos, papers and bills she already has',
            'Any deadline she has been told about',
          ],
        },
      },
      { say: 'Get every name: Fastlane, Dale Reyes, Walt, both insurance companies. You need them for the next step, and a missed name can hide a conflict.' },
      { say: 'The conflict check is a search of the firm’s database for each name. If the firm already represents the other side, it may not be able to take her.' },
      {
        check: {
          ask: 'Your search shows the firm currently represents Fastlane in a tax matter. What do you do?',
          replies: [
            'Go ahead with Maria and say nothing',
            'Delete the search result',
            'Stop and tell the supervising attorney right away; she decides what happens next',
            'Tell Maria the firm has a conflict',
          ],
          right: 2,
          why: 'A conflict is a lawyer’s ethical question under rules like ABA Model Rule 1.7. You flag it at once; you do not decide it or discuss it with the client.',
        },
      },
      {
        say: 'If the firm clears it and takes the case, an engagement letter follows. You draft it from the firm’s template; the lawyer reviews it and explains it.',
        board: {
          title: 'The engagement letter',
          lines: [
            'Scope: what the firm will and will not do',
            'Fee: for injury cases, usually a contingency percentage',
            'A contingency fee must be in writing (Model Rule 1.5(c))',
            'Costs: who pays filing fees and experts',
            'The client decides whether to settle',
          ],
        },
      },
      { say: 'Then the calendar, your most important job. In many states an injury suit must be filed within two or three years; the lawyer confirms the period.' },
      {
        check: {
          ask: 'Maria was hurt May 14, 2025. The lawyer says her state’s deadline is two years. What do you calendar?',
          replies: [
            'Only May 14, 2027',
            'May 14, 2027, plus reminders at 90, 60 and 30 days, and a target date to file well before',
            'One reminder the day after the deadline',
            'Nothing until a complaint is drafted',
          ],
          right: 1,
          why: 'A missed limitation period ends the case. Calendar the last day, reminders ahead of it, and an earlier date to aim for. Have the lawyer confirm the rule.',
        },
      },
      {
        say: 'The last urgent job is a preservation letter. Dash-cam video overwrites itself and phones get replaced, so ask the lawyer to send it early.',
        board: {
          title: 'Preserve it',
          lines: [
            'Client: photos, texts, bills, her phone, social media',
            'Other side: dash cam, GPS, driver logs, maintenance',
            'The letter should go out early, from the lawyer',
            'Never delete anything, even if it looks unhelpful',
          ],
        },
      },
      { say: 'On the lawyer’s say-so, tell Maria not to post about the crash or delete anything. Posts can be used against her, and deleting can lose the case.' },
      {
        say: 'You finish by reporting. The supervising lawyer reads many of these. Make yours short, in order, and easy to act on.',
        board: {
          title: 'The intake memo',
          lines: [
            'Subject: client, matter, date of loss',
            'The facts in five lines',
            'Conflict check: result',
            'Deadlines calendared, and who confirmed them',
            'Open questions for the attorney',
          ],
        },
      },
      {
        code: {
          title: 'Write the intake memo',
          kind: 'write',
          prompt: 'Write the memo you would email the supervising attorney about Maria Ortiz’s call. Cover the facts, the conflict result (no hits), the limitations date you need her to confirm, and the preservation letter. Two short paragraphs.',
          starter: '',
          tests: [
            { name: 'Two paragraphs', paragraphs: [2, 3] },
            { name: 'Names the client', uses: 'Maria|Ortiz' },
            { name: 'Reports the conflict check', uses: 'conflict', flags: 'i' },
            { name: 'Flags the limitations deadline for confirmation', uses: 'limitation|deadline', flags: 'i' },
            { name: 'Mentions preserving evidence', uses: 'preserv|hold', flags: 'i' },
            { name: 'Short enough to read at a glance', words: [60, 170] },
          ],
          hints: [
            'Lead with who called, the date of the crash and what happened, in two or three plain sentences.',
            'Second paragraph: the conflict search result, the deadline you need her to confirm, and a request to send the preservation letter to Fastlane.',
          ],
          solution: 'Maria Ortiz called today about a May 14, 2025 crash on Mill Street, where a Fastlane Delivery van, driven by Dale Reyes, ran a red light. A witness, Walt, saw it. She reports back and neck pain and has photos and medical bills.\n\nI ran a conflict check on all names and found no hits. Please confirm the limitations deadline; I have calendared two years from the date of loss with reminders. I also recommend a preservation letter to Fastlane for the van’s video, GPS and driver logs. Open question: her insurer’s name.',
          review: 'Look for: a subject-first, scannable summary; the conflict result stated plainly; the limitation date flagged for the lawyer to confirm, not asserted as law; a preservation recommendation; and no legal advice or prediction.',
          after: 'A lawyer can act on that in thirty seconds. That is what a good intake memo does.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: why run the conflict check before you take down the full story?',
          look: ['conflict', 'confidential', 'prospective', 'client', 'firm'],
          model: 'A person who speaks to a firm shares confidences even if the firm declines. If the firm turns out to represent the other side, that causes trouble. So take only what the check needs, then the rest once it clears.',
        },
      },
      { say: 'That is the first day of a case: a clean intake, a clear conflict check, a calendar and a short memo. Next, getting the case filed and served.' },
    ],
    recap: [
      'A paralegal gathers facts, organizes, calendars and drafts under a lawyer’s supervision; advice, fees and accepting cases are the lawyer’s.',
      'Intake, a conflict check on every name, the engagement letter, then the deadline calendar with reminders; flag any conflict to the lawyer at once.',
      'Send preservation letters early and report in a short, ordered memo: facts, conflict result, deadlines, open questions.',
    ],
    words: [
      { term: 'intake', means: 'the first gathering of a client’s facts, names and documents' },
      { term: 'conflict check', means: 'a search of the firm’s records to see whether it can take a case without a conflict of interest' },
      { term: 'engagement letter', means: 'the written agreement setting the scope and fee of the lawyer’s work' },
      { term: 'statute of limitations', means: 'the deadline for filing a type of lawsuit' },
      { term: 'contingency fee', means: 'a fee that is a percentage of the recovery, paid only if the client wins or settles' },
      { term: 'preservation letter', means: 'a letter telling someone to keep evidence because a claim is coming' },
    ],
    homework: {
      deed: 'Build an intake form and a mock calendar for a made-up case',
      how: '1) Make a one-page intake form in a document: parties, date and place, what happened, injuries or losses, documents, insurers, deadlines. 2) Fill it in for a made-up fender-bender, not a real person’s problem. 3) In Google Calendar or any calendar, add a made-up deadline two years out with reminders at 90, 60 and 30 days. 4) Write a five-line memo on it for an imaginary supervising attorney.',
      link: 'https://www.americanbar.org/groups/professional_responsibility/publications/model_rules_of_professional_conduct/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'law301-10',
    title: 'Filing and serving: the docket is your workplace',
    minutes: 13,
    goals: [
      'Assemble a federal filing packet and file it',
      'Plan service on a corporation and prove it was done',
      'Calendar every date the court and the rules create',
    ],
    steps: [
      {
        say: 'The lawyer hands you the signed complaint and says, “File it today, and tell me where we stand.” Here is how that goes in a real office.',
        board: {
          title: 'Lesson 10: Filing and Serving',
          lines: [
            'Packet: complaint, cover sheet, summons, fee',
            'File through the court’s electronic system',
            'Serve within 90 days, and prove it',
            'Calendar every date that follows',
          ],
        },
      },
      { say: 'Federal courts take filings through CM/ECF, their online system. The public reads dockets on PACER. Each district also has its own local rules.' },
      {
        say: 'Read the local rules before you file. They set page limits, fonts and required forms, and a clerk may reject a paper that ignores them.',
        board: {
          title: 'The filing packet',
          lines: [
            'The complaint, signed (Rule 11)',
            'Civil cover sheet (form JS 44)',
            'A summons for each defendant (form AO 440)',
            'Rule 7.1 disclosure of citizenship, in diversity cases',
            'The filing fee: roughly $400; check the court',
          ],
        },
      },
      { say: 'A federal case begins when the complaint is filed, not when anyone is served. The clerk then issues a signed, sealed summons for each defendant.' },
      {
        check: {
          ask: 'When is a federal civil action commenced?',
          replies: [
            'When the complaint is served on the defendant',
            'When the complaint is filed with the court',
            'When the answer is filed',
            'When the judge reads it',
          ],
          right: 1,
          why: 'Rule 3: a civil action is commenced by filing a complaint. Service comes after, and has its own deadline.',
        },
      },
      {
        say: 'Every paper wears a caption. Get it exactly right, because a wrong case number or party name can send a filing into the wrong file.',
        board: {
          title: 'Anatomy of a caption',
          lines: [
            'The court’s full name',
            'Ortiz, Plaintiff, v. Fastlane Delivery, Inc., Defendant',
            'Case number and the judge’s initials',
            'The paper’s title: what it is, and who files it',
            'A signature block with the lawyer’s bar number',
          ],
        },
      },
      { say: 'Now service. The plaintiff’s side is responsible for getting the summons and complaint to the defendant. Any adult who is not a party may do it.' },
      {
        check: {
          ask: 'Who may serve the summons and complaint in a federal case?',
          replies: [
            'Maria herself',
            'Dale Reyes',
            'Any adult who is not a party, such as a process server',
            'Only a U.S. Marshal',
          ],
          right: 2,
          why: 'Rule 4(c)(2): any person who is at least 18 and not a party. A party cannot serve, so most firms hire a process server.',
        },
      },
      { say: 'For a corporation, Rule 4(h) says deliver to an officer, a managing agent or an authorized agent. That is usually the registered agent.' },
      { say: 'The state’s business-records website lists a company’s registered agent. You look it up, write it down, and tell the server exactly where to go.' },
      { say: 'Afterward the server signs a declaration of what was done, and you file it as proof. Without proof, service may be treated as undone.' },
      {
        say: 'A defendant can sign a waiver of service and get 60 days to answer. Every later paper is served under Rule 5, as this board shows.',
        board: {
          title: 'Papers after the complaint (Rule 5)',
          lines: [
            'Filed by ECF: the system’s notice serves registered users',
            'Served by other means: attach a certificate of service',
            'Discovery requests are usually served, not filed',
            'After every filing, check the docket for the entry',
          ],
        },
      },
      {
        check: {
          ask: 'You file a motion through ECF; opposing counsel is a registered user. Do you need a certificate of service?',
          replies: [
            'Yes, always, with a notary',
            'No: the court’s electronic notice serves registered users',
            'Yes, but only for criminal cases',
            'No, and you need not serve at all',
          ],
          right: 1,
          why: 'Rule 5(d)(1)(B): no certificate is needed when the paper is served by filing it through the court’s electronic system. For other methods, a certificate is required.',
        },
      },
      {
        say: 'Once the case is moving, the judge issues a scheduling order. Every date in it becomes a calendar entry the day it arrives.',
        board: {
          title: 'What a scheduling order sets (Rule 16(b))',
          lines: [
            'Deadline to amend pleadings or add parties',
            'Discovery cutoff',
            'Expert disclosures',
            'Dispositive motion deadline',
            'Trial date, or the date to be trial-ready',
          ],
        },
      },
      {
        solve: {
          title: 'When is service due?',
          prompt: 'Maria files on Monday, March 2, 2026. Rule 4(m) gives 90 days after filing to serve. If the 90th day is a weekend or legal holiday, the period runs to the next business day. On what day of June must service be complete?',
          answer: 1,
          unit: 'June',
          accept: ['June 1', 'June 1, 2026'],
          hints: [
            'March 2 plus 29 days is March 31. April has 30 days and May has 31.',
            'Day 90 is Sunday, May 31, so the deadline moves to the next business day.',
          ],
          solution: 'March 2 + 90 days = Sunday, May 31, 2026. A Sunday last day runs to the next day that is not a weekend or holiday: Monday, June 1. In practice you aim to serve weeks earlier.',
          after: 'Put the 90-day date on the calendar the moment the complaint is filed. A real office also sets a safety date a month before it.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the first three lines of your filing report to the lawyer: what was filed, the case number, and the date service is due.',
          example: 'Filed the complaint today (No. 2:26-cv-00123). Summons issued for Fastlane. Serve its registered agent by June 1; I’ve calendared reminders.',
        },
      },
      { say: 'Filing, serving, proving and calendaring: four quiet jobs that decide whether a good case gets heard. Next, discovery as it is really handled.' },
    ],
    recap: [
      'File the complaint, cover sheet, summons and fee through CM/ECF after reading the local rules; the case begins at filing.',
      'Any adult who is not a party may serve; serve a corporation through an officer or agent, usually its registered agent, and file proof of service.',
      'Calendar the 90-day service date and every date in the scheduling order; ECF filings need no certificate of service for registered users.',
    ],
    words: [
      { term: 'CM/ECF', means: 'the federal courts’ electronic filing system for lawyers' },
      { term: 'PACER', means: 'the system through which the public reads federal dockets and documents' },
      { term: 'summons', means: 'the court’s notice to a defendant that it has been sued, issued by the clerk' },
      { term: 'registered agent', means: 'the person a company names to receive legal papers' },
      { term: 'proof of service', means: 'the server’s signed statement of how and when the papers were delivered' },
      { term: 'scheduling order', means: 'the judge’s order setting the case’s key dates' },
      { term: 'local rules', means: 'each court’s own rules of practice on top of the national ones' },
    ],
    homework: {
      deed: 'Look up a company’s registered agent and read a court’s local rules',
      how: '1) Choose a large company you know. 2) On its state’s Secretary of State business search, find its registered agent. 3) Find the federal district court for your area on uscourts.gov and open its local rules. 4) Write down three formatting rules for filings, and the page limit for a motion. Save the notes.',
      link: 'https://www.uscourts.gov/rules-policies',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'law301-11',
    title: 'Discovery at work: holds, review, privilege and clawback',
    minutes: 14,
    goals: [
      'Run a document review from hold to production',
      'Prepare a privilege log row and a production cover letter',
      'Handle a mistaken disclosure, yours or theirs, the right way',
    ],
    steps: [
      {
        say: 'Fastlane’s lawyers have served requests for production on Maria. The supervising attorney says, “Run the document side, and keep me posted.”',
        board: {
          title: 'Lesson 11: Discovery at Work',
          lines: [
            'Hold: keep everything',
            'Collect and review: tag every document',
            'Withhold properly: a privilege log',
            'Produce with a cover letter',
          ],
        },
      },
      { say: 'Start with the hold. Maria is told in writing to keep everything: phone photos, texts, social posts and bills. A deleted file can cost her the case.' },
      { say: 'Collect copies, never originals. Copy from her phone, her email and her paper files, and leave the originals untouched, with their dates intact.' },
      {
        say: 'Then review. Each document gets the same four questions, and you note the answers in a log or review tool.',
        board: {
          title: 'Review: four questions',
          lines: [
            'Responsive: does a request ask for it?',
            'Privileged: lawyer–client, or the lawyer’s work product?',
            'Confidential: medical or financial details?',
            'Bates number: ORTIZ 000101, then 000102…',
          ],
        },
      },
      { say: 'Big cases use review software, often called an e-discovery platform. A small case may use a spreadsheet and a PDF stamper. The questions are the same.' },
      {
        check: {
          ask: 'Maria texted her sister: “My neck still hurts every morning.” Is the text privileged?',
          replies: [
            'Yes: it concerns the case',
            'Yes: it is private',
            'No: her sister is not her lawyer; if a request covers it, it is produced',
            'No, and it is never discoverable',
          ],
          right: 2,
          why: 'Privilege protects lawyer–client communications. A message to family is not covered. If a request asks for it, it must be produced.',
        },
      },
      {
        say: 'What is withheld is listed on a privilege log. Each row tells the other side enough to challenge the claim, without giving away the content.',
        board: {
          title: 'One row of a privilege log',
          lines: [
            'Date, author and everyone who received it',
            'Type: email, memo, notes',
            'The privilege claimed: attorney–client or work product',
            'A neutral description: “email seeking legal advice”',
            'Rule 26(b)(5)(A)',
          ],
        },
      },
      { say: 'Confidential records, like medical files, are usually produced under a protective order (Rule 26(c)) and stamped “Confidential.”' },
      {
        say: 'Filing with the court is different, because filings are public. Rule 5.2 requires redacting personal identifiers before anything is filed.',
        board: {
          title: 'Rule 5.2: redact before you file',
          lines: [
            'Social Security and taxpayer numbers: last four digits only',
            'Financial account numbers: last four digits only',
            'Birth date: the year only',
            'A minor’s name: initials only',
          ],
        },
      },
      {
        check: {
          ask: 'A paper you are about to file lists Maria’s full Social Security number. What do you do?',
          replies: [
            'File it as is',
            'Redact all but the last four digits before filing, as Rule 5.2 requires',
            'Remove the page',
            'Ask opposing counsel',
          ],
          right: 1,
          why: 'Rule 5.2 protects personal identifiers in public filings. Leaving one in is an error that is hard to undo, since the record is public.',
        },
      },
      { say: 'Mistakes happen. If a privileged document slips out, send a clawback notice at once (Rule 26(b)(5)(B)). The other side must stop using it.' },
      { say: 'Smart lawyers ask for a Rule 502(d) order at the start. It says a mistaken disclosure does not waive privilege, in this case or any other.' },
      { say: 'Now the other way. If you find their lawyer’s private notes in their production, stop reading and tell yours. Rule 4.4(b): notify the sender.' },
      {
        check: {
          ask: 'In Fastlane’s production you see an email marked “Attorney–client: do not forward.” What do you do?',
          replies: [
            'Read it for clues',
            'Stop, set it aside and tell your supervising lawyer right away',
            'Forward it to Maria',
            'Delete it and say nothing',
          ],
          right: 1,
          why: 'It looks inadvertently sent. The rules require prompt notice to the sender, and reading on can get the firm disqualified. Report; do not use it.',
        },
      },
      {
        lab: {
          title: 'The document box',
          at: 2,
          intro: 'Odessa has set a box of Maria’s papers on the jury box rail. You tag each one: produce, withhold, or leave out.',
          steps: [
            {
              do: 'Take out the first document',
              ask: 'An email from Maria to her lawyer asking whether to see a doctor. What is it?',
              replies: ['Produce it', 'Withhold as attorney–client privileged and log it', 'Not responsive'],
              right: 1,
              why: 'A confidential message to her lawyer seeking legal advice is privileged. It is withheld and described on the log.',
            },
            {
              do: 'Take out the second document',
              ask: 'A photo of the intersection taken at the scene, called for by a request. What is it?',
              replies: ['Produce it, with a Bates number', 'Privileged', 'Throw it out'],
              right: 0,
              why: 'A photo of the scene is a fact, not a communication. It is responsive and not privileged, so it is produced and numbered.',
            },
            {
              do: 'Take out the third document',
              ask: 'The lawyer’s own notes from interviewing Walt. What are they?',
              replies: ['Work product, withheld and logged', 'Produce it', 'Not a document'],
              right: 0,
              why: 'A lawyer’s notes made to prepare the case are work product. They are withheld, and listed on the log.',
            },
            {
              do: 'Take out the fourth document',
              ask: 'A grocery receipt from last month, unrelated to any request. What do you do?',
              replies: ['Produce it anyway', 'Mark it non-responsive and do not produce it', 'Delete it'],
              right: 1,
              why: 'Only responsive documents are produced. But never delete it: it stays in the hold, even if it is not handed over.',
            },
            {
              do: 'Close the box',
              see: 'Odessa stamps the log. “Four documents, three decisions,” she says. “Produce, withhold, or hold on to. Never destroy.”',
            },
          ],
          record: 'In your own words: which three outcomes can a document have in a review?',
          after: 'Every document ends up in one of three places, and none ends up deleted. That is the discipline of discovery.',
        },
      },
      {
        solve: {
          title: 'The next Bates number',
          prompt: 'Your production begins at ORTIZ 000101. It holds three documents of 12, 5 and 20 pages, each page numbered in turn. What number, in plain digits, is the first page of the next production?',
          answer: 138,
          accept: ['000138', 'ORTIZ 000138'],
          hints: [
            'Add up the pages in this production.',
            '12 + 5 + 20 = 37 pages, running from 101 through 137.',
          ],
          solution: '12 + 5 + 20 = 37 pages, numbered ORTIZ 000101 through ORTIZ 000137. The next production starts at 000138. Continuing the numbers means every page is uniquely identified.',
          after: 'One duplicate number can confuse a whole trial. Check your arithmetic every time.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: what goes in a cover letter that accompanies a production, and why?',
          look: ['Bates', 'range', 'withheld', 'log', 'confidential'],
          model: 'It identifies the case and the requests answered, gives the Bates range produced, says what is withheld and points to the privilege log, and notes confidential material under the protective order. It creates a clear record of what was handed over.',
        },
      },
      { say: 'That is the cover letter your lawyer signs: the case, the Bates range, what is withheld and why. Next, how cases settle and get ready for trial.' },
    ],
    recap: [
      'Hold everything, collect copies, then review each document for responsiveness, privilege and confidentiality, and number it with a Bates stamp.',
      'Withheld documents go on a privilege log; confidential records go under a protective order; court filings redact personal identifiers under Rule 5.2.',
      'Send a clawback notice for your own mistaken disclosure, and stop and report one you receive; never delete anything covered by a hold.',
    ],
    words: [
      { term: 'litigation hold', means: 'an instruction to keep all records that may relate to a case' },
      { term: 'Bates number', means: 'a unique number stamped on every page produced' },
      { term: 'production', means: 'the set of documents handed to the other side in discovery' },
      { term: 'protective order', means: 'a court order limiting who may see confidential discovery' },
      { term: 'clawback', means: 'a demand for the return of a privileged document produced by mistake' },
      { term: 'redact', means: 'to black out information in a document before sharing it' },
    ],
    homework: {
      deed: 'Make a privilege log and a Bates-numbered set from five of your own papers',
      how: '1) Pick five harmless papers of your own, such as receipts, a syllabus, a letter. 2) Scan or photograph them and number each page ORTIZ-style, like “PRACTICE 000001”, in a spreadsheet. 3) Pretend two are privileged and write a log row for each, with a neutral description. 4) Write a three-sentence cover letter. Use only your own papers, never anyone else’s.',
      link: 'https://www.law.cornell.edu/rules/frcp/rule_26',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'law301-12',
    title: 'Settling and getting ready for trial',
    minutes: 14,
    goals: [
      'Explain mediation, Rule 408 and a Rule 68 offer',
      'List what a settlement agreement must cover',
      'Prepare a trial binder and calendar the pretrial deadlines',
    ],
    steps: [
      {
        say: 'Discovery is done and summary judgment was denied. The attorney says, “Trial is in September. Get us ready, and tell me where settlement stands.”',
        board: {
          title: 'Lesson 12: Settling, Then Trial',
          lines: [
            'Most cases settle, often at mediation',
            'Offers are protected; Rule 68 adds pressure',
            'The settlement paper: release and dismissal',
            'The pretrial order, the binder, the witnesses',
          ],
        },
      },
      { say: 'Most civil cases end in settlement. It is the client’s decision, with the lawyer’s advice. A paralegal never pushes a client or speaks for one.' },
      { say: 'Mediation is a meeting with a neutral third person, the mediator, who carries offers back and forth. The mediator does not decide who wins.' },
      {
        say: 'Rule 408 of the Evidence Rules keeps settlement offers and statements made in talks from being used to prove liability or the amount of the claim.',
        board: {
          title: 'Settlement talk is protected',
          lines: [
            'An offer or a compromise: not proof of liability',
            'Statements made in settlement talks: same rule',
            'It lets people speak freely and test a deal',
            'It does not shield facts that exist apart from talks',
          ],
        },
      },
      {
        say: 'Rule 68 adds pressure. A defendant may serve a written offer of judgment, with costs, at least 14 days before trial. The plaintiff has 14 days.',
        board: {
          title: 'Rule 68: offer of judgment',
          lines: [
            'Written offer on stated terms, plus costs',
            'Served at least 14 days before trial',
            'Plaintiff has 14 days to accept',
            'Rejected, and the judgment is not more favorable:',
            'the plaintiff pays costs incurred after the offer',
          ],
        },
      },
      {
        check: {
          ask: 'Fastlane offers $50,000 plus costs under Rule 68. Maria ignores it and wins $40,000 at trial. What follows?',
          replies: [
            'Nothing',
            'Fastlane pays double',
            'She must pay the costs Fastlane incurred after the offer',
            'The verdict is void',
          ],
          right: 2,
          why: 'The verdict was not more favorable than the offer, so under Rule 68(d) she pays costs incurred after it. This is how an offer pressures a plaintiff to think.',
        },
      },
      {
        say: 'A settlement is put in writing. The lawyer drafts and explains it. You check the details, because a wrong name, number or date can undo a deal.',
        board: {
          title: 'The settlement agreement',
          lines: [
            'Amount, and when and how it is paid',
            'A release: the claims the plaintiff gives up',
            'No admission of liability',
            'Liens: medical bills or insurer repayment to settle first',
            'Dismissal with prejudice, signed by all parties',
          ],
        },
      },
      { say: 'The dismissal is usually a stipulation signed by everyone, under Rule 41(a)(1)(A)(ii). With prejudice means the claim cannot be brought again.' },
      { say: 'If no deal comes, Rule 16 brings a pretrial conference and a final pretrial order that lists the issues, witnesses and exhibits.' },
      { say: 'Under Rule 26(a)(3), pretrial disclosures of witnesses and exhibits are due at least 30 days before trial, unless the court says otherwise.' },
      {
        say: 'A deadline counted BEFORE an event runs backward. If it lands on a weekend or holiday, move earlier, to the last business day before.',
        board: {
          title: 'Counting backward (Rule 6(a)(5))',
          lines: [
            'Trial: Monday, September 14',
            '30 days before: Saturday, August 15',
            'Weekend: move EARLIER, never later',
            'Due: Friday, August 14',
          ],
        },
      },
      {
        check: {
          ask: 'A paper is due 21 days before trial, and that day is a Sunday. When is it due?',
          replies: [
            'The Monday after',
            'The Friday before',
            'That Sunday anyway',
            'Whenever the clerk is open',
          ],
          right: 1,
          why: 'Backward counts roll backward. Moving a before-the-event deadline later would give less time, so the rule moves it earlier.',
        },
      },
      {
        say: 'Now the trial binder. A lawyer at trial needs everything within reach, in order. You build it in sections.',
        board: {
          title: 'The trial binder',
          lines: [
            'Pleadings and the scheduling and pretrial orders',
            'Witness list with a short summary each',
            'Exhibit list, numbered, with copies',
            'Key deposition pages, marked',
            'Proposed jury instructions',
          ],
        },
      },
      { say: 'A nonparty witness may not come voluntarily. Rule 45 lets the lawyer subpoena Walt. It must come with one day’s fee and mileage.' },
      {
        check: {
          ask: 'Walt isn’t a party and says he’s too busy to come to trial. What is the right step?',
          replies: [
            'Skip him',
            'Serve him with a subpoena, with the witness fee and mileage',
            'Ask Fastlane to bring him',
            'Read his deposition and hope',
          ],
          right: 1,
          why: 'A subpoena compels a nonparty witness. Rule 45(b)(1) requires tendering the fee for one day and mileage when it is served.',
        },
      },
      {
        solve: {
          title: 'Pretrial disclosures due',
          prompt: 'Trial begins Monday, September 14, 2026. Pretrial disclosures are due at least 30 days before trial. The 30th day back is a Saturday. Counting backward, what day of August is the last day?',
          answer: 14,
          unit: 'August',
          accept: ['August 14', 'Aug 14', 'Aug. 14'],
          hints: [
            'Count 30 days back from September 14. Do not count September 14 itself.',
            'Day 30 back is Saturday, August 15. A backward count moves earlier, to the previous business day.',
          ],
          solution: 'September 14 minus 30 days is Saturday, August 15, 2026. Because the period is counted before an event, a weekend moves the deadline earlier, to Friday, August 14.',
          after: 'Doing that arithmetic wrong moves a deadline a day later than the rule allows. That day can matter.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the first three lines of the status report you send the lawyer: where settlement stands, the next deadline, and one open item.',
          example: 'Mediation is set for Aug 3. Pretrial disclosures are due Friday, Aug 14; calendared. Open: whether to subpoena Walt now or wait.',
        },
      },
      { say: 'You have now seen a case from the first phone call to the courthouse steps. The next unit is yours: a project you will do on your own, and keep.' },
    ],
    recap: [
      'Mediation helps the sides settle; Rule 408 protects settlement talk; a Rule 68 offer shifts later costs to a plaintiff who does worse at trial.',
      'A settlement agreement states the amount, the release, no admission, any liens, and a dismissal with prejudice; check every name, number and date.',
      'Backward-counted deadlines move earlier when they land on a weekend; build the trial binder and subpoena nonparty witnesses with a fee and mileage.',
    ],
    words: [
      { term: 'mediation', means: 'a confidential meeting in which a neutral person helps the sides try to settle' },
      { term: 'offer of judgment', means: 'a defendant’s formal Rule 68 offer, which can shift costs if it is refused' },
      { term: 'release', means: 'a signed promise not to sue again over the settled claims' },
      { term: 'lien', means: 'a claim on a settlement for money owed, like a hospital’s bill' },
      { term: 'subpoena', means: 'a court order that compels a person to testify or produce documents' },
      { term: 'final pretrial order', means: 'the order listing the issues, witnesses and exhibits for trial' },
    ],
    homework: {
      deed: 'Make a trial-readiness checklist and a deadline table for a made-up trial date',
      how: '1) Pick a made-up trial date on a Monday about four months away. 2) In a spreadsheet, compute pretrial disclosures (30 days before), the last day to serve a Rule 68 offer (14 days before) and a 7-day-before-trial deadline, moving any weekend or holiday date backward to a business day. 3) Add a five-item binder checklist. 4) Check each date on a calendar.',
      link: 'https://www.law.cornell.edu/rules/frcp/rule_68',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'law301-13',
    title: 'Project, step 1: choose a real case and plan the map',
    minutes: 12,
    goals: [
      'Choose a real, finished federal case that fits the project',
      'Set up a folder and a timeline sheet before you read a word',
      'Write a short plan for what you will make',
    ],
    steps: [
      {
        say: 'For the next four lessons you do one project, in your own time, and keep it. You will map a real, finished federal lawsuit from first paper to last.',
        board: {
          title: 'Lesson 13: Plan Your Project',
          lines: [
            'The project: a procedural map of a real federal case',
            'Four sittings: plan, build, check, finish',
            'You keep: a timeline, a gates analysis, a deadline audit,',
            'and a two-page memo',
          ],
        },
      },
      { say: 'Everything you need is public. Federal court records are open, and CourtListener’s RECAP archive has many dockets and filings you can read for free.' },
      { say: 'Why this project? Lawyers and paralegals read dockets all day. Being quick and accurate at it is a skill an employer can see in a single page.' },
      {
        say: 'Here is the whole deliverable. Each piece uses something from this class, so the project is also a way to find out what you really know.',
        board: {
          title: 'What you will make',
          lines: [
            '1. A timeline spreadsheet of the docket',
            '2. A gates analysis: court, defendant, venue',
            '3. A deadline audit: were the rules met?',
            '4. A two-page memo: what happened and why',
          ],
        },
      },
      { say: 'The most important choice is the case. Pick badly and you find nothing to map, or too much to finish. Pick well and the next three lessons are easy.' },
      {
        say: 'Look for a case that has ended and has a clear shape: a complaint, a response, some motions and a ruling or a settlement.',
        board: {
          title: 'A good case to pick',
          lines: [
            'Closed: it has already ended',
            'Federal and civil: a business or injury dispute',
            'About 25 to 80 docket entries',
            'A complaint, a response and a ruling or dismissal',
            'Nothing sealed, and no sensitive private matter',
          ],
        },
      },
      {
        check: {
          ask: 'Which case is the best fit for your project?',
          replies: [
            'A case still being fought, with 900 docket entries',
            'A closed contract dispute between two companies, with about 45 entries and a ruling',
            'A criminal prosecution',
            'A sealed case about a child',
          ],
          right: 1,
          why: 'It is finished, civil, federal and a manageable size, and nobody’s private life is at stake. The others are too big, the wrong kind, or off limits.',
        },
      },
      { say: 'Stay in your lane. These are public records, but you are a student, not a lawyer. Do not contact anyone in a case or comment on an open one.' },
      { say: 'Leave out personal details even where a record shows them: home addresses, birth dates, medical facts. Your project is about procedure, not people.' },
      { say: 'Now set up. Make one folder for the project and name every file the same way, like caseNumber_Dkt012_Complaint.pdf. Future you will be grateful.' },
      {
        say: 'Then open a spreadsheet and make the columns before you read the docket. A structure ready in advance keeps you from drowning in entries.',
        board: {
          title: 'The timeline sheet: columns',
          lines: [
            'Dkt. #  ·  Date filed  ·  What it is',
            'Stage: gates, pleadings, discovery, motions, trial, appeal',
            'Rule or statute that governs it',
            'Source: a link to the entry or the document',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best source for the date a paper was filed?',
          replies: [
            'A news article about the case',
            'The docket entry and the stamped document itself',
            'Your memory of the case',
            'A blog post',
          ],
          right: 1,
          why: 'The court’s own record is the authority. A news article may be wrong by a day, and a day can decide whether a deadline was met.',
        },
      },
      { say: 'Keep the work small. Four sittings of 30 to 45 minutes is plenty. A finished small map is worth more than an unfinished big one.' },
      { say: 'Plan the four sittings now: pick the case, build the sheet, check it, then finish and show it. One sitting each, with your homework between.' },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'In one paragraph, say what kind of case you will choose and why it fits, and name the four things you will make.',
          starter: '',
          tests: [
            { name: 'A paragraph of the right size', words: [60, 160] },
            { name: 'Mentions the docket', uses: 'docket', flags: 'i' },
            { name: 'Mentions the complaint', uses: 'complaint', flags: 'i' },
            { name: 'Names what you will make', uses: 'timeline|spreadsheet|memo', flags: 'i' },
            { name: 'Says why the case fits (finished, closed or ended)', uses: 'closed|ended|dismiss|settle|judgment|finished', flags: 'i' },
          ],
          hints: [
            'Say what kind of case: federal, civil, finished, with a manageable docket.',
            'Then list your four pieces: a timeline spreadsheet, a gates analysis, a deadline audit and a memo.',
          ],
          solution: 'I will choose a closed federal civil case, a contract dispute that ended in a ruling, with about 45 docket entries. It fits because it has a complaint, an answer, motions and a final order, and it involves companies, not private individuals. I will make a timeline spreadsheet of the docket, a short analysis of jurisdiction and venue from the complaint, an audit of the deadlines the rules set, and a two-page memo.',
          review: 'Look for: a case that is closed, federal and civil; a reason it fits; the four deliverables named; and a plan small enough to finish in four sittings.',
          after: 'A plan that names its pieces is half done. Keep it where you can see it.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: what do you hope to find out about civil procedure from mapping one real case?',
          example: 'I want to see whether real defendants meet the 21-day answer deadline, and how often it is extended.',
        },
      },
      { say: 'Good. Next lesson you open the docket and begin the work. Today’s homework is the choosing, and it is the hardest part of the whole project.' },
    ],
    recap: [
      'The project is a procedural map of a real, finished federal civil case: a timeline, a gates analysis, a deadline audit and a memo.',
      'Choose a closed, federal, civil case of about 25 to 80 docket entries with no sealed or sensitive matter, and use only public records.',
      'Set up one folder, consistent file names and the timeline columns before reading, and cite the docket entry for every date.',
    ],
    words: [
      { term: 'docket', means: 'the court’s numbered list of everything filed and ordered in a case' },
      { term: 'RECAP', means: 'a free archive of federal court documents, held on CourtListener' },
      { term: 'timeline', means: 'a dated list of what happened in a case, in order' },
      { term: 'audit', means: 'a check of work against a standard, here the deadlines in the rules' },
      { term: 'public record', means: 'a document anyone is allowed to read' },
    ],
    homework: {
      deed: 'Pick your case and set up the project folder and timeline sheet',
      how: '1) On CourtListener, find three closed federal civil cases that fit the list in this lesson and whose complaint has a RECAP link (not every one does), and pick one. 2) Save its docket and its complaint into a new project folder with consistent file names. 3) Make the timeline sheet with the columns from the board. 4) Write your plan paragraph at the top of a notes file. Do not contact anyone connected to the case.',
      link: 'https://www.courtlistener.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'law301-14',
    title: 'Project, step 2: build the timeline and read the docket',
    minutes: 13,
    goals: [
      'Read docket entries and sort each into a stage of the case',
      'Pull the gates facts out of a complaint',
      'Compute a due date from a docket and compare it with the filing',
    ],
    steps: [
      {
        say: 'Today you do the real work: you read the docket and fill the map. Take it in order, one row at a time, and finish the sheet before you analyze.',
        board: {
          title: 'Lesson 14: Build the Map',
          lines: [
            'Read the docket from the first entry',
            'Sort each entry into a stage',
            'Attach the rule that governs it',
            'Compute each deadline and compare',
          ],
        },
      },
      { say: 'Each docket row has a number, a date and a line of text. Read them in order, as the clerk wrote them, and add each to your sheet before moving on.' },
      { say: 'Work in passes: first copy the facts, then sort them, then compute the dates. Mixing the jobs slows you down and invites errors.' },
      { say: 'Docket text is terse: “Summons Issued as to Fastlane Delivery, Inc.” “Answer to Complaint.” Learn the common phrases and sorting gets quick.' },
      {
        say: 'Here are the usual entries and the stage each belongs to. They match the units of this class, which is why the sorting goes quickly.',
        board: {
          title: 'Docket words and their stage',
          lines: [
            'Complaint; Summons Issued: pleadings and service',
            'Answer; Motion to Dismiss: pleadings and motions',
            'Rule 26(f) Report; Scheduling Order: discovery',
            'Motion for Summary Judgment; Order: motions',
            'Notice of Appeal; Judgment: the end',
          ],
        },
      },
      {
        say: 'Start with the complaint and pull out the gates. Everything you learned in the first lesson is in its first few pages, if you know where to look.',
        board: {
          title: 'Reading the complaint for the gates',
          lines: [
            'Jurisdiction paragraph: federal question or diversity?',
            'Citizenship of every party, stated',
            'The amount in controversy',
            'Personal jurisdiction and venue paragraphs',
          ],
        },
      },
      {
        check: {
          ask: 'A diversity complaint says the defendant is an LLC “organized in Delaware with its principal place of business in Texas.” What do you note?',
          replies: [
            'Diversity is complete',
            'It is a federal question',
            'It never states the LLC’s members’ citizenship, which is what counts for an LLC',
            'Venue is wrong',
          ],
          right: 2,
          why: 'An LLC has the citizenship of its members, so a complaint that gives only its state of organization and headquarters is incomplete. Courts often order it fixed.',
        },
      },
      { say: 'Next, each service entry. If the docket shows a return of service, you can work out when the answer was due, using the rule from unit two.' },
      { say: 'Real cases are full of extensions. A “Stipulation Extending Time” or an order granting more time changes the due date. Use the latest date set.' },
      {
        check: {
          ask: 'The defendant was served Monday, February 9. A stipulation extended its time to March 23. It filed its answer March 16. Timely?',
          replies: [
            'Late: it was due March 2',
            'Timely: the extended due date was March 23',
            'Impossible to tell',
            'Late: stipulations do not count',
          ],
          right: 1,
          why: 'An agreed extension, approved by the court where required, sets a new due date. March 16 is before March 23, so the answer was on time.',
        },
      },
      {
        say: 'Now how to write what you find. A good map reports the record. It does not guess at motives, and it never says who deserved to win.',
        board: {
          title: 'Write like the record',
          lines: [
            'Say: “The docket shows an answer filed March 16 (Dkt. 14).”',
            'Not: “The defendant stalled.”',
            'Every finding: what, when, and which entry',
            'Mark what you could not tell from the record',
          ],
        },
      },
      { say: 'Look up every rule you cite on Cornell’s Legal Information Institute and read its actual words. A rule number you have not read is a guess.' },
      { say: 'Expect surprises. Some entries are sealed, some documents are missing, and a filing date can differ from its entry date. Note it; never guess.' },
      { say: 'Keep a notes column for anything you cannot tell. An honest blank is worth more than a confident guess, and it tells your reader you were careful.' },
      {
        solve: {
          title: 'Compute a due date from the docket',
          prompt: 'A complaint is filed Tuesday, February 3, 2026. The docket shows the defendant was served Monday, February 9, 2026, and shows no extension and no Rule 12 motion. Under the 21-day rule, what day of March is the answer due?',
          answer: 2,
          unit: 'March',
          accept: ['March 2', 'March 2, 2026', 'Mar 2'],
          hints: [
            'The clock runs from service, not from filing. Start counting after February 9.',
            'February 2026 has 28 days. Count 21 days from February 9 and check what weekday it is.',
          ],
          solution: 'February 9 + 21 days = Monday, March 2, 2026 (19 days takes you to February 28, two more to March 2). It is a weekday, so no roll. An answer filed March 2 or earlier is timely.',
          after: 'Now check the docket: when was the answer actually filed? That comparison is your audit’s first row.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: why should your timeline say “the docket shows” instead of “the defendant delayed”?',
          look: ['record', 'docket', 'guess', 'motive', 'evidence'],
          model: 'The docket tells what was filed and when, not why. Words like “delayed” claim to know motives, which the record cannot show. Reporting only what the entries say keeps the work accurate and fair.',
        },
      },
      { say: 'Fill every row, then compute the deadlines you can. Anything you cannot tell goes in a notes column. Next lesson, you check all of it.' },
    ],
    recap: [
      'Read the docket in order, sort each entry into a stage, and attach the rule that governs it, reading the rule’s own words.',
      'Pull the gates from the complaint: the jurisdiction basis, each party’s citizenship, the amount, and the venue and personal jurisdiction paragraphs.',
      'Compute due dates from service, use any extension, and write findings as what the docket shows, with the entry number.',
    ],
    words: [
      { term: 'docket entry', means: 'one numbered line in the docket recording a filing or an order' },
      { term: 'return of service', means: 'the filed proof that a defendant was served, with the date' },
      { term: 'stipulation', means: 'a written agreement between the parties, filed with the court' },
      { term: 'stage', means: 'the phase of a case: pleadings, discovery, motions, trial or appeal' },
      { term: 'finding', means: 'a fact you report from the record, with its source' },
    ],
    homework: {
      deed: 'Fill at least 25 rows of your timeline and compute three deadlines',
      how: '1) Work down your case’s docket and enter at least 25 rows with the date, the entry text, the stage, the rule and a link. 2) From the complaint, write one short paragraph each on jurisdiction, personal jurisdiction and venue. 3) Compute three deadlines, such as the answer, and compare each with the actual filing date. 4) Put anything unclear in a notes column.',
      link: 'https://www.law.cornell.edu/rules/frcp',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'law301-15',
    title: 'Project, step 3: audit your dates, sources and claims',
    minutes: 13,
    goals: [
      'Recompute every date without looking at your first answer',
      'Check each row for a source and each claim for a rule',
      'Tighten a memo so a stranger can follow it',
    ],
    steps: [
      {
        say: 'A lawyer’s work is checked before it leaves the office. Today you check yours the same way, in three passes, each hunting a different mistake.',
        board: {
          title: 'Lesson 15: Audit Your Map',
          lines: [
            'Pass 1: recompute every date',
            'Pass 2: every row has a source, every claim a rule',
            'Pass 3: a stranger reads the memo',
            'Fix it, then say what you could not tell',
          ],
        },
      },
      {
        say: 'Pass one is dates. Cover your first answer and compute the date again from the rule. Then compare the two.',
        board: {
          title: 'Pass 1: recompute',
          lines: [
            'Cover your sheet’s answer',
            'Count from the rule, not from memory',
            'Roll weekends and holidays correctly',
            'Compare; if they differ, find out why',
          ],
        },
      },
      {
        check: {
          ask: 'Your sheet says an answer was due March 2. Your recount says March 3. What is your first step?',
          replies: [
            'Keep the later date',
            'Find why: re-read the rule and recount each day, checking weekends and holidays',
            'Average the two',
            'Delete the row',
          ],
          right: 1,
          why: 'A disagreement means one count is wrong, and the cause is usually the first day counted or a weekend. Find it, rather than choosing.',
        },
      },
      { say: 'Pass two is sources. Every row has a docket number and a link, and every statement about the law cites a rule you have read. No source, no claim.' },
      { say: 'Remember the point of an audit. It is not to prove you were right. It is to find where you were wrong while it is still cheap to fix.' },
      {
        say: 'Here are the usual errors, so you know what to hunt for. Most are small, and every one can change what your memo says.',
        board: {
          title: 'Typical errors to hunt',
          lines: [
            'Filing date, entry date and order date mixed up',
            '“Granted” and “granted in part” treated the same',
            'With prejudice and without prejudice swapped',
            'A weekend or holiday ignored in a count',
            'A rule cited that does not say what you claim',
          ],
        },
      },
      { say: 'Pass three is a stranger. Read your memo aloud: clumsy sentences show up at once. Then ask someone who knows no law to explain it back to you.' },
      {
        check: {
          ask: 'Your memo says, “The judge found Fastlane not at fault.” The docket says only, “Order granting motion to dismiss without prejudice.” What is wrong?',
          replies: [
            'Nothing: a dismissal means the defendant won',
            'It overstates: the order ended the claim on pleading grounds, not on who was at fault',
            'It should say “with prejudice”',
            'It should name the judge',
          ],
          right: 1,
          why: 'A dismissal without prejudice does not decide fault, and the plaintiff may refile. Report what the order says, and no more.',
        },
      },
      { say: 'Do not overreach. A procedural map says what happened and when, not who was right. Where the record is missing or sealed, say so plainly.' },
      { say: 'Fix things in order of consequence: a wrong date or wrong holding first, then missing sources, then wording. Do not polish a sentence that is false.' },
      { say: 'Keep a short change log of what you altered and why. Real offices do, and it shows your reader how carefully the work was done.' },
      {
        say: 'A strong memo is short and ordered, so a busy reader can see the answer first. Build yours in this order.',
        board: {
          title: 'The memo, in order',
          lines: [
            'The case, the court and how it ended',
            'Three findings, each with a docket cite',
            'One deadline met or missed, with the count',
            'What I could not tell from the record',
            'What I would look at next',
          ],
        },
      },
      { say: 'When you tighten it, cut a third. Swap legal jargon for plain words, but keep the rule number, so a lawyer can check you in seconds.' },
      {
        lab: {
          title: 'The audit at the bench',
          at: 0,
          intro: 'Come up to the bench. Odessa has three rows from a student’s draft. For each, you tell me whether it survives the audit.',
          steps: [
            {
              do: 'Read the first row',
              ask: 'The draft says, “Answer was late: due Feb 28.” Service was Monday, Feb 9; no extension; the answer was filed Monday, Mar 2. Does the row survive?',
              replies: ['Yes', 'No: 21 days from Feb 9 is Mar 2, so the answer was on time', 'No: it was due Mar 9'],
              right: 1,
              why: 'Twenty-one days after February 9 is March 2. The draft’s date was a miscount, and it would have accused a party of missing a deadline it met.',
            },
            {
              do: 'Read the second row',
              ask: 'The draft says, “Dismissed with prejudice.” The order says, “dismissed without prejudice.” What do you do?',
              replies: ['Leave it', 'Correct it to “without prejudice,” citing the order’s entry', 'Delete the row'],
              right: 1,
              why: 'The words matter: without prejudice means the claim can be filed again. Quote the order exactly, with its docket number.',
            },
            {
              do: 'Read the third row',
              ask: 'The draft says, “The Rule 12(b)(6) motion was denied because the evidence showed the light was red.” What is wrong?',
              replies: ['Nothing', 'A 12(b)(6) motion tests the complaint, not evidence, so the explanation is wrong', 'Nothing was wrong with the date'],
              right: 1,
              why: 'The judge assumes the complaint’s facts are true and weighs no evidence. If the order gave reasons, quote them instead of guessing.',
            },
            {
              do: 'Stamp the audit',
              see: 'Odessa stamps the page in red. “Three rows, three catches,” she says. “That is what an audit is for. Better here than in front of a judge.”',
            },
          ],
          record: 'In your own words: which of these three mistakes would you be most likely to make, and how will you catch it?',
          after: 'The same three habits catch nearly all of it: recount, quote the record, and do not explain what the order did not.',
        },
      },
      {
        solve: {
          title: 'Check a deadline in the record',
          prompt: 'An order granting a motion to dismiss was entered Wednesday, April 8, 2026. It gave the plaintiff 14 days to file an amended complaint. What day of April was the last day to file?',
          answer: 22,
          unit: 'April',
          accept: ['April 22', 'April 22, 2026', 'Apr 22'],
          hints: [
            'Do not count April 8 itself. Add 14 days.',
            'April 8 plus 14 is April 22. Check that it is a weekday: April 8 was a Wednesday.',
          ],
          solution: 'April 8 + 14 days = Wednesday, April 22, 2026, a weekday, so no rolling is needed. An amended complaint filed April 22 or earlier was timely.',
          after: 'Now look at the docket: when was it actually filed? That row belongs in your audit.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: why is “recompute without looking” better than “double-check”?',
          look: ['recompute', 'bias', 'same', 'mistake', 'fresh'],
          model: 'Looking at your first answer makes you repeat its mistake. Counting fresh, then comparing, shows a disagreement if there is an error, and gives you something to investigate.',
        },
      },
      { say: 'Go through all three passes on your sheet and memo, fix what you find, and keep a short list of what you changed. Next time you finish the project.' },
    ],
    recap: [
      'Pass one recomputes every date from the rule without looking at your first answer; a disagreement means find the cause, not pick one.',
      'Pass two gives every row a docket source and every legal claim a rule you have read; watch for prejudice, granted-in-part and weekend errors.',
      'Pass three has a stranger read your memo; report what the record shows, never who was right, and say what you could not tell.',
    ],
    words: [
      { term: 'with prejudice', means: 'a dismissal that stops the claim from being filed again' },
      { term: 'without prejudice', means: 'a dismissal that leaves the plaintiff free to refile' },
      { term: 'overreach', means: 'claiming more than the record shows' },
      { term: 'cite', means: 'point to the exact source for a statement' },
      { term: 'audit trail', means: 'the chain of sources that lets another person check your work' },
    ],
    homework: {
      deed: 'Audit your sheet and memo: recount ten dates and cite every row',
      how: '1) Recompute ten dates from scratch, covering your earlier answers, and note any that differ. 2) Give every row a docket number and a link, and every rule you cite a link to its text. 3) Read your memo aloud, then ask a friend who knows no law to explain it back. 4) Keep a list of every change you made.',
      link: 'https://www.law.cornell.edu/rules/frcp/rule_6',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'law301-16',
    title: 'Project, step 4: finish it, show it, and say it',
    minutes: 13,
    goals: [
      'Assemble the project into one clean packet',
      'Write a résumé line and a sixty-second story about it',
      'Say honestly what the project shows and what to learn next',
    ],
    steps: [
      {
        say: 'Work is only worth what someone can see. Today you package yours so a hiring manager, an instructor or a lawyer can understand it in two minutes.',
        board: {
          title: 'Lesson 16: Finish and Show',
          lines: [
            'Assemble the packet',
            'Write the résumé line',
            'Tell the sixty-second story',
            'Choose what to learn next',
          ],
        },
      },
      {
        say: 'Put it in a fixed order, with the memo first, because that is what a busy reader opens. Combine it all into one PDF.',
        board: {
          title: 'The packet',
          lines: [
            '1. One-page cover memo',
            '2. The timeline, exported to PDF',
            '3. The gates analysis, half a page',
            '4. The deadline audit, as a table',
            '5. Notes: sources, and what I could not tell',
          ],
        },
      },
      { say: 'Name it so it sorts and means something: YourName_ProceduralMap_v1.pdf. A file called “final2” makes a poor first impression.' },
      { say: 'Clean it before you share it. Use only public records, and remove any home address, birth date or medical detail. When in doubt, leave it out.' },
      { say: 'Add a footer: “Student project using public court records. Not legal advice.” It is honest, and no one will mistake it for law work.' },
      {
        check: {
          ask: 'Which of these belongs in your packet?',
          replies: [
            'A party’s home address copied from an exhibit',
            'Docket numbers, your timeline and your findings, with sources',
            'A note on who should have won',
            'A private message from a lawyer',
          ],
          right: 1,
          why: 'The packet shows your method, sources and findings. Private details and opinions about who was right do not belong, and neither do things you were not given.',
        },
      },
      {
        say: 'For a résumé, name the work in one line: a strong verb, what you made, how big it was, the tool, and the result.',
        board: {
          title: 'A résumé bullet',
          lines: [
            'Mapped a federal civil case (47 docket entries) in Google',
            'Sheets, tying each entry to the Federal Rules of Civil',
            'Procedure; audited 12 deadlines and wrote a two-page',
            'memo from public court records',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is strongest?',
          replies: [
            'Studied the law',
            'Did a project on civil procedure',
            'Mapped a federal civil case (47 docket entries); audited 12 deadlines against the rules',
            'Helped with a lawsuit',
          ],
          right: 2,
          why: 'It has a verb, a size and a result, and it says no more than is true. The others are vague, and the last one claims work you did not do.',
        },
      },
      { say: 'Label it a project, not a job. List it under Projects on your résumé and keep the PDF where you can share a link or attach it.' },
      {
        say: 'In an interview, tell it in sixty seconds, with a shape: why you did it, what you did, a mistake you caught, and what you learned.',
        board: {
          title: 'The 60-second story',
          lines: [
            'Why I did it',
            'What I picked, and how I worked',
            'One mistake I caught and fixed',
            'What I learned, and what I would do next',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks, “Tell me about a mistake you caught.” Which answer is best?',
          replies: [
            'I don’t make mistakes',
            'I recounted a deadline, found I had counted the first day, fixed it and rechecked the rest',
            'My computer glitched',
            'I don’t remember',
          ],
          right: 1,
          why: 'A specific mistake, how you found it and what you did next shows care and honesty. It is exactly what an audit is for.',
        },
      },
      { say: 'Be honest about what it shows. It proves you can read a docket and the Federal Rules and check your work. It does not let you advise anyone.' },
      { say: 'Only licensed lawyers practice law. A paralegal works under one. That is the shape of the job, and employers value people who know it.' },
      { say: 'To go further: Evidence and Trial Advocacy are taught in this very room. Paralegal certificates and national credentials, or law school, can follow.' },
      {
        code: {
          title: 'Write your two résumé bullets',
          kind: 'write',
          prompt: 'Write two résumé bullets for your project, as two short paragraphs. Each starts with a strong verb, and at least one includes a number from your own work.',
          starter: 'Verb + what you made + how big + the tool + the result.\n\n(Second bullet.)',
          tests: [
            { name: 'Two bullets, as two paragraphs', paragraphs: [2, 2] },
            { name: 'A reasonable length', words: [30, 110] },
            { name: 'Mentions the docket or the case', uses: 'docket|case', flags: 'i' },
            { name: 'Includes at least one number', uses: '\\d' },
            { name: 'Mentions the memo, the audit or the timeline', uses: 'memo|audit|timeline', flags: 'i' },
          ],
          hints: [
            'Start with a verb like Mapped, Built, Audited or Wrote.',
            'Put in a real number: how many docket entries, how many deadlines you checked.',
          ],
          solution: 'Mapped a federal civil case (47 docket entries) in Google Sheets, tying each entry to the Federal Rules of Civil Procedure.\n\nAudited 12 filing deadlines against the rules and wrote a two-page memo summarizing the case from public court records.',
          review: 'Look for: strong verbs, a real number, the tool, no overclaiming (not legal work), and two bullets that say different things.',
          after: 'Those two lines are the project in a sentence each. They are yours to keep, and to improve each time you learn more.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the four beats of your sixty-second story in your own words: why, what, a mistake, and what you learned.',
          example: 'Why: I wanted proof I could read real court records. What: I mapped a case. Mistake: I miscounted a deadline. Learned: recount fresh.',
        },
      },
      { say: 'You began this class learning which court hears a case. You finish with real work and the words to explain it. That is what a course should do.' },
    ],
    recap: [
      'Assemble one clean PDF: a cover memo first, then the timeline, gates analysis and deadline audit, with sources and notes on what you could not tell.',
      'Describe the project as a project, with a strong verb, a size and the tool, and no claim to have practiced law.',
      'Tell it in sixty seconds: why, what you did, a mistake you caught and fixed, and what you learned and will do next.',
    ],
    words: [
      { term: 'packet', means: 'the finished set of documents you share, in a fixed order' },
      { term: 'portfolio', means: 'a collection of your work you can show to an employer or school' },
      { term: 'résumé bullet', means: 'one line naming a thing you did, with a verb, a size and a result' },
      { term: 'paralegal', means: 'a trained professional who assists lawyers and works under a lawyer’s supervision' },
      { term: 'unauthorized practice of law', means: 'giving legal advice or acting as a lawyer without a license' },
    ],
    homework: {
      deed: 'Finish the packet as one PDF and record your 60-second story',
      how: '1) Assemble the packet in the order on the board: memo, timeline, gates analysis, deadline audit, notes. 2) Remove private details, add the footer, and save as one PDF with a clear name. 3) Add the project and your best bullet to your résumé under Projects. 4) Record yourself telling the story in 60 seconds on your phone, listen once, and note one thing to improve.',
      link: 'https://www.courtlistener.com',
    },
  },
];

export const EXAM = [
  {
    ask: 'A Nevada plaintiff sues a corporation incorporated in Delaware with headquarters in Nevada, for $300,000, on a state-law claim. Can she file in federal court?',
    replies: [
      'Yes: the amount is over $75,000',
      'Yes: Delaware is a different state',
      'Only if the company agrees',
      'No: the company is also a Nevada citizen, so diversity is not complete',
    ],
    right: 3,
    why: 'A corporation is a citizen of both its state of incorporation and its headquarters state. Nevada on both sides defeats complete diversity.',
  },
  {
    ask: 'A federal judge notices on appeal that the case never met the requirements of subject-matter jurisdiction, although neither side ever objected. What happens?',
    replies: [
      'The judgment is vacated: the defect cannot be waived',
      'The judgment stands: the parties waived it',
      'The case is sent to a jury',
      'The appeal is dismissed as late',
    ],
    right: 0,
    why: 'Subject-matter jurisdiction limits the court’s power. Parties cannot waive or create it, and a court must notice it at any stage.',
  },
  {
    ask: 'A Texas company sells a product to an Ohio buyer through its own Ohio-directed website, shipping to customers there daily. An Ohio buyer is hurt by it. Is it likely subject to personal jurisdiction in Ohio?',
    replies: [
      'No: it is based in Texas',
      'Only if its owner lives in Ohio',
      'Yes, specific jurisdiction: it reaches into Ohio on purpose and the claim arises from those sales',
      'No: websites never create jurisdiction',
    ],
    right: 2,
    why: 'Purposeful contacts with the state, from which the claim arises, support specific jurisdiction. Home state is only one place a company can be sued.',
  },
  {
    ask: 'A defendant files an answer that never mentions that the court lacks personal jurisdiction over him. Months later he tries to raise it. What is the likely result?',
    replies: [
      'It succeeds: it can be raised any time',
      'It is waived by not raising it in the first Rule 12 response',
      'It succeeds if the judge agrees to hear it',
      'It succeeds only on appeal',
    ],
    right: 1,
    why: 'Personal jurisdiction, venue and service objections are waived under Rule 12(h)(1) if left out of the first motion or answer.',
  },
  {
    ask: 'Maria sues on Monday, March 2. She finally serves Fastlane through its registered agent 100 days later. Fastlane moves to dismiss for late service. What does Rule 4(m) say?',
    replies: [
      'Service is timely whenever done before trial',
      'Due within 90 days of filing; else dismissal without prejudice or an order to serve, unless good cause',
      'Service has no deadline if a waiver was sent',
      'Service is due in 21 days',
    ],
    right: 1,
    why: 'Rule 4(m) gives 90 days after the complaint is filed. Late service risks dismissal without prejudice unless good cause is shown.',
  },
  {
    ask: 'A complaint alleges that Defendant owned a van that his employee drove carelessly, injuring Plaintiff. The answer says “Denied” to every paragraph, though he owns the van. The problem?',
    replies: [
      'None: a general denial is always allowed',
      'He must admit everything',
      'He should have waited until trial',
      'He may not deny what he knows is true; he must admit what is true and deny only the rest',
    ],
    right: 3,
    why: 'Rule 8(b)(4) requires a party to admit the part that is true and deny the rest. Blanket denials of known facts risk sanctions.',
  },
  {
    ask: 'In discovery, which tool most directly lets a lawyer ask follow-up questions as the witness speaks and see how he sounds?',
    replies: [
      'A deposition',
      'An interrogatory',
      'A request for production',
      'A request for admission',
    ],
    right: 0,
    why: 'A deposition is live, oral and under oath. Interrogatories and admissions are written, so no follow-up is possible.',
  },
  {
    ask: 'In litigation, a company deletes two years of employee texts a week after receiving a demand letter that threatens to sue. What is the likely consequence?',
    replies: [
      'None: texts are not discoverable',
      'The case is automatically dismissed',
      'Sanctions, since it knew of the claim and had a duty to preserve evidence',
      'Only the lawyer may be punished',
    ],
    right: 2,
    why: 'The duty to preserve starts when litigation is reasonably expected. Rule 37(e) allows sanctions for losing electronic evidence, and an intent to deprive can bring severe ones.',
  },
  {
    ask: 'After discovery, both sides’ depositions conflict about who ran the light. Fastlane moves for summary judgment. What should the judge do?',
    replies: [
      'Grant it: the defendant is more credible',
      'Dismiss for failure to state a claim',
      'Grant it for the plaintiff',
      'Deny it: there is a genuine dispute of material fact for the jury',
    ],
    right: 3,
    why: 'When reasonable jurors could believe either account, summary judgment is denied. Choosing between witnesses is the jury’s job.',
  },
  {
    ask: 'A court enters final judgment on Tuesday, June 2. Maria wants to appeal to the circuit court. By what date must she file her notice of appeal?',
    replies: [
      'June 23, 21 days later',
      'July 17, 45 days later',
      'July 2, 30 days later',
      'There is no deadline',
    ],
    right: 2,
    why: 'A federal notice of appeal is due 30 days after entry of the judgment (60 if the United States is a party). June 2 plus 30 days is July 2.',
  },
  {
    ask: 'A Utah plaintiff sues an LLC, organized in Delaware, whose two members are citizens of Utah and Texas, for $200,000 on a state-law claim. Can she sue in federal court on diversity?',
    replies: [
      'Yes: the LLC is organized in Delaware',
      'Yes: one member is from Texas',
      'No: an LLC takes every member’s citizenship, and one member is a Utah citizen',
      'No: an LLC can never be sued in federal court',
    ],
    right: 2,
    why: 'An LLC has the citizenship of each member. A Utah member means a Utah LLC against a Utah plaintiff, so diversity is not complete.',
  },
  {
    ask: 'A Texas plaintiff sues an Ohio corporation, headquartered in Ohio, in an Ohio state court for $200,000 on a state-law claim. The corporation wants to remove to federal court. What is the result?',
    replies: [
      'It may remove: diversity is complete',
      'It may not: a defendant is a citizen of the state where the suit was filed',
      'It may remove only with the plaintiff’s consent',
      'It may remove only after 90 days',
    ],
    right: 1,
    why: 'The forum-defendant rule bars removal on diversity when a served defendant is a citizen of the forum state, even though the diversity is complete.',
  },
  {
    ask: 'A defendant files a Rule 12(b)(6) motion on day 10 after service. The judge denies it on Monday, June 8. By when must the defendant answer?',
    replies: [
      'Monday, June 15',
      'Tuesday, June 9',
      'The original 21st day, already past',
      'Monday, June 22',
    ],
    right: 3,
    why: 'The motion paused the clock. Rule 12(a)(4) gives 14 days after the court denies it: June 8 plus 14 is Monday, June 22.',
  },
  {
    ask: 'Maria served her complaint on March 2. Fastlane served its answer on March 20. On April 6, can Maria amend her complaint without anyone’s permission?',
    replies: [
      'Yes: it is within 21 days after the answer was served',
      'No: she always needs the judge’s leave',
      'No: no amendments are allowed after an answer',
      'Only if Fastlane signs a consent',
    ],
    right: 0,
    why: 'Rule 15(a)(1)(B) allows one amendment as of right within 21 days after service of the answer. April 6 is day 17.',
  },
  {
    ask: 'A party has served 20 interrogatories, counting discrete subparts, and wants to serve 8 more without any agreement or court order. What is the problem?',
    replies: [
      'None: the limit is 50',
      'The total of 28 exceeds the limit of 25, unless the other side agrees or the court allows it',
      'Interrogatories can be served only once',
      'The limit applies only to depositions',
    ],
    right: 1,
    why: 'Rule 33(a)(1) caps interrogatories at 25 including discrete subparts. More requires a stipulation or the court’s leave.',
  },
  {
    ask: 'Final judgment is entered Wednesday, April 1, 2026. A timely Rule 59(e) motion is filed April 20 and denied Monday, May 11. By what date must the notice of appeal be filed?',
    replies: [
      'May 1',
      'May 11',
      'Wednesday, June 10',
      'July 20',
    ],
    right: 2,
    why: 'A timely Rule 59 motion pauses the appeal clock. The new 30 days run from the order denying it: May 11 plus 30 days is June 10.',
  },
  {
    ask: 'A stranger phones the firm and asks you, a paralegal, “Should I sue my landlord?” What is the best reply?',
    replies: [
      'Yes, landlords usually lose',
      'Wait a year first',
      'It depends on the amount',
      'I can’t give legal advice; an attorney would have to review it, and I can take down the details',
    ],
    right: 3,
    why: 'Judging whether to sue is legal advice, which only a lawyer may give. A paralegal gathers facts and refers the question to the attorney.',
  },
  {
    ask: 'In reviewing documents, you find an email from Maria to her lawyer asking for advice. A request calls for it. What does the firm do?',
    replies: [
      'Withhold it, claim the privilege and describe it on a privilege log without revealing its contents',
      'Produce it with the others',
      'Destroy it',
      'Say nothing about it',
    ],
    right: 0,
    why: 'Rule 26(b)(5)(A) requires a party withholding privileged material to say so and describe it enough for the other side to assess the claim. Never destroy it.',
  },
  {
    ask: 'Fastlane serves a Rule 68 offer of $50,000 plus costs. Maria ignores it and wins $40,000 at trial. What follows?',
    replies: [
      'Nothing: such offers have no effect',
      'Fastlane must pay double the verdict',
      'Maria must pay the costs Fastlane incurred after the offer',
      'The verdict is void',
    ],
    right: 2,
    why: 'Her judgment was not more favorable than the offer, so under Rule 68(d) she pays the costs incurred after it was made.',
  },
  {
    ask: 'In your project timeline you wrote, “The court found Fastlane at fault.” The docket entry says only, “Order granting motion to dismiss without prejudice.” What is the best fix?',
    replies: [
      'Leave it: a dismissal means the defendant lost',
      'Write that the court dismissed the claim without prejudice (cite the entry) and say nothing about fault',
      'Delete the row',
      'Change it to “with prejudice”',
    ],
    right: 1,
    why: 'Report only what the record shows. A dismissal without prejudice does not decide fault, and the plaintiff may refile.',
  },
];
