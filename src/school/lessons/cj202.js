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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'cj202-5',
    title: 'Charges and bail: working fresh cases',
    minutes: 13,
    goals: [
      'Read a charge for its level, counts and maximum penalty',
      'Match a set of facts to the charge that fits',
      'Pick the least restrictive release that still protects the court and the public',
    ],
    steps: [
      {
        say: "Unit two is practice. Unit one gave you the map. Now you work fresh cases the way a new clerk or paralegal must: read it, decide, and check yourself.",
        board: {
          title: 'CJ 202 · Lesson 5: Charges and bail',
          lines: [
            'Unit 2: you do the work now',
            'Read a charge: level, counts, maximum',
            'Match facts to the charge',
            'Choose the least restrictive release',
          ],
        },
      },
      {
        say: "Always start by reading the charge slowly. Four facts come off it, and every later decision depends on them.",
        board: {
          title: 'Reading a charge',
          lines: [
            'The law broken (the statute) and the date and place',
            'The level: felony or misdemeanor',
            'The counts: one count for each separate offense',
            'The maximum penalty for each count',
          ],
        },
      },
      { say: "In federal law a felony is punishable by more than a year, and most states draw the same line. A misdemeanor is up to a year, usually in a local jail." },
      { say: "One night can produce many counts. A man who breaks in and takes a laptop may face one count for each act, if the law sees them as separate." },
      {
        say: "Then test the charge against the facts. It fits only if the facts show every piece of the offense. Definitions differ by state, so check your own.",
        board: {
          title: 'Three look-alike property crimes',
          lines: [
            'Theft: taking property that is not yours, to keep it',
            'Robbery: theft by force or the threat of force',
            'Burglary: unlawful entry to commit a crime inside',
            'Missing force? Then it is not robbery',
          ],
        },
      },
      {
        check: {
          ask: "A man lifts a wallet from an unattended bag at a cafe table and walks off. No one touches him. Which charge fits best?",
          replies: ['Robbery', 'Assault', 'Theft', 'Arson'],
          right: 2,
          why: "He took property that was not his, with no force or threat. That is theft. Robbery needs force or a threat, and nothing here was aimed at a person.",
        },
      },
      {
        say: "Now bail. The judge is not asking whether he did it. Two questions only: will he come back, and is anyone in danger if he is free?",
        board: {
          title: 'What a bail judge weighs',
          lines: [
            'Flight risk: ties to the area, job, past missed court dates',
            'Danger: the charge, the victim, any history of violence',
            'Record: past convictions and any pending cases',
            'Then the least restrictive release that works',
          ],
        },
      },
      { say: "Many counties post a bail schedule, a table of set amounts by offense. A judge can go above or below it with reasons, but it is the starting point." },
      {
        solve: {
          title: 'A county bail schedule',
          prompt: "A county schedule sets bail at $10,000 for a felony count and $2,500 for each misdemeanor count, and this county adds them. A man is charged with 1 felony and 2 misdemeanors. What is the total bail?",
          answer: 15000,
          tolerance: 1,
          unit: 'dollars',
          hints: [
            'Find the misdemeanor total first: two counts at $2,500.',
            '$5,000 for the misdemeanors, plus the felony.',
          ],
          solution: "Two misdemeanors: 2 × $2,500 = $5,000. Add the felony: $10,000 + $5,000 = $15,000. Not every county adds counts; read your own schedule.",
          after: "Fifteen thousand. At a ten percent bondsman's fee his family would owe $1,500 and never get it back.",
        },
      },
      { say: "Release is a ladder, and the judge picks the lowest rung that works: a promise to appear, check-ins, a no-contact order, then money, then detention." },
      { say: "Missing court is serious. The court issues an arrest warrant, and posted money can be forfeited, meaning the court keeps it. Reminders cut no-shows." },
      { say: "Let's practice on three defendants. Come to the demonstration table. The bail sheets are laid out, and you choose the lowest rung that is safe." },
      {
        lab: {
          title: 'Three bail sheets',
          at: 0,
          intro: "Come to the demonstration table. Three bail sheets lie side by side, one defendant each. For each, choose the least restrictive release that works.",
          steps: [
            {
              do: 'Read sheet A',
              see: "A, 34: charged with shoplifting, a first offense. Lives with his family in town for twenty years, steady job, no missed court dates.",
            },
            {
              do: 'Decide for A',
              ask: 'Which release fits A best?',
              replies: ['Release on his own promise to appear', 'Detention with no release', 'Cash bail of $50,000'],
              right: 0,
              why: "Strong ties, a minor charge and no history of missing court. A written promise to appear is enough, and anything more would punish him before trial.",
            },
            {
              do: 'Read sheet B',
              see: "B, 29: charged with assaulting a former partner. A protective order was already in place. Lives nearby, steady job, one earlier violation of an order.",
            },
            {
              do: 'Decide for B',
              ask: 'What matters most on sheet B?',
              replies: ['Whether he will leave the country', "The danger to the victim, so conditions such as no contact and monitoring", 'How much money his family has'],
              right: 1,
              why: "B's risk is danger, not flight. The tools that fit are conditions that protect the victim, and in a serious case a hearing on holding him without release.",
            },
            {
              do: 'Read sheet C',
              see: "C, 41: charged with a major felony. Two earlier missed court dates, no local ties, no job, and an airline ticket to another country dated next week.",
            },
            {
              do: 'Decide for C',
              ask: 'What does sheet C show?',
              replies: ['A low risk, so a promise to appear is enough', 'A strong flight risk, so money, strict supervision or detention is on the table', 'That the charge must be dropped'],
              right: 1,
              why: "Missed dates, no ties and a ticket abroad all point to flight. A judge may set money, require strict supervision, or hold him after a hearing.",
            },
          ],
          record: 'In your own words: why did A and C get different answers on the same question?',
          after: "Good. The same question, will he come back and is anyone in danger, gives different answers because the facts differ.",
        },
      },
      {
        say: "Before you hand in any recommendation, check it against the four mistakes people really make.",
        board: {
          title: 'Four mistakes to catch',
          lines: [
            'Using bail as punishment, to teach him a lesson',
            'Treating the arrest charge as the final charge',
            'Adding counts when the schedule does not add them',
            'Forgetting he is presumed innocent',
          ],
        },
      },
      {
        check: {
          ask: "A judge raises bail 'to teach the defendant a lesson' about his attitude. What is wrong with that?",
          replies: ['Nothing, judges may set any amount', 'Bail is for appearance and safety, not punishment before trial', 'Bail may never be raised', 'Only a jury may set bail'],
          right: 1,
          why: "Bail has two purposes: making him come back and protecting people. Punishing someone who is presumed innocent is not one of them, and the Eighth Amendment bans excessive bail.",
        },
      },
      {
        note: {
          prompt: 'Write the three questions you would ask about any defendant before suggesting how he should be released.',
          example: 'Does he have ties here? Is anyone in danger from him? Has he ever missed court?',
        },
      },
      { pause: PAUSE },
      { say: "Next time the question gets heavier: a plea offer is on the table, and you have to weigh what he gives up against what he gets." },
    ],
    recap: [
      'Read a charge for its statute, its level, its counts and the maximum for each count.',
      'A charge fits only if the facts show every part of the offense; theft without force is not robbery.',
      'Bail asks two questions, will he return and is anyone in danger, and the judge picks the lowest rung that works.',
      'Check for the usual mistakes: bail as punishment, wrong totals, and forgetting the presumption of innocence.',
    ],
    words: [
      { term: 'felony', means: 'a serious crime, usually punishable by more than a year in prison' },
      { term: 'misdemeanor', means: 'a lesser crime, usually punishable by up to a year in jail' },
      { term: 'count', means: 'one separate offense listed in a charging document' },
      { term: 'bail schedule', means: 'a posted table of standard bail amounts by offense' },
      { term: 'flight risk', means: 'the chance a defendant will not return to court' },
      { term: 'forfeit', means: 'to lose posted bail money because the defendant missed court' },
    ],
    homework: {
      deed: 'Read a real federal criminal docket and list its counts',
      how: '1. Go to the free CourtListener site and search for a federal criminal case that interests you.\n2. Open its docket, the list of everything filed.\n3. Find the indictment and write down the statute, the level and the count of each charge.\n4. Find the bail or release order and note the conditions.\n5. Save your notes as one page titled with the case name.',
      link: 'https://www.courtlistener.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'cj202-6',
    title: 'Plea offers: weighing the risk',
    minutes: 13,
    goals: [
      'Work out a defendant\'s maximum exposure from the counts',
      'Name the costs of a plea beyond the sentence',
      'Compare two offers fairly and find the question still unanswered',
    ],
    steps: [
      {
        say: "Plea offers decide most cases, so today you practice reading one the way a defense paralegal does when she prepares the client's decision sheet.",
        board: {
          title: 'CJ 202 · Lesson 6: Weighing a plea offer',
          lines: [
            'Exposure: the most he could get',
            'What the offer actually promises',
            'Costs beyond the sentence',
            'Who decides',
          ],
        },
      },
      {
        say: "Start with exposure, the worst case if he is convicted of everything. Add the counts if they stack. If they overlap, take the longest.",
        board: {
          title: 'Exposure math',
          lines: [
            'List the maximum for each count',
            'Consecutive (stacked): add them',
            'Concurrent (together): the longest one counts',
            'Compare with what the offer would give him',
          ],
        },
      },
      {
        solve: {
          title: 'Maximum exposure',
          prompt: "A defendant faces three counts with maximums of 4 years, 2 years and 1 year. If a judge ran every count consecutively, what is the most he could serve, in months?",
          answer: 84,
          tolerance: 0.5,
          unit: 'months',
          hints: [
            'Stacked means add: 4 + 2 + 1 years.',
            'Seven years, times twelve months.',
          ],
          solution: "4 + 2 + 1 = 7 years. 7 × 12 = 84 months. That is the ceiling, not a prediction. Most sentences land well below the maximum.",
          after: "Eighty-four months is the ceiling. Now look at what the prosecutor offers against that ceiling.",
        },
      },
      { say: "Now read the offer's words closely. Is the sentence agreed, or only recommended? A recommendation does not always bind the judge, so ask which it is." },
      { say: "Next the costs outside the sentence. These are called collateral consequences, and a sentence of probation can still carry them." },
      {
        say: "A good decision sheet lists them even when no one mentions them at the plea hearing.",
        board: {
          title: 'Collateral consequences',
          lines: [
            'Immigration: a plea can lead to deportation',
            'Jobs and professional licenses',
            'Housing and student aid',
            'Voting and firearm rights (rules vary by state)',
          ],
        },
      },
      {
        check: {
          ask: "A client who is not a U.S. citizen is offered a plea to a charge that sounds minor. What must his lawyer check before he accepts?",
          replies: ['Only the length of the sentence', 'Whether the conviction could lead to deportation', 'Whether the plea is cheaper than bail', 'Nothing, because only judges decide that'],
          right: 1,
          why: "In Padilla v. Kentucky (2010) the Court held that defense lawyers must advise about deportation risk. A short sentence can still end a person's right to stay.",
        },
      },
      {
        say: "Four decisions belong to the client, not the lawyer. The lawyer advises, and the client chooses.",
        board: {
          title: 'The client decides',
          lines: [
            'Whether to plead guilty or go to trial',
            'Whether to have a jury or a judge decide',
            'Whether to testify',
            'Whether to appeal',
          ],
        },
      },
      { say: "Offers expire. A lawyer must pass every formal offer on to the client, and the Supreme Court said so in Missouri v. Frye in 2012." },
      { say: "Trust the paper over the phone call. If a prosecutor offers something out loud, ask for it in writing, and note the date and time it was made." },
      { say: "Why do people who lose at trial often get more? In federal sentencing, accepting responsibility lowers the guideline range. How far differs by court." },
      { say: "Time to compare two offers. Come to the demonstration table, where the plea-offer cards for one defendant are laid out." },
      {
        lab: {
          title: 'Two offers for one defendant',
          at: 0,
          intro: "Come to the demonstration table. Two plea-offer cards lie there for the same defendant. Compare them as his lawyer's paralegal would.",
          steps: [
            {
              do: 'Read the first offer',
              see: "He is charged with felony vehicle theft, maximum five years. First offer: plead to misdemeanor unauthorized use, 18 months of probation and $3,000 restitution. Offer open two weeks.",
            },
            {
              do: 'Price the first offer',
              ask: 'What is the biggest difference between this offer and a felony conviction?',
              replies: ['It carries no consequences at all', 'A misdemeanor, with probation instead of prison', 'The case moves to federal court'],
              right: 1,
              why: "A misdemeanor carries a lower ceiling and far fewer collateral consequences than a felony, and probation means he stays in the community.",
            },
            {
              do: 'Read the second offer',
              see: "Two months later the judge denied a motion to throw out the key evidence. The new offer: plead to the felony, two years in prison. The first offer is withdrawn.",
            },
            {
              do: 'Explain the change',
              ask: 'Why did the offer get worse?',
              replies: ["The prosecutor's case grew stronger when the evidence stayed in", 'Prosecutors punish defendants who file motions', 'The law changed'],
              right: 0,
              why: "Offers follow the strength of the case. When the judge kept the evidence in, the prosecutor's risk at trial fell, so the price of a plea rose.",
            },
            {
              do: 'Find the unanswered question',
              ask: 'What is the most important thing still missing from the second card?',
              replies: ['The defendant\'s hobbies', 'Whether the two years is agreed or only recommended', 'The prosecutor\'s name'],
              right: 1,
              why: "If the term is only recommended, the judge may give more. A good decision sheet always says whether the sentence is promised.",
            },
          ],
          record: 'In your own words: what would you tell a friend to ask before accepting a plea offer?',
          after: "That is the work. The lawyer advises and the client decides, and your job is a sheet that shows the choice clearly.",
        },
      },
      {
        say: "Last, check any decision sheet against these. Each one has sent real people into a bad plea.",
        board: {
          title: 'Mistakes to catch',
          lines: [
            'Judging by the maximum alone, not the likely outcome',
            'Missing the collateral consequences',
            'Missing the offer\'s deadline',
            'Not asking whether the judge is bound',
          ],
        },
      },
      {
        check: {
          ask: "A lawyer says, 'Take the deal. The most you can get at trial is five years, so nothing is really lost.' What is wrong?",
          replies: ['Nothing, because the maximum is what a person always gets', 'It ignores likely outcomes and collateral consequences', 'The lawyer must never give advice', 'A client may not take a plea at all'],
          right: 1,
          why: "The maximum is a ceiling. A sound decision weighs the likely sentence, the strength of the case and the costs beyond prison, such as immigration and jobs.",
        },
      },
      {
        note: {
          prompt: 'Write the questions you would ask a lawyer before accepting any plea offer. Aim for four.',
          example: 'Is the sentence agreed? What else follows from the conviction? When does the offer end?',
        },
      },
      { pause: PAUSE },
      { say: "Next we move to the courtroom. You will practice sorting objections and what the jury gets to hear." },
    ],
    recap: [
      'Exposure is the ceiling: add the counts if they stack, take the longest if they overlap.',
      'A plea has costs beyond the sentence, such as immigration, jobs, housing and licenses, and a lawyer must check them.',
      'The client decides whether to plead, have a jury, testify and appeal; the lawyer advises.',
      'Compare offers by likely outcome, not only by the maximum, and ask whether the sentence is promised.',
    ],
    words: [
      { term: 'exposure', means: 'the most punishment a defendant could receive if convicted' },
      { term: 'consecutive', means: 'served one after another, so the terms add up' },
      { term: 'collateral consequence', means: 'a legal cost of a conviction that is not part of the sentence' },
      { term: 'restitution', means: 'money a defendant pays to repay a victim\'s loss' },
      { term: 'acceptance of responsibility', means: 'a federal guideline reduction for admitting guilt' },
    ],
    homework: {
      deed: 'Make a one-page chart of your state\'s maximum penalties by offense level',
      how: '1. Find your state\'s criminal code on your legislature\'s free website, or search for your state\'s sentencing commission.\n2. Write down each felony class and each misdemeanor class.\n3. Beside each, list the maximum prison or jail term and the maximum fine.\n4. Add two example offenses to each class.\n5. Save it as one page and label it with the state and the date you looked.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'cj202-7',
    title: 'Trial practice: objections and what comes in',
    minutes: 13,
    goals: [
      'Name the common objections and when each applies',
      'Decide whether a statement is hearsay',
      'Spot a gap in a chain of custody',
    ],
    steps: [
      {
        say: "Trials move fast. A lawyer has a second or two to object, so the objections have to be second nature. Today you practice sorting them.",
        board: {
          title: 'CJ 202 · Lesson 7: Objections and evidence',
          lines: [
            'The common objections',
            'Hearsay: sort it quickly',
            'Past conduct and propensity',
            'Chain of custody',
          ],
        },
      },
      {
        say: "An objection is a short legal protest, made before the witness answers. The judge says 'sustained' if she agrees or 'overruled' if she does not.",
        board: {
          title: 'The common objections',
          lines: [
            'Relevance: it does not help decide the case',
            'Hearsay: a secondhand statement offered as true',
            'Leading: the question suggests its own answer',
            'Speculation: the witness is guessing',
            'Asked and answered: the same question again',
          ],
        },
      },
      { say: "A leading question puts the answer in the witness's mouth: 'You saw him run, didn't you?' It is fine on cross-examination, usually not on direct." },
      { say: "Relevance is the broadest objection. Evidence is relevant if it makes an important fact more or less likely. A car's color is not, usually." },
      {
        check: {
          ask: "On direct examination the prosecutor asks his own witness, 'You saw the defendant take the bag, correct?' What is the objection?",
          replies: ['Hearsay', 'Relevance', 'Leading', 'Asked and answered'],
          right: 2,
          why: "The question suggests the answer, so it is leading. A proper direct question is open: 'What did you see?'",
        },
      },
      {
        say: "Hearsay is the one people mix up. Run three quick questions on any statement, in this order, and you will usually get it right.",
        board: {
          title: 'Is it hearsay? Three questions',
          lines: [
            'Was it said outside this courtroom?',
            'Is it offered to prove what it says is true?',
            'If both, it is hearsay unless an exception applies',
            'Not hearsay: another purpose, or his own words against him',
          ],
        },
      },
      { say: "A witness says, 'Dale told me the door was open,' to prove it was open: hearsay. The defendant's own words, offered by the state, are not." },
      { say: "There are many exceptions. A cry made in the excitement of a startling event, or an ordinary business record kept in the course of work, can come in." },
      {
        say: "Another trap is past conduct. A jury may not convict a man because he seems like the type. Past acts cannot just show he tends to do such things.",
        board: {
          title: 'Not allowed: proving he is the type',
          lines: [
            'Past acts cannot show he acted the same way again',
            'They can show motive, identity, a plan or no mistake',
            'The judge weighs the unfair prejudice',
          ],
        },
      },
      {
        check: {
          ask: "To prove a defendant is violent, a prosecutor offers his old assault conviction. The defense objects. How will the judge most likely rule?",
          replies: ['Sustained, because it is offered only to show he is the type', 'Overruled, because past conduct is always allowed', 'Overruled, because it is hearsay', 'Sustained, because the conviction is public'],
          right: 0,
          why: "Using a past act only to suggest he acts that way again is the forbidden use. The same conviction could come in for another purpose, such as showing a plan.",
        },
      },
      { say: "Physical evidence needs a trail. The knife in court must be shown to be the knife from the scene, unchanged. That trail is called a chain of custody." },
      { say: "Evidence must also be authentic. The lawyer offering an item has a witness identify it first. The judge decides if that foundation is enough." },
      {
        solve: {
          title: 'The gap in the log',
          prompt: "A bag was sealed at the scene at 2:10 p.m. The evidence room's log first records it at 6:40 p.m., with no entry between. How many minutes are unaccounted for?",
          answer: 270,
          tolerance: 0.5,
          unit: 'minutes',
          hints: [
            'From 2:10 to 6:10 is four hours.',
            'Four hours is 240 minutes. Add the last 30.',
          ],
          solution: "2:10 to 6:40 is 4 hours 30 minutes. 4 × 60 + 30 = 270 minutes. A defense lawyer will ask where it was and who touched it.",
          after: "Two hundred seventy minutes. That is exactly the question a defense lawyer asks about the bag.",
        },
      },
      { say: "Come to the evidence bench, where Imani keeps the log. You will judge three exhibits as a judge would." },
      {
        lab: {
          title: 'Three exhibits at the bench',
          at: 2,
          intro: "Come to the evidence bench. Imani has three exhibits laid out with their logs. Decide which ones the jury is likely to see.",
          steps: [
            {
              do: 'Check the sealed bag',
              see: "Bag 1 is sealed and signed by Dale at the scene. Its log shows every handoff, with names, dates and times, and no gaps.",
            },
            {
              do: 'Judge bag 1',
              ask: 'How strong is the foundation for bag 1?',
              replies: ['Strong, since the log accounts for every handoff', 'Weak, since evidence needs no log', 'Impossible to tell'],
              right: 0,
              why: "An unbroken log lets a witness say the item is what it appears to be and has not been changed. That is the foundation for admitting it.",
            },
            {
              do: 'Check the loose item',
              see: "Item 2 sits in an unlabeled bag with no seal. Imani says it was found in a drawer, and no one knows who put it there.",
            },
            {
              do: 'Judge item 2',
              ask: 'What will a defense lawyer say about item 2?',
              replies: ['It cannot be tied to the scene, so object to its admission', 'Nothing, because every item is admitted', 'That it is better evidence than bag 1'],
              right: 0,
              why: "With no seal and no custody record, the prosecutor cannot show where it came from. The objection is that it is not authenticated.",
            },
            {
              do: 'Check the photograph',
              see: "Exhibit 3 is a photograph of the scene. Dale took it and will testify that it shows the room as he found it.",
            },
            {
              do: 'Judge the photograph',
              ask: 'Who can authenticate the photograph?',
              replies: ['Dale, who took it, or any witness who knows the scene', 'Only the judge', 'Only the defendant'],
              right: 0,
              why: "Anyone who knows the thing can say it is what it claims to be. A photograph needs a witness who says it fairly shows the scene.",
            },
          ],
          record: 'In your own words: why does a missing log entry matter even if nobody touched the item?',
          after: "That is the foundation fight. Chain of custody is boring paperwork that decides real cases.",
        },
      },
      {
        say: "One more reason objections matter. A lawyer who does not object at trial usually cannot complain about it on appeal. The issue is waived.",
        board: {
          title: 'Why objecting matters',
          lines: [
            'No objection: usually waived, except for plain error',
            'If the judge sustains, a lawyer may make an offer of proof',
            'A clear record is what appeals courts read',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: why does the hearsay rule exist, and what does cross-examination have to do with it?',
          look: ['oath', 'cross-examine', 'secondhand', 'reliable'],
          model: "A secondhand statement was not made under oath in court and the speaker cannot be cross-examined, so the jury cannot test it. The rule keeps weak, untested claims out.",
        },
      },
      { pause: PAUSE },
      { say: "Next time we finish the case: a sentencing sheet and the clock on an appeal." },
    ],
    recap: [
      'An objection is made before the answer; the judge sustains it or overrules it.',
      'Hearsay is a statement made outside court, offered to prove it is true, unless an exception applies.',
      'Past acts cannot be used just to show he is the type, but may show motive, identity or a plan.',
      'Chain of custody is the log that shows an item is what it claims to be; a gap invites a challenge.',
    ],
    words: [
      { term: 'objection', means: 'a protest that a question or evidence breaks the rules' },
      { term: 'sustained', means: 'the judge agrees with the objection' },
      { term: 'overruled', means: 'the judge rejects the objection' },
      { term: 'leading question', means: 'a question that suggests its own answer' },
      { term: 'authentication', means: 'showing that an item is what it is claimed to be' },
      { term: 'chain of custody', means: 'the log of everyone who held a piece of evidence' },
      { term: 'offer of proof', means: 'a statement of what excluded evidence would have shown' },
    ],
    homework: {
      deed: 'Log ten objections from a real hearing or a courtroom scene',
      how: '1. Watch a court hearing or trial that your court livestreams. If none is available, use a courtroom scene from a film you own.\n2. Make a table with four columns: the question or evidence, the objection, the ruling, and why.\n3. Log at least ten items. If a scene has fewer, watch another.\n4. Mark the ones you think a real judge would rule differently and say why.\n5. Keep the table.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'cj202-8',
    title: 'Sentencing and appeals: working the numbers',
    minutes: 13,
    goals: [
      'Work out the time left on a sentence with consecutive terms and credit',
      'Pick the standard an appeals court applies to a claimed error',
      'Find the last day to file an appeal',
    ],
    steps: [
      {
        say: "The end of a case is arithmetic and deadlines. Mistakes here cost people real months, so today you practice reading the paperwork exactly.",
        board: {
          title: 'CJ 202 · Lesson 8: Numbers and deadlines',
          lines: [
            'Reading a sentencing judgment',
            'Consecutive terms and credit for time served',
            'How an appeals court reads a claim',
            'The appeal clock',
          ],
        },
      },
      {
        say: "A sentencing judgment is the document that records the sentence. Learn to read it in five parts.",
        board: {
          title: 'Reading a judgment',
          lines: [
            'Each count and its term',
            'Concurrent or consecutive',
            'Credit for time already served in jail',
            'Probation and its conditions',
            'Fines, restitution and court costs',
          ],
        },
      },
      { say: "Days in jail before sentencing usually count toward the sentence. The judgment should say how many. If it is wrong, he sits longer than he should." },
      { say: "Restitution and fines are different. Restitution repays the victim's loss. A fine goes to the government. A judge may order both." },
      {
        solve: {
          title: 'Time left to serve',
          prompt: "A judge sentences a man to 30 months on count 1 and 18 months on count 2, consecutive, with credit for 5 months already spent in jail. How many months remain?",
          answer: 43,
          tolerance: 0.5,
          unit: 'months',
          hints: [
            'Consecutive means the terms add: 30 + 18.',
            'Then take off the 5 months of credit from the total.',
          ],
          solution: "30 + 18 = 48 months in all. Subtract 5 months of credit: 48 - 5 = 43 months. Good-time rules may shorten it further; check your state.",
          after: "Forty-three months. A clerk or paralegal who gets this wrong may cost someone real time.",
        },
      },
      {
        check: {
          ask: "A judge imposes terms of 5 years and 3 years, to run concurrently. How long does he serve at most under those terms?",
          replies: ['3 years', '5 years', '8 years', '2 years'],
          right: 1,
          why: "Concurrent terms run at the same time, so the longest controls: 5 years. If they were consecutive, the total would be 8.",
        },
      },
      {
        say: "Probation is a sentence served in the community, often with a prison or jail term held back. Break a condition and the judge may impose it.",
        board: {
          title: 'Probation: the sentence held back',
          lines: [
            'Conditions: report, stay employed, no new crimes',
            'A violation brings a hearing, not an automatic jail term',
            'The judge may continue, change or revoke probation',
            'Revoked: the held-back term may be imposed',
          ],
        },
      },
      {
        say: "Now appeals. An appeals court does not read a trial the same way for every claim. The kind of claim sets the standard of review.",
        board: {
          title: 'The standard of review',
          lines: [
            'A question of law: fresh look (de novo)',
            'A finding of fact by the judge: clear error',
            'A judgment call, like a ruling on evidence: abuse of discretion',
            'No objection at trial: plain error only',
          ],
        },
      },
      {
        check: {
          ask: "On appeal a defendant says the judge wrongly allowed hearsay, but his lawyer never objected at trial. Which standard applies?",
          replies: ['De novo', 'Clear error', 'Abuse of discretion', 'Plain error'],
          right: 3,
          why: "A claim not raised at trial is reviewed only for plain error, a very high bar. That is why timely objections matter so much.",
        },
      },
      { say: "An appeals court can affirm, which leaves the result standing, or reverse, which overturns it. It can also vacate a sentence or remand it." },
      { say: "Appeals courts mostly write opinions about law. They do not hear from witnesses, and they usually defer to the jury on who was telling the truth." },
      { say: "Reversal for too little evidence bars a new trial under double jeopardy. Reversal for a trial error often allows one. The reason matters." },
      { say: "The clock matters most. A notice of appeal has a short deadline: in federal criminal cases, 14 days from the judgment. States vary." },
      {
        solve: {
          title: 'The last day to appeal',
          prompt: "A federal criminal judgment is entered on March 3. A notice of appeal is due 14 days later. What is the last day of March to file? Ignore weekends and holidays.",
          answer: 17,
          unit: 'March',
          hints: [
            'Count forward 14 days from March 3.',
            '3 + 14 = ?',
          ],
          solution: "March 3 plus 14 days is March 17. In real life, a weekend or holiday can move the deadline, but never count on it. File early.",
          after: "March seventeenth. Missing it usually ends the right to appeal.",
        },
      },
      { say: "Come to the demonstration table. A sentencing sheet is laid out, and one number on it is wrong. You find it." },
      {
        lab: {
          title: 'Checking a sentencing sheet',
          at: 0,
          intro: "Come to the demonstration table. A sentencing sheet is laid out for a client, and the clerk may have made a mistake. Check it line by line.",
          steps: [
            {
              do: 'Read the sheet',
              see: "Count 1: 24 months. Count 2: 12 months, concurrent with count 1. Credit for time served: 200 days. Restitution: $1,800. Probation: 2 years after release.",
            },
            {
              do: 'Work out the term',
              ask: 'What is the longest the prison term runs, before credit?',
              replies: ['36 months', '24 months', '12 months'],
              right: 1,
              why: "Count 2 runs concurrently with count 1, so the terms overlap and the longer one, 24 months, controls.",
            },
            {
              do: 'Check the jail records',
              see: "The jail log shows he was held from January 10 to the sentencing on May 20, a total of 130 days.",
            },
            {
              do: 'Find the error',
              ask: 'What is wrong on the sheet?',
              replies: ['The restitution is too low', 'The credit says 200 days but the jail log shows 130', 'The probation is too long'],
              right: 1,
              why: "Credit should match the days actually held. A larger number than the log supports must be corrected, whichever way it errs.",
            },
            {
              do: 'Decide what to do',
              ask: 'What should a paralegal do?',
              replies: ['Say nothing and hope it is fine', 'Tell the attorney so a correction can be requested', 'Change the number in the file herself'],
              right: 1,
              why: "A court record is changed by the court, on a request. The paralegal's job is to flag the error to the attorney with the proof.",
            },
          ],
          record: 'In your own words: how would you explain the sentence to the client in two sentences?',
          after: "Good. Catching a wrong number before it hardens is the quiet work that matters most.",
        },
      },
      {
        note: {
          prompt: 'Write two plain sentences that explain a sentence to a worried family member: how long, and what happens after.',
          example: 'He will serve about two years, with credit for time already in jail. After release he is on probation for two years.',
        },
      },
      { pause: PAUSE },
      { say: "That ends practice. Unit three puts you in the jobs themselves: a clerk, a paralegal, a prosecutor's office, and a juror's chair." },
    ],
    recap: [
      'Read a judgment in five parts: terms, concurrent or consecutive, credit, probation and money.',
      'Consecutive terms add; concurrent terms use the longest; credit for time served comes off the total.',
      'The kind of claim sets the standard of review: law is fresh, facts are clear error, judgment calls are abuse of discretion.',
      'The appeal clock is short: 14 days in federal criminal cases, so check your state and file early.',
    ],
    words: [
      { term: 'concurrent', means: 'served at the same time, so the longest term controls' },
      { term: 'credit for time served', means: 'jail time before sentencing that counts toward the sentence' },
      { term: 'probation', means: 'a sentence served in the community under conditions' },
      { term: 'revocation', means: 'ending probation after a violation' },
      { term: 'standard of review', means: 'how closely an appeals court examines a claimed error' },
      { term: 'affirm', means: 'an appeals court leaves the result standing' },
      { term: 'remand', means: 'an appeals court sends a case back to the lower court' },
    ],
    homework: {
      deed: 'Turn a real sentencing story into a one-page sentencing sheet',
      how: '1. Find a real sentencing result in a local news story or a U.S. Attorney\'s Office press release.\n2. Fill in a sheet with the lines from today: each count and term, concurrent or consecutive, credit, probation, and money ordered.\n3. Write "not stated" for anything the story leaves out.\n4. Work out the longest time the person could serve.\n5. Save the sheet with a link to the story.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'cj202-9',
    title: "The court clerk's morning: docket and calendar",
    minutes: 13,
    goals: [
      'Tell a hearing calendar from a case docket',
      'Say what a clerk may and may not do',
      'Write a plain scheduling email with no legal advice in it',
    ],
    steps: [
      {
        say: "Unit three is the job itself. Today you work a morning as a deputy clerk, the person who keeps a criminal court running on time.",
        board: {
          title: 'CJ 202 · Lesson 9: The clerk\'s morning',
          lines: [
            'Unit 3: how the work is done today',
            'A calendar and a docket',
            'Filing, service and sealed records',
            'What a clerk can and cannot say',
          ],
        },
      },
      { say: "Meet Maria, a deputy clerk in a county criminal court. At 8:30 the judge takes the bench with thirty cases, and Maria needs each file ready." },
      {
        say: "The word docket has two uses, and new clerks mix them up. Keep them apart from the first day.",
        board: {
          title: 'Two things called a docket',
          lines: [
            'The calendar: the list of cases set for a hearing today',
            'The docket (register of actions): one case\'s history',
            'The history lists every paper filed and every ruling',
            'Each entry has a date, a document and who filed it',
          ],
        },
      },
      { say: "Every case gets a number when it is filed. A format like 26-CR-1234 might mean year, case type and order of filing. Formats differ by court." },
      { say: "Most filings are electronic now. Lawyers upload papers and the system stamps the date and time. Deadlines are counted from that stamp." },
      { say: "A clerk checks form, not substance. Is it in the right case, signed, with the fee or a waiver? Whether the argument is good is the judge's call." },
      {
        check: {
          ask: "A lawyer files a motion at 4:58 p.m. on its deadline day. The system stamps it 5:03 p.m., after the court's 5:00 cutoff. What does the stamp mean?",
          replies: ['It is ignored, since the lawyer meant to file in time', 'It controls: the filing counts as late unless a rule or judge says otherwise', 'The clerk may change the time to help', 'The judge always accepts it'],
          right: 1,
          why: "The system's stamp is the record of when the paper arrived. A clerk never edits it, and only a rule or a judge can excuse a late filing.",
        },
      },
      { say: "Papers must also be served, meaning the other side gets a copy. A short proof of service says who sent what to whom and when." },
      {
        say: "Most criminal records are public, so anyone may look up a case. Some are not. A clerk learns the difference early; a mistake cannot be undone.",
        board: {
          title: 'Public and protected records',
          lines: [
            'Most criminal case files are open to the public',
            'Sealed by court order: a clerk must not open or share',
            'Juvenile files and some victim details are protected',
            'Federal cases are searched through PACER',
          ],
        },
      },
      {
        check: {
          ask: "A defendant's mother phones the clerk's office and asks, 'Should he take the plea?' What can the clerk do?",
          replies: ['Give her opinion, since the clerk knows the case best', 'Say she cannot give legal advice and point to his lawyer or a self-help center', 'Tell her to ask the judge directly', 'Predict what the judge will do and say what she would do'],
          right: 1,
          why: "Clerks may explain procedure and point to resources, but legal advice is for lawyers. Giving it can hurt the caller and the clerk's own job.",
        },
      },
      {
        say: "So there is a short list of what a clerk can say, and a short list of what she cannot. Memorize both.",
        board: {
          title: 'What a clerk can and cannot do',
          lines: [
            'Can: say when and where a hearing is set',
            'Can: explain how to file and where the forms are',
            'Cannot: say what someone should do',
            'Cannot: open sealed papers or discuss them',
          ],
        },
      },
      { say: "Let's work the morning list. Come to the demonstration table, where the calendar and a stack of files are waiting for Maria." },
      {
        lab: {
          title: 'Working the morning calendar',
          at: 0,
          intro: "Come to the demonstration table. Five cases are on the 8:30 calendar, each with a file. Find what is not ready to be heard.",
          steps: [
            {
              do: 'Read the calendar',
              see: "Case 1: arraignment. Case 2: plea hearing. Case 3: defense motion, with no proof of service. Case 4: sentencing. Case 5: a number that matches no docket.",
            },
            {
              do: 'Find the hearing not ready',
              ask: 'Which case may not be ready to be heard?',
              replies: ['Case 3, because nothing shows the other side was served', 'Case 1, because arraignments are always late', 'Case 4, because sentencing is always continued'],
              right: 0,
              why: "A motion should be served first so the other side can respond. With no proof of service, the judge may delay it, so Maria tells the courtroom now.",
            },
            {
              do: 'Look up case 5',
              see: "Searching the number returns nothing. The paper file shows two digits swapped: 26-CR-1243 on the calendar, but 26-CR-1234 on the file.",
            },
            {
              do: 'Fix the number',
              ask: 'What should Maria do?',
              replies: ['Check the paper file and docket, then correct the calendar', 'Guess which one is right', 'Take the case off the calendar'],
              right: 0,
              why: "The fix comes from the file and the docket, not a guess. A wrong number can put the wrong person in front of the judge.",
            },
            {
              do: 'Handle a sealed filing',
              see: "A witness list stamped SEALED by court order arrives for case 2. A lawyer's assistant calls and asks what is in it.",
            },
            {
              do: 'Answer the assistant',
              ask: 'What does Maria say?',
              replies: ['She reads out a few names', 'She cannot discuss sealed papers and refers the question to the judge\'s order', 'She emails a copy'],
              right: 1,
              why: "A sealed paper is closed to everyone the order does not name. Maria cannot say what is in it, or whether it exists, beyond what the order allows.",
            },
          ],
          record: 'In your own words: why does a clerk check form but never the merits of a filing?',
          after: "Good. A clerk's discipline is saying only what the record shows, and nothing the court has not allowed.",
        },
      },
      { say: "Last part of the job is telling someone the result. Maria sends a short, plain email to the lawyer's office. Dates, courtroom, case number, no advice." },
      {
        code: {
          title: 'The scheduling email',
          kind: 'write',
          prompt: "Write a short email to Ms. Okoye's office. Give the case number 26-CR-1234, the next hearing on March 12 at 9:00 a.m. in Courtroom 4B, and where to find the notice. Give no advice.",
          starter: "Hi. The hearing is coming up soon so you should get your papers ready fast.",
          tests: [
            { name: 'Between 35 and 100 words', words: [35, 100] },
            { name: 'Names the case number 26-CR-1234', uses: '26-CR-1234' },
            { name: 'Gives March 12', uses: 'March 12' },
            { name: 'Gives the time 9:00', uses: '9:00' },
            { name: 'Names Courtroom 4B', uses: 'Courtroom 4B', flags: 'i' },
            { name: 'Gives no advice (no "you should" or "I recommend")', lacks: "you should|I recommend|my advice|I advise", flags: 'i' },
          ],
          hints: [
            'Start with a subject line, then one sentence confirming the date, time and courtroom.',
            'Add where the notice is, such as the docket, and offer to help find it.',
          ],
          solution: "Subject: Case 26-CR-1234, next hearing\n\nDear Ms. Okoye's office,\n\nThis confirms that the next hearing in case 26-CR-1234 is set for March 12 at 9:00 a.m. in Courtroom 4B. The notice of hearing is posted on the case docket under today's date. Please call the clerk's office if you cannot find it.\n\nThank you,\nMaria Lopez, Deputy Clerk",
          review: "An email a clerk could send: the case number, date, time and courtroom, where the notice is, and no advice or opinion.",
          after: "That email says what the record says and nothing more. An employer would send it as written.",
        },
      },
      {
        explain: {
          ask: 'In your own words: why must a clerk never give legal advice, even when she knows the answer?',
          look: ['lawyer', 'neutral', 'harm', 'court'],
          model: "A clerk serves the court and the public, not one side. Advice could hurt the person who follows it, favor one side, or be wrong, so it is left to lawyers.",
        },
      },
      { pause: PAUSE },
      { say: "Next we move to the other side of the file: a paralegal sorting out what the prosecutor handed to the defense." },
    ],
    recap: [
      'The calendar is the day\'s list of hearings; the docket is one case\'s record of every paper and ruling.',
      'A clerk checks form, not substance, and keeps sealed and protected records closed.',
      'A clerk can say when, where and how, but never what someone should do.',
      'A good scheduling email gives the number, date, time and place, and no advice.',
    ],
    words: [
      { term: 'docket', means: 'the list of cases for a day, or the record of one case' },
      { term: 'calendar', means: 'the schedule of cases set for hearing' },
      { term: 'e-filing', means: 'sending court papers to the clerk electronically' },
      { term: 'proof of service', means: 'a statement showing the other side got a copy' },
      { term: 'sealed record', means: 'a court record closed to the public by order' },
      { term: 'PACER', means: 'the federal courts\' system for looking up case records' },
    ],
    homework: {
      deed: 'Write a one-page guide to finding a court case in your county',
      how: '1. Find the website of your county\'s clerk of court or criminal court.\n2. Find out how a member of the public looks up a case, in person or online, and what it costs.\n3. Find the self-help page and note one thing it says a clerk cannot do.\n4. Write a half-page guide a friend could follow.\n5. For a federal case, add two lines on how PACER works.',
      link: 'https://pacer.uscourts.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'cj202-10',
    title: 'The paralegal: a defense file and discovery',
    minutes: 13,
    goals: [
      'Say what discovery is and name its usual parts',
      'Build an index and find the gaps in a packet',
      'Name what a paralegal may and may not do',
    ],
    steps: [
      {
        say: "Now the other side of the file. Sam is a paralegal at a small defense firm. This morning a thick packet of papers arrives from the prosecutor.",
        board: {
          title: 'CJ 202 · Lesson 10: The defense paralegal',
          lines: [
            'Discovery: what the prosecutor must share',
            'Indexing a packet with Bates numbers',
            'Finding the gaps',
            'What a paralegal may and may not do',
          ],
        },
      },
      { say: "The packet is called discovery. Before trial each side learns what the other holds, so nobody is ambushed. Ms. Okoye needs it sorted today." },
      {
        say: "What is in discovery depends on the case and the court's rules. These are the usual parts.",
        board: {
          title: 'What discovery usually holds',
          lines: [
            'Police reports and the officers\' notes',
            'Witness statements and the defendant\'s own statements',
            'Lab and forensic reports',
            'Photographs, video and body-camera footage',
          ],
        },
      },
      { say: "One duty runs through all of it. Under Brady v. Maryland (1963), the prosecution must hand over evidence favorable to the defense. Timing varies." },
      { say: "Every page gets a unique number, a Bates number, such as STATE 000047. It lets everyone point to the same page, in a hearing or a phone call." },
      {
        say: "Sam makes an index, a table with one row per document. A spreadsheet like Excel or Google Sheets is the usual tool.",
        board: {
          title: 'A discovery index',
          lines: [
            'Bates range: STATE 000001 - 000048',
            'Document: police report, May 6',
            'Source and date received',
            'Notes: what it says, what it leaves out',
          ],
        },
      },
      { say: "One rule comes first: never change the original. Save it untouched, work from copies, and write every note on the copies or in the index." },
      {
        say: "A good index does more than list. It points out what is not there. Four kinds of gaps are worth a search.",
        board: {
          title: 'Gaps to flag',
          lines: [
            'Pages missing from the number sequence',
            'A document named in a report but not attached',
            'Video or audio listed but not provided',
            'A witness named with no statement',
          ],
        },
      },
      {
        solve: {
          title: 'Count the missing pages',
          prompt: "The packet is stamped STATE 000001 to 000212. Sam's index shows documents at pages 1-48, 49-120 and 135-212. How many pages are missing?",
          answer: 14,
          tolerance: 0.5,
          unit: 'pages',
          hints: [
            'Find the first page missing and the last page before the next document.',
            'Pages 121 through 134. Count them inclusively.',
          ],
          solution: "The documents end at page 120 and resume at 135. Pages 121 to 134 are missing: 134 - 121 + 1 = 14 pages. Sam flags the range for Ms. Okoye.",
          after: "Fourteen pages, pages 121 to 134. Sam writes that range down in the index's notes.",
        },
      },
      {
        check: {
          ask: "The police report says 'see lab report, Exhibit C,' but no lab report is in the packet. What does Sam do?",
          replies: ['Assume there was no lab report', 'Flag it to Ms. Okoye so she can ask the prosecutor for it', 'Write the lab report himself', 'Wait to see if it shows up at trial'],
          right: 1,
          why: "A document named in the file but not attached is a classic gap. The lawyer can ask for it, and under Brady it may be something the defense is owed.",
        },
      },
      { say: "Everything in this file belongs to the client. It is confidential, and client-lawyer talks are privileged. Never discuss it in public." },
      {
        say: "A paralegal also works under a lawyer's supervision, and the line is clear. Crossing it is the unauthorized practice of law.",
        board: {
          title: 'What a paralegal may and may not do',
          lines: [
            'May: organize, index, summarize, draft for review',
            'May: schedule deadlines and gather records',
            'May not: give legal advice to the client',
            'May not: sign court papers as counsel or appear as one',
          ],
        },
      },
      {
        check: {
          ask: "The client's cousin phones Sam and asks, 'Is he going to win?' What is the right response?",
          replies: ['Say it looks good, to be kind', 'Give a rough chance of winning', 'Say he cannot discuss the case or give opinions, and that Ms. Okoye will follow up', 'Read the cousin the police report'],
          right: 2,
          why: "Sam cannot give legal opinions, and the file is confidential unless the client allows sharing. The lawyer decides what to say and to whom.",
        },
      },
      { say: "The last job is the handoff. Sam sends Ms. Okoye a short note with what came in, what is missing and what he needs from her. Plain and specific." },
      {
        code: {
          title: 'The handoff note',
          kind: 'write',
          prompt: "Write a short note from Sam to Ms. Okoye, three to six sentences. Say the packet is STATE 000001 to 000212, that pages 121 to 134 are missing, and that Exhibit C is named but not attached.",
          starter: "The packet came in. It looks fine to me.",
          tests: [
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Says pages 121', uses: '121' },
            { name: 'Says to 134', uses: '134' },
            { name: 'Names Exhibit C', uses: 'Exhibit C' },
            { name: 'Says something is missing', uses: 'missing|gap|not attached', flags: 'i' },
            { name: 'Gives no legal advice', lacks: "you should plead|my advice|I advise", flags: 'i' },
          ],
          hints: [
            'Start with what came in: the packet and its Bates range.',
            'Then name each gap with its numbers and ask what she wants done.',
          ],
          solution: "Ms. Okoye, the discovery packet arrived today, stamped STATE 000001 to 000212. Pages 121 to 134 are missing from the sequence. The police report refers to Exhibit C, a lab report, but it is not attached. I have saved the original untouched and built an index from a copy. Tell me if you would like me to draft a request for the missing items.",
          review: "A handoff a supervising lawyer could use: what arrived, the exact gaps, and what the paralegal needs from her, without advice.",
          after: "That note lets Ms. Okoye act in thirty seconds. That is what a good paralegal is for.",
        },
      },
      {
        note: {
          prompt: 'Write the three things a paralegal does first with any packet of papers.',
          example: 'Save the original, number or index the pages, and list the gaps.',
        },
      },
      { pause: PAUSE },
      { say: "Next you move to the prosecutor's desk, where the file arrives from the police and someone has to decide what to do with it." },
    ],
    recap: [
      'Discovery is the pre-trial exchange of evidence, and prosecutors must disclose evidence favorable to the defense.',
      'Bates numbers and an index let a team cite the same page and spot missing pages and documents.',
      'Keep the original untouched, work from copies, and flag every gap to the lawyer.',
      'A paralegal organizes and drafts under supervision, but never gives legal advice or acts as counsel.',
    ],
    words: [
      { term: 'discovery', means: 'the pre-trial exchange of evidence between the two sides' },
      { term: 'Brady material', means: 'evidence favorable to the defense that the prosecution must disclose' },
      { term: 'Bates number', means: 'a unique number stamped on each page of a document set' },
      { term: 'privilege', means: 'protection that keeps talks between client and lawyer confidential' },
      { term: 'unauthorized practice of law', means: 'giving legal services without being a licensed lawyer' },
    ],
    homework: {
      deed: 'Build a practice discovery index from any long public document',
      how: '1. Pick a free public document of at least thirty pages, such as a city council packet or a government report.\n2. Make a spreadsheet with columns for page range, document, date and notes.\n3. List each section in it.\n4. Find two places where the document mentions something not included, and flag them in the notes.\n5. Write a four-sentence handoff note about what you found.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'cj202-11',
    title: "The prosecutor's desk: the charging decision",
    minutes: 14,
    goals: [
      'Say the choices a prosecutor has when a police file arrives',
      'Weigh strong and weak evidence in a file',
      'Write a short charging memo that shows its reasons',
    ],
    steps: [
      {
        say: "Every case in this class begins at one desk. Nadia is a deputy prosecutor who screens police files each morning and decides what happens next.",
        board: {
          title: 'CJ 202 · Lesson 11: The charging decision',
          lines: [
            'The choices on the desk',
            'The standard to charge',
            'Weighing strong and weak evidence',
            'Fairness, victims and the written reasons',
          ],
        },
      },
      {
        say: "Nadia's question is not whether she believes he did it. It is whether the admissible evidence can prove it. She has three main choices for each file.",
        board: {
          title: 'Three choices for each file',
          lines: [
            'Charge: file the charges the evidence supports',
            'Decline: no charge, with a recorded reason',
            'Send back: ask the police for more investigation',
            'Sometimes: a diversion program in place of prosecution',
          ],
        },
      },
      { say: "Probable cause is the minimum; she may not file a charge she knows lacks it. Many offices want more: evidence likely to win beyond a reasonable doubt." },
      {
        say: "Nadia sorts the evidence by how well it will hold up in court. Strong evidence survives a lawyer's attack. Weak evidence does not.",
        board: {
          title: 'Weighing a file',
          lines: [
            'Stronger: physical evidence tied to the scene or suspect',
            'Stronger: recordings and independent witnesses',
            'Weaker: one witness who is unsure',
            'Weaker: anything that may be thrown out or suppressed',
          ],
        },
      },
      {
        check: {
          ask: "In a file, a witness picked the suspect from photos and said, 'I think it was him.' How should Nadia treat it?",
          replies: ['As proof, since a witness picked him', 'As weak evidence on its own, needing support', 'As evidence she may not use', 'As a reason to drop every charge'],
          right: 1,
          why: "An unsure identification is easy to challenge. It may still help, but a prosecutor looks for other evidence that points the same way.",
        },
      },
      { say: "Victims are part of the work. In many states they have a legal right to be told about the case and heard. They help, but Nadia serves the public." },
      { say: "Some cases fit an alternative. In diversion, a first-time defendant completes a program or pays restitution, and the charge is dropped." },
      { say: "The file also holds the defendant's own words. A statement he made after proper warnings can be strong. One taken unfairly may be thrown out." },
      { say: "A prosecutor has wide discretion, so fairness depends on habit: the same standards for everyone, written reasons, and a watch for bias." },
      {
        say: "One more duty sits on the desk. If the file holds anything that helps the defendant, it must be flagged for disclosure, even if it hurts the case.",
        board: {
          title: 'Duties on the desk',
          lines: [
            'Charge only what the evidence supports',
            'Flag evidence that favors the defendant',
            'Tell the victim what happens, in plain words',
            'Write down the reasons for every decision',
          ],
        },
      },
      {
        check: {
          ask: "A witness in the file says the man on the video was much taller than the suspect. What should Nadia do with that statement?",
          replies: ['Leave it out of her notes', 'Flag it as favorable to the defense for disclosure', 'Ask the witness to change it', 'Use it only if it helps her'],
          right: 1,
          why: "A statement that points away from the suspect is the kind of evidence the prosecution must hand over. Hiding it can end the case and a career.",
        },
      },
      { say: "Come to the evidence bench. A real-looking file is laid out, and you take Nadia's chair." },
      {
        lab: {
          title: 'Screening a theft file',
          at: 2,
          intro: "Come to the evidence bench. Imani has laid out a police file on a theft of tools. Read it as Nadia would, then decide what the file can support.",
          steps: [
            {
              do: 'Read the report',
              see: "A van's lock was forced at 3 a.m. and $4,200 of tools were taken. Police arrested Jordan three days later. Two of the tools were found in his garage, with serial numbers matching.",
            },
            {
              do: 'Find the strongest evidence',
              ask: 'Which piece looks strongest?',
              replies: ['A neighbor\'s guess', 'The serial-numbered tools in his garage', 'A dark video'],
              right: 1,
              why: "Physical evidence that can be traced to the victim and found with the suspect is the hardest kind to attack.",
            },
            {
              do: 'Read the witness notes',
              see: "A neighbor saw a man in a red jacket at 3 a.m. and picked Jordan from photos, saying, 'I think it was him.' The video is too dark to show a face.",
            },
            {
              do: 'Rate the weak parts',
              ask: 'What do the neighbor and the video add?',
              replies: ['Little by themselves, but they may support the tools', 'Proof beyond a reasonable doubt', 'A reason to drop the case at once'],
              right: 0,
              why: "An unsure ID and a dark video are weak alone. Combined with the strong physical evidence they have some value, but nothing should rest on them.",
            },
            {
              do: 'Read the search note',
              see: "The officer wrote: 'Jordan's roommate let us into the garage.' The garage is Jordan's own, and the file has no signed consent form.",
            },
            {
              do: 'Decide what to do',
              ask: 'What should Nadia do before charging?',
              replies: ['Charge now and sort it out later', 'Ask whether the garage search was lawful, since the tools may be suppressed', 'Decline because the file is messy'],
              right: 1,
              why: "If a court throws out the search, the tools may be excluded, and the case could collapse. She asks the officer for the facts before filing.",
            },
          ],
          record: 'In your own words: what would make you ready to file charges in this case?',
          after: "Good. Nadia does not decide on what she believes. She decides on what survives a defense lawyer's best attack.",
        },
      },
      { say: "Last, she writes it down. A short charging memo shows the facts, the evidence, the decision and the next step. A supervisor or a judge can follow it." },
      {
        code: {
          title: 'The charging memo',
          kind: 'write',
          prompt: "Write Nadia's short memo on Jordan. Use the labels Facts, Decision and Next step. Decide to hold the charge until the garage search is reviewed, and say how you will do it.",
          starter: "He is obviously guilty. Charge him.",
          tests: [
            { name: 'Between 50 and 140 words', words: [50, 140] },
            { name: 'Has a Facts line', uses: 'Facts', flags: 'i' },
            { name: 'Has a Decision line', uses: 'Decision', flags: 'i' },
            { name: 'Has a Next step line', uses: 'Next step', flags: 'i' },
            { name: 'Mentions the search', uses: 'search', flags: 'i' },
            { name: 'Does not call him obviously guilty', lacks: 'obviously guilty|clearly guilty|slam dunk', flags: 'i' },
          ],
          hints: [
            'Start with Facts: who, what, when, and how much was taken.',
            'Decision is hold the charge. Next step is getting the search record from the officer.',
          ],
          solution: "Facts: Jordan is accused of taking $4,200 of tools from a van at 3 a.m. Two serial-numbered tools were found in his garage. A neighbor is unsure of the identification, and the video is too dark.\nDecision: Hold the charge until the garage search is reviewed.\nNext step: Ask the officer for the consent record and the search details, then decide within five days.",
          review: "A memo a supervisor could read in a minute: the facts, the strongest and weakest evidence, a decision with a reason, and a next step.",
          after: "A supervisor can follow every step of that. A decision with written reasons can be defended.",
        },
      },
      {
        note: {
          prompt: 'Write two sentences you would say to a victim whose case is declined, plainly and with respect.',
          example: 'I know this is hard to hear. The evidence is not strong enough to prove the case in court, and here is what else you can do.',
        },
      },
      { pause: PAUSE },
      { say: "Our last job in this unit puts you in the two chairs almost everyone sits in: juror and witness." },
    ],
    recap: [
      'A prosecutor may charge, decline, send the file back, or divert, and writes down the reason either way.',
      'Probable cause is the minimum; many offices want evidence likely to win beyond a reasonable doubt.',
      'Strong evidence is traceable and survives attack; weak or possibly suppressed evidence should not carry a case.',
      'Evidence that favors the defendant must be flagged, and victims should hear plainly what happens.',
    ],
    words: [
      { term: 'charging decision', means: 'a prosecutor\'s choice of what, if anything, to charge' },
      { term: 'diversion', means: 'a program that lets a defendant avoid prosecution by meeting conditions' },
      { term: 'suppression', means: 'a court ruling that evidence may not be used at trial' },
      { term: 'discretion', means: 'the freedom to choose among legal options' },
      { term: 'charging memo', means: 'a short written record of the facts and the reasons for a decision' },
    ],
    homework: {
      deed: 'Write a one-page charging memo for a real, finished case',
      how: '1. Pick a closed criminal case from a news story or a U.S. Attorney\'s Office press release.\n2. Write the memo with four labels: Facts, Evidence, Decision and Next step.\n3. Under Evidence, list the strongest item and the weakest.\n4. Write the memo as if before the decision, not after.\n5. Keep it to one page and note the source.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'cj202-12',
    title: 'The juror and the witness: doing the duty well',
    minutes: 13,
    goals: [
      'Respond to a jury summons correctly, including a deferral request',
      'State the rules a juror must follow in and out of court',
      'Give honest, careful answers as a witness',
    ],
    steps: [
      {
        say: "Most people meet the courts as a juror or a witness. Today the job is yours, and the case is a summons that just landed in your mailbox.",
        board: {
          title: 'CJ 202 · Lesson 12: Juror and witness',
          lines: [
            'The summons and how to answer it',
            'Eligibility, hardship and your job',
            'The juror\'s rules',
            'Testifying well',
          ],
        },
      },
      {
        say: "A jury summons is an order, not an invitation. It names a date and place, and it asks you to answer by a deadline.",
        board: {
          title: 'Your summons',
          lines: [
            'Report date, time and courthouse',
            'Answer by the deadline: online, by phone or by mail',
            'Qualification questions on the form',
            'Ignoring it can bring fines or a court order',
          ],
        },
      },
      { say: "Federal jurors must be citizens, 18 or older, live in the district, speak English, and have no pending felony charge or unrestored felony conviction." },
      { say: "If service would be a real hardship, ask to be excused or to move your date. Many courts allow one deferral. Ask early, in writing, with specifics." },
      { say: "Your job is protected. Federal law bars firing a worker for federal jury service, and most states have similar laws. Pay differs, so check your state." },
      {
        check: {
          ask: "Your summons says report June 2. You bought tickets months ago to be abroad June 1-20 for a wedding. What is the best step?",
          replies: ['Ignore it and hope', 'Send a written deferral request before the deadline, with the dates and proof', 'Arrive late on the day', 'Call a lawyer to say you will skip'],
          right: 1,
          why: "A specific, early, written request, with an itinerary, is what clerks look for. Silence or a no-show is the one answer that risks a penalty.",
        },
      },
      { say: "If you are called into the box, you will be asked about your background. Answer honestly. Saying you cannot be fair in a case is never wrong." },
      {
        say: "Once seated, a juror's rules are simple and strict. Break them and a trial that cost months can be thrown out.",
        board: {
          title: 'The juror\'s rules',
          lines: [
            'Decide only on what you hear and see in the courtroom',
            'No searching for the case, the people or the law',
            'No talking about it, in person or on social media',
            'Take notes only if the court allows; weigh all of it',
          ],
        },
      },
      { say: "Federal criminal juries must agree unanimously, and in 2020, in Ramos v. Louisiana, the Court held that serious state crimes need that too." },
      {
        check: {
          ask: "During a trial a juror looks the defendant up online 'just to be sure.' What is the problem?",
          replies: ['Nothing, if he keeps it to himself', 'Only evidence shown in court may be used, so outside research can taint the verdict', 'He may only search at night', 'The judge pays for the search'],
          right: 1,
          why: "Both sides have had no chance to test what he read. Outside research can force a mistrial and wastes everyone's work.",
        },
      },
      { say: "Now the witness's chair. A subpoena is a court order to appear and testify. A fact witness tells what he saw, heard or did, nothing more." },
      { say: "Prepare by rereading your own report or notes and talking with the lawyer who called you. Do not rehearse a story. Tell the truth in your words." },
      {
        say: "On the stand, five habits make a witness clear and believable. Practice them out loud before the day.",
        board: {
          title: 'Testifying well',
          lines: [
            'Listen to the whole question, then answer only that',
            'Say "I don\'t know" or "I don\'t remember" when true',
            'Never guess; never fill a silence',
            'Pause first, so the other lawyer can object',
            'Stay polite on cross-examination; do not argue',
          ],
        },
      },
      { say: "Come to the staged scene. Dale will play the lawyer, and you will practice answering as a witness who saw part of it." },
      {
        lab: {
          title: 'Answering as a witness',
          at: 1,
          intro: "Come to the staged scene. Dale plays the lawyer. You walked in at 9:40 p.m. and saw this room for a few seconds. Answer honestly.",
          steps: [
            {
              do: 'Study the scene',
              see: "A tipped chair, chalk marks, evidence markers 1 to 4. You noticed the time on your phone, 9:40, but never looked at the car outside.",
            },
            {
              do: 'Hear the question',
              see: "Dale asks, 'What time was it, and what color was the car outside?'",
            },
            {
              do: 'Choose your answer',
              ask: 'What is the right answer?',
              replies: ["'It was 9:40. I did not notice the car.'", "'About 9:40, and I think the car was blue.'", "'I don't know anything about it.'"],
              right: 0,
              why: "Answer what you know, and say plainly what you did not see. A guess about the car can be used to discredit everything else you say.",
            },
            {
              do: 'Hear a loaded question',
              see: "Dale asks, 'You were scared, weren't you?' You were startled, but not afraid.",
            },
            {
              do: 'Answer it',
              ask: 'How do you answer?',
              replies: ['Say yes, to keep things moving', "'I was startled. I wouldn't say scared.'", 'Argue with the lawyer'],
              right: 1,
              why: "Agreeing to a word that is not true puts it in the record. A short, calm correction in your own words is allowed and credible.",
            },
            {
              do: 'Try the pause',
              see: "Dale counts a half second before you answer. He says that pause lets the other side object and the judge rule before you speak.",
            },
          ],
          record: 'In your own words: what is the hardest of the five habits for you?',
          after: "That is it. Honest, short, and in your own words. Juries remember witnesses who were careful.",
        },
      },
      { say: "Back to the summons. Let's write the deferral request. A court clerk reads dozens a day, and the ones that get granted are short and specific." },
      {
        code: {
          title: 'The deferral request',
          kind: 'write',
          prompt: "Write a short, polite request to the jury office. Your summons says report June 2. You are abroad June 1-20 for a wedding, tickets bought already. You can serve after July 1.",
          starter: "I do not want to do jury duty, I'm too busy.",
          tests: [
            { name: 'Between 40 and 120 words', words: [40, 120] },
            { name: 'Three to seven sentences', sentences: [3, 7] },
            { name: 'Mentions the summons', uses: 'summons', flags: 'i' },
            { name: 'Asks to defer or postpone', uses: 'defer|postpone', flags: 'i' },
            { name: 'Gives the report date, June 2', uses: 'June 2' },
            { name: 'Gives a date you can serve, July 1', uses: 'July 1' },
            { name: 'Does not say you are too busy or do not want to', lacks: "too busy|don't want|do not want|can't be bothered", flags: 'i' },
          ],
          hints: [
            'First sentence: you received a summons for June 2, and you ask to defer service.',
            'Then give the reason with dates, and say when you can serve instead.',
          ],
          solution: "I received a jury summons to report on June 2. I respectfully ask that my service be deferred. I will be out of the country from June 1 to June 20 for a family wedding, and the tickets were bought before the summons arrived. I can serve any time after July 1. I can send a copy of the itinerary if you need it. Thank you for your help.",
          review: "A request a jury office would grant: it names the summons and date, asks plainly for deferral, gives a specific reason with dates and offers a new date.",
          after: "Short, specific, polite, with a date you can serve. That is a request people grant.",
        },
      },
      {
        explain: {
          ask: 'In your own words: why must a juror avoid researching the case, even to be more careful?',
          look: ['evidence', 'courtroom', 'test', 'fair'],
          model: "Only what is shown in court has been tested by both sides. Outside facts have not, and they can make the verdict unfair and force a new trial.",
        },
      },
      { pause: PAUSE },
      { say: "Next is unit four: your own project. You will watch real criminal courts at work and write a report you can keep." },
    ],
    recap: [
      'A summons is an order: answer by the deadline, and ask early and in writing for a deferral if you need one.',
      'Jurors decide only on what they hear and see in court, with no outside research and no talking about the case.',
      'A witness answers only the question asked, says "I don\'t know" when true, and never guesses.',
      'Your job is protected by law for jury service, and a short specific request is what clerks grant.',
    ],
    words: [
      { term: 'summons', means: 'an official order to appear, such as for jury service' },
      { term: 'subpoena', means: 'a court order to appear and testify or to produce records' },
      { term: 'deferral', means: 'a move of your jury service to a later date' },
      { term: 'fact witness', means: 'a witness who tells what he saw, heard or did' },
      { term: 'unanimous', means: 'agreed to by every juror' },
      { term: 'mistrial', means: 'a trial ended without a verdict because of a serious problem' },
    ],
    homework: {
      deed: "Write a one-page 'if I get a jury summons' guide for your county",
      how: '1. Find your county or state court\'s page on jury service.\n2. Note how you respond to a summons and by when.\n3. Note how to ask for a deferral, and the usual reasons accepted.\n4. Note juror pay and what your state\'s law says about your job.\n5. Write a one-page guide a friend could follow, ending with the one rule about outside research.',
      link: 'https://www.uscourts.gov/services-forms/jury-service',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'cj202-13',
    title: 'Your project: plan a court watch',
    minutes: 13,
    goals: [
      'Say what a court watch is and choose a court and a question',
      'Follow the rules of a courthouse as a member of the public',
      'Build an observation sheet that records facts, not opinions',
    ],
    steps: [
      {
        say: "Unit four is yours. Over four lessons you will sit in real criminal courts, take careful notes and write a short report you can keep and show.",
        board: {
          title: 'CJ 202 · Lesson 13: Plan your court watch',
          lines: [
            'Your project: a court watch report',
            'Choose a court and one question',
            'Courthouse rules for the public',
            'Build an observation sheet',
          ],
        },
      },
      { say: "A court watch is what it sounds like. Ordinary people sit in public hearings and write down what happens. Some community groups run real programs." },
      {
        say: "Here is the plan for the four lessons. Each one has homework, and each piece of homework is one step of the project.",
        board: {
          title: 'The project in four steps',
          lines: [
            '13  Plan: pick the court, the question, the sheet',
            '14  Do: watch a morning calendar and take notes',
            '15  Check: verify, count, fix what is weak',
            '16  Finish: write the report and show it',
          ],
        },
      },
      { say: "Pick a court that is easy to reach and busy. A morning calendar of first appearances or bail hearings is best: many cases in a short time." },
      { say: "Check the court's website for its hearing schedule. If you cannot go, some courts livestream. Use only the court's own official stream." },
      {
        say: "Then choose one main question. A focused question makes a clear report. A vague one makes a pile of notes.",
        board: {
          title: 'Pick one question',
          lines: [
            'How long does a typical first hearing take?',
            'How many cases are continued, meaning delayed?',
            'Do defendants have a lawyer at the first hearing?',
            'How does the judge explain a defendant\'s rights?',
          ],
        },
      },
      {
        say: "Courthouses have rules for visitors, and they are strict. Learn them before you go so nothing distracts from your notes.",
        board: {
          title: 'Courthouse rules for the public',
          lines: [
            'Expect a security screening, like at an airport',
            'Silence your phone; sit in the public seats',
            'No talking, photos or recording unless the court allows',
            'Closed hearings, like juvenile, are not open to you',
          ],
        },
      },
      {
        check: {
          ask: "You arrive and find a sign on a courtroom door: 'Juvenile hearing, closed to the public.' What do you do?",
          replies: ['Slip in quietly and take notes', 'Ask the bailiff to make an exception', 'Leave it alone and watch an open courtroom instead', 'Wait outside and read the file later'],
          right: 2,
          why: "A closed hearing is closed to you. Respect the sign, pick an open courtroom, and never try to get around it.",
        },
      },
      {
        say: "Now the observation sheet: a simple table, one row per case call. Every column should record something you can see or hear.",
        board: {
          title: 'The observation sheet',
          lines: [
            'Time the case began and ended',
            'Type of hearing and charge as read aloud',
            'Lawyer beside the defendant? Yes or no',
            'What the judge decided, in the judge\'s words',
            'Notes: what you saw or heard',
          ],
        },
      },
      { say: "One rule above all: a person charged is presumed innocent. In your notes write 'charged with' and 'alleged', never that someone did a thing." },
      { say: "Keep names out. Use the case number or a row number. Never record names of juveniles or victims, and leave defendants' names out of what you share." },
      {
        check: {
          ask: "Which note belongs on your sheet?",
          replies: ["'The judge was rude to the defendant'", "'The judge interrupted twice; the defendant’s answer was cut off'", "'The defendant looked guilty'", "'The system is unfair to poor people'"],
          right: 1,
          why: "Only the second records something you saw or heard. The others are conclusions, and a reader cannot check a conclusion.",
        },
      },
      { say: "Let's build the sheet. Come to the demonstration table, where a blank observation form is laid out, and look for what does not belong." },
      {
        lab: {
          title: 'Fixing the observation sheet',
          at: 0,
          intro: "Come to the demonstration table. A blank observation sheet lies here. One column asks for an opinion. Find it, fix it, then try the sheet.",
          steps: [
            {
              do: 'Read the blank sheet',
              see: "Columns: time in, time out, hearing type, charge as read, lawyer present, ruling, notes, and 'Was the judge fair?'",
            },
            {
              do: 'Find the weak column',
              ask: 'Which column should change?',
              replies: ["'Was the judge fair?', because it asks for a verdict, not an observation", "'Time out', because times do not matter", "'Charge as read', because it names a crime"],
              right: 0,
              why: "Fairness is a conclusion. You can record what the judge did, such as explaining rights, and let the reader judge.",
            },
            {
              do: 'Rewrite the column',
              see: "You replace it with 'Judge explained rights: yes, no or not heard.' Now every column holds something that can be seen or heard.",
            },
            {
              do: 'Try one row',
              see: "Dale reads aloud: '9:12. Case 4, theft, one count. A public defender stands beside the man. Hearing continued two weeks. Ends 9:19.'",
            },
            {
              do: 'Work out the length',
              ask: 'How many minutes did case 4 take?',
              replies: ['7 minutes', '9 minutes', '19 minutes'],
              right: 0,
              why: "From 9:12 to 9:19 is seven minutes. A sheet with times lets you compute averages later instead of guessing.",
            },
          ],
          record: 'In your own words: why is a column that asks for an opinion a problem for a report?',
          after: "Good. A sheet of facts lets a reader draw their own conclusions, and that is what makes a report trusted.",
        },
      },
      { say: "Last step: write the plan down. It keeps you honest later, because you said what you were looking for before you saw anything." },
      {
        code: {
          title: 'Your court watch plan',
          kind: 'write',
          prompt: "Write your plan in three to six sentences: which court, when, your one main question (ending in a question mark), and what you will record.",
          starter: "I will watch some court stuff and see if it is unfair.",
          tests: [
            { name: 'Between 35 and 120 words', words: [35, 120] },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Names a court or courthouse', uses: 'court', flags: 'i' },
            { name: 'Asks one main question', uses: '\\?' },
            { name: 'Says what you will record (log, sheet or record)', uses: 'log|sheet|record', flags: 'i' },
            { name: 'Does not assume the answer', lacks: 'is unfair|are unfair|is rigged|prove', flags: 'i' },
          ],
          hints: [
            'First sentence: which court and when you will go.',
            'Then your question, then how you will log it.',
          ],
          solution: "I will watch the Tuesday morning first-appearance calendar at the county courthouse on three dates this month, or its official livestream if I cannot go. My main question is this: how long does each first hearing take, and does the defendant have a lawyer? I will log every case on a sheet with start and end times and the judge's actions. I will record only what I see and hear, and I will leave names out of my report.",
          review: "A plan that names a court and dates, asks one answerable question, and commits to logging facts without assuming the answer.",
          after: "That plan is specific enough to carry out and honest enough to trust. Keep it. We come back to it.",
        },
      },
      {
        note: {
          prompt: 'Write your one main question in a single line. It should be one you can answer by counting or timing.',
          example: 'How many of the first-hearing cases do I see continued?',
        },
      },
      { pause: PAUSE },
      { say: "Next time you sit in the courtroom. Bring your sheet and a pen." },
    ],
    recap: [
      'A court watch is ordinary people observing public hearings and reporting what happened.',
      'Choose a busy, open court and one question you can answer by counting or timing.',
      'Follow courthouse rules: pass security, stay quiet, no recording, and leave closed hearings alone.',
      'An observation sheet records what you see and hear, never conclusions, and leaves names out.',
    ],
    words: [
      { term: 'court watch', means: 'observing public court hearings and reporting what happens' },
      { term: 'arraignment', means: 'the first hearing, where charges are read and a plea entered' },
      { term: 'continuance', means: 'a delay of a hearing to a later date' },
      { term: 'closed hearing', means: 'a hearing the public may not attend by law or order' },
      { term: 'observation sheet', means: 'a table for logging what you see and hear' },
      { term: 'alleged', means: 'claimed but not yet proven' },
    ],
    homework: {
      deed: 'Write your court watch plan and make your observation sheet',
      how: '1. Choose a court and find its hearing schedule on its website.\n2. Pick a date and time for a morning calendar. Note its security rules.\n3. Write your plan: the court, the date, and one main question.\n4. Make an observation sheet with the columns from today, on paper or in a spreadsheet.\n5. Print or save the plan and the blank sheet.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'cj202-14',
    title: 'Your project: watching and taking notes',
    minutes: 13,
    goals: [
      'Behave well in a courtroom as a member of the public',
      'Take notes that keep facts and impressions apart',
      'Log every case, not only the dramatic ones, and total your times',
    ],
    steps: [
      {
        say: "Today you do the work. You sit in a real courtroom, or watch an official stream, and log a whole morning. Here is how to do it well.",
        board: {
          title: 'CJ 202 · Lesson 14: Watching and note-taking',
          lines: [
            'Behave well in the room',
            'What to write for each case',
            'Facts and impressions, kept apart',
            'Log every case',
          ],
        },
      },
      { say: "Arrive early. Find your courtroom on the posted list or website, pass security, and take a public seat. Silence your phone before you enter." },
      {
        say: "In the room, you are a guest. The people there may be having one of the worst days of their lives, so quiet respect is part of the job.",
        board: {
          title: 'In the room',
          lines: [
            'Stand when others stand for the judge',
            'Sit toward the back and stay quiet',
            'Notes by hand or on paper are fine',
            'No photos or recording unless allowed',
            'If told the hearing is closed, leave at once',
          ],
        },
      },
      {
        say: "For every case call, fill one row. The point is the same row every time, so your numbers can be added up later.",
        board: {
          title: 'What to write for each case',
          lines: [
            'Start and end time',
            'Type of hearing and the charge, as read aloud',
            'Lawyer beside the defendant: yes or no',
            'What the judge decided',
            'Anything unusual: an interpreter, a delay',
          ],
        },
      },
      {
        say: "Keep two columns of notes. On the left, only what you saw or heard. On the right, anything you thought. Never mix them.",
        board: {
          title: 'Two columns of notes',
          lines: [
            'Left: what I saw or heard, with times and quotes',
            'Right: what I thought or guessed',
            'Only the left column goes into the report',
            'The right column is for checking yourself',
          ],
        },
      },
      {
        check: {
          ask: "Which note belongs in the 'what I saw or heard' column?",
          replies: ["'The judge seemed impatient'", "'The judge looked at the clock twice and said, Move along'", "'The lawyer didn't care'", "'The defendant was nervous and guilty'"],
          right: 1,
          why: "The second records an action and a quote. The others are guesses about what is inside people, which you cannot see.",
        },
      },
      { say: "You may see twenty or forty case calls in a morning. Log every one, in order. If you write down only the dramatic ones, your results will be skewed." },
      { say: "That skew has a name, selection bias. A report built from the interesting cases will not tell the reader what a typical morning looks like." },
      {
        solve: {
          title: 'Your average hearing time',
          prompt: "Your log shows four hearings that lasted 6, 9, 4 and 13 minutes. What is their average length in minutes?",
          answer: 8,
          tolerance: 0.01,
          unit: 'minutes',
          hints: [
            'Add the four lengths first.',
            '6 + 9 + 4 + 13 = 32. Now divide by how many hearings.',
          ],
          solution: "6 + 9 + 4 + 13 = 32 minutes. 32 ÷ 4 = 8 minutes on average. An average hides a spread: one 13-minute hearing and one 4-minute hearing are both in it.",
          after: "Eight minutes. Notice the 13 and the 4. Mention the spread, not only the average.",
        },
      },
      { say: "You will hear words you may not know, like continuance or plea. Write the phrases down as you hear them and look them up after. Do not guess." },
      { say: "The same row, every time, is what makes your notes countable. A fancy note on one case and nothing on the next cannot be added up later." },
      { say: "Treat people with care. Do not stare at, comment on or approach a defendant or family. Never speak to a juror or witness." },
      {
        check: {
          ask: "You recognize a neighbor in the courtroom as a defendant. What is the right thing to do?",
          replies: ['Say hello loudly so he knows you are there', 'Take a quick photo for your records', 'Post a note about it online', 'Keep it private, leave him out of your report, and give him space'],
          right: 3,
          why: "It is his private matter. A report needs numbers and patterns, not the names of people you know, and he should not hear about it from you.",
        },
      },
      { say: "Let's practice the notes before the real thing. Come to the staged scene, where Dale will run a short mock calendar while you fill your sheet." },
      {
        lab: {
          title: 'A mock calendar',
          at: 1,
          intro: "Come to the staged scene. Dale plays the clerk and the judge and will run two short cases. Take your notes as you would in a real room.",
          steps: [
            {
              do: 'Watch case one',
              see: "Dale, as clerk: 'Case 1, theft, one count. Defendant present, lawyer present. Plea of guilty entered. Sentencing set for June 9.' It takes four minutes.",
            },
            {
              do: 'Pick the fact',
              ask: 'Which note belongs in the facts column?',
              replies: ["'Guilty plea entered; sentencing June 9'", "'The defendant looked guilty'", "'The lawyer seemed lazy'"],
              right: 0,
              why: "The plea and the date were said aloud. The other two notes are impressions, and they go in the other column or nowhere.",
            },
            {
              do: 'Watch case two',
              see: "The defendant stands alone. The judge asks if he wants a lawyer. He says he cannot afford one. A public defender is appointed and the case is continued a week. It takes nine minutes.",
            },
            {
              do: 'Fill the row',
              ask: 'What should the row for case two say?',
              replies: ['No lawyer at first; public defender appointed; continued one week', 'Judge was kind; the system is broken', 'Poor man treated badly'],
              right: 0,
              why: "The row holds what happened in order. It lets a reader see that a lawyer was provided, which a verdict like 'treated badly' would hide.",
            },
            {
              do: 'Total the two cases',
              ask: 'What is the average length of the two cases?',
              replies: ['6.5 minutes', '13 minutes', '5 minutes'],
              right: 0,
              why: "4 + 9 = 13 minutes, divided by 2 cases is 6.5 minutes. Always add first, then divide by the number of cases.",
            },
          ],
          record: 'In your own words: what was hardest to keep out of your notes?',
          after: "Good. Even with a mock case, impressions creep in. The habit of catching them is the skill.",
        },
      },
      {
        explain: {
          ask: 'In your own words: why log every case call instead of only the interesting ones?',
          look: ['typical', 'bias', 'every', 'skewed'],
          model: "Interesting cases are rare. A report built only from them would give a skewed picture. Logging every case shows what a normal morning is really like.",
        },
      },
      { pause: PAUSE },
      { say: "Go do your watch this week. Next time we turn those raw rows into numbers you can trust." },
    ],
    recap: [
      'In the courtroom you are a quiet guest: security, silent phone, public seats, no recording, leave closed hearings.',
      'Fill the same row for every case and keep what you saw apart from what you thought.',
      'Log every case call in order; logging only the dramatic ones creates selection bias.',
      'An average hides a spread, so total your times and mention the shortest and longest.',
    ],
    words: [
      { term: 'gallery', means: 'the seats for the public at the back of a courtroom' },
      { term: 'bailiff', means: 'the officer who keeps order in the courtroom' },
      { term: 'selection bias', means: 'a skew from counting only some cases, such as the dramatic ones' },
      { term: 'case call', means: 'the moment one case is taken up on the calendar' },
      { term: 'impression', means: 'a feeling or guess, as opposed to something seen or heard' },
    ],
    homework: {
      deed: 'Watch a full morning calendar and log at least fifteen case calls',
      how: '1. Go to your court on the date you chose, or watch the court\'s official livestream.\n2. Arrive early, pass security, silence your phone and sit in the public seats.\n3. Fill one row for every case call, in order, for about two hours.\n4. Keep facts and impressions in separate columns.\n5. Do not record or name juveniles or victims. If your area has no open hearings, use an archived public video from a court\'s official channel.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'cj202-15',
    title: 'Your project: check, count and improve',
    minutes: 13,
    goals: [
      'Verify notes against the public record',
      'Turn rows into a few honest numbers',
      'Remove opinion, overreach and names from a draft',
    ],
    steps: [
      {
        say: "Raw notes are not a report. Today you clean them, check them against the record, count them and fix what is weak, while your memory is still fresh.",
        board: {
          title: 'CJ 202 · Lesson 15: Check and improve',
          lines: [
            'Clean the sheet the same day',
            'Verify against the docket',
            'Count: percents and averages',
            'Fix opinion, overreach and names',
          ],
        },
      },
      { say: "Start the same day. Fill blanks, spell out your shorthand, and mark anything you are unsure of. In a week you will not remember what a squiggle meant." },
      {
        say: "Then verify. Many courts post each docket online. Compare what you wrote with the record. If you cannot check it, mark it unverified.",
        board: {
          title: 'Check each row',
          lines: [
            'Does the charge match the docket?',
            'Are the times in a sensible order?',
            'Is the ruling what the docket shows?',
            'Did I guess anything? Mark it unverified',
          ],
        },
      },
      { say: "A mismatch is not a failure; it is the point of checking. Correct to the docket when they disagree, and write down which source you used." },
      { say: "Keep your own copy of the original notes. Edit a clean copy, so you can always go back and see what you actually wrote down that morning." },
      { say: "Check the arithmetic too. Redo every total and percent from the sheet, not from memory, and have a friend check one. Small slips are the common ones." },
      { say: "Look at the spread as well as the average. Mostly four-minute hearings and one forty-minute one tell a different story than a flat average." },
      {
        say: "Now count. Pick three numbers that answer your question. More numbers make a weaker report, not a stronger one.",
        board: {
          title: 'Three honest numbers',
          lines: [
            'A count: 9 of 20 had no lawyer at first call',
            'A share: 35 percent were continued',
            'An average: hearings ran 8 minutes, from 4 to 13',
            'Always show the count beside the percent',
          ],
        },
      },
      {
        solve: {
          title: 'The continuance rate',
          prompt: "You logged 20 case calls on one morning, and 7 were continued. What percent of the cases were continued?",
          answer: 35,
          tolerance: 0.01,
          unit: 'percent',
          hints: [
            'A percent is the part divided by the whole, times 100.',
            '7 ÷ 20 = 0.35.',
          ],
          solution: "7 ÷ 20 = 0.35, and 0.35 × 100 = 35 percent. Say it with the count too: 7 of 20, so the reader can check your arithmetic.",
          after: "Thirty-five percent. Always give the 7 of 20 beside the percent.",
        },
      },
      {
        check: {
          ask: "From your 20 cases, you write, 'Courts across the country continue 35 percent of their cases.' What is wrong?",
          replies: ['Nothing, the arithmetic is right', 'One morning in one court cannot speak for every court', 'Percents may not be used in reports', 'It should say 36 percent'],
          right: 1,
          why: "The math is fine but the claim is too wide. Say what you saw: in this court on this morning. A small sample cannot speak for the country.",
        },
      },
      {
        say: "Every report has limits, and saying them is a strength, not a weakness. A reader trusts you more when you say what your notes cannot show.",
        board: {
          title: 'Limits to state',
          lines: [
            'One court, one morning, one observer',
            'A small number of cases',
            'You heard only what was said aloud',
            'Cases may differ on other days or before other judges',
          ],
        },
      },
      { say: "Next, hunt for loaded words. 'Dragged', 'lazy', 'rigged' and 'proves' are conclusions in costume. Swap them for what you saw, or cut them." },
      {
        say: "Finally, sweep for privacy. Names of defendants and victims, and anything about a juvenile, come out. Case numbers stay on your private sheet.",
        board: {
          title: 'The fix list',
          lines: [
            'Replace opinion with what you saw or heard',
            'Mark anything unchecked as unverified',
            'Take out every name',
            'Add one sentence that states the limits',
            'Check every number twice',
          ],
        },
      },
      {
        check: {
          ask: "Which sentence is best to put in your report?",
          replies: ['Judges here are biased against poor people', "In 9 of 20 case calls the defendant had no lawyer beside him at the first call", 'The court clearly does not care about defendants', 'The system is rigged'],
          right: 1,
          why: "The second states a count the reader can check against your sheet. The others are conclusions you cannot support from one morning.",
        },
      },
      {
        code: {
          title: 'Fix the overreaching sentence',
          kind: 'write',
          prompt: "Rewrite the draft sentence in one to three sentences. Use a number from your log, say it was one court on one morning, and leave out the loaded words.",
          starter: "The judge was lazy and rushed through the cases, which proves the court is rigged.",
          tests: [
            { name: 'One to three sentences', sentences: [1, 3] },
            { name: 'Between 20 and 70 words', words: [20, 70] },
            { name: 'Uses a number from your log', uses: '\\d' },
            { name: 'Says it was one court or one morning', uses: 'one (court|day|morning)', flags: 'i' },
            { name: 'Says what you saw ("I logged," "I saw" or "I counted")', uses: 'I (logged|saw|counted|observed)', flags: 'i' },
            { name: 'Drops the loaded words', lacks: 'lazy|rigged|proves|biased', flags: 'i' },
          ],
          hints: [
            'Start with I logged and a number of case calls.',
            'Add one count or average, then a sentence about the limits.',
          ],
          solution: "I logged 20 case calls in one court on one Tuesday morning. Hearings averaged 8 minutes, and in 9 of the 20 the defendant had no lawyer beside him at the first call. This is one court on one morning, so it may not hold elsewhere.",
          review: "A sentence that states what the observer logged with numbers and a limit, in place of a conclusion about the judge or the system.",
          after: "Every word there can be checked against your sheet. That is the standard.",
        },
      },
      {
        note: {
          prompt: 'List three checks you will run on your own sheet before you write the report.',
          example: 'Compare five rows to the docket, total the times twice, and remove every name.',
        },
      },
      { pause: PAUSE },
      { say: "Clean it, check it, count it. Next time you write the report and decide who should see it." },
    ],
    recap: [
      'Clean your notes the same day and verify each row against the public docket, correcting to the record.',
      'Pick two or three numbers that answer your question, and give the count beside each percent.',
      'State your limits: one court, one morning, a small sample, and only what was said aloud.',
      'Replace loaded words with what you saw, remove every name, and check every number twice.',
    ],
    words: [
      { term: 'verify', means: 'to check a fact against a reliable source' },
      { term: 'unverified', means: 'not yet checked against a record' },
      { term: 'sample', means: 'the small part of something that you actually looked at' },
      { term: 'overreach', means: 'claiming more than your evidence can show' },
      { term: 'continuance rate', means: 'the share of cases that were delayed to a later date' },
    ],
    homework: {
      deed: 'Verify and count your log, and write a half-page of results',
      how: '1. Clean your sheet within a day: fill blanks and mark anything unsure.\n2. Check at least five rows against the court\'s public docket and correct any mismatch to the docket.\n3. Work out three numbers that answer your main question, each with its count.\n4. Write a short limits paragraph.\n5. Remove every name and loaded word. Keep the corrected sheet and the half-page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'cj202-16',
    title: 'Your project: write it up and show it',
    minutes: 13,
    goals: [
      'Write a two-page report that leads with the finding',
      'Choose who should see it and who should not',
      'Describe the project on a résumé and in an interview',
    ],
    steps: [
      {
        say: "Today you finish. You turn checked numbers into a short report, choose who sees it, and learn to describe the project on a résumé and aloud.",
        board: {
          title: 'CJ 202 · Lesson 16: Write it up and show it',
          lines: [
            'A two-page report that leads with the finding',
            'Who to show it to, and who not to',
            'The résumé line and the portfolio',
            'Your sixty-second story',
          ],
        },
      },
      {
        say: "Five parts fill the report. Write them in this order, because readers skim, and the point should come first.",
        board: {
          title: 'A two-page report',
          lines: [
            'Finding: your main result in one sentence',
            'Method: the court, the dates, the hours, how many cases',
            'What I saw: three numbers and one or two examples',
            'Limits: what this cannot tell the reader',
            'One question this raises, for the court or community',
          ],
        },
      },
      { say: "Lead with the finding, not the story of your morning. 'In one court, 9 of 20 defendants had no lawyer at first call' beats a scene." },
      { say: "Use numbers and one concrete example. A number tells the reader how common it was. An example, with no names, helps them picture it." },
      { say: "Be honest about method. Say which court, how many hours, how many cases, and what you could not see. That honesty is why a reader believes the rest." },
      { say: "End with a question, not a verdict. 'Why did 9 of 20 defendants have no lawyer at first call?' is fair. You cannot know the answer from one morning." },
      { say: "Show the report to a trusted person first: a teacher, a mentor or an honest friend. Then share it more widely if you choose." },
      { say: "Never send it to a judge or lawyer in a case still pending, or to anyone in a case you watched. Use general channels, like a court administrator." },
      {
        check: {
          ask: "Who should NOT be sent your court watch report?",
          replies: ['Your teacher or mentor', 'The court administrator\'s general office', 'A judge who is hearing a case you wrote about', 'A local community group'],
          right: 2,
          why: "Contacting a judge about a pending case is improper pressure, and it could hurt you and the case. Use general channels instead.",
        },
      },
      {
        say: "Now the résumé. Employers want a verb, a number and a result. Do not overclaim. You observed and wrote, so say that.",
        board: {
          title: 'On a résumé',
          lines: [
            'Court Observation Project, County Court',
            'Observed and logged 20 criminal case calls over 4 hours',
            'Calculated average hearing length and the continuance rate',
            'Wrote a two-page report; names removed',
          ],
        },
      },
      { say: "Put the report in a portfolio as a PDF with every name removed. Keep your blank observation sheet beside it. Employers can use the method." },
      {
        say: "In an interview, you get about a minute. Tell it in the same order as the report. Practice it out loud until it sounds like you, not a script.",
        board: {
          title: 'Say it in sixty seconds',
          lines: [
            'What I did: watched a morning calendar and logged it',
            'What I found: one number, with the count',
            'What it cannot show: one limit',
            'What I would do differently or look at next',
          ],
        },
      },
      {
        check: {
          ask: "Which résumé line best describes the project?",
          replies: ['Studied the criminal justice system', "Expert in court procedures", 'Observed and logged 20 case calls in County Court; wrote a two-page report', 'Worked in the court'],
          right: 2,
          why: "It has an honest verb, a number, a place and a product. The others are vague or overclaim, and a good interviewer will ask you to back them up.",
        },
      },
      { say: "If you liked the work, try a volunteer court watch group, an internship with a clerk's office or victim services, or a mock trial team." },
      { say: "In school, CJ 203 follows the case into corrections. CJ 301 asks why crime happens, and a paralegal certificate is a real path into court work." },
      {
        code: {
          title: 'The résumé line',
          kind: 'write',
          prompt: "Write one résumé bullet in one or two sentences. Use a verb, a number from your project, the court, and what you produced. Do not overclaim.",
          starter: "I am an expert in how courts work.",
          tests: [
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Between 15 and 50 words', words: [15, 50] },
            { name: 'Has a number', uses: '\\d' },
            { name: 'Names the court', uses: 'court', flags: 'i' },
            { name: 'Names what you produced (report or summary)', uses: 'report|summary', flags: 'i' },
            { name: 'Does not overclaim', lacks: 'expert|investigated|proved|exposed', flags: 'i' },
          ],
          hints: [
            'Start with a verb: observed, logged, calculated or wrote.',
            'Add a number and the court, then end with the report.',
          ],
          solution: "Observed and logged 20 criminal case calls over four hours in County Court. Calculated the average hearing length and the share continued, and wrote a two-page report.",
          review: "A résumé bullet an employer would believe: honest verbs, a number, the court named and a concrete product, with no overclaiming.",
          after: "That line is true, specific and checkable. A hiring manager can ask about every word.",
        },
      },
      {
        explain: {
          ask: 'In your own words, give the sixty-second version of your project: what you did, found and could not show.',
          look: ['watched', 'logged', 'found', 'limit'],
          model: "I watched a morning of criminal hearings and logged each case. I found a number, with the count. It cannot tell us about other courts or days, because it is one morning.",
        },
      },
      { pause: PAUSE },
      { say: "That is the project and the class. You watched a real court, counted what you saw and told it honestly. The next step is yours." },
    ],
    recap: [
      'A report leads with the finding, then method, what you saw, limits, and one honest question.',
      'Show it to a trusted person first, and never to a judge or party in a case still pending.',
      'On a résumé use an honest verb, a number, the court and the product, and never overclaim.',
      'In an interview, tell it in sixty seconds: what you did, found, could not show, and would do next.',
    ],
    words: [
      { term: 'finding', means: 'the main result of your project, stated in one sentence' },
      { term: 'method', means: 'how you gathered your information' },
      { term: 'portfolio', means: 'a collection of your work to show others' },
      { term: 'overclaim', means: 'to say your work shows more than it does' },
      { term: 'court administrator', means: 'the official who manages the business side of a court' },
    ],
    homework: {
      deed: 'Finish your report, send it to one trusted person and add the résumé line',
      how: '1. Write the two-page report: finding, method, what I saw, limits, one question.\n2. Check that every name is removed and every number matches your sheet.\n3. Save it as a PDF in a folder with your plan and your sheet.\n4. Send it to one trusted person, such as a teacher, a mentor or a friend, and ask what was unclear.\n5. Add your résumé line to your résumé.',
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
  {
    ask: 'A defendant faces three counts with maximums of 3, 2 and 1 years. A judge could run them consecutively. What is the most he could serve?',
    replies: ['3 years', '5 years', '6 years', '2 years'],
    right: 2,
    why: 'Consecutive terms add: 3 + 2 + 1 = 6 years. That is the ceiling, not a prediction, and concurrent terms would use only the longest.',
  },
  {
    ask: "At trial a witness says, 'My neighbor told me the defendant owned a gun,' and the prosecutor offers it to prove he owned one. What is the best objection?",
    replies: ['Hearsay', 'Leading', 'Asked and answered', 'Speculation'],
    right: 0,
    why: "It is an out-of-court statement offered to prove it is true. The neighbor, who could be cross-examined, is the better witness.",
  },
  {
    ask: 'A judge imposes 4 years and 2 years, concurrent, with credit for 6 months already served. How long remains?',
    replies: ['5 years 6 months', '1 year 6 months', '4 years', '3 years 6 months'],
    right: 3,
    why: 'Concurrent terms use the longest, 4 years. Subtract 6 months of credit to leave 3 years 6 months.',
  },
  {
    ask: 'A federal criminal judgment is entered on June 1. A notice of appeal is due in 14 days. Ignoring weekends, what is the last day?',
    replies: ['June 8', 'June 15', 'June 14', 'June 30'],
    right: 1,
    why: 'June 1 plus 14 days is June 15. A real deadline can shift for weekends, but a lawyer files early and never counts on it.',
  },
  {
    ask: "A caller asks a court clerk, 'Should my brother take the plea?' What may the clerk do?",
    replies: ['Give her opinion of the offer', 'Say what the judge would likely do', 'Read the sealed file to help', 'Say she cannot give legal advice and point to his lawyer or a self-help center'],
    right: 3,
    why: 'Clerks can explain procedure and point to resources. Advice is for lawyers, and a clerk who gives it can harm the caller and the court.',
  },
  {
    ask: "A paralegal's index shows documents at pages 1-30, 31-90 and 101-150 of a numbered discovery packet. How many pages are missing?",
    replies: ['9', '11', '10', '15'],
    right: 2,
    why: 'Pages 91 to 100 are not covered: 100 - 91 + 1 = 10. The paralegal flags the range to the attorney.',
  },
  {
    ask: "A deputy prosecutor reads a witness's statement that the man on video was much taller than the suspect. What must she do with it?",
    replies: ['Leave it out of the file', 'Ask the witness to remove it', 'Keep it private unless the defense asks', 'Flag it as favorable to the defense so it can be disclosed'],
    right: 3,
    why: 'Evidence that favors the defense must be disclosed under Brady v. Maryland. Hiding it can end the case and a career.',
  },
  {
    ask: "On the witness stand a lawyer asks what color the car outside was. You never looked at it. What is the best answer?",
    replies: ["'I did not notice the car.'", "'I think it was blue.'", "'It was probably dark.'", "'I don't remember anything.'"],
    right: 0,
    why: 'Say what you did not see, plainly. A guess can be used to discredit everything else you say.',
  },
  {
    ask: 'In a court watch you log only the hearings that seemed dramatic. What is the problem with your report?',
    replies: ['It will be too long', 'Nothing, since dramatic cases matter most', 'Selection bias: it will not show a typical morning', 'Courts forbid note-taking'],
    right: 2,
    why: 'Counting only some cases skews the picture. Log every case call in order so the numbers describe a normal morning.',
  },
  {
    ask: 'From one morning in one court you saw 7 of 20 cases continued. Which sentence is best for your report?',
    replies: ['Courts everywhere continue 35 percent of cases', 'In this court on this morning, 7 of 20 case calls were continued', 'The court wastes everyone\'s time', 'Judges delay cases on purpose'],
    right: 1,
    why: 'It gives the count and the limits. The others claim more than one morning can show or assign motives you could not observe.',
  },
];
