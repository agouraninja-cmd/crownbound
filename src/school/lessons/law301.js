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
];
