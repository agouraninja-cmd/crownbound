// LAW 101 — Intro to Law & the Legal System. Professor Araceli Zamudio, the
// Moot Court in the Gavelrock Courthouse (stations: the bench, the witness
// stand, the jury box; Odessa the clerk, Walt the witness, Dutch the bailiff).
// The first law class: where law comes from and which one wins, the two court
// ladders and what an appeal is, a lawsuit and a prosecution step by step,
// and reading an opinion and briefing it (Gideon v. Wainwright). American law,
// as it is today. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'law101-1',
    title: 'Where law comes from: constitutions, statutes, cases',
    minutes: 12,
    goals: [
      'Tell a constitution, a statute, a regulation and a court decision apart',
      'Say which one wins when two of them conflict',
      'Explain how a court’s decision becomes law for the next case',
    ],
    steps: [
      {
        say: 'Welcome to the Moot Court, and to LAW 101. I’m Professor Zamudio. Take a seat at either counsel table — they’re both yours today.',
        board: {
          title: 'LAW 101 · Lesson 1: Where Law Comes From',
          lines: [
            'Four sources: constitution, statute, regulation, case',
            'Which one wins in a conflict',
            'How one decision binds the next case',
          ],
        },
      },
      { say: 'Start with something real. Say you take a job waiting tables. What is the least they can pay you an hour? And who decided that?' },
      { say: 'That one question runs through every source of law at once. Follow it with me.' },
      {
        say: 'Here is your paycheck, traced back to where its rules come from.',
        board: {
          title: 'One paycheck, four sources',
          lines: [
            'Constitution: lets Congress regulate commerce',
            'Statute: Fair Labor Standards Act — at least $7.25 an hour',
            'Regulation: Labor Department rules on how tips count',
            'Cases: courts settle what unclear words mean',
            'Your state may set a higher minimum. Many do.',
          ],
        },
      },
      { say: 'A constitution sets up a government and limits it. The United States has one, and so does each of the fifty states.' },
      { say: 'A statute is a law passed by a legislature: Congress, or your state’s. A city council’s version is called an ordinance.' },
      { say: 'A regulation is a rule written by an agency — the Labor Department, the EPA — under power a statute gave it. It binds like a statute.' },
      { say: 'And a case is a court’s decision on a real dispute. It settles that dispute, and it guides every similar one after it.' },
      {
        check: {
          ask: 'Your city council votes that dogs must be leashed in city parks. What kind of law is that?',
          replies: ['A regulation', 'An ordinance — a local law', 'A court decision', 'A constitutional amendment'],
          right: 1,
          why: 'A legislature made it — the city’s own. Laws passed by a city or county council are ordinances. An agency’s rule would be a regulation.',
        },
      },
      {
        lab: {
          title: 'Four papers on the bench',
          at: 0,
          intro: 'Come up to the bench. Odessa has laid out four papers. Tell me what each one is — before anyone tells you its title.',
          steps: [
            {
              do: 'Read the first paper',
              see: '“The Congress shall have Power … To regulate Commerce with foreign Nations, and among the several States …” It is short and old, and it says what a government may do.',
            },
            {
              do: 'Read the second paper',
              ask: '“Every employer shall pay … not less than … $7.25 an hour.” It is marked 29 U.S.C. § 206. What is it?',
              replies: ['A constitution', 'A statute passed by Congress', 'A court decision'],
              right: 1,
              why: 'U.S.C. is the United States Code, where Congress’s statutes are collected by subject. Title 29 is labor. This is the federal minimum wage.',
            },
            {
              do: 'Read the third paper',
              ask: 'It is from 29 C.F.R. Part 531, issued by the Department of Labor, on how tips may count toward wages. What is it?',
              replies: ['A regulation written by an agency', 'A statute', 'A state constitution'],
              right: 0,
              why: 'C.F.R. is the Code of Federal Regulations. An agency wrote it, under power the statute gave it, to fill in details Congress left open.',
            },
            {
              do: 'Read the fourth paper',
              see: 'It opens with two names joined by “v.”, tells the story of a worker and a restaurant, explains why one side is right, and ends: “The judgment is affirmed.”',
            },
            {
              do: 'Sort the four',
              ask: 'Which paper can Congress NOT change by passing an ordinary new law?',
              replies: ['The statute', 'The regulation', 'The Constitution'],
              right: 2,
              why: 'Congress can rewrite its own statute or override an agency’s rule. The Constitution changes only by amendment — usually two-thirds of both houses, then three-fourths of the states.',
            },
          ],
          record: 'In your own words: how can you tell a statute from a regulation?',
          after: 'Lawyers make that sort in seconds. The citation alone — U.S.C., C.F.R., two names with a v. — tells you what you are holding.',
        },
      },
      {
        say: 'Now, when two of them conflict, which one wins? There is an order.',
        board: {
          title: 'Which one wins?',
          lines: [
            '1. The U.S. Constitution — the supreme law of the land',
            '2. Federal statutes and treaties',
            '3. Federal regulations (only within their statute)',
            'Each state: its constitution > statutes > regulations',
            'Valid federal law beats a state law it conflicts with',
          ],
        },
      },
      { say: 'That last line is the Supremacy Clause, in Article VI of the Constitution. When you truly can’t obey both, the state law gives way.' },
      { say: 'But federal law is often a floor, not a ceiling. Your state may require a higher minimum wage, and then the higher one applies.' },
      {
        check: {
          ask: 'Federal law says at least $7.25 an hour. Your state’s law says at least $15. What must your employer pay you?',
          replies: ['$7.25 — federal law always wins', '$15 — the higher rate applies', 'Whichever the employer chooses'],
          right: 1,
          why: 'There is no conflict: paying $15 obeys both laws. The federal number is a floor. Supremacy only matters when you can’t obey both.',
        },
      },
      {
        say: 'The fourth source is the oldest. Courts make law by deciding cases.',
        board: {
          title: 'Cases: law made by deciding',
          lines: [
            'Common law: rules built up from past decisions',
            'Precedent: an earlier decision on the same question',
            'Stare decisis: “to stand by things decided”',
            'Like cases are decided alike',
          ],
        },
      },
      { say: 'Much of contract law and injury law grew from judges’ decisions, one case at a time. That body of judge-made law is the common law.' },
      { say: 'Courts also read statutes. A law bans “vehicles” in the park. Is a bicycle a vehicle? A court decides — and the next court follows.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A friend says, “Judges just apply the law. They don’t make it.” What would you tell them?',
          look: ['precedent', 'common law', 'interpret', 'binds'],
          model: 'Partly true. Judges apply statutes, but they decide what unclear words mean, and that reading binds later cases as precedent. Whole fields, like contracts and injury law, grew mostly from judges’ decisions: the common law.',
        },
      },
      { say: 'Remember: in the U.S. there are two layers, federal and state, each with all four sources. Next time, the two sets of courts that go with them.' },
    ],
    recap: [
      'A constitution sets up and limits a government. A legislature passes statutes. An agency writes regulations. Courts decide cases.',
      'The U.S. Constitution is supreme, and valid federal law beats a conflicting state law — but a state may give more than a federal floor.',
      'Precedent: courts follow earlier decisions on the same question. That is how a decided case becomes law.',
    ],
    words: [
      { term: 'constitution', means: 'the founding law that sets up a government, divides its power and limits it' },
      { term: 'statute', means: 'a law passed by a legislature, such as Congress or a state legislature' },
      { term: 'ordinance', means: 'a law passed by a city or county' },
      { term: 'regulation', means: 'a rule written by a government agency under power a statute gave it' },
      { term: 'Supremacy Clause', means: 'Article VI: the Constitution and valid federal law beat conflicting state law' },
      { term: 'common law', means: 'law built up from judges’ decisions, case by case' },
      { term: 'precedent', means: 'an earlier court decision that guides or binds the decision of a like case' },
      { term: 'stare decisis', means: 'Latin, “to stand by things decided”: the rule that courts follow precedent' },
    ],
    homework: {
      deed: 'Find your state’s minimum wage law and trace it to its source',
      how: 'Search “[your state] minimum wage” on your state labor department’s site. Find the statute’s own citation, not a news story. Write down: the rate, whether it is above $7.25, and whether an agency rule adds details. Three lines in your notebook.',
      link: 'https://www.dol.gov/agencies/whd/minimum-wage/state',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'law101-2',
    title: 'State and federal courts, from trial to appeal',
    minutes: 12,
    goals: [
      'Name the three levels of court in the federal system and in most states',
      'Tell whether a case can go to federal court or belongs in state court',
      'Say where an appeal goes, and what an appeals court does and does not do',
    ],
    steps: [
      {
        say: 'Last time: two layers of law, federal and state. Today: the two sets of courts that go with them.',
        board: {
          title: 'Lesson 2: Two Court Systems',
          lines: [
            'State courts and federal courts, side by side',
            'Trial court → appeals court → supreme court',
            'Which system takes a case',
            'What an appeal is — and is not',
          ],
        },
      },
      { say: 'Picture two ladders standing side by side. One is your state’s courts. The other is the federal courts. Each has three rungs.' },
      {
        say: 'Here they are, rung by rung.',
        board: {
          title: 'Two ladders',
          lines: [
            'FEDERAL: U.S. District Court (trial) — 94 districts',
            '→ U.S. Court of Appeals — 13 circuits',
            '→ U.S. Supreme Court — nine justices',
            'STATE: trial court → appeals court → state supreme court',
            'Names vary: New York’s “Supreme Court” is a trial court!',
          ],
        },
      },
      { say: 'The bottom rung is the trial court: a room like this one. One judge, witnesses, exhibits, sometimes a jury. The facts are found here.' },
      { say: 'The middle rung is the intermediate appeals court. Most states have one; a few go straight from trial to their supreme court.' },
      { say: 'The top rung has the last word: the state supreme court on its own state’s law, the U.S. Supreme Court on federal law.' },
      { say: 'Now, which ladder does a case climb? Most cases — traffic, divorce, leases, most crimes — start and end in state court.' },
      {
        say: 'Federal courts take only the cases the Constitution and Congress give them. These are the main doors in.',
        board: {
          title: 'When a federal court can hear a case',
          lines: [
            'Federal question: it arises under federal law',
            'Diversity: parties from different states,',
            '   AND more than $75,000 at stake',
            'The United States is a party',
            'Federal crimes: prosecuted by the U.S. in federal court',
          ],
        },
      },
      { say: 'Many cases could go to either. State courts can hear most federal claims too. Choosing the court is a lawyer’s first big decision.' },
      {
        lab: {
          title: 'Odessa’s new files',
          at: 0,
          intro: 'Come up to the bench. Odessa has three new files. You’re her deputy today: tell her which ladder each one can climb.',
          steps: [
            {
              do: 'Open the first file',
              ask: 'A tenant in Ohio sues her Ohio landlord for her $1,500 deposit, under Ohio law. Which court?',
              replies: ['Federal district court', 'Ohio state court', 'The U.S. Supreme Court'],
              right: 1,
              why: 'Same state, state law, far under $75,000: no door into federal court. It belongs in state court — often small claims.',
            },
            {
              do: 'Open the second file',
              ask: 'A worker says she was fired for her religion, against the federal Civil Rights Act. Which courts could hear it?',
              replies: ['Only state court', 'Federal court — or state court', 'Only the U.S. Supreme Court'],
              right: 1,
              why: 'It arises under federal law, so it is a federal question. State courts can hear most federal claims too, so she has a choice.',
            },
            {
              do: 'Open the third file',
              ask: 'A Texas rancher sues a Florida grower for $2 million over a broken contract. Which court?',
              replies: ['Only state court', 'Federal court is open to it: diversity', 'Only federal court'],
              right: 1,
              why: 'Different states and over $75,000: diversity. A federal court may hear it, but a state court could too.',
            },
            {
              do: 'Hand the files back',
              see: 'Odessa stamps each one with the date and time. “Two of those could go either way,” she says. “That’s the lawyers’ call, not mine.”',
            },
          ],
          record: 'In your own words: what are the two main doors into federal court?',
          after: 'Good. LAW 301 spends a whole lesson on this. For now: federal law, or different states with more than $75,000 at stake.',
        },
      },
      {
        say: 'Now, appeals. The loser at trial usually gets one appeal as of right, to the middle rung. Here is what that court does.',
        board: {
          title: 'An appeal is not a do-over',
          lines: [
            'No new witnesses, no jury, no new evidence',
            'The court reads the record: transcript, exhibits, briefs',
            'It asks: did the trial court get the LAW right?',
            'Facts found below are rarely disturbed',
            'Results: affirmed, reversed, or remanded (sent back)',
          ],
        },
      },
      { say: 'In the federal courts of appeals, a panel of three judges decides. The lawyers argue from the record, and the judges question them.' },
      { say: 'The record matters. If a lawyer didn’t object at trial, on the record, it is usually too late to complain about it on appeal.' },
      {
        check: {
          ask: 'The jury believed the other side’s witness, not yours. Can you win an appeal by arguing the jury should have believed yours?',
          replies: ['Yes — the appeals court hears the witnesses again', 'Rarely — weighing witnesses is the jury’s job', 'Yes, if you bring a new witness'],
          right: 1,
          why: 'Appeals courts don’t rehear witnesses. They defer to what the jury found and look for legal errors: a wrong instruction, evidence wrongly let in.',
        },
      },
      { say: 'The top rung picks its cases. The U.S. Supreme Court is asked to hear thousands each year and agrees to fewer than a hundred.' },
      {
        say: 'One more idea, and it ties back to precedent: which decisions must a court follow?',
        board: {
          title: 'Binding or only persuasive?',
          lines: [
            'A court must follow the courts above it, on its own ladder',
            'Ninth Circuit rulings bind federal courts in the West only',
            'A state supreme court has the last word on its state’s law',
            'U.S. Supreme Court: binding on federal law, everywhere',
            'Anything else is persuasive: it may convince, not command',
          ],
        },
      },
      {
        check: {
          ask: 'A federal trial judge in Texas finds a Ninth Circuit decision right on point. Must she follow it?',
          replies: ['Yes — every federal decision binds every court', 'No — it is only persuasive; she is bound by the Fifth Circuit', 'Yes, unless a state court disagrees'],
          right: 1,
          why: 'Texas is in the Fifth Circuit. She must follow the Fifth Circuit and the Supreme Court. The Ninth Circuit can persuade her, but it can’t bind her.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Draw the two ladders from memory: each rung’s name, and one kind of case that starts on each ladder.',
          example: 'Federal: District Court → Court of Appeals → Supreme Court (a federal crime). State: trial court → appeals court → state supreme court (a divorce).',
        },
      },
      { say: 'Next time we follow a single event into court twice — as a lawsuit and as a prosecution — step by step.' },
    ],
    recap: [
      'Two ladders: federal (district court, court of appeals, Supreme Court) and state (trial court, appeals court, state supreme court).',
      'Federal courts hear federal questions, diversity cases over $75,000, cases the U.S. is party to, and federal crimes. Most cases are in state court.',
      'An appeal reviews the record for legal error. No new witnesses, and the jury’s findings of fact are rarely disturbed.',
      'A court must follow the courts above it on its own ladder. Every other decision is only persuasive.',
    ],
    words: [
      { term: 'trial court', means: 'the court where a case starts: evidence is heard and the facts are found' },
      { term: 'appellate court', means: 'a court that reviews a lower court’s decision for legal error' },
      { term: 'federal question', means: 'a case arising under the U.S. Constitution or a federal law' },
      { term: 'diversity jurisdiction', means: 'federal power over a case between citizens of different states with more than $75,000 at stake' },
      { term: 'the record', means: 'everything from the trial — transcript, exhibits, filings — that an appeals court reviews' },
      { term: 'affirm, reverse, remand', means: 'an appeals court’s results: let the decision stand, overturn it, or send the case back' },
      { term: 'binding authority', means: 'a decision a court must follow: one from a higher court on its own ladder' },
      { term: 'persuasive authority', means: 'a decision a court may follow if convinced, but need not' },
    ],
    homework: {
      deed: 'Write out both court ladders where you live, with their real names',
      how: 'On your state judiciary’s website, find the names of your trial court, your appeals court (if there is one) and your highest court. On uscourts.gov, find your federal district and circuit. Write both ladders in your notebook.',
      link: 'https://www.uscourts.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'law101-3',
    title: 'A lawsuit and a prosecution, step by step',
    minutes: 13,
    goals: [
      'Tell a civil case from a criminal one: who brings it, what is at stake, the burden of proof',
      'List the main steps of a civil lawsuit, from complaint to judgment',
      'List the main steps of a criminal case, from arrest to sentence',
    ],
    steps: [
      {
        say: 'Today we walk two cases through this room. Both start with one moment on Mill Street.',
        board: {
          title: 'Lesson 3: A Lawsuit and a Prosecution',
          lines: [
            'One crash, two cases',
            'Civil: a person sues',
            'Criminal: the government prosecutes',
            'Each, step by step',
          ],
        },
      },
      { say: 'Walt, our witness, saw it. A delivery van ran a red light and hit a cyclist — call her Rosa. She broke her arm.' },
      { say: 'From that one moment, two separate cases can grow. The state can prosecute the driver. And Rosa can sue.' },
      {
        say: 'Here is how the two differ.',
        board: {
          title: 'Civil vs. criminal',
          lines: [
            'Brought by: the injured person | the government',
            'Named: Rosa v. Van Co. | State v. Driver',
            'At stake: money or an order | jail, fines, probation',
            'Burden: more likely than not | beyond a reasonable doubt',
            'Result: liable / not liable | guilty / not guilty',
          ],
        },
      },
      { say: 'Notice: Rosa is not a party to the criminal case. She is a witness and a victim. The prosecutor decides whether to charge — not her.' },
      { say: 'The burdens differ on purpose. Taking away someone’s liberty demands far more certainty than moving money from one side to the other.' },
      {
        lab: {
          title: 'Two verdicts from one set of facts',
          at: 2,
          intro: 'Come sit in the jury box. Dutch will hand you the judge’s instructions. Same evidence, two trials — you decide both.',
          steps: [
            {
              do: 'Hear the evidence',
              see: 'Walt swears the light was red. The driver swears it was yellow. The corner camera was broken that day. You come away thinking: probably red — but you are far from sure.',
            },
            {
              do: 'Read the civil instruction',
              ask: '“Find for the plaintiff if she proved it is more likely true than not.” Rosa v. the van company. Your verdict?',
              replies: ['For Rosa: the company is liable', 'For the company: not liable'],
              right: 0,
              why: 'Probably red is enough. A preponderance of the evidence means more likely than not: the scale only has to tip.',
            },
            {
              do: 'Read the criminal instruction',
              ask: '“Convict only if the State proved guilt beyond a reasonable doubt.” State v. the driver. Your verdict?',
              replies: ['Guilty', 'Not guilty'],
              right: 1,
              why: 'You have a real doubt, grounded in the evidence. That is the highest standard in law. Not guilty doesn’t mean innocent — it means not proven.',
            },
            {
              do: 'Hand the verdicts to Dutch',
              see: 'Dutch carries both slips to the bench. The company must pay Rosa’s damages; the driver is not guilty of a crime. Both verdicts are right.',
            },
          ],
          record: 'In your own words: how can someone be found not guilty, yet still have to pay?',
          after: 'It’s no glitch. O.J. Simpson was acquitted of murder in 1995, then found liable in a civil suit over the same deaths in 1997.',
        },
      },
      {
        say: 'Now the lawsuit, step by step.',
        board: {
          title: 'A lawsuit, step by step',
          lines: [
            '1. Complaint filed; the defendant is served',
            '2. Answer — or a motion to dismiss',
            '3. Discovery: documents, written questions, depositions',
            '4. Motions; most cases settle along the way',
            '5. Trial → verdict → judgment → appeal',
          ],
        },
      },
      { say: 'Rosa’s lawyer files a complaint: who did what, why it breaks the law, what she wants. Then the company is served — formally handed the papers.' },
      { say: 'Then the clock runs. In federal court the defendant has 21 days to answer. State rules differ — California gives 30. Check yours.' },
      {
        solve: {
          title: 'When is the answer due?',
          prompt: 'The van company is served in a federal case on Monday, March 1. Its answer is due 21 days later. Count as the federal rules do: skip the day of service, then count every day, weekends included. On what date is the answer due?',
          answer: 'March 22',
          accept: ['march 22nd', 'mar 22', 'monday march 22', '3/22', '22 march'],
          hints: [
            'Day 1 is March 2 — the day after service.',
            'If March 2 is day 1, day 21 is twenty days after it: March 2 + 20.',
          ],
          solution: 'Skip March 1, the day of service. March 2 is day 1, so day 21 is March 22 — a Monday, so the deadline stands. Had day 21 fallen on a weekend or a legal holiday, it would run to the next court day.',
          after: 'Lawyers put every deadline on the calendar the day the papers arrive. A missed answer can lose the case by default.',
        },
      },
      { say: 'Discovery is where most of the work is. Each side hands over relevant documents, answers written questions, and sits for depositions under oath.' },
      { say: 'Most civil cases never reach a jury. They settle, or a judge decides them on a motion. A trial is the exception, not the rule.' },
      {
        check: {
          ask: 'Before trial, Rosa’s lawyer questions the driver under oath in an office, with a court reporter typing every word. What is that?',
          replies: ['A deposition — part of discovery', 'An arraignment', 'Cross-examination at trial', 'An appeal'],
          right: 0,
          why: 'A deposition is sworn testimony taken out of court during discovery. Arraignment belongs to criminal cases; cross-examination happens at trial.',
        },
      },
      {
        say: 'Now the prosecution, step by step. The details vary by state, but the shape is the same.',
        board: {
          title: 'A prosecution, step by step',
          lines: [
            '1. Arrest (or a summons) and booking',
            '2. Charges: by the prosecutor, or a grand jury indictment',
            '3. First appearance, arraignment: plea; bail or release',
            '4. Plea bargaining and motions',
            '5. Trial → verdict → sentencing → appeal',
          ],
        },
      },
      { say: 'The accused has rights at every step: to a lawyer, to stay silent, to a jury for a serious charge. LAW 202 takes them one by one.' },
      { say: 'Most criminal cases end in a guilty plea, often to a lesser charge, not in a trial. As a public defender, I tried only a small share of mine.' },
      {
        check: {
          ask: 'A jury finds the driver not guilty. The prosecutor is sure it got it wrong. Can the State appeal and try him again?',
          replies: ['Yes, in the court of appeals', 'No — an acquittal is final', 'Yes, if Rosa asks it to'],
          right: 1,
          why: 'The Fifth Amendment bars putting someone in jeopardy twice for the same offense, so an acquittal ends it. Rosa’s civil suit is a separate case and goes on.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the civil steps and the criminal steps side by side. Where do they look most alike, and where do they differ most?',
          example: 'Complaint ↔ charges. Answer ↔ plea. Discovery in both. Both can end in a trial — but the burden of proof is far higher in a criminal one.',
        },
      },
      { say: 'Next time: what a court writes when it decides, and how to boil an opinion down to one page.' },
    ],
    recap: [
      'Civil: a person sues for money or an order and must prove it more likely than not. Criminal: the government prosecutes, beyond a reasonable doubt.',
      'One event can bring both cases. Not guilty in one and liable in the other can both be right.',
      'A lawsuit: complaint and service, answer, discovery, motions or settlement, trial, judgment, appeal. Deadlines are counted to the day.',
      'A prosecution: arrest, charges, arraignment and plea, bargaining, trial, sentencing. An acquittal is final.',
    ],
    words: [
      { term: 'plaintiff', means: 'the person who brings a civil lawsuit' },
      { term: 'defendant', means: 'the person sued in a civil case, or charged in a criminal one' },
      { term: 'prosecutor', means: 'the government’s lawyer, who decides whether to charge a crime and tries the case' },
      { term: 'preponderance of the evidence', means: 'the civil burden of proof: more likely true than not' },
      { term: 'beyond a reasonable doubt', means: 'the criminal burden of proof, the highest in law' },
      { term: 'discovery', means: 'the stage before trial when each side must share evidence with the other' },
      { term: 'deposition', means: 'sworn testimony taken outside court, before trial, with a court reporter' },
      { term: 'arraignment', means: 'the hearing where criminal charges are read and the accused enters a plea' },
    ],
    homework: {
      deed: 'Watch twenty minutes of a real court hearing, in person or streamed',
      how: 'Most courtrooms are open to the public; many courts also stream hearings online (search “[your state] court livestream”). Note: is it civil or criminal? Which step of the case is it? Who carries the burden of proof?',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'law101-4',
    title: 'Reading a court opinion and writing a case brief',
    minutes: 13,
    goals: [
      'Read a case citation and say what each part means',
      'Find the facts, issue, holding and reasoning in an opinion',
      'Write the issue and holding of a case brief',
    ],
    steps: [
      {
        say: 'Today, the skill every law student uses every day: reading what a court wrote, and briefing it.',
        board: {
          title: 'Lesson 4: Reading an Opinion',
          lines: [
            'The citation: where to find it',
            'The parts of an opinion',
            'The brief: facts, issue, holding, reasoning',
          ],
        },
      },
      { say: 'I’ll use my favorite case. You’ll see why. It began with a petition from a Florida prison, handwritten in pencil.' },
      {
        say: 'First, the citation. It tells you exactly where the opinion is printed.',
        board: {
          title: 'Reading a citation',
          lines: [
            'Gideon v. Wainwright, 372 U.S. 335 (1963)',
            'Gideon v. Wainwright — the parties',
            '372 — the volume',
            'U.S. — United States Reports · 335 — the first page',
            '(1963) — the year it was decided',
          ],
        },
      },
      { say: 'In the U.S. Supreme Court, the first name is the petitioner — the side asking for review. Wainwright ran Florida’s prisons.' },
      { say: 'The facts. In 1961 Clarence Earl Gideon was charged with breaking into a pool hall in Panama City, Florida. A felony.' },
      { say: 'He couldn’t afford a lawyer and asked the judge to appoint one. Florida then appointed counsel only in capital cases. The judge said no.' },
      { say: 'Gideon defended himself, was convicted, and got five years. From prison he petitioned the U.S. Supreme Court, by hand.' },
      {
        check: {
          ask: 'Which of these is a FACT of Gideon’s case, not something the Court decided?',
          replies: ['The right to counsel binds the states', 'Gideon asked for a lawyer and was refused', 'An earlier case on this was wrong'],
          right: 1,
          why: 'Facts are what happened before the court ruled. The other two are what the Court decided. A brief keeps the two apart.',
        },
      },
      {
        say: 'Every opinion has the same bones. Learn them once and you can find your way through any case.',
        board: {
          title: 'The parts of an opinion',
          lines: [
            'Caption and citation: who, which court, when',
            'Facts and procedural history: what happened, who won below',
            'Issue: the legal question the court must answer',
            'Holding and reasoning: the answer, and why',
            'Disposition: affirmed, reversed, remanded',
          ],
        },
      },
      { say: 'Some cases add a concurrence — agreeing, for other reasons — or a dissent, disagreeing. Only the majority’s holding binds.' },
      { say: 'Not every line of the majority opinion is the holding. A remark the decision doesn’t rest on is called dicta. It can persuade, but it doesn’t bind.' },
      { say: 'The issue in Gideon: does the right to counsel require a state to appoint a lawyer for a poor defendant charged with a felony?' },
      { say: 'The holding, unanimous: yes. The Sixth Amendment right to counsel is fundamental, and the Fourteenth Amendment makes it bind the states.' },
      { say: 'The reasoning, in Justice Black’s words: “lawyers in criminal courts are necessities, not luxuries.” A fair trial needs one.' },
      { say: 'Disposition: reversed, and sent back. Florida retried Gideon, this time with a lawyer — and the jury acquitted him.' },
      {
        say: 'Now you boil it down. That is a case brief.',
        board: {
          title: 'The case brief',
          lines: [
            'Facts: only the ones the decision turns on',
            'Procedural history: who won below, how it got here',
            'Issue: a yes-or-no question with the key facts in it',
            'Holding: the answer, as a rule — “Yes. A state must…”',
            'Reasoning: the two or three steps that got the court there',
          ],
        },
      },
      { say: 'A brief is for you: one page, your own words. Writing it forces you to find the holding, which is the hardest part to spot.' },
      {
        check: {
          ask: 'Suppose a majority opinion adds, “A misdemeanor might be different, but that is not this case.” Is that part of the holding?',
          replies: ['Yes — everything in the majority opinion binds', 'Only if the dissent agrees', 'No — it is dicta, a remark the decision doesn’t rest on'],
          right: 2,
          why: 'The holding answers the issue actually decided. A side remark is dicta: later courts may weigh it, but it doesn’t bind them.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Brief Gideon: the issue and the holding',
          kind: 'write',
          prompt: 'Write the Issue and the Holding of Gideon v. Wainwright for your brief. Start one paragraph with `Issue:` and write it as a yes-or-no question. Start the next with `Holding:` and answer it as a rule.',
          starter: 'Issue: \n\nHolding: ',
          tests: [
            { name: 'An Issue paragraph', uses: '^\\s*Issue:', flags: 'im' },
            { name: 'A Holding paragraph', uses: '^\\s*Holding:', flags: 'im' },
            { name: 'The issue is a question', uses: 'Issue:[^?]*\\?[\\s\\S]*Holding:', flags: 'i' },
            { name: 'Names the right at stake: a lawyer', uses: 'counsel|lawyer|attorney', flags: 'i' },
            { name: 'Says who must provide it: the state', uses: '\\bstates?\\b', flags: 'i' },
            { name: 'Two paragraphs', paragraphs: [2, 2] },
            { name: '25 to 90 words', words: [25, 90] },
          ],
          hints: [
            'Put the key facts in the issue: a defendant who can’t afford a lawyer, a felony charge, a state court.',
            'Issue: Does the Sixth Amendment require a state to appoint a lawyer for a poor defendant charged with a felony? Holding: Yes. …',
          ],
          solution: 'Issue: Does the Sixth Amendment right to counsel, applied to the states through the Fourteenth Amendment, require a state to appoint a lawyer for a defendant charged with a felony who cannot afford one?\n\nHolding: Yes. The right to counsel is fundamental to a fair trial, so a state must provide a lawyer to a poor defendant charged with a felony.',
          review: 'A good issue is a yes-or-no question that names the right and the key facts: a poor defendant, a felony, a state court. A good holding answers it as a rule that would decide the next case — not just “Gideon won.”',
          after: 'That is the heart of a brief. Add the facts and the reasoning, and you have the whole page.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is the difference between a case’s holding and its reasoning?',
          look: ['answer', 'issue', 'rule', 'why'],
          model: 'The holding is the court’s answer to the issue, stated as a rule: a state must appoint counsel for a poor defendant charged with a felony. The reasoning is why: without a lawyer, a fair trial isn’t possible.',
        },
      },
      { say: 'That is LAW 101: where law comes from, which court hears what, how a case moves, and how to read what a court decided. Well done.' },
    ],
    recap: [
      'A citation gives the parties, the volume, the reporter, the first page and the year: Gideon v. Wainwright, 372 U.S. 335 (1963).',
      'An opinion: facts and history, issue, holding, reasoning, disposition. Only the majority’s holding binds; dicta and dissents can only persuade.',
      'A brief: the facts that matter, the issue as a yes-or-no question, the holding as a rule, the reasoning in a few steps.',
      'Gideon: a state must appoint a lawyer for a defendant charged with a felony who cannot afford one.',
    ],
    words: [
      { term: 'citation', means: 'where a case is printed: volume, reporter, first page, year — 372 U.S. 335 (1963)' },
      { term: 'petitioner', means: 'the party asking a higher court, such as the U.S. Supreme Court, to review a case' },
      { term: 'holding', means: 'the court’s answer to the legal issue it decided; the part that binds later cases' },
      { term: 'dicta', means: 'remarks in an opinion that the decision does not rest on; persuasive, not binding' },
      { term: 'disposition', means: 'what the court does with the case: affirm, reverse or remand' },
      { term: 'concurrence', means: 'an opinion by a judge who agrees with the result but for other or added reasons' },
      { term: 'dissent', means: 'an opinion by a judge who disagrees with the majority' },
      { term: 'case brief', means: 'a one-page summary of a case: facts, issue, holding, reasoning' },
    ],
    homework: {
      deed: 'Read Gideon v. Wainwright and brief it on one page',
      how: 'Read Justice Black’s opinion for the Court — it is short. Write a one-page brief: facts, procedural history, issue, holding, reasoning, disposition. Underline the line about “necessities, not luxuries.”',
      link: 'https://supreme.justia.com/cases/federal/us/372/335/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'law101-5',
    title: 'Sorting sources fast: citations, rank and conflict',
    minutes: 12,
    goals: [
      'Tell what a paper is from its citation alone',
      'Decide whether two rules really conflict, and which one controls',
      'Catch the three mistakes people make when they quote “the law”',
    ],
    steps: [
      {
        say: 'Welcome back to the Moot Court. Unit 1 taught you the four sources of law. Now you practice sorting them fast, because that is the real work.',
        board: {
          title: 'LAW 101 · Lesson 5: Sorting Sources',
          lines: [
            'Read the citation first',
            'Rank the sources',
            'Is there a real conflict?',
            'Check your own sort',
          ],
        },
      },
      { say: 'Real work begins with a pile of papers. Before you read one word of the text, read the citation. It tells you what you are holding.' },
      {
        say: 'Here is how to read five real ones.',
        board: {
          title: 'Reading a citation',
          lines: [
            '42 U.S.C. § 1983 — a federal statute',
            '16 C.F.R. Part 310 — a federal regulation',
            'Cal. Civ. Code § 1950.5 — a state statute',
            'Miranda v. Arizona, 384 U.S. 436 (1966) — a case',
            'A city’s “municipal code” — an ordinance',
          ],
        },
      },
      { say: 'The number before U.S.C. or C.F.R. is the title: the subject area. The number after the section sign is the exact rule you want.' },
      { say: 'A state code is named for the state: “Cal.” for California, “Tex.” for Texas. LAW 102 goes deep on finding them; today you only sort.' },
      {
        check: {
          ask: 'You are handed a paper marked “12 C.F.R. § 1026.1.” What is it?',
          replies: ['A federal statute', 'A court decision', 'A city ordinance', 'A federal regulation'],
          right: 3,
          why: 'C.F.R. is the Code of Federal Regulations, where agency rules are collected. A statute would say U.S.C.; a case has two names and a v.',
        },
      },
      {
        lab: {
          title: 'Sort the clerk’s pile',
          at: 0,
          intro: 'Come up to the bench. Odessa has a pile for a new tenant-rights file. Sort it by what each paper is, and then by which one controls.',
          steps: [
            {
              do: 'Read the first paper',
              ask: 'It is marked “Tex. Prop. Code § 92.103.” What is it?',
              replies: ['A federal regulation', 'A Texas court decision', 'A Texas statute'],
              right: 2,
              why: '“Tex.” is the state, “Prop. Code” the code’s name, § 92.103 the exact section. A state code collects that state’s statutes.',
            },
            {
              do: 'Read the second paper',
              see: 'It is headed “Rivera v. Hill Properties,” with a volume, a reporter and a page number, ends in a judge’s signature, and tells a story about a landlord. It is a court decision.',
            },
            {
              do: 'Read the third paper',
              ask: 'It comes from a city’s municipal code and requires smoke alarms in rentals. What do we call it?',
              replies: ['A regulation', 'An ordinance', 'A constitution'],
              right: 1,
              why: 'A law passed by a city or county council is an ordinance. An agency’s rule would be a regulation.',
            },
            {
              do: 'Rank two federal papers',
              ask: 'A federal regulation says an employer may do something. The statute it was written under forbids it. Which controls?',
              replies: ['The regulation, because it is more detailed', 'The statute — an agency must stay within it', 'Neither; a jury decides'],
              right: 1,
              why: 'An agency has only the power its statute gave it. A rule that goes beyond the statute can be struck down.',
            },
            {
              do: 'Stack the pile',
              see: 'Odessa stamps the stack. “Citation first, then rank, then close reading,” she says. “Do it in that order and you won’t misfile anything.”',
            },
          ],
          record: 'In your own words: how do you decide which of two papers controls?',
          after: 'That is the skill. Read the citation, rank the source, and only then read closely.',
        },
      },
      { say: 'Now a harder sort. Real conflict is rarer than it looks. So your first question is always this: can you obey both rules at once?' },
      {
        say: 'Run any two rules through these steps.',
        board: {
          title: 'Is there a real conflict?',
          lines: [
            '1. Can you obey both? Then there is no conflict',
            '2. If not, are they at the same level?',
            '   Usually the newer or the more specific one wins',
            '3. Different levels? The higher one wins, if it is valid',
            'More protection than the floor? Both can stand',
          ],
        },
      },
      {
        check: {
          ask: 'In most states, a lease says the deposit comes back in 45 days, but the state statute says 30. Which controls?',
          replies: ['The lease, because both sides signed', 'The statute — a lease can’t waive a right the statute gives the tenant', 'Whichever the landlord prefers', 'Neither; they must go to trial'],
          right: 1,
          why: 'In most states a contract can’t take away a protection a statute gives. The statute outranks the lease. Check your own state’s wording to be sure.',
        },
      },
      {
        say: 'Three mistakes catch beginners every time. Learn them now and you will catch them in other people’s work too.',
        board: {
          title: 'Three common mistakes',
          lines: [
            '1. Quoting a headline or summary as “the law”',
            '2. Mixing layers: federal, state, city',
            '3. Treating one case as the whole rule',
            'The fix for all three: the citation, always',
          ],
        },
      },
      { say: 'Mistake one: someone reads a news story and repeats it as the law. The story may be wrong, or old. Go to the section itself.' },
      { say: 'Mistake two: a federal rule and a state rule can both apply. Write down which layer each source belongs to, or you will blur them.' },
      { say: 'Mistake three: a case binds courts below it in the same system, and only on the question it decided. One case is rarely the whole rule.' },
      {
        check: {
          ask: 'A news article says, “The law now requires employers to give paid sick leave.” What is your next move?',
          replies: ['Cite the article as the law', 'Find the statute or rule it describes and read the section', 'Assume it is a federal law', 'Ask a friend what they think'],
          right: 1,
          why: 'A news story is a pointer, not a source. Find the statute or regulation behind it — and learn whether it is federal, state or city.',
        },
      },
      { say: 'To check your own work, write the citation beside every rule you note. A rule with no citation is a rumor.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A friend says, “The law says landlords must give 24 hours’ notice.” How would you check that claim?',
          look: ['state', 'statute', 'section', 'citation'],
          model: 'I would ask which state, find the statute or code section that says it, read the section itself, and note its citation. A claim I can’t trace to a source is only a rumor.',
        },
      },
    ],
    recap: [
      'Read the citation before the text: U.S.C. or a state code is a statute, C.F.R. a regulation, two names and a v. a case, a municipal code an ordinance.',
      'First ask whether you can obey both rules. If you can, there is no conflict. If not, the higher valid source wins.',
      'Never quote a headline as the law, never blur federal, state and city, and never treat one case as the whole rule.',
      'Put a citation beside every rule you write down. A rule you can’t source is a rumor.',
    ],
    words: [
      { term: 'citation', means: 'the short address of a source of law, such as 42 U.S.C. § 1983' },
      { term: 'U.S.C.', means: 'the United States Code, where federal statutes are collected by subject' },
      { term: 'C.F.R.', means: 'the Code of Federal Regulations, where federal agency rules are collected' },
      { term: 'section', means: 'one numbered rule within a code, marked with the sign §' },
      { term: 'conflict', means: 'two rules you cannot obey at the same time' },
      { term: 'primary source', means: 'the law itself: a statute, regulation or court opinion, not a summary of it' },
    ],
    homework: {
      deed: 'Sort ten real citations by kind and write what each one is',
      how: '1. Open a news story about a law or court ruling, or a government agency’s page on its laws and rules. 2. Find or look up ten citations in or behind it; an agency page usually lists many. 3. For each, write the citation, its kind (statute, regulation, case, ordinance), and its layer (federal, state, city). 4. Circle any you could not place. Keep the page.',
      link: 'https://www.law.cornell.edu/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'law101-6',
    title: 'Which court, and by when? Practice on fresh files',
    minutes: 13,
    goals: [
      'Pick the right court for a fresh case using three questions',
      'Count an appeal deadline to the exact day',
      'Say what an appeal can fix and what it cannot',
    ],
    steps: [
      {
        say: 'Last time you sorted papers. Today Odessa hands you fresh files, and the question is where each one goes, and how long you have.',
        board: {
          title: 'LAW 101 · Lesson 6: Which Court, By When?',
          lines: [
            'Three questions that place a case',
            'Practice on fresh files',
            'Count the appeal deadline',
            'What an appeal can and can’t fix',
          ],
        },
      },
      {
        say: 'Ask the same three questions of every file. Do it out loud until it is a habit.',
        board: {
          title: 'Three questions for any file',
          lines: [
            '1. What law is the claim under: federal or state?',
            '2. Who are the parties, and where do they live?',
            '3. How much is at stake?',
            'Federal law, or different states AND over $75,000?',
            'If neither: state court.',
          ],
        },
      },
      { say: 'Notice that size alone opens no door. A million-dollar claim between two neighbors in one state, under state law, stays in state court.' },
      { say: 'And a small claim can be federal. A federal question has no minimum. Only diversity needs more than seventy-five thousand dollars.' },
      {
        lab: {
          title: 'Odessa’s harder files',
          at: 0,
          intro: 'Come up to the bench. Four new files, each a little tricky. Say where each can be heard, and give me your reason.',
          steps: [
            {
              do: 'Open the first file',
              ask: 'A man in Nevada sues a Nevada company for $500,000 for breach of contract. Can it go to federal court?',
              replies: ['Yes, it is over $75,000', 'No: same state, and a contract claim is state law', 'Yes, contracts are always federal'],
              right: 1,
              why: 'The parties share a state, so there is no diversity, and breach of contract is a state-law claim. The amount alone opens no door.',
            },
            {
              do: 'Open the second file',
              ask: 'A woman in Utah sues a Colorado company for $60,000 for a broken contract. Can a federal court hear it?',
              replies: ['No: different states, but not over $75,000', 'Yes: different states is enough', 'Only the Supreme Court can'],
              right: 0,
              why: 'Diversity needs different states and more than $75,000. At $60,000 she must go to state court.',
            },
            {
              do: 'Open the third file',
              ask: 'A worker in Iowa sues her Iowa employer for $9,000 under the federal Family and Medical Leave Act.',
              replies: ['Only state court', 'Federal court is open: a federal question, whatever the amount', 'No court can hear it'],
              right: 1,
              why: 'The claim arises under a federal statute, so it is a federal question. There is no minimum amount, and a state court may hear it too.',
            },
            {
              do: 'Open the fourth file',
              ask: 'A person is charged with mail fraud, a federal crime. Which court?',
              replies: ['Small claims court', 'A federal district court', 'The state’s supreme court'],
              right: 1,
              why: 'The United States prosecutes federal crimes in federal district court. Small claims and state courts hear other matters.',
            },
            {
              do: 'Stamp the files',
              see: 'Odessa stamps each file with the day and the hour. “One of these had a choice of courts,” she says. “Never assume there is only one door.”',
            },
          ],
          record: 'In your own words: what are the three questions you ask first about a case?',
          after: 'That is a lawyer’s opening move: federal or state law, which parties, how much.',
        },
      },
      { say: 'Now the clock. When you lose at trial, the time to appeal starts running, and it is short. Courts rarely forgive a late appeal.' },
      {
        say: 'In an ordinary federal civil case, here is the rule. State deadlines differ, so you would look up the local rule.',
        board: {
          title: 'The notice of appeal',
          lines: [
            'Filed in the trial court, not the appeals court',
            'Due 30 days after the judgment is entered',
            'Skip the day of entry; count every day after',
            'Weekend or holiday last day: next court day',
            'Miss it, and the right to appeal is usually gone',
          ],
        },
      },
      {
        solve: {
          title: 'The last day to appeal',
          prompt: 'A federal court enters judgment against your client on Tuesday, April 2. A notice of appeal in an ordinary civil case is due 30 days after entry. Skip the day of entry and count every day after it. What is the last day?',
          answer: 'May 2',
          accept: ['may 2nd', '5/2', '2 may', 'thursday may 2', 'thursday, may 2'],
          hints: [
            'April 3 is day 1. April has 30 days, so April 30 is day 28.',
            'Day 28 is April 30, so day 29 is May 1 and day 30 is the day after that.',
          ],
          solution: 'Skip April 2. April 3 is day 1, April 30 is day 28, May 1 is day 29, and May 2 is day 30. May 2 is a Thursday, so the deadline stands.',
          after: 'On a real case you would calendar it that same day, with reminders. We will do exactly that in Unit 3.',
        },
      },
      {
        check: {
          ask: 'After a trial loss, a lawyer says, “The jury got the facts wrong.” Is that usually a winning appeal argument?',
          replies: ['Yes: the appeals court re-weighs the evidence', 'Rarely: appeals courts defer to fact-finding and look for legal error', 'Yes, if the loss was big', 'Only if the jury was unanimous'],
          right: 1,
          why: 'An appeals court reviews the record for legal mistakes, such as a wrong instruction or wrongly admitted evidence. It rarely second-guesses who the jury believed.',
        },
      },
      { say: 'So a good appeal argument sounds like this: “The judge misapplied the law here.” Not “the jury was wrong.” That difference decides many appeals.' },
      {
        say: 'Three mistakes catch people on fresh files. Write them down.',
        board: {
          title: 'Three mistakes to avoid',
          lines: [
            '1. Counting the day of the event as day 1',
            '2. Using a federal deadline in a state case',
            '3. Calling federal court “higher” than state court',
            'Federal and state are two ladders, side by side',
          ],
        },
      },
      { say: 'The first one costs people real cases. The count starts the next day, and the last day counts. Say it twice: skip the day, count the last.' },
      { say: 'The second: a state case follows the state’s clock. Every court has its own rules, so you look up the local one before you count.' },
      { say: 'The third: federal court is not higher. It is a different ladder. A state case does not climb into it, except by one narrow door at the top.' },
      {
        check: {
          ask: 'A state trial court decides a case under state law. Where does the appeal usually go first?',
          replies: ['The U.S. Court of Appeals', 'The state’s appeals court (or its supreme court)', 'The U.S. District Court', 'A new trial judge in the same court'],
          right: 1,
          why: 'Each system has its own ladder. A state case climbs the state’s courts. Only a federal question can then reach the U.S. Supreme Court.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your own routine for placing a case: the three questions, in your words, and the one deadline you must never miss.',
          example: 'Federal or state law? Where do the parties live? Over $75,000? And the notice of appeal: 30 days, calendared the day of judgment.',
        },
      },
      { say: 'Good. Next time you will sort civil from criminal on fresh facts, and put real numbers on a verdict.' },
    ],
    recap: [
      'Ask three things of every file: federal or state law, where the parties live, and how much is at stake. Size alone opens no federal door.',
      'A federal question has no minimum. Diversity needs different states and more than $75,000.',
      'An ordinary federal civil notice of appeal is due 30 days after entry of judgment. Count from the next day, and calendar it at once.',
      'An appeal argues legal error in the record. It is not a new trial and rarely re-weighs the facts.',
    ],
    words: [
      { term: 'federal question', means: 'a case that arises under federal law, which a federal court may hear' },
      { term: 'diversity', means: 'parties from different states and more than $75,000 at stake' },
      { term: 'notice of appeal', means: 'the paper that starts an appeal, filed within a short deadline' },
      { term: 'record', means: 'everything in a case on file: pleadings, transcript, exhibits, orders' },
      { term: 'standard of review', means: 'how much an appeals court defers to the court below' },
    ],
    homework: {
      deed: 'Place five real cases from the news in the right court',
      how: '1. Find five news stories about lawsuits or prosecutions. 2. For each, write whether the claim is under federal or state law, where the parties are, and which court the story says is hearing it. 3. Mark any that could have gone to either court. 4. Write the appeal deadline for one federal civil case, 30 days from a made-up judgment date.',
      link: 'https://www.uscourts.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'law101-7',
    title: 'Civil or criminal? Fresh facts, real numbers',
    minutes: 12,
    goals: [
      'Sort a set of facts into civil, criminal or both',
      'Apply the right burden of proof to a jury’s state of mind',
      'Work out a civil award from a jury’s findings',
    ],
    steps: [
      {
        say: 'You can already tell civil from criminal. Today you do it on fresh facts, quickly, and then you put numbers on a verdict.',
        board: {
          title: 'LAW 101 · Lesson 7: Civil or Criminal?',
          lines: [
            'Who brings it?',
            'What can the loser lose?',
            'Which burden of proof?',
            'A civil award in dollars',
          ],
        },
      },
      {
        say: 'Four questions sort almost any case. Keep this on the wall.',
        board: {
          title: 'Four sorting questions',
          lines: [
            'Who brings it? A person, or the government?',
            'Who is on the other side? “Plaintiff” or “State”?',
            'What is at stake? Money, or liberty?',
            'Proof needed: likelier than not, or beyond reasonable doubt?',
          ],
        },
      },
      { say: 'Some facts can feed both kinds of case. A contractor takes a $5,000 deposit and vanishes. The state may charge theft. The homeowner may also sue.' },
      { say: 'Those are two separate cases, run by different people, on different timelines, in different courtrooms, under different rules of proof.' },
      {
        lab: {
          title: 'Three trials in the jury box',
          at: 2,
          intro: 'Come sit in the jury box. Dutch will read you three short instructions. For each one, tell me what the jury must do.',
          steps: [
            {
              do: 'Hear the first instruction',
              ask: 'A jury decides a neighbor’s suit over a wrecked fence. How sure must it be to find for the plaintiff?',
              replies: ['Beyond a reasonable doubt', 'Certain, with no doubt at all', 'Only that it is more likely true than not'],
              right: 2,
              why: 'A civil plaintiff needs a preponderance: more likely than not. Beyond a reasonable doubt is the criminal standard.',
            },
            {
              do: 'Hear the second instruction',
              ask: 'In a theft trial, the jury leans toward guilty, but has a real doubt grounded in the evidence. The verdict?',
              replies: ['Guilty, because it leans that way', 'Not guilty: the State has not met its burden'],
              right: 1,
              why: 'Leaning is not enough. If jurors have a real doubt, the State has not proved the case beyond a reasonable doubt, and the verdict is not guilty.',
            },
            {
              do: 'Hear the third instruction',
              ask: 'The theft jury says not guilty. May the store still sue the same man for its loss?',
              replies: ['No: the acquittal ended it all', 'Yes: a civil suit is separate, with a lower burden', 'Only if the prosecutor agrees'],
              right: 1,
              why: 'The acquittal ends only the criminal case. A civil suit is a separate case with a separate burden, so it can go forward.',
            },
            {
              do: 'Hand back the instructions',
              see: 'Dutch collects them. “Same story, two rulebooks,” he says. “That’s why jurors are told to put the other case out of their minds.”',
            },
          ],
          record: 'In your own words: why can the same facts bring a not guilty verdict and a civil win?',
          after: 'Exactly. Different questions, different burdens, different consequences.',
        },
      },
      { say: 'A habit worth building: whenever you read a news story about a verdict, ask which kind of case it is before you ask who was right.' },
      { say: 'Now, civil cases end in dollars. When a plaintiff wins, the jury or judge awards damages: money to make up for the harm.' },
      { say: 'Compensatory damages add up what the harm cost: medical bills, lost pay, and a figure for pain. LAW 204 teaches how each is measured.' },
      {
        say: 'Here is Rosa’s case from Lesson 3, with numbers. Follow the arithmetic.',
        board: {
          title: 'Rosa’s damages',
          lines: [
            'Medical bills: $8,400',
            'Lost wages: $2,100',
            'Pain and suffering: $5,000',
            'In many states, her own share of fault reduces the total',
            'Illustration only: rules vary by state',
          ],
        },
      },
      {
        solve: {
          title: 'Rosa’s award after shared fault',
          prompt: 'The jury adds Rosa’s damages: $8,400 in medical bills, $2,100 in lost wages and $5,000 for pain. It finds Rosa 20 percent at fault, and in this state her award is cut by her percentage of fault. What does the van company pay?',
          answer: 12400,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$12,400', '12400.00'],
          hints: [
            'First add the three damages: 8,400 + 2,100 + 5,000.',
            'The total is $15,500. Her share of fault is 20%, so she keeps 80% of it: 15,500 × 0.80.',
          ],
          solution: 'Total damages: 8,400 + 2,100 + 5,000 = $15,500. Rosa is 20% at fault, so the award is 80% of that: 15,500 × 0.80 = $12,400. Some states bar a plaintiff who is more than half at fault; check your state.',
          after: 'Notice the order: add the harm first, then apply the fault. Shuffle them and you get the wrong number.',
        },
      },
      {
        check: {
          ask: 'Which of these is a civil case rather than a criminal one?',
          replies: ['State v. Marlow, a burglary charge', 'United States v. Cho, a tax-evasion charge', 'Reyes v. Ace Movers, a suit for broken furniture', 'People v. Dunn, a shoplifting charge'],
          right: 2,
          why: 'A person suing a company for money, with the plaintiff’s name first, is civil. A charge brought by the State, the United States or the People is criminal.',
        },
      },
      {
        say: 'Two traps catch nearly everyone. Learn them and you will spot them in the news every week.',
        board: {
          title: 'Two traps',
          lines: [
            'Not guilty does not mean innocent',
            'It means: not proved beyond a reasonable doubt',
            'A victim does not bring a criminal case',
            'The prosecutor decides to charge; the victim is a witness',
          ],
        },
      },
      { say: 'Trap one: an acquittal is not a finding of innocence. It says only that the government didn’t prove guilt beyond a reasonable doubt.' },
      { say: 'Trap two: a victim does not bring a criminal case. The prosecutor decides whether to charge, and the victim is a witness.' },
      {
        check: {
          ask: 'A man is found liable in a civil trial for an assault. Is he now a convicted criminal?',
          replies: ['Yes, he has a criminal record now', 'Only if he doesn’t pay', 'No: liability is civil and creates no conviction', 'Yes, but only for a minor crime'],
          right: 2,
          why: 'A civil judgment means he owes damages. A conviction needs a criminal case with proof beyond a reasonable doubt.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Make your own pair: one story that could be both a civil and a criminal case. Name the two cases and the burden of each.',
          example: 'A drunk driver hits a parked car. State v. Driver (guilty beyond a reasonable doubt?) and Owner v. Driver (more likely than not?).',
        },
      },
      { say: 'Good. Next lesson you take a harder case apart: Miranda v. Arizona, a decision every police show gets wrong.' },
    ],
    recap: [
      'Sort by four questions: who brings it, who is opposite, what is at stake, and what must be proved.',
      'The same facts can bring both a civil and a criminal case. They are separate, with separate burdens, so verdicts can differ.',
      'A jury with a real doubt must say not guilty. An acquittal is not a finding of innocence.',
      'Civil damages are added up first, then adjusted for shared fault. Rules differ by state.',
    ],
    words: [
      { term: 'damages', means: 'money a court orders paid to make up for a harm' },
      { term: 'liable', means: 'legally responsible in a civil case' },
      { term: 'acquittal', means: 'a not guilty verdict; it ends the criminal case and cannot be appealed by the State' },
      { term: 'compensatory damages', means: 'money that makes up for actual losses, such as bills and lost pay' },
      { term: 'comparative fault', means: 'reducing a plaintiff’s award by her own share of blame, in many states' },
    ],
    homework: {
      deed: 'Sort ten real headlines into civil, criminal or both',
      how: '1. Collect ten news headlines about court cases. 2. For each, write civil, criminal or both, and how you know (who brings it, what is at stake). 3. For two of them, write the burden of proof. 4. Keep a one-page list you could show someone.',
      link: 'https://www.uscourts.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'law101-8',
    title: 'Briefing a harder case: Miranda v. Arizona',
    minutes: 14,
    goals: [
      'Separate the facts, issue, holding and reasoning in a harder opinion',
      'Tell a holding from a disposition, and a majority from a dissent',
      'Write a brief a stranger could use to decide the next case',
    ],
    steps: [
      {
        say: 'In Lesson 4 you briefed Gideon. Today’s case is harder: it is long, the vote was close, and TV has taught everyone a wrong version of it.',
        board: {
          title: 'LAW 101 · Lesson 8: Miranda v. Arizona',
          lines: [
            '384 U.S. 436 (1966)',
            'Facts, history, issue, holding',
            'Holding vs. what the movies say',
            'Write a brief a stranger could use',
          ],
        },
      },
      { say: 'The facts: Ernesto Miranda was arrested in Phoenix on serious felony charges. Police questioned him for about two hours.' },
      { say: 'He signed a written confession. He was never fully warned of his rights, including a lawyer. At trial the confession was used, and he was convicted.' },
      { say: 'History: the Arizona Supreme Court affirmed his conviction. The U.S. Supreme Court took the case, together with several like it from other states.' },
      {
        say: 'Now the part you must be able to find: the issue, the holding and the vote.',
        board: {
          title: 'Miranda at a glance',
          lines: [
            'Issue: may a confession from custodial questioning be used?',
            'Holding: not unless the suspect was first warned',
            'Vote: 5 to 4; Chief Justice Warren wrote it',
            'Disposition: reversed and sent back',
            'Four justices dissented',
          ],
        },
      },
      { say: 'The Fifth Amendment says no one may be forced to be a witness against himself. The Court asked what that means in a police station.' },
      {
        lab: {
          title: 'Stand where Miranda stood',
          at: 0,
          intro: 'Come to the bench. I’ll give you the case in pieces. Pick out each part of the brief as it goes by.',
          steps: [
            {
              do: 'Read the facts',
              see: 'A man is arrested and questioned for about two hours. He signs a written confession. He was never fully warned of his rights, including his right to a lawyer. The confession is used against him.',
            },
            {
              do: 'Find the issue',
              ask: 'Which is the best statement of the issue?',
              replies: ['Was Miranda guilty?', 'May the State use a custodial statement when no warnings were given?', 'Is the Fifth Amendment important?'],
              right: 1,
              why: 'A good issue is a yes-or-no question with the key facts inside it: custody, questioning, no warning. “Was he guilty” isn’t the legal question.',
            },
            {
              do: 'Find the holding',
              ask: 'Which sentence is the holding?',
              replies: ['Miranda was questioned for two hours', 'Custodial statements are out unless warnings of silence and a lawyer came first', 'Four justices disagreed', 'The Court reversed the conviction'],
              right: 1,
              why: 'The holding is the rule the Court announced. The two hours are a fact, the dissent is the vote, and the reversal is the disposition.',
            },
            {
              do: 'Read the disposition',
              ask: 'The Court reversed Miranda’s conviction. Did he walk free for good?',
              replies: ['Yes, the case was over', 'No: it was sent back, and he was tried again without the confession', 'Yes, because the dissent said so'],
              right: 1,
              why: 'Reversed and sent back means a new trial is possible. Arizona retried him without the confession and convicted him again on other evidence.',
            },
            {
              do: 'Check the TV version',
              ask: 'On TV, “the arrest is invalid if they forget to read your rights.” What does the holding really say?',
              replies: ['Exactly that', 'A custodial statement is unusable without warnings; the arrest itself stands', 'Police may not arrest at all'],
              right: 1,
              why: 'The remedy is excluding the statement, not voiding the arrest. Police may arrest. They may not use unwarned custodial statements as evidence.',
            },
          ],
          record: 'In your own words: what must police do before questioning a person in custody, and what happens if they don’t?',
          after: 'Well sorted. The four warnings: stay silent; words can be used against you; you may have a lawyer; one is appointed if you can’t afford it.',
        },
      },
      { say: 'Now compare the holding and the reasoning. The reasoning is why: the Court said the pressure of custody can overwhelm a person’s free choice.' },
      { say: 'So the Court wanted something clear that police could follow every time. Warnings are the rule. A rule can be applied to the next case.' },
      {
        check: {
          ask: 'A different suspect is questioned in custody, without warnings, and says something that hurts him. What does Miranda tell you?',
          replies: ['His statement is excluded from the State’s case', 'The arrest is void', 'The charges are dropped', 'Nothing: Miranda only applied to Ernesto'],
          right: 0,
          why: 'A holding is a rule for the next case. Under it, an unwarned custodial statement generally can’t be used by the prosecution in its case. Other evidence may still be used.',
        },
      },
      { say: 'A test of your own brief: could a stranger decide a new case from your holding line alone? If not, it is a result, not a rule.' },
      {
        say: 'Briefs go wrong in three ways. Check yours against this list before you call it done.',
        board: {
          title: 'Checking your brief',
          lines: [
            'Holding is a result (“Miranda won”)? Make it a rule',
            'Issue has no key facts? Put them in',
            'Too many facts? Keep only those the decision turns on',
            'Dissent mixed in? Only the majority binds',
          ],
        },
      },
      {
        check: {
          ask: 'A student’s brief says, “Holding: Miranda’s conviction was reversed.” What is wrong with it?',
          replies: ['It is a disposition, not a holding; it states no rule', 'It is correct', 'It should list the dissent', 'It should quote the whole opinion'],
          right: 0,
          why: 'Reversal is what the Court did with the case. The holding is the rule behind it: unwarned custodial statements can’t be used.',
        },
      },
      {
        say: 'Here is how the brief stands, with Miranda filled in.',
        board: {
          title: 'The Miranda brief',
          lines: [
            'Facts: arrest, two hours’ questioning, no full warnings',
            'History: convicted; Arizona Supreme Court affirmed',
            'Issue: is an unwarned custodial confession usable?',
            'Holding: no, unless warnings and a valid waiver',
            'Reasoning: custody pressures; warnings protect the right',
          ],
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Brief Miranda: facts, issue and holding',
          kind: 'write',
          prompt: 'Write three short paragraphs for your brief, starting them with `Facts:`, `Issue:` and `Holding:`. Make the issue a yes-or-no question and the holding a rule.',
          starter: 'Facts: \n\nIssue: \n\nHolding: ',
          tests: [
            { name: 'A Facts paragraph', uses: '^\\s*Facts:', flags: 'im' },
            { name: 'An Issue paragraph', uses: '^\\s*Issue:', flags: 'im' },
            { name: 'A Holding paragraph', uses: '^\\s*Holding:', flags: 'im' },
            { name: 'The issue is a question', uses: 'Issue:[^?]*\\?[\\s\\S]*Holding:', flags: 'i' },
            { name: 'Mentions custody or questioning', uses: 'custod|interrogat|question', flags: 'i' },
            { name: 'The holding names the warnings or the right to silence', uses: 'warn|remain silent|silence', flags: 'i' },
            { name: 'The holding names a lawyer', uses: 'attorney|lawyer|counsel', flags: 'i' },
            { name: 'Three paragraphs', paragraphs: [3, 3] },
            { name: '50 to 140 words', words: [50, 140] },
          ],
          hints: [
            'Facts: who was arrested, how long he was questioned, what was never said to him.',
            'Issue: May the State use ... if he was not warned? Holding: No, unless ... first.',
          ],
          solution: 'Facts: Ernesto Miranda was arrested on serious charges and questioned by police for about two hours. He signed a confession. He was never fully warned of his rights, including his right to a lawyer, and the confession was used at his trial.\n\nIssue: May the State use a statement made during questioning in custody if the suspect was never warned of his rights?\n\nHolding: No. Unless police first warn a suspect that he may remain silent, that his words can be used against him, and that he may have a lawyer, his statement from custodial questioning cannot be used.',
          review: 'A good brief has facts that matter and no more, an issue that is a yes-or-no question with the key facts in it, and a holding that works as a rule for the next case: custody, questioning, the warnings, a lawyer.',
          after: 'That brief would let a stranger decide the next case. That is the standard.',
        },
      },
      {
        explain: {
          ask: 'Explain why Miranda’s holding is a rule for the next case, not only a result for Ernesto Miranda.',
          look: ['rule', 'custody', 'warnings', 'next'],
          model: 'The holding states a general rule: statements from questioning in custody can’t be used unless the suspect was warned first. Any later suspect in the same position is covered, so it works as precedent, not just a result for Miranda.',
        },
      },
      { say: 'That completes Unit 2. You can sort sources, place cases, tell civil from criminal and brief a hard case. Next, the jobs where people do this for pay.' },
    ],
    recap: [
      'Miranda v. Arizona, 384 U.S. 436 (1966): a statement from custodial questioning can’t be used unless the suspect was first warned of his rights.',
      'The holding is a rule for the next case. The facts, the vote and the disposition are not the holding.',
      'The remedy is excluding the unwarned statement. It does not undo the arrest, and a case sent back can be retried on other evidence.',
      'A good brief passes a test: could a stranger decide a new case from the holding line alone?',
    ],
    words: [
      { term: 'custodial interrogation', means: 'questioning by police of a person who is in custody' },
      { term: 'Fifth Amendment', means: 'the amendment that says no one may be forced to be a witness against himself' },
      { term: 'exclusion', means: 'a rule that evidence cannot be used at trial, such as an unwarned confession' },
      { term: 'remand', means: 'sending a case back to the lower court to go on' },
      { term: 'waiver', means: 'knowingly giving up a right, such as speaking after the warnings' },
    ],
    homework: {
      deed: 'Brief Miranda v. Arizona on one page, in your own words',
      how: '1. Read the syllabus and the opening pages of the opinion. 2. Write a one-page brief with facts, procedural history, issue, holding, reasoning and disposition. 3. Mark where the dissent disagrees. 4. Apply the holding to one made-up fact pattern in two sentences.',
      link: 'https://supreme.justia.com/cases/federal/us/384/436/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'law101-9',
    title: 'The intake call: what a legal assistant does first',
    minutes: 13,
    goals: [
      'Take a first call and write down the facts a lawyer needs',
      'Say where gathering facts ends and giving legal advice begins',
      'Flag a conflict of interest and a deadline instead of deciding them',
    ],
    steps: [
      {
        say: 'Unit 3 is the job. Each lesson is one real case from a law office or a courthouse. Today: the phone rings at a small firm, and you pick up.',
        board: {
          title: 'LAW 101 · Lesson 9: The Intake Call',
          lines: [
            'A caller, a pen and an intake sheet',
            'Facts you may gather',
            'Advice you may not give',
            'The memo to the attorney',
          ],
        },
      },
      { say: 'In our scene the caller is Marcus Bell. His landlord kept his whole $1,400 deposit. You work for the firm’s attorney, and this is your first week.' },
      { say: 'Offices call this intake: the first gathering of facts from a new client or caller. Legal assistants, paralegals and clerks do it every day.' },
      {
        say: 'Most firms use a form, on paper or in case-management software such as Clio. The fields are almost always the same.',
        board: {
          title: 'The intake sheet',
          lines: [
            'Who: name, phone, a safe way to reach him',
            'What happened: dates, amounts, documents he has',
            'Other side: full names and addresses (conflict check)',
            'Clocks: when it happened; any court date or papers served',
            'Next step: the attorney decides',
          ],
        },
      },
      { say: 'Every field is a fact, not a conclusion. You are the attorney’s eyes and ears. You are not the attorney.' },
      {
        say: 'There is a firm line between what you may do and what you may not. Learn it now, because crossing it can hurt a client and end a career.',
        board: {
          title: 'Where the line is',
          lines: [
            'May: gather facts, explain the office’s process, schedule',
            'May: draft papers for the attorney to review',
            'May not: give legal advice or predict the result',
            'May not: set fees, accept a case, or speak for a client in court',
            'Working for a lawyer: that is what makes the work lawful',
          ],
        },
      },
      { say: 'Giving legal advice, or acting as a lawyer without a license, is called the unauthorized practice of law. It is illegal in every state.' },
      {
        lab: {
          title: 'Take the call',
          at: 1,
          intro: 'Come to the witness stand. Walt will play Mr. Bell. You are the voice of the firm. Listen, ask, write, and watch your words.',
          steps: [
            {
              do: 'Listen to the call',
              see: 'Walt, as Mr. Bell: “My landlord kept my whole $1,400 deposit. He says the carpet was ruined. I moved out four months ago.” Your pen is ready.',
            },
            {
              do: 'Pick your next question',
              ask: 'Which question belongs on an intake sheet?',
              replies: ['Do you think you will win?', 'Should you sue?', 'What is the landlord’s full name and the rental’s address?'],
              right: 2,
              why: 'Intake collects facts: parties, addresses, dates, amounts. Predicting a win or advising a lawsuit is the attorney’s job.',
            },
            {
              do: 'Answer “Do I have a case?”',
              ask: 'Mr. Bell asks, “So do I have a case?” What do you say?',
              replies: ['“Yes, you’ll definitely win.”', '“I can’t advise you, but I’ll get this to the attorney and say when to expect a call.”', '“No, landlords can always keep deposits.”'],
              right: 1,
              why: 'You cannot give advice or predict. You can say what happens next. A promise or a prediction from you could mislead him and break the rules.',
            },
            {
              do: 'Run the conflict check',
              ask: 'The landlord’s name is already in the firm’s files as a current client. What do you do?',
              replies: ['Tell Mr. Bell about the landlord’s business', 'Take the case anyway', 'Delete the record', 'Flag it to the attorney first; a conflict is a lawyer’s call'],
              right: 3,
              why: 'A firm cannot usually act against its own client. You must not reveal one client’s information to another. You flag it, and the attorney decides.',
            },
            {
              do: 'Write down the clocks',
              see: 'You note: “Moved out four months ago. No demand letter sent. No court papers. Deadline unknown — attorney to check.” You do not guess at a deadline.',
            },
          ],
          record: 'In your own words: how is gathering facts different from giving legal advice?',
          after: 'Facts in, advice out only from the attorney. You just handled a first call correctly.',
        },
      },
      { say: 'Two more duties. Everything a caller tells you is confidential, and it stays in the office. That duty applies to staff as well as lawyers.' },
      { say: 'And a caller is not yet a client. Until the attorney accepts the case, say plainly that the firm has not taken it on.' },
      {
        check: {
          ask: 'A friend asks what Mr. Bell’s case is about because she is “just curious.” What do you do?',
          replies: ['Tell her; she is a friend', 'Tell her only the dollar amount', 'Keep it confidential and say you can’t discuss callers', 'Tell her once you know he’ll win'],
          right: 2,
          why: 'What a caller tells the firm is confidential, even the fact that he called. You don’t share it, however friendly the asker.',
        },
      },
      {
        say: 'The result of intake is a short memo to the attorney. Here is its shape.',
        board: {
          title: 'The intake memo',
          lines: [
            'Caller, date, how to reach him',
            'The facts in a few sentences: who, what, when, how much',
            'Other side, and the conflict-check result',
            'Deadlines or court papers: known, or “to confirm”',
            'Documents he has; what you did not promise',
          ],
        },
      },
      { say: 'It is half a page. It uses facts, not feelings. And it names what you do not know, so the attorney knows where to look.' },
      {
        check: {
          ask: 'Which line belongs in an intake memo?',
          replies: ['“Strong case, should sue.”', '“Moved out four months ago; deadline to confirm.”', '“The landlord is a crook.”', '“Promised him a quick win.”'],
          right: 1,
          why: 'A memo states facts and flags what is unknown. Opinions, labels and promises are not for you to write.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the intake memo',
          kind: 'write',
          prompt: 'Write a short memo to the attorney about Marcus Bell’s call. Give the facts, flag the conflict check and the deadline as items to confirm, and leave out advice and predictions.',
          starter: 'Mr. Bell has a great case and will win. You should sue the landlord right away.',
          tests: [
            { name: 'Names the caller', uses: 'Marcus|Mr\\.? Bell', flags: 'i' },
            { name: 'Gives the amount: $1,400', uses: '\\$1,400' },
            { name: 'Gives the timing: four months', uses: 'four months|4 months', flags: 'i' },
            { name: 'Flags the conflict check', uses: 'conflict', flags: 'i' },
            { name: 'Flags a deadline to confirm', uses: 'deadline', flags: 'i' },
            { name: 'Gives no advice or prediction', lacks: 'will win|should sue|great case|definitely|guarantee', flags: 'i' },
            { name: 'Short: 50 to 130 words', words: [50, 130] },
          ],
          hints: [
            'Open with the facts: who called, when, what was kept and how much.',
            'Then two lines of items to confirm: the conflict check and the deadline. End with what you told him: nothing about the result.',
          ],
          solution: 'Marcus Bell called today about his landlord, who kept his full $1,400 security deposit and claims the carpet was ruined. Mr. Bell moved out four months ago. He has not sent a demand letter and has no court papers.\n\nConflict check: to run on the landlord’s name and address before anything else. Deadline: unknown; to confirm. He has his lease and a move-out text.\n\nI told him I cannot give legal advice and that you would call him. I made no promises about the result.',
          review: 'A good intake memo is half a page of facts, with the conflict check and the deadline marked as items to confirm. It contains no opinion about the merits, no advice and no promise.',
          after: 'That memo is something an attorney would actually thank you for.',
        },
      },
      {
        note: {
          prompt: 'Write the six questions you would ask every new caller, and one thing you would never say on a first call.',
          example: 'Name and phone? What happened and when? Who is the other side? Any papers or dates? What documents do you have? Best time to call? Never: “You’ll win.”',
        },
      },
      { say: 'Next, the clock itself. A missed date can end a case, so the next lesson is how an office tracks every deadline.' },
    ],
    recap: [
      'Intake gathers facts: who, what, when, how much, the other side, any papers or dates. A form or case-management software holds them.',
      'You may gather facts, explain office process and draft for review. You may not advise, predict results, set fees or speak in court for a client.',
      'Flag conflicts and deadlines; the attorney decides them. Everything a caller says is confidential.',
      'The intake memo is half a page: facts, conflict check, deadlines to confirm, and no promises.',
    ],
    words: [
      { term: 'intake', means: 'the first gathering of facts from a new client or caller' },
      { term: 'conflict of interest', means: 'a situation where a firm’s duty to one client could harm another' },
      { term: 'unauthorized practice of law', means: 'giving legal advice or acting as a lawyer without a license' },
      { term: 'confidentiality', means: 'the duty to keep what clients and callers say private' },
      { term: 'paralegal', means: 'a trained assistant who does legal work under a lawyer’s supervision' },
      { term: 'case-management software', means: 'a program that holds a firm’s contacts, documents, notes and dates' },
    ],
    homework: {
      deed: 'Build an intake sheet and fill it in for one of your own disputes',
      how: '1. Make a one-page intake sheet with the five fields from the board. 2. Pick a past dispute of your own (a refund, a deposit, a bill). 3. Fill in the sheet as though you were the caller, using only facts. 4. Write one line stating what you would not promise a caller. 5. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'law101-10',
    title: 'The docket and the deadline: running a case calendar',
    minutes: 13,
    goals: [
      'Read a docket sheet and say where a case stands',
      'Count a deadline the way the federal rules do, weekends included',
      'Write the deadline email an attorney can trust',
    ],
    steps: [
      {
        say: 'A lawyer can lose a good case by missing one date. So every office keeps a calendar, and the person who keeps it is often you.',
        board: {
          title: 'LAW 101 · Lesson 10: Docket and Deadline',
          lines: [
            'The docket: the case’s official diary',
            'Counting days under the rules',
            'A calendar with reminders',
            'The deadline email',
          ],
        },
      },
      { say: 'Every case has a docket: a list of everything filed or decided, in order, with dates. It is the official record of where the case stands.' },
      { say: 'In federal court you read dockets on PACER, the courts’ records service. Many states have their own sites. CourtListener has free copies of many.' },
      {
        say: 'Here is a docket for a small federal case: Rivera v. Hill Properties. Read the numbers in the left column.',
        board: {
          title: 'A docket sheet',
          lines: [
            '1  Complaint filed',
            '3  Summons returned: served Jan 10',
            '6  Answer filed Jan 30',
            '9  Scheduling order',
            '14 Motion for summary judgment',
          ],
        },
      },
      { say: 'Each entry has a number, a date and a short description. Read it from the top, and you can tell the story of the case.' },
      { say: 'Two kinds of entry matter most to a calendar: orders that set a date, and filings that start someone else’s clock.' },
      {
        say: 'Deadlines come from two places: a rule, like the time to answer, and the judge’s own orders. Both go on the calendar.',
        board: {
          title: 'Counting days (Fed. R. Civ. P. 6)',
          lines: [
            '1. Skip the day of the event',
            '2. Count every day, weekends and holidays too',
            '3. Count the last day',
            '4. If the last day is a Saturday, Sunday or holiday,',
            '   run to the next day that is not',
          ],
        },
      },
      { say: 'Those are the federal counting rules. State courts have their own, and many are nearly the same. Always find the local rule before you count.' },
      {
        lab: {
          title: 'Read the docket',
          at: 0,
          intro: 'Come to the bench. Odessa has Rivera v. Hill Properties on her screen. You are the one who keeps the calendar. Read it and count.',
          steps: [
            {
              do: 'Open the docket',
              see: 'Entry 1: Complaint, filed Jan 3. Entry 3: Summons returned executed — served on Hill Properties Jan 10. Entry 6: Answer filed Jan 30. Entry 9: Scheduling order.',
            },
            {
              do: 'Find the answer date',
              ask: 'Served on January 10, with 21 days to answer. What was the last day? (Assume it is a weekday.)',
              replies: ['January 30', 'January 31', 'February 1'],
              right: 1,
              why: 'Skip January 10. January 11 is day 1, so day 21 is January 31.',
            },
            {
              do: 'Check the answer',
              ask: 'The answer was filed January 30. Was it on time?',
              replies: ['Yes, a day early', 'No, a day late', 'We can’t tell'],
              right: 0,
              why: 'The last day was January 31, so filing on January 30 was a day early.',
            },
            {
              do: 'Read the scheduling order',
              ask: 'It sets discovery to close June 1 and motions due “30 days after.” What date is that? (Assume a weekday.)',
              replies: ['June 30', 'July 1', 'July 2'],
              right: 1,
              why: 'Skip June 1. June has 30 days, so June 30 is day 29 and July 1 is day 30.',
            },
            {
              do: 'Open the next filing',
              see: 'Entry 14 is the other side’s motion. You check the judge’s order for the time to respond, then put the date on the calendar before you do anything else.',
            },
          ],
          record: 'In your own words: where do the dates on a case calendar come from?',
          after: 'Rules and orders, both. If you can’t point to the source of a date, it is a guess.',
        },
      },
      {
        say: 'Now the trap: a last day that falls on a weekend. Here is a state court case, 30 days to respond.',
        board: {
          title: 'When the last day is a Saturday',
          lines: [
            'State rule: respond within 30 days of service',
            'Served: Thursday, March 3',
            'Count it as the rules do',
            'If day 30 is a weekend, move to the next court day',
          ],
        },
      },
      {
        solve: {
          title: 'The weekend deadline',
          prompt: 'A defendant is served on Thursday, March 3, in a state court that allows 30 days to respond and counts like the federal rules. Skip the day of service, count every day, and run a weekend or holiday last day to the next court day. What is the deadline? (Assume no holiday.)',
          answer: 'April 4',
          accept: ['april 4th', '4/4', '4 april', 'monday april 4', 'monday, april 4'],
          hints: [
            'March 4 is day 1. March has 31 days, so March 31 is day 28.',
            'April 1 is day 29 and April 2 is day 30. April 2 is a Saturday. What is the next day that is not a weekend?',
          ],
          solution: 'Skip March 3. March 4 is day 1, March 31 is day 28, April 1 is day 29, April 2 is day 30, a Saturday. Sunday is also out, so the deadline runs to Monday, April 4.',
          after: 'Many offices calendar the earlier date too, just to be safe. The legal date is April 4, but the safe date is Friday.',
        },
      },
      {
        check: {
          ask: 'Which is the best habit for a new deadline?',
          replies: ['Note it the week before it is due', 'Calendar it the day the paper arrives, with reminders ahead', 'Wait for the attorney to ask', 'Rely on the other side to remind you'],
          right: 1,
          why: 'Deadlines go on the calendar at once, with reminders. Offices often set two or three, so a missed date takes more than one slip.',
        },
      },
      {
        say: 'Many offices use reminders at two weeks, one week and two days. And two people see the calendar. One slip should never be enough.',
        board: {
          title: 'The deadline email',
          lines: [
            'Subject: the case name and “deadlines”',
            'For each: the event, the rule, the date, the source',
            'Say how you counted',
            'Mark anything you could not confirm',
            'Tell who is checking it',
          ],
        },
      },
      { say: 'The email lets the attorney check your work in a minute. Show the rule and the count, not only the date.' },
      {
        check: {
          ask: 'Which is the official record of what has happened in a case?',
          replies: ['A news story', 'The other side’s email', 'The docket sheet', 'Your memory of the hearing'],
          right: 2,
          why: 'The docket is the court’s own record of every filing and order. Everything else is secondhand.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your own deadline routine in three steps: what you do the day a paper arrives, how you count, and who checks it.',
          example: 'Put it on the calendar with reminders. Count with the rule, showing the work. Send the list to the attorney with anything unconfirmed marked.',
        },
      },
      { say: 'Good. Next: small claims, the court where people with no lawyer file their own cases, and where Odessa spends her days.' },
    ],
    recap: [
      'A docket is the case’s official diary: every filing and order, numbered and dated. Federal dockets are read on PACER.',
      'Count: skip the day of the event, count every day, count the last day, and run a weekend or holiday to the next court day.',
      'Deadlines go on the calendar the day the paper arrives, with several reminders, and a second person sees them.',
      'The deadline email shows the rule, the count and the date, and marks what is unconfirmed.',
    ],
    words: [
      { term: 'docket', means: 'the court’s numbered, dated list of everything filed or ordered in a case' },
      { term: 'PACER', means: 'the federal courts’ public service for reading dockets and filings' },
      { term: 'scheduling order', means: 'a judge’s order setting the dates for a case' },
      { term: 'service', means: 'formally handing court papers to the other side' },
      { term: 'tickler', means: 'an office’s system of reminders for dates that are coming' },
    ],
    homework: {
      deed: 'Read a real public docket and list its first eight entries',
      how: '1. Go to CourtListener and search a well-known closed federal case. 2. Open its docket. 3. List the first eight entries with their dates and, in your words, what each one did. 4. Pick one deadline in them and count it by the rules on the board. Keep the page.',
      link: 'https://www.courtlistener.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'law101-11',
    title: 'Small claims, from both sides of the counter',
    minutes: 13,
    goals: [
      'Walk a small claim from demand letter to hearing',
      'Say what a clerk can help with and what she cannot',
      'Write a demand letter that is firm, factual and polite',
    ],
    steps: [
      {
        say: 'Odessa’s counter is where ordinary people meet the law. Today you stand on both sides of it: the person filing, and the clerk helping.',
        board: {
          title: 'LAW 101 · Lesson 11: Small Claims',
          lines: [
            'A simple court for money disputes',
            'The demand letter first',
            'What the clerk can and cannot do',
            'The hearing, and collecting',
          ],
        },
      },
      { say: 'Small claims is a court for money disputes up to a limit. Each state sets its own limit, from a few thousand dollars up to about $25,000. Check yours.' },
      { say: 'The rules are simple on purpose. Many people go without a lawyer, and the judge often decides on the spot, with no jury.' },
      { say: 'Meet Mr. Ortiz. He paid a $1,200 deposit, moved out, and got nothing back. He is at the clerk’s counter with a folder, and Odessa is the clerk.' },
      {
        say: 'Here is the path his claim takes.',
        board: {
          title: 'From a deposit to a hearing',
          lines: [
            '1. Demand letter: say what you want, by when',
            '2. File the claim: form, fee, defendant’s address',
            '3. Serve the defendant, as your state requires',
            '4. Hearing: short; bring your proof',
            '5. Judgment, then collecting it',
          ],
        },
      },
      { say: 'Step one matters. Many states expect a demand first, and it shows the judge you tried. Keep a copy, and the proof that you sent it.' },
      {
        lab: {
          title: 'At the clerk’s counter',
          at: 0,
          intro: 'Come to the bench. Odessa has Mr. Ortiz’s folder open. Help him get it right, and notice what she will and won’t say.',
          steps: [
            {
              do: 'Check the claim form',
              see: 'Odessa reads down it: names, the defendant’s address, the amount, the reason, the dates. “The amount has to be a number you can prove,” she says.',
            },
            {
              do: 'Choose the amount',
              ask: 'Which amount does Mr. Ortiz’s evidence best support?',
              replies: ['$1,200: the deposit, shown by his receipt and lease', '$10,000 to teach the landlord a lesson', 'Nothing; small claims takes no deposit cases'],
              right: 0,
              why: 'A claim should match what you can prove. Some state laws add penalties for a wrongly kept deposit; check yours. A sum with no basis invites a loss.',
            },
            {
              do: 'Ask the clerk a question',
              ask: 'Which question can Odessa answer?',
              replies: ['Will I win?', 'What should I say to the judge?', 'How do I serve the landlord, and by when?'],
              right: 2,
              why: 'Clerks explain procedure: forms, fees, deadlines, where to go. They can’t advise on strategy or the strength of a case.',
            },
            {
              do: 'Pack the folder',
              ask: 'Which belongs in the hearing folder?',
              replies: ['Only your angry emails', 'The lease, deposit receipt, move-out photos and texts', 'A list of the landlord’s other faults'],
              right: 1,
              why: 'Bring proof of the claim: the agreement, the payment, the condition of the place, and what was said. Bring copies for the judge and the other side.',
            },
            {
              do: 'Wait for your turn',
              see: 'The hearing is brief. The judge asks what happened and what he wants, and looks over his papers. “Keep it short and stick to the facts,” Odessa whispers.',
            },
          ],
          record: 'In your own words: what can a court clerk help you with, and what can’t she?',
          after: 'A clerk is a guide to the process, never your advisor. Be kind to her; she knows the building.',
        },
      },
      { say: 'Now the letter. A good demand letter does four things: states the facts, names the amount, sets a date, and says what happens if the date passes.' },
      {
        say: 'Keep it calm. A judge may read it, and an angry letter works against you.',
        board: {
          title: 'The demand letter',
          lines: [
            'Facts: what happened, with dates',
            'Amount: a number you can prove',
            'Deadline: a date, such as ten days',
            'Next step: you will file in small claims',
            'Tone: firm, factual, polite; no threats or insults',
          ],
        },
      },
      {
        check: {
          ask: 'A demand letter says, “You are a thief. Pay me or I’ll ruin you.” What is the best fix?',
          replies: ['Make it angrier', 'State the facts, the amount, a date and that you will file if unpaid', 'Leave out the amount', 'Send it without a date'],
          right: 1,
          why: 'Insults and threats can hurt you in court. A calm letter with facts, an amount and a deadline is what judges expect to see.',
        },
      },
      {
        code: {
          title: 'Write the demand letter',
          kind: 'write',
          prompt: 'Write Mr. Ortiz’s demand letter to his landlord, Mr. Hill. Give the facts, the $1,200 amount, a deadline and the next step. Keep it firm and polite.',
          starter: 'You are a thief and a liar. Give me my money or else.',
          tests: [
            { name: 'Opens with “Dear”', uses: '^\\s*Dear ', flags: 'i' },
            { name: 'Names the deposit', uses: 'deposit', flags: 'i' },
            { name: 'Gives the amount: $1,200', uses: '\\$1,200' },
            { name: 'Sets a deadline', uses: '\\b\\d+ days|\\bby [A-Z][a-z]+ \\d', flags: 'i' },
            { name: 'Names small claims as the next step', uses: 'small claims', flags: 'i' },
            { name: 'Has no insults', lacks: 'thief|liar|crook|idiot|scum', flags: 'i' },
            { name: '70 to 170 words', words: [70, 170] },
            { name: 'Two to four paragraphs', paragraphs: [2, 4] },
          ],
          hints: [
            'Open with “Dear Mr. Hill,” then the facts: the date he moved out and the deposit paid.',
            'Second paragraph: the amount, a date such as ten days from the letter, and that you will file in small claims if it is not paid.',
          ],
          solution: 'Dear Mr. Hill,\n\nI moved out of the apartment at 12 Elm Street on June 1 and returned the keys that day. I paid a security deposit of $1,200 when I signed the lease. I have not received the deposit or any list of deductions.\n\nPlease send me the full $1,200 within 10 days of this letter. If I have not received it by then, I will file a claim in small claims court. I have my lease, my receipt and photos from move-out. Please contact me at the address above.\n\nSincerely,\nCarlos Ortiz',
          review: 'A good demand letter is calm and specific: dates, one provable amount, a clear deadline, and the next step. It contains no insults, threats or extra complaints.',
          after: 'That is a letter a judge would be glad to see attached to a claim.',
        },
      },
      {
        say: 'At the hearing, tell it in order. Here is a plain outline you can use for any small claim.',
        board: {
          title: 'The one-page hearing outline',
          lines: [
            '1. The agreement: who, what, when',
            '2. What happened, in order, with dates',
            '3. What I ask for: one number',
            '4. My proof: the papers in my folder',
          ],
        },
      },
      { say: 'At the hearing, tell it in order: what the agreement was, what happened, what you want. Three or four sentences, then answer the judge’s questions.' },
      { say: 'If you win, a judgment is a paper, not a payment. If they don’t pay, you use collection tools your state allows, such as garnishing wages.' },
      {
        check: {
          ask: 'Mr. Ortiz wins a judgment and the landlord ignores it. What now?',
          replies: ['The court collects the money for him', 'The case is over', 'He uses a collection step his state allows, such as wage garnishment', 'He must refile the claim'],
          right: 2,
          why: 'Courts decide; they usually don’t collect for you. The clerk can explain the steps your state allows, such as garnishing wages or levying a bank account.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your own three-sentence hearing opening for Mr. Ortiz: the agreement, what happened, what he asks for.',
          example: 'I rented from Mr. Hill and paid a $1,200 deposit. I moved out and returned the keys, and he kept all of it without a list. I ask the court for the $1,200.',
        },
      },
      { say: 'Next time, the last piece of the job: how to say what the law says without crossing into giving advice.' },
    ],
    recap: [
      'Small claims is a simple court for money disputes up to a state-set limit, often without lawyers or a jury. Check your state’s limit.',
      'The path: demand letter, file the claim, serve the defendant, a short hearing with proof, judgment, then collecting.',
      'A clerk explains forms, fees and deadlines. She cannot advise on strategy or the strength of a case.',
      'A demand letter is calm and specific: facts, a provable amount, a deadline and the next step. A judgment is a paper; collecting takes more steps.',
    ],
    words: [
      { term: 'small claims court', means: 'a simple court for money disputes below a limit set by each state' },
      { term: 'demand letter', means: 'a written request for payment that says what is owed and by when' },
      { term: 'judgment', means: 'the court’s final decision, such as an order to pay a sum' },
      { term: 'garnishment', means: 'a court-ordered way to collect a debt by taking part of wages or a bank account' },
      { term: 'plaintiff', means: 'the person who files the claim' },
      { term: 'service', means: 'formally delivering court papers to the other side as the rules require' },
    ],
    homework: {
      deed: 'Write a demand letter for a real refund or deposit owed to you',
      how: '1. Choose a real amount someone owes you, or a made-up one if none exists. 2. Write a one-page demand letter: facts, amount, deadline, next step. 3. Look up your state’s small claims limit and write it at the bottom. 4. Do not send it until you have checked your state’s rules, or asked legal aid if the sum is large. Keep the page.',
      link: 'https://www.lawhelp.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'law101-12',
    title: 'Writing it up: legal information, not legal advice',
    minutes: 13,
    goals: [
      'Tell legal information from legal advice',
      'Write a short research email with a question, answer, sources and open points',
      'Say who should decide what, and when to send someone to a lawyer',
    ],
    steps: [
      {
        say: 'Finding the law is half the work. The other half is telling someone what you found, in a way they can use and in a way that stays inside your role.',
        board: {
          title: 'LAW 101 · Lesson 12: Writing It Up',
          lines: [
            'Information vs. advice',
            'The five-part research email',
            'Say what you couldn’t confirm',
            'Who decides next',
          ],
        },
      },
      { say: 'Our case: a café owner emails her assistant. “We’re hiring. Does the state or the federal minimum wage apply?” You find out, and write it up.' },
      {
        say: 'First, keep two things apart. This is the line that protects you, and the person you are helping.',
        board: {
          title: 'Information vs. advice',
          lines: [
            'Information: what the law says, in general',
            'Advice: what YOU should do in YOUR situation',
            'Staff can research, report and flag',
            'The lawyer applies the law and advises',
          ],
        },
      },
      { say: '“Most states have a minimum wage” is information. “You should pay her $12” is advice, and advice needs a lawyer who knows the whole situation.' },
      { say: 'Why does the line exist? Because a wrong answer from someone with no license, to someone who trusts it, can cost that person real money.' },
      { say: 'But information is valuable. A manager who knows what the law says, and where to look, makes better decisions and asks better questions.' },
      {
        say: 'A good research email has five parts, and your reader can check you in a minute. LAW 102 builds on it with the full office memo.',
        board: {
          title: 'The research email',
          lines: [
            'Question: one sentence',
            'Short answer: one or two sentences',
            'Why: the sources, by citation',
            'What I couldn’t confirm: exceptions, facts needed',
            'Next: who should decide',
          ],
        },
      },
      {
        lab: {
          title: 'Edit the draft',
          at: 0,
          intro: 'Come up to the bench. Here is a draft email from a new assistant. Read it as the attorney would, and mark what needs to change.',
          steps: [
            {
              do: 'Read the draft',
              see: 'The draft says: “Don’t worry, we only have to pay $7.25. The federal law wins. It’s all fine.” The state’s labor site, which you checked, lists $12.',
            },
            {
              do: 'Find the problem',
              ask: 'What is wrong with the draft?',
              replies: ['It is too long', 'It treats federal law as always winning; a higher state rate applies too', 'Nothing; it is right'],
              right: 1,
              why: 'Supremacy matters only when you cannot obey both. Paying the higher state rate obeys both laws, and the state rate is the floor.',
            },
            {
              do: 'Write the short answer',
              ask: 'For an employee covered by both laws, which short answer is best?',
              replies: ['Pay $7.25; federal law controls', 'Pay whatever you like', 'Pay at least the higher state rate; it satisfies both laws'],
              right: 2,
              why: 'The employer must meet the higher standard. Paying at least the state rate obeys both laws.',
            },
            {
              do: 'Fill in “couldn’t confirm”',
              ask: 'Which line belongs in that section?',
              replies: ['Whether this hire is in a special category, such as a tipped worker', 'That minimum wage is a good idea', 'Nothing; say it is certain'],
              right: 0,
              why: 'Coverage and exceptions, such as tipped, young or exempt workers, can change the answer. Flag them for the attorney.',
            },
            {
              do: 'Choose the next step',
              ask: 'What should the last line say?',
              replies: ['“So you’re all set.”', '“Please have the attorney confirm before you set her pay.”', '“I guarantee this is right.”'],
              right: 1,
              why: 'You report and point to the decision-maker. A guarantee is a promise only the attorney could responsibly make.',
            },
          ],
          record: 'In your own words: why does the email say what you could not confirm?',
          after: 'Naming your doubts isn’t weakness. It is what makes the rest of the email trustworthy.',
        },
      },
      { say: 'Every claim in a good draft has a source: 29 U.S.C. § 206 for the federal rate, and the state’s statute or labor department page for the state’s.' },
      {
        check: {
          ask: 'Which of these is legal information, not legal advice?',
          replies: ['“You should fire her before she sues.”', '“Federal law sets a minimum wage, and many states set a higher one.”', '“Don’t sign that lease.”', '“You’ll win if you file.”'],
          right: 1,
          why: 'A general statement of what the law says is information. Telling a particular person what to do or what will happen is advice.',
        },
      },
      {
        say: 'One more check before you send anything. Run your draft through this short list.',
        board: {
          title: 'Before you hit send',
          lines: [
            'Is every claim tied to a citation?',
            'Did I say “you must” or “you will win”? Cut it',
            'Did I name what I could not confirm?',
            'Did I say who decides next?',
          ],
        },
      },
      { say: 'Also watch your verbs. “The statute says” is safe. “You must” and “you will win” belong to a lawyer who has the full facts.' },
      { say: 'A friend may ask your opinion on a real fight. The kind answer: here is what the law says, here is where to read it, and legal aid can advise you.' },
      {
        check: {
          ask: 'A friend asks, “Should I sue my landlord?” What is the best reply?',
          replies: ['“Yes, you’ll win.”', '“No, it’s not worth it.”', '“Sue tomorrow, before the deadline.”', '“I can show you what the law says, but a lawyer or legal aid can advise you.”'],
          right: 3,
          why: 'You can share information and point to help. Deciding whether to sue takes a licensed lawyer who knows the facts and the deadlines.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the research email',
          kind: 'write',
          prompt: 'Write the email to the café owner. Use five labeled parts: Question, Short answer, Why, Couldn’t confirm and Next. Include both rates and the statute, and send her to the attorney.',
          starter: 'Don’t worry, you only have to pay $7.25 and it’s definitely fine.',
          tests: [
            { name: 'A “Question” part', uses: '^\\s*Question:', flags: 'im' },
            { name: 'A “Short answer” part', uses: '^\\s*Short answer:', flags: 'im' },
            { name: 'A “Why” part', uses: '^\\s*Why:', flags: 'im' },
            { name: 'Gives the state rate: $12', uses: '\\$12\\b' },
            { name: 'Gives the federal rate: $7.25', uses: '\\$7\\.25' },
            { name: 'Cites the federal statute', uses: '29 U\\.S\\.C\\.' },
            { name: 'Sends her to the attorney', uses: 'attorney|lawyer', flags: 'i' },
            { name: 'Makes no guarantee', lacks: 'guarantee|definitely|you must sue', flags: 'i' },
            { name: '80 to 180 words', words: [80, 180] },
          ],
          hints: [
            'Start each part on its own line with its label: Question: Short answer: Why: Couldn’t confirm: Next:',
            'Why: federal minimum is $7.25 under 29 U.S.C. § 206; the state labor site lists $12. Couldn’t confirm: tipped or exempt status. Next: please have the attorney confirm.',
          ],
          solution: 'Question: Which minimum wage applies to our new hire, the state’s or the federal one?\n\nShort answer: Pay at least the higher state rate. Doing so also satisfies the federal minimum.\n\nWhy: The federal minimum is $7.25 an hour under 29 U.S.C. § 206. Our state’s labor department lists $12 an hour. A higher state rate applies as well, and paying it obeys both laws.\n\nCouldn’t confirm: Whether this position is tipped, young or exempt, which can change the rate.\n\nNext: Please have the attorney confirm before we set her pay.',
          review: 'A good research email has a question, a short answer, sources by citation, honest open points and a named decision-maker. It never promises the result and never tells her what she must do.',
          after: 'That email is what a manager actually wants: short, sourced and honest about its limits.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why a legal assistant gives legal information but not legal advice.',
          look: ['licensed', 'attorney', 'information', 'advice'],
          model: 'Advice means applying the law to one person’s facts and telling them what to do, and that takes a licensed attorney who is responsible for the result. An assistant can report what the law says, cite sources and flag doubts, then send the person to the attorney.',
        },
      },
      { say: 'That closes Unit 3. You know how an office takes a call, keeps a calendar, helps a claim and writes up the law. Now, a project of your own.' },
    ],
    recap: [
      'Legal information says what the law says in general. Legal advice tells a particular person what to do. Advice needs a licensed lawyer.',
      'A research email has five parts: question, short answer, why with citations, what I could not confirm, and who decides next.',
      'Name your doubts. Exceptions and missing facts are what an attorney most needs to hear about.',
      'Watch your verbs: “the statute says” is information; “you must” and “you will win” are advice.',
    ],
    words: [
      { term: 'legal information', means: 'a general statement of what the law says' },
      { term: 'legal advice', means: 'telling a particular person what to do about their own legal situation' },
      { term: 'research memo', means: 'a short document that answers a legal question with sources' },
      { term: 'question presented', means: 'the one-sentence question a research memo answers' },
      { term: 'short answer', means: 'the memo’s answer in a sentence or two, before the reasoning' },
      { term: 'legal aid', means: 'free or low-cost legal help for people who qualify' },
    ],
    homework: {
      deed: 'Write a five-part research email on a real question about your state',
      how: '1. Pick a general question, such as how many days a landlord in your state has to return a deposit. 2. Find the statute or official page and note its citation. 3. Write the five parts: Question, Short answer, Why, Couldn’t confirm, Next. 4. Check that no line is advice about a particular person. Keep the email.',
      link: 'https://www.law.cornell.edu/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'law101-13',
    title: 'Project, step 1: plan your Rights File',
    minutes: 13,
    goals: [
      'Choose one real situation in your life and one state to research',
      'Turn it into three to five questions the law can answer',
      'Plan the sources you will use, from statute to court page',
    ],
    steps: [
      {
        say: 'Unit 4 is yours. In four lessons you build one real thing: a sourced one-page guide to a legal situation in your life. Call it your Rights File.',
        board: {
          title: 'LAW 101 · Lesson 13: Plan Your Rights File',
          lines: [
            'The project: one situation, one state',
            'Step 1: plan   Step 2: research',
            'Step 3: check and fix   Step 4: finish and show',
            'Today: choose, ask, plan sources',
          ],
        },
      },
      { say: 'Why this project? Because it uses everything you learned: the four sources, the layers, the court pages, reading statutes, and writing it up honestly.' },
      { say: 'Think of what you want from it: to sign a lease with open eyes, to read a job offer, or to know what to do with a ticket.' },
      { say: 'And it is useful. You will face a lease, a job, a ticket or a contract in the next year. A page you built yourself beats a search at midnight.' },
      {
        say: 'First, choose the situation. Pick one you will really face soon, so you will care about the answer.',
        board: {
          title: 'Pick one situation',
          lines: [
            'Renting: lease, deposit, repairs, moving out',
            'Work: pay, hours, a job offer, leaving a job',
            'A contract: phone, gym, car, a freelance job',
            'A ticket or a court notice you may get',
            'One situation, one state, one page',
          ],
        },
      },
      { say: 'Write the state at the top of your page. Everything you find afterward depends on it.' },
      { say: 'The state matters. Lease law is mostly state law, and job law mixes federal and state. It follows where the home or work is, not where you grew up.' },
      {
        say: 'Next, questions. A project with no questions becomes a pile of copied text. Good questions are specific and the law can answer them.',
        board: {
          title: 'Good research questions',
          lines: [
            'How many days does X have to do Y?',
            'What must the lease or contract say, by law?',
            'What can I do if they don’t, and by when?',
            'Who decides: a court, an agency, someone else?',
            'Three to five questions, no more',
          ],
        },
      },
      {
        lab: {
          title: 'Three plans in the jury box',
          at: 2,
          intro: 'Come sit in the jury box. Three students have brought project plans. Judge each one the way you would want yours judged.',
          steps: [
            {
              do: 'Hear the first student',
              ask: 'She wants to research “all of American contract law.” What is wrong?',
              replies: ['It is too big; a page can’t hold it', 'It is too small', 'Nothing is wrong'],
              right: 0,
              why: 'A project needs a scope that fits one page: one situation, one state. A whole field is a semester, not a project.',
            },
            {
              do: 'Read the second student’s questions',
              ask: 'Which is the best research question?',
              replies: ['Is my landlord evil?', 'Why is law so hard?', 'How many days must a landlord in my state return a deposit, and what if not?'],
              right: 2,
              why: 'A good question is specific, names the state and has a source that can answer it. The others are opinions.',
            },
            {
              do: 'Check the third student’s sources',
              ask: 'Which source plan is strongest?',
              replies: ['Whatever a search shows first', 'One blog post', 'The state statute, an agency or court self-help page, and one case that applies it'],
              right: 2,
              why: 'Strong plans use the law itself, plus a trusted official explanation, plus a court’s reading of it. Blogs and forums are only pointers.',
            },
            {
              do: 'Mark up your own plan',
              see: 'Dutch hands you a blank plan sheet: the situation, the state, three questions, four sources. You pencil in your own while the jury listens.',
            },
          ],
          record: 'In your own words: what makes a research question good?',
          after: 'Specific, answerable and tied to a state. That is how professional researchers ask too.',
        },
      },
      {
        say: 'Now plan the sources. Aim for four, one from each of these kinds. They are the ones you can get for free.',
        board: {
          title: 'Plan your four sources',
          lines: [
            '1. The statute: your state’s official code site',
            '2. A regulation, if an agency adds details',
            '3. An official explainer: court self-help or state agency',
            '4. One case that applies the rule',
            'Write the citation of each as you find it',
          ],
        },
      },
      {
        check: {
          ask: 'Which situation is best scoped for a one-page guide?',
          replies: ['Everything about renting anywhere', 'My lease’s deposit rules in my state', 'The history of property law', 'All the laws I might ever face'],
          right: 1,
          why: 'It is one situation, in one state, with questions the law can answer. The others are too wide for a page.',
        },
      },
      {
        say: 'A word on what this project is not. It is for you, a guide to what the law says. It is not advice to anyone else about their case.',
        board: {
          title: 'The ground rules',
          lines: [
            'It is information about your own situation',
            'It is not legal advice for anyone else',
            'Use official, current sources',
            'Put the date you read each one',
          ],
        },
      },
      { say: 'If something serious comes up, like court papers or a deadline, stop and get real help: a lawyer, legal aid or the court’s self-help center.' },
      {
        check: {
          ask: 'While researching your lease, you find that a notice in your mailbox is a court summons. What now?',
          replies: ['Finish the project first', 'Ignore it', 'Read the deadline and get help from legal aid or a lawyer right away', 'Ask a friend to answer for you'],
          right: 2,
          why: 'A summons starts a clock. Missing the answer date can lose the case by default. The project can wait; real help should not.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Fill in your plan: your situation, your state, three questions and the sources you will use. Use real details from your life. Put each question on its own numbered line.',
          starter: 'Situation: \nState: \nQuestions:\n1. \n2. \n3. \nSources I will use: ',
          tests: [
            { name: 'A situation, in your words', uses: '^\\s*Situation:[ \\t]*\\S', flags: 'im' },
            { name: 'A state', uses: '^\\s*State:[ \\t]*\\S', flags: 'im' },
            { name: 'Three questions, each ending in a question mark', count: '\\?', min: 3 },
            { name: 'Numbered questions', count: '^\\s*\\d\\.', min: 3, flags: 'm' },
            { name: 'Names a statute or code as a source', uses: 'statute|code|law', flags: 'i' },
            { name: 'Names a case as a source', uses: '\\bcase\\b|court', flags: 'i' },
            { name: '50 to 200 words', words: [50, 200] },
          ],
          hints: [
            'Situation: renting an apartment, a job offer, a phone contract. State: where the apartment or the work is.',
            'Write each question with the state’s name in it, and under Sources list the statute, an official explainer and one case.',
          ],
          solution: 'Situation: I am renting my first apartment and want to understand my deposit and my landlord’s duties.\nState: Ohio\nQuestions:\n1. How many days does a landlord in Ohio have to return a deposit?\n2. What must the landlord give me in writing if money is kept?\n3. What can I do if the deposit is not returned, and by when?\nSources I will use: the state’s statute on rental deposits, an official court or attorney general explainer, and one court case that applies the rule.',
          review: 'A good plan names one real situation in one state, asks three specific questions the law can answer, and lists sources that include the statute itself, an official explainer and one case.',
          after: 'That plan is something you can actually finish. Research is next.',
        },
      },
      {
        note: {
          prompt: 'In a few lines, say why you chose this situation and what you most want to know about it. You will come back to this in Lesson 16.',
          example: 'I move in August. I want to know my deposit rights and what a landlord can charge, before I sign anything.',
        },
      },
      { say: 'Next time you do the research. Bring the plan.' },
    ],
    recap: [
      'The Rights File is one sourced page about one situation in your life, in one state, built over four lessons.',
      'Choose a situation you will really face. Leases and contracts are mostly state law and jobs mix federal and state, so name the state.',
      'Ask three to five specific questions the law can answer. Plan four sources: statute, regulation if any, an official explainer and one case.',
      'It is information for you, never advice for others. If court papers appear, stop and get real help.',
    ],
    words: [
      { term: 'scope', means: 'how much a project covers; a good scope fits the time and space you have' },
      { term: 'research question', means: 'a specific question the law can answer, such as a deadline or a duty' },
      { term: 'jurisdiction', means: 'the place whose law applies, such as a state' },
      { term: 'summons', means: 'a court paper telling you that you have been sued and by when you must answer' },
      { term: 'self-help center', means: 'a court service that explains forms and process to people without lawyers' },
    ],
    homework: {
      deed: 'Write your Rights File plan: situation, state, questions, sources',
      how: '1. Pick one real situation from the board and your state. 2. Write three to five specific questions. 3. List four sources you will look for, by kind. 4. Find your state’s legislature website and note its address. Keep the plan page; you will use it in the next three lessons.',
      link: 'https://www.usa.gov/state-government',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'law101-14',
    title: 'Project, step 2: find, read and log your sources',
    minutes: 14,
    goals: [
      'Find your state’s statute, a regulation and an official explainer',
      'Read a statute section: duty, trigger, exception, remedy',
      'Log each source with its citation, your own words and the date you read it',
    ],
    steps: [
      {
        say: 'You have a plan. Today you find the law itself. The skill is not searching. It is knowing where the real text lives and how to read it.',
        board: {
          title: 'LAW 101 · Lesson 14: Find and Read',
          lines: [
            'Where the law itself lives',
            'Reading a statute section',
            'The source log',
            'Your project’s research step',
          ],
        },
      },
      {
        say: 'Start at the official place, never a summary. Here is where each kind lives, for free.',
        board: {
          title: 'Where to look',
          lines: [
            'Federal statutes: uscode.house.gov',
            'Federal regulations: ecfr.gov',
            'State statutes: your legislature’s own website',
            'Court self-help: your state courts’ website',
            'Cases: CourtListener or the court’s opinion page',
          ],
        },
      },
      { say: 'Which layer? A claim under federal law goes to the Code and the regulations. Lease rules are mostly state law; job rules mix federal and state.' },
      { say: 'A search will often lead you to a blog or a law-firm page first. Use it to learn the words, then go find the section itself on an official site.' },
      { say: 'Look at the page itself. Is there a date, such as “current through” or “updated”? Is it a government site? Those two checks catch most problems.' },
      {
        say: 'Now reading. A statute is built in pieces, and once you see them, any section gets easier. Here is a made-up sample, written the way real ones read.',
        board: {
          title: 'Sample Deposit Act § 4 (made up)',
          lines: [
            '(a) A landlord shall return the deposit within 30 days',
            '    after the tenant moves out and returns the keys,',
            '    less lawful deductions, with a written list.',
            '(b) A landlord who fails shall pay the deposit plus up',
            '    to twice its amount, unless the failure was in good faith.',
          ],
        },
      },
      {
        say: 'Read it for four things: the duty, what starts the clock, the exceptions, and the remedy if the duty is broken.',
        board: {
          title: 'How to read a section',
          lines: [
            'Duty: who must do what (“shall” means must)',
            'Trigger: what starts the clock',
            'Exceptions: “unless”, “except”, “less”',
            'Remedy: what follows if the duty is broken',
            '“And” means all of them; “or” means any one',
          ],
        },
      },
      {
        lab: {
          title: 'Read the sample section',
          at: 0,
          intro: 'Come up to the bench. Odessa has the sample Deposit Act on a card. Take it apart the way a researcher would.',
          steps: [
            {
              do: 'Find the duty',
              ask: 'In (a), the word “shall” means the landlord…',
              replies: ['may choose to', 'might, if asked', 'must'],
              right: 2,
              why: 'In statutes, “shall” normally creates a duty. “May” gives permission. The difference decides what a landlord is required to do.',
            },
            {
              do: 'Find the trigger',
              ask: 'What starts the 30 days?',
              replies: ['The day the lease was signed', 'The tenant moving out and returning the keys', 'The tenant’s request'],
              right: 1,
              why: 'The text says “after the tenant moves out and returns the keys.” The clock starts when both have happened.',
            },
            {
              do: 'Find the limit on deductions',
              ask: 'What may the landlord subtract?',
              replies: ['Lawful deductions, with a written list', 'Anything he likes', 'Nothing at all'],
              right: 0,
              why: 'The section says “less lawful deductions, with a written list.” Deductions must be lawful, and the list is part of the duty.',
            },
            {
              do: 'Find the exception',
              ask: 'In (b), what lets a landlord escape the extra penalty?',
              replies: ['Being a small landlord', 'Showing the failure was in good faith', 'Waiting until the tenant sues'],
              right: 1,
              why: '“Unless the failure was in good faith” is the exception. Always read for the unless, because it decides who wins close cases.',
            },
          ],
          record: 'In your own words: what are the four things you look for in a statute section?',
          after: 'Duty, trigger, exception, remedy. That reads almost any rule.',
        },
      },
      {
        solve: {
          title: 'Apply the sample section',
          prompt: 'Under the sample section, a tenant moves out and returns the keys on May 15. Skip May 15, count every day, and use the 30-day rule. What is the last day for the landlord to return the deposit? (Assume a weekday.)',
          answer: 'June 14',
          accept: ['june 14th', '6/14', '14 june'],
          hints: [
            'May 16 is day 1. May has 31 days, so May 31 is day 16.',
            'Day 16 is May 31, so June 1 is day 17. Count on to day 30.',
          ],
          solution: 'Skip May 15. May 16 is day 1, May 31 is day 16, and June 14 is day 30. If June 14 fell on a weekend or holiday, the rule you counted with might run it to the next court day. Check your state’s counting rule.',
          after: 'Reading is applying. A section you can’t use on a date is a section you haven’t read.',
        },
      },
      {
        say: 'Now log what you find. A source log is a table you keep as you go. It is the heart of your project and your proof that you did it.',
        board: {
          title: 'The source log',
          lines: [
            'Citation: exact, copied from the page',
            'Layer: federal, state or city',
            'The key words, quoted exactly',
            'What it means, in your own words',
            'The date you read it, and the page’s “updated” date',
          ],
        },
      },
      { say: 'Read a section twice. First for the gist. Then slowly, pencil in hand, circling every “shall,” “unless,” “and” and “or.”' },
      { say: 'Quote the key words exactly, then restate them in your own words. The quote keeps you honest. The restatement shows you understood it.' },
      { say: 'A good log lets you rebuild your page in six months without searching again. Treat it as the real product, and the page as its summary.' },
      {
        check: {
          ask: 'Where should you read your state’s statute?',
          replies: ['A forum post that quotes it', 'A law-firm ad that summarizes it', 'The legislature’s or state’s official code site', 'A friend’s memory of it'],
          right: 2,
          why: 'The official site has the actual text and usually the date. Others can help you find it, but they can be wrong or out of date.',
        },
      },
      {
        check: {
          ask: 'A section says a landlord must give the tenant a deposit refund “and” a written list. What does “and” mean?',
          replies: ['Either one is enough', 'Both are required', 'Neither is required', 'The landlord chooses'],
          right: 1,
          why: '“And” joins duties that must all be met. “Or” would make any one enough. Small connecting words change what the law demands.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write three things you will check on every legal web page before you trust it.',
          example: 'Is it an official site? What is its “updated” date? Does it quote the actual section and give its citation?',
        },
      },
      { say: 'That is the whole method: official source, read for duty, trigger, exception and remedy, and log it. Next time, you test what you built.' },
    ],
    recap: [
      'Go to the official place: uscode.house.gov, ecfr.gov, your legislature’s site, your state courts’ self-help pages. A summary is only a pointer.',
      'Read a section for four things: duty (shall), trigger, exceptions (unless, except, less) and remedy. “And” means all; “or” means any.',
      'Apply a section to a date or fact. Skip the trigger day, count every day, and check your state’s counting rule.',
      'Keep a source log: exact citation, layer, key words quoted, your own words, and the date you read it.',
    ],
    words: [
      { term: 'shall', means: 'in a statute, usually creates a duty: must' },
      { term: 'trigger', means: 'the event that starts a duty or a clock running' },
      { term: 'exception', means: 'a case a rule does not cover, often marked by unless or except' },
      { term: 'remedy', means: 'what the law gives you when a duty is broken' },
      { term: 'source log', means: 'a table of every source used, with its citation and the date read' },
    ],
    homework: {
      deed: 'Find four real sources for your plan and fill in the source log',
      how: '1. Using your Lesson 13 plan, find the statute on your state’s official site. 2. Find a regulation, if one applies, and an official explainer from your state courts or attorney general. 3. Find one court case that applies the rule. 4. For each, log the citation, layer, exact key words, your own words, and the date you read it. Keep the table.',
      link: 'https://www.law.cornell.edu/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'law101-15',
    title: 'Project, step 3: test your page and fix it',
    minutes: 13,
    goals: [
      'Audit a legal summary for the five usual faults',
      'Check that a source is current and the right layer',
      'Rewrite an overclaiming sentence so it is true and plain',
    ],
    steps: [
      {
        say: 'You have a draft and a log. Now the hard part, the part professionals do and amateurs skip: test it. Today you cross-examine your own work.',
        board: {
          title: 'LAW 101 · Lesson 15: Test and Fix',
          lines: [
            'Five checks for any legal summary',
            'Cross-examine each claim',
            'Is the source current?',
            'Rewrite so it is true and plain',
          ],
        },
      },
      {
        say: 'Every legal summary can fail in the same five ways. Run your draft through all five before you call it done.',
        board: {
          title: 'The five checks',
          lines: [
            '1. Right layer and right state?',
            '2. Current? The version in force today?',
            '3. Primary source: the law itself, not a summary?',
            '4. Complete? Exceptions and definitions included?',
            '5. Plain and humble: no “always”, no “never”?',
          ],
        },
      },
      { say: 'The fifth catches the most mistakes. Words like “always,” “never” and “guaranteed” are almost always wrong in law, because exceptions are everywhere.' },
      { say: 'In court, a lawyer tests a witness with one question: “How do you know?” Ask that of every sentence you wrote.' },
      { say: 'Check one is layer and state. Next to every citation in your log, write the state and whether it is federal, state or city.' },
      { say: 'Check three: if your notes rest on a news story or a law-firm page, trace them to the section they describe, and cite the section itself.' },
      { say: 'Check four: read the definitions and the exceptions too. A rule with its exceptions left out is only half a rule.' },
      {
        lab: {
          title: 'Cross-examine the draft',
          at: 1,
          intro: 'Come to the witness stand. Walt will read a student’s draft aloud. You are the cross-examiner. Press on every weak claim.',
          steps: [
            {
              do: 'Hear the draft',
              see: 'Walt reads: “Landlords always have 30 days to return deposits, everywhere. It’s the law. Nothing else matters.”',
            },
            {
              do: 'List the faults',
              ask: 'Which list of faults is right?',
              replies: ['It is too wordy', 'It overclaims, ignores state differences and cites no source', 'It is perfect'],
              right: 1,
              why: '“Always,” “everywhere” and “nothing else matters” overclaim; deposit law is mostly state law and differs; and there is no citation.',
            },
            {
              do: 'Ask “How do you know?”',
              ask: 'Which answer would satisfy a careful judge?',
              replies: ['“Everyone knows that.”', '“A blog said so.”', '“Section 4(a) of my state’s code, read on the legislature’s site on May 3.”'],
              right: 2,
              why: 'A citation, a place and a date let anyone check the claim. “Everyone knows” and “a blog said so” can’t be checked.',
            },
            {
              do: 'Check the date',
              ask: 'The code page says “effective July 1,” and you read it in March. What do you check?',
              replies: ['Nothing; the page is the page', 'Only the page’s headline', 'Whether the version in force now differs from the one that takes effect later'],
              right: 2,
              why: 'Laws change on set dates. Make sure you know which version applies to your situation, and note the date.',
            },
            {
              do: 'Test the case',
              ask: 'Your case is from a court in another state. How much does it bind your state’s courts?',
              replies: ['It binds them completely', 'Only as persuasive; it doesn’t bind them', 'It overrules your state’s statute'],
              right: 1,
              why: 'A court binds only courts below it in its own system. A case from another state may persuade, but it doesn’t control.',
            },
          ],
          record: 'In your own words: what does “How do you know?” make you add to a sentence?',
          after: 'A citation, a place and a date. If you can’t give those, the sentence isn’t ready.',
        },
      },
      {
        say: 'Currency is the check people skip. Do these four things for every statute in your log.',
        board: {
          title: 'The currency check',
          lines: [
            'Find “current through” or “effective” dates',
            'Make sure it is the version in force on your date',
            'Look for notes about recent amendments',
            'Write down the date you read it',
          ],
        },
      },
      { say: 'Tools called citators show whether a case was overturned or criticized. LAW 102 teaches them. For now, read a case’s later history on CourtListener.' },
      {
        check: {
          ask: 'Your summary says “the law” without naming a state. What is the fix?',
          replies: ['Leave it vague so it is safe', 'Name the state and the layer for each rule, with its citation', 'Add “always” for emphasis', 'Delete the sentence and the citation'],
          right: 1,
          why: 'Law differs by place and layer. Name the state, say whether the source is federal, state or city, and give the citation.',
        },
      },
      {
        say: 'One more test, and it is the best: hand it to a friend with no legal training. If they can’t follow it, it isn’t finished.',
        board: {
          title: 'The plain-language test',
          lines: [
            'Give it to someone with no law background',
            'Ask: what is this telling you to do or know?',
            'Mark every word they stumble on',
            'Replace jargon, or explain it once',
          ],
        },
      },
      {
        check: {
          ask: 'Why should a non-lawyer friend read your page?',
          replies: ['To find the places where plain words are missing; clarity is part of accuracy', 'To make your friend responsible for it', 'To make the page longer', 'To avoid checking sources'],
          right: 0,
          why: 'A reader who stumbles shows you where a person in a hurry would get lost. A page can be right and still fail if it can’t be understood.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Fix the overclaiming draft',
          kind: 'write',
          prompt: 'Rewrite this sentence so it is true and humble: name a state, cite a section, say what you checked and when, and say who to ask if the facts are complicated.',
          starter: 'Landlords always have to return your deposit in 30 days, everywhere. Nothing else matters.',
          tests: [
            { name: 'No overclaiming words', lacks: 'always|never|everywhere|nothing else matters|guaranteed', flags: 'i' },
            { name: 'Names a state, code or section', uses: 'state|code|statute|section|§', flags: 'i' },
            { name: 'Mentions days', uses: 'days', flags: 'i' },
            { name: 'Says when you checked', uses: 'checked|read on|as of|current', flags: 'i' },
            { name: 'Points to real help', uses: 'attorney|lawyer|legal aid|self-help', flags: 'i' },
            { name: '40 to 110 words', words: [40, 110] },
          ],
          hints: [
            'Say which state and which section, and add the date you read it, such as “as of May 3.”',
            'End with where to get help if the case is complicated, and mention that exceptions can apply.',
          ],
          solution: 'Under Ohio’s rental deposit statute, a landlord generally has 30 days after a tenant moves out to return the deposit or send an itemized list of deductions. I read the section on the legislature’s site and checked that it is current as of May 3. Exceptions and details can apply, so if your situation is complicated, ask legal aid or an attorney.',
          review: 'A good rewrite names the state and the source, says it is general, gives the date it was read, notes that exceptions exist and sends the reader to real help. It drops “always,” “never” and “nothing else matters.”',
          after: 'Notice how it got more careful and easier to trust at the same time.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why a legal summary should say when its sources were read.',
          look: ['current', 'changes', 'version', 'date'],
          model: 'Laws change, so a summary is only true for a version of the law on a day. Writing the date I read each source shows which version I used, and tells a reader when to check again.',
        },
      },
      { say: 'None of this is about being cautious for its own sake. It is what makes a page worth trusting, by you and by anyone you show it to.' },
      { say: 'Fix what the five checks and your friend find. The next lesson is the last: finishing the page, and showing it to the world.' },
    ],
    recap: [
      'Run every legal summary through five checks: right layer and state, current, primary source, complete, and plain and humble.',
      'Ask “How do you know?” of every sentence. The answer is a citation, a place and a date.',
      'Avoid “always,” “never” and “everywhere.” Exceptions are common, and a cautious page is a more trustworthy one.',
      'A case from another state persuades only. Hand your draft to a friend with no legal training and fix every place they stumble.',
    ],
    words: [
      { term: 'overclaiming', means: 'stating a rule more broadly than the law supports' },
      { term: 'currency', means: 'whether a source is the version in force today' },
      { term: 'persuasive authority', means: 'a source a court may consider but is not required to follow' },
      { term: 'citator', means: 'a tool that shows whether a case has been followed, criticized or overturned' },
      { term: 'plain language', means: 'writing a reader without legal training can follow' },
    ],
    homework: {
      deed: 'Audit your draft with the five checks, fix it, and brief one case',
      how: '1. Write your one-page draft from your source log. 2. Run the five checks and list what failed. 3. Fix each fault, cutting every “always” and “never.” 4. Brief the one case in your log in a paragraph. 5. Give the page to a friend without law training and mark where they stumble. Keep both versions.',
      link: 'https://www.courtlistener.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'law101-16',
    title: 'Project, step 4: finish, show it and what to learn next',
    minutes: 13,
    goals: [
      'Assemble your Rights File as a one-page guide, source page and case brief',
      'Describe the project honestly on a résumé and in an interview',
      'Name the next steps: classes, jobs and when to call a lawyer',
    ],
    steps: [
      {
        say: 'Last lesson. You researched, logged and tested. Now you finish it so a stranger could use it, and learn how to show what you have done.',
        board: {
          title: 'LAW 101 · Lesson 16: Finish and Show',
          lines: [
            'Assemble the Rights File',
            'Show it: portfolio and résumé',
            'Say it in an interview',
            'Where to go next',
          ],
        },
      },
      {
        say: 'A finished Rights File has four parts. If any is missing, it isn’t done.',
        board: {
          title: 'The finished Rights File',
          lines: [
            '1. One-page guide: plain headings, short answers',
            '2. Source page: the log, with citations and dates',
            '3. A case brief of the one case you found',
            '4. A list of questions for a lawyer or legal aid',
            'A short note: information, not legal advice',
          ],
        },
      },
      { say: 'The guide has four headings: what the law says, what you can do, the deadlines, and where to get help. Short answers, with citations in brackets.' },
      { say: 'The last part is underrated. Questions you couldn’t answer become the ones you bring to a lawyer or legal aid. That saves time and money.' },
      {
        say: 'Add a short note at the foot. It protects you and tells your reader what they have.',
        board: {
          title: 'The note at the foot',
          lines: [
            'This is general information, not legal advice',
            'It describes [state] law as of [date]',
            'Laws change; check the sources listed',
            'For your own case, ask a lawyer or legal aid',
          ],
        },
      },
      {
        check: {
          ask: 'When should you stop researching and talk to a lawyer or legal aid?',
          replies: ['Never; the internet is enough', 'When served with court papers, a deadline is near, or big stakes are involved', 'Only after you lose', 'Only when a friend says to'],
          right: 1,
          why: 'Research helps you understand. Court papers, deadlines and big stakes need a licensed lawyer or legal aid, and quickly.',
        },
      },
      {
        say: 'Now showing it. Employers and schools like proof you can do careful work. Here is how to describe it honestly.',
        board: {
          title: 'Showing it',
          lines: [
            'Portfolio: guide, source page, brief, with the note',
            'Take out your address and personal details first',
            'Résumé line: what you did, with real verbs',
            'Honest verbs: researched, summarized, cited, drafted',
            'Never claim: practiced law, advised clients',
          ],
        },
      },
      { say: 'Strong résumé lines name the action, the object and the proof. “Researched” is honest. “Gave legal advice” is not, and could even be unlawful.' },
      {
        lab: {
          title: 'The interview in the jury box',
          at: 2,
          intro: 'Come sit in the jury box. The jurors are an interview panel today. Dutch will be your first questioner. Let’s see how your project sounds.',
          steps: [
            {
              do: 'Pick the résumé line',
              ask: 'Which line is both honest and strong?',
              replies: ['Gave legal advice on tenant disputes', 'Practiced law for renters', 'Researched my state’s rental statutes and wrote a sourced one-page guide'],
              right: 2,
              why: 'It states what you actually did, with the proof. The others claim legal practice you have no license for.',
            },
            {
              do: 'Answer “What did you learn?”',
              ask: 'Which answer is best?',
              replies: ['“Law is complicated.”', '“Cite the section and check the date: a rule you can’t source is a rumor.”', '“Nothing, really.”'],
              right: 1,
              why: 'It is specific, it shows the method, and it sticks in the memory. A real interviewer wants one concrete lesson.',
            },
            {
              do: 'Choose what goes in the portfolio',
              ask: 'Which belongs in it?',
              replies: ['A scan of your lease with your address', 'The guide, source page and brief, with the note and no personal details', 'Someone else’s private legal papers'],
              right: 1,
              why: 'Show your work, not your private papers. Remove addresses and anything about other people before you share.',
            },
            {
              do: 'Hand over the page',
              see: 'The panel nods. “Show us the page,” says one. You slide the one-pager across the rail, and your citations are the first thing they read.',
            },
          ],
          record: 'In your own words: what one thing does your project prove you can do?',
          after: 'That one sentence is your interview answer. Say it plainly, then show the page.',
        },
      },
      {
        say: 'And where does this lead? Law 101 is a base. Here are real next steps, from the classroom to the job.',
        board: {
          title: 'What to learn next',
          lines: [
            'LAW 102: research and writing, with citators',
            'LAW 201–204: constitutional, criminal, contracts, torts',
            'Jobs: paralegal, court clerk, compliance, legal assistant',
            'Try: watch a court, volunteer with legal aid',
            'Pre-law: mock trial, and the LSAT when you’re ready',
          ],
        },
      },
      { say: 'Many paralegals train in a certificate or degree program. Look for ABA-approved ones, and ask what the job really pays where you live.' },
      {
        check: {
          ask: 'Which résumé verb is honest for what you did in this project?',
          replies: ['Advised tenants on their legal rights', 'Represented renters in disputes', 'Practiced tenant law', 'Researched and summarized my state’s deposit statute'],
          right: 3,
          why: 'You researched and summarized, with sources. Advising, representing and practicing law all claim work that needs a license.',
        },
      },
      { say: 'Keep your file alive. Put a reminder on your calendar once a year to recheck your sources. Laws change, and a page that was right can go stale.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Your résumé line and interview answer',
          kind: 'write',
          prompt: 'Write one honest résumé line about your Rights File and a 60-second interview answer to “Tell me about a project you did.” Use the labels Résumé line: and Interview answer:.',
          starter: 'Résumé line: \n\nInterview answer: ',
          tests: [
            { name: 'A résumé line', uses: '^\\s*R[eé]sum[eé] line:[ \\t]*\\S', flags: 'im' },
            { name: 'An interview answer', uses: '^\\s*Interview answer:[ \\t]*\\S', flags: 'im' },
            { name: 'Names the law you used: statute or code', uses: 'statute|code', flags: 'i' },
            { name: 'Mentions citing or sources', uses: 'cite|cited|citation|source', flags: 'i' },
            { name: 'Claims no practice of law', lacks: 'practiced law|practice law|gave legal advice|advised clients', flags: 'i' },
            { name: 'Two paragraphs', paragraphs: [2, 2] },
            { name: '60 to 170 words', words: [60, 170] },
          ],
          hints: [
            'Résumé line: start with a verb such as Researched, name your state and the situation, and mention the sources you cited.',
            'Interview answer: the situation, what you did, the biggest lesson, and what you would do next.',
          ],
          solution: 'Résumé line: Researched my state’s rental deposit statute and wrote a sourced one-page guide with a source log, a case brief and a list of questions for legal aid.\n\nInterview answer: I wanted to understand my rights as a renter, so I chose a lease situation in my state and wrote three research questions. I found the statute on the legislature’s site, read it for duties and exceptions, and logged each source with a citation and the date I read it. My biggest lesson was to test every claim by asking how I know it, and to cite a section instead of repeating a summary. Next I would add a second case and keep the page current.',
          review: 'A good line names an honest verb, the subject and the proof. A good answer tells the situation, the method, one concrete lesson and a next step, and never claims to have practiced law.',
          after: 'Those two paragraphs are ready to use. Edit them to match what you really did.',
        },
      },
      {
        explain: {
          ask: 'Tell an interviewer in your own words what your Rights File shows you can do.',
          look: ['source', 'cite', 'statute', 'plain'],
          model: 'It shows I can find the law itself on official sites, read a statute for its duties and exceptions, check whether a source is current, and explain what I found in plain words with citations, while sending real legal questions to a lawyer.',
        },
      },
      { say: 'Before you go: a project like this is worth repeating. Next year, a new job or a new lease is the perfect time to build another page.' },
      { say: 'You started this class not knowing a statute from a regulation. You finish it with a sourced page of your own. That is a real beginning. Well done.' },
    ],
    recap: [
      'A finished Rights File: guide, source page, case brief and questions for a lawyer, with a note that it is information, not advice.',
      'Show it in a portfolio with personal details removed, and describe it with honest verbs: researched, summarized, cited, drafted.',
      'Never claim you practiced law or advised clients. Say what you did and show the page.',
      'Keep the file current with a yearly check, and get a lawyer or legal aid for court papers, deadlines and high stakes.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your work that you show to schools or employers' },
      { term: 'paralegal', means: 'a trained assistant who does legal work under a lawyer’s supervision' },
      { term: 'legal aid', means: 'free or low-cost legal help for people who qualify' },
      { term: 'citator', means: 'a tool that shows whether a case is still good law; taught in LAW 102' },
      { term: 'résumé', means: 'a one-page summary of your work and skills for an employer' },
    ],
    homework: {
      deed: 'Finish your Rights File, show it to someone and add it to your résumé',
      how: '1. Assemble the four parts: guide, source page, case brief, questions for a lawyer, plus the note at the foot. 2. Remove your address and any personal details. 3. Show it to one person and ask what was unclear. 4. Add your résumé line to your résumé or portfolio. 5. Put a yearly reminder on your calendar to recheck the sources.',
      link: 'https://www.lawhelp.org/',
    },
  },
];

export const EXAM = [
  {
    ask: 'A state agency, using power a state law gave it, issues a rule limiting how many hours truck drivers may drive in a day. What kind of law is that rule?',
    replies: ['A statute', 'A regulation', 'A court decision', 'A constitutional provision'],
    right: 1,
    why: 'An agency wrote it, under power delegated by a statute. That is a regulation, and it binds like the statute behind it.',
  },
  {
    ask: 'A state law and a valid federal law truly conflict: a company cannot obey both. Which one controls?',
    replies: ['The state law, inside that state', 'Whichever was passed later', 'Whichever a judge finds fairer', 'The federal law, by the Supremacy Clause'],
    right: 3,
    why: 'Article VI makes the Constitution and valid federal law the supreme law of the land. If both can be obeyed — a higher state minimum wage — there is no conflict.',
  },
  {
    ask: 'A tenant and her landlord, both in Georgia, dispute a $3,000 security deposit under Georgia law. Where does the case belong?',
    replies: ['Georgia state court', 'Federal district court', 'The U.S. Court of Appeals', 'The U.S. Supreme Court'],
    right: 0,
    why: 'No federal question, same state, and far under $75,000: no door into federal court. It starts in a state trial court, often small claims.',
  },
  {
    ask: 'A citizen of Oregon sues a citizen of Idaho for $200,000 over a car crash. Why may a federal court hear it?',
    replies: ['It raises a federal question', 'Car crashes are federal matters', 'Diversity: different states and over $75,000', 'It may not; only state courts hear crashes'],
    right: 2,
    why: 'A crash is a state-law claim, but parties from different states with more than $75,000 at stake open the diversity door. State court could hear it too.',
  },
  {
    ask: 'A party loses a trial in federal district court in Ohio. Where does the appeal go first?',
    replies: ['The Ohio Supreme Court', 'The U.S. Court of Appeals for its circuit', 'Straight to the U.S. Supreme Court', 'A new jury in the same district court'],
    right: 1,
    why: 'Federal trial → federal court of appeals (Ohio is in the Sixth Circuit) → the Supreme Court, if it agrees to hear it. The ladders don’t cross.',
  },
  {
    ask: 'On appeal, a lawyer asks to call a new witness who saw the accident. What happens?',
    replies: ['The appeals court hears the witness', 'The whole case is tried again from the start', 'Not allowed: an appeal reviews the trial record for legal error', 'The jury is called back to hear it'],
    right: 2,
    why: 'An appeals court reads the record — transcript, exhibits, briefs — and asks whether the law was applied rightly. New evidence belongs at trial.',
  },
  {
    ask: 'Jurors in both cases think it about 60 percent likely the driver ran the light. What results fit a civil suit and a criminal trial?',
    replies: ['Liable in the civil suit; not guilty in the criminal trial', 'Liable and guilty', 'Not liable and not guilty', 'Guilty, but not liable'],
    right: 0,
    why: 'More likely than not meets the civil burden. A real doubt fails proof beyond a reasonable doubt. The same facts can support both verdicts.',
  },
  {
    ask: 'In a civil case, before trial, each side must hand over documents and answer written questions. What is this stage called?',
    replies: ['Arraignment', 'Sentencing', 'Certiorari', 'Discovery'],
    right: 3,
    why: 'Discovery is the pretrial exchange of evidence: documents, written questions, depositions. Arraignment and sentencing belong to criminal cases.',
  },
  {
    ask: 'Which of these is the HOLDING of Gideon v. Wainwright?',
    replies: ['Gideon was charged with breaking into a pool hall', 'Lawyers in criminal courts are necessities, not luxuries', 'Gideon was retried and acquitted', 'A state must appoint a lawyer for a poor defendant charged with a felony'],
    right: 3,
    why: 'The holding answers the issue as a rule. The pool hall and the retrial are facts and history; “necessities, not luxuries” is the reasoning.',
  },
  {
    ask: 'In the citation 372 U.S. 335 (1963), what does 335 tell you?',
    replies: ['The volume of the reports', 'The case’s docket number', 'The page where the opinion begins', 'How many cases came before it that year'],
    right: 2,
    why: 'Volume, reporter, first page, year: volume 372 of the United States Reports, starting on page 335, decided in 1963.',
  },
  {
    ask: 'A paper you are handed is marked “16 C.F.R. Part 310.” What is it?',
    replies: ['A federal statute', 'A city ordinance', 'A court decision', 'A federal regulation'],
    right: 3,
    why: 'C.F.R. is the Code of Federal Regulations, where agency rules are collected. A statute would say U.S.C.; a case has two names and a v.',
  },
  {
    ask: 'A federal agency’s rule allows something that the statute it was written under forbids. Which controls?',
    replies: ['The rule, because it is more detailed', 'The statute: an agency must stay within its power', 'Whichever is newer', 'Whichever the employer prefers'],
    right: 1,
    why: 'An agency has only the power its statute gives. A rule that goes beyond the statute can be struck down.',
  },
  {
    ask: 'A Utah resident sues a Colorado company for $60,000 over a broken contract. Can a federal court hear it?',
    replies: ['No: different states, but not more than $75,000', 'Yes: different states is enough', 'Yes: contracts are federal', 'Only the Supreme Court can'],
    right: 0,
    why: 'Diversity needs different states and more than $75,000. The contract claim is not a federal question, so this case belongs in state court.',
  },
  {
    ask: 'A federal court enters judgment on Monday, June 3. A notice of appeal is due 30 days after entry. What is the last day?',
    replies: ['July 1', 'July 2', 'July 3', 'August 2'],
    right: 2,
    why: 'Skip June 3. June 4 is day 1 and June 30 is day 27, so July 3 is day 30. It is a Wednesday, so the deadline stands.',
  },
  {
    ask: 'Under the federal counting rules, what happens when the last day of a deadline falls on a Saturday?',
    replies: ['It is due the Friday before', 'It runs to the next day that is not a weekend or legal holiday', 'It is due that Saturday anyway', 'The deadline disappears'],
    right: 1,
    why: 'The rules run a weekend or holiday last day to the next court day. Many offices still calendar the earlier date for safety.',
  },
  {
    ask: 'Which sentence is the holding of Miranda v. Arizona?',
    replies: ['Miranda was questioned for about two hours', 'The conviction was reversed', 'Four justices dissented', 'A custodial statement can’t be used unless warnings were given first'],
    right: 3,
    why: 'The holding is the rule the Court announced. The two hours are a fact, the reversal is the disposition, and the dissent is part of the vote.',
  },
  {
    ask: 'A caller asks a legal assistant, “Do I have a case?” What is the right reply?',
    replies: ['“Yes, you’ll definitely win.”', '“No, those never win.”', '“I can’t give legal advice, but I’ll pass this to the attorney and tell you what happens next.”', '“You should sue tomorrow.”'],
    right: 2,
    why: 'A non-lawyer must not give advice or predict results. She can gather facts, explain what happens next and pass the matter to the attorney.',
  },
  {
    ask: 'A small-claims plaintiff wins a judgment, but the defendant doesn’t pay. What is true?',
    replies: ['The judgment is only a paper; he uses a collection step his state allows', 'The court collects the money automatically', 'The case must be filed again', 'The judgment disappears after a week'],
    right: 0,
    why: 'Courts decide; they usually don’t collect for you. Steps such as wage garnishment or a bank levy are available as state law allows.',
  },
  {
    ask: 'Which of these is legal information rather than legal advice?',
    replies: ['“You should sue your landlord.”', '“Don’t sign that lease.”', '“Federal law sets a minimum wage, and many states set a higher one.”', '“You’ll win if you file.”'],
    right: 2,
    why: 'A general statement of what the law says is information. Telling a particular person what to do or what will happen is advice.',
  },
  {
    ask: 'Your one-page guide cites a blog for a state’s deposit rule. What is the best improvement?',
    replies: ['Add more blogs', 'Find the statute on the state’s official site, cite the section and note the date you read it', 'Delete the rule', 'Say “everyone knows this”'],
    right: 1,
    why: 'A primary source, with a citation and a date, can be checked. The blog is only a pointer to where the real text lives.',
  },
];
