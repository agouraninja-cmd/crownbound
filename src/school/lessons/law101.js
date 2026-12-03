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
];
