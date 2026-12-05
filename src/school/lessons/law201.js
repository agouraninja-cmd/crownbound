// LAW 201 — Constitutional Law. Professor Harlan Benally, the Judge’s Chambers
// in the Gavelrock Courthouse (stations: the demonstration table, the judge’s
// desk; Noor the third-year student; the constitution, the gavel, the Miranda
// card on show). Judicial review and Marbury v. Madison; who holds which power
// (Congress, the President, the states); due process, equal protection and the
// three levels of review; the First Amendment's speech, press and religion
// clauses, worked as a problem. American law, as it is today. The shape of a
// lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'law201-1',
    title: 'Judicial review: Marbury v. Madison and who decides',
    minutes: 12,
    goals: [
      'Tell the story of Marbury v. Madison and what the Court decided',
      'Explain judicial review: why a court can strike down a law',
      'Say what limits the power: a real case, and no advisory opinions',
    ],
    steps: [
      {
        say: 'Welcome to the Judge’s Chambers. I’m Professor Benally. Sit anywhere — and yes, that is a pocket Constitution in my jacket. I carry it always.',
        board: {
          title: 'LAW 201 · Lesson 1: Who Decides?',
          lines: [
            'Marbury v. Madison (1803)',
            'Judicial review: courts can strike down laws',
            'Why the Constitution beats an ordinary statute',
            'The limits: a real case, no advisory opinions',
          ],
        },
      },
      { say: 'Here is a question the Constitution never answers in words. When Congress passes a law that breaks the Constitution, who says so?' },
      { say: 'Look at the text on the table. Nowhere does it say, “The courts may strike down laws.” Yet that is how America has worked for over two hundred years.' },
      {
        say: 'The answer begins with a political fight in 1801. Here are the facts.',
        board: {
          title: 'The story, 1801',
          lines: [
            'President Adams loses the election of 1800 to Jefferson',
            'In his last days Adams appoints many judges',
            'William Marbury is named a justice of the peace for D.C.',
            'His commission is signed and sealed, but not delivered',
            'The new Secretary of State, James Madison, keeps it',
          ],
        },
      },
      { say: 'Marbury wanted his job. So he asked the Supreme Court itself for an order telling Madison to hand it over. That order is called a writ of mandamus.' },
      { say: 'He went straight to the Supreme Court, skipping the lower courts, because a law from 1789 — the Judiciary Act, Section 13 — seemed to let him.' },
      { say: 'The Chief Justice was John Marshall. He had been Adams’s Secretary of State and handled those commissions. Today he would step aside. He did not.' },
      {
        say: 'Marshall answered three questions, in this order. The order is the whole trick.',
        board: {
          title: 'Marshall’s three questions',
          lines: [
            '1. Does Marbury have a right to the job?  Yes.',
            '2. Does the law give him a remedy?  Yes.',
            '3. Can the Supreme Court give it, in this case?  No.',
            'Why not? Section 13 collides with Article III.',
          ],
        },
      },
      { say: 'Article III lists the few cases the Court hears first: ambassadors, other diplomats, and cases where a state is a party. All else it hears on appeal.' },
      { say: 'Section 13 said the Court could also issue mandamus orders in the first instance — adding to that list. Marbury’s case was in neither group.' },
      {
        check: {
          ask: 'Congress passes a law letting any citizen start a tax dispute directly in the Supreme Court. Under Marbury’s reasoning, what happens?',
          replies: ['The law is valid, since Congress writes the courts’ rules', 'The Court must follow it until the people amend the Constitution', 'The law is void because it adds to the Court’s Article III first-hearing list', 'The law is valid only if the President signs it'],
          right: 2,
          why: 'Article III fixes the Court’s original jurisdiction, and Congress cannot enlarge it by statute. That is exactly how Section 13 fell.',
        },
      },
      { say: 'Now the heart of it. If a statute and the Constitution clash, which one does a judge follow? He cannot follow both.' },
      {
        say: 'His answer, in one of the most quoted lines in American law:',
        board: {
          title: 'Judicial review',
          lines: [
            '“It is emphatically the province and duty of the',
            'judicial department to say what the law is.”',
            'If a law conflicts with the Constitution, the Constitution wins',
            'Judicial review: a court may declare a law unconstitutional',
          ],
        },
      },
      { say: 'His logic: the Constitution is the people’s fundamental law. If Congress could rewrite it by statute, a written constitution would limit nothing.' },
      { say: 'And look at the political skill. Jefferson’s side won the case — Marbury got no job. But the Court took a power that no one has taken away since.' },
      {
        lab: {
          title: 'Marshall’s test, at the table',
          at: 0,
          intro: 'Come to the demonstration table. Two papers lie side by side. Let’s do what Marshall did: hold the statute up against the Constitution.',
          steps: [
            {
              do: 'Read the Article III paper',
              see: 'It says: “In all Cases affecting Ambassadors, other public Ministers and Consuls, and those in which a State shall be Party, the supreme Court shall have original Jurisdiction.” All other cases: appellate.',
            },
            {
              do: 'Read the Section 13 paper',
              see: 'A summary of Section 13 of the Judiciary Act of 1789: the Supreme Court may issue writs of mandamus to officers of the United States. Marbury read that as covering his case.',
            },
            {
              do: 'Place Marbury’s case',
              ask: 'Marbury is a private citizen suing a federal officer. Is that case on Article III’s list of first-hearing cases?',
              replies: ['Yes — mandamus is on the list', 'No — it is among “all the other Cases”', 'Yes — Madison is a diplomat'],
              right: 1,
              why: 'Neither an ambassador nor a state is a party. By Article III’s own words, the Court hears such cases only on appeal.',
            },
            {
              do: 'Compare the two papers',
              ask: 'If Section 13 lets the Court hear Marbury’s case first, how do the papers relate?',
              replies: ['They agree', 'They conflict', 'Section 13 only repeats Article III'],
              right: 1,
              why: 'Section 13 would give the Court a first-hearing power Article III withholds. A statute and the Constitution cannot both be followed.',
            },
            {
              do: 'Choose which paper controls',
              ask: 'Both cannot be followed. Which does the judge follow, and what happens to the other?',
              replies: ['The statute; it is newer', 'The Constitution; the conflicting part of the statute is void', 'Neither; the judge sends it back to Congress'],
              right: 1,
              why: 'The higher law wins. Marshall held that part of Section 13 unconstitutional and refused to apply it. Marbury lost his case on that ground.',
            },
          ],
          record: 'In your own words: why does the Constitution beat an ordinary law?',
          after: 'That is the whole method of judicial review. Compare the law to the Constitution, then follow the higher one.',
        },
      },
      { say: 'Judicial review has limits. A court acts only in a real case: an actual dispute between parties really affected (“cases” and “controversies”).' },
      {
        check: {
          ask: 'A voter asks the Supreme Court: “Please tell us whether this bill, not yet passed, would be constitutional.” What does the Court do?',
          replies: ['Rules at once, since the question is important', 'Declines: there is no real case yet, and courts do not give advisory opinions', 'Asks the President for permission to rule', 'Rules, but only if two-thirds of Congress agree'],
          right: 1,
          why: 'Federal courts do not answer hypothetical questions. The person must have a real injury and a real dispute — what lawyers call standing.',
        },
      },
      { say: 'Judicial review does not stop at Congress. Courts also strike down state laws and the actions of presidents and police that break the Constitution.' },
      {
        check: {
          ask: 'A state law violates the U.S. Constitution. A resident harmed by it sues. May a federal court strike the law down?',
          replies: ['No — only Congress can undo state laws', 'No — states are not bound by the Constitution', 'Only if the state legislature agrees', 'Yes — judicial review reaches state laws too'],
          right: 3,
          why: 'The Constitution is supreme over state law as well. Courts have struck down state laws for two centuries.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A friend says, “Judges are not elected, so they have no business striking down laws.” How would you answer?',
          look: ['Constitution', 'supreme', 'Marbury', 'case', 'limits'],
          model: 'The Constitution is the higher law and everyone is bound by it, including Congress. In Marbury, the Court said someone must decide when a statute breaks it, and that is the courts’ job. The power has limits: courts act only in real cases, not on hypotheticals, and the people can amend the Constitution.',
        },
      },
      {
        code: {
          title: 'Marbury in a few sentences',
          kind: 'write',
          prompt: 'In three to five sentences, explain what the Court decided in Marbury v. Madison and why it matters. Name the case, the Constitution and the word “unconstitutional.”',
          starter: '',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Names Marbury', uses: 'Marbury' },
            { name: 'Mentions the Constitution', uses: 'Constitution' },
            { name: 'Says a law was unconstitutional or void', uses: 'unconstitutional|void|invalid', flags: 'i' },
          ],
          hints: [
            'Start with who sued whom and what Marbury wanted.',
            'Then say what was wrong with Section 13: it added to the Court’s powers beyond what Article III allows.',
            'End with why it matters: courts can strike down laws that break the Constitution.',
          ],
          solution: 'William Marbury asked the Supreme Court to order James Madison to deliver his commission as a judge. The Court held that the part of the Judiciary Act that let it hear his case first was unconstitutional, because it added to the Court’s powers beyond what the Constitution allows. The case matters because it established judicial review: when a law conflicts with the Constitution, the courts follow the Constitution.',
          review: 'Look for: the facts in one sentence, the clash of statute and Article III, and judicial review named as the result.',
          after: 'Good. Three sentences, and you could explain it at a dinner table. That is the test of understanding.',
        },
      },
      { say: 'Next time: the Constitution also divides power, among Congress, the President and the states. We will learn to sort who may do what.' },
    ],
    recap: [
      'Marbury v. Madison (1803): the Court found Section 13 of the Judiciary Act conflicted with Article III, and refused to apply it.',
      'Judicial review: when a law conflicts with the Constitution, a court follows the Constitution and the law is void.',
      'It applies to federal and state laws, but only in real cases with real parties. Courts give no advisory opinions.',
    ],
    words: [
      { term: 'judicial review', means: 'the power of courts to declare a law or government act unconstitutional' },
      { term: 'writ of mandamus', means: 'a court order telling an official to do a duty the law requires' },
      { term: 'original jurisdiction', means: 'the power to hear a case first, with no lower court before it' },
      { term: 'appellate jurisdiction', means: 'the power to review a decision of a lower court' },
      { term: 'case or controversy', means: 'Article III’s requirement of a real dispute between real parties' },
      { term: 'advisory opinion', means: 'a ruling on a hypothetical question; federal courts do not give them' },
      { term: 'standing', means: 'the right to sue: a real injury, caused by the defendant, that a court can fix' },
    ],
    homework: {
      deed: 'Read Article III, Section 2 of the Constitution and Marbury’s summary',
      how: 'Read Article III, Section 2, Clause 2 (original jurisdiction) on the National Constitution Center’s site. Then read a short summary of Marbury v. Madison. Write three lines: what Article III lists, what Section 13 added, and who won the case.',
      link: 'https://constitutioncenter.org/the-constitution',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'law201-2',
    title: 'Dividing power: Congress, the President, the states',
    minutes: 13,
    goals: [
      'Name the main powers of Congress, the President and the states',
      'Use McCulloch, the Commerce Clause and the Tenth Amendment to sort a power',
      'Place a presidential action on Justice Jackson’s three-part scale',
    ],
    steps: [
      {
        say: 'The Constitution limits government, and it divides power so no one holds it all. Three holders: Congress, the President, the states.',
        board: {
          title: 'Lesson 2: Dividing Power',
          lines: [
            'Congress: enumerated powers, plus “necessary and proper”',
            'The President: Article II',
            'The states: the rest — the police power',
            'Sort first by WHO is acting',
          ],
        },
      },
      { say: 'Start with a basic idea. The national government has only the powers the Constitution gives it. Those are called enumerated — listed — powers.' },
      {
        say: 'Article I, Section 8 lists most of Congress’s. These are the ones to know.',
        board: {
          title: 'Congress: Article I, Section 8',
          lines: [
            'Tax and spend; borrow money',
            'Regulate commerce among the states',
            'Declare war; raise and support armies',
            'Coin money; set up post offices; make bankruptcy laws',
            'Make all laws “necessary and proper” to carry these out',
          ],
        },
      },
      { say: 'That last clause matters most. In McCulloch v. Maryland, in 1819, Congress had created a national bank. The Constitution never mentions a bank.' },
      { say: 'The Court said: Congress may choose reasonable means to carry out its listed powers. A bank helps it tax, borrow and coin money. So the bank stands.' },
      { say: 'Maryland tried to tax the bank. The Court held a state may not tax a valid federal institution. So: implied powers, and supremacy.' },
      {
        say: 'The big one is the Commerce Clause: power to regulate commerce among the states. Courts have read it broadly — but not without limits.',
        board: {
          title: 'The Commerce Clause',
          lines: [
            'Congress may regulate the channels of interstate commerce',
            'and its tools, and things in it (trucks, planes, the internet)',
            'and activity that substantially affects interstate commerce',
            'Wickard (1942): home-grown wheat, in the aggregate, counts',
            'Lopez (1995): a school gun ban was not about commerce',
          ],
        },
      },
      {
        check: {
          ask: 'Congress bans possessing a gun near any school, with no tie to commerce. Under United States v. Lopez, the 1995 case, what is the likely result?',
          replies: ['Valid — Congress has a general police power', 'Struck down — it is not economic activity affecting commerce', 'Valid — guns cross state lines', 'Struck down — guns may never be regulated'],
          right: 1,
          why: 'Lopez held the 1990 Gun-Free School Zones Act exceeded Congress’s commerce power. Congress may still regulate guns when it ties a law to interstate commerce.',
        },
      },
      { say: 'Now the states. They need no list. The Tenth Amendment keeps for the states or the people the powers not given to the national government.' },
      { say: 'The states’ main power is the police power: to protect health, safety and welfare. Traffic, schools, marriage licenses, most crimes: mostly state.' },
      { say: 'Valid federal law beats a conflicting state law. But Congress may not order states to carry out federal programs. That is anti-commandeering.' },
      {
        lab: {
          title: 'Sorting cards: who holds the power?',
          at: 1,
          intro: 'Come to the judge’s desk. Noor has pulled four cards from my sorting game. Sort each to Congress, the President or the states, and say why.',
          steps: [
            {
              do: 'Turn over card one',
              ask: 'A state sets the age at which a person can get a marriage license. Whose power?',
              replies: ['Congress — it regulates family life', 'The President — it is an executive matter', 'The states — it falls under their police power'],
              right: 2,
              why: 'Family law is classic state territory under the police power. Nothing in Article I, Section 8 or Article II gives it to the national government.',
            },
            {
              do: 'Turn over card two',
              ask: 'Congress sets a nationwide rule for airlines flying between states. Whose power?',
              replies: ['Congress — it regulates commerce among the states', 'The states — each airport is local', 'The President — he commands air travel'],
              right: 0,
              why: 'Airlines are instrumentalities of interstate commerce. This is the Commerce Clause at its center.',
            },
            {
              do: 'Turn over card three',
              ask: 'Congress orders every state’s police to carry out federal background checks on buyers. Can it?',
              replies: ['Yes — federal law is supreme', 'No — Congress cannot commandeer state officers to run a federal program', 'Yes — the states agreed in the Constitution'],
              right: 1,
              why: 'In Printz v. United States (1997) the Court struck down just such a requirement. Congress may regulate people. It may not conscript the states’ officials.',
            },
            {
              do: 'Turn over card four',
              see: 'It reads: “The President negotiates a treaty with another nation.” Under Article II he may negotiate; it takes two-thirds of the Senate to approve it. A shared power, with a check.',
            },
          ],
          record: 'In your own words: how do you tell a state power from a federal one?',
          after: 'You sorted cleanly. When you are unsure, ask: is this on the federal list? If not, it likely sits with the states.',
        },
      },
      { say: 'Now the President. Article II: carry out the laws, command the military, make treaties and appointments with the Senate, veto bills, grant pardons.' },
      {
        say: 'But how much power does a President have when the Constitution is silent? In Youngstown (1952), Justice Jackson gave the best answer we have.',
        board: {
          title: 'Jackson’s three zones (Youngstown, 1952)',
          lines: [
            '1. President acts WITH Congress’s approval: strongest',
            '2. Congress silent: a twilight zone; depends on the case',
            '3. President acts AGAINST Congress’s will: weakest',
            'Truman seized the steel mills in the Korean War — zone 3',
            'The Court said no: only Congress makes the law',
          ],
        },
      },
      {
        check: {
          ask: 'Congress passes a law banning a certain weapons sale. The President orders the sale anyway, claiming his own authority. Which zone is this?',
          replies: ['Zone 1: with Congress’s approval', 'Zone 2: Congress silent', 'Zone 3: against Congress’s will, so his power is at its lowest', 'None; presidents may always act'],
          right: 2,
          why: 'Congress has spoken against it. The President may rely only on powers the Constitution gives him alone, and courts look hard at such claims.',
        },
      },
      { say: 'A method for any power question. Who is acting? Where does that actor get the power? Does something higher block it?' },
      {
        solve: {
          title: 'Overriding a veto',
          prompt: 'Congress passes a bill. The President vetoes it. To override, each house needs two-thirds. All 435 House members vote. How many yes votes does the House need?',
          answer: 290,
          unit: 'votes',
          hints: [
            'Two-thirds of 435 is 435 × 2 ÷ 3.',
            '435 × 2 = 870, and 870 ÷ 3 = 290 exactly.',
            'Check one lower: 289 ÷ 435 is a hair under two-thirds. So you need 290.',
          ],
          solution: 'Two-thirds of 435 = 435 × 2 ÷ 3 = 870 ÷ 3 = 290. With 289 votes you have just under two-thirds (about 66.4%), so you need 290. (The Senate needs 67 of 100.)',
          after: 'Exactly. The rule is two-thirds of those present and voting. When everyone votes, it comes to 290 and 67.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your own three-step method for sorting a power question, in your own words.',
          example: 'Who is acting? Does the Constitution give that actor the power? Does a higher rule block it?',
        },
      },
      { say: 'Next time: even a power the government clearly has can be used badly. Due process and equal protection limit how.' },
    ],
    recap: [
      'Congress holds enumerated powers (tax, spend, commerce, war) plus the means that are necessary and proper (McCulloch, 1819).',
      'The Commerce Clause is broad but not unlimited (Wickard 1942, Lopez 1995). The states keep the police power; Congress may not commandeer them.',
      'A President acts with Congress (strongest), in silence (twilight), or against Congress (weakest) — Jackson’s test in Youngstown, 1952.',
    ],
    words: [
      { term: 'enumerated powers', means: 'the powers the Constitution lists for the national government' },
      { term: 'Necessary and Proper Clause', means: 'lets Congress choose reasonable means to carry out its listed powers' },
      { term: 'Commerce Clause', means: 'gives Congress power to regulate commerce among the states' },
      { term: 'police power', means: 'a state’s power to protect health, safety and welfare' },
      { term: 'Tenth Amendment', means: 'powers not given to the nation nor denied to the states stay with the states or the people' },
      { term: 'anti-commandeering', means: 'Congress may not force state governments to carry out federal programs' },
      { term: 'veto', means: 'the President’s refusal to sign a bill; Congress can override with two-thirds of each house' },
    ],
    homework: {
      deed: 'Sort five real laws into federal, state or both',
      how: 'Pick five rules that touch you: a speed limit, the drinking age, income tax, a marriage license, airline safety. For each, write whether it is federal, state or both, and the power it rests on. Check one on a government website.',
      link: 'https://www.usa.gov/branches-of-government',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'law201-3',
    title: 'Due process and equal protection: levels of review',
    minutes: 13,
    goals: [
      'Tell procedural due process, substantive due process and equal protection apart',
      'Match a law to rational basis, intermediate or strict scrutiny',
      'Apply the right test to a new case and say why',
    ],
    steps: [
      {
        say: 'We know who may act. Today: how they may treat people. Two phrases in the Fourteenth Amendment do most of the work.',
        board: {
          title: 'Lesson 3: Due Process and Equal Protection',
          lines: [
            '14th Amendment: no state may deprive any person of life,',
            'liberty or property without due process of law',
            'or deny anyone the equal protection of the laws',
            'Three levels of review: how hard a court looks',
          ],
        },
      },
      { say: 'One rule first. These limits bind only the government — lawyers call it “state action” — not private people. Your boss or a store is not bound.' },
      {
        say: 'Due process has two meanings. Procedural: how does the government decide? Substantive: may it take that right at all?',
        board: {
          title: 'Two kinds of due process',
          lines: [
            'Procedural: the HOW — notice, a hearing, a fair decider',
            'Substantive: the WHETHER — fundamental rights are protected',
            '   whatever the procedure (marriage, raising children)',
            'The 14th binds states; the 5th binds the national government',
          ],
        },
      },
      {
        say: 'Procedure first. If the government takes something important from you, it owes you a fair process.',
        board: {
          title: 'Procedural due process',
          lines: [
            'Notice: you are told what is proposed and why',
            'A chance to be heard before a neutral decision-maker',
            'More at stake means more process',
            'Goss v. Lopez (1975): a short school suspension needs',
            'notice and a chance to tell your side',
          ],
        },
      },
      {
        check: {
          ask: 'A public school suspends a student for five days without telling him why or letting him respond. What is the strongest claim?',
          replies: ['Procedural due process: he got no notice and no chance to be heard', 'None — students have no constitutional rights', 'Equal protection: other students were not punished', 'Substantive due process: school is a fundamental right'],
          right: 0,
          why: 'In Goss v. Lopez the Court held that even a brief public-school suspension needs notice and an informal chance to respond.',
        },
      },
      { say: 'Substantive due process is harder. Some liberties are protected whatever the procedure: rights “deeply rooted in this Nation’s history and tradition.”' },
      { say: 'Marriage and raising children are examples. The area is contested: in Dobbs (2022) the Court held abortion is not such a right, overruling Roe.' },
      { say: 'Equal protection asks that government treat like people alike. But every law draws lines, like a driving age. So which lines are suspect?' },
      {
        say: 'Courts answer with three levels of review. Memorize this table. It organizes most of constitutional law.',
        board: {
          title: 'Three levels of review',
          lines: [
            'RATIONAL BASIS: legitimate goal, rationally related',
            '   most laws; age, wealth, business rules. Usually upheld.',
            'INTERMEDIATE: important goal, substantially related',
            '   sex-based laws. Government must show a strong reason.',
            'STRICT: compelling goal, narrowly tailored. Rarely survives.',
          ],
        },
      },
      { say: 'Strict scrutiny covers laws that classify by race or national origin, and laws that burden a fundamental right. The government must prove its case.' },
      { say: 'Brown v. Board (1954) ended school segregation. Loving v. Virginia (1967) struck down bans on interracial marriage. Race gets the hardest look.' },
      {
        check: {
          ask: 'A state makes its police officers retire at 55. They sue under equal protection. Which level applies, and who likely wins?',
          replies: ['Strict scrutiny; the officers win', 'Intermediate scrutiny; the officers win', 'Rational basis; the state likely wins, since age is not a suspect class', 'No review; police are exempt'],
          right: 2,
          why: 'Age is not a suspect class, so the state needs only a rational reason, such as fitness. The Court upheld retirement at 50 for state police in Mass. Board of Retirement v. Murgia.',
        },
      },
      {
        lab: {
          title: 'The dial of scrutiny',
          at: 0,
          intro: 'Come to the demonstration table. A dial has three settings. For each law on the cards, set the dial, then predict what the court does.',
          steps: [
            {
              do: 'Place card one on the dial',
              ask: 'A city bans food trucks from parking within 100 feet of a school. Which setting?',
              replies: ['Rational basis', 'Intermediate scrutiny', 'Strict scrutiny'],
              right: 0,
              why: 'No suspect class and no fundamental right. It is ordinary economic regulation, so the city only needs a rational reason, such as safety or traffic.',
            },
            {
              do: 'Place card two on the dial',
              ask: 'A state nursing school admits only women. Which setting?',
              replies: ['Rational basis', 'Intermediate scrutiny', 'Strict scrutiny'],
              right: 1,
              why: 'Sex-based classifications get intermediate scrutiny. In Mississippi University for Women v. Hogan (1982) the Court struck down just such a policy.',
            },
            {
              do: 'Place card three on the dial',
              ask: 'A state issues driver’s licenses on different terms depending on race. Which setting?',
              replies: ['Rational basis', 'Intermediate scrutiny', 'Strict scrutiny'],
              right: 2,
              why: 'Racial classifications trigger strict scrutiny. The state must show a compelling reason and the narrowest means. Almost none survive.',
            },
            {
              do: 'Watch the dial turn',
              see: 'At the rational-basis setting the needle barely moves — nearly every law is upheld. At strict, almost every law fails. The setting picked in advance often decides the case.',
            },
          ],
          record: 'In your own words: why does picking the level of review matter so much?',
          after: 'Right. Most of the fight in a real case is about which level applies. The rest follows.',
        },
      },
      { say: 'One more point: equal protection needs discriminatory purpose, not just uneven effects. Washington v. Davis (1976).' },
      {
        solve: {
          title: 'Name the level',
          prompt: 'A county refuses to issue business permits to people of one national origin. Name the level of review a court applies, in one word: rational, intermediate or strict.',
          answer: 'strict',
          accept: ['strict scrutiny', 'Strict'],
          hints: [
            'Ask what the law sorts people by. National origin is on the same list as race.',
            'Race and national origin classifications are suspect classes.',
            'Suspect classes get the highest level: the answer is strict.',
          ],
          solution: 'The law classifies by national origin, a suspect classification. Such laws get strict scrutiny: the government must show a compelling interest and that the law is narrowly tailored. Very few laws pass.',
          after: 'Yes. And note the order: classify the law first, then pick the level, then the result nearly follows.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Why does the Court review a law that classifies by race far more strictly than one that classifies by age?',
          look: ['suspect', 'history', 'strict', 'rational', 'burden'],
          model: 'Race has a long history of being used to hurt people, so racial classifications are treated as suspect and get strict scrutiny: the government must show a compelling interest and a narrow fit. Age has no such history, so a law need only be rationally related to a legitimate goal, and the challenger carries the burden.',
        },
      },
      { say: 'Next time: the First Amendment. Speech, press and religion, and the method courts use to work a speech case.' },
    ],
    recap: [
      'Procedural due process: notice and a hearing before government takes life, liberty or property. Substantive due process protects fundamental rights.',
      'Equal protection: the government must treat like people alike. It binds the government, not private actors.',
      'Rational basis (most laws), intermediate (sex), strict (race, national origin, fundamental rights). The level usually decides the case.',
    ],
    words: [
      { term: 'due process', means: 'fair process, and respect for fundamental rights, before the government takes life, liberty or property' },
      { term: 'equal protection', means: 'the rule that government must treat like people alike' },
      { term: 'state action', means: 'conduct by the government; the Constitution’s rights limit it, not private actors' },
      { term: 'rational basis review', means: 'the lowest test: a legitimate goal and a rational link to it' },
      { term: 'intermediate scrutiny', means: 'an important goal and a substantial link; used for sex classifications' },
      { term: 'strict scrutiny', means: 'a compelling goal and a narrowly tailored law; used for race and fundamental rights' },
      { term: 'suspect class', means: 'a group, such as a race, whose classification is treated with the highest suspicion' },
    ],
    homework: {
      deed: 'Find one law and decide which level of review would apply',
      how: 'Find a real law or policy — a state law, a school rule, a city rule. Write what it classifies people by, whether a fundamental right is involved, which level of review fits, and whether it would likely pass. Four lines.',
      link: 'https://www.law.cornell.edu/constitution/amendmentxiv',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'law201-4',
    title: 'The First Amendment: speech, press and religion',
    minutes: 14,
    goals: [
      'Work a free-speech problem in steps: government, category, content, test',
      'Name the main kinds of speech with less or no protection',
      'Explain the two religion clauses: establishment and free exercise',
    ],
    steps: [
      {
        say: 'Today the freedom people name first. I keep the text in my jacket, so let me read the First Amendment’s opening line.',
        board: {
          title: 'Lesson 4: The First Amendment',
          lines: [
            '“Congress shall make no law respecting an establishment of',
            'religion, or prohibiting the free exercise thereof; or',
            'abridging the freedom of speech, or of the press …”',
            'It binds all government now, through the 14th Amendment',
          ],
        },
      },
      { say: 'Two things. It says “Congress,” but courts apply it to the states and every branch since the 1920s. And it limits government only.' },
      { say: 'So when a private company removes a post or fires someone for what they said, the First Amendment is not the issue. No state action.' },
      {
        say: 'Here is the method. Work a speech case in this order, every time.',
        board: {
          title: 'The free-speech problem, step by step',
          lines: [
            '1. Is the government doing the restricting?',
            '2. Is it speech, or expressive conduct?',
            '3. Is it in a category with little or no protection?',
            '4. Is the law about content, or only time, place, manner?',
            '5. Apply the test: strict or intermediate',
          ],
        },
      },
      { say: 'Step three: a few categories get little or no protection: incitement, true threats, defamation, obscenity, fighting words. A short list, on purpose.' },
      {
        say: 'Know three by their tests. Fighting words (insults likely to start a fight) and obscenity are just as narrow. None is “whatever people dislike.”',
        board: {
          title: 'Less or unprotected speech',
          lines: [
            'Incitement: aimed at imminent lawless action, and likely to',
            '   cause it (Brandenburg, 1969)',
            'True threats: a serious expression of intent to harm',
            'Defamation: false statements of fact that harm a reputation',
            '   (public officials must show actual malice: Sullivan, 1964)',
          ],
        },
      },
      { say: 'Offensive speech is not on the list. The Court has protected it again and again, as with flag burning in Texas v. Johnson (1989).' },
      {
        check: {
          ask: 'At a rally, a speaker says, “Someday, someone should overthrow this government.” No crowd is stirred to act. Is it unprotected incitement?',
          replies: ['Yes — it advocates lawbreaking', 'Yes — any call to overthrow is banned', 'No — it is general advocacy, not aimed at imminent action and unlikely to cause it', 'Yes, if the listeners disagree'],
          right: 2,
          why: 'Brandenburg: advocacy of lawbreaking is protected unless it is directed to inciting imminent lawless action and is likely to produce it.',
        },
      },
      { say: 'Step four picks the test. A content-based law targets a message or subject. A content-neutral law restricts only time, place or manner.' },
      {
        say: 'The test follows from step four.',
        board: {
          title: 'Content-based vs. content-neutral',
          lines: [
            'Content-based: strict scrutiny — compelling interest,',
            '   narrowly tailored. Almost always struck down.',
            'Content-neutral (time, place, manner): intermediate —',
            '   significant interest, narrowly tailored, other ways left open',
            'Viewpoint discrimination: worst of all',
          ],
        },
      },
      {
        check: {
          ask: 'A city bans amplified sound in residential areas after 10 p.m., whatever the message. What is the best analysis?',
          replies: ['Content-based; strict scrutiny; it fails', 'Content-neutral; intermediate review; it likely survives', 'Unprotected speech; no review at all', 'Invalid, because any limit on speech is forbidden'],
          right: 1,
          why: 'The rule ignores the message and leaves daytime and other ways to speak. A reasonable time, place and manner rule like this usually stands.',
        },
      },
      { say: 'Students speak too. In Tinker v. Des Moines (1969), black armbands were protected: schools may generally punish speech only if it disrupts school.' },
      {
        lab: {
          title: 'The judge’s desk: rule on three cases',
          at: 1,
          intro: 'Come to the judge’s desk. Noor has put three speech cases in my tray. You are the judge. Run each through the steps.',
          steps: [
            {
              do: 'Open case one',
              ask: 'A city council bans picket signs criticizing the mayor, but allows all other signs. Which test applies, and the likely result?',
              replies: ['Content-neutral; it stands', 'Content-based, even viewpoint-based; strict scrutiny; it falls', 'Unprotected speech; no review'],
              right: 1,
              why: 'It singles out one message: criticism of the mayor. Viewpoint discrimination is the hardest kind to defend, and political criticism sits at the First Amendment’s core.',
            },
            {
              do: 'Open case two',
              ask: 'A private company fires an employee for a rude political post on her own account. Does the First Amendment protect her job?',
              replies: ['Yes — free speech covers everyone', 'No — a private employer is not the government, so there is no state action', 'Yes — but only after a trial'],
              right: 1,
              why: 'The First Amendment limits the government. A private employer is not bound by it. State law or a union contract may add protection, but not the Constitution.',
            },
            {
              do: 'Open case three',
              ask: 'A public high school suspends a student for wearing a quiet protest armband that disturbs no one. Result?',
              replies: ['Valid; schools control all speech', 'Invalid under Tinker; there was no substantial disruption', 'Valid if the principal disagrees with the message'],
              right: 1,
              why: 'Tinker protects student speech unless it materially and substantially disrupts school or invades others’ rights. A quiet armband did neither.',
            },
            {
              do: 'Write your ruling',
              see: 'Noor slides a blank order across. A good ruling names the rule, applies it to the facts and states the result — in plain words. Judges rise or fall on their reasons.',
            },
          ],
          record: 'In your own words: what are the first two questions in any free-speech problem?',
          after: 'Good rulings. Notice that your first question was not “is it fair?” but “who is acting?” That discipline is the craft.',
        },
      },
      { say: 'The press is protected too. Stopping a story before it runs is prior restraint, presumed invalid. The Pentagon Papers case (1971) is the example.' },
      {
        say: 'Now the First Amendment’s other half. The religion clauses pull in two directions.',
        board: {
          title: 'Two religion clauses',
          lines: [
            'Establishment: government may not set up or favor a religion',
            '   (a state-written school prayer fails: Engel, 1962)',
            'Free exercise: government may not punish religious belief',
            '   Neutral laws for everyone usually stand (Smith, 1990)',
            '   Laws that target religion face strict scrutiny',
          ],
        },
      },
      { say: 'The balance is delicate and has shifted. In 2022 the Court held a coach’s quiet personal prayer on the field was protected. Read recent cases.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain why a ban on a protest sign about the mayor gets strict scrutiny, but a nighttime noise limit usually does not.',
          look: ['content', 'viewpoint', 'neutral', 'time', 'strict', 'intermediate'],
          model: 'The sign ban targets a message, so it is content-based and gets strict scrutiny: a compelling interest and a narrow fit, which it cannot meet. The noise limit ignores the message and only controls when and how loudly, so it is content-neutral and gets intermediate review, which it usually passes.',
        },
      },
      {
        code: {
          title: 'Write the ruling',
          kind: 'write',
          prompt: 'A city bans all signs on public sidewalks that mention an election. In three to five sentences, say whether it is content-based or content-neutral, which test applies, and the likely result.',
          starter: '',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Says content-based', uses: 'content[- ]based', flags: 'i' },
            { name: 'Names strict scrutiny', uses: 'strict', flags: 'i' },
            { name: 'States a result', uses: 'unconstitutional|struck|fails|invalid|void', flags: 'i' },
          ],
          hints: [
            'Ask whether the ban depends on what the signs say.',
            'A rule about election signs targets a subject, so it is content-based.',
            'Strict scrutiny asks for a compelling interest and a narrow fit; such bans almost always fail.',
          ],
          solution: 'The ban is content-based, because it applies only to signs that discuss elections. Content-based laws get strict scrutiny, so the city must show a compelling interest and a narrowly tailored rule. A ban on political signs on sidewalks, a classic public forum, almost certainly fails that test. A court would likely strike it down as unconstitutional.',
          review: 'Look for the right classification, strict scrutiny named and its two parts, and a clear result.',
          after: 'That is a real ruling in four sentences. Courts write exactly this, only longer.',
        },
      },
      { say: 'You now have the main tools: who decides, who holds power, how hard a court looks, and how to work a speech case. Carry a pocket Constitution.' },
    ],
    recap: [
      'The First Amendment limits government, not private actors. Work a speech case in steps: government, speech, category, content, test.',
      'Few categories lose protection: incitement, true threats, defamation, obscenity, fighting words. Offensive speech is protected.',
      'Content-based laws get strict scrutiny; time, place and manner rules, intermediate. Religion has two clauses: establishment and free exercise.',
    ],
    words: [
      { term: 'content-based', means: 'a law that restricts speech because of its message or subject' },
      { term: 'content-neutral', means: 'a law that restricts only the time, place or manner of speech' },
      { term: 'viewpoint discrimination', means: 'targeting one side of an issue; the hardest restriction to justify' },
      { term: 'incitement', means: 'speech aimed at and likely to cause imminent lawless action; unprotected' },
      { term: 'prior restraint', means: 'a government order stopping speech before it is published; presumed invalid' },
      { term: 'public forum', means: 'a place, like a park or sidewalk, held open for speech' },
      { term: 'Establishment Clause', means: 'government may not set up or favor a religion' },
      { term: 'Free Exercise Clause', means: 'government may not punish people for their religious beliefs or practice' },
    ],
    homework: {
      deed: 'Read the First Amendment and apply the steps to a real news story',
      how: 'Find a current news story about a speech or religion dispute with the government. Write the five steps and answer each for that story. Say how you think a court would rule and why. Five to eight lines.',
      link: 'https://www.law.cornell.edu/constitution/first_amendment',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'law201-5',
    title: 'Briefing a real case: Tinker, from facts to a test',
    minutes: 13,
    goals: [
      'Brief a constitutional case: facts, issue, holding and reasoning',
      'State a holding as a rule that is no wider than the facts',
      'Test a new set of facts against a case with a swap-the-facts check',
    ],
    steps: [
      {
        say: 'Welcome back. Unit one gave you tools. Now we wear them in, until they are habits. Today we take a real opinion apart and put it to work.',
        board: {
          title: 'LAW 201 · Lesson 5: Brief a Case',
          lines: [
            'One real case: Tinker v. Des Moines (1969)',
            'Brief it: Facts, Issue, Holding, Reasoning',
            'State the holding as a rule, no wider than the facts',
            'Then use it on facts the Court never saw',
          ],
        },
      },
      { say: 'In a courtroom nobody wins by saying, “The Court likes free speech.” You win by saying what a case held, and why it covers your facts.' },
      {
        say: 'Here are the facts. Keep only the ones that matter.',
        board: {
          title: 'Tinker: the facts (December 1965)',
          lines: [
            'Students in Des Moines, Iowa plan black armbands',
            'Their protest: the Vietnam War',
            'The school hears of it and bans armbands first',
            'Students wear them anyway and are suspended',
            'They are quiet. The Court sees no real disruption of class',
          ],
        },
      },
      { say: 'The students were Mary Beth Tinker, thirteen, her brother John, fifteen, and Christopher Eckhardt, sixteen. They sued the school district.' },
      { say: 'Lower courts sided with the school. The Supreme Court took the case and, in 1969, ruled for the students, seven to two.' },
      {
        say: 'Now the issue. A good issue is a yes-or-no question with the key facts in it. Then the holding answers it.',
        board: {
          title: 'Tinker: issue and holding',
          lines: [
            'Issue: May a public school punish students for quietly',
            'wearing armbands that protest a war?',
            'Holding: No, unless the school shows the speech would',
            'materially and substantially disrupt school work or discipline',
          ],
        },
      },
      { say: 'The reasoning came next. Wearing an armband is speech. And the Court said students do not shed their rights at the schoolhouse gate.' },
      { say: 'A school may not ban speech from mere fear of a fuss. An undifferentiated fear of disturbance is not enough. The school needs real evidence.' },
      {
        check: {
          ask: 'Which sentence states Tinker’s holding best?',
          replies: ['Schools can never punish student speech', 'Students may say anything they like at school', 'A public school may not punish quiet protest without a real, substantial disruption', 'Armbands are protected in every setting'],
          right: 2,
          why: 'A holding is the rule that decided the case, as wide as the facts and no wider. The first two overreach, and the last skips the school setting.',
        },
      },
      { say: 'Why does that matter? Because the holding is what binds the next court. The rest of the opinion is color, and a careful lawyer knows which is which.' },
      {
        lab: {
          title: 'Tinker against fresh facts',
          at: 0,
          intro: 'Come to the demonstration table. Three fact cards lie there. We will hold each one against the Tinker test, the way a lawyer does.',
          steps: [
            {
              do: 'Read card one: the silent T-shirt',
              see: 'A public high school suspends a student for a plain T-shirt backing a school-board candidate. The student sat quietly. No teacher reports any disruption.',
            },
            {
              do: 'Apply the Tinker test to card one',
              ask: 'Did the school show a material and substantial disruption?',
              replies: ['Yes, the shirt was political', 'No, so Tinker favors the student', 'Cannot tell without a jury'],
              right: 1,
              why: 'Being political is not a disruption. With no evidence of one, the facts match Tinker closely and the student likely wins.',
            },
            {
              do: 'Read card two: the hallway walkout',
              see: 'Two hundred students leave class together and fill the main hallway for forty minutes. Exams are stopped. Teachers cannot pass.',
            },
            {
              do: 'Apply the Tinker test to card two',
              ask: 'Could the school punish this under Tinker?',
              replies: ['No, it is still speech', 'Yes, a real disruption of school work is shown', 'Only if the students were violent'],
              right: 1,
              why: 'Tinker protects speech until it materially disrupts school. Stopped exams and a blocked hallway are that disruption, and no violence is needed.',
            },
            {
              do: 'Read card three: the private school',
              see: 'A private school with no government funds suspends a student for the same armband. The student sues under the First Amendment.',
            },
            {
              do: 'Check the threshold question',
              ask: 'What is the first problem with this student’s claim?',
              replies: ['No state action: a private school is not the government', 'Armbands are not speech', 'The student is too young to sue'],
              right: 0,
              why: 'The First Amendment limits government only. Tinker involved a public school. Another law or the school’s own contract might protect the student, but not the Constitution.',
            },
          ],
          record: 'In your own words: why does the order of the steps matter when you apply a case?',
          after: 'Government first, then the rule, then the facts. Skip a step and you can build a neat answer to the wrong question.',
        },
      },
      { say: 'Three mistakes I see all the time. First, stating the holding too wide. Second, copying facts that did not matter. Third, forgetting who the actor is.' },
      {
        say: 'My check for your own work I call swap the facts. Change one fact and ask whether the result changes.',
        board: {
          title: 'Swap the facts',
          lines: [
            'Change one fact in the case you are using',
            'Armband to a threat? Result changes: fact matters',
            'Armband to a button? Result stays: fact is not key',
            'The facts that move the result belong in your holding',
          ],
        },
      },
      {
        check: {
          ask: 'You swap Tinker’s armbands for black buttons and the result would not change. What do you learn?',
          replies: ['The case no longer applies', 'The armband is not a key fact; the rule covers any quiet symbolic protest', 'Buttons are unprotected', 'The holding was wrong'],
          right: 1,
          why: 'If a swapped fact leaves the result alone, that fact is not what the holding turns on. Keep your rule about the facts that do move the result.',
        },
      },
      {
        code: {
          title: 'Write Tinker’s holding as a rule',
          kind: 'write',
          prompt: 'Write the Issue and the Holding of Tinker for your brief. Start one paragraph with `Issue:` as a yes-or-no question and the next with `Holding:` as a rule that names the disruption test.',
          starter: 'Issue: \n\nHolding: ',
          tests: [
            { name: 'An Issue paragraph', uses: '^\\s*Issue:', flags: 'im' },
            { name: 'A Holding paragraph', uses: '^\\s*Holding:', flags: 'im' },
            { name: 'The issue is a question', uses: 'Issue:[^?]*\\?[\\s\\S]*Holding:', flags: 'i' },
            { name: 'Names a public school', uses: 'public school|school', flags: 'i' },
            { name: 'Names disruption', uses: 'disrupt|interfere', flags: 'i' },
            { name: 'Two paragraphs', paragraphs: [2, 2] },
            { name: '30 to 90 words', words: [30, 90] },
          ],
          hints: [
            'Put the key facts in the issue: a public school, students, a quiet protest, a punishment.',
            'Issue: May a public school punish students for ...? Holding: No, unless the school shows ...',
          ],
          solution: 'Issue: May a public school suspend students for quietly wearing armbands to protest a war?\n\nHolding: No. A public school may not punish student speech unless it shows that the speech would materially and substantially disrupt the work and discipline of the school. A fear of disturbance alone is not enough.',
          review: 'A good issue is a yes-or-no question holding the key facts. A good holding answers it as a rule for the next case: public school, quiet speech, no punishment without a real, substantial disruption.',
          after: 'Now a stranger could decide the next case from your two paragraphs. That is the standard.',
        },
      },
      { note: { prompt: 'Write your own three-step recipe for putting a case to work on new facts.', example: 'Is it government? What did the case hold, as a rule? Do my facts fit, or does a key fact differ?' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next lesson we turn to the two parts of the Constitution that sort power. Bring the case habit with you. We will use it every day from here.' },
    ],
    recap: [
      'A brief has four parts: facts that matter, a yes-or-no issue, a holding stated as a rule, and the Court’s reasoning.',
      'Tinker: a public school may not punish quiet student speech unless it shows a real, substantial disruption of school.',
      'Check your work two ways: confirm there is government action first, then swap one fact and see whether the result moves.',
    ],
    words: [
      { term: 'brief', means: 'a short written summary of a case: facts, issue, holding and reasoning' },
      { term: 'holding', means: 'the rule of law a court actually decided the case on' },
      { term: 'dicta', means: 'remarks in an opinion that were not needed to decide the case' },
      { term: 'symbolic speech', means: 'expression by conduct, like an armband, that carries a message' },
      { term: 'material and substantial disruption', means: 'Tinker’s test for when a school may limit student speech' },
    ],
    homework: {
      deed: 'Brief one Supreme Court case in four short parts',
      how: '1. Pick a Supreme Court case you have heard of, from the news or class. 2. Find its opinion free on Oyez or Cornell LII. 3. Write four short parts: facts, issue, holding, reasoning. 4. Make the holding a rule no wider than the facts. 5. Swap one fact and write whether the result would change. Keep the page; it is your writing sample.',
      link: 'https://www.oyez.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'law201-6',
    title: 'Whose power is it? Hard cases: Congress, President, states',
    minutes: 13,
    goals: [
      'Run the three-step power sort on facts with a twist',
      'Place a presidential act in one of Justice Jackson’s three categories',
      'Say when a federal law overrides a state law, and when it cannot',
    ],
    steps: [
      {
        say: 'Lesson two gave you the three-step sort for a power question. Today the facts get messy, because real disputes always are.',
        board: {
          title: 'LAW 201 · Lesson 6: Hard Power Cases',
          lines: [
            'The sort: who acts, what power, what limit',
            'Congress and commerce: Wickard, then Lopez',
            'The President: Jackson’s three categories',
            'State against federal: preemption and its limit',
          ],
        },
      },
      { say: 'Start with Congress and the Commerce Clause. In Wickard in 1942, a farmer grew extra wheat to feed his own animals. Congress had capped wheat.' },
      { say: 'The Court upheld the cap. Even one farmer’s wheat, added to everyone else’s, affects the national market. That is aggregation.' },
      { say: 'For decades almost nothing failed. Then in Lopez in 1995 the Court struck down a federal ban on guns near schools, a rare loss.' },
      { say: 'Keep both cases in your head. Wickard shows how far commerce reaches, and Lopez shows the reach has an edge. A good answer cites each.' },
      {
        say: 'The Court said the ban was not economic, and Congress had made no finding linking it to commerce. Here is the working map.',
        board: {
          title: 'What Congress may reach with commerce',
          lines: [
            'Channels: roads, rivers, the internet',
            'Things in commerce: trucks, goods, planes',
            'Activities that substantially affect commerce',
            'Economic acts count; purely local, non-economic ones do not',
            'Wickard: aggregated effect. Lopez: a limit, not a rule of ruin',
          ],
        },
      },
      {
        check: {
          ask: 'Congress bans selling counterfeit goods across state lines. Which Commerce Clause category is the best fit?',
          replies: ['Channels and things in commerce', 'None: it is purely local', 'Only the President’s foreign power', 'Only the Tenth Amendment'],
          right: 0,
          why: 'Goods that cross state lines are things in interstate commerce, and sales across lines use its channels. This is core commerce power, not a close case.',
        },
      },
      {
        say: 'Now the President. In 1952, during a war, President Truman seized the nation’s steel mills to stop a strike. The Court said no, in Youngstown.',
        board: {
          title: 'Jackson’s three categories (Youngstown)',
          lines: [
            '1. Congress has authorized it: power at its highest',
            '2. Congress is silent: a gray zone, test by the facts',
            '3. Congress has said no: power at its lowest',
            'Truman was in 3: Congress had refused that very power',
          ],
        },
      },
      { say: 'Truman argued that a war made seizing the mills urgent. The Court answered that urgency does not create a power Congress has refused to give.' },
      { say: 'Notice what the map does. It turns “does the President have this power?” into a question about what Congress has done. Always check Congress first.' },
      {
        solve: {
          title: 'Which Jackson category?',
          prompt: 'Congress passes a law forbidding the President to sell weapons to a named country. He sells them anyway. Which of Jackson’s categories (1, 2 or 3) is this?',
          answer: 3,
          hints: ['Ask first: has Congress approved, been silent, or said no?', 'Congress said no, so the President acts against its will: the lowest ebb.'],
          solution: 'Congress forbade the act, so he acts against its express will. That is category 3, where his power is at its lowest and he needs a power the Constitution gives him alone.',
          after: 'Category 3 is where the President almost always loses. That is the pattern to carry into any case.',
        },
      },
      { say: 'Last, the states. The Supremacy Clause makes valid federal law supreme, so it overrides a conflicting state law. That is preemption.' },
      {
        say: 'But preemption needs a valid federal law, and Congress cannot make the states work for it. That is anti-commandeering. Two tests, side by side.',
        board: {
          title: 'State against federal',
          lines: [
            'Is there a valid federal law on the point?',
            'Does the state law conflict with it, or does it fill the field?',
            'If yes: the federal law wins (Supremacy Clause)',
            'But Congress may not order state officials to enforce it',
            'It may regulate private people, or set conditions on money',
          ],
        },
      },
      {
        check: {
          ask: 'Congress orders every state police chief to run background checks for a federal program. Under anti-commandeering, what is the result?',
          replies: ['Valid, because federal law is supreme', 'Valid under the Commerce Clause', 'Invalid: Congress cannot force state officers to carry out federal law', 'Invalid only if the checks are costly'],
          right: 2,
          why: 'The Court held in Printz that Congress may not command state officials to run a federal program. It can regulate people directly or attach conditions to funding.',
        },
      },
      {
        code: {
          title: 'Sort a power in three steps',
          kind: 'write',
          prompt: 'A federal law forbids growing wheat on your own land for your own animals. A farmer sues. In 3 to 6 sentences sort it in three steps: who acts, which power, and which limit, naming Wickard.',
          starter: 'Congress passed the law, so it is probably fine.',
          tests: [
            { name: 'Names Congress as the actor', uses: 'Congress', flags: 'i' },
            { name: 'Names the Commerce Clause', uses: 'Commerce Clause|commerce', flags: 'i' },
            { name: 'Uses Wickard or aggregation', uses: 'Wickard|aggregat', flags: 'i' },
            { name: 'Names a limit or a possible challenge', uses: 'limit|Lopez|Tenth|economic|challenge', flags: 'i' },
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: '35 to 110 words', words: [35, 110] },
          ],
          hints: [
            'Step one: Congress is the actor. Step two: the Commerce Clause. Step three: what limit might the farmer raise?',
            'Wickard held that even home-grown wheat, added up across all farmers, affects the national market.',
          ],
          solution: 'Congress is the actor, so the question is whether the Constitution gave it this power. The Commerce Clause is the source. Under Wickard, even wheat grown for home use, added up across many farmers, substantially affects the national wheat market. The farmer’s best limit is Lopez, which says the activity must be economic. Wheat is, so the law likely stands.',
          review: 'A good answer names the actor, the power and the limit in that order, ties the power to Wickard’s aggregation idea, and shows where the other side would push, such as Lopez.',
          after: 'That is the sort, in four sentences. Think of it as a checklist you can run in a minute.',
        },
      },
      { explain: { ask: 'Why do we check what Congress has done before asking whether the President has a power?', look: ['Congress', 'Jackson', 'category', 'lowest', 'authorized'], model: 'In Youngstown, Justice Jackson said presidential power depends on Congress. If Congress approved, the power is at its highest. If Congress is silent, it is a gray zone. If Congress said no, it is at its lowest. So Congress’s action is the first fact to find.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Good. Next time we do the same with the harder dials: how closely a court looks at a law that sorts people into groups.' },
    ],
    recap: [
      'Commerce power reaches channels, things in commerce and economic acts that substantially affect it: Wickard’s reach, Lopez’s limit.',
      'Presidential power is read by what Congress has done: authorized, silent, or forbidden. Truman lost in Youngstown in category 3.',
      'Valid federal law overrides state law, but Congress cannot command state officials to run a federal program.',
    ],
    words: [
      { term: 'aggregation', means: 'counting an activity together with everyone doing it, to see its total effect on commerce' },
      { term: 'preemption', means: 'a valid federal law displacing a conflicting state law' },
      { term: 'Supremacy Clause', means: 'Article VI: the Constitution and valid federal law are the supreme law of the land' },
      { term: 'Youngstown categories', means: 'Jackson’s three levels of presidential power, by what Congress has done' },
      { term: 'commandeering', means: 'forcing state governments to carry out federal programs; not allowed' },
    ],
    homework: {
      deed: 'Sort three real powers: federal, presidential, state',
      how: '1. Find three current news items: a federal law, a presidential order, and a state law that touches the same topic as one of them. 2. For each write three lines: who acts, which power, which limit. 3. For the presidential order, say which of Jackson’s categories fits and why. 4. Mark each one likely valid, likely invalid, or unclear, and say what fact would change your mind. Keep it to one page.',
      link: 'https://www.law.cornell.edu/constitution/articlevi',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'law201-7',
    title: 'Which level of review? Sorting laws on the clock',
    minutes: 13,
    goals: [
      'Pick rational basis, intermediate or strict scrutiny for a fresh law',
      'Run the goal-and-fit test for the level you picked',
      'Spot the common slips in choosing the level',
    ],
    steps: [
      {
        say: 'You learned the three levels in lesson three. Today we use them fast, on fresh laws, the way a bar exam or a busy clerk would.',
        board: {
          title: 'LAW 201 · Lesson 7: Pick the Level',
          lines: [
            'Step 1: Government action? Step 2: What does it do?',
            'Classification by race or a fundamental right: strict',
            'Classification by sex: intermediate',
            'Everything else: rational basis',
          ],
        },
      },
      { say: 'Two questions pick the level. What kind of line does the law draw? And does it burden a fundamental right? The answers set the test.' },
      { say: 'Most laws draw ordinary lines, like age limits or business licenses. Those get rational basis: a legitimate goal and a rational link.' },
      {
        say: 'Here is the whole ladder at a glance. Learn the three rungs and what each one asks of the state.',
        board: {
          title: 'The ladder of review',
          lines: [
            'Rational basis: legitimate goal, rational link',
            'Intermediate: important goal, substantial link',
            'Strict: compelling goal, narrowly tailored',
            'The state wins easily at the bottom, rarely at the top',
          ],
        },
      },
      { say: 'In Murgia in 1976 the Court upheld a state rule forcing police officers to retire at fifty. Age is not a suspect class, so the challenger lost.' },
      {
        say: 'Sex classifications get the middle level. In Craig v. Boren a state let women buy weak beer at eighteen but men only at twenty-one. It fell.',
        board: {
          title: 'Intermediate scrutiny',
          lines: [
            'Law classifies by sex',
            'Goal must be important',
            'The law must be substantially related to it',
            'Craig v. Boren: stereotypes about drinking did not fit',
            'VMI case: “exceedingly persuasive justification”',
          ],
        },
      },
      { say: 'Race and national origin get strict scrutiny, and so do burdens on fundamental rights, such as voting or marriage. The state needs a compelling goal.' },
      { say: 'And the law must be narrowly tailored. Almost no law passes. In Loving, a state banned interracial marriage. Strict scrutiny ended it.' },
      {
        check: {
          ask: 'A city makes only men register for a volunteer program, and a man sues. Which level of review applies?',
          replies: ['Rational basis', 'Strict scrutiny', 'None: it is private', 'Intermediate scrutiny'],
          right: 3,
          why: 'The line is drawn by sex, and a city is the government. Sex classifications get intermediate scrutiny: an important goal and a substantial link.',
        },
      },
      {
        solve: {
          title: 'Pick the level',
          prompt: 'Let 1 mean rational basis, 2 intermediate and 3 strict. A state denies a driver’s license to anyone of one named race. Which number is the level of review?',
          answer: 3,
          hints: ['What kind of line does the law draw? A line by race.', 'Race classifications get the highest level of review.'],
          solution: 'The law classifies by race, so it gets strict scrutiny, level 3: a compelling goal and narrow tailoring. It would almost surely fail.',
          after: 'Race is the clearest trigger for the top level. The trick is the other cases, which we do next.',
        },
      },
      {
        lab: {
          title: 'Run three laws through the tiers',
          at: 1,
          intro: 'Come to the judge’s desk. Three statutes are clipped to the blotter. Pick a level for each, then check the fit.',
          steps: [
            {
              do: 'Read law A: a minimum age to lead tours',
              see: 'A county requires tour guides at its caves to be at least twenty-one, citing safety. A nineteen-year-old guide challenges it.',
            },
            {
              do: 'Pick the level for law A',
              ask: 'Which level of review fits a county age limit?',
              replies: ['Strict', 'Intermediate', 'Rational basis'],
              right: 2,
              why: 'Age is not a suspect class and no fundamental right is touched. Rational basis asks only for a legitimate goal and a rational link.',
            },
            {
              do: 'Read law B: a state limit on voting',
              see: 'A state requires voters to pass a fee-paid test. Some residents cannot afford the fee and sue.',
            },
            {
              do: 'Pick the level for law B',
              ask: 'Voting is a fundamental right. What level applies to a heavy burden on it?',
              replies: ['Rational basis', 'Strict scrutiny, or close to it', 'No review at all'],
              right: 1,
              why: 'Voting is fundamental, so a serious burden on it gets close, strict review. Poll taxes were struck down for this reason.',
            },
            {
              do: 'Read law C: a rule for sex-only classes',
              see: 'A public nursing school admits only women, saying it wants a supportive setting. A man sues.',
            },
            {
              do: 'Test the fit for law C',
              ask: 'Under intermediate scrutiny, what must the state show?',
              replies: ['A rational link', 'An exceedingly persuasive justification', 'Nothing; schools are exempt'],
              right: 1,
              why: 'When a state uses a sex classification, it must give an exceedingly persuasive justification. The Court said so when it opened the Virginia Military Institute to women.',
            },
          ],
          record: 'In your own words: what are the two questions you ask to pick a level?',
          after: 'Two questions, then the test. You will use that order again and again.',
        },
      },
      { say: 'Rational basis is not toothless, but it is gentle. A court will even invent a reason for the law. The challenger must negate every possible one.' },
      { say: 'One more input: a law neutral on its face but meant to hurt a group can trigger the higher level. That purpose is hard to prove.' },
      {
        say: 'Three slips to watch for. One: picking strict scrutiny because a law feels unfair. Two: ignoring the actor. Three: never running the test.',
        board: {
          title: 'Slips and checks',
          lines: [
            'Unfair is not a level. Look at the line the law draws',
            'No government action? Then no review at all',
            'Naming the level is half the answer',
            'Always finish: goal, then the fit, then a verdict',
          ],
        },
      },
      {
        check: {
          ask: 'A friend says a city’s fee on food trucks is “unfair, so it gets strict scrutiny.” What is the best reply?',
          replies: ['Agreed: unfair laws get strict scrutiny', 'No: an ordinary business rule gets rational basis, absent a right or class', 'No: food trucks are private', 'Strict, because it costs money'],
          right: 1,
          why: 'Levels follow the kind of line and the kind of right, not how fair a law feels. An ordinary business rule gets rational basis.',
        },
      },
      {
        code: {
          title: 'Write a one-paragraph analysis',
          kind: 'write',
          prompt: 'A state bans anyone over seventy from running a city’s bus system. In 3 to 6 sentences pick the level of review, give the test, and say whether the law probably survives.',
          starter: 'The law is unfair to older people.',
          tests: [
            { name: 'Names age', uses: 'age|older|seventy', flags: 'i' },
            { name: 'Picks rational basis', uses: 'rational basis|rational-basis', flags: 'i' },
            { name: 'Names a legitimate goal', uses: 'legitimate|goal|purpose|interest', flags: 'i' },
            { name: 'Reaches a verdict', uses: 'likely|probably|survive|uphold|upheld', flags: 'i' },
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: '35 to 110 words', words: [35, 110] },
          ],
          hints: [
            'Age is not a suspect class and no fundamental right is touched, so choose the lowest level.',
            'Rational basis: is the goal legitimate and is the link rational? Murgia upheld a rule much like this.',
          ],
          solution: 'The law draws a line by age. Age is not a suspect class and no fundamental right is at stake, so rational basis applies. The state’s goal, safe transport, is legitimate, and a link between age and the risks of the job is rational even if imperfect. Under Murgia, the law probably survives.',
          review: 'A good paragraph picks the level from the kind of line, states the test for that level, applies it to the goal and the fit, and ends in a verdict with a hedge such as probably.',
          after: 'Notice the order: line, level, test, verdict. That is a bar-exam answer in four moves.',
        },
      },
      { note: { prompt: 'Make a one-line cue card for each level of review, with one law it fits.', example: 'Rational: age limit for jobs. Intermediate: sex rule. Strict: race rule or voting limit.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Now you can set the dial in a minute. The last lesson of this unit goes to the freedom you will face most: speech, with real facts.' },
    ],
    recap: [
      'Pick the level from the kind of line and the right at stake: race or a fundamental right is strict, sex is intermediate, the rest is rational basis.',
      'Rational basis: legitimate goal, rational link. Intermediate: important goal, substantial link. Strict: compelling goal, narrow tailoring.',
      'Unfair is not a level. Name the actor first, then the level, then the test, then a verdict with a hedge.',
    ],
    words: [
      { term: 'narrow tailoring', means: 'the law is no broader than needed to reach its compelling goal' },
      { term: 'fundamental right', means: 'a right the Court treats as basic, such as voting or marriage, so burdens on it get strict review' },
      { term: 'substantially related', means: 'the fit needed under intermediate scrutiny' },
      { term: 'legitimate goal', means: 'a proper purpose for government, enough for rational basis' },
    ],
    homework: {
      deed: 'Pick the level of review for five real laws and test the fit',
      how: '1. Open your state legislature’s website or your city’s code and pick five laws that draw lines among people, such as age, license or residence rules. 2. For each, write the line it draws, the level of review and why. 3. For two, run the whole test: goal, then fit, then a verdict. 4. Mark where you are unsure. Keep it on one page.',
      link: 'https://www.law.cornell.edu/wex/equal_protection',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'law201-8',
    title: 'Speech problems under pressure: forums, threats, tests',
    minutes: 14,
    goals: [
      'Sort a place into traditional, designated, limited or nonpublic forum',
      'Apply the time, place and manner test and the incitement test',
      'Write a clear answer to a speech problem in the five steps',
    ],
    steps: [
      {
        say: 'Lesson four gave you the five steps for a speech problem. Today the pressure goes up, with places, threats and crowds in the facts.',
        board: {
          title: 'LAW 201 · Lesson 8: Speech Under Pressure',
          lines: [
            'The five steps, again: government, speech, category,',
            'content, test. Then two new tools:',
            'Forum: where the speech happens',
            'Tests: time, place and manner; incitement; true threats',
          ],
        },
      },
      {
        say: 'Before the new tools, say the five steps out loud once. They are your spine for every speech problem from here on.',
        board: {
          title: 'The five steps',
          lines: [
            '1. Government? 2. Speech? 3. A category with less protection?',
            '4. Content-based or content-neutral?',
            '5. Pick the test and apply it. State the result',
          ],
        },
      },
      { say: 'First, the place. Government can limit speech more on some property than others. Lawyers call this forum analysis.' },
      {
        say: 'Four kinds of forum. The kind sets how hard a court looks at a limit.',
        board: {
          title: 'The four forums',
          lines: [
            'Traditional: streets, parks, sidewalks. Hardest to limit',
            'Designated: government opens it for speech on purpose',
            'Limited: opened for certain groups or topics only',
            'Nonpublic: a jail or base. Reasonable, viewpoint-neutral',
          ],
        },
      },
      { say: 'In a park, content-neutral rules on time, place and manner pass if tailored to a significant interest and they leave other ways to speak.' },
      { say: 'That test comes from Ward in 1989. A city could control sound at a bandshell. It did not need the least restrictive way, just a good fit.' },
      {
        check: {
          ask: 'A city bans amplified sound within fifty feet of a hospital at night, whatever the speech says. Which test applies?',
          replies: ['Strict scrutiny: all bans are suspect', 'Time, place and manner: it is content-neutral', 'No test: it is private property', 'Incitement'],
          right: 1,
          why: 'The rule ignores content and targets noise. A content-neutral rule gets the time, place and manner test: a significant interest, a good fit, and other ways to speak.',
        },
      },
      { say: 'Now incitement, from Brandenburg in 1969. Speech loses protection only if it is aimed at producing imminent lawless action and is likely to do so.' },
      { say: 'Both parts matter. Saying that someday the government should fall is safe. Telling a mob in front of a building to burn it now may not be.' },
      {
        say: 'Threats are different. A true threat is a serious statement of intent to hurt. Counterman in 2023 held the speaker must at least be reckless.',
        board: {
          title: 'Lines of unprotected speech',
          lines: [
            'Incitement: intent plus imminence plus likelihood',
            'True threat: a serious threat; speaker at least reckless',
            'Fighting words: face-to-face, likely to start a fight',
            'Offensive or hateful alone: still protected',
          ],
        },
      },
      {
        lab: {
          title: 'Four speech problems at the table',
          at: 0,
          intro: 'Come to the demonstration table. Four incident cards sit in a row. Sort each with the five steps, forum first.',
          steps: [
            {
              do: 'Read card one: the park rally',
              see: 'A group wants to hold a loud political rally at noon in a city park. The city refuses a permit because it dislikes the group’s message.',
            },
            {
              do: 'Test card one',
              ask: 'What is the main flaw in the city’s refusal?',
              replies: ['Parks are private', 'It is viewpoint discrimination in a traditional forum', 'Rallies are never protected'],
              right: 1,
              why: 'A park is a traditional forum, and refusing a permit because of the message is viewpoint discrimination. That is the hardest thing for government to justify.',
            },
            {
              do: 'Read card two: the angry post',
              see: 'A man posts, in anger, that he hopes a senator dies. He names no plan and no time. A prosecutor charges him with a threat.',
            },
            {
              do: 'Test card two',
              ask: 'Is this likely a true threat?',
              replies: ['Yes, any wish for harm is a threat', 'Probably not: no serious plan, and political hyperbole is protected', 'Yes, because a senator is named'],
              right: 1,
              why: 'A true threat is a serious expression of intent to commit violence. Angry, vague hyperbole usually is not, and the speaker’s state of mind must be proved.',
            },
            {
              do: 'Read card three: the school auditorium',
              see: 'A public school lets student clubs use its auditorium after hours, but only for clubs. A church group asks to use it for a talk.',
            },
            {
              do: 'Test card three',
              ask: 'What kind of forum is it, and what is the rule?',
              replies: ['Limited forum: limits must be reasonable and viewpoint-neutral', 'Traditional forum: no limits', 'Private: the school may refuse anyone'],
              right: 0,
              why: 'The school opened the space to a class of users, so it is a limited forum. It may limit by group or topic, but not by viewpoint.',
            },
          ],
          record: 'In your own words: why does it matter which forum the speech is in?',
          after: 'Place, then category, then content. The forum tells you how hard to look at a limit.',
        },
      },
      { say: 'One more tool: government speech. When the government speaks for itself, as with its own monument, it may choose its message.' },
      { say: 'And the heckler’s veto. A crowd’s anger does not alone let police silence a peaceful speaker, unless danger is real and imminent.' },
      {
        check: {
          ask: 'A speaker at a campus quad draws angry hecklers. The university cancels his talk to avoid trouble. What is the likely result in court?',
          replies: ['Upheld: avoiding trouble is always enough', 'Struck down only if he is famous', 'Upheld: the quad is private', 'Likely struck down: a heckler’s veto, if the university is public and the talk was lawful'],
          right: 3,
          why: 'A public university may not silence a lawful speaker just because others are angry. Without a real threat of imminent violence, the cancellation looks like a heckler’s veto.',
        },
      },
      {
        code: {
          title: 'Answer a speech problem in the five steps',
          kind: 'write',
          prompt: 'A city bans all signs on sidewalks that mention a ballot measure, but allows other signs. In 4 to 7 sentences work the five steps: government, speech, content, test, result.',
          starter: 'The ban seems wrong.',
          tests: [
            { name: 'Names the city as government', uses: 'city|government', flags: 'i' },
            { name: 'Names the sidewalk as a public forum', uses: 'forum|sidewalk', flags: 'i' },
            { name: 'Calls the ban content-based', uses: 'content-based|content based', flags: 'i' },
            { name: 'Names strict scrutiny', uses: 'strict scrutiny|compelling', flags: 'i' },
            { name: 'Reaches a result', uses: 'likely|probably|struck|invalid|fail', flags: 'i' },
            { name: '4 to 7 sentences', sentences: [4, 7] },
            { name: '40 to 130 words', words: [40, 130] },
          ],
          hints: [
            'Government: the city. Speech: signs about a ballot measure. Is the ban about the message?',
            'A content-based law in a public forum gets strict scrutiny, which most laws fail.',
          ],
          solution: 'The city is government, so the First Amendment applies. Signs about a ballot measure are political speech, and sidewalks are a traditional public forum. The ban singles out one subject, so it is content-based and gets strict scrutiny. The city would need a compelling interest and a narrow law, and a ban on only one topic is unlikely to meet that. The ban is probably invalid.',
          review: 'A strong answer goes in order: the actor, the speech and place, the content line, the test, and a hedged result. It names the forum and strict scrutiny and does not say the law is wrong just because it feels unfair.',
          after: 'Five steps and a clear result. That is how a speech problem is answered on an exam or a memo.',
        },
      },
      { explain: { ask: 'Explain in your own words why a court may protect a speaker that a crowd hates.', look: ['heckler', 'viewpoint', 'protected', 'imminent', 'content'], model: 'The First Amendment protects speech even when many people hate it. Government may not silence a lawful speaker because the crowd is angry, because that lets the loudest listeners decide. Only a real, imminent threat of violence, shown by facts, would allow police to step in.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'That closes the practice unit. You can brief a case, sort a power, set the level and work a speech problem. Next we put it all to work in a job.' },
    ],
    recap: [
      'Place matters: traditional and designated forums get strict review of content rules; limited and nonpublic ones, reasonable viewpoint-neutral limits.',
      'Neutral rules get time, place and manner review. Incitement needs intent, imminence, likelihood. A true threat needs a reckless speaker.',
      'Answer in order: government, speech and place, content, test, result. Offensive speech and angry crowds do not by themselves remove protection.',
    ],
    words: [
      { term: 'forum analysis', means: 'sorting a place by how open it is to speech, to set the test for limits' },
      { term: 'time, place and manner', means: 'content-neutral rules on when, where and how speech happens' },
      { term: 'true threat', means: 'a serious expression of an intent to commit violence; unprotected' },
      { term: 'heckler’s veto', means: 'silencing a speaker because listeners object; generally not allowed' },
      { term: 'government speech', means: 'the government’s own message, which it may choose freely' },
      { term: 'viewpoint neutral', means: 'a rule that does not favor one side of an issue' },
    ],
    homework: {
      deed: 'Write a five-step answer to a real speech dispute',
      how: '1. Find a current news story about a speech dispute with a city, school or public university. 2. Write the five steps: government, speech and place (name the forum), content, test, result. 3. Say what fact would change your answer. 4. Mark anything you are unsure of. Keep it to one page. This is analysis for study, not advice to anyone.',
      link: 'https://www.law.cornell.edu/wex/first_amendment',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'law201-9',
    title: 'The client call: is it a constitutional claim at all?',
    minutes: 13,
    goals: [
      'Take a first call and gather the facts a lawyer needs',
      'Screen a story for state action, a right and a deadline',
      'Write a short intake memo that flags issues and gives no advice',
    ],
    steps: [
      {
        say: 'Unit three is the job itself. Picture a civil-liberties clinic. The phone rings, and you are the one who picks it up.',
        board: {
          title: 'LAW 201 · Lesson 9: The First Call',
          lines: [
            'Case: a student suspended over a post made off campus',
            'Tools: intake sheet, conflict check, the school handbook',
            'Screen: state action, a right, a deadline',
            'Output: an intake memo to the supervising attorney',
          ],
        },
      },
      { say: 'The caller is Dana, whose sixteen-year-old son Eli was suspended five days. Eli posted a joke about his principal on his own phone, on a Saturday.' },
      { say: 'You are not the lawyer. You listen, gather facts and pass them on. Giving legal advice without a license is practicing law without one.' },
      {
        say: 'So you collect, you never predict. Here is what a good first call gathers.',
        board: {
          title: 'The intake sheet',
          lines: [
            'Who: names of the student, the school, every person involved',
            'What: the exact words posted, and the punishment',
            'When: the date of the post, the date of the punishment',
            'Papers: the suspension letter, the handbook, screenshots',
            'Next: who already knows, and any hearing date',
          ],
        },
      },
      { say: 'Names matter for a conflict check. Before the clinic takes anyone on, it checks that it does not already work for the other side.' },
      { say: 'Dates matter because every claim has a deadline, the statute of limitations. You note the dates and leave the counting to the attorney.' },
      { say: 'The clinic’s approved script asks callers to keep the screenshots and delete nothing until the attorney calls. Saving what exists is the safe step.' },
      {
        check: {
          ask: 'During intake, Dana asks, “Will we win?” What should you say?',
          replies: ['“Yes, free speech always wins.”', '“No, schools can punish anything.”', '“Probably, I’d sue the district.”', '“I can’t predict that. An attorney will review the facts and call you.”'],
          right: 3,
          why: 'A non-lawyer must not give legal advice or promise an outcome. Say what happens next: the attorney reviews the file and calls back.',
        },
      },
      {
        say: 'Now the screen the attorney will run. The case that matters here is Mahanoy, decided in 2021. A cheerleader posted a crude Snapchat off campus.',
        board: {
          title: 'Mahanoy v. B.L. (2021)',
          lines: [
            'A student fails to make varsity cheer and posts online',
            'She posts from a store on a weekend, off campus',
            'The school removes her from junior varsity for a year',
            'The Court rules for the student, eight to one',
            'It sets no new test; it names reasons to be careful',
          ],
        },
      },
      { say: 'The Court said off-campus speech is mostly for parents, and schools have less reason to punish it. They can still act on real threats or bullying.' },
      {
        lab: {
          title: 'Screen Eli’s story at the desk',
          at: 1,
          intro: 'Come to the judge’s desk. Eli’s file is open. Screen it the way the attorney will: three questions, in order.',
          steps: [
            {
              do: 'Read the suspension letter',
              see: 'Wheaton High School, a public school, suspends Eli for five days for “disrespect toward administration,” citing his Saturday post.',
            },
            {
              do: 'Ask the first question: is it government?',
              ask: 'Is a public high school a state actor under the First Amendment?',
              replies: ['No, it is only a school', 'Yes, a public school is government', 'Only the principal is'],
              right: 1,
              why: 'A public school is a government body, so the First Amendment applies to its discipline. A private school would fail this first question.',
            },
            {
              do: 'Read the post and where it was made',
              see: 'Eli posted a mild joke about the principal’s tie, at home, on a Saturday, with no threat and no school computer. No class was disrupted.',
            },
            {
              do: 'Ask the second question: what right is at stake?',
              ask: 'Which right is involved?',
              replies: ['Due process alone', 'Free speech, with off-campus facts like Mahanoy', 'The right to an education'],
              right: 1,
              why: 'This is a speech claim with off-campus facts, so Mahanoy is the case to read. Due process in the suspension may matter too, but speech is the lead issue.',
            },
            {
              do: 'Ask the third question: what are the deadlines?',
              ask: 'What should you flag, without counting it yourself?',
              replies: ['That the claim has a time limit the attorney must check', 'That the claim is too late', 'That deadlines do not apply to schools'],
              right: 0,
              why: 'Limits differ by claim and state, and counting is a lawyer’s job. Your job is to flag the dates and any hearing so nothing is missed.',
            },
          ],
          record: 'In your own words: why does the screen start with state action and not with the right?',
          after: 'Government, right, deadline. That is how a lawyer decides in minutes whether a file is worth a longer look.',
        },
      },
      {
        say: 'Keep the order of the screen in your head, because the attorney will use it on every file that lands on the desk.',
        board: {
          title: 'The three-question screen',
          lines: [
            '1. Government? No state action, no constitutional claim',
            '2. Which right? Speech, due process, equal protection',
            '3. Deadlines? Flag the dates; the attorney counts them',
          ],
        },
      },
      { say: 'The product of the call is a short memo. A supervising attorney reads dozens. Facts first, issues flagged, no predictions.' },
      {
        check: {
          ask: 'Which line belongs in an intake memo?',
          replies: ['“Eli has a strong case and will win.”', '“Letter dated May 6; post made Saturday May 3, off campus; no hearing date.”', '“The district probably violated the Constitution.”', '“Tell the family to sue.”'],
          right: 1,
          why: 'A memo states facts and dates that can be checked. Predictions and recommendations are the attorney’s job after review.',
        },
      },
      {
        code: {
          title: 'Write the intake memo',
          kind: 'write',
          prompt: 'Write a short memo to the attorney about Dana and Eli. Give the facts, flag that a conflict check, the deadline and Mahanoy need review, and leave out predictions.',
          starter: 'Eli has a great case and will win. You should sue the school right away.',
          tests: [
            { name: 'Names Eli', uses: 'Eli', flags: 'i' },
            { name: 'Names the public school', uses: 'Wheaton|public (high )?school', flags: 'i' },
            { name: 'States the five-day suspension', uses: 'five|5', flags: 'i' },
            { name: 'Flags the conflict check', uses: 'conflict', flags: 'i' },
            { name: 'Flags the deadline', uses: 'deadline|limitations|time limit', flags: 'i' },
            { name: 'Mentions Mahanoy or off-campus speech', uses: 'Mahanoy|off.campus', flags: 'i' },
            { name: 'Makes no prediction or advice', lacks: 'will win|great case|should sue|guarantee', flags: 'i' },
            { name: '40 to 120 words', words: [40, 120] },
          ],
          hints: [
            'Facts first: who, what, when, and the papers you hold.',
            'End with a short list: items to confirm. Do not say who will win or what to do.',
          ],
          solution: 'Dana called about her son Eli, sixteen, suspended five days by Wheaton High School, a public school, over a mild post about the principal made off campus on a Saturday. We hold the suspension letter and screenshots. Items to confirm: a conflict check on the district and principal, the deadline for any claim, and whether Mahanoy on off-campus speech applies. No hearing date is known.',
          review: 'A good intake memo gives the facts and dates, lists the papers held, flags the conflict check, the deadline and the key case as items to confirm, and makes no prediction and gives no advice.',
          after: 'That page lets an attorney decide in two minutes. That is what makes you useful on day one.',
        },
      },
      { note: { prompt: 'List the five facts you would always ask for on a first call.', example: 'Names, exact words, dates, the papers, and who already knows.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next, the lawsuit those facts could become, and the law that lets a person sue a government official at all.' },
    ],
    recap: [
      'A first call collects facts: names, exact words, dates and papers. A non-lawyer gathers and flags, and never predicts or advises.',
      'Screen in order: is it government, which right is at stake, and what deadlines run. Mahanoy governs a student’s off-campus speech.',
      'An intake memo lists facts and dates, then items to confirm. It leaves out predictions so the attorney decides on a clean file.',
    ],
    words: [
      { term: 'intake', means: 'the first gathering of facts from a person who wants legal help' },
      { term: 'conflict check', means: 'a search to make sure a firm does not already serve the other side' },
      { term: 'unauthorized practice of law', means: 'giving legal advice or acting as a lawyer without a license' },
      { term: 'statute of limitations', means: 'the deadline for starting a legal claim' },
      { term: 'state actor', means: 'a government body or official, bound by the Constitution’s rights' },
    ],
    homework: {
      deed: 'Write an intake memo for a real news dispute, facts only',
      how: '1. Pick a news story about a person punished by a school, city or public employer for speech. 2. Write one page: who, what, when and the papers you would ask for, using only facts in public reports. 3. End with items to confirm: conflict check, deadline, the key case. 4. Reread it and delete every prediction. Keep the memo; it is a writing sample. This is practice, not advice for anyone.',
      link: 'https://www.law.cornell.edu/wex/statute_of_limitations',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'law201-10',
    title: 'Suing the government: Section 1983 and immunity',
    minutes: 13,
    goals: [
      'Name the elements of a Section 1983 claim',
      'Say who may be sued, and who is protected by immunity',
      'Turn a story into a one-page claim checklist for an attorney',
    ],
    steps: [
      {
        say: 'Last lesson ended with a screened file. Suppose the attorney takes it. The first question is how a person sues a government official over rights.',
        board: {
          title: 'LAW 201 · Lesson 10: Section 1983',
          lines: [
            'The statute: 42 U.S.C. § 1983',
            'The elements, and who can be sued',
            'Defenses: qualified immunity, and states’ immunity',
            'Output: a claim checklist for the attorney',
          ],
        },
      },
      { say: 'The Constitution lists rights but does not say how to sue. Congress did that after the Civil War. The result is Section 1983, a short federal statute.' },
      {
        say: 'It says that anyone who, acting under color of state law, deprives a person of federal rights is liable. Break that into elements.',
        board: {
          title: 'A Section 1983 claim',
          lines: [
            '1. A person acting under color of state law',
            '2. Deprived the plaintiff of a federal right',
            '3. Causing harm that the law can remedy',
            'Remedies: money damages, an injunction, and fees under § 1988',
          ],
        },
      },
      { say: 'Under color of state law means using power the government gave. A police officer on duty qualifies. A neighbor in a private quarrel does not.' },
      {
        check: {
          ask: 'A police officer, off duty and out of uniform, argues with a neighbor over a fence and punches him. Is it Section 1983?',
          replies: ['Yes, he is a police officer', 'Yes, any violence by officers is covered', 'No, a state’s law of assault applies to everyone', 'Probably not: he was not using government power, so state law of battery fits better'],
          right: 3,
          why: 'Color of law means using official power. A private quarrel is not, even between an officer and a neighbor. State tort law of battery fits.',
        },
      },
      { say: 'Next, who can be sued. Officials can, for damages. Cities and counties can, but only for their own policy or custom, not every employee’s act.' },
      { say: 'That rule comes from Monell in 1978. A city is not liable just for employing the wrongdoer. A policy or widespread custom must have caused it.' },
      {
        say: 'States and state agencies cannot be sued for money under this statute. A state is not a person under it, and the Eleventh Amendment adds protection.',
        board: {
          title: 'Who can be sued, and for what',
          lines: [
            'Individual official: damages, but qualified immunity',
            'City or county: only for its policy or custom (Monell)',
            'The state itself: no damages claim; an injunction against',
            'an official, to stop an ongoing violation, may be possible',
            'Federal officers: other law, and now narrow',
          ],
        },
      },
      { say: 'Now qualified immunity. An official owes no money unless the right was clearly established, so any reasonable official would have known.' },
      { say: 'That is a hard hurdle. Lawyers look for an earlier case with very similar facts. If none exists, the official often wins before trial.' },
      {
        check: {
          ask: 'An official argues no earlier case held that his exact conduct was unlawful. Which defense is he raising?',
          replies: ['Standing', 'Qualified immunity', 'The statute of limitations', 'The Commerce Clause'],
          right: 1,
          why: 'Qualified immunity asks whether the right was clearly established when he acted. A lack of a closely matching earlier case is how officials often win.',
        },
      },
      {
        lab: {
          title: 'Build the claim checklist',
          at: 1,
          intro: 'Come to the judge’s desk. A blank claim checklist lies on it. Fill it in for a file the attorney has just taken on.',
          steps: [
            {
              do: 'Read the file summary',
              see: 'A public university suspends Maya for a peaceful sign at an open campus plaza. The dean who signed the order acted under a written campus policy.',
            },
            {
              do: 'Fill in the first element',
              ask: 'Was the dean acting under color of state law?',
              replies: ['No, he is a school employee only', 'Yes, he used power a public university gave him', 'Only if he wore a uniform'],
              right: 1,
              why: 'A public university officer enforcing a campus policy is using state power. That meets the first element.',
            },
            {
              do: 'Fill in the right and the harm',
              ask: 'What federal right and what harm go on the checklist?',
              replies: ['First Amendment speech; a suspension and lost study time', 'The Commerce Clause; a fine', 'Equal protection only; no harm'],
              right: 0,
              why: 'The right is free speech in a public forum. The harm is the suspension and what it cost her. Both must be written down for a complaint.',
            },
            {
              do: 'List the possible defendants',
              ask: 'Who goes on the list to consider, and why?',
              replies: ['The dean, for damages; the university only if it counts as a local body, not the state', 'Only the state’s governor', 'Nobody; universities cannot be sued'],
              right: 0,
              why: 'The dean may be sued individually. Most public universities are arms of the state, immune from damages here; a local body can face a Monell claim. Flag it.',
            },
            {
              do: 'Write the defenses to expect',
              see: 'You list qualified immunity for the dean, state immunity if the university counts as the state, and the statute of limitations for the attorney to count.',
            },
          ],
          record: 'In your own words: why do the three elements matter before you ever write a complaint?',
          after: 'A complaint is just a clean statement of these elements with facts. The checklist is how you get there.',
        },
      },
      { say: 'Two notes. The deadline is usually borrowed from your state’s personal-injury limit, often two or three years. Check it. Winners may recover fees.' },
      {
        say: 'Here is the order I want on the checklist, top to bottom. It is also the order of a good complaint.',
        board: {
          title: 'The claim checklist',
          lines: [
            'Actor: who, and what power they used',
            'Right: which federal right, and the facts that touch it',
            'Harm: what was lost, and what relief is sought',
            'Defenses to expect: immunity, deadline, state status',
          ],
        },
      },
      { say: 'In federal court a complaint needs a short and plain statement of the claim. Free tools help: CourtListener has real dockets and filings you can read.' },
      {
        solve: {
          title: 'How early is early enough?',
          prompt: 'A claim arose on January 10, 2025. The state’s limit is two years. A clinic plans to file on November 10, 2026. How many months before the deadline is that?',
          answer: 2,
          unit: 'months',
          hints: ['Add two years to January 10, 2025.', 'The deadline is January 10, 2027. Count from November 10, 2026.'],
          solution: 'Two years after January 10, 2025 is January 10, 2027. From November 10, 2026 to January 10, 2027 is two months. Always confirm the real limit and when the claim starts to run.',
          after: 'Counting is simple. Knowing the right limit and start date is the hard part, so the attorney checks both.',
        },
      },
      { explain: { ask: 'Explain why a city is not liable for everything its employees do under Section 1983.', look: ['Monell', 'policy', 'custom', 'respondeat', 'employee'], model: 'Under Monell, a city is liable only when its own policy or a widespread custom caused the violation. It is not liable just because it employs the person who acted. A plaintiff must connect the harm to a city policy or custom.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write the claim summary',
          kind: 'write',
          prompt: 'Write a short note to the attorney for Maya’s file. Name the defendant, the right, the harm and the defenses to expect. Do not predict the result.',
          starter: 'Maya will win her case against the university.',
          tests: [
            { name: 'Names the dean', uses: 'dean', flags: 'i' },
            { name: 'Names Section 1983 or color of law', uses: '1983|color of (state )?law', flags: 'i' },
            { name: 'Names the First Amendment right', uses: 'First Amendment|speech', flags: 'i' },
            { name: 'Names qualified immunity', uses: 'qualified immunity', flags: 'i' },
            { name: 'Mentions the deadline', uses: 'limitations|deadline|time limit', flags: 'i' },
            { name: 'Makes no prediction', lacks: 'will win|sure to|guarantee', flags: 'i' },
            { name: '40 to 120 words', words: [40, 120] },
          ],
          hints: [
            'Write the elements in order: actor, right, harm. Then list defenses.',
            'Say what you would flag, not what will happen.',
          ],
          solution: 'Maya was suspended by a dean of a public university for a peaceful sign at an open plaza. Possible Section 1983 claim: the dean acted under color of state law and may have violated her First Amendment speech rights, causing the suspension. Defenses to expect: qualified immunity for the dean, state immunity if the university counts as the state, and the statute of limitations. Please confirm each.',
          review: 'A good note names the actor, the right and the harm, lists the defenses the other side will raise, and flags items for the attorney. It never predicts the outcome.',
          after: 'That note is the skeleton of a complaint. Add facts and you can start drafting.',
        },
      },
      { say: 'Real law has more twists, so the attorney decides. Your skill is seeing the shape fast and writing it plainly.' },
    ],
    recap: [
      'Section 1983 lets a person sue someone who, under color of state law, violated a federal right. Private quarrels are not covered.',
      'Officials can be sued for damages, cities for policy or custom (Monell), states not. Qualified immunity asks if the right was clearly established.',
      'A claim checklist lists actor, right, harm, defendants and defenses, and flags the deadline for the attorney.',
    ],
    words: [
      { term: 'Section 1983', means: 'the federal statute that lets people sue state and local officials for violating federal rights' },
      { term: 'color of state law', means: 'acting with power the government gave, not as a private person' },
      { term: 'Monell claim', means: 'a claim against a city or county for its own policy or custom' },
      { term: 'qualified immunity', means: 'protects an official from damages unless the right was clearly established' },
      { term: 'injunction', means: 'a court order to do or stop doing something' },
      { term: 'complaint', means: 'the first filing that starts a lawsuit and states the claim' },
    ],
    homework: {
      deed: 'Read a real Section 1983 complaint and mark its elements',
      how: '1. Go to CourtListener and search for a civil-rights complaint that mentions 1983 and the First Amendment. 2. Read the complaint, not just the headline. If CourtListener lacks one, a civil-liberties group often posts its complaints on its own site. 3. Mark where it names the actor, the right, the harm and the defendants. 4. Note which defenses you would expect and one question you still have. Keep the marked copy or a one-page summary.',
      link: 'https://www.courtlistener.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'law201-11',
    title: 'Advising a city: the sign ordinance memo',
    minutes: 13,
    goals: [
      'Spot a content-based rule in a local ordinance',
      'Say which limits on signs a city can safely use',
      'Write a short advice email that leads with the answer',
    ],
    steps: [
      {
        say: 'Now the other side of the table. You work for a city attorney’s office, and the person asking is not a client in trouble but a city official.',
        board: {
          title: 'LAW 201 · Lesson 11: Advise the City',
          lines: [
            'Case: limit political yard signs to sixty days?',
            'Rules: content-based vs content-neutral (Reed)',
            'Tools: the municipal code, a model ordinance',
            'Output: an advice email that leads with the answer',
          ],
        },
      },
      { say: 'A council member emails the office. Neighbors are upset by signs left for months. She asks, “Can we limit political yard signs to sixty days?”' },
      { say: 'Your client is the city as a whole, not the council member. You advise her as the city’s voice, and you keep the city’s interests in front.' },
      { say: 'Start with the municipal code, the city’s own collection of laws. Many cities post theirs free online. Read what the sign chapter already says.' },
      {
        say: 'The key case is Reed from 2015. A town gave different rules to ideological, political and temporary directional signs. A church challenged it.',
        board: {
          title: 'Reed v. Town of Gilbert (2015)',
          lines: [
            'Code sorted signs by their message into categories',
            'Church’s temporary directional signs got the least time',
            'Rule: if you must read the sign to apply the law,',
            'it is content-based, and strict scrutiny applies',
            'The town’s code failed that test',
          ],
        },
      },
      { say: 'Sixty days for political signs only singles out a message. Under Reed that is content-based, even if the city means well. That is the answer you need.' },
      { say: 'Austin in 2022 added a note. A rule separating on-premises signs from off-premises signs is not content-based just for that.' },
      {
        check: {
          ask: 'A city limits signs to six square feet for all signs, whatever they say. Which test applies?',
          replies: ['Strict scrutiny', 'No review', 'Rational basis only', 'Time, place and manner: it is content-neutral'],
          right: 3,
          why: 'A size cap that ignores the message is content-neutral. It gets the time, place and manner test: a significant interest, a good fit and other ways to speak.',
        },
      },
      {
        say: 'Before you answer, check your own habit: a rule can sound neutral and still be content-based. The test is how you apply it, not how it sounds.',
        board: {
          title: 'Neutral or content-based?',
          lines: [
            'Neutral: size, height, number, lighting, sight lines',
            'Content-based: political, ideological, directional, for sale',
            'Ask: do I have to read the sign to apply the rule?',
            'Yes means strict scrutiny. No means an easier test',
          ],
        },
      },
      { say: 'So what can the city do? It can regulate how signs look and where they go, without regard to message. Say that, so the council has a safe path.' },
      {
        lab: {
          title: 'Sort the city’s four options',
          at: 0,
          intro: 'Come to the demonstration table. Four draft rules lie in a row. Sort each as content-neutral or content-based, then pick your advice.',
          steps: [
            {
              do: 'Read draft one: political signs limited to sixty days',
              see: 'Only signs about candidates or ballot measures must come down after sixty days. Other signs may stay as long as the owner likes.',
            },
            {
              do: 'Sort draft one',
              ask: 'Is draft one content-based or content-neutral?',
              replies: ['Content-neutral', 'Content-based: it applies because of the sign’s message', 'Neither'],
              right: 1,
              why: 'To apply it you must read the sign and see that it is political. That is the Reed test, so it is content-based and gets strict scrutiny.',
            },
            {
              do: 'Read draft two: all signs capped in size and number',
              see: 'No yard may hold more than two signs, each at most six square feet and four feet high, whatever the message.',
            },
            {
              do: 'Sort draft two',
              ask: 'How is draft two best classed?',
              replies: ['Content-neutral: it limits size and number only', 'Content-based', 'Void in every case'],
              right: 0,
              why: 'Size, height and number apply the same way to every sign. Such rules get time, place and manner review and usually pass. Home signs get care, though: Ladue struck a near-ban, so keep limits generous.',
            },
            {
              do: 'Read draft three: signs may not block sight lines',
              see: 'No sign of any kind may stand in the triangle of sidewalk and driveway where drivers must see pedestrians.',
            },
            {
              do: 'Choose the advice',
              ask: 'What should the email recommend?',
              replies: ['Draft one, since the neighbors want it', 'Drafts two and three, which are neutral and serve safety and looks', 'No regulation of signs at all'],
              right: 1,
              why: 'Neutral rules on size, number and sight lines serve real city interests and avoid Reed. Draft one invites a lawsuit.',
            },
          ],
          record: 'In your own words: what is the quick test for whether a sign rule is content-based?',
          after: 'Do I have to read the sign to apply the rule? If yes, expect strict scrutiny. If no, you are likely safe.',
        },
      },
      { say: 'Now write it for a busy official. Lead with the short answer, then the reason, then the safe option. She may read only your first two lines.' },
      {
        say: 'Your email has four parts. Notice that the answer comes first and the case name comes second.',
        board: {
          title: 'The advice email',
          lines: [
            'Short answer: no, as written, and why in one line',
            'Reason: Reed, in plain words',
            'Safe option: neutral limits on size, number, placement',
            'Next step: offer to draft the ordinance language',
          ],
        },
      },
      {
        check: {
          ask: 'Which opening line best fits the email to the council member?',
          replies: ['“Reed v. Town of Gilbert, 576 U.S. 155, held that …”', '“Great idea! We can draft it today.”', '“As written, no: a political-only limit is content-based. A neutral one works.”', '“It depends. Many factors apply.”'],
          right: 2,
          why: 'Lead with the answer in plain words, and give the reason in a sentence. A bare citation or a vague “it depends” leaves a busy reader with nothing to act on.',
        },
      },
      {
        code: {
          title: 'Write the advice email',
          kind: 'write',
          prompt: 'Write the email to the council member. Lead with the short answer, give the reason in plain words, offer a safe option, and offer a next step. Do not give a guarantee.',
          starter: 'Yes, you can limit political signs. The law lets cities do this.',
          tests: [
            { name: 'Gives the answer: no as written', uses: '\\bno\\b|not as written|cannot|can’t|likely fail', flags: 'i' },
            { name: 'Names political signs', uses: 'political', flags: 'i' },
            { name: 'Says content-based', uses: 'content-based|content based|message', flags: 'i' },
            { name: 'Mentions Reed', uses: 'Reed', flags: 'i' },
            { name: 'Offers a neutral option', uses: 'size|number|placement|neutral', flags: 'i' },
            { name: 'Offers a next step', uses: 'draft|next step|happy to', flags: 'i' },
            { name: 'Makes no guarantee', lacks: 'guarantee|certain to|definitely', flags: 'i' },
            { name: '50 to 140 words', words: [50, 140] },
          ],
          hints: [
            'Answer in the first sentence. Then give one sentence of reason, naming Reed.',
            'Offer the safe option: limits on size, number or placement that apply to every sign.',
          ],
          solution: 'Councilmember, short answer: not as written. A limit that applies only to political signs depends on the sign’s message, so a court would treat it as content-based and probably strike it down under Reed v. Town of Gilbert. A safer path is a neutral rule on size, number and placement for every sign, which still deals with clutter. I would be happy to draft ordinance language for you to review.',
          review: 'A good email opens with the answer, gives the reason in plain words, names Reed once, offers a neutral option, and ends with a next step. It does not guarantee a result.',
          after: 'Short, clear and usable. A council member can act on that in a minute.',
        },
      },
      { note: { prompt: 'Write the one-line test for a content-based sign rule, in your own words.', example: 'If I have to read the sign to know whether the rule applies, it is content-based.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'One last point of ethics. If the council member pushes for the sixty-day rule anyway, you give your honest view. You do not shade it to please her.' },
    ],
    recap: [
      'If you must read a sign to apply a rule, it is content-based and gets strict scrutiny (Reed). A limit on political signs alone is one.',
      'Neutral rules on size, height, number and sight lines are far safer. Austin held on- versus off-premises rules are not content-based just for that.',
      'Advice to a client leads with the answer, gives one plain reason, offers a safe option, and offers a next step. The client is the city.',
    ],
    words: [
      { term: 'municipal code', means: 'the collected laws of a city, often posted online' },
      { term: 'ordinance', means: 'a law passed by a city or county government' },
      { term: 'content-based', means: 'a rule that depends on what a sign or speech says' },
      { term: 'strict scrutiny', means: 'the hardest test: compelling interest and narrow tailoring' },
      { term: 'sight line', means: 'the clear view a driver needs of a crossing or driveway' },
      { term: 'organizational client', means: 'when a lawyer serves a city or company as a whole, not one official' },
    ],
    homework: {
      deed: 'Read your own town’s sign rules and sort each for content',
      how: '1. Find your city or county code online and open its sign chapter. 2. List five rules about signs. 3. Mark each as content-neutral (size, number, placement) or content-based (depends on what the sign says). 4. For any content-based rule, write one line on what the Reed test would suggest. 5. Note questions for a real lawyer. This is study, not advice to the town.',
      link: 'https://www.municode.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'law201-12',
    title: 'Speech at work: what a public employer can and cannot do',
    minutes: 13,
    goals: [
      'Walk a public employee’s speech through the steps courts use',
      'Say why a private employer is outside the First Amendment',
      'Write a short briefing note for an HR director',
    ],
    steps: [
      {
        say: 'A third seat at the table: you work in human resources at a county. A manager has come to you wanting to discipline someone for what she posted.',
        board: {
          title: 'LAW 201 · Lesson 12: Speech at Work',
          lines: [
            'Case: a county worker criticizes the budget on Facebook',
            'Cases: Pickering, Connick, Garcetti, Lane',
            'Tools: the social-media policy, the personnel file',
            'Output: a briefing note for the HR director',
          ],
        },
      },
      { say: 'The case: Priya works in the county road department. On her own time and page she wrote that the county wastes money on paving. Her manager is angry.' },
      { say: 'First, who is the employer? A county is government, so the First Amendment applies. At a private company it would not. Keep that question first.' },
      { say: 'The government is also an employer, and employers have real interests. So the Court gave public employees a middle path, with steps.' },
      {
        say: 'Here are the steps courts use. Each one can end the case.',
        board: {
          title: 'The public-employee speech steps',
          lines: [
            '1. Speaking as a citizen, or as part of the job? (Garcetti)',
            '2. On a matter of public concern? (Connick)',
            '3. Does her interest outweigh the employer’s? (Pickering)',
            '4. Was the speech why she was disciplined?',
          ],
        },
      },
      { say: 'Step one is Garcetti, 2006. A prosecutor wrote an internal memo as part of his job. Speech made as part of official duties is not protected.' },
      { say: 'Priya posted on her own page about budget waste, not in her job. She spoke as a citizen. That passes step one, and her post is not Garcetti’s memo.' },
      {
        check: {
          ask: 'A county engineer writes an internal report, as her job requires, saying a bridge is unsafe. The county disciplines her. Step one result?',
          replies: ['Speaks as a citizen: protected', 'Speaks as part of her job, so the First Amendment does not protect it (Garcetti)', 'Always protected: safety is public', 'Private speech'],
          right: 1,
          why: 'Under Garcetti, speech made pursuant to official duties is not citizen speech, so the First Amendment does not shield it. Other laws, such as whistleblower statutes, may protect her.',
        },
      },
      { say: 'Step two: public concern. Pickering, 1968, protected a teacher’s letter on school funding. Connick, 1983, said a personal gripe is not public concern.' },
      { say: 'Budget waste is a public concern. A complaint that her own desk is too small would not be. The topic and the setting both matter.' },
      {
        check: {
          ask: 'Which post is most clearly a matter of public concern?',
          replies: ['“My boss gave me a bad review.”', '“I hate my schedule.”', '“My coworker is rude to me.”', '“The county is paying twice for the same road repairs.”'],
          right: 3,
          why: 'Public concern means a subject of value to the community. A personal grievance, even a sincere one, usually is not.',
        },
      },
      { say: 'Step three weighs her interest against the county’s: does the post disrupt work or harm service? The county must show real harm.' },
      {
        lab: {
          title: 'Brief the HR director at the desk',
          at: 1,
          intro: 'Come to the judge’s desk. Priya’s file is open, with the post, the policy and the manager’s email. Walk it through the steps.',
          steps: [
            {
              do: 'Read the post and the policy',
              see: 'Priya’s post, from home on her own page, says the county pays twice for road repairs. The county’s social-media policy bars “any criticism of county management.”',
            },
            {
              do: 'Run step one: citizen or employee?',
              ask: 'Was she speaking as a citizen?',
              replies: ['No: she works for the county', 'Yes: it was not part of her job duties', 'Cannot say'],
              right: 1,
              why: 'Her duties do not include speaking for the county or reporting on budgets. She posted on her own time and page, as a citizen.',
            },
            {
              do: 'Run step two: public concern?',
              ask: 'Is wasteful spending a matter of public concern?',
              replies: ['No, it is only gossip', 'Yes, how public money is spent is a public concern', 'Only if she is a manager'],
              right: 1,
              why: 'Public spending is something the community has a stake in. This is classic public-concern speech.',
            },
            {
              do: 'Run step three: balance the interests',
              ask: 'What does the county need to show to discipline her?',
              replies: ['Nothing; it is the employer', 'That the post caused or is likely to cause real disruption outweighing her interest', 'That the post is rude'],
              right: 1,
              why: 'The county must show real harm to its operations that outweighs her interest. Embarrassment is not enough.',
            },
            {
              do: 'Check the policy',
              see: 'A blanket ban on “any criticism of county management” sweeps in protected speech. A court would likely find it too broad as applied to a post like Priya’s.',
            },
          ],
          record: 'In your own words: which step is the hardest for an employer to win, and why?',
          after: 'Employer wins on step one or two for job speech or gripes. Citizen speech on public matters is the hard case for the employer.',
        },
      },
      {
        say: 'Put the steps in a table for your note. It keeps a manager’s anger from skipping a step.',
        board: {
          title: 'Priya at a glance',
          lines: [
            'Employer: a county, so the First Amendment applies',
            'Speaker: citizen, on her own page and time',
            'Topic: county spending, a public concern',
            'Balance: no disruption shown so far',
            'Policy: a ban on all criticism looks overbroad',
          ],
        },
      },
      { say: 'In practice, the safe advice is: do not discipline yet. Gather facts, check the policy and talk to the county attorney before any action.' },
      {
        say: 'Also say what the First Amendment does not cover. Private companies are outside it, though some state laws protect off-duty speech or whistleblowing.',
        board: {
          title: 'Private employers and other laws',
          lines: [
            'The First Amendment limits government only',
            'A private employer may usually fire for a post',
            'But state law may protect off-duty politics or whistleblowing',
            'Union contracts and civil-service rules may also protect',
            'Check your state and the contract',
          ],
        },
      },
      {
        solve: {
          title: 'Garcetti in one word',
          prompt: 'A public employee makes a statement required by her official duties. Does the First Amendment protect it from discipline? Type yes or no.',
          answer: 'no',
          accept: ['No', 'no.'],
          hints: ['Think of Garcetti. Was she speaking as a citizen?', 'Speech made pursuant to official duties is not protected by the First Amendment.'],
          solution: 'Under Garcetti v. Ceballos, when a public employee speaks pursuant to official duties she is not speaking as a citizen, so the First Amendment does not protect her from discipline for it. Other laws may.',
          after: 'Remember the narrow edge: Lane in 2014 protected sworn testimony given outside job duties.',
        },
      },
      {
        code: {
          title: 'Write the HR briefing note',
          kind: 'write',
          prompt: 'Write a short note to the HR director about Priya. Walk the steps, say whether discipline looks risky, and recommend asking the county attorney first.',
          starter: 'Priya broke the rules, so we should fire her today.',
          tests: [
            { name: 'Names Priya', uses: 'Priya', flags: 'i' },
            { name: 'Notes she spoke as a citizen', uses: 'citizen', flags: 'i' },
            { name: 'Names public concern', uses: 'public concern', flags: 'i' },
            { name: 'Names the balance or Pickering', uses: 'Pickering|balanc|outweigh', flags: 'i' },
            { name: 'Says discipline is risky', uses: 'risk|likely protected|may be protected', flags: 'i' },
            { name: 'Recommends the county attorney', uses: 'attorney|counsel', flags: 'i' },
            { name: 'Does not urge firing today', lacks: 'fire her today|terminate today', flags: 'i' },
            { name: '50 to 140 words', words: [50, 140] },
          ],
          hints: [
            'Go in order: citizen, public concern, balance. Then the risk and what to do next.',
            'End by recommending a call to the county attorney before any discipline.',
          ],
          solution: 'Priya posted on her own page, on her own time, about county road spending. She spoke as a citizen, not as part of her duties, and budget waste is a matter of public concern. Under Pickering the county must show real disruption that outweighs her interest, and I see none yet. Discipline is risky and may be protected speech. I recommend we hold off and ask the county attorney to review the policy and file first.',
          review: 'A good note walks the steps in order, says why each one favors or opposes discipline, rates the risk plainly, and recommends the county attorney before any action. It does not decide for the director.',
          after: 'That note protects the county, the manager and Priya. It slows a risky move without taking the decision from the director.',
        },
      },
      { explain: { ask: 'Explain why Garcetti matters for a county employee who speaks out about her own job.', look: ['Garcetti', 'duties', 'citizen', 'protected', 'job'], model: 'Under Garcetti, when a public employee speaks as part of her official duties, she is not speaking as a citizen, so the First Amendment does not protect the speech from discipline. Speech on her own time about public matters is a different case and may be protected. Other laws like whistleblower statutes may still apply.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Three jobs, three desks, one method: government, right, test, written plainly. In the last unit that method becomes your own project.' },
    ],
    recap: [
      'For a public employee: citizen or job speech (Garcetti), public concern (Connick), then balance her interest against real disruption (Pickering).',
      'The First Amendment binds government employers only. Private employers mostly may act, but state law or contracts may protect workers.',
      'An HR note walks the steps, rates the risk and recommends counsel before any discipline. The decision stays with the director.',
    ],
    words: [
      { term: 'public concern', means: 'a subject of legitimate interest to the community, not a private gripe' },
      { term: 'Pickering balance', means: 'weighing the employee’s speech interest against the employer’s need for an efficient workplace' },
      { term: 'official duties', means: 'the tasks a job requires; speech made as part of them is not protected' },
      { term: 'whistleblower law', means: 'a statute that protects workers who report wrongdoing' },
      { term: 'overbroad', means: 'a rule that sweeps in protected speech along with unprotected speech' },
    ],
    homework: {
      deed: 'Read a real social-media policy and mark what a court might question',
      how: '1. Find a social-media or conduct policy from your school, a city, a county or a public library, posted online. 2. Read it and mark each rule about speech. 3. Note which rules apply to job duties and which reach off-duty speech. 4. Mark any rule that looks broad, like a ban on all criticism, and write one question you would ask a lawyer. Keep the marked copy. This is study, not advice.',
      link: 'https://www.law.cornell.edu/constitution/first_amendment',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'law201-13',
    title: 'Your project, step one: choose a rule and plan the work',
    minutes: 12,
    goals: [
      'Choose one real public rule from your own life to analyze',
      'Write a research question and a plan for four sittings',
      'Say what your finished explainer will contain, and what it will not',
    ],
    steps: [
      {
        say: 'Four lessons, one project, and it is yours to keep. You will test one real rule against the Constitution and write it up so a non-lawyer can follow.',
        board: {
          title: 'LAW 201 · Your Project',
          lines: [
            'A plain-language explainer on one real public rule',
            'Lesson 13: plan   ·   Lesson 14: research and draft',
            'Lesson 15: check and improve',
            'Lesson 16: finish, show, and name it on a résumé',
          ],
        },
      },
      { say: 'Pick a rule from your own life: a public school or college policy, a city ordinance, a county or state agency rule, or a public workplace policy.' },
      { say: 'It must be public. The first question you learned still comes first: is the rule made by government? A private club or company is a different project.' },
      {
        say: 'Good rules to pick touch speech, religion, equal treatment or fair process. Here is how to pick well.',
        board: {
          title: 'Choosing your rule',
          lines: [
            'Public: a government body made it',
            'Short: one section or page you can quote exactly',
            'Real: it affects someone you can describe',
            'Findable: cases exist, so you can research it',
            'Not personal: no pending dispute of yours or a friend’s',
          ],
        },
      },
      { say: 'That last item matters. If a rule is hurting you or a friend right now, a real lawyer should help. Your explainer is study, not advice.' },
      { say: 'Why a project and not more lessons? Because employers and programs ask for work you have done, and a finished piece answers that better than a grade.' },
      { say: 'Next, write the question. A good research question names the rule, the clause and the test. Vague questions give vague essays.' },
      {
        check: {
          ask: 'Which research question is best for a project?',
          replies: ['“Is this campus rule bad?”', '“Does this public college’s two-week protest notice rule survive the First Amendment?”', '“What does the Constitution say?”', '“Why is free speech important?”'],
          right: 1,
          why: 'A good question names the actor and rule, the clause and the test, so you can find the cases and reach an answer. The others are opinions or topics, not questions.',
        },
      },
      {
        say: 'Here is the shape of the question. Fill the blanks and you have one. Read yours aloud: if it needs two breaths, cut it.',
        board: {
          title: 'The question, filled in',
          lines: [
            'Does [public body]’s rule on [topic]',
            'survive [clause] under [the test]?',
            'Example: the First Amendment, time, place and manner',
          ],
        },
      },
      { say: 'Now the plan. You have four sittings. This lesson is the first. The others will research, check, and finish. Each ends with something saved.' },
      {
        say: 'Your finished package has three parts. Know them now, so each sitting builds toward them.',
        board: {
          title: 'The finished package',
          lines: [
            'A one-paragraph summary at the top',
            'A two-page analysis: rule, test, cases, result',
            'A source list with a link or citation for each item',
            'A line saying this is information, not legal advice',
          ],
        },
      },
      {
        lab: {
          title: 'Pick the rule from four candidates',
          at: 0,
          intro: 'Come to the demonstration table. Four rule cards lie there. Choose the best project rule by checking each against the list.',
          steps: [
            {
              do: 'Read card A: a public college’s protest-notice rule',
              see: 'A public state college requires two weeks’ written notice and a fee before any protest on its main quad. It is posted in the student handbook.',
            },
            {
              do: 'Check card A against the list',
              ask: 'Does card A meet the list: public, short, findable?',
              replies: ['No, it is private', 'Yes: public, short, and many cases exist on forums and permits', 'No, too long to quote'],
              right: 1,
              why: 'A state college is government, the rule is one short section, and forum and permit cases are plentiful. It is a strong candidate.',
            },
            {
              do: 'Read card B: a private club’s dress code',
              see: 'A private gym bans political T-shirts. The owner posted the rule on the wall.',
            },
            {
              do: 'Check card B against the list',
              ask: 'Why is card B a poor choice for this project?',
              replies: ['It is too short', 'No government made it, so there is no state action', 'It is a speech issue'],
              right: 1,
              why: 'The First Amendment does not reach a private gym. There is no constitutional question to analyze, so this is the wrong project.',
            },
            {
              do: 'Read card C: your own pending dispute',
              see: 'Your friend was suspended last week and wants to challenge the school’s rule right now.',
            },
            {
              do: 'Decide about card C',
              ask: 'What should you do?',
              replies: ['Use it, so the project is real', 'Tell him to see a lawyer or legal aid; choose a different rule for study', 'Write his complaint'],
              right: 1,
              why: 'A live dispute needs a real professional. Studying a different rule keeps your project safe and keeps you from giving advice.',
            },
          ],
          record: 'In your own words: which rule will you choose, and which tests of the list does it pass?',
          after: 'A clear choice now saves a week later. If two rules tie, choose the shorter one.',
        },
      },
      {
        check: {
          ask: 'Why should a project like this stay away from a rule that is hurting you or a friend right now?',
          replies: ['Real disputes make better papers', 'Study is not advice, and a live dispute needs a real lawyer or legal aid', 'Courts forbid students from writing about rules', 'Rules that hurt you are always private'],
          right: 1,
          why: 'A live problem has deadlines and stakes that call for a licensed professional. Keep the project to study and send a real dispute to legal aid.',
        },
      },
      { say: 'Last, set a time budget. A project that has no hours attached rarely gets done. Let us do the arithmetic.' },
      {
        solve: {
          title: 'Budget the four sittings',
          prompt: 'Sitting 1 plan: 30 min. Sitting 2 research and draft: 45 min. Sitting 3 check: 30 min. Sitting 4 finish: 30 min. What is the total, in minutes?',
          answer: 135,
          unit: 'minutes',
          hints: ['Add the four sittings.', '30 + 45 = 75, then add 30 twice.'],
          solution: '30 + 45 + 30 + 30 = 135 minutes, a little over two hours across four sittings. Put each sitting on your calendar now.',
          after: 'Two hours and fifteen minutes is small. Put each sitting in your calendar so it counts.',
        },
      },
      { note: { prompt: 'Write your research question in one sentence: the rule, the clause, the test.', example: 'Does [public body]’s rule on [topic] survive [clause] under [test]?' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write your project brief',
          kind: 'write',
          prompt: 'Write a five-sentence brief: the rule and who made it, why it matters, your research question, the three parts of your finished package, and a line that it is study, not advice.',
          starter: 'My project is about a rule.',
          tests: [
            { name: 'Names the rule and a public body', uses: 'rule|policy|ordinance', flags: 'i' },
            { name: 'States a research question', uses: '\\?', flags: '' },
            { name: 'Names a clause or test', uses: 'First Amendment|equal protection|due process|strict|scrutiny|Establishment|Free Exercise', flags: 'i' },
            { name: 'Names the package: summary, analysis, sources', uses: 'summary[\\s\\S]*(analysis|explainer)|(analysis|explainer)[\\s\\S]*sources', flags: 'i' },
            { name: 'Says study, not advice', uses: 'not legal advice|study|not advice', flags: 'i' },
            { name: '4 to 7 sentences', sentences: [4, 7] },
            { name: '50 to 140 words', words: [50, 140] },
          ],
          hints: [
            'Sentence one: the rule and the body that made it. Sentence two: why it matters to real people.',
            'Sentence three is the question. Then the package. End with study, not advice.',
          ],
          solution: 'My project examines the two-week notice rule that a public state college applies to protests on its main quad. It matters because students use the quad for speech every day. My research question: does the rule survive the First Amendment as a time, place and manner restriction? My package will have a one-paragraph summary, a two-page analysis, and a list of sources. This is for study and is not legal advice.',
          review: 'A good brief names a public rule and its maker, asks a testable question tied to a clause, lists the three parts of the package and says plainly that it is study and not legal advice.',
          after: 'That brief is the first page of your project. Keep it open for the next three sittings.',
        },
      },
      { say: 'Choose carefully, save the brief, and bring it next time. In the next lesson you will gather the rule’s exact words and the cases.' },
    ],
    recap: [
      'Pick a public, short, findable rule that affects real people. Skip private actors and any dispute of your own that needs a lawyer.',
      'Write a research question that names the rule, the clause and the test. Budget four sittings and put them on your calendar.',
      'The package is a summary, a two-page analysis, a source list and a line that it is study and not legal advice.',
    ],
    words: [
      { term: 'research question', means: 'the single question your project is built to answer' },
      { term: 'primary source', means: 'the original text of a law, rule or court opinion' },
      { term: 'secondary source', means: 'a writer’s explanation of the law, like a news article or textbook' },
      { term: 'scope', means: 'what your project covers, and what it leaves out' },
    ],
    homework: {
      deed: 'Choose your rule and write your five-sentence project brief',
      how: '1. List three public rules from your own life: a school or college policy, a city ordinance, an agency or workplace rule. 2. Check each: public, short, findable, and not a live dispute. 3. Pick one and copy its exact text and where it is posted. 4. Write the five-sentence brief from the lesson. 5. Put the next three sittings on your calendar. Keep the file; it is your project folder.',
      link: 'https://www.law.cornell.edu/constitution',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'law201-14',
    title: 'Your project, step two: research the rule and draft',
    minutes: 13,
    goals: [
      'Gather the rule’s exact text and two or three real cases from free sources',
      'Brief each case and match it to your facts',
      'Draft an analysis in the conclusion, rule, application, conclusion form',
    ],
    steps: [
      {
        say: 'Step two is the working sitting. You gather your sources, read them with care, and write a first draft that is allowed to be rough.',
        board: {
          title: 'LAW 201 · Project Step Two',
          lines: [
            'Get the rule’s exact words',
            'Find two or three cases that decide the same kind of question',
            'Brief each one in four lines',
            'Draft: conclusion, rule, application, conclusion',
          ],
        },
      },
      { say: 'Start with the rule itself. Copy its exact words and note where you found it and the date. A paraphrase hides the detail a court would care about.' },
      { say: 'Then find cases. Google Scholar has a case law search that is free. CourtListener and Cornell’s Legal Information Institute are good too.' },
      { say: 'Search by the idea, not your town. For a protest notice rule, try permit, public forum and time place and manner. Add the word Supreme Court.' },
      {
        say: 'Read the opinion, not only the summary. Summaries are shortcuts, and they can be wrong. Here is a fast way to read.',
        board: {
          title: 'How to read an opinion fast',
          lines: [
            'Start at the end: who won?',
            'Find the sentence that begins “We hold” or “We conclude”',
            'Read the facts: do they match your rule?',
            'Note the test the Court used, in its own words',
            'Check whether the part you like is in the dissent',
          ],
        },
      },
      { say: 'A dissent is the losing side’s argument and is never the law. Presenting a dissent’s quote as the Court’s view is a serious mistake.' },
      {
        check: {
          ask: 'You find a great quote supporting your view, but it is in a dissent. What do you do?',
          replies: ['Use it as the Court’s holding', 'Use it and call it a dissent, only for what it adds, never as the rule', 'Drop the case forever', 'Quote it without saying where it came from'],
          right: 1,
          why: 'A dissent can show an argument, but it does not bind anyone. If you use it, label it a dissent and rely on the majority for the rule.',
        },
      },
      { say: 'Keep a running list as you read: case name, court, year, the holding in one line, and the link. It becomes your source list for free.' },
      { say: 'Cite cases the standard way: the name, the volume, the reporter, the page and the year. Tinker is Tinker v. Des Moines, 393 U.S. 503 (1969).' },
      { say: 'Cases from your own federal circuit or state bind courts there. A case from another circuit can persuade but does not bind. Say which it is.' },
      {
        say: 'Now the draft. Use four parts, in this order. It keeps you from wandering.',
        board: {
          title: 'The four-part draft',
          lines: [
            'Conclusion: your answer in one sentence, hedged',
            'Rule: the test and the case that sets it',
            'Application: your rule’s facts against each part of the test',
            'Conclusion: the answer again, with what could change it',
          ],
        },
      },
      {
        lab: {
          title: 'Assemble a draft at the table',
          at: 0,
          intro: 'Come to the demonstration table. The pieces of a draft are laid out, out of order. Put them together the way you will your own.',
          steps: [
            {
              do: 'Read the sample rule',
              see: 'A public college requires two weeks’ written notice and a fee before any protest on its main quad. No exceptions are listed.',
            },
            {
              do: 'Pick the opening line',
              ask: 'Which opening line fits the conclusion part?',
              replies: ['The rule is probably invalid: a long notice blocks timely speech, no exception.', 'Protests are a long American tradition.', 'I think the rule is unfair.'],
              right: 0,
              why: 'A conclusion states a clear, hedged answer first. The others are background or opinion and do not answer the question.',
            },
            {
              do: 'Add the rule part',
              ask: 'What belongs in the rule part?',
              replies: ['The test for neutral time, place and manner rules, and the case that gives it', 'Your feelings about protests', 'A list of every case you found'],
              right: 0,
              why: 'The rule part states the legal test and the case behind it, so the reader sees the standard you are applying.',
            },
            {
              do: 'Write the application',
              ask: 'What should the application do?',
              replies: ['Repeat the rule', 'Set the rule’s facts against each part of the test, one at a time', 'Describe the quad'],
              right: 1,
              why: 'Application is the heart of legal writing: take each element of the test and show how your facts meet or miss it.',
            },
            {
              do: 'Finish with the second conclusion',
              see: 'You close with the answer again, adding what could change it: a stated emergency exception, a shorter notice period, or evidence the college offers other ways to speak.',
            },
          ],
          record: 'In your own words: why is the application the part readers trust most?',
          after: 'The same four parts fit a one-paragraph answer and a ten-page brief. You have just learned a form that scales.',
        },
      },
      {
        say: 'A tip for the application part: take the test and turn each of its words into a short question, then answer them in order.',
        board: {
          title: 'Turning a test into questions',
          lines: [
            'Test: tailored to a significant interest, with alternatives',
            'Q1: What is the interest, and is it significant?',
            'Q2: Does the rule reach more speech than it needs to?',
            'Q3: Can people still speak another way?',
          ],
        },
      },
      { say: 'Write fast and keep it ugly. Fixing a rough page in lesson fifteen is easy. A blank page is not. Mark gaps with brackets and keep going.' },
      {
        check: {
          ask: 'Your draft’s application paragraph describes the quad in detail but never mentions the test. What is wrong?',
          replies: ['Nothing; description is application', 'It needs more adjectives', 'It never applies the test to the facts, so the answer does not follow', 'It should be the conclusion'],
          right: 2,
          why: 'Application must walk through each part of the test. Detail that is not tied to the test is just background.',
        },
      },
      {
        code: {
          title: 'Draft one application paragraph',
          kind: 'write',
          prompt: 'Write the Rule and Application for a public college’s two-week notice rule for quad protests. Use `Rule:` and `Application:` as the starts of two paragraphs. Name time, place and manner, significant interest and ample alternatives.',
          starter: 'Rule: \n\nApplication: ',
          tests: [
            { name: 'A Rule paragraph', uses: '^\\s*Rule:', flags: 'im' },
            { name: 'An Application paragraph', uses: '^\\s*Application:', flags: 'im' },
            { name: 'Names time, place and manner', uses: 'time, place,? and manner', flags: 'i' },
            { name: 'Names a significant interest', uses: 'significant (government )?interest', flags: 'i' },
            { name: 'Names ample alternatives', uses: 'alternative', flags: 'i' },
            { name: 'Applies to the notice rule', uses: 'notice|two weeks', flags: 'i' },
            { name: 'Two paragraphs', paragraphs: [2, 2] },
            { name: '60 to 160 words', words: [60, 160] },
          ],
          hints: [
            'Rule: a content-neutral time, place and manner rule is valid if it is narrowly tailored to a significant interest and leaves open ample alternatives.',
            'Application: take each part and say whether a two-week notice and a fee meet it.',
          ],
          solution: 'Rule: A content-neutral time, place and manner restriction in a public forum is valid if it is narrowly tailored to a significant government interest and leaves open ample alternative channels. Ward v. Rock Against Racism, 491 U.S. 781 (1989).\n\nApplication: The college’s interest in safety and scheduling is significant. But a two-week notice and a fee with no exception for events that respond to news may burden more speech than needed, so tailoring is doubtful. Other ways to speak, such as online, may not match a protest on the quad. The rule likely fails unless an exception exists.',
          review: 'A good Rule paragraph states the test and the case behind it. A good Application paragraph takes the interest, the tailoring and the alternatives in turn and reaches a hedged result.',
          after: 'You have just written the core of a legal analysis. Everything else in your project supports it.',
        },
      },
      { explain: { ask: 'Explain why you start a case search with the idea and not with your own town’s name.', look: ['idea', 'cases', 'forum', 'Supreme Court', 'same question'], model: 'Courts decide questions, not towns. Most cases about my rule will come from other places but ask the same question, like public forums or time, place and manner. Searching the idea finds binding and persuasive cases, while searching only my town finds almost nothing.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Save your draft with the date. Next time you take it apart, which is the best way to make it good.' },
    ],
    recap: [
      'Copy the rule’s exact text, then find two or three cases by the idea, reading the opinion itself and not only a summary.',
      'A dissent is never the law, and cases from other circuits persuade but do not bind. Cite cases the standard way.',
      'Draft in four parts: conclusion, rule, application, conclusion. Apply each part of the test to your facts.',
    ],
    words: [
      { term: 'opinion', means: 'a court’s written decision, with its holding and reasons' },
      { term: 'dissent', means: 'the losing judges’ written disagreement; not the law' },
      { term: 'binding authority', means: 'law a court must follow, such as a higher court in its own system' },
      { term: 'persuasive authority', means: 'law a court may consider but need not follow' },
      { term: 'citation', means: 'a standard reference that lets a reader find a case' },
      { term: 'application', means: 'the part of an analysis that sets facts against the test' },
    ],
    homework: {
      deed: 'Find two cases, brief each, and write your first draft',
      how: '1. Copy your rule’s exact text and its source. 2. Search Google Scholar (case law) or CourtListener for two or three cases on the same idea. 3. Read each opinion’s holding and write a four-line brief. 4. Write your draft in four parts: conclusion, rule, application, conclusion. Mark gaps with brackets. 5. Save it with the date. Aim for one to two pages of rough text.',
      link: 'https://scholar.google.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'law201-15',
    title: 'Your project, step three: check it, test it, improve it',
    minutes: 13,
    goals: [
      'Cite-check every case: read it, match it to your claim, check it still stands',
      'Add the strongest counterargument and answer it fairly',
      'Make the draft clear to a non-lawyer and honest about its limits',
    ],
    steps: [
      {
        say: 'First drafts are for getting words down. Today you try to break yours before anyone else does. Lawyers call it a cite-check, and it saves careers.',
        board: {
          title: 'LAW 201 · Project Step Three',
          lines: [
            'Cite-check: does each case say what you claim?',
            'Is it still good law?',
            'Counterargument: the best case against you',
            'Plain words, and honest hedges',
          ],
        },
      },
      {
        say: 'Think of the cite-check as three passes. Do them in order, with a different color of pen for each if you like.',
        board: {
          title: 'The three passes',
          lines: [
            'Pass 1: facts. Name, court, year, quotation exact',
            'Pass 2: meaning. Does the page say what I say?',
            'Pass 3: status. Is it still good law?',
          ],
        },
      },
      { say: 'Open each case again. Find the exact page that supports your sentence. If you cannot point to it, the claim is not ready to stand.' },
      { say: 'Check the details: the name, the year, the court and the holding. A wrong year or a misquoted holding makes readers doubt everything else.' },
      {
        say: 'Then ask whether the case is still good law. Courts overrule and narrow earlier cases. Here are free and paid ways to check.',
        board: {
          title: 'Is it still good law?',
          lines: [
            'Free: Google Scholar’s “How cited,” CourtListener citations',
            'Free: search the case name with “overruled”',
            'Paid, at law libraries: KeyCite and Shepard’s',
            'Read the newest cases that cite yours',
            'When unsure, say so in your text',
          ],
        },
      },
      { say: 'Be careful with Korematsu from 1944. The Court has since said it was wrong, and a student who cited it as good law would lose the reader at once.' },
      {
        check: {
          ask: 'A newer Supreme Court case says an older one was wrongly decided and “overruled.” What does that mean for your paper?',
          replies: ['Cite the old case as current law', 'The old case may still be cited but only as history, not as the rule', 'Nothing; both are fine', 'The newer case is invalid'],
          right: 1,
          why: 'An overruled case no longer states the law. You may mention it as history, but the rule has to come from the case that replaced it.',
        },
      },
      {
        say: 'There is also a ladder for authority. Your reader will ask which cases truly bind, so sort yours before you write a word about them.',
        board: {
          title: 'How much a case counts',
          lines: [
            'Binding: a higher court in your own system',
            'Strong: the U.S. Supreme Court, on federal questions',
            'Persuasive: another circuit or another state',
            'Not law: a dissent, a news story, a textbook',
          ],
        },
      },
      { say: 'Now argue against yourself. Write the best case on the other side, then answer it fairly. A paper that ignores the other side looks like advocacy.' },
      { say: 'A fair counterargument is not a straw man. If your classmate would say “that is not what we think,” you have not done it right.' },
      { say: 'In our example the college will say safety needs planning time. A fair answer admits that interest is real, then asks whether two weeks is needed.' },
      {
        lab: {
          title: 'Cite-check a draft at the judge’s desk',
          at: 1,
          intro: 'Come to the judge’s desk. A student’s draft lies there with red notes missing. Find the faults before the reader does.',
          steps: [
            {
              do: 'Read the claim about Tinker',
              see: 'The draft says: “Tinker v. Des Moines held that colleges can never limit protests on campus.”',
            },
            {
              do: 'Check the claim against the case',
              ask: 'What is wrong with that sentence?',
              replies: ['Tinker: public school students, armbands, limits only for real disruption', 'Nothing', 'Tinker was about the First Amendment’s Establishment Clause'],
              right: 0,
              why: 'The holding is narrower: public school students, quiet speech, no punishment without a real disruption. The draft overstated both the actors and the rule.',
            },
            {
              do: 'Read the second claim',
              see: 'The draft quotes a line from a dissent: “A school’s fear alone should never justify silence,” and calls it the Court’s view.',
            },
            {
              do: 'Fix the second claim',
              ask: 'What is the right fix?',
              replies: ['Leave it', 'Label it as a dissent or replace it with the majority’s words on the same point', 'Delete the paragraph'],
              right: 1,
              why: 'A dissent is not the law. Either call it a dissent or find the majority’s statement of the same idea.',
            },
            {
              do: 'Read the third claim',
              see: 'The draft cites a case from another state’s highest court as if it controlled in your state.',
            },
            {
              do: 'Fix the third claim',
              ask: 'What should the draft say?',
              replies: ['Nothing; it binds everywhere', 'That it is persuasive authority only, not binding here', 'Remove all state cases'],
              right: 1,
              why: 'Another state’s court does not bind yours. It can persuade, and a careful writer says that.',
            },
          ],
          record: 'In your own words: which of the three faults would you be most likely to make, and how will you catch it?',
          after: 'Overstated holdings, dissents and non-binding cases are the three classic faults. Now you can spot them.',
        },
      },
      { say: 'Next the hedges. “The rule is unconstitutional” sounds sure. “The rule likely fails under the Ward test” is honest. Courts can surprise you.' },
      { say: 'Last, the plain-words test. Give your draft to a friend who is not a lawyer. If they cannot say your answer in one sentence, simplify it.' },
      {
        solve: {
          title: 'How many cases can you rely on?',
          prompt: 'Your draft cites four cases for its rule. One is only a dissent. One was overruled. The other two are majority opinions still good law. How many may you rely on as the rule?',
          answer: 2,
          hints: ['Remove the dissent and the overruled case.', 'Four minus two.'],
          solution: 'A dissent is not the law, and an overruled case no longer states it. That leaves two majority opinions still good law, so you may rely on two.',
          after: 'Two good cases are better than four shaky ones. Quality beats a long list.',
        },
      },
      {
        check: {
          ask: 'Which sentence is the most honest in your conclusion?',
          replies: ['“This rule is definitely unconstitutional.”', '“Any judge will agree with me.”', '“No court could uphold this.”', '“Under Ward, the rule likely fails unless the college shows a need for a two-week notice.”'],
          right: 3,
          why: 'Honest legal writing says likely or probably, names the test and says what fact would change the answer. Absolutes are rarely safe.',
        },
      },
      {
        code: {
          title: 'Write the counterargument paragraph',
          kind: 'write',
          prompt: 'Write the paragraph that states the college’s best argument for its two-week notice rule and answers it fairly. Admit what is strong, then say where it falls short.',
          starter: 'The college is wrong about everything.',
          tests: [
            { name: 'States the college’s argument', uses: 'college (argues|says|will argue|contends)|the college’s', flags: 'i' },
            { name: 'Names the interest: safety or planning', uses: 'safety|planning|logistic|order', flags: 'i' },
            { name: 'Admits something is strong', uses: 'legitimate|valid|real|significant|reasonable', flags: 'i' },
            { name: 'Gives a fair answer', uses: 'however|but|still|yet', flags: 'i' },
            { name: 'Uses a hedge', uses: 'likely|probably|may|might', flags: 'i' },
            { name: 'Avoids absolutes', lacks: 'definitely|no court could|always wrong|obviously', flags: 'i' },
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: '45 to 130 words', words: [45, 130] },
          ],
          hints: [
            'First say the college’s side at its strongest: safety and planning time.',
            'Then answer: is two weeks needed, and is there an exception for events that respond to news?',
          ],
          solution: 'The college will argue that two weeks’ notice gives it time to plan for safety and to avoid conflicts between events. That interest is real and significant. However, a fixed two-week delay with no exception for events that respond to news may be broader than needed, and a shorter notice period might meet the same goal. The notice rule likely fails unless the college shows why less would not work.',
          review: 'A strong counterargument paragraph states the other side at full strength, grants what is valid, answers where the rule overreaches, and uses honest hedges instead of absolutes.',
          after: 'A paper that treats the other side fairly is more believable. Readers trust a writer who shows the best objection.',
        },
      },
      { note: { prompt: 'List the three checks you will run on every case you cite, in your own words.', example: 'Read the page that supports my sentence. Check the holding and year. Check it is still good law.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Revise tonight, using a reader. Next time you will package the work so that you can show it with pride, and with honesty about its limits.' },
    ],
    recap: [
      'Cite-check each case: find the page that supports your sentence, confirm name, year and holding, and confirm it is still good law.',
      'Never present a dissent as the rule, and say when a case persuades but does not bind. An overruled case is history, not law.',
      'Argue against yourself, hedge honestly with likely or probably, and test the draft on a reader who is not a lawyer.',
    ],
    words: [
      { term: 'cite-check', means: 'confirming every cited case says what you claim and is still good law' },
      { term: 'good law', means: 'a case or rule that has not been overruled or undone' },
      { term: 'overruled', means: 'declared wrong and no longer the law by a higher or later court' },
      { term: 'counterargument', means: 'the best argument against your position, stated fairly' },
      { term: 'hedge', means: 'a word like likely or probably that shows honest uncertainty' },
    ],
    homework: {
      deed: 'Cite-check your draft, add a counterargument, test it on a reader',
      how: '1. Reopen every case you cite. For each, find the page that supports your sentence and fix any overstatement. 2. Check each is still good law: use Google Scholar’s “How cited” or CourtListener. 3. Write one counterargument paragraph with a fair answer. 4. Replace any absolutes with honest hedges. 5. Give it to a friend who is not a lawyer, ask them to say your answer in one sentence, and revise. Keep both versions.',
      link: 'https://www.courtlistener.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'law201-16',
    title: 'Your project, step four: finish it, show it, name it',
    minutes: 13,
    goals: [
      'Package the explainer with a summary, sources and a clear disclaimer',
      'Describe the project on a résumé and in an interview',
      'Choose what to learn or do next in law',
    ],
    steps: [
      {
        say: 'Last sitting. You have a draft that you checked. Now you finish it, decide who sees it, and learn to say what you did in a sentence.',
        board: {
          title: 'LAW 201 · Project Step Four',
          lines: [
            'Package: summary, analysis, sources, disclaimer',
            'Show it: portfolio, writing sample, a person',
            'Name it: résumé line and interview answer',
            'Next: what to study or try',
          ],
        },
      },
      { say: 'Put the one-paragraph summary at the top. A busy reader decides in ten seconds whether to read on, so the summary has to carry the answer.' },
      { say: 'Then the analysis in its four parts, the source list with every case in standard form, and the date. Dates matter because law changes.' },
      {
        say: 'End with the disclaimer, in one plain sentence. It is honest and it keeps you on the right side of the line you learned in lesson nine.',
        board: {
          title: 'The package, finished',
          lines: [
            'Title and date',
            'Summary: question, answer, one reason, one caveat',
            'Analysis: conclusion, rule, application, conclusion',
            'Sources: each case in standard form, with a link',
            'Note: general information for study, not legal advice',
          ],
        },
      },
      { say: 'Leave out anything private: names of people in a live dispute, and any detail you would not want printed. Use public sources only.' },
      {
        check: {
          ask: 'Which line best belongs in the disclaimer?',
          replies: ['“This is legal advice for anyone affected.”', '“General information for study, not legal advice. See a lawyer for a real problem.”', '“I guarantee this analysis is right.”', '“No lawyer would disagree with this.”'],
          right: 1,
          why: 'It tells the reader plainly what the document is and sends real problems to a professional. Claims of advice or certainty are both wrong for a student.',
        },
      },
      { say: 'Save it as a PDF so it looks the same on every device, and keep the editable file too. Name it clearly, like Surname-Rule-Explainer-2026.' },
      {
        say: 'Where can it live? It can be a writing sample, a portfolio page, an attachment to an application, or a talking point at an interview.',
        board: {
          title: 'Where to show it',
          lines: [
            'Writing sample: for internships, clinics and pre-law programs',
            'Portfolio or a profile page: a one-line summary and a PDF link',
            'A person: a professor, advisor or mentor for feedback',
            'Interview: a two-minute story, not a recital',
          ],
        },
      },
      {
        lab: {
          title: 'Check the finished package at the desk',
          at: 1,
          intro: 'Come to the judge’s desk. Your finished package lies next to a checklist. Go through it as a careful reviewer would.',
          steps: [
            {
              do: 'Read the summary first',
              see: 'It says: “Does a public college’s two-week protest notice rule survive the First Amendment? Likely not, as written. The rule is content-neutral but may burden more speech than needed. An exception could save it.”',
            },
            {
              do: 'Judge the summary',
              ask: 'Does this summary carry the question, answer, reason and caveat?',
              replies: ['No, it hides the answer', 'Yes: all four are there in a few lines', 'It needs a case citation in every sentence'],
              right: 1,
              why: 'Question, answer, one reason and one caveat is the whole job of a summary. Citations belong in the analysis and sources.',
            },
            {
              do: 'Check the sources list',
              see: 'Each case is listed as name, volume, reporter, page and year, with a free link. One case is missing its year.',
            },
            {
              do: 'Fix the sources list',
              ask: 'What should you do about the missing year?',
              replies: ['Leave it; readers will guess', 'Look it up and add it, then recheck the rest of the list', 'Delete the case'],
              right: 1,
              why: 'A small gap in a citation weakens trust. Fix it and run through the others while you are there.',
            },
            {
              do: 'Check the disclaimer and privacy',
              see: 'The note says it is study, not legal advice. The text names no private person and uses only public sources.',
            },
            {
              do: 'Decide it is ready',
              ask: 'Is the package ready to share?',
              replies: ['Yes, once the missing year is fixed', 'No, it needs ten more pages', 'No, never share legal work'],
              right: 0,
              why: 'Two pages that are accurate and clear beat ten padded ones. Fix the small gap, then share it.',
            },
          ],
          record: 'In your own words: what would you say about this project in two sentences, to a stranger?',
          after: 'A finished two-page piece you checked yourself is worth more than a long one you never finished.',
        },
      },
      {
        say: 'A résumé bullet has a simple recipe. Learn it once and you can write one for every project you ever do.',
        board: {
          title: 'The résumé bullet recipe',
          lines: [
            'Verb: Analyzed, Researched, Wrote, Evaluated',
            'What: the rule, the clause, the test',
            'How: the evidence, such as cases cited or pages written',
            'One line, no claims bigger than the project',
          ],
        },
      },
      { say: 'Now the words for it. A résumé bullet uses a strong verb, says what you did, how, and what came of it, in one line.' },
      { say: 'For an interview, tell it as a short story: the situation, what you did, what you learned. Two minutes, with one honest limit you found.' },
      {
        check: {
          ask: 'Which résumé line is best for this project?',
          replies: ['“Studied law.”', '“Analyzed a college protest rule under the First Amendment; wrote a two-page explainer.”', '“Expert in constitutional law.”', '“Won a case about speech.”'],
          right: 1,
          why: 'It says what you did, how, and the evidence in a line. The others are vague or claim more than the project shows.',
        },
      },
      {
        code: {
          title: 'Write your résumé line and interview answer',
          kind: 'write',
          prompt: 'Write one résumé bullet in a single sentence, then a two-to-three sentence interview answer. Name your rule, the test, the cases you cited and one thing you learned.',
          starter: 'I know a lot about constitutional law.',
          tests: [
            { name: 'Starts with an action verb', uses: '^\\s*(Analyzed|Researched|Wrote|Evaluated|Examined|Tested|Reviewed)', flags: 'im' },
            { name: 'Names a rule or policy', uses: 'rule|policy|ordinance', flags: 'i' },
            { name: 'Names a clause or test', uses: 'First Amendment|equal protection|due process|time, place|scrutiny', flags: 'i' },
            { name: 'Mentions cited cases or cases', uses: 'case|cases|Supreme Court', flags: 'i' },
            { name: 'Says what was learned', uses: 'learned|found|realized|noticed', flags: 'i' },
            { name: 'Two paragraphs', paragraphs: [2, 2] },
            { name: '45 to 120 words', words: [45, 120] },
          ],
          hints: [
            'Paragraph one is a single résumé sentence: verb, rule, test, evidence.',
            'Paragraph two: what you did, what you found, and one honest thing you learned.',
          ],
          solution: 'Analyzed a public college’s protest-notice rule under the First Amendment and wrote a two-page explainer citing three Supreme Court cases.\n\nI chose a real rule from my own college and tested it as a time, place and manner restriction. I found it likely fails unless an exception exists. I learned that checking whether each case is still good law changed my draft more than anything else did.',
          review: 'A good résumé line has a strong verb, the rule, the test and the evidence in one sentence. A good interview answer is short, honest and ends on something learned.',
          after: 'Now you can say it at a table in thirty seconds. Practice it out loud once.',
        },
      },
      { say: 'What next? LAW 202 on criminal law and LAW 102 on research pair well. Mock trial, moot court and a campus legal clinic let you try the work.' },
      { say: 'If law school draws you, the LSAT is its admission test, run by LSAC, and a J.D. takes three years. Others use this in policy, teaching or compliance.' },
      { explain: { ask: 'In your own words, what did this project teach you that reading the lessons alone did not?', look: ['rule', 'cases', 'check', 'test', 'apply'], model: 'Reading shows how the test works. Doing a project made me find a real rule, find cases that match, apply each part of the test to the facts, and check every source. The cite-check and the counterargument taught me the most about being accurate and fair.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'You started with Marbury and finished with a piece of work of your own. Carry a pocket Constitution, and keep checking your sources.' },
    ],
    recap: [
      'Package the work: summary, four-part analysis, sources in standard form, a date, and a plain disclaimer that it is study and not legal advice.',
      'Keep it to public sources and leave out private details. Save a PDF and the editable file, and ask a real person for feedback.',
      'Name it with a verb-led résumé line and a two-minute interview story with one honest limit. Next steps: LAW 202, LAW 102, mock trial or a clinic.',
    ],
    words: [
      { term: 'writing sample', means: 'a short piece of your own work shared with an employer or program' },
      { term: 'portfolio', means: 'a collection of your best finished work, shown to others' },
      { term: 'moot court', means: 'a practice appeal in which students argue before mock judges' },
      { term: 'mock trial', means: 'a practice trial in which students play lawyers and witnesses' },
      { term: 'legal clinic', means: 'a program where supervised students help real clients' },
      { term: 'LSAT', means: 'the standardized test used for admission to law school' },
    ],
    homework: {
      deed: 'Finish the explainer, save it as a PDF, share it, add the résumé line',
      how: '1. Add the one-paragraph summary, the sources in standard form with links, the date and the disclaimer. 2. Check that it names no private person and uses only public sources. 3. Save a PDF and the editable file with a clear name. 4. Share it with one person who can give feedback, such as a professor or advisor. 5. Add your résumé bullet to your résumé or profile. 6. Write two things you would do differently next time.',
      link: 'https://www.lsac.org',
    },
  },
];

export const EXAM = [
  {
    ask: 'In Marbury v. Madison the Court refused to hear William Marbury’s case. What was its reason?',
    replies: ['Section 13 of the Judiciary Act conflicted with Article III, so that part was void', 'Marbury had no right to his job', 'Madison had already delivered the commission', 'The Court has no power to order officials'],
    right: 0,
    why: 'Marshall held Marbury had a right and a remedy, but the statute giving the Court first-hearing power in his case conflicted with Article III and was void.',
  },
  {
    ask: 'A student asks the Supreme Court to say whether a proposed law, not yet passed, would be constitutional. The Court declines. Why?',
    replies: ['Students lack the right to sue', 'Only the President may ask such questions', 'The Court gives no advisory opinions; there is no real case yet', 'The Constitution forbids the Court from reading bills'],
    right: 2,
    why: 'Article III limits courts to real cases and controversies. A hypothetical question about a bill is not one.',
  },
  {
    ask: 'Congress creates a national bank, though the Constitution never mentions banks. Which line of reasoning, from McCulloch, supports it?',
    replies: ['The Tenth Amendment gives Congress the power', 'The bank is a state power Congress borrowed', 'The Necessary and Proper Clause lets Congress choose reasonable means to carry out its listed powers', 'The President may create institutions without Congress'],
    right: 2,
    why: 'A bank helps Congress tax, borrow and coin money. McCulloch held that reasonable means to a listed end are within the power.',
  },
  {
    ask: 'A state, using its general power over health and safety, requires motorcycle riders to wear helmets. Which power is that?',
    replies: ['The police power of the states', 'A commerce power of Congress', 'An executive power of the President', 'A treaty power'],
    right: 0,
    why: 'Protecting health and safety is the core of the states’ police power, which the Tenth Amendment preserves.',
  },
  {
    ask: 'Congress orders every state’s officials to enforce a new federal program. Under the anti-commandeering rule, what is the likely result?',
    replies: ['Valid, because federal law is supreme', 'Valid, because states agreed to the Constitution', 'Valid if the President signs it', 'Struck down: Congress may not conscript state officers'],
    right: 3,
    why: 'Printz and Murphy hold that Congress may regulate individuals or set conditions on funds, but may not commandeer the states to run federal programs.',
  },
  {
    ask: 'Under Justice Jackson’s Youngstown test, when is a President’s power at its lowest?',
    replies: ['When Congress has expressly authorized the act', 'When Congress has been silent on the subject', 'When the act concerns war', 'When he acts against the expressed will of Congress'],
    right: 3,
    why: 'In zone three the President can rely only on his own constitutional powers, minus whatever Congress may validly control. Courts scrutinize such claims most closely.',
  },
  {
    ask: 'A state law classifies people by sex. Which level of review does a court apply?',
    replies: ['Rational basis', 'Intermediate scrutiny', 'Strict scrutiny', 'None; sex classifications are always allowed'],
    right: 1,
    why: 'Sex-based classifications get intermediate scrutiny: an important goal and a substantial relation to it, with an exceedingly persuasive justification.',
  },
  {
    ask: 'A public university expels a student for cheating, with no notice of the charge and no chance to answer it. Which claim is strongest?',
    replies: ['Equal protection under strict scrutiny', 'Substantive due process: education is a fundamental right', 'The Establishment Clause', 'Procedural due process: no notice and no hearing'],
    right: 3,
    why: 'When a public body takes something important, it owes notice and an opportunity to be heard first. Education is not a fundamental right under the Constitution.',
  },
  {
    ask: 'A town bans all picket signs that criticize the police, but permits every other sign. What is the likely result in court?',
    replies: ['Upheld, as a reasonable time, place and manner rule', 'Struck down: a content-based, viewpoint-based law that fails strict scrutiny', 'Upheld, because police matters are local', 'Struck down only if the signs are loud'],
    right: 1,
    why: 'The ban targets a message and a viewpoint. Content-based restrictions face strict scrutiny, and viewpoint discrimination almost never survives.',
  },
  {
    ask: 'A private employer fires a worker for a political post, and she sues, citing the First Amendment. What is the likely result?',
    replies: ['She wins; free speech protects all jobs', 'She wins if the post was polite', 'She loses the First Amendment claim: a private employer is not the government', 'She wins because speech is a fundamental right'],
    right: 2,
    why: 'The First Amendment restrains government action only. Other law, such as a state statute or a contract, might still protect her, but not the Constitution.',
  },
  {
    ask: 'A classmate’s brief says: “Held: public schools may never punish students for any speech.” What is the best criticism?',
    replies: ['It is exactly right', 'It correctly states the facts but not the issue', 'It states the holding too wide: Tinker allows punishment for real, substantial disruption', 'It confuses a school with a church'],
    right: 2,
    why: 'A holding is a rule no wider than the facts. Tinker protected quiet speech but allowed punishment where the school shows a material and substantial disruption.',
  },
  {
    ask: 'In Lopez the Court struck down a federal ban on guns near schools. What was its main reason?',
    replies: ['The ban was not about economic activity, and no link to commerce was shown', 'Congress may never regulate guns', 'The President had not signed it', 'The states had already banned guns'],
    right: 0,
    why: 'The Court held the gun-free-school-zone law did not regulate economic activity and Congress had not shown the link, so it exceeded the commerce power.',
  },
  {
    ask: 'Congress passes a law saying the President may impose a trade embargo on a named country, and he does. Which Jackson category fits?',
    replies: ['Category 3: power at its lowest', 'Category 2: a gray zone', 'None; embargoes are always illegal', 'Category 1: Congress has authorized it, so his power is at its highest'],
    right: 3,
    why: 'When the President acts on an express grant from Congress, he has both his own power and Congress’s, which is category 1 and the strongest position.',
  },
  {
    ask: 'A state denies business licenses to people of one national origin. Which level of review applies?',
    replies: ['Rational basis', 'Strict scrutiny', 'Intermediate scrutiny', 'No review: licenses are privileges'],
    right: 1,
    why: 'National origin is a suspect classification, so a law drawing lines by it gets strict scrutiny: a compelling goal and narrow tailoring.',
  },
  {
    ask: 'At a rally, a speaker says, “Someday this government should be overthrown.” No action is urged now. Under Brandenburg, what is the likely result?',
    replies: ['Unprotected: it advocates violence', 'Unprotected: the crowd was large', 'Protected: it is not aimed at imminent lawless action', 'Protected only if it was polite'],
    right: 2,
    why: 'Brandenburg removes protection only for speech aimed at, and likely to produce, imminent lawless action. Abstract advocacy of a future change stays protected.',
  },
  {
    ask: 'During a clinic’s first call, a caller asks a non-lawyer volunteer, “Do I have a case?” What should the volunteer do?',
    replies: ['Say what the volunteer thinks the outcome will be', 'Gather the facts and dates, and say an attorney will review and call back', 'Tell the caller to sue right away', 'Say that no one can help'],
    right: 1,
    why: 'A non-lawyer must not give legal advice. Gathering facts, flagging deadlines and referring the file to an attorney is the right job.',
  },
  {
    ask: 'A city is sued under Section 1983 because one police officer used excessive force. When can the city itself be liable?',
    replies: ['Always, since it employs the officer', 'Never; cities are immune', 'Only if the officer was off duty', 'When a city policy or widespread custom caused the violation'],
    right: 3,
    why: 'Under Monell a local government is liable only for its own policy or custom, not merely for employing someone who acted wrongly.',
  },
  {
    ask: 'A city limits yard signs to six square feet each, no matter what they say. What is the best description of that rule?',
    replies: ['Content-based, so strict scrutiny', 'Content-neutral, tested for tailoring to a significant interest', 'Always invalid', 'Exempt from the First Amendment'],
    right: 1,
    why: 'You need not read a sign to apply a size cap. It is content-neutral and gets time, place and manner review, which it usually survives if reasonably tailored.',
  },
  {
    ask: 'A county clerk posts on her own page, on her own time, that the county overpays a contractor. Which step helps her most?',
    replies: ['She spoke as part of her duties', 'It is a private gripe', 'She spoke as a citizen on a matter of public concern', 'The county is a private employer'],
    right: 2,
    why: 'Under Garcetti and Connick, speech as a citizen on a matter of public concern passes the first two steps. The county must then show real disruption to discipline her.',
  },
  {
    ask: 'Before relying on a case in your project explainer, what should you do?',
    replies: ['Copy its name from a news story', 'Cite the most-quoted line you can find', 'Use any case from any court as the rule', 'Read the page that supports your claim and check the case is still good law'],
    right: 3,
    why: 'A cite-check means confirming the case says what you claim and that it has not been overruled. Otherwise your analysis may rest on a mistake.',
  },
];
