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
];
