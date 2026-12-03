// CJ 202 — Courts & Sentencing. Professor Renata Ostrowski, the Crime Scene
// Room (the Agora, Highstrand Commons). The court systems and who works in them,
// charges, bail and plea bargains, trials, juries and evidence, and sentencing
// and appeals. Its stations: 0 the demonstration table (the model courtroom, the
// plea-offer card, the sentencing sheet), 1 the staged scene (Dale), 2 the
// evidence bench (Imani: what the jury may see). The shape of a lesson is in
// ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'cj202-1',
    title: 'The court system and who works in it',
    minutes: 12,
    goals: [
      'Tell the federal courts from the state courts and name their levels',
      'Name the people in a criminal courtroom and their jobs',
      'Explain what an adversarial system is',
    ],
    steps: [
      {
        say: "Welcome back. In CJ 101 we met the courts as one part of the system. Now we step inside. I've testified in many of these rooms.",
        board: {
          title: 'CJ 202 · Lesson 1: The courts and their people',
          lines: [
            'Two systems: federal and state',
            'The levels: trial courts, appeals courts, top court',
            'The people in the room',
            'The adversarial system',
          ],
        },
      },
      { say: 'Here is a surprise. There is not one American court system. There are at least fifty-one: the federal one and one for each state.' },
      {
        say: 'Each system has its own judges and its own laws. A crime is tried in the system whose law was broken.',
        board: {
          title: 'Two systems',
          lines: [
            'State courts: break a state law (most crimes)',
            'Federal courts: break a federal law',
            '  (counterfeiting, many fraud and drug-trafficking cases...)',
            'Most criminal cases in the U.S. are in state courts',
          ],
        },
      },
      { say: 'The same act can sometimes break both a state and a federal law. In that case, each government may be able to bring its own charge.' },
      {
        say: 'Both systems are built like a pyramid. Trials happen at the bottom, where facts are found. Appeals go up, where only the law is reviewed.',
        board: {
          title: 'The levels',
          lines: [
            'Trial courts: the lower ones handle traffic and misdemeanors',
            '  the higher ones handle felonies',
            'Appeals courts: review a trial for legal errors',
            'Top court: the state supreme court; U.S. Supreme Court',
            'Federal: 94 district courts, 13 courts of appeals',
          ],
        },
      },
      {
        check: {
          ask: 'A person is charged with felony burglary of a home under his state\'s law. Where is the case most likely tried?',
          replies: ['The U.S. Supreme Court', 'A state trial court that hears felonies', 'A federal district court', 'A federal court of appeals'],
          right: 1,
          why: 'It is a state crime, so it goes to a state trial court. The U.S. Supreme Court and the courts of appeals do not hold trials.',
        },
      },
      { say: 'Now the room. Our system is adversarial. Two sides argue for their versions, and a neutral person decides. The judge is the referee, not a team.' },
      {
        say: 'Meet the cast. Every one of them has a defined job, and the whole thing works only if each does their own.',
        board: {
          title: 'The people in the room',
          lines: [
            'Judge: rules on law, keeps order, usually sentences',
            'Prosecutor: represents the government, brings charges',
            'Defense lawyer: speaks for the accused',
            'Jury: citizens who decide the facts',
            'Clerk, bailiff, court reporter: records and order',
          ],
        },
      },
      { say: 'The judge rules on law, like what evidence is allowed. Federal judges are nominated by the President, confirmed by the Senate, and serve for life.' },
      { say: 'Many state judges are chosen by voters, others are appointed, and some states do both. How a judge gets the job is a live debate.' },
      { say: 'A prosecutor may be a district attorney, county attorney or, in federal court, a U.S. Attorney. They decide whether to charge, and with what.' },
      { say: 'A prosecutor\'s ethics rules say the duty is to seek justice, not only to win. That includes handing the defense evidence that could clear the accused.' },
      { say: 'The defense lawyer owes loyalty to the client, whatever the client did. Public defenders are government-paid lawyers for those who cannot afford one.' },
      {
        check: {
          ask: 'Who decides whether to file criminal charges against a person the police arrested?',
          replies: ['The jury', 'The bailiff', 'The judge', 'The prosecutor'],
          right: 3,
          why: 'The prosecutor reviews the police case and decides what, if anything, to charge. That is one of the most important powers in the system.',
        },
      },
      { say: 'Let me make it concrete. Come over to the demonstration table. The model courtroom is set up, and I will ask who does what.' },
      {
        lab: {
          title: 'Who does what in the courtroom',
          at: 0,
          intro: 'Come over to the demonstration table. This is a model courtroom: bench, two tables, a jury box, a witness stand. Show me you know the roles.',
          steps: [
            {
              do: 'Look at the model courtroom',
              see: 'A raised bench with a small figure of the judge, two tables facing it, a jury box of twelve little seats at one side, a witness stand, and a railing with benches behind it for the public.',
            },
            {
              do: 'Place the burden',
              ask: 'Which side must prove the defendant guilty?',
              replies: ['The defense', 'The judge', 'The prosecution'],
              right: 2,
              why: 'The government carries the burden. The defendant does not have to prove innocence, which is why the accused may simply say nothing.',
            },
            {
              do: 'Place the legal question',
              ask: 'The defense objects that a piece of evidence was gathered illegally. Who rules on that?',
              replies: ['The judge', 'The jury', 'The prosecutor', 'The bailiff'],
              right: 0,
              why: 'Questions of law, like whether evidence may be used, belong to the judge. The jury is kept out of the argument if the judge thinks it best.',
            },
            {
              do: 'Place the factual question',
              ask: 'At a jury trial, who decides whether the defendant actually did it?',
              replies: ['The judge alone', 'The prosecutor', 'The jury', 'The witnesses'],
              right: 2,
              why: 'The jury decides what happened. The judge decides the rules the jury must follow. If the defendant waives a jury, the judge can decide the facts too.',
            },
            {
              do: 'Place the lawyer',
              ask: 'A defendant charged with a felony cannot afford a lawyer. What happens?',
              replies: ['He represents himself and nothing else', 'The court appoints one, often a public defender', 'The case is dropped'],
              right: 1,
              why: 'Under Gideon v. Wainwright, he has a right to a lawyer paid for by the government. Appointed lawyers and public defenders do this work.',
            },
          ],
          record: 'In your own words: why is it good that the judge and the jury have different jobs?',
          after: 'Good. A judge to say what the rules are, a jury to say what happened. Each checks the other.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what does it mean that our trial system is adversarial?',
          look: ['two sides', 'neutral', 'judge', 'argue'],
          model: 'Two opposing sides each present their case and test the other\'s. A neutral judge, and often a jury, listens and decides, rather than anyone investigating for both sides.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we follow a defendant into court: the charge, the bail decision, and why most cases end in a plea.' },
    ],
    recap: [
      'There are at least fifty-one court systems: one federal and one for each state, and most criminal cases are in state courts.',
      'Courts are in levels: trial courts find facts, appeals courts review legal errors, and a top court has the last word.',
      'The judge decides law, the jury decides facts, the prosecutor charges and the defense lawyer speaks for the accused.',
      'The system is adversarial: two sides argue, and a neutral decision-maker decides.',
    ],
    words: [
      { term: 'jurisdiction', means: 'the authority of a court to hear a certain case' },
      { term: 'adversarial system', means: 'a system where two opposing sides argue before a neutral judge or jury' },
      { term: 'prosecutor', means: 'the government\'s lawyer in a criminal case' },
      { term: 'public defender', means: 'a government-paid lawyer for defendants who cannot afford one' },
      { term: 'burden of proof', means: 'the duty to prove a claim; in a criminal case, the government\'s' },
      { term: 'bench trial', means: 'a trial decided by a judge, with no jury' },
    ],
    homework: {
      deed: 'Sit in on a real court hearing for thirty minutes',
      how: 'Criminal courts are open to the public. Find your county\'s courthouse, or a hearing livestreamed on its website, and watch a calendar of hearings. Write down who sat where, what each person did, and one thing that surprised you. Do not talk during the hearing.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'cj202-2',
    title: 'Charges, bail and plea bargains',
    minutes: 14,
    goals: [
      'Say how a charge is brought, including the grand jury',
      'Describe the main forms of bail and the debate about them',
      'Explain why most cases end in plea bargains and what a defendant gives up',
    ],
    steps: [
      {
        say: 'Today is the part of the system that most television skips. It is also where most cases are actually decided.',
        board: {
          title: 'CJ 202 · Lesson 2: Charges, bail, pleas',
          lines: [
            'How a charge is brought',
            'Bail: release before trial, and the fight over it',
            'Plea bargains: three kinds',
            'What a guilty plea gives up',
          ],
        },
      },
      {
        say: 'The prosecutor reviews the police file and decides what to charge. A charge needs probable cause. There are three ways it is written down.',
        board: {
          title: 'The charging document',
          lines: [
            'Complaint: a sworn statement that starts a case',
            'Information: the prosecutor\'s own formal charge',
            'Indictment: a grand jury\'s formal charge',
            'Federal felonies: indictment unless waived. States vary',
          ],
        },
      },
      { say: 'A grand jury is a group of citizens, 16 to 23 in federal court. It meets in secret and hears only the prosecutor, deciding if there is probable cause.' },
      { say: 'Its standard is probable cause, not guilt. It is called "grand" because it is larger than a trial jury, not because it is fancier.' },
      {
        check: {
          ask: 'A grand jury hears the prosecutor\'s evidence and votes to indict. What did it decide?',
          replies: ['That the defendant is guilty', 'That there is probable cause to bring the charge', 'That the trial may be skipped', 'That the evidence is admissible'],
          right: 1,
          why: 'An indictment is a finding of probable cause, which is only enough to charge. Guilt is for a trial jury to decide, with a much higher standard.',
        },
      },
      { say: 'At the first appearance, the judge also decides about bail. Bail is a way to let a person go free before trial and still make sure he comes back.' },
      {
        say: 'Bail comes in several forms. The judge picks the least restrictive one that will do the job, or in some cases decides no release is safe.',
        board: {
          title: 'Forms of release',
          lines: [
            'Own recognizance: a written promise to appear',
            'Unsecured bond: owe a set amount only if you miss court',
            'Cash bail: money paid in, held until the case ends',
            'Bail bond: a bondsman posts it for a fee (often 10%)',
            'Conditions: check-ins, a no-contact order, monitoring',
          ],
        },
      },
      { say: 'The Eighth Amendment bans excessive bail. In U.S. v. Salerno (1987), the Court upheld holding a dangerous person without bail, after a hearing.' },
      { say: 'A bondsman is a business. For a fee, often about ten percent of the bail, set by state law or the market, the bondsman posts the full amount for you.' },
      { say: 'That fee is not refunded, even if the defendant is innocent and goes to every hearing. It is the price of borrowing the money.' },
      {
        solve: {
          title: 'The bondsman\'s fee',
          prompt: 'A judge sets bail at $20,000. A bondsman charges a nonrefundable fee of 10 percent of the bail. How much does the defendant\'s family pay the bondsman?',
          answer: 2000,
          tolerance: 1,
          unit: 'dollars',
          hints: [
            'Ten percent means multiply by 0.10.',
            '20,000 × 0.10 = ?',
          ],
          solution: '10 percent of $20,000 is 0.10 × 20,000 = $2,000. That fee is kept by the bondsman whatever the case outcome.',
          after: 'Two thousand dollars, for being released. Hold that number in mind for the next point.',
        },
      },
      {
        say: 'Here is the debate. Critics say cash bail jails the poor. Defenders say money is a strong reason to return. Many places are experimenting.',
        board: {
          title: 'The bail debate',
          lines: [
            'Concern: two people, same charge, one jailed for lack of cash',
            'Defense of cash bail: a real stake in appearing',
            'Alternatives: risk assessments, reminders, supervision',
            'New Jersey largely ended cash bail in 2017',
          ],
        },
      },
      {
        check: {
          ask: 'A bondsman charged $1,000 on a $10,000 bail. The defendant came to every hearing and the case was dropped. What happens to the $1,000?',
          replies: ['It goes back to the defendant', 'The bondsman keeps it', 'It goes to the victim', 'The court refunds half'],
          right: 1,
          why: 'The fee is the bondsman\'s payment for taking the risk, and it is not refunded. That is why critics say bail bonds cost poor defendants even when they are innocent.',
        },
      },
      {
        say: 'Now the part where most cases end. A plea bargain is a deal. The defendant pleads guilty, and the prosecutor offers something in return.',
        board: {
          title: 'Three kinds of plea bargain',
          lines: [
            'Charge bargain: plead guilty to a lesser charge',
            'Count bargain: plead to some counts, others dropped',
            'Sentence bargain: an agreed or recommended sentence',
            'Often several of these together',
          ],
        },
      },
      { say: 'Why do roughly nine in ten convictions come from pleas? Courts are busy and trials are slow. A plea gives both sides certainty. A trial is a gamble.' },
      { say: 'A guilty plea is a waiver. He gives up his trial, jury, silence and the right to confront witnesses. A judge checks that he understands that.' },
      { say: 'Critics worry that innocent people may plead because the risk of trial is so high. Defenders point to fair deals and choice. Both views are real.' },
      { say: 'Come over to the table. A real plea offer is laid out, and I want you to read it as a defendant would.' },
      {
        lab: {
          title: 'Reading a plea offer',
          at: 0,
          intro: 'Come over to the demonstration table. This is a plea-offer card, the kind a prosecutor sends a defense lawyer. Read it and think it through.',
          steps: [
            {
              do: 'Read the plea offer',
              see: 'Charged with felony theft, maximum five years. Offer: plead guilty to misdemeanor theft, maximum one year, and the prosecutor recommends probation. If he is convicted at trial of the felony, up to five years.',
            },
            {
              do: 'Name the kind of bargain',
              ask: 'Which kind of plea bargain is this?',
              replies: ['A charge bargain: a lesser charge', 'A sentence bargain only', 'A grand jury hearing'],
              right: 0,
              why: 'He is offered a lesser charge, a misdemeanor in place of a felony. The recommendation of probation adds a sentence element too.',
            },
            {
              do: 'Count what he gives up',
              ask: 'Which right does he give up by pleading guilty?',
              replies: ['His right to a lawyer', 'His right to a jury trial', 'His right to appeal anything at all'],
              right: 1,
              why: 'A guilty plea waives the trial and everything that goes with it. He keeps his lawyer, and he keeps some rights of appeal, such as challenging the legality of the plea.',
            },
            {
              do: 'Watch the judge ask questions',
              see: 'The judge asks: "Has anyone threatened you? Do you understand the rights you are giving up? Are you pleading guilty because you are guilty?" He answers each question aloud, and the judge records it.',
            },
            {
              do: 'Ask why the judge asks',
              ask: 'Why must the judge ask those questions?',
              replies: ['To delay the case', 'To embarrass the defendant', 'To make sure the plea is knowing and voluntary'],
              right: 2,
              why: 'A plea is valid only if it is knowing, voluntary and intelligent. The record of the questions protects the defendant and the court.',
            },
          ],
          record: 'In your own words: what would you want to know before accepting a plea offer?',
          after: 'Good. A plea is a serious decision made in a short time, which is why a lawyer\'s advice matters so much.',
        },
      },
      {
        check: {
          ask: 'A defendant charged with five counts pleads guilty to two, and the prosecutor drops the other three. What is this?',
          replies: ['A sentence bargain', 'A grand jury deal', 'A count bargain', 'A bench trial'],
          right: 2,
          why: 'Dropping some counts in return for a plea to others is a count bargain. A charge bargain lowers the charge, and a sentence bargain sets or recommends a sentence.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do most criminal cases end in plea bargains instead of trials?',
          look: ['caseload', 'certainty', 'cost', 'risk'],
          model: 'Courts have more cases than they can try, and trials cost time and money. A plea gives both sides certainty and avoids the risk of losing at trial, so most cases are settled that way.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, the cases that do go to trial: the jury, the evidence, and the rules about what a jury may hear.' },
    ],
    recap: [
      'A charge needs probable cause. It is written as a complaint, an information or a grand jury indictment, which federal felonies need unless waived.',
      'Bail can be a promise, a bond, cash, a bondsman\'s loan or conditions, and the debate is about fairness to poor defendants.',
      'A bail bondsman\'s fee, often about 10 percent of the bail, is nonrefundable.',
      'Plea bargains are charge, count or sentence deals. A guilty plea waives the trial and must be knowing and voluntary.',
    ],
    words: [
      { term: 'indictment', means: 'a grand jury\'s formal charge, issued on a finding of probable cause' },
      { term: 'grand jury', means: 'a secret panel of citizens that decides if there is probable cause to charge' },
      { term: 'bail', means: 'release before trial, with a promise or money to make sure he returns' },
      { term: 'plea bargain', means: 'a deal in which a defendant pleads guilty in return for a concession' },
      { term: 'waiver', means: 'knowingly giving up a right' },
      { term: 'recognizance', means: 'release on a written promise to appear, with no money' },
    ],
    homework: {
      deed: 'Look up your county\'s bail policy',
      how: 'Search for your county court\'s "bail schedule" or pretrial release policy. Write down the bail amount for two misdemeanors and one felony. For one of them, compute a ten percent bondsman fee. Note whether your county uses a risk assessment instead of cash bail.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'cj202-3',
    title: 'Trials, juries and evidence',
    minutes: 14,
    goals: [
      'Put the steps of a jury trial in order',
      'Explain the burden of proof and the defendant\'s rights at trial',
      'Judge whether a piece of evidence is likely to be admitted',
    ],
    steps: [
      {
        say: 'The trial is the part of the system everyone pictures. But a trial is not a show. It is a set of rules for finding out what happened.',
        board: {
          title: 'CJ 202 · Lesson 3: The trial',
          lines: [
            'The jury, and how it is chosen',
            'The steps of a trial in order',
            'Burden of proof and the defendant\'s rights',
            'Evidence: what the jury may hear',
          ],
        },
      },
      { say: 'The Sixth Amendment gives a jury trial for serious crimes, where over six months in jail is possible. A defendant can waive it and let a judge decide.' },
      { say: 'A federal jury has twelve people, and some states use as few as six. For a serious crime, the verdict must be unanimous in federal and state court.' },
      {
        say: 'Choosing the jury is called voir dire. Lawyers and the judge question the pool and each side may remove people.',
        board: {
          title: 'Choosing a jury (voir dire)',
          lines: [
            'For cause: a juror who cannot be fair is removed',
            '  (no limit on how many)',
            'Peremptory: a limited number, no reason needed',
            'Not for race or sex (Batson, 1986; J.E.B., 1994)',
          ],
        },
      },
      {
        say: 'Now the trial in order. Learn this sequence cold. Each step has one job.',
        board: {
          title: 'A jury trial, in order',
          lines: [
            '1. Jury selection',
            '2. Opening statements: each side previews its case',
            '3. Prosecution\'s case, then the defense\'s (if any)',
            '4. Closing arguments, then the judge\'s instructions',
            '5. Deliberation and verdict',
          ],
        },
      },
      { say: 'Notice the order. The prosecution goes first because it has the burden. The defense case is optional. The defense may call no one at all.' },
      {
        check: {
          ask: 'The prosecution rests. The defense calls no witnesses and the defendant does not testify. What follows?',
          replies: ['He is found guilty automatically', 'The jury still must be convinced beyond a reasonable doubt', 'The judge must declare a mistrial', 'The trial restarts'],
          right: 1,
          why: 'The burden stays on the government. The defendant may stay silent, and jurors are told not to hold that against him.',
        },
      },
      {
        say: 'The burden of proof is the heart of it. The prosecution must prove every element of the crime beyond a reasonable doubt, the highest standard in law.',
        board: {
          title: 'Burden and rights at trial',
          lines: [
            'Presumed innocent until proven guilty',
            'Government must prove each element beyond a reasonable doubt',
            'Defendant may stay silent: no inference from it',
            'Right to confront and cross-examine witnesses',
          ],
        },
      },
      {
        say: 'Evidence comes in four forms. Witnesses speak. Physical items are shown. Documents and recordings are offered. Models and charts explain.',
        board: {
          title: 'Kinds of evidence',
          lines: [
            'Testimony: what witnesses say under oath',
            'Physical: the knife, the clothing, the print',
            'Documents and recordings: records, video',
            'Demonstrative: models, charts, diagrams',
            'Any kind can be direct (seen) or circumstantial (inferred)',
          ],
        },
      },
      { say: 'Circumstantial evidence is not weak by definition. A print on a window, a phone at the scene and stolen goods in his car can add up to a strong case.' },
      {
        say: 'Not everything is allowed in. Evidence must be relevant and reliable. One key rule is hearsay: a secondhand statement offered to prove its truth.',
        board: {
          title: 'The hearsay rule',
          lines: [
            'Hearsay: an out-of-court statement offered to prove it is true',
            'Generally not allowed: the speaker was not under oath',
            '  and cannot be cross-examined',
            'Many exceptions exist (records, excited utterances...)',
          ],
        },
      },
      {
        check: {
          ask: 'A witness says, "My neighbor told me she saw the defendant at the store." The prosecutor offers it to prove he was there. What is this?',
          replies: ['Direct evidence', 'Hearsay', 'Physical evidence', 'A closing argument'],
          right: 1,
          why: 'It is a secondhand statement offered for its truth, and the neighbor is not there to be cross-examined. The neighbor herself could testify instead.',
        },
      },
      { say: 'Two more rules. Illegally gotten evidence can be kept out. Under Brady v. Maryland, the prosecution must share evidence that helps the accused.' },
      { say: 'Cross-examination tests a witness: the other lawyer asks pointed questions to show mistakes or bias. It is called the engine of truth-finding.' },
      { say: 'Now let\'s practice the judge\'s job on real exhibits. Come to the evidence bench. Imani has four items for you to sort.' },
      {
        lab: {
          title: 'What may the jury see?',
          at: 2,
          intro: 'Come over to the evidence bench. Imani has four exhibits. As the judge, you decide which the jury is likely to be shown.',
          steps: [
            {
              do: 'Look at the four exhibits',
              see: 'A knife with a full log; a note: "My cousin heard he did it"; a scene photo signed and dated by Dale; a bag with no label and no log.',
            },
            {
              do: 'Pick the easy one',
              ask: 'Which item can the prosecutor most easily show is what it claims to be?',
              replies: ['The unlabeled bag', 'The signed photo, with Dale to testify', 'The note'],
              right: 1,
              why: 'Dale can say, "I took this, here is the scene as it looked." Showing that an item is what it claims to be is called authentication.',
            },
            {
              do: 'Rule on the cousin\'s note',
              ask: 'The prosecutor offers the cousin\'s note to prove the defendant did it. What is the likely ruling?',
              replies: ['Kept out: it is hearsay', 'Allowed: notes are always evidence', 'Allowed: it is physical evidence'],
              right: 0,
              why: 'The cousin heard it secondhand, and no one can cross-examine the person who first said it. It is likely hearsay, so the judge would exclude it.',
            },
            {
              do: 'Rule on the unlabeled bag',
              ask: 'The bag has no label and no log. What must the prosecutor do?',
              replies: ['Nothing, the jury may see it', 'Tie it to the case with a witness, or it may be excluded', 'Add a label now and sign it'],
              right: 1,
              why: 'Without a chain of custody, no one can say what the bag is. A witness who can identify and trace it may save it, or the judge may keep it out.',
            },
            {
              do: 'Ask who decides',
              see: 'Imani: "The judge rules before the jury hears it, often with the jury out of the room. The jury sees only what the judge allows, and that is how a trial stays fair."',
            },
          ],
          record: 'In your own words: why is a hearsay statement less reliable than a witness on the stand?',
          after: 'Good. The jury only sees what has passed the judge. That is a careful filter, not a trick.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does the prosecution, not the defense, carry the burden of proof?',
          look: ['government', 'power', 'innocent', 'prove'],
          model: 'The government has the power to accuse and punish, so it must prove its case. The accused is presumed innocent and does not need to prove anything, which guards against convicting someone on mere suspicion.',
        },
      },
      {
        check: {
          ask: 'A jury is split 11 to 1 after three days and cannot agree. What happens in a serious criminal case?',
          replies: ['The majority verdict stands', 'The defendant is acquitted', 'A hung jury, a mistrial, and the prosecutor may retry', 'The judge decides the verdict'],
          right: 2,
          why: 'Unanimity is required. If jurors cannot agree, it is a hung jury and a mistrial. The prosecutor can decide whether to try the case again.',
        },
      },
      { pause: PAUSE },
      { say: 'One more fact to hold. A not-guilty verdict is final: the government cannot try him again for the same offense. Next, what happens after a conviction.' },
    ],
    recap: [
      'A jury trial runs: selection, openings, the prosecution\'s case, the defense\'s case if any, closings, instructions and verdict.',
      'The prosecution must prove every element beyond a reasonable doubt, and the defendant may stay silent.',
      'Evidence must be relevant and reliable. Hearsay is generally excluded and an item needs authentication and a chain of custody.',
      'A jury must be unanimous for conviction in a serious case. A hung jury means a mistrial and a possible retrial.',
    ],
    words: [
      { term: 'voir dire', means: 'the questioning of potential jurors to choose a jury' },
      { term: 'peremptory challenge', means: 'removing a juror without giving a reason, in limited numbers' },
      { term: 'beyond a reasonable doubt', means: 'the standard of proof needed to convict' },
      { term: 'hearsay', means: 'a secondhand statement offered to prove it is true' },
      { term: 'circumstantial evidence', means: 'facts from which a conclusion is inferred' },
      { term: 'cross-examination', means: 'questioning of the other side\'s witness' },
      { term: 'hung jury', means: 'a jury unable to reach a unanimous verdict' },
    ],
    homework: {
      deed: 'Read your state\'s "reasonable doubt" jury instruction',
      how: 'Search for your state\'s pattern criminal jury instructions, or the federal Judicial Center\'s, and find the instruction defining "reasonable doubt." Read it twice, then write it in your own words in three sentences. Note one thing the instruction says a reasonable doubt is not.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'cj202-4',
    title: 'Sentencing and appeals',
    minutes: 14,
    goals: [
      'Compare the main sentencing options and structures',
      'Tell aggravating from mitigating factors and concurrent from consecutive terms',
      'Explain what an appeal can and cannot do',
    ],
    steps: [
      {
        say: 'After a plea or a guilty verdict, the case is not over. Sentencing is where punishment is chosen, and appeals are where a mistake can be caught.',
        board: {
          title: 'CJ 202 · Lesson 4: Sentencing and appeals',
          lines: [
            'How a sentence is chosen',
            'The options and the structures',
            'Aggravating and mitigating factors',
            'Appeals: what they can and cannot do',
          ],
        },
      },
      { say: 'Sentencing usually comes some weeks after a conviction. Meanwhile a probation officer writes a presentence report on the person and the crime.' },
      { say: 'It covers the offense, the defendant\'s history, work and family, and the harm to the victim. In most places the judge sets the sentence, not the jury.' },
      {
        say: 'The judge has a menu of options, often more than one at once. The right choice depends on the crime, the person and the law.',
        board: {
          title: 'Sentencing options',
          lines: [
            'Fine and restitution (paying the victim back)',
            'Probation, with conditions and supervision',
            'Community service, treatment, or a diversion program',
            'Jail (short) or prison (long)',
            'Death penalty: gravest murders, where the law allows',
          ],
        },
      },
      { say: 'Why we punish at all, to deter, to restrain, to reform or to answer wrongdoing, is a subject for CJ 203. Here we study how the choice gets made.' },
      {
        say: 'States and the federal system organize sentencing differently. Four terms will carry you through most of the arguments.',
        board: {
          title: 'How sentencing is structured',
          lines: [
            'Indeterminate: a range, release decided later',
            'Determinate: a fixed term set at sentencing',
            'Mandatory minimum: the judge cannot go below it',
            'Guidelines: a grid of offense and record suggests a range',
          ],
        },
      },
      { say: 'Federal sentencing guidelines became advisory in 2005, in United States v. Booker. A judge must consider them, but may go above or below with reasons.' },
      {
        say: 'Judges weigh facts that push a sentence up or down. Learn the two words, because they are on every sentencing hearing.',
        board: {
          title: 'Aggravating and mitigating',
          lines: [
            'Aggravating: makes the crime worse or the person riskier',
            '  weapon, serious injury, vulnerable victim, long record',
            'Mitigating: calls for less',
            '  no record, minor role, remorse, cooperation, treatment need',
          ],
        },
      },
      {
        check: {
          ask: 'At sentencing, a judge learns the defendant has no prior record and played a minor role in the crime. Which word fits those facts?',
          replies: ['Mitigating', 'Aggravating', 'Hearsay', 'Consecutive'],
          right: 0,
          why: 'Facts that argue for a lighter sentence are mitigating. A weapon or a long record would be aggravating.',
        },
      },
      { say: 'Before the sentence, the defendant may speak, called allocution, and a victim may describe the harm. Then the judge decides and gives reasons.' },
      {
        say: 'One more rule is about arithmetic. When a person is sentenced on several counts, the judge decides whether the terms are stacked or overlap.',
        board: {
          title: 'Concurrent or consecutive',
          lines: [
            'Concurrent: served at the same time; the longest governs',
            'Consecutive: served one after another; they add',
            'Example: 5 years and 3 years',
            'Concurrent = 5 years total. Consecutive = 8 years total',
          ],
        },
      },
      {
        solve: {
          title: 'Stacking and overlapping terms',
          prompt: 'A judge sentences a defendant on three counts: Count A, 5 years; Count B, 3 years, consecutive to A; Count C, 6 years, concurrent with both A and B. How many years in total?',
          answer: 8,
          tolerance: 0,
          unit: 'years',
          hints: [
            'Consecutive terms add. Which two counts are stacked?',
            'A + B = 8 years. Count C runs at the same time as both, and 6 is less than 8, so it adds nothing.',
          ],
          solution: 'A and B are consecutive, so 5 + 3 = 8 years. C is concurrent with both and runs inside those 8 years, so it adds none. Total: 8 years.',
          after: 'The same three sentences could have been 14 years or 6, depending on one word from the judge.',
        },
      },
      {
        check: {
          ask: 'A defendant gets two sentences of 2 years each, to run concurrently. How long is he in custody for both?',
          replies: ['4 years', '1 year', '2 years', '3 years'],
          right: 2,
          why: 'Concurrent terms run at the same time, so the total is the longest one, 2 years. Consecutive terms would add to 4.',
        },
      },
      {
        say: 'Now appeals. An appeal is not a second trial. The court reads the record and decides if the trial made a legal error. No jury, no new witnesses.',
        board: {
          title: 'What an appeal reviews',
          lines: [
            'Usually only the convicted defendant appeals',
            'No new trial: the court reads the written record',
            'Errors of law: evidence, jury instructions, rights',
            'Outcome: affirm, reverse, or send back (remand)',
          ],
        },
      },
      { say: 'A harmless error does not undo a case. A conviction is reversed only if the error could have changed the result. Bad-lawyer claims follow Strickland.' },
      { say: 'There are further reviews, like habeas corpus, and the U.S. Supreme Court takes only a small fraction of the cases people ask it to hear.' },
      {
        check: {
          ask: 'A convicted defendant appeals, saying the judge wrongly let the jury hear a witness. What will the appeals court do?',
          replies: ['Call the witness back and retry the case', 'Read the record and decide if the ruling was a legal error', 'Ask a new jury to decide', 'Reduce the sentence automatically'],
          right: 1,
          why: 'Appeals review the existing record for errors of law. There is no new jury, and an error must usually be harmful, not harmless, to change the result.',
        },
      },
      { say: 'Let\'s sentence a case together. Come over to the demonstration table, where the sentencing sheet is laid out. You are the judge\'s clerk.' },
      {
        lab: {
          title: 'Sorting a sentencing sheet',
          at: 0,
          intro: 'Come over to the demonstration table. A sentencing sheet is out. You are the judge\'s clerk, sorting what the judge must weigh.',
          steps: [
            {
              do: 'Read the sheet',
              see: 'Convicted of burglary of an empty home after a guilty plea. No prior convictions. He gave a full statement and apologized to the owner. The owner lost goods and repairs worth $2,400.',
            },
            {
              do: 'Find the mitigating fact',
              ask: 'Which fact on the sheet is mitigating?',
              replies: ['He burgled a home', 'He has no prior convictions', 'The owner lost $2,400'],
              right: 1,
              why: 'A clean record argues for less punishment, so it is mitigating. The burglary and the loss are the offense itself.',
            },
            {
              do: 'Understand the loss',
              ask: 'What would restitution mean here?',
              replies: ['A fine paid to the state', 'A prison term', 'Paying the owner back for the loss'],
              right: 2,
              why: 'Restitution is money the offender is ordered to pay the victim for the loss. It differs from a fine, which goes to the government.',
            },
            {
              do: 'Pick an option to weigh',
              ask: 'Which sentence might a judge consider instead of prison for this person?',
              replies: ['Probation with restitution and conditions', 'The death penalty', 'No sentence is lawful'],
              right: 0,
              why: 'For a first-time, nonviolent offense, probation with restitution is a common option. The judge weighs the law, the facts and the person.',
            },
            {
              do: 'Watch the judge give reasons',
              see: 'The judge states the sentence and her reasons for the record: the clean record, the apology, the loss. Those reasons are what an appeals court would read if the sentence were challenged.',
            },
          ],
          record: 'In your own words: which fact would weigh most with you if you were the judge, and why?',
          after: 'Good. A sentence is a judgment, and the judge must explain it so it can be checked.',
        },
      },
      {
        note: {
          prompt: 'In your own words: which is harder, deciding guilt or deciding a sentence, and why?',
          example: 'Guilt is a yes or no, but a sentence weighs many facts and no answer is perfect.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the courts: the people, the plea, the trial and the sentence. Corrections picks up from here, in CJ 203.' },
    ],
    recap: [
      'Sentencing options run from fines and restitution through probation and treatment to jail, prison and, for the gravest murders, death.',
      'Structures include indeterminate and determinate terms, mandatory minimums and guidelines, advisory in the federal system since 2005.',
      'Aggravating facts push a sentence up and mitigating facts pull it down. Concurrent terms overlap and consecutive terms add.',
      'An appeal reviews the record for legal errors, not a second trial, and may affirm, reverse or remand.',
    ],
    words: [
      { term: 'presentence report', means: 'a probation officer\'s report on the offender and the crime, written for the judge' },
      { term: 'mandatory minimum', means: 'a lowest sentence the law requires, which the judge cannot go beneath' },
      { term: 'aggravating factor', means: 'a fact that makes a crime worse and may raise the sentence' },
      { term: 'mitigating factor', means: 'a fact that calls for a lighter sentence' },
      { term: 'concurrent sentences', means: 'terms served at the same time' },
      { term: 'consecutive sentences', means: 'terms served one after another, which add' },
      { term: 'appeal', means: 'a request that a higher court review a trial for legal error' },
      { term: 'remand', means: 'sending a case back to the lower court for more action' },
    ],
    homework: {
      deed: 'Sort a real sentencing story into its factors',
      how: 'Find a news story or court record of a recent sentencing. List its aggravating factors and its mitigating factors, say whether the terms were concurrent or consecutive, and note whether the sentence was a plea deal. Write four sentences on whether you think it was proportionate, and why.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A person is charged with a federal crime, counterfeiting U.S. currency. In which system is the case brought?',
    replies: ['The federal courts', 'A state trial court only', 'A county traffic court', 'Any court the defendant chooses'],
    right: 0,
    why: 'A crime against federal law is tried in the federal system. Most other crimes are state crimes tried in state courts.',
  },
  {
    ask: 'At a jury trial, who decides whether the defendant actually committed the crime?',
    replies: ['The judge', 'The bailiff', 'The prosecutor', 'The jury'],
    right: 3,
    why: 'The jury finds the facts. The judge decides legal questions, such as what evidence is allowed and what the jury is told.',
  },
  {
    ask: 'A grand jury votes to indict a man. What has it found?',
    replies: ['That he is guilty', 'That there is probable cause to charge him', 'That his bail should be raised', 'That the trial may be skipped'],
    right: 1,
    why: 'An indictment is a probable-cause finding that allows a charge. Guilt is decided later at a trial, under a much higher standard.',
  },
  {
    ask: 'A bondsman posts $15,000 bail for a $1,500 nonrefundable fee. The defendant makes every court date. What happens to the fee?',
    replies: ['It is refunded in full', 'It is split with the court', 'The bondsman keeps it', 'It goes to the victim'],
    right: 2,
    why: 'The fee, often about 10 percent, pays the bondsman for the risk. It is not refunded, which is one reason bail bonds are controversial.',
  },
  {
    ask: 'A defendant is charged with a felony, and the prosecutor offers a plea to a misdemeanor instead. What kind of plea bargain is this?',
    replies: ['A count bargain', 'A bail bargain', 'A sentence bargain only', 'A charge bargain'],
    right: 3,
    why: 'Trading a lesser charge for a guilty plea is a charge bargain. A count bargain drops counts, and a sentence bargain sets or recommends a sentence.',
  },
  {
    ask: 'Why does a judge ask a defendant questions before accepting a guilty plea?',
    replies: ['To confirm the plea is knowing and voluntary', 'To help the prosecutor prepare for trial', 'To decide guilt', 'To save the jury time'],
    right: 0,
    why: 'A guilty plea waives major rights, so the court makes a record that the defendant understands and chooses freely. Otherwise the plea could be challenged.',
  },
  {
    ask: 'A witness testifies, "My friend told me she saw the defendant run from the house," offered to prove the defendant ran. How will the judge likely rule?',
    replies: ['Allowed as physical evidence', 'Excluded as hearsay', 'Allowed because it is circumstantial', 'Allowed because the witness is under oath'],
    right: 1,
    why: 'It is a secondhand statement offered for its truth, and the friend cannot be cross-examined. The friend can testify in person instead.',
  },
  {
    ask: 'The prosecution rests and the defense presents nothing. Which statement is correct?',
    replies: ['The defendant loses', 'The judge must decide guilt', 'The jury must still find guilt beyond a reasonable doubt', 'The trial must be repeated'],
    right: 2,
    why: 'The government keeps the burden, and the defendant may stay silent or present no case. No inference of guilt may be drawn from that.',
  },
  {
    ask: 'A defendant is sentenced to 4 years on Count 1 and 2 years on Count 2, to run consecutively. How long is the total?',
    replies: ['6 years', '2 years', '4 years', '8 years'],
    right: 0,
    why: 'Consecutive sentences are served one after another, so they add: 4 plus 2 equals 6. Concurrent would be 4, the longer of the two.',
  },
  {
    ask: 'A convicted defendant appeals, arguing the judge gave the jury a wrong instruction. What will the appeals court do?',
    replies: ['Hold a new trial with a new jury', 'Hear the witnesses again', 'Review the record to see if there was a harmful legal error', 'Decide whether he is guilty or not'],
    right: 2,
    why: 'Appeals courts review the existing record for legal errors. They do not rehear witnesses, and an error must usually have mattered to the result.',
  },
];
