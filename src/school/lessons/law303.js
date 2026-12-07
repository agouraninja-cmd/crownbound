// LAW 303 — Evidence. Professor Araceli Zamudio, the Moot Court at Gavelrock
// (stations: 0 the bench, 1 the witness stand, 2 the jury box; Odessa the clerk,
// Dutch the bailiff, Walt the witness). What a jury may hear, under the Federal
// Rules of Evidence (the model for most states; where a state differs the lesson
// says to check). Relevance, witnesses and credibility, hearsay and its
// exceptions, exhibits, experts and privileges. The running case is Ortiz v.
// Fastlane Delivery, as in LAW 301. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'law303-1',
    title: 'Relevance, and when relevant evidence stays out',
    minutes: 14,
    goals: [
      'Test a piece of evidence for relevance',
      'Weigh probative value against unfair prejudice',
      'Name the common rules that keep relevant evidence out',
    ],
    steps: [
      {
        say: 'Welcome to Evidence. A trial is a fight over facts, and these rules decide what a jury hears. Learn them and you will ask: how do they know?',
        board: {
          title: 'LAW 303 · Lesson 1: Relevance',
          lines: [
            'The Federal Rules of Evidence: the model for most states',
            'Step 1: Is it relevant? (Rules 401, 402)',
            'Step 2: Is there a reason to keep it out? (403 and more)',
            'An objection must be timely and specific (Rule 103)',
          ],
        },
      },
      { say: 'Step one is relevance. Evidence is relevant if it has any tendency to make a fact more or less probable, and the fact matters to the case.' },
      {
        say: 'Look at how low that bar is. Evidence does not have to prove a fact. It only has to move the odds a little.',
        board: {
          title: 'Relevance (Rule 401)',
          lines: [
            'Any tendency to make a fact more or less probable',
            'The fact must matter to the case: “of consequence”',
            'Low bar: one brick in the wall is enough',
            'Irrelevant evidence is never admissible (Rule 402)',
          ],
        },
      },
      { say: '“Of consequence” comes from the law of the claim. Maria must prove duty, breach, cause and harm. The light’s color matters; Dale’s hair color doesn’t.' },
      {
        check: {
          ask: 'A witness says Dale was ten minutes late for his delivery. Is it relevant to whether he ran the light?',
          replies: [
            'No: lateness does not prove he ran the light',
            'Yes: it makes hurrying, and so running the light, somewhat more probable',
            'No: it is character evidence',
            'Yes: it proves he ran the light',
          ],
          right: 1,
          why: 'Relevance needs only some tendency. Hurry makes risky driving a bit more likely. It is weak, which matters later, but weak is not irrelevant.',
        },
      },
      { say: 'Rule 402: relevant evidence comes in unless the Constitution, a statute or another rule says no. The rest of this unit is a list of reasons to say no.' },
      {
        say: 'The first reason is Rule 403. A judge may exclude relevant evidence if its value is substantially outweighed by certain dangers.',
        board: {
          title: 'Rule 403: weighing',
          lines: [
            'Probative value: how much it moves the odds',
            'Against: unfair prejudice, confusion, misleading the jury',
            '  undue delay, wasted time, needless repetition',
            'Only if substantially outweighed: leans toward letting in',
          ],
        },
      },
      { say: 'Unfair prejudice does not mean damaging. All good evidence damages somebody. It means a pull toward deciding on anger or sympathy instead of proof.' },
      { say: 'A judge can soften evidence instead of excluding it: admit part, or give a limiting instruction (Rule 105): “consider this only for that purpose.”' },
      {
        say: 'Other rules keep out relevant things for policy reasons. Best known: character evidence, proving what he did by what kind of man he is.',
        board: {
          title: 'Other acts (Rule 404)',
          lines: [
            'Not allowed: “He did it before, so he’s that type”',
            'Allowed for another purpose: motive, intent, plan,',
            '  identity, knowledge, absence of mistake',
            'Name the purpose; criminal cases also need notice',
          ],
        },
      },
      {
        check: {
          ask: 'Maria offers Dale’s two old speeding tickets to show he is a reckless driver who ran this light. What is the likely ruling?',
          replies: [
            'Excluded: it shows only careless character, which Rule 404 bars here',
            'Admitted: it is relevant',
            'Admitted if the jurors promise to be fair',
            'Excluded: tickets are never evidence',
          ],
          right: 0,
          why: '“He speeds, so he ran the light” is the forbidden chain of reasoning: character to conduct. No other purpose, such as identity or plan, fits here.',
        },
      },
      {
        say: 'Some rules protect what we want people to do. Fixing a hazard or settling a dispute would be risky if the fix or offer could be used against you.',
        board: {
          title: 'Kept out for policy',
          lines: [
            '407: fixes made after the accident (to prove fault)',
            '408: offers to settle a disputed claim (to prove liability)',
            '411: liability insurance (to prove fault)',
            'Other purposes may still be allowed',
          ],
        },
      },
      { say: 'Notice “to prove fault.” These limit the purpose, not the fact. Fastlane’s new phone rule could still show who controlled the vans, if disputed.' },
      { say: 'Last, how to object. Rule 103: be timely and state a specific ground, unless obvious. If evidence is excluded, make an offer of proof.' },
      {
        check: {
          ask: 'A lawyer says only “Objection” and the judge overrules. On appeal she argues the evidence was hearsay. What is the problem?',
          replies: [
            'None: any objection is enough',
            'Hearsay cannot be raised on appeal',
            'Objections must be written',
            'She gave no specific ground, so the issue is usually not preserved',
          ],
          right: 3,
          why: 'Rule 103 requires the ground to be stated, unless the context makes it plain. Otherwise the trial judge never had a chance to rule on it.',
        },
      },
      {
        lab: {
          title: 'Four offers, four rulings',
          at: 0,
          intro: 'Come up to the bench. You are the judge today. Odessa hands you four items the lawyers want to show the jury in Ortiz v. Fastlane.',
          steps: [
            {
              do: 'Offer 1: Walt’s account of the signal',
              ask: 'Walt will say he saw the light turn red before the van entered. Your ruling?',
              replies: [
                'Admit: it goes straight to breach',
                'Exclude: Walt is not a party',
                'Exclude: it is too damaging',
              ],
              right: 0,
              why: 'It makes a fact of consequence, the red light, more probable. Damaging is not unfair prejudice, and non-parties testify all the time.',
            },
            {
              do: 'Offer 2: Dale’s old tickets',
              ask: 'Maria offers Dale’s speeding tickets from years ago to show he drives carelessly. Ruling?',
              replies: [
                'Admit: they are public records',
                'Exclude: character offered to show he acted in line with it',
                'Admit: any bad act is relevant',
              ],
              right: 1,
              why: 'Rule 404: other acts cannot show someone’s character in order to prove he did it again today. Being a public record does not get around Rule 404.',
            },
            {
              do: 'Offer 3: Fastlane’s new phone rule',
              ask: 'Maria offers a rule Fastlane adopted after the crash, to prove it was careless before. Ruling?',
              replies: [
                'Admit: it shows Fastlane knew phones were a problem',
                'Admit: policies are public',
                'Exclude for that purpose: a later fix (Rule 407)',
              ],
              right: 2,
              why: 'Rule 407 bars a later fix to prove negligence, so companies can improve safety without handing over evidence. It may come in for control, if disputed.',
            },
            {
              do: 'Offer 4: the $5,000 offer',
              ask: 'Before suit, Fastlane offered Maria $5,000 to settle. She offers it to show Fastlane admits fault. Ruling?',
              replies: [
                'Exclude: a settlement offer cannot prove fault or amount (Rule 408)',
                'Admit: it is an admission',
                'Admit if Fastlane’s lawyer made it',
              ],
              right: 0,
              why: 'Rule 408 protects honest settlement talks. Without it, no one would offer a dollar. The same words might come in for another purpose, such as proving bias.',
            },
            {
              do: 'Hand the rulings back',
              see: 'Odessa stamps each. “Relevance gets it in the door,” she says. “Everything else is a reason to close it, and most reasons are narrow.”',
            },
          ],
          record: 'In your own words: what is the difference between damaging evidence and unfairly prejudicial evidence?',
          after: 'Relevant first, then ask what rule might keep it out. Run that two-step on every item in this unit.',
        },
      },
      {
        code: {
          title: 'Argue for admitting it',
          kind: 'write',
          prompt: 'You are the prosecutor. A defendant is charged with forging a check on a stolen checkbook. Argue under Rule 404(b) for admitting that he forged two earlier checks using the same unusual trick. Name a proper purpose, not “he is a forger.”',
          starter: 'Your Honor, the defendant is the kind of person who forges checks.',
          tests: [
            { name: 'Cites Rule 404(b)', uses: '404\\(b\\)' },
            { name: 'Names a permitted purpose', uses: '\\b(identity|plan|intent|knowledge|motive|absence of mistake|common scheme|modus operandi)\\b', flags: 'i' },
            { name: 'Ties it to the same trick', uses: '\\b(same|identical|unusual|distinctive|signature)\\b', flags: 'i' },
            { name: 'Avoids pure character reasoning', lacks: 'kind of person|type of person|bad person|criminal type|he is a forger', flags: 'i' },
            { name: '2 to 5 sentences', sentences: [2, 5] },
            { name: '30 to 110 words', words: [30, 110] },
          ],
          hints: [
            'The earlier forgeries must show something other than “he is bad”: that he is the same person, or the same plan.',
            'Your Honor, under Rule 404(b) the earlier checks are offered to prove identity. Each was forged with the same unusual … so …',
          ],
          solution: 'Your Honor, under Rule 404(b) the State offers the two earlier checks to prove identity, not character. Each was forged with the same unusual trick of altering the payee line with a chemical wash. That shared, distinctive method makes it more probable that the same person forged this check. The jury may consider it only for that purpose.',
          review: 'Strong answers use a Rule 404(b) purpose, usually identity or plan, and point to a distinctive shared detail. They never argue that the defendant is the type. Offering a limiting instruction is a plus.',
          after: 'That is the move: a different chain of reasoning, one that does not pass through “he is a bad person.”',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: what does unfair prejudice mean, and why does Rule 403 say “substantially” outweighed?',
          look: ['emotion', 'proof', 'weigh', 'probative', 'admit'],
          model: 'Unfair prejudice is a pull to decide on emotion or an improper basis, not just harm to a side. Rule 403 says “substantially” so close calls come in: evidence is excluded only when its dangers clearly outweigh its value.',
        },
      },
      { say: 'That is the filter every item passes through: relevant, then not excluded. Next, the people who bring the facts to the jury: witnesses.' },
    ],
    recap: [
      'Evidence is relevant if it has any tendency to make a fact of consequence more or less probable. Irrelevant evidence is never admitted.',
      'Rule 403 excludes relevant evidence only when unfair prejudice, confusion or waste substantially outweighs its value. “Damaging” is not “unfair.”',
      'Rules 404, 407, 408 and 411 limit the purposes: not character, not a later fix, not a settlement offer, not insurance, to prove fault.',
    ],
    words: [
      { term: 'relevant', means: 'having any tendency to make a fact of consequence more or less probable' },
      { term: 'probative value', means: 'how much a piece of evidence helps prove a fact' },
      { term: 'unfair prejudice', means: 'a pull toward deciding on emotion or an improper basis' },
      { term: 'limiting instruction', means: 'the judge’s direction to use evidence only for one purpose' },
      { term: 'character evidence', means: 'proof of what kind of person someone is, offered to show how he acted' },
      { term: 'offer of proof', means: 'a statement of what excluded evidence would have shown, to preserve the issue' },
    ],
    homework: {
      deed: 'Test five claims you hear this week with the relevance two-step',
      how: 'Pick five arguments from news, social media or class. For each, write: the fact it says it proves, the evidence offered, whether it moves the odds (relevant), and one reason a judge might still keep it out. About twenty minutes.',
      link: 'https://www.law.cornell.edu/rules/fre',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'law303-2',
    title: 'Witnesses: who may testify, and attacking credibility',
    minutes: 14,
    goals: [
      'Say who may testify and what a witness may say',
      'Tell a lay opinion from speculation',
      'Choose the right way to attack a witness’s credibility',
    ],
    steps: [
      {
        say: 'A fact reaches the jury through a person. Today: who may testify, what they may say, and how the other side attacks what they say.',
        board: {
          title: 'Lesson 2: Witnesses',
          lines: [
            'Competent: nearly anyone may testify (Rule 601)',
            'Personal knowledge: only what he perceived (Rule 602)',
            'Lay opinion: what a person can fairly see (Rule 701)',
            'Credibility is always open to attack (Rule 607)',
          ],
        },
      },
      { say: 'Competence is easy. Federal rules let every person testify, children too; the jury judges accuracy. On state-law claims, state rules may add limits.' },
      { say: 'The witness must promise to tell the truth, by oath or affirmation. Odessa swears each one in. No particular words are needed; the promise counts.' },
      { say: 'The key rule is personal knowledge: a witness may testify only to what he perceived himself. Walt saw the van. He can’t say what Dale was thinking.' },
      {
        check: {
          ask: 'Walt says, “The driver must have been thinking about his boss.” What is the best objection?',
          replies: [
            'Hearsay',
            'Lack of personal knowledge: he is speculating',
            'Relevance: nothing about a boss matters',
            'The best evidence rule',
          ],
          right: 1,
          why: 'Walt could not perceive Dale’s thoughts. Rule 602 limits a witness to what he saw, heard or otherwise perceived.',
        },
      },
      { say: 'Witnesses may give some opinions. A lay opinion must rest on what the witness perceived, help the jury, and need no training. That is Rule 701.' },
      {
        say: 'Everyday judgments like speed and mood are fine. Anything that needs training moves to Rule 702, and an expert.',
        board: {
          title: 'Lay opinion (Rule 701)',
          lines: [
            'OK: “It was going about 45.” (from what he saw)',
            'OK: “She looked scared.” (everyday perception)',
            'OK: “That was Dale’s voice.” (he knows it)',
            'Not OK: “A worn pad failed.” (needs an expert)',
          ],
        },
      },
      { say: 'Now credibility. Any party may attack any witness, even its own. Whether to believe a witness is the jury’s call; attacking is how you shape it.' },
      {
        say: 'There are five classic ways to attack a witness. Learn them as a list. You will use the list for the rest of your life.',
        board: {
          title: 'Five ways to attack credibility',
          lines: [
            'Bias or interest: a reason to favor one side',
            'Perception: could he see or hear it?',
            'Memory: how long ago? how sure?',
            'Prior inconsistent statement (Rule 613)',
            'Untruthful character or a conviction (608, 609)',
          ],
        },
      },
      { say: 'Bias is never collateral, which means you may always prove it. If Walt denies he is Maria’s cousin, a second witness can show that he is.' },
      { say: 'Prior inconsistent statements: ask what he said before. If he denies it, you may prove it another way, but he must get a chance to explain or deny it.' },
      {
        check: {
          ask: 'A lawyer wants to prove Walt’s earlier, contradictory deposition answer with the transcript, if he denies it. What does Rule 613(b) require?',
          replies: [
            'Nothing: the transcript is automatically in',
            'Walt must be given a chance to explain or deny it',
            'Walt must agree it is accurate',
            'The judge must first read the transcript',
          ],
          right: 1,
          why: 'Rule 613(b) lets you prove a prior inconsistent statement with outside evidence only if the witness has a chance to explain or deny it.',
        },
      },
      { say: 'Rule 608: on cross you may ask about specific lies, but must accept the answer, with no outside proof. The other side may then show honest reputation.' },
      {
        say: 'Convictions are Rule 609. The crime decides the road.',
        board: {
          title: 'Convictions (Rule 609)',
          lines: [
            'Dishonest crime (perjury, fraud): comes in, any sentence',
            'Other felony: comes in, if Rule 403 balancing allows',
            'Other misdemeanor (assault, say): stays out',
            'Over 10 years old: only if value substantially outweighs',
            '  prejudice',
          ],
        },
      },
      { say: 'Ten years run from the conviction or release from prison, whichever is later. A criminal defendant who testifies gets more protection.' },
      {
        check: {
          ask: 'A non-party witness was convicted nine years ago of felony burglary. What does Rule 609 say?',
          replies: [
            'Never usable: burglary is not about honesty',
            'Automatically admissible',
            'Usable only if she is a party',
            'Admissible, subject to the judge’s Rule 403 balancing',
          ],
          right: 3,
          why: 'A felony within ten years goes to the jury for credibility subject to Rule 403. Only dishonest crimes are automatic. Over ten years old is a harder test.',
        },
      },
      {
        lab: {
          title: 'Walt takes the stand',
          at: 1,
          intro: 'Come to the witness stand. Walt will testify, and you are the judge. For each thing he says, you decide how the rules treat it.',
          steps: [
            {
              do: 'Let Odessa swear him in',
              see: 'Walt raises his hand. “Do you swear to tell the truth?” “I do.” That is the oath: the promise that lets him testify.',
            },
            {
              do: 'Hear his opinion on speed',
              ask: 'Walt says, “That van was doing about 45.” Is that allowed?',
              replies: [
                'Yes: lay opinion from what he saw (Rule 701)',
                'No: only experts may give speeds',
                'No: opinions are never allowed',
              ],
              right: 0,
              why: 'Estimating speed from what you saw is an everyday judgment, so Rule 701 allows it. Working it out from skid marks would need an expert.',
            },
            {
              do: 'Hear his guess about the company',
              ask: 'Walt adds, “That company clearly never maintained those brakes.” A lawyer objects. Ruling?',
              replies: [
                'Overruled: he is a witness',
                'Sustained: no personal knowledge (Rule 602)',
                'Sustained: it is hearsay',
              ],
              right: 1,
              why: 'Walt was at a bus stop. He has no way to know how a company kept its brakes. He is speculating.',
            },
            {
              do: 'Ask about his family',
              ask: 'It comes out that Walt is Maria’s cousin. How can the other side use it?',
              replies: [
                'It is collateral and cannot be proved',
                'It shows bias, and may be proved even if he denies it',
                'Relatives may not testify',
              ],
              right: 1,
              why: 'A reason to favor one side is always fair to show. Bias is never a collateral matter.',
            },
            {
              do: 'Read his deposition',
              ask: 'Walt swore in deposition, “I only saw cars on Oak Avenue start moving.” Now he says he saw the light turn red. How does it come in?',
              replies: [
                'As a hearsay exception',
                'As character evidence',
                'As a prior inconsistent statement: his own earlier words',
              ],
              right: 2,
              why: 'Rule 613: you may confront him with what he said before. If he swore to it at a deposition, the jury may even take it as proof (Rule 801(d)(1)(A)).',
            },
          ],
          record: 'In your own words: which of the five ways did you see, and what did each prove?',
          after: 'Knowledge, opinion, bias and a prior statement: that is most of a cross-examination in one witness.',
        },
      },
      {
        solve: {
          title: 'Which convictions come in?',
          prompt: 'A non-party witness has five convictions: (a) felony perjury, 3 years ago; (b) felony burglary, 4 years ago; (c) misdemeanor assault, 1 year ago; (d) misdemeanor false statement to police, 2 years ago; (e) felony fraud, released 15 years ago. How many come in automatically, with no balancing by the judge?',
          answer: 2,
          hints: [
            'Only crimes whose elements require proving a dishonest act or false statement are automatic, whatever the sentence. Check each one.',
            'Perjury and false statement qualify. (e) is a dishonest crime but over ten years old, so a harder test applies.',
          ],
          solution: '(a) perjury and (d) false statement are dishonest crimes: automatic under 609(a)(2). (b) felony burglary is subject to Rule 403 balancing. (c) a misdemeanor assault is out. (e) is over ten years old, so Rule 609(b) applies. Two.',
          after: 'Honesty crimes are the clean cases. Everything else asks the judge to weigh.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the five ways to attack a witness, in your own words, with a sample question for each.',
          example: 'Bias: “You and the plaintiff are cousins?” Memory: “That was a year ago?”',
        },
      },
      { say: 'Good. Credibility is how trials are really decided. Next: the biggest and strangest rule of all, hearsay.' },
    ],
    recap: [
      'Nearly anyone may testify, under oath, to what he personally perceived. A lay opinion must rest on his own perception and not need special training.',
      'Credibility may be attacked by bias, poor perception or memory, prior inconsistent statements, and untruthful character or convictions.',
      'Under Rule 609, crimes of dishonesty are admitted automatically; other felonies, subject to Rule 403; misdemeanors that are not dishonest stay out.',
    ],
    words: [
      { term: 'personal knowledge', means: 'knowledge a witness gained by seeing, hearing or otherwise perceiving something himself' },
      { term: 'lay opinion', means: 'an everyday opinion from a non-expert, based on what he perceived' },
      { term: 'impeachment', means: 'attacking the credibility of a witness' },
      { term: 'bias', means: 'a reason to favor one side, such as family ties or money' },
      { term: 'prior inconsistent statement', means: 'something a witness said earlier that contradicts his testimony' },
      { term: 'collateral matter', means: 'a side issue that cannot be proved with outside evidence' },
    ],
    homework: {
      deed: 'Watch a real witness being cross-examined and name the attack',
      how: 'Find a video of a real or filmed cross-examination (many state courts and law schools post them). For ten minutes, list each attack you hear and match it to one of the five ways: bias, perception, memory, prior inconsistent statement, character.',
      link: 'https://www.law.cornell.edu/rules/fre/article_VI',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'law303-3',
    title: 'Hearsay and its main exceptions',
    minutes: 14,
    goals: [
      'Define hearsay and spot it',
      'Say when words are not hearsay',
      'Name the common exceptions and use them',
    ],
    steps: [
      {
        say: 'Hearsay is the most tested rule in evidence and the most misunderstood. Do not ask whether it is gossip. Ask four questions, in order.',
        board: {
          title: 'Lesson 3: The four hearsay questions',
          lines: [
            '1. Was it said out of court (not by the witness now)?',
            '2. Is it offered to prove the TRUTH of what it says?',
            '3. Does the rule define it as “not hearsay”? (801(d))',
            '4. Does an exception apply? (803, 804, 807)',
          ],
        },
      },
      { say: 'Rule 801: hearsay is an out-of-court statement offered to prove the truth of what it says. It is inadmissible unless a rule says otherwise.' },
      { say: 'Why? The speaker was not under oath, not before the jury, and cannot be cross-examined about memory, perception or honesty. That is the worry.' },
      { say: 'Example: Walt says, “A woman next to me yelled, ‘He hit her!’” Offered to prove he hit her, it is hearsay. Her words are being used for their truth.' },
      {
        say: 'Now the key. The same words can be non-hearsay if they are offered for something else.',
        board: {
          title: 'Not offered for the truth',
          lines: [
            'Effect on the listener: why the officer went to Mill St.',
            'Verbal acts: “I accept.” The words ARE the act',
            'Notice or warning: the tenant was told',
            'Impeachment: only THAT he said it, not that it is true',
          ],
        },
      },
      {
        check: {
          ask: 'A landlord told a tenant, “Pay by the first or you’re out.” The tenant testifies to it to show he had been warned. Is it hearsay?',
          replies: [
            'Yes: it was said out of court',
            'No: it is not offered for its truth; it shows the warning',
            'Yes: the landlord was not under oath',
            'No: a landlord’s words are never hearsay',
          ],
          right: 1,
          why: 'The point is that the warning was given, not whether the landlord told the truth. Words offered for their effect are not hearsay.',
        },
      },
      {
        say: 'Rule 801(d)(2) defines some statements as not hearsay at all. The biggest: what the other side itself said, offered against it.',
        board: {
          title: 'Opposing party’s statement (801(d)(2))',
          lines: [
            'His own words, offered against him',
            'Words he adopted as his own',
            'His agent’s or employee’s, on a matter within the job',
            'It need not have been against his interest when said',
          ],
        },
      },
      { say: 'So Dale’s words to Walt, “I looked at my phone,” come in against Dale. As an employee’s statement about his job, they come in against Fastlane too.' },
      { say: 'Also non-hearsay, if he testifies: his earlier sworn statement that he now contradicts, and some consistent ones that rebut a charge of lying.' },
      {
        say: 'Then come the exceptions. Rule 803 lists those where the speaker need not be unavailable. Each rests on a reason the words are likely trustworthy.',
        board: {
          title: 'Common exceptions (Rule 803)',
          lines: [
            'Present sense impression: said as it happens',
            'Excited utterance: said under a startling event’s stress',
            'State of mind or body: “my wrist hurts”',
            'Statements for medical diagnosis or treatment',
            'Business records, kept in the regular course',
          ],
        },
      },
      { say: 'Excited utterance is the best known. A bystander screaming at a crash has no time to make up a story. That is why the words are trusted.' },
      { say: 'Business records need a witness or certificate: made near the time by someone who knew, kept in the regular course, as a regular practice.' },
      {
        check: {
          ask: 'Right after the crash a bystander screams, “That van flew through the red light!” Walt repeats it at trial. Best argument for admission?',
          replies: [
            'It is not hearsay because she is not a party',
            'Excited utterance: she spoke under the stress of a startling event',
            'It is a business record',
            'It is a statement against interest',
          ],
          right: 1,
          why: 'Rule 803(2) trusts words spoken under the stress of a startling event. Being a non-party does not make words non-hearsay.',
        },
      },
      { say: 'Rule 804 adds exceptions when the speaker is unavailable: former testimony, a dying person’s statement about his death, a statement against interest.' },
      { say: 'Hearsay inside hearsay needs a reason for each layer: a police report, then the bystander quoted in it. Criminal cases add a Sixth Amendment limit.' },
      {
        check: {
          ask: 'A chart (a business record) says, “Patient says a neighbor told her the van ran the light.” Does the chart’s exception admit the neighbor’s words?',
          replies: [
            'Yes: the whole chart comes in',
            'Yes: the nurse wrote it',
            'Only if the nurse is unavailable',
            'No: that layer needs its own exception; the chart’s covers only the nurse’s',
          ],
          right: 3,
          why: 'Rule 805: each layer of hearsay needs its own exception. The business record covers the chart. The neighbor’s words were not made in the regular course of the hospital’s business.',
        },
      },
      {
        lab: {
          title: 'Hearsay objections at the bench',
          at: 0,
          intro: 'Come up to the bench. Maria’s lawyer keeps asking Walt what other people said. Odessa reads each question, and you rule on the objection.',
          steps: [
            {
              do: 'Question 1: the bystander',
              ask: 'Walt repeats a bystander’s scream, “He hit her!”, for its truth. Hearsay objection. Ruling?',
              replies: [
                'Sustained: hearsay, and no exception fits',
                'Overruled: excited utterance (803(2))',
                'Overruled: it is not hearsay if the speaker is a bystander',
              ],
              right: 1,
              why: 'It is hearsay, but the exception for excited utterances applies: a bystander shouting seconds after the crash.',
            },
            {
              do: 'Question 2: what Dale said',
              ask: 'Dale told Walt at the scene, “I looked at my phone.” Maria offers it against Fastlane. Ruling?',
              replies: [
                'Overruled: Fastlane’s employee, on his job, offered against Fastlane',
                'Sustained: Dale is not a party',
                'Sustained: Dale was not under oath',
              ],
              right: 0,
              why: 'Rule 801(d)(2)(D): a statement by a party’s employee on a matter within his job, offered against the party, is not hearsay.',
            },
            {
              do: 'Question 3: Walt’s wife',
              ask: 'Walt’s wife told him that night that Dale was drunk. Offered to prove he was. Ruling?',
              replies: [
                'Overruled: spouses are reliable',
                'Overruled: it is not hearsay',
                'Sustained: hearsay with no exception',
              ],
              right: 2,
              why: 'It is an out-of-court statement offered for its truth, and nothing in Rule 803 fits. A spouse’s word gets no special treatment.',
            },
            {
              do: 'Question 4: the 911 call',
              ask: 'Walt says he called 911 because a woman screamed, “There’s been a crash!” It is offered to explain why he called. Ruling?',
              replies: [
                'Sustained: hearsay',
                'Overruled: not offered for its truth; it explains his action',
                'Sustained: double hearsay',
              ],
              right: 1,
              why: 'The words explain why Walt acted, not whether there was a crash. Offered for effect on the listener, they are not hearsay.',
            },
            {
              do: 'Hand back the sheet',
              see: 'Odessa nods. “Four questions, in order,” she says. “If you can’t say what the words are being used for, you can’t rule.”',
            },
          ],
          record: 'In your own words: what are the four hearsay questions?',
          after: 'Purpose first. The same words can be hearsay in one hand and fine in another.',
        },
      },
      {
        solve: {
          title: 'How many are not hearsay?',
          prompt: 'Five offers. How many are NOT hearsay? (a) Jim says Mari told him, “The light was red,” to prove it. (b) Jim says the seller said, “I’ll sell it for $4,000,” to show an offer was made. (c) Maria offers Dale’s text, “I was on my phone,” against Dale to prove it. (d) An officer says dispatch reported a crash, to explain why she went. (e) A man says a neighbor said the driver was drunk, to prove it.',
          answer: 3,
          hints: [
            'For each, ask: is it offered for its truth? If not, or if it is the other side’s own statement, it is not hearsay.',
            '(a) and (e) are offered for truth with no exception named. (b) is a verbal act, (c) is the opposing party’s statement, (d) shows effect on the listener.',
          ],
          solution: '(a) and (e) are hearsay. (b) the words themselves are the offer: a verbal act. (c) is an opposing party’s statement. (d) is offered for its effect on the officer. Three are not hearsay.',
          after: 'Three of five are not hearsay. That is why “it’s hearsay!” is not always the right objection.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: why can the same words be hearsay in one case and not hearsay in another?',
          look: ['truth', 'purpose', 'offered', 'effect', 'out of court'],
          model: 'Hearsay depends on why the words are offered. If they are offered to prove what they say, they are hearsay. If the point is that they were said, or what they did to the listener, they are not.',
        },
      },
      { say: 'You now have the rule and the four questions. Last lesson: how things and experts get in, and what a witness may refuse to say.' },
    ],
    recap: [
      'Hearsay is an out-of-court statement offered for its truth. Ask four questions: out of court, for the truth, defined as non-hearsay, any exception.',
      'Words offered for another purpose, such as notice, effect on a listener or a verbal act, are not hearsay. Nor is an opposing party’s own statement.',
      'Main exceptions: present sense impression, excited utterance, state of mind or body, medical treatment, business records. Each layer needs its own.',
    ],
    words: [
      { term: 'hearsay', means: 'an out-of-court statement offered to prove the truth of what it says' },
      { term: 'declarant', means: 'the person who made the out-of-court statement' },
      { term: 'excited utterance', means: 'a statement made under the stress of a startling event' },
      { term: 'party opponent', means: 'the other side; its own statements are not hearsay when offered against it' },
      { term: 'business record', means: 'a record kept in the regular course of business, admitted as an exception' },
      { term: 'verbal act', means: 'words that are themselves the legal act, like an offer or a promise' },
      { term: 'unavailable', means: 'dead, privileged, missing, or otherwise not able to testify' },
    ],
    homework: {
      deed: 'Sort ten things you heard today into hearsay and not hearsay',
      how: 'Write down ten statements someone told you, or you read, today. For each, say: out of court? offered for its truth? If you used it to prove something, name the exception that might let it in. Fifteen minutes.',
      link: 'https://www.law.cornell.edu/rules/fre/rule_801',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'law303-4',
    title: 'Exhibits, experts and privileges',
    minutes: 14,
    goals: [
      'Lay the foundation to admit a photo, a document or an object',
      'Explain when an expert may testify',
      'Say what a privilege protects and when it is lost',
    ],
    steps: [
      {
        say: 'Last lesson. Things, experts and secrets: how an exhibit gets in, who counts as an expert, and what a witness may refuse to say.',
        board: {
          title: 'Lesson 4: Exhibits, Experts, Privileges',
          lines: [
            'Authenticate it: is it what you say it is? (Rule 901)',
            'Originals for what a writing says (Rule 1002)',
            'Experts: qualified, reliable, helpful (Rule 702)',
            'Privileges: protected conversations (Rule 501)',
          ],
        },
      },
      { say: 'An exhibit is real evidence (the object), a document, or a demonstrative aid like a diagram. Each starts the same way: someone must vouch for it.' },
      { say: 'Authentication, Rule 901: the side offering an item must produce enough evidence for a jury to find it is what the side claims. That is a low bar.' },
      {
        say: 'Here are the usual ways. A witness who knows the item usually does it.',
        board: {
          title: 'Authenticating (Rule 901(b))',
          lines: [
            'A witness with knowledge: “That is my letter.”',
            'A photo: “It fairly and accurately shows the corner.”',
            'Distinctive content: only the sender knew these facts',
            'A process or system: a camera, a bank’s log',
            'Chain of custody, for things that could be altered',
          ],
        },
      },
      { say: 'Some items prove themselves (Rule 902): certified public records, certified business records, newspapers, notarized papers. No witness needed.' },
      {
        check: {
          ask: 'Maria’s lawyer wants a photo of Mill Street and Oak Avenue admitted. Who can authenticate it?',
          replies: [
            'Only the photographer',
            'Only a police officer',
            'Anyone who knows the scene and says the photo fairly and accurately shows it',
            'No one: photos are never admitted',
          ],
          right: 2,
          why: 'A photo is authenticated by someone who knows the scene and can say it fairly and accurately shows it. The photographer is one way, not the only way.',
        },
      },
      { say: 'Rule 1002, the original-document rule: to prove what a writing says, offer the original. Duplicates are fine unless disputed. It covers contents only.' },
      { say: 'Offering an exhibit has steps: mark it, show the other side, lay the foundation, offer it, await the ruling. In LAW 402 you practice it standing up.' },
      { say: 'Now experts. A person with specialized knowledge may give an opinion, but the judge is the gatekeeper: Rule 702 and the 1993 Daubert case.' },
      {
        say: 'Since 2023 the rule says the side offering the expert must show the judge it is more likely than not that every one of these is met.',
        board: {
          title: 'Experts (Rule 702)',
          lines: [
            'Qualified by knowledge, skill, training or education',
            'Will help the jury understand something',
            'Based on sufficient facts or data',
            'Reliable method, reliably applied to THIS case',
            'The judge decides, before the jury hears it',
          ],
        },
      },
      { say: 'Judges ask: was the method tested, peer reviewed, with a known error rate and wide acceptance? Some states use an older acceptance test.' },
      { say: 'An expert may rely on facts that experts in her field normally rely on, even if inadmissible, and must explain her basis on cross-examination.' },
      {
        check: {
          ask: 'A mechanic with twenty years’ experience wants to testify that the van’s worn brake pads caused a failure. Which rule governs?',
          replies: [
            'Rule 701, lay opinion',
            'Rule 702: he needs specialized knowledge and a reliable basis',
            'None: a mechanic can say anything',
            'Rule 403 alone',
          ],
          right: 1,
          why: 'Diagnosing a cause of failure takes specialized knowledge, so it is expert testimony. The judge checks his qualifications and his method first.',
        },
      },
      { say: 'Privileges protect some conversations even if they would help find the truth. Federal courts use common law; for state-law claims, state law governs.' },
      {
        say: 'The big one is the attorney–client privilege, so a client can speak freely to a lawyer.',
        board: {
          title: 'Attorney–client privilege',
          lines: [
            'A confidential talk, to get legal advice',
            'Held by the client, who decides whether to give it up',
            'Lost if shared with an outsider',
            'Not for crimes or frauds still under way',
            'Facts are not privileged, only the communication',
          ],
        },
      },
      { say: 'Others: spouses (in federal criminal cases the witness spouse may refuse to testify against the other) and therapist–patient. Doctors vary.' },
      {
        check: {
          ask: 'Dale tells his own lawyer, in private, “I looked at my phone.” The other side later asks the lawyer under oath what Dale said. What happens?',
          replies: [
            'The lawyer must answer: the words are evidence',
            'The lawyer must answer because Dale is a party',
            'There is no privilege: this is a civil case',
            'The privilege protects it, and Dale can block the answer',
          ],
          right: 3,
          why: 'A private talk with a lawyer to get legal advice is privileged in civil and criminal cases. Dale holds the privilege. What he saw is still discoverable, just not what he told his lawyer.',
        },
      },
      {
        lab: {
          title: 'Laying the foundation for a photograph',
          at: 1,
          intro: 'Come to the witness stand. Walt knows Mill Street, and Odessa has a photograph. Together we will get it into evidence, the right way.',
          steps: [
            {
              do: 'Have Odessa mark it',
              see: 'Odessa sticks a label on the photo: “Plaintiff’s Exhibit 3, for identification.” It is a labeled photograph, not yet evidence.',
            },
            {
              do: 'Show it to the other side',
              see: 'You hand a copy to Fastlane’s lawyer, who studies it. Courts expect the other side to see every exhibit before the jury does.',
            },
            {
              do: 'Ask what Walt recognizes',
              ask: 'Which question begins the foundation?',
              replies: [
                'Walt, isn’t this proof the van ran the light?',
                'Walt, do you recognize Exhibit 3? What is it?',
                'Walt, who took this photo?',
              ],
              right: 1,
              why: 'Start by having the witness recognize it. “Proof” is argument, and the witness need not be the photographer.',
            },
            {
              do: 'Ask the key question',
              ask: 'Which question finishes authenticating it?',
              replies: [
                'Is it a good photograph?',
                'Does it fairly and accurately show the corner as it looked that afternoon?',
                'Did you see the photograph being taken?',
              ],
              right: 1,
              why: 'Rule 901 asks whether the picture is what you claim: a fair and accurate view of the scene. Quality is irrelevant.',
            },
            {
              do: 'Offer it',
              see: '“Your Honor, I offer Plaintiff’s Exhibit 3.” “Any objection?” “None.” “It is admitted.” Odessa moves it onto the exhibit list. Only now may the jury see it.',
            },
          ],
          record: 'In your own words: what are the steps for getting a photograph into evidence?',
          after: 'Mark, show, recognize, authenticate, offer. Skip a step and the exhibit stays in the folder.',
        },
      },
      {
        code: {
          title: 'Write the foundation questions',
          kind: 'write',
          prompt: 'Write three to five questions you would ask Walt to lay the foundation for Exhibit 3, a photograph of Mill Street and Oak Avenue. Do not feed him the answers, except the standard “fair and accurate” question. End with the offer to the judge.',
          starter: 'What is this?',
          tests: [
            { name: 'Asks if he recognizes it', uses: 'recogni[sz]e', flags: 'i' },
            { name: 'Asks if it is fair and accurate', uses: 'fair(ly)? and accurate(ly)?', flags: 'i' },
            { name: 'Names the exhibit', uses: 'Exhibit 3', flags: 'i' },
            { name: 'Asks about the place', uses: 'Mill Street|Oak Avenue|the corner|intersection', flags: 'i' },
            { name: '3 to 5 questions', count: '\\?', min: 3, max: 5 },
            { name: 'Ends with the offer', uses: 'offer[^.?]*Exhibit 3|Exhibit 3[^.?]*(into evidence|admitted)', flags: 'i' },
          ],
          hints: [
            'First: “Do you recognize …?” Then: what it shows. Then the key: fair and accurate. Then the offer.',
            'Walt, do you recognize Exhibit 3? What does it show? Is it a fair and accurate picture of … as it looked on May 4? Your Honor, I offer Exhibit 3.',
          ],
          solution: 'Walt, do you recognize Exhibit 3? What does it show? Are you familiar with that corner of Mill Street and Oak Avenue? Does Exhibit 3 fairly and accurately show the intersection as it looked on May 4?\n\nYour Honor, I offer Plaintiff’s Exhibit 3 into evidence.',
          review: 'A good foundation: recognition, what it shows, familiarity with the scene, and “fair and accurate” — in questions that do not tell the witness the answer. It ends with the formal offer.',
          after: 'Notice Walt does the vouching. Your job is to ask the questions that let him.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: what does each of these need before it reaches the jury: a photo, an expert, a private conversation?',
          example: 'Photo: someone to say it is fair and accurate. Expert: qualified, reliable method. Conversation: not privileged if shared outside.',
        },
      },
      { say: 'That is Evidence: the filter, the witness, the words, and the things. Now you know the rules. In LAW 402 you will use them standing up.' },
    ],
    recap: [
      'An exhibit needs authentication: evidence it is what its offeror says. A photo needs a witness who says it fairly and accurately shows the scene.',
      'Rule 702: an expert is admitted only if qualified and helpful, and the side offering her shows her basis and method are more likely than not reliable.',
      'Attorney–client privilege protects confidential legal advice. The client holds it, a stranger’s presence can destroy it, and facts are not privileged.',
    ],
    words: [
      { term: 'authentication', means: 'showing that an item is what its proponent says it is' },
      { term: 'foundation', means: 'the preliminary testimony needed before evidence is admitted' },
      { term: 'chain of custody', means: 'a record of who held a piece of physical evidence, to show it was not changed' },
      { term: 'demonstrative evidence', means: 'a chart, model or diagram used to illustrate testimony' },
      { term: 'expert witness', means: 'a person qualified by special knowledge to give an opinion' },
      { term: 'privilege', means: 'the right to keep certain conversations from being disclosed in court' },
      { term: 'waiver', means: 'giving up a right, such as a privilege, by words or by conduct' },
    ],
    homework: {
      deed: 'Authenticate three of your own items as if for court',
      how: 'Pick a photo on your phone, an email, and an object at home. For each, write the foundation: who could testify to what it is, how they know, and what could make a judge doubt it. About twenty minutes.',
      link: 'https://www.law.cornell.edu/rules/fre/rule_901',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'law303-5',
    title: 'Objections and answers in one sentence',
    minutes: 14,
    goals: [
      'Make a timely, specific objection in one sentence',
      'Answer an objection with a reason the judge can rule on',
      'Protect the record with a motion to strike and an offer of proof',
    ],
    steps: [
      {
        say: 'Unit two is practice. You know the rules; now you use them out loud, fast. Today: the objection, and the answer to it.',
        board: {
          title: 'Lesson 5: Objections in one sentence',
          lines: [
            'Stand. Say “Objection,” then the ground. Stop.',
            'The judge rules: sustained or overruled',
            'Answer in a sentence if the judge asks you to',
            'If your evidence is excluded, make an offer of proof',
          ],
        },
      },
      { say: 'A good objection has three beats: be on time, name the ground, stop talking. Anything more is a speech, and judges do not enjoy speeches.' },
      {
        say: 'Learn these grounds cold. A handful of them cover nearly every objection you will ever hear in a courtroom.',
        board: {
          title: 'Grounds you will use all day',
          lines: [
            'Relevance (401, 402)',
            'Unfair prejudice (403)',
            'Hearsay (801, 802)',
            'No personal knowledge, speculation (602, 701)',
            'Leading, on direct (611(c)); foundation (901)',
          ],
        },
      },
      { say: 'Some grounds attack the question itself: leading, compound, argumentative. Those must be raised before the witness answers.' },
      { say: 'Timing is everything. Once the answer is out, the jury has heard it. Rule 103 asks for a timely objection, and late is often too late.' },
      {
        check: {
          ask: 'On direct, Maria’s lawyer asks Walt, “The van ran the red light, didn’t it?” When should Fastlane’s lawyer object?',
          replies: [
            'Before Walt answers: leading',
            'After Walt answers, by moving to strike',
            'At closing argument',
            'Never: leading is always allowed',
          ],
          right: 0,
          why: 'Rule 611(c) bars leading questions on direct. The objection has to come before the answer, and the lawyer cures it by rephrasing: “What color was the light?”',
        },
      },
      { say: 'Notice what made that objection good. It was one ground, it came first, and it left the other lawyer free to rephrase. Short objections win.' },
      { say: 'Sometimes an answer slips out before you can speak. Object anyway, then ask the judge to strike it and tell the jury to disregard it.' },
      {
        check: {
          ask: 'You represent Fastlane. Walt blurts out, “The company was sued for this before!” It is already said. What do you do?',
          replies: [
            'Say nothing, because the jury will forget it',
            'Wait and raise it at closing argument',
            'Object, move to strike, and ask for an instruction to disregard',
            'Call Walt a liar in front of the jury',
          ],
          right: 2,
          why: 'An objection after the fact still counts if you act at once. Move to strike and ask for a curative instruction. Silence waives the point.',
        },
      },
      { say: 'One more rule: if the judge rules firmly before trial, you need not object again at trial (Rule 103(b)). A tentative ruling needs a fresh objection.' },
      {
        say: 'Now the other side of the table. When you are the one objected to, you may ask, “May I be heard?” and give your reason in a sentence.',
        board: {
          title: 'Answering an objection',
          lines: [
            'Name the rule or purpose: “Excited utterance.”',
            'Or the other purpose: “Not for its truth, only for notice.”',
            'One sentence, then let the judge rule',
            'If it comes in for one purpose, ask for a limiting instruction',
          ],
        },
      },
      { say: 'Avoid the speaking objection: “Objection, he is plainly trying to trick the jury.” That is argument. Give the ground only, or ask to approach.' },
      {
        say: 'If the judge sustains an objection to your evidence, make an offer of proof: say what the witness would have said. That puts the loss on the record.',
        board: {
          title: 'The offer of proof (Rule 103(a)(2))',
          lines: [
            'Sustained against you? Ask to make an offer of proof',
            'Say what the answer would be and why it matters',
            'Best done outside the jury’s hearing',
            'Without it, an appeals court cannot see what was lost',
          ],
        },
      },
      {
        check: {
          ask: 'The judge sustains an objection to Maria’s evidence. Her lawyer says nothing more, and later appeals. What is the problem?',
          replies: [
            'None: appeals courts always guess what the answer was',
            'She had to ask the other side for permission',
            'Sustained rulings can never be appealed',
            'She made no offer of proof, so the record does not show what was lost',
          ],
          right: 3,
          why: 'Rule 103(a)(2) asks the party to show the substance of excluded evidence, unless it was obvious from context. Without it, the appeals court cannot tell if the ruling mattered.',
        },
      },
      {
        lab: {
          title: 'Counsel at the witness stand',
          at: 1,
          intro: 'Come to the witness stand. Walt is testifying and you are counsel. I read each moment from the trial; you decide what to say.',
          steps: [
            {
              do: 'Maria’s lawyer asks a question on direct',
              ask: 'She asks, “Walt, the van ran the red light, didn’t it?” You represent Fastlane. What do you say, before he answers?',
              replies: [
                'Objection: leading',
                'Objection: hearsay',
                'Objection: relevance',
              ],
              right: 0,
              why: 'On direct a lawyer may not suggest the answer (Rule 611(c)). The objection comes before Walt speaks.',
            },
            {
              do: 'Fastlane asks about Dale’s later words',
              ask: 'You represent Maria. Fastlane asks Walt what Dale said the next week. Walt starts: “Dale told me the light was yellow.” Your objection?',
              replies: [
                'Leading',
                'Hearsay: Dale’s own side is offering his out-of-court words',
                'Lack of foundation: no photo',
              ],
              right: 1,
              why: 'A party’s own words come in against that party, not for it. Fastlane offering Dale’s words for their truth is plain hearsay.',
            },
            {
              do: 'Walt blurts something out',
              ask: 'You represent Fastlane. Walt says, “They were sued for this before.” It is out. What is your next move?',
              replies: [
                'Wait: it may help you later',
                'Object, move to strike, and ask for an instruction to disregard',
                'Ask Walt to say it again',
              ],
              right: 1,
              why: 'Act at once: object, move to strike, and ask the judge to tell the jury to disregard it.',
            },
            {
              do: 'Fastlane objects to a bystander’s scream',
              ask: 'You represent Maria. Fastlane objects “hearsay” to Walt repeating a bystander’s shout seconds after the crash. Your best sentence?',
              replies: [
                '“The jury deserves the truth, Your Honor.”',
                '“Walt is an honest man, Your Honor.”',
                '“Excited utterance, Your Honor: she shouted it seconds after the crash.”',
              ],
              right: 2,
              why: 'Name the exception and the fact that fits it. One sentence, then let the judge rule.',
            },
            {
              do: 'The judge sustains the objection',
              ask: 'The judge sustains it. What do you ask for next, to protect your record?',
              replies: [
                'To end the trial',
                'To make an offer of proof',
                'To strike the objection',
              ],
              right: 1,
              why: 'An offer of proof tells the record what the jury did not hear, so an appeals court can judge the ruling.',
            },
            {
              do: 'Hand the card back to Odessa',
              see: 'Odessa files it. “In real trials,” she says, “you get about three seconds. Know your ground before you stand.”',
            },
          ],
          record: 'In your own words: what are the three beats of a good objection?',
          after: 'On time, specific, and short. That is nearly all of it.',
        },
      },
      {
        code: {
          title: 'Answer the objection',
          kind: 'write',
          prompt: 'Fastlane objects “hearsay” when Walt repeats a bystander’s scream seconds after the crash. As Maria’s lawyer, answer in one to three sentences: name the exception and the facts that fit it.',
          starter: 'The jury deserves to hear it, Your Honor.',
          tests: [
            { name: 'Names the exception', uses: 'excited utterance|803\\(2\\)', flags: 'i' },
            { name: 'Ties it to the stress or timing', uses: '\\b(seconds|moments|stress|startl\\w+|shock|instant\\w*)\\b', flags: 'i' },
            { name: 'Refers to the crash', uses: 'crash|collision|accident|van', flags: 'i' },
            { name: 'Avoids speeches', lacks: 'obviously|clearly|trick', flags: 'i' },
            { name: '1 to 3 sentences', sentences: [1, 3] },
            { name: '15 to 60 words', words: [15, 60] },
          ],
          hints: [
            'Judges want the rule name and one fact that fits it. How soon after the crash was it said?',
            'Your Honor, this is an excited utterance under Rule 803(2). She screamed it … after …',
          ],
          solution: 'Your Honor, this is an excited utterance under Rule 803(2). The bystander screamed it within seconds of the crash, under the stress of a startling event, with no time to invent a story.',
          review: 'Strong answers name the exception, say how soon the words followed the event and mention the stress. They do not argue about fairness or the witness’s honesty.',
          after: 'Name it, fit it, sit down. That is a good answer to an objection.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Make your own card: five common grounds, each with a one-sentence way to answer it.',
          example: 'Hearsay: “Not offered for its truth, Your Honor. It shows notice.”',
        },
      },
      { say: 'Good. Objections are quick, so drill them until they are automatic. Next: hearsay on the messy material that real cases are made of.' },
    ],
    recap: [
      'A good objection is timely, names a specific ground and stops. Grounds about the question, like leading, must be raised before the answer.',
      'If an answer slips out, object, move to strike and ask for an instruction. To answer an objection, name the rule or purpose in a sentence.',
      'If your evidence is excluded, make an offer of proof so the record shows what was lost.',
    ],
    words: [
      { term: 'sustained', means: 'the judge agrees with the objection; the evidence stays out' },
      { term: 'overruled', means: 'the judge disagrees with the objection; the evidence comes in' },
      { term: 'move to strike', means: 'ask the judge to remove an answer from the record' },
      { term: 'curative instruction', means: 'the judge’s direction to disregard something the jury heard' },
      { term: 'speaking objection', means: 'an objection that argues instead of naming a ground' },
      { term: 'offer of proof', means: 'a statement of what excluded evidence would show' },
    ],
    homework: {
      deed: 'Make ten objection flash cards and say five of them aloud',
      how: '1. On ten index cards write a ground on the front (leading, hearsay, relevance, speculation, foundation …) and, on the back, an example question and a one-sentence answer for the other side. 2. Quiz yourself out loud. 3. Record a one-minute voice memo of you stating five objections cleanly: ground only, no speeches. Keep the cards and the recording.',
      link: 'https://www.law.cornell.edu/rules/fre/rule_103',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'law303-6',
    title: 'Hearsay drills: texts, charts and layers',
    minutes: 14,
    goals: [
      'Run the four hearsay questions on texts, charts and reports',
      'Tell what a medical statement and a state-of-mind statement admit',
      'Count the layers in a statement inside a statement',
    ],
    steps: [
      {
        say: 'Unit one gave you four hearsay questions. Today you run them on the messy material real cases are made of: texts, charts and reports.',
        board: {
          title: 'Lesson 6: Hearsay drills',
          lines: [
            'Out of court? For its truth? Defined as not hearsay?',
            'An exception? One reason for each layer',
            'Texts, charts and reports are all statements',
            'Ask who said it, to prove what, under which rule',
          ],
        },
      },
      { say: 'Case one. Fastlane’s dispatcher, Ana, texts her manager: “Dale left the depot forty minutes late.” Maria offers it against Fastlane. Walk through it.' },
      { say: 'Out of court, yes. For its truth, yes. But Ana is a Fastlane employee speaking on her job. That is an opposing party’s statement: not hearsay.' },
      {
        check: {
          ask: 'Maria offers Ana’s text against Fastlane to prove Dale left late. What is the best analysis?',
          replies: [
            'Hearsay with no exception',
            'Hearsay, but a business record',
            'Not hearsay: an employee’s statement on her job, offered against the employer',
            'Admissible only if Ana testifies',
          ],
          right: 2,
          why: 'Rule 801(d)(2)(D): a statement by a party’s employee on a matter within her job, offered against the party, is not hearsay. Ana need not testify.',
        },
      },
      { say: 'Notice the order: who spoke first, then what the words are used for. “It’s hearsay!” skips both steps, and skips the easy exits.' },
      { say: 'Two common records hide a reason or a layer: the medical chart and the official report. Take the chart first.' },
      {
        say: 'Case two: the hospital chart. Statements made to get medical care come in if they are reasonably pertinent to diagnosis or treatment.',
        board: {
          title: 'Medical statements (Rule 803(4))',
          lines: [
            'Symptoms: “My left wrist hurts.”',
            'History and cause pertinent to care: “Hit by a van.”',
            'Usually not: fault (“the van ran the light”)',
            'Why: patients tell doctors the truth to get well',
          ],
        },
      },
      { say: 'Fault is rarely pertinent to treatment. A doctor needs to know the wrist was struck, not who had the green light. Lawyers fight over that edge.' },
      {
        check: {
          ask: 'A nurse’s chart says, “Pt reports left wrist pain since being hit by a van.” Maria offers it to show she had wrist pain. Best basis?',
          replies: [
            'Opposing party’s statement',
            'Excited utterance, always',
            'Not hearsay: it is a chart',
            'Statement made for medical diagnosis or treatment',
          ],
          right: 3,
          why: 'Rule 803(4) covers symptoms and the cause a doctor needs to treat them. The chart itself is also a hearsay layer, so the nurse’s record needs its own route.',
        },
      },
      {
        say: 'Case three: feelings. A statement of how someone feels now, such as fear, pain or intent, is admitted to prove that feeling.',
        board: {
          title: 'State of mind (Rule 803(3))',
          lines: [
            'Allowed: “I’m afraid to cross Mill Street now.”',
            'Allowed: “I plan to call Dale tomorrow.” (intent)',
            'Not allowed: memory, to prove what happened',
            '“I’m afraid because the van ran the red” stops at “afraid”',
          ],
        },
      },
      { say: 'The memory half is the trap. If a feeling statement could carry the past event with it, this exception would swallow the whole hearsay rule.' },
      {
        check: {
          ask: 'Maria tells her sister, “I’m terrified now, because that van ran the red light.” Offered to prove the van ran the light. Does Rule 803(3) admit it?',
          replies: [
            'Yes: it is her state of mind about the light',
            'No: it covers her fear, not a statement of what happened',
            'Yes: she is a party',
            'No: statements to family are always barred',
          ],
          right: 1,
          why: 'Her fear comes in to prove she was afraid. “Because the van ran the red” is memory offered to prove a past fact, which Rule 803(3) leaves out.',
        },
      },
      { say: 'Public records have their own door. Rule 803(8) admits an official’s own observations and, in civil cases, findings of an official investigation.' },
      {
        say: 'But a public record carries only the official’s own layer. A bystander quoted inside it needs a reason of her own: Rule 805.',
        board: {
          title: 'Stacks of statements (Rule 805)',
          lines: [
            'Report: the officer’s layer, maybe a public record',
            'Clerk quoted in it: a second layer',
            'Customer quoted by the clerk: a third',
            'Each layer needs its own route in',
          ],
        },
      },
      {
        lab: {
          title: 'Five records in the clerk’s stack',
          at: 0,
          intro: 'Come up to the bench. Odessa has five records marked for evidence in Ortiz v. Fastlane. You are the judge, and each one gets a ruling.',
          steps: [
            {
              do: 'Record 1: the safety email',
              ask: 'A month before, Fastlane’s safety manager emailed drivers, “Phones off while driving.” Maria offers it against Fastlane. Hearsay objection: ruling?',
              replies: [
                'Sustained: emails are hearsay',
                'Overruled: the manager speaks for Fastlane, and it shows notice',
                'Sustained: it was not under oath',
              ],
              right: 1,
              why: 'It is an employee’s statement on his job, offered against the employer. It also shows Fastlane knew, which is not offered for the truth of the words.',
            },
            {
              do: 'Record 2: Maria’s text to her sister',
              ask: 'That night Maria texted, “My wrist is killing me.” She offers it to show it hurt. Fastlane objects. Ruling?',
              replies: [
                'Sustained: self-serving',
                'Sustained: she is a party',
                'Overruled: her then-existing physical condition (803(3))',
              ],
              right: 2,
              why: 'A statement of pain right now is a statement of physical condition. Rule 803(3) admits it. “Self-serving” is not a ground for hearsay.',
            },
            {
              do: 'Record 3: a later text about Dale',
              ask: 'Two days later Maria texted, “Dale was drunk, I could smell it.” She offers it to prove he was drunk. Ruling?',
              replies: [
                'Overruled: it is her state of mind',
                'Overruled: she is a party',
                'Sustained: a past event told for its truth, with no exception',
              ],
              right: 2,
              why: 'It is memory of a past event, offered for its truth, made after the fact. No exception fits, and being a party does not help Maria offering her own words.',
            },
            {
              do: 'Record 4: the officer’s report',
              ask: 'The report says, “Witness A said a customer saw the van run the light.” Offered for that. Ruling?',
              replies: [
                'Admitted: it is a public record',
                'Sustained: Witness A’s and the customer’s words are layers with no reason of their own',
                'Admitted: officers are reliable',
              ],
              right: 1,
              why: 'The public-records exception covers the officer’s layer only. Each quoted layer needs its own exception (Rule 805).',
            },
            {
              do: 'Record 5: the GPS log',
              ask: 'Fastlane’s GPS system logged the van at 38 mph on Mill Street at 2:14 PM. Fastlane objects “hearsay” to Maria’s offer. Ruling?',
              replies: [
                'Sustained: logs are hearsay',
                'Overruled: a machine’s output is not a person’s statement',
                'Sustained: no one swore to it',
              ],
              right: 1,
              why: 'Hearsay is a person’s statement. A machine’s automatic output is not one, so the issue is authentication, not hearsay.',
            },
            {
              do: 'Hand the stack back',
              see: 'Odessa stamps five rulings. “Records are just statements in a folder,” she says. “Ask who made each one, and for what.”',
            },
          ],
          record: 'In your own words: which two of the five were not hearsay at all, and why?',
          after: 'Five records, five routes. A good judge, and a good lawyer, never says only “it’s hearsay.”',
        },
      },
      {
        solve: {
          title: 'How many layers?',
          prompt: 'An officer’s report says: “Clerk Ruiz told me a customer said the van ran the red light.” You want it to prove the van ran the light. How many people’s out-of-court statements are stacked in it?',
          answer: 3,
          hints: [
            'Count each person who made a statement, from the one who wrote it down to the one who first said it.',
            'The officer wrote the report. The officer quotes Ruiz. Ruiz quotes the customer.',
          ],
          solution: 'The officer’s report is layer 1. Ruiz’s words to the officer are layer 2. The customer’s words to Ruiz are layer 3. Each layer needs its own non-hearsay route or exception (Rule 805). Three.',
          after: 'Three layers, three reasons needed. One weak layer sinks the stack.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: why does “I’m afraid” come in under Rule 803(3), but “I’m afraid because the van ran the red” stops short?',
          look: ['feeling', 'memory', 'past', 'state of mind', 'exception'],
          model: 'Rule 803(3) admits statements of how someone feels now, to prove that feeling. It excludes statements of memory offered to prove what happened. The words about the red light are memory, so they stay out.',
        },
      },
      { say: 'Good. The same words can pass one layer and fail the next, so always count the layers. Now to the witness himself: leading, memory and impeachment.' },
    ],
    recap: [
      'A party’s own words, offered against it, are not hearsay, nor is a machine’s automatic output, which is no person’s statement.',
      'Rule 803(4) admits symptoms and cause for treatment, usually not fault. Rule 803(3) admits a feeling, not a memory of what happened.',
      'Count the layers: each quoted statement inside another needs its own exception or non-hearsay use (Rule 805).',
    ],
    words: [
      { term: 'layers', means: 'statements stacked inside one another, such as a report quoting a clerk quoting a customer' },
      { term: 'employee’s statement', means: 'words of a party’s worker, on a job matter, offered against the party' },
      { term: 'state of mind', means: 'a person’s feeling, intent or plan right now' },
      { term: 'public record', means: 'an official’s record of what she observed or found' },
      { term: 'medical statement', means: 'something said to get medical care, usually admissible' },
      { term: 'machine output', means: 'data a system records on its own, which is not a person’s statement' },
    ],
    homework: {
      deed: 'Run the hearsay test on five messages from your own chat or email',
      how: '1. Open a group chat or email thread of yours. Do not share it. 2. Pick the five messages that most strongly prove a fact (when something happened, who agreed to what). 3. For each, write: who said it, to prove what, and one of: not hearsay (own statement, effect on reader, verbal act) or an exception. 4. Mark any that you could not get in. Keep your page of notes.',
      link: 'https://www.law.cornell.edu/rules/fre/rule_803',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'law303-7',
    title: 'Handling a witness: leading, refreshing, impeaching',
    minutes: 14,
    goals: [
      'Tell when leading questions are allowed',
      'Refresh a forgetful witness the right way',
      'Impeach with a prior statement in three steps',
    ],
    steps: [
      {
        say: 'Today is technique. A witness is a person, and the rules shape how you question him: what you may suggest, and what you do when memory fails.',
        board: {
          title: 'Lesson 7: Handling a witness',
          lines: [
            'Direct: open questions, no leading (611(c))',
            'Cross: leading allowed, within the direct’s scope',
            'Memory fails: refresh (612) or read it in (803(5))',
            'Contradiction: commit, credit, confront (613)',
          ],
        },
      },
      { say: 'Leading means suggesting the answer: “The light was red, wasn’t it?” Rule 611(c) bars it on direct, except to start a witness or with a hostile one.' },
      {
        say: 'On cross it flips. Leading is allowed and expected: short statements that the witness can only agree with.',
        board: {
          title: 'Cross-examination (Rule 611(b))',
          lines: [
            'Leading questions allowed',
            'One fact at a time',
            'Scope: the direct’s subjects and credibility',
            'The judge may allow more, at her discretion',
          ],
        },
      },
      {
        check: {
          ask: 'On cross, Fastlane’s lawyer asks Walt, “You were at the bus stop, weren’t you?” Maria’s lawyer objects: “Leading.” Ruling?',
          replies: [
            'Sustained: leading is never allowed',
            'Sustained: Walt is Maria’s witness',
            'Overruled: leading is proper on cross',
            'Overruled: Walt must say yes',
          ],
          right: 2,
          why: 'Rule 611(c): leading questions are normally allowed on cross-examination. The limits there are scope and fairness, not form.',
        },
      },
      { say: 'Notice the shape of a good cross question: one fact, stated like a fact. “You were at the bus stop.” The only honest answer is yes.' },
      {
        say: 'Now memory. On direct, Walt cannot recall the van’s license plate. He wrote it on a card an hour after the crash. Two tools help, and they differ.',
        board: {
          title: 'When memory fails',
          lines: [
            'Refresh (612): show him the card to jog his memory',
            'Then take it away: he testifies from memory',
            'The other side may inspect it and cross on it',
            'Still blank? Recorded recollection (803(5))',
            'Read it aloud; only the other side may offer the card',
          ],
        },
      },
      { say: 'Refreshing works with almost anything: a card, a photo, a song. The thing itself is not evidence. The testimony must come from his own memory.' },
      { say: 'If that fails, the next tool is recorded recollection: an accurate note made when memory was fresh, for a witness who cannot now recall enough.' },
      {
        check: {
          ask: 'Walt cannot recall the plate. His card is in his pocket. What is the right first step for Maria’s lawyer?',
          replies: [
            'Hand him the card to read to himself, then take it back (Rule 612)',
            'Read the card to the jury',
            'Offer the card as an exhibit now',
            'Ask the judge to tell him the number',
          ],
          right: 0,
          why: 'Refresh first. If he then remembers, he testifies from memory. If he still cannot, the card may be read in as recorded recollection, but never handed over as an exhibit by the side that offers it.',
        },
      },
      {
        say: 'Now cross. Walt said under oath at deposition, “I only saw cars on Oak Avenue start moving.” At trial he says the light turned red. Use three steps.',
        board: {
          title: 'Impeaching with a prior statement',
          lines: [
            'Commit: lock in today’s testimony',
            'Credit: the earlier statement was under oath, careful',
            'Confront: read it, with page and line. Then stop',
            'Never ask “why?” and never let him explain',
          ],
        },
      },
      { say: 'Commit, credit, confront. He must be able to say yes to the first two, which makes the third land. Then you sit down. The argument is for closing.' },
      { say: 'If he denies it, you may prove it with the transcript, once he has had a chance to explain or deny it (Rule 613(b)). Lawyers usually ask him first.' },
      {
        check: {
          ask: 'Fastlane’s lawyer asks Walt about his shirt color that day, he says “blue,” and she calls a witness to say “it was green.” Allowed?',
          replies: [
            'Yes: any lie may be proved',
            'No: it is a collateral matter, so she must accept his answer',
            'Yes, if it is a prior inconsistent statement',
            'No: witnesses cannot be contradicted',
          ],
          right: 1,
          why: 'A side issue that does not touch the case is collateral. You may ask, but you must take the answer. Bias and the main facts are never collateral.',
        },
      },
      { say: 'What does not work: asking him to explain the difference. A cross-examiner knows the answer before asking. “Why?” hands the witness the stage.' },
      {
        solve: {
          title: 'How many are leading?',
          prompt: 'On direct, Maria’s lawyer asks Walt five questions. How many are leading? (a) “You saw the van enter the intersection, didn’t you?” (b) “What color was the light?” (c) “Dale was looking at his phone, wasn’t he?” (d) “Where were you standing?” (e) “The van was speeding, correct?”',
          answer: 3,
          hints: [
            'A leading question suggests its own answer. An open question starts with who, what, where, when or how.',
            '(b) and (d) are open. The other three put the answer in the witness’s mouth.',
          ],
          solution: '(a), (c) and (e) tell Walt the answer and invite a yes. (b) and (d) are open questions: What color? Where? Three are leading, and each draws an objection on direct.',
          after: 'Three leading. On cross they would all be fine.',
        },
      },
      {
        code: {
          title: 'Commit, credit, confront',
          kind: 'write',
          prompt: 'Write three to six short cross questions that commit Walt to today’s testimony, credit his deposition and confront him with it: “I only saw cars on Oak Avenue start moving.” Do not ask why.',
          starter: 'Why did you change your story?',
          tests: [
            { name: 'Mentions the deposition', uses: 'deposition', flags: 'i' },
            { name: 'Credits it: under oath', uses: 'under oath|swore|sworn', flags: 'i' },
            { name: 'Confronts: page and line or the transcript', uses: 'page|line|transcript', flags: 'i' },
            { name: 'Quotes the earlier words', uses: 'cars on Oak Avenue', flags: 'i' },
            { name: 'Never asks why or to explain', lacks: '\\bwhy\\b|\\bexplain\\b', flags: 'i' },
            { name: '3 to 6 questions', count: '\\?', min: 3, max: 6 },
          ],
          hints: [
            'Three moves in order: today’s testimony, the circumstances of the deposition, then the words themselves.',
            'You told this jury you saw the light turn red? You gave a deposition … under oath? At page … you swore, “I only saw cars on Oak Avenue start moving”?',
          ],
          solution: 'Today you told this jury you saw the light turn red? At your deposition you were under oath, with a court reporter writing down every word? You had the chance to read and correct it? And on page 41, line 12, you swore, “I only saw cars on Oak Avenue start moving”?',
          review: 'Good answers commit first, then credit the earlier statement (under oath, careful, chance to correct), then read it exactly. Each question is one fact and nothing asks “why.”',
          after: 'Four questions and he is done. Then you sit down.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the three impeachment steps and one example question for each, in your own words.',
          example: 'Commit: “You saw the light turn red.” Credit: “You were under oath.” Confront: “Page 41, line 12.”',
        },
      },
      { say: 'Good. A witness is handled with short questions and patience. Last in this unit: character, habit, and what a jury is told to do with it.' },
    ],
    recap: [
      'Leading questions are barred on direct, with narrow exceptions, and allowed on cross. Cross is limited to the direct’s scope and credibility.',
      'Refresh a forgetful witness with any item, then take it away; if memory stays blank, read in a fresh, accurate note as recorded recollection.',
      'Impeach with a prior statement by committing, crediting and confronting. Never ask why, and never chase a collateral lie with outside proof.',
    ],
    words: [
      { term: 'leading question', means: 'one that suggests the answer the lawyer wants' },
      { term: 'refresh', means: 'jog a witness’s memory with a writing or other item' },
      { term: 'recorded recollection', means: 'a note made when memory was fresh, read in when memory later fails' },
      { term: 'commit', means: 'lock a witness into today’s testimony before confronting him' },
      { term: 'credit', means: 'build up the earlier statement as careful and reliable' },
      { term: 'confront', means: 'read the earlier words to the witness, exactly' },
    ],
    homework: {
      deed: 'Write a three-step cross for a contradiction in a real article',
      how: '1. Find a news story or interview where one person says two different things on the same point. 2. Write the commit, credit and confront questions you would ask, using each statement’s date and source. 3. Mark the one question you would cut because it asks “why.” Keep your page of questions.',
      link: 'https://www.law.cornell.edu/rules/fre/rule_613',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'law303-8',
    title: 'Character, habit and limiting instructions, drilled',
    minutes: 14,
    goals: [
      'Separate character, habit and other acts',
      'Use the character door a criminal defendant can open',
      'Explain what a limiting instruction asks of a jury',
    ],
    steps: [
      {
        say: 'Character evidence is where lawyers most often argue past each other. Today we sort it into four buckets and drill each.',
        board: {
          title: 'Lesson 8: Character and habit',
          lines: [
            'Character: what kind of person (404(a))',
            'Other acts: for a purpose, not character (404(b))',
            'Habit and routine practice: automatic, specific (406)',
            'Methods of proof: reputation, opinion, instances (405)',
          ],
        },
      },
      { say: 'The core ban again: you may not prove he acted a certain way once by showing he usually does. “He is careless, so he was careless today.”' },
      { say: 'It cuts both ways. “Dale is the safest driver at Fastlane” is also barred from proving he drove safely that afternoon.' },
      { say: 'In a civil case there is almost no door. Fastlane may not call Maria a careless pedestrian, and Maria may not call Dale reckless.' },
      {
        check: {
          ask: 'Fastlane calls a coworker to say Maria “jaywalks all the time,” to show she was not careful that day. Ruling in this civil case?',
          replies: [
            'Excluded: character evidence offered to show she acted in line with it',
            'Admitted: any bad habit is relevant',
            'Admitted if the coworker is honest',
            'Excluded: coworkers cannot testify',
          ],
          right: 0,
          why: 'Rule 404(a): evidence of a person’s character is not admissible to prove she acted in line with it on a particular occasion. A civil case has no exception here.',
        },
      },
      {
        say: 'In a criminal case a defendant may open the door himself by offering a pertinent trait of his own, such as peacefulness in an assault trial.',
        board: {
          title: 'The criminal door (404(a)(2))',
          lines: [
            'Defendant offers a pertinent trait of his own',
            'Method: reputation or opinion on direct (405(a))',
            'Then the prosecutor may rebut with the same trait',
            'On cross: “Have you heard he was arrested for a bar fight?”',
          ],
        },
      },
      { say: 'Notice the cross. A character witness may be tested on specific instances: “Have you heard…” for reputation, “Did you know…” for opinion.' },
      {
        check: {
          ask: 'In an assault trial the defendant calls a neighbor to say he is known as a peaceful man. What may the prosecutor do on cross?',
          replies: [
            'Nothing: the door is closed',
            'Ask whether she has heard he was arrested for a bar fight',
            'Call him a violent man in closing',
            'Object that character is never allowed',
          ],
          right: 1,
          why: 'The defendant opened the door. Rule 405(a) lets the prosecutor test the witness with relevant specific instances: “Have you heard…?”',
        },
      },
      {
        say: 'Habit is not character. A habit is a specific, regular response to a repeated situation, done almost without thought. Organizations have routines too.',
        board: {
          title: 'Habit and routine practice (Rule 406)',
          lines: [
            'Habit: the same act, in the same situation, again and again',
            'Routine practice: an organization’s regular way of doing it',
            'Offered to show it was done the same way this time',
            'Not habit: “careful,” “reckless,” “in a hurry”',
          ],
        },
      },
      { say: 'Judges ask how specific, how regular, how often. Fifteen years of locking the same door at closing is habit. “He is usually in a hurry” is character.' },
      {
        check: {
          ask: 'Which is the best example of habit or routine practice?',
          replies: [
            'Dale is a careless driver',
            'Dale got two speeding tickets',
            'Dale is usually in a hurry on Fridays',
            'Each morning Fastlane’s dispatcher texts every driver the same “beat your route time”',
          ],
          right: 3,
          why: 'Rule 406 admits a person’s habit or an organization’s routine practice to show it acted the same way again. The others are labels or one-off acts, not a regular practice.',
        },
      },
      { say: 'The trap in the other direction: one instance is not a habit. Habit needs a pattern, and the number of times matters.' },
      {
        say: 'Back to other acts, Rule 404(b). When they come in for a purpose, the jury can be told that purpose on request. That is a limiting instruction.',
        board: {
          title: 'Limiting instructions (Rule 105)',
          lines: [
            'On request, the judge tells the jury the one allowed use',
            'Ask when the evidence goes in, not only at the end',
            'Example: bias only, not the truth of the statement',
            'Example: identity only, not “he is a bad person”',
          ],
        },
      },
      { say: 'Jurors are asked to follow it, and lawyers know it is not magic. That is why Rule 403 fights come first. Now sit in the jury box and feel one.' },
      {
        lab: {
          title: 'In the jury box',
          at: 2,
          intro: 'Come sit in the jury box. Dutch shows you to seat three. You are the jury now, and the judge will tell you what you may do with what you hear.',
          steps: [
            {
              do: 'Hear that Walt is Maria’s cousin',
              ask: 'The judge says the family tie comes in “only on whether to believe Walt.” What may you do with it?',
              replies: [
                'Decide Fastlane is liable',
                'Weigh how far to trust Walt’s account',
                'Ignore Walt completely',
              ],
              right: 1,
              why: 'The tie shows possible bias. It goes to credibility only, not to who was at fault.',
            },
            {
              do: 'Hear about two earlier forgeries',
              ask: 'In a forgery trial the judge admits two earlier forged checks “only on identity.” Which thought is off limits?',
              replies: [
                '“Same odd method, so maybe the same hand.”',
                '“The method matches this one.”',
                '“He is a forger by nature, so he did this one.”',
              ],
              right: 2,
              why: 'Identity is the allowed purpose. Reasoning from bad character is exactly what Rule 404 forbids.',
            },
            {
              do: 'The judge strikes an answer',
              ask: 'The judge says, “Disregard the last answer.” What is a juror’s job?',
              replies: [
                'Remember it for later',
                'Write it down',
                'Treat it as if you never heard it',
              ],
              right: 2,
              why: 'A curative instruction asks jurors to put the answer out of their minds. Lawyers hope they do.',
            },
            {
              do: 'Hear about the dispatcher’s morning text',
              ask: 'A witness says Fastlane’s dispatcher sends the same “beat your route time” text every morning. What may it tend to show?',
              replies: [
                'That Dale is reckless by nature',
                'That the van ran the light',
                'That Fastlane routinely pushed drivers to hurry, so it likely did so that day',
              ],
              right: 2,
              why: 'Routine practice is a pattern of the organization, not a trait of a person. It points to what likely happened on May 4.',
            },
            {
              do: 'Leave the box',
              see: 'Dutch walks you out. “Jurors rarely get to ask questions,” he says. “They follow the instruction, so the lawyers had better write a good one.”',
            },
          ],
          record: 'In your own words: how does a limiting instruction change what a jury may do with evidence?',
          after: 'One piece of evidence, one allowed use. That is how the law balances proof against prejudice.',
        },
      },
      {
        code: {
          title: 'Argue the Rule 403 balance',
          kind: 'write',
          prompt: 'Fastlane objects under Rule 403 to an X-ray of Maria’s fractured wrist. As Maria’s lawyer, argue to admit it in two to four sentences: show its value, the small risk, and offer a limit.',
          starter: 'It is relevant, so it should come in.',
          tests: [
            { name: 'Cites Rule 403', uses: '403' },
            { name: 'Says it is probative', uses: 'probative', flags: 'i' },
            { name: 'Speaks of prejudice', uses: 'prejudic', flags: 'i' },
            { name: 'Offers a limit or alternative', uses: 'limiting|instruction|stipulat|crop|redact', flags: 'i' },
            { name: '2 to 4 sentences', sentences: [2, 4] },
            { name: '30 to 100 words', words: [30, 100] },
          ],
          hints: [
            'Three moves: what it proves, why the danger is small, and what the judge could do to lower it.',
            'Under Rule 403, the X-ray is highly probative of … Any risk of unfair prejudice is slight because … I would accept …',
          ],
          solution: 'Under Rule 403, the X-ray is highly probative of the extent of Ms. Ortiz’s injury, which Fastlane has not conceded. Any danger of unfair prejudice is slight because it is a clinical image, not a scene photo. If the Court has concerns, Plaintiff would accept a limiting instruction or a cropped copy.',
          review: 'Strong answers weigh both sides: what the evidence proves, why the danger is small and what compromise is offered. They never claim the evidence is “not harmful.”',
          after: 'Value, danger, compromise. Judges love a lawyer who offers a middle path.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Make a table with four rows: character, habit, other acts, limiting instruction. Give each a one-line test and an example.',
          example: 'Habit: same act, same situation, many times. Example: locks the back door at nine every night.',
        },
      },
      { say: 'Good. Unit two is done: you can object, answer, handle a witness and sort character from habit. Next, how people do this for a living.' },
    ],
    recap: [
      'Character is not allowed to show conduct in a civil case, for or against anyone. A criminal defendant can open the door to a pertinent trait.',
      'Once a character witness testifies, cross may test her with specific instances. Habit and organizational routine need a regular, specific pattern.',
      'A limiting instruction tells the jury the one allowed use of evidence. Argue Rule 403 by weighing value against danger, and offering a compromise.',
    ],
    words: [
      { term: 'pertinent trait', means: 'a trait of character that fits the charge, like peacefulness in an assault case' },
      { term: 'reputation', means: 'what a community says about a person’s character' },
      { term: 'habit', means: 'a specific, regular response to a repeated situation' },
      { term: 'routine practice', means: 'an organization’s regular way of doing something' },
      { term: 'opening the door', means: 'offering evidence that lets the other side reply in kind' },
      { term: 'curative instruction', means: 'the judge’s direction to disregard something' },
    ],
    homework: {
      deed: 'Sort your own habits from your character, and rank the proof',
      how: '1. List five things you do the same way in the same situation (a morning routine, a locked door, a weekly call) and five traits others say about you (reliable, messy, funny). 2. For each habit, write how many times you have done it and who could testify to the pattern. 3. Decide which of the ten a judge would more readily admit and why. Keep your list.',
      link: 'https://www.law.cornell.edu/rules/fre/rule_406',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'law303-9',
    title: 'The exhibit list: records, certificates and deadlines',
    minutes: 14,
    goals: [
      'Build an exhibit list that a judge and a clerk can use',
      'Choose how each exhibit will be authenticated',
      'Write the status email a supervising lawyer expects',
    ],
    steps: [
      {
        say: 'Unit three is the job. Picture a litigation office. Ms. Chen, the lawyer on Ortiz v. Fastlane, writes: “Trial is next month. I need the exhibit list.”',
        board: {
          title: 'Lesson 9: On the job, the exhibit list',
          lines: [
            'The pretrial order says what is due and when',
            'An exhibit list: number, description, Bates, witness',
            'Records need a witness or a 902(11) certificate',
            'Report back by email: what is done, what is not',
          ],
        },
      },
      { say: 'Start with the order. A judge’s scheduling or pretrial order says what the list must hold and when it is due. Read it before you open a spreadsheet.' },
      {
        say: 'Then the list itself, in Excel or Google Sheets. One row per exhibit, one column for each question the judge, the clerk and the other side will ask.',
        board: {
          title: 'The exhibit list (a spreadsheet)',
          lines: [
            'PX-1, PX-2 … (plaintiff); DX-1 … (defense)',
            'Description, date, and Bates range (the page stamp)',
            'Sponsoring witness: who will authenticate it',
            'Basis for admission; the objection to expect',
            'Status: stipulated, objected, certified, open',
          ],
        },
      },
      { say: 'Bates numbers are the stamp put on every page produced in discovery, like FASTLANE000114. They let everyone point at the same page.' },
      { say: 'Number exhibits PX for plaintiff and DX for defense. Keep numbers fixed once the list is served, since every motion and outline will cite them.' },
      { say: 'Row one: Fastlane’s dispatch log, produced in discovery, with a 2:14 PM entry for Dale’s van. It is a business record. Who can sponsor it?' },
      {
        check: {
          ask: 'Who can sponsor Fastlane’s dispatch log, a business record, at trial?',
          replies: [
            'Walt, who watched the crash',
            'Fastlane’s records custodian, or a signed Rule 902(11) certificate in her place',
            'No one: documents prove themselves',
            'Only Dale, because he drove',
          ],
          right: 1,
          why: 'A custodian or other qualified witness can lay the business-record foundation. A certification meeting Rule 902(11) can replace her testimony.',
        },
      },
      {
        say: 'The shortcut is a certification. A custodian signs that the record meets the business-records rules, and written notice goes out before trial.',
        board: {
          title: 'Business records by certificate (902(11))',
          lines: [
            'Made at or near the time by someone with knowledge',
            'Kept in the course of regular business activity',
            'Making the record was a regular practice',
            'Custodian signs; written notice goes to the other side',
            'Record and certificate available for inspection first',
          ],
        },
      },
      { say: 'Ask Fastlane’s lawyers for a stipulation first. Often both sides agree on most exhibits, and the list shows which ones still need a witness.' },
      { say: 'A stipulation saves everyone’s time. Many exhibits are never really in doubt, and a judge is pleased when the sides narrow the fight to a few.' },
      {
        check: {
          ask: 'Ms. Chen asks, “Can we skip a witness for the dispatch log?” What is the best answer?',
          replies: [
            'No: business records always need a live witness',
            'Yes: just hand it to the jury',
            'Yes, with a signed Rule 902(11) certificate, notice and access to the other side in time',
            'Yes, if Walt says it looks right',
          ],
          right: 2,
          why: 'The certificate plus advance written notice and inspection is how Rule 902(11) works. The other side may still challenge trustworthiness.',
        },
      },
      { say: 'Watch the dates. The order may require such notice a set number of days before trial. Count backward on a calendar and put the date in your email.' },
      {
        solve: {
          title: 'The notice deadline',
          prompt: 'The scheduling order requires written notice of any Rule 902(11) certification at least 21 days before trial. Trial starts June 20. What is the last day of May to serve the notice? Enter the day of the month.',
          answer: 30,
          hints: [
            'Count backward from June 20: June 1 is 19 days earlier. May 31 is 20 days earlier.',
            'You need 21 days before trial, so go one day further back than May 31.',
          ],
          solution: 'June 20 minus 20 days is May 31. Twenty-one days before June 20 is May 30. Serving on May 30 gives exactly 21 days. Always read your own judge’s order for the real number.',
          after: 'May 30. A deadline missed by a day can cost an exhibit.',
        },
      },
      {
        say: 'Now the email. Lawyers read these between hearings. Lead with what they must decide, give the status in numbers, then name the risk.',
        board: {
          title: 'The status email',
          lines: [
            'Subject line says what it is: “Exhibit list: status”',
            'First lines: what you need decided, and by when',
            'Then the numbers: ready, open, at risk',
            'One sentence on the biggest risk',
          ],
        },
      },
      {
        lab: {
          title: 'The pretrial conference',
          at: 0,
          intro: 'Come up to the bench. At the pretrial conference the judge goes through the exhibit list one row at a time. Odessa marks the list as you go.',
          steps: [
            {
              do: 'PX-1: the dispatch log',
              ask: 'Fastlane says, “We object to authenticity.” You served a 902(11) certificate and proper notice. What happens?',
              replies: [
                'The log is out',
                'The judge will likely find it authentic unless Fastlane shows a real problem',
                'You must call a witness anyway',
              ],
              right: 1,
              why: 'A certified business record is self-authenticating. Fastlane can still argue the record is untrustworthy under Rule 803(6)(E), but the burden is on it.',
            },
            {
              do: 'PX-2: Walt’s photo of the corner',
              ask: 'Who sponsors Walt’s photo of Mill Street and Oak Avenue?',
              replies: [
                'The photo lab',
                'Walt: it fairly and accurately shows the corner',
                'No one needed',
              ],
              right: 1,
              why: 'A witness who knows the scene can authenticate a photo. He need not be the photographer.',
            },
            {
              do: 'PX-3: the police report',
              ask: 'The officer’s report quotes a bystander. What belongs in the list’s “basis” column?',
              replies: [
                'Public record for the officer’s part; the bystander’s words need an exception of their own',
                'Public record for the whole report',
                'Not hearsay because an officer wrote it',
              ],
              right: 0,
              why: 'Each layer needs its own route in (Rule 805). The public-records exception covers the officer’s layer only.',
            },
            {
              do: 'PX-4: Fastlane’s new phone policy',
              ask: 'Maria’s side lists Fastlane’s post-crash phone policy as an exhibit. What goes in the “expected objection” column?',
              replies: [
                'No objection is possible',
                'Hearsay only',
                'Rule 407 objection, if offered to prove negligence',
              ],
              right: 2,
              why: 'Rule 407 keeps out later fixes to prove fault, so Fastlane will object. The note on the list tells Ms. Chen to be ready, and to think of another purpose, such as control, if it is disputed.',
            },
            {
              do: 'Hand the list back',
              see: 'Odessa stamps the pages. “A good list is a map for everyone in the room,” she says. “The judge never has to ask what an exhibit is.”',
            },
          ],
          record: 'In your own words: what four things should every row of an exhibit list tell a reader?',
          after: 'Number, what it is, who vouches for it, and what could go wrong. That is a row.',
        },
      },
      {
        code: {
          title: 'The status email to Ms. Chen',
          kind: 'write',
          prompt: 'Write a short email to Ms. Chen. The list has 12 exhibits: 9 are stipulated or ready, 2 need a Rule 902(11) certificate, and 1 may draw a Rule 407 objection. End by asking for a decision.',
          starter: 'Hi, the list is mostly done.',
          tests: [
            { name: 'Gives the count of 12', uses: '\\b12\\b' },
            { name: 'Mentions the certificate', uses: 'certificat', flags: 'i' },
            { name: 'Names Rule 407', uses: '407' },
            { name: 'Asks for a decision', uses: 'decide|decision|confirm|approve|\\?', flags: 'i' },
            { name: '4 to 9 sentences', sentences: [4, 9] },
            { name: '60 to 150 words', words: [60, 150] },
          ],
          hints: [
            'Lead with the status, in numbers, and put the decision you need near the end.',
            'Ms. Chen, the exhibit list is ready for your review. Of our 12 exhibits, 9 … Two need … One may draw … Can you decide by …?',
          ],
          solution: 'Ms. Chen, the exhibit list is ready for your review. Of our 12 exhibits, 9 are stipulated or ready to go. Two, the dispatch log and the GPS records, still need a records certificate from Fastlane’s custodian under Rule 902(11). One, Fastlane’s new phone policy, may draw a Rule 407 objection if we offer it to show negligence. Can you decide by Thursday whether to serve the notice for the two certificates? The deadline is May 30.',
          review: 'A good status email gives numbers, names the two open items and the risk, and ends with one clear question and a date. It is short enough to read on a phone.',
          after: 'That is an email a busy lawyer thanks you for.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'List the columns of an exhibit list and say why each is there.',
          example: 'Sponsoring witness: because every exhibit needs someone to vouch for it.',
        },
      },
      { say: 'Good. The list looks clerical, but it is strategy: it shows what you can prove and where you are exposed. Next, the motions that shape a trial.' },
    ],
    recap: [
      'An exhibit list gives each exhibit a number, a description, a Bates range, its sponsoring witness, the basis for admission and its status.',
      'A business record comes in through a custodian or a Rule 902(11) certificate, with written notice and access given to the other side in time.',
      'Read the court’s order for deadlines, count back on a calendar, and send the lawyer a short status email that ends with the decision needed.',
    ],
    words: [
      { term: 'exhibit list', means: 'a numbered table of the items each side will offer at trial' },
      { term: 'Bates number', means: 'a page stamp put on produced documents so all can cite the same page' },
      { term: 'sponsoring witness', means: 'the person who vouches for an exhibit' },
      { term: 'stipulation', means: 'an agreement between the sides, such as that an exhibit is authentic' },
      { term: 'custodian', means: 'the person who keeps an organization’s records and can explain them' },
      { term: 'certification', means: 'a signed statement that a record meets the business-records rules' },
    ],
    homework: {
      deed: 'Build an exhibit-list spreadsheet and fill six rows from a made-up case',
      how: '1. In Excel or Google Sheets make columns: number, description, date, source, sponsoring witness, basis for admission, expected objection, status. 2. Invent six exhibits for a simple dispute (a damaged package, a late rent payment). 3. Fill every column for every row. 4. Add a note on the one row most likely to be challenged. Save the sheet.',
      link: 'https://www.law.cornell.edu/rules/fre/rule_902',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'law303-10',
    title: 'Motions in limine: settling the fight before the jury sits',
    minutes: 14,
    goals: [
      'Say what a motion in limine asks and when a ruling sticks',
      'Draft the core paragraph of one',
      'Know the steps before filing: the order, the conference, the proposed order',
    ],
    steps: [
      {
        say: 'Ms. Chen again: “Fastlane may tell the jury about Maria’s old injury claim. Draft a motion to keep it out before trial.” That is a motion in limine.',
        board: {
          title: 'Lesson 10: Motions in limine',
          lines: [
            'In limine: “at the threshold,” before the jury hears it',
            'It asks the judge to rule on admissibility in advance',
            'Rule 104(a): the judge decides preliminary questions',
            'A definitive ruling saves the objection (103(b))',
          ],
        },
      },
      {
        say: 'Why file one? Some damage cannot be undone. Once a jury hears “she sued before,” no instruction un-rings that bell. A ruling in advance prevents it.',
        board: {
          title: 'Why file in limine',
          lines: [
            'A bell cannot be un-rung: “she sued before”',
            'Both sides plan their openings around the rulings',
            'Fewer sidebars in front of the jury',
            'The jury never hears what the judge excludes',
          ],
        },
      },
      { say: 'Read the judge’s standing order first. Many set page limits and a deadline, and expect you to confer with the other side first.' },
      {
        check: {
          ask: 'You plan a motion in limine on Maria’s old claim. What is the first step, before drafting or filing?',
          replies: [
            'File immediately, so you are first',
            'Read the judge’s standing order and confer with Fastlane’s lawyers if it requires',
            'Email the judge directly',
            'Tell the jury',
          ],
          right: 1,
          why: 'Standing orders and local rules set deadlines, page limits and conference requirements. Missing them can lose the motion.',
        },
      },
      {
        say: 'A motion in limine is short. Judges read dozens. Give the ruling you want, the rule, and the reason, in about a page per issue.',
        board: {
          title: 'Anatomy of the motion',
          lines: [
            'Title: Plaintiff’s Motion in Limine No. 1',
            'The evidence to exclude, in one precise sentence',
            'The rule: 401–403, 404, 407, 408 …',
            'The reason, tied to our facts, and the ruling we ask for',
            'A proposed order the judge can sign',
          ],
        },
      },
      { say: 'Be precise. “Exclude any reference to Ms. Ortiz’s earlier injury claim” is a ruling a judge can enforce. “Exclude bad facts” is not.' },
      { say: 'File one motion per issue, numbered: Motion in Limine No. 1, No. 2, and so on. Then the judge can grant one and deny another without sorting a tangle.' },
      { say: 'Ask also that defense counsel tell its own witnesses about the ruling. A witness who blurts the forbidden thing can cause a mistrial.' },
      {
        check: {
          ask: 'The judge rules definitively before trial that Maria’s old claim is out. Must Maria’s lawyer object again at trial to keep that ruling?',
          replies: [
            'Yes: every time it comes up',
            'No: a definitive ruling preserves the issue (Rule 103(b))',
            'Only if the jury is present',
            'Only after the verdict',
          ],
          right: 1,
          why: 'Rule 103(b): once the court rules definitively on the record, a party need not renew the objection or offer of proof to preserve the claim of error.',
        },
      },
      {
        say: 'The judge may grant, deny or reserve. A reserved or tentative ruling means you object again at trial, the moment the topic arises.',
        board: {
          title: 'What the judge may do',
          lines: [
            'Granted: the topic stays out; witnesses are warned',
            'Denied: the topic may come in; save your record',
            'Reserved: wait; object when it comes up',
            'Definitive ruling: no need to renew (103(b))',
          ],
        },
      },
      { say: 'Experts get their own version: a Rule 702 motion to exclude, often with a hearing outside the jury. The side offering the expert carries the burden.' },
      {
        check: {
          ask: 'The judge says, “I’ll reserve ruling until I hear the evidence.” Fastlane then raises the old claim in opening. What should Maria’s lawyer do?',
          replies: [
            'Nothing: the motion covered it',
            'Object when it comes up, and ask for a ruling',
            'Wait for the verdict',
            'Ask the jury to ignore it later',
          ],
          right: 1,
          why: 'A reserved ruling decides nothing yet. The objection must be made when the topic arises, so the judge can rule and the record is protected.',
        },
      },
      { say: 'Last, tone. Plain headings, short paragraphs and one honest sentence on the other side’s best argument keep you credible with a tired judge.' },
      { say: 'Timing matters too. The order sets a filing date and a date for the other side’s response. Put both on your calendar the day the order arrives.' },
      {
        lab: {
          title: 'Three motions at the bench',
          at: 0,
          intro: 'Come up to the bench. Ms. Chen and Fastlane’s lawyer are arguing motions in limine. The judge wants your rulings.',
          steps: [
            {
              do: 'Motion 1: the old injury claim',
              ask: 'Fastlane wants to tell the jury Maria made an injury claim years ago after a different accident. Your ruling?',
              replies: [
                'Denied: any claim is relevant',
                'Denied: it shows credibility',
                'Granted: it is irrelevant here and unfairly prejudicial (401–403)',
              ],
              right: 2,
              why: 'A claim from an unrelated accident does not make anything in this crash more or less probable, and it invites “she is a sue-er” thinking.',
            },
            {
              do: 'Motion 2: the settlement letter',
              ask: 'Fastlane moves to bar Maria from showing its $5,000 pre-suit offer to prove fault. Ruling?',
              replies: [
                'Granted: Rule 408 bars it for that purpose',
                'Denied: it is an admission',
                'Denied: offers are public',
              ],
              right: 0,
              why: 'Rule 408 keeps settlement offers out to prove liability or amount, so people can try to settle.',
            },
            {
              do: 'Motion 3: the mechanic',
              ask: 'Maria moves to bar Fastlane’s mechanic from saying the brakes were “fine,” since he never inspected the van. Your first step?',
              replies: [
                'Let the jury decide his basis',
                'Deny: mechanics always qualify',
                'Hold a hearing outside the jury on his basis under Rule 702',
              ],
              right: 2,
              why: 'The judge is the gatekeeper. A hearing outside the jury lets her test his basis before anyone hears the opinion.',
            },
            {
              do: 'Make the ruling definitive',
              ask: 'The judge grants Motion 1 and says, on the record, that it is final. What must Fastlane do to preserve its complaint?',
              replies: [
                'Nothing more: a definitive ruling preserves it',
                'Object again in opening',
                'Wait for the verdict and then object',
              ],
              right: 0,
              why: 'Rule 103(b): a definitive ruling needs no renewed objection or offer of proof.',
            },
            {
              do: 'Hand back the motions',
              see: 'Odessa stamps three orders. “Every motion in limine,” she says, “is a trial you win or lose before the jury sits.”',
            },
          ],
          record: 'In your own words: why file a motion in limine instead of waiting to object at trial?',
          after: 'Some bells cannot be un-rung. That is what the motion is for.',
        },
      },
      {
        code: {
          title: 'The core paragraph of Motion No. 1',
          kind: 'write',
          prompt: 'Write the core paragraph of a motion in limine to exclude Ms. Ortiz’s earlier injury claim. Cite Rules 401 and 403, state the exact ruling you ask for, and keep it to three to five sentences.',
          starter: 'The judge should keep it out.',
          tests: [
            { name: 'Says in limine', uses: 'in limine', flags: 'i' },
            { name: 'Cites Rule 401', uses: '401' },
            { name: 'Cites Rule 403', uses: '403' },
            { name: 'Asks to exclude or bar', uses: 'exclude|preclude|bar', flags: 'i' },
            { name: 'Names the earlier claim', uses: 'earlier|prior|previous', flags: 'i' },
            { name: '3 to 5 sentences', sentences: [3, 5] },
            { name: '45 to 120 words', words: [45, 120] },
          ],
          hints: [
            'Four moves: the ruling you want, why it is irrelevant (401), why any value is outweighed (403), what order you request.',
            'Plaintiff moves in limine to exclude … It is irrelevant under Rules 401 and 402 because … Rule 403 … Plaintiff asks the Court to …',
          ],
          solution: 'Plaintiff moves in limine to exclude any reference to the injury claim Ms. Ortiz made after an unrelated accident years ago. The earlier claim has no tendency to make any fact of consequence in this case more or less probable, so it is irrelevant under Rules 401 and 402. Any slight value is substantially outweighed by the danger of unfair prejudice under Rule 403, because jurors may decide she is the kind of person who sues. Plaintiff asks the Court to bar the topic and to instruct defense counsel to warn its witnesses.',
          review: 'Good motions state the exact ruling sought, apply 401 and 403 to the facts, and end with the order requested. They do not argue the whole case.',
          after: 'Ruling, rule, reason, order. A judge can sign that.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the five parts of a motion in limine and what each must do, in your own words.',
          example: 'Precise evidence: so the judge can enforce the order.',
        },
      },
      { say: 'Good. Win the rulings before the jury sits, and the trial runs on your terms. Next: the evidence of our time, on phones.' },
    ],
    recap: [
      'A motion in limine asks the judge to rule on admissibility before the jury hears the evidence, so damage cannot be done first.',
      'It names the evidence precisely, the rule, the reason and the order sought. Read the standing order, and confer with the other side if it requires.',
      'A definitive ruling saves the issue; a reserved or tentative one needs a fresh objection at trial. Expert challenges go under Rule 702.',
    ],
    words: [
      { term: 'motion in limine', means: 'a pretrial request for a ruling on whether evidence may be shown to the jury' },
      { term: 'standing order', means: 'a judge’s own written rules for how cases before her proceed' },
      { term: 'meet and confer', means: 'to talk with the other side before filing, as many courts require' },
      { term: 'proposed order', means: 'a draft ruling the judge can sign if she agrees' },
      { term: 'definitive ruling', means: 'a final ruling that needs no renewed objection' },
      { term: 'reserve', means: 'to put off a decision until the evidence comes up at trial' },
    ],
    homework: {
      deed: 'Read a real judge’s standing order and summarize its motion rules',
      how: '1. Search the website of a federal or state court for “standing order” and “motions in limine” and pick one judge’s. 2. Read it and note: page limit, deadline, whether the sides must confer, what to attach. 3. Write a half page saying what a motion to that judge must look like. Save the page and the link.',
      link: 'https://www.uscourts.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'law303-11',
    title: 'Digital evidence: texts, screenshots, photos and video',
    minutes: 14,
    goals: [
      'Authenticate a text, a social media post and a video',
      'Preserve digital evidence so it can be trusted',
      'Write a polite, specific preservation request',
    ],
    steps: [
      {
        say: 'Today’s evidence lives on phones. Ms. Chen wants three things for trial: Dale’s texts, Walt’s video of the corner and Fastlane’s dashcam footage.',
        board: {
          title: 'Lesson 11: Digital evidence',
          lines: [
            'Preserve it first: if it is deleted, it may be gone',
            'Authenticate it: Rule 901 asks if it is what you say',
            'Self-authenticating forms: 902(13) and (14)',
            'A screenshot is a copy: keep the original too',
          ],
        },
      },
      { say: 'Preservation comes first. Once a lawsuit is reasonably expected, a party must keep relevant data. Losing it can bring sanctions (Civil Rule 37(e)).' },
      { say: 'A preservation letter from the lawyer tells the other side what to keep: the dashcam video, the GPS logs, the driver’s phone records, and the dates.' },
      {
        say: 'Texts are authenticated like letters, by distinctive features and circumstances. The question is whether a jury could find Dale wrote it.',
        board: {
          title: 'Authenticating a text (Rule 901(b)(4))',
          lines: [
            'Sent from Dale’s known number',
            'Part of a thread he answered, in his own style',
            'Contains facts only Dale would know',
            'A name on the screen alone is not enough',
          ],
        },
      },
      { say: 'Social media is the same, with a warning. Anyone can open an account in anyone’s name. Courts look for more than the name on the profile.' },
      {
        check: {
          ask: 'Maria offers a screenshot of a post from an account named “DaleD.” Which is the strongest authentication?',
          replies: [
            'The account bears his name',
            'A friend says it looks like his',
            'His employer says he uses it, he replied to friends there, and it has details only he knew',
            'The post was public',
          ],
          right: 2,
          why: 'Rule 901(b)(4) looks at distinctive characteristics and context. A name alone proves little, since anyone can use any name.',
        },
      },
      {
        say: 'Video is authenticated by a witness who saw the scene, or by showing the process that made it produces accurate results.',
        board: {
          title: 'Video and photos (Rule 901(b)(1), (9))',
          lines: [
            'Witness: “That is the corner, and it shows it fairly.”',
            'Process: a dashcam’s settings, clock and storage',
            'Custodian: how the file was copied and kept',
            'Edits: any trimmed clip must be disclosed',
          ],
        },
      },
      {
        say: 'Rule 902(14) lets a qualified person certify a copy by its hash value, a digital fingerprint. If the two hashes match, the files are identical.',
        board: {
          title: 'Self-authenticating electronic records',
          lines: [
            '902(13): records made by an electronic system, certified',
            '902(14): a copy of a device or file, by hash value, certified',
            'A qualified person signs; notice goes to the other side',
            'The record still has to be relevant and not barred',
          ],
        },
      },
      {
        check: {
          ask: 'A technician certifies that a phone video and the copy produced have matching hash values. What does that show?',
          replies: [
            'The people in it are who we say',
            'The video is relevant',
            'The copy is identical to the original file',
            'The video is not hearsay',
          ],
          right: 2,
          why: 'A hash match shows the copy is identical. It says nothing about relevance, who is shown or whether anyone’s words are hearsay.',
        },
      },
      { say: 'A screenshot is a copy. Keep the original, and capture the whole screen: the number, the time and the messages around the one you want.' },
      { say: 'Rule 106 matters too. If you show one text, the other side may ask the judge to include the rest of the thread that fairly shows what was said.' },
      { say: 'Metadata helps. A phone photo carries its date, time and device inside the file. Do not edit the original; crop a copy, and say that you did.' },
      { say: 'Ethics: collect only what is yours or lawfully given. Logging in to someone else’s account, even by guessing, can be a crime. Lawyers use discovery.' },
      {
        check: {
          ask: 'Maria’s team needs the texts on Dale’s phone. What is the right way?',
          replies: [
            'Ask for them in discovery, with a preservation request',
            'Guess his passcode while he is at lunch',
            'Wait until trial',
            'Ask Walt to take the phone',
          ],
          right: 0,
          why: 'Discovery is the lawful route, and a preservation request protects the data until it is produced. Unauthorized access can be a crime.',
        },
      },
      {
        lab: {
          title: 'Authenticating Walt’s video',
          at: 1,
          intro: 'Come to the witness stand. Walt took a twenty-second phone video of the intersection a minute after the crash. You will lay its foundation.',
          steps: [
            {
              do: 'Begin the foundation',
              ask: 'Which first question starts it?',
              replies: [
                'Walt, does this prove the light was red?',
                'Walt, do you recognize this file on your phone? What is it?',
                'Walt, who owns the phone company?',
              ],
              right: 1,
              why: 'Start by having the witness recognize the item. “Proves” is argument.',
            },
            {
              do: 'Show it is unaltered',
              ask: 'Which question shows the video is complete and unchanged?',
              replies: [
                'Did you edit or trim it after you filmed it?',
                'Do you like the video?',
                'Is the sound loud?',
              ],
              right: 0,
              why: 'Authentication needs the video to be what the proponent says. “No edits” is part of that.',
            },
            {
              do: 'Tie it to the scene',
              ask: 'Which question ties it to the day?',
              replies: [
                'Is this a good-looking video?',
                'Does it fairly and accurately show the corner as you saw it that afternoon?',
                'How many views will it get?',
              ],
              right: 1,
              why: 'Fair and accurate is the standard foundation question for photos and video.',
            },
            {
              do: 'Offer it',
              see: '“Your Honor, I offer Plaintiff’s Exhibit 7.” “Any objection?” “None.” “It is admitted.” Odessa logs it, and Dutch dims the lights for the jury.',
            },
          ],
          record: 'In your own words: which questions does a video foundation need?',
          after: 'Recognize it, unaltered, ties to the scene, offer. That is a clean foundation.',
        },
      },
      {
        code: {
          title: 'The preservation request',
          kind: 'write',
          prompt: 'Write a short preservation request to Fastlane’s counsel. Name the dashcam video, the GPS logs and the driver’s phone records for May 4, ask them to preserve and confirm, and keep it polite.',
          starter: 'Keep your stuff.',
          tests: [
            { name: 'Uses “preserve”', uses: 'preserv', flags: 'i' },
            { name: 'Names the video', uses: 'dashcam|video', flags: 'i' },
            { name: 'Names the GPS logs', uses: 'GPS' },
            { name: 'Names the phone records', uses: 'phone', flags: 'i' },
            { name: 'Names the date', uses: 'May 4' },
            { name: 'Asks for confirmation', uses: 'confirm', flags: 'i' },
            { name: 'No threats', lacks: 'or else|regret|threaten', flags: 'i' },
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: '40 to 110 words', words: [40, 110] },
          ],
          hints: [
            'Say who you represent, what happened, exactly what to keep, and ask for a written confirmation.',
            'Dear Counsel: This firm represents Maria Ortiz … Please preserve all … for May 4 … Please confirm …',
          ],
          solution: 'Dear Counsel: This firm represents Maria Ortiz in her claim against Fastlane Delivery arising from the May 4 collision at Mill Street and Oak Avenue. Please preserve all dashcam video, GPS and route logs, and the driver’s phone records for that day, and suspend any routine deletion of them. These materials are relevant to the claim. Please confirm in writing that they are being kept, and contact me with any questions.',
          review: 'A good request is specific about the items, the date and the incident, polite and firm, and asks for written confirmation.',
          after: 'Specific, courteous and dated. That is the letter that gets a reply.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: what makes a text, a social post and a video each trustworthy enough to show a jury?',
          example: 'Text: known number and facts only the sender knew. Video: a witness who says it is fair and accurate.',
        },
      },
      { say: 'Good. In an age of screenshots, the one who preserved the whole thread wins arguments. Last in this unit: privilege and experts at work.' },
    ],
    recap: [
      'Preserve first. A lawyer’s preservation request names the items and dates, since losing data can bring sanctions under Civil Rule 37(e).',
      'Authenticate texts and posts by distinctive features and context, not a name alone; video by a witness who says it is fair and accurate.',
      'Keep originals and full-screen captures. A hash match shows a copy is identical. Get data through discovery, never from accounts that are not yours.',
    ],
    words: [
      { term: 'preservation request', means: 'a letter asking the other side to keep specific data' },
      { term: 'metadata', means: 'data about a file, such as when and on what device it was made' },
      { term: 'hash value', means: 'a digital fingerprint that shows whether two files are identical' },
      { term: 'dashcam', means: 'a camera in a vehicle that records the road' },
      { term: 'completeness', means: 'the rule that the rest of a writing be shown when part is' },
      { term: 'discovery', means: 'the formal exchange of evidence before trial' },
    ],
    homework: {
      deed: 'Preserve a harmless text thread three ways and test it on a friend',
      how: '1. Choose a harmless thread of yours (an appointment or a delivery). 2. Capture it by a full-screen screenshot with the number and dates visible, by a PDF or export if your phone allows, and by a short note listing the date, number and how you captured it. 3. Show a friend and ask whether it would convince a stranger. Keep the three captures. Never use anyone else’s account.',
      link: 'https://www.law.cornell.edu/rules/fre/rule_901',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'law303-12',
    title: 'Privilege logs, clawbacks and working with experts',
    minutes: 14,
    goals: [
      'Log withheld documents without revealing what they say',
      'Respond when a privileged document is sent by mistake',
      'Read an expert’s disclosure the way a lawyer does',
    ],
    steps: [
      {
        say: 'A box of documents arrives from Fastlane’s lawyers. Ms. Chen: “Check it for anything privileged and tell me what to do.” It happens in every big case.',
        board: {
          title: 'Lesson 12: Privilege on the job',
          lines: [
            'Withholding: a privilege log lists what and why',
            'Mistaken production: clawback (Civil Rule 26(b)(5)(B))',
            'A court order can protect against waiver (Rule 502(d))',
            'Experts: a disclosure report (Civil Rule 26(a)(2)(B))',
          ],
        },
      },
      { say: 'A side that withholds a document as privileged must say so. Civil Rule 26(b)(5)(A) asks for a log: enough to judge the claim, not to reveal it.' },
      {
        say: 'The log is a spreadsheet, like the exhibit list. One row per withheld document.',
        board: {
          title: 'A privilege log',
          lines: [
            'Date, author, recipients (and who is a lawyer)',
            'Type: email, memo, letter',
            'Privilege claimed: attorney–client or work product',
            'Description that reveals no advice: “seeking legal advice”',
            'Bates or control number',
          ],
        },
      },
      { say: 'Work product is privilege’s cousin: materials prepared in anticipation of litigation by or for a party or its lawyers. It shields their preparation.' },
      {
        check: {
          ask: 'Which description is right for a privilege log entry?',
          replies: [
            'Email from in-house lawyer to the CEO asking for facts for legal advice on the accident',
            'Email from in-house lawyer saying Fastlane should settle because Dale was texting',
            'Email: privileged',
            'Top secret',
          ],
          right: 0,
          why: 'A good entry shows who, what kind and why privileged, without revealing the advice. The second gives away the content; the others say too little to assess.',
        },
      },
      { say: 'Mistakes happen. Say the box holds an email from Fastlane’s in-house lawyer that is plainly legal advice. Stop reading and tell Ms. Chen.' },
      {
        say: 'There are two sets of rules: the rules of procedure and the lawyers’ ethics rules.',
        board: {
          title: 'Clawback and waiver',
          lines: [
            'Sender notifies: names the document and the privilege claim',
            'Receiver promptly returns, sequesters or destroys it',
            'No use of it until the court resolves the dispute',
            '502(b): a mistaken disclosure is no waiver if care was taken',
            'Rule 502(d): a court order makes “no waiver” binding everywhere',
          ],
        },
      },
      { say: 'Ethics adds a layer. ABA Model Rule 4.4(b): a lawyer who gets a document sent by mistake must promptly notify the sender. Check your state’s version.' },
      { say: 'Ask for a Rule 502(d) order early. A protective order that says production is no waiver saves both sides from fights over “reasonable steps.”' },
      { say: 'Experts are paid, and that is fair game on cross. Fastlane’s engineer will be asked what he charges and what facts the lawyers told him to assume.' },
      {
        check: {
          ask: 'You notice an email from Fastlane’s in-house lawyer, plainly advice, in the production. What should happen first?',
          replies: [
            'Read it fully and use it at trial',
            'Stop reading and tell the supervising lawyer, who will notify Fastlane',
            'Post it online',
            'Delete it without telling anyone',
          ],
          right: 1,
          why: 'Ethics rules and Civil Rule 26(b)(5)(B) call for prompt notice, then return, sequestering or destroying it. Using it risks sanctions.',
        },
      },
      {
        solve: {
          title: 'Which emails get logged?',
          prompt: 'Five emails are in the box. How many would you log as withheld for attorney–client privilege? (a) Client to her lawyer, confidential, asking for legal advice. (b) Lawyer to client with advice, cc: a friend outside the company. (c) Dispatcher to manager about a schedule. (d) In-house lawyer to the CEO with advice, cc: the risk manager who must act on it. (e) Client to lawyer asking for a ride.',
          answer: 2,
          hints: [
            'Privilege needs a lawyer, a confidential communication, and legal advice. Sharing with an outsider breaks it.',
            '(a) and (d) fit. (b) was shared with an outsider, (c) has no lawyer, (e) asks for a ride, not advice.',
          ],
          solution: '(a) is confidential and seeks advice. (d) shares advice only with someone who needs it. (b) was copied to an outsider, so privilege is lost. (c) has no lawyer. (e) is not legal advice. Two.',
          after: 'Two of five. Privilege is narrower than people think.',
        },
      },
      {
        say: 'Now experts. Fastlane’s brake engineer must disclose a written report. Read it like a lawyer: every part is a strength or a line of cross.',
        board: {
          title: 'Reading an expert report (26(a)(2)(B))',
          lines: [
            'A complete statement of every opinion, and the reasons',
            'The facts or data considered',
            'Exhibits to be used; qualifications; past cases',
            'Compensation: what the expert is paid',
            'Drafts and lawyer talks mostly protected (26(b)(4))',
          ],
        },
      },
      { say: 'Opinions not in the report are usually kept out at trial. So a paralegal first asks: does every opinion we expect to face appear in it?' },
      {
        check: {
          ask: 'At trial Fastlane’s engineer offers a new opinion that is not in his report. What will Maria’s lawyer say, and what is the likely result?',
          replies: [
            'Nothing: new opinions are always allowed',
            'That experts may never testify',
            'That the jury must decide it',
            'It was not disclosed; the judge may exclude it (Civil Rules 26(a)(2), 37(c)(1))',
          ],
          right: 3,
          why: 'The disclosure must contain every opinion. A party that fails to disclose may be barred from using the information, unless the failure was justified or harmless.',
        },
      },
      {
        code: {
          title: 'The clawback note',
          kind: 'write',
          prompt: 'You represent Fastlane. A privileged email was produced by mistake. Write a short note to Maria’s lawyer asking for it back under Civil Rule 26(b)(5)(B). Say it was inadvertent and ask her to return or destroy it.',
          starter: 'Please delete that email.',
          tests: [
            { name: 'Says inadvertent', uses: 'inadvertent', flags: 'i' },
            { name: 'Claims privilege', uses: 'privilege', flags: 'i' },
            { name: 'Cites the rule', uses: '26\\(b\\)\\(5\\)\\(B\\)|502', flags: 'i' },
            { name: 'Asks to return or destroy', uses: 'return|sequester|destroy', flags: 'i' },
            { name: 'Asks her not to use it', uses: 'not (use|review|read)|refrain', flags: 'i' },
            { name: '2 to 5 sentences', sentences: [2, 5] },
            { name: '30 to 90 words', words: [30, 90] },
          ],
          hints: [
            'Three moves: say what was sent by mistake, claim the privilege, and ask her to stop using it and send it back.',
            'Dear Counsel: Our production included an email … sent inadvertently … Under Rule 26(b)(5)(B), please …',
          ],
          solution: 'Dear Counsel: Our production of May 2 included one email, Bates FASTLANE004412, that is protected by the attorney–client privilege and was sent inadvertently. Under Civil Rule 26(b)(5)(B), please return or destroy all copies and do not use or review it further. Please confirm in writing when this is done.',
          review: 'A good note names the document, the privilege and the mistake, cites the rule, and asks for return or destruction and for no further use.',
          after: 'Quick, specific and polite. Speed counts in a clawback.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: what must you do if you notice a document in a production that looks sent by mistake?',
          example: 'Stop reading, tell the supervising lawyer, and let her notify the sender.',
        },
      },
      { say: 'Good. That is the job: lists, motions, phones and privilege. Next, a project of your own that uses all of it, in real life.' },
    ],
    recap: [
      'A privilege log lists each withheld document by date, author, recipients and type, with a description that does not reveal the advice.',
      'If a privileged document arrives by mistake, stop reading and tell the lawyer. Rule 26(b)(5)(B) and ethics rules call for notice, return and no use.',
      'Read an expert’s report for every opinion, the data, the pay and the past cases. An opinion that was not disclosed may be excluded.',
    ],
    words: [
      { term: 'privilege log', means: 'a list of withheld documents and why each is privileged' },
      { term: 'work product', means: 'materials prepared in anticipation of litigation' },
      { term: 'clawback', means: 'a request to return a privileged document produced by mistake' },
      { term: 'inadvertent', means: 'done by mistake' },
      { term: 'waiver', means: 'giving up a privilege by disclosure or by conduct' },
      { term: 'expert report', means: 'the written disclosure of an expert’s opinions and basis' },
    ],
    homework: {
      deed: 'Write a six-row privilege log for made-up emails and decide each',
      how: '1. Invent six emails in a simple dispute between a homeowner and a contractor (some with a lawyer, some with a friend copied, some about scheduling). 2. In a spreadsheet record date, author, recipients, type and whether privilege applies. 3. For the ones you would withhold, write a log description that reveals no advice. Save the sheet. Use only made-up emails.',
      link: 'https://www.law.cornell.edu/rules/frcp/rule_26',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'law303-13',
    title: 'Plan your proof file: the claim, the facts, the timeline',
    minutes: 14,
    goals: [
      'Pick a real matter and state your claim in one sentence',
      'List the facts you would have to prove',
      'Build a timeline and a list of evidence to find',
    ],
    steps: [
      {
        say: 'Unit four is one project, and it is yours: a proof file for something real in your life, built as trial lawyers build one. Four sittings; you keep it.',
        board: {
          title: 'Lesson 13: Your proof file',
          lines: [
            'Plan it (today): claim, facts, timeline, wish list',
            'Do it: collect and preserve',
            'Check it the way the other side would',
            'Finish it: one page, an index and your story',
          ],
        },
      },
      { say: 'A proof file is a folder: a one-page summary, a timeline, an index of exhibits and the exhibits. A stranger can read it cold and see what happened.' },
      { say: 'Choose the matter. Small and real works best: a deposit, a refund, a billing error, a warranty, a missed paycheck. A closed matter is fine.' },
      { say: 'Safety first. This is organizing your own papers, not legal advice. For anything big or risky, like an injury or a crime, see a licensed lawyer.' },
      {
        check: {
          ask: 'Which is the best matter for this project?',
          replies: [
            'A friend’s fight with her boss, which you will handle for her',
            'A $400 deposit your old landlord has not returned',
            'A neighbor’s dispute, which you plan to record secretly',
            'Your cousin’s injury case, where you will advise him',
          ],
          right: 1,
          why: 'Choose your own small matter, with your own papers. Handling someone else’s case is legal advice, and secret recording may be illegal.',
        },
      },
      {
        say: 'Write the claim in one sentence, with an actor, a wrong and a remedy: “Greenway Apartments owes me $400 of my deposit from my June move-out.”',
        board: {
          title: 'Step 1: the claim in one sentence',
          lines: [
            'Who did what to whom',
            'What you want: money, a repair, a correction',
            'Say it neutrally: no anger, no guesses about why',
            'If it will not fit in a sentence, it is still fuzzy',
          ],
        },
      },
      { say: 'Now the facts you must prove. Lawyers call them elements. Ask: what would a stranger need to believe, step by step, to agree with me?' },
      {
        say: 'Here are the facts for a deposit dispute. Notice each one is a plain event with a date, not a feeling.',
        board: {
          title: 'Facts to prove: a deposit example',
          lines: [
            '1. I paid a $900 deposit on a date, under a lease',
            '2. I moved out and left the place clean, on a date',
            '3. I gave my forwarding address in writing',
            '4. The landlord kept $400 and sent no itemized list',
          ],
        },
      },
      { say: 'Each fact needs evidence and a witness who knows it firsthand: you, a roommate, a record. Deposit rules and deadlines vary, so check your state.' },
      {
        check: {
          ask: 'Which line is a provable fact, not an opinion?',
          replies: [
            'The landlord is a crook',
            'The landlord hates students',
            'The landlord kept $400 on March 3 and sent no itemized list',
            'Everyone knows the building is a dump',
          ],
          right: 2,
          why: 'A provable fact is a concrete event with a date or amount. The others are opinion or feeling, which a stranger cannot check.',
        },
      },
      { say: 'Do not worry yet about whether a fact is easy to prove. List it anyway. Planning shows you what to hunt for, and a hard fact is better known now.' },
      { say: 'Then the timeline. One line per event: date, what happened, source. Use a spreadsheet or a plain list. A good timeline is the spine of the whole file.' },
      {
        check: {
          ask: 'Which timeline row is best?',
          replies: [
            'Sometime in June: moved out',
            'June 30, 2:15 PM: handed keys to manager Lee (his email receipt, Exhibit 4)',
            'The landlord was unfair',
            'I was very polite',
          ],
          right: 1,
          why: 'A good row has a date and time, a who and what, and a source. The others are vague or are opinions.',
        },
      },
      {
        say: 'Last, the wish list. For each fact, what could prove it? Mark what you have and what you still need.',
        board: {
          title: 'The wish list',
          lines: [
            'Documents: lease, receipts, bank statements',
            'Messages: texts and emails, with dates',
            'Photos and video with dates inside the files',
            'People: who saw it, and what exactly they saw',
          ],
        },
      },
      {
        code: {
          title: 'Claim and facts: a practice case',
          kind: 'write',
          prompt: 'Jess paid a $900 deposit, moved out on June 30 leaving the apartment clean, emailed her forwarding address, and the landlord kept $400 without an itemized list. Write her claim, then the facts she must prove.',
          starter: 'Jess is mad at the landlord.',
          tests: [
            { name: 'States the $400 claim', uses: '\\$400' },
            { name: 'Mentions the deposit', uses: 'deposit', flags: 'i' },
            { name: 'Says what she must prove', uses: 'must (prove|show)|has to (prove|show)|needs to (prove|show)', flags: 'i' },
            { name: 'Names the move-out', uses: 'moved out|move-out', flags: 'i' },
            { name: 'Names the forwarding address or list', uses: 'forwarding address|itemi[sz]ed', flags: 'i' },
            { name: 'Stays factual', lacks: 'crook|liar|hate|jerk', flags: 'i' },
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: '35 to 110 words', words: [35, 110] },
          ],
          hints: [
            'One sentence for the claim, then one sentence for each fact she must prove.',
            'Jess’s claim: her landlord owes her $400 of the deposit … She must prove that she … She must prove that …',
          ],
          solution: 'Jess’s claim: her landlord owes her $400 of the $900 security deposit he kept after her move-out. She must prove that she paid the deposit. She must prove that she moved out and left the apartment clean. She must prove that she gave a forwarding address and that the landlord sent no itemized list of deductions.',
          review: 'Good answers state the claim in one neutral sentence with the amount, then list plain, provable facts. They do not guess at the landlord’s motives.',
          after: 'Claim, then facts, neutral and checkable. That is the whole plan.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your own claim in one sentence, and three facts you would have to prove. Leave out anger and guesses.',
          example: 'My old landlord owes me $400. Fact 1: I paid a $900 deposit on Aug 1 under a lease.',
        },
      },
      { say: 'Good. Your plan is the map for the next three lessons. Next sitting you collect the evidence, and you collect it so a stranger can trust it.' },
    ],
    recap: [
      'A proof file holds a one-page summary, a timeline, an index of exhibits and the exhibits. Pick a small, real matter of your own with your own papers.',
      'State the claim in one neutral sentence: who did what, and what you want. List the plain, provable facts a stranger would need to believe.',
      'Build a timeline, one dated line per event with its source, and a wish list of evidence for every fact. For big matters, see a lawyer.',
    ],
    words: [
      { term: 'proof file', means: 'a folder that holds a summary, timeline, index and evidence for one matter' },
      { term: 'claim', means: 'what you say the other side owes or did wrong' },
      { term: 'element', means: 'one fact you must prove for a claim to succeed' },
      { term: 'timeline', means: 'events in date order, each with its source' },
      { term: 'wish list', means: 'the evidence you would like to have for each fact' },
      { term: 'personal knowledge', means: 'what a witness saw or did herself' },
    ],
    homework: {
      deed: 'Plan your own proof file: claim, facts, timeline and wish list',
      how: '1. Pick one small matter of your own (a deposit, a refund, a billing error, a warranty). If it involves an injury, a crime or a lot of money, pick another. 2. Write the claim in one neutral sentence. 3. List three to six provable facts. 4. Build a timeline of at least eight dated lines with sources. 5. Make a wish list: for each fact, the evidence you have and what you still need. Save it as one document.',
      link: 'https://www.law.cornell.edu/wex/burden_of_proof',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'law303-14',
    title: 'Collect and preserve your evidence',
    minutes: 14,
    goals: [
      'Collect evidence without changing it',
      'Capture a text, an email and a photo so they can be trusted',
      'Write a memo to file while memory is fresh',
    ],
    steps: [
      {
        say: 'Today you gather. The rule of a good file is simple: keep the original untouched, work only on copies, and write down how you got everything.',
        board: {
          title: 'Lesson 14: Collect and preserve',
          lines: [
            'Originals stay as they are. Work on copies',
            'Capture the whole screen: number, date and time',
            'Name files so they sort: EX-01_2026-06-30_receipt',
            'Write the memo to file today, while it is fresh',
            'Index: number, what, date, which fact it proves',
          ],
        },
      },
      {
        say: 'Texts: screenshot the whole thread, with the number or name and the dates visible. Export the chat too if you can. Keep the originals on the phone.',
        board: {
          title: 'Capturing a text thread',
          lines: [
            'Whole screen, not a crop of one message',
            'Contact’s number or name showing',
            'Dates and times showing; scroll and capture it all',
            'Keep the original thread on the phone',
          ],
        },
      },
      { say: 'Email: save a copy that keeps the headers, such as a PDF print with sender, recipient, date and time showing. A pasted copy loses them.' },
      { say: 'Photos: keep the original file, which carries its date and time. Do not edit, crop or filter it. If you need a crop, make a copy and say so.' },
      { say: 'Documents: scan every page, front and back: a lease, a receipt, a statement. Black out account numbers on copies you share, never on the original.' },
      {
        check: {
          ask: 'You have a phone photo of a damaged floor. What is the best way to keep it?',
          replies: [
            'Crop and brighten it, then save over it',
            'Screenshot the photo and delete the original',
            'Keep the original file and note its date, working only on copies',
            'Text it to yourself and clear the phone',
          ],
          right: 2,
          why: 'The original carries the date and device. Editing it, or deleting it, gives the other side a reason to doubt the copy.',
        },
      },
      {
        say: 'Be careful with recordings. Laws about recording calls differ by state, so check yours, or simply do not record.',
        board: {
          title: 'Careful with recordings',
          lines: [
            'One-party states: you may record a call you are on',
            'All-party states: everyone must agree',
            'When unsure, do not record: write a memo instead',
            'Never log in to accounts that are not yours',
          ],
        },
      },
      { say: 'Never alter, backdate or “improve” anything. A single changed date can make a judge doubt everything else in the file. Honesty is your best exhibit.' },
      { say: 'Instead, write a memo to file: your own account, made now, with dates, who said what and what you saw. It is your own words, written while fresh.' },
      { say: 'Courts value a record made at the time. A memo can refresh your memory later, and sometimes be read in as a recorded recollection.' },
      {
        check: {
          ask: 'Which belongs in a memo to file?',
          replies: [
            'My guesses about why the landlord did it',
            'Dates, times, who said what, and what I saw',
            'Insults and a list of his faults',
            'Legal arguments copied from the internet',
          ],
          right: 1,
          why: 'A good memo is plain observation, written close to the event: facts a stranger can check. Guesses and anger weaken it.',
        },
      },
      {
        say: 'Now the exhibit index: one row per item, so a reader finds anything in seconds.',
        board: {
          title: 'The exhibit index',
          lines: [
            'EX-01, EX-02 … in a fixed order',
            'What it is, and its date',
            'Where it came from, and how you captured it',
            'Which fact it proves',
          ],
        },
      },
      { say: 'Witnesses: list name, how they know, what they could say from personal knowledge, and contact. Ask permission first, and never pressure anyone.' },
      {
        check: {
          ask: 'Your roommate saw you clean the apartment. What may she say as a witness?',
          replies: [
            'What the landlord was thinking',
            'What she saw you do herself',
            'What another roommate told her',
            'Whatever helps you most',
          ],
          right: 1,
          why: 'A witness speaks from personal knowledge: what she saw or did. What someone else told her is hearsay, and guesses about thoughts are speculation.',
        },
      },
      {
        lab: {
          title: 'Capturing your own evidence',
          at: 1,
          intro: 'Come to the witness stand. Odessa has four items from a file like yours, and you must say how you captured each one, as a witness would.',
          steps: [
            {
              do: 'A screenshot of a text thread',
              ask: 'Which capture is best?',
              replies: [
                'Only the one message you like, cropped tight',
                'The whole thread with the number and dates visible',
                'A retyped copy in your notes',
              ],
              right: 1,
              why: 'Whole screen, number and dates. Context answers the question “what else did he say?” before the other side asks it.',
            },
            {
              do: 'An email from the landlord',
              ask: 'Which copy keeps the most proof?',
              replies: [
                'A PDF print with sender, recipient, date and time showing',
                'Text pasted into a document',
                'A summary in your own words',
              ],
              right: 0,
              why: 'Headers show who sent it and when. A pasted copy or summary loses them.',
            },
            {
              do: 'A phone photo of the carpet',
              ask: 'What do you do with the original file?',
              replies: [
                'Keep it as is, and work on copies',
                'Brighten it so the stain shows',
                'Delete it once you have a screenshot',
              ],
              right: 0,
              why: 'The original has the date and device metadata. Any edit is a question mark.',
            },
            {
              do: 'Your roommate as a witness',
              ask: 'She says, “I helped you scrub the oven on June 29.” Is that a good witness line?',
              replies: [
                'Yes: she saw and did it herself, with a date',
                'No: roommates cannot testify',
                'No: she must be a lawyer',
              ],
              right: 0,
              why: 'It is personal knowledge with a date. A stranger can weigh it. Be aware that a roommate may be seen as friendly to you.',
            },
            {
              do: 'Hand back the items',
              see: 'Odessa tags each one. “Evidence is trust you can show,” she says. “Every time you change something, you spend some of it.”',
            },
          ],
          record: 'In your own words: what are your three rules for capturing a text, an email and a photo?',
          after: 'Whole, original and noted. That is how you keep trust.',
        },
      },
      {
        code: {
          title: 'The memo to file',
          kind: 'write',
          prompt: 'On June 30 at about 2 PM you handed your keys to the manager, Lee, at the front office. He said he would mail the deposit list. Write a short memo to file, dated, with who, what and what was said.',
          starter: 'Lee was rude.',
          tests: [
            { name: 'Gives the date', uses: 'June 30' },
            { name: 'Gives the time', uses: '2 PM|2:00|about 2', flags: 'i' },
            { name: 'Names Lee', uses: 'Lee' },
            { name: 'Says what was said', uses: 'said|told|asked', flags: 'i' },
            { name: 'Says when it was written', uses: 'wrote|written|same day|today', flags: 'i' },
            { name: 'No insults or guesses', lacks: 'rude|crook|liar|probably thinks|obviously', flags: 'i' },
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: '35 to 110 words', words: [35, 110] },
          ],
          hints: [
            'Date and time, who and where, what was said, and a line saying you wrote it the same day.',
            'Memo to file, written June 30. At about 2 PM today I handed my keys to … Lee said … I wrote this memo the same day …',
          ],
          solution: 'Memo to file, written June 30. At about 2 PM today I handed my keys to the manager, Lee, at the front office. Lee said he would mail me the deposit list within the month. I asked him to confirm my forwarding address, and he read it back to me. I wrote this memo the same day, while the events were fresh.',
          review: 'A good memo gives date, time, place and people, and quotes what was said. It leaves out opinions, and it says when it was written.',
          after: 'Plain facts, written the same day. That memo is worth more every month.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'List the items you will collect for your own file, and for each one how you will capture it.',
          example: 'Lease: scan every page. Texts with the landlord: full-screen screenshots with dates.',
        },
      },
      { say: 'Good. Now you have the raw material. Next sitting: you test it the way the other side will, and fix what is weak.' },
    ],
    recap: [
      'Keep originals untouched and work on copies. Capture the whole screen of a text, a PDF of an email with headers, and the original file of a photo.',
      'Do not record people without checking your state’s law, and never use accounts that are not yours. A memo to file, written now, is safer.',
      'Number each exhibit, index what it is, its date, its source and the fact it proves, and list witnesses with what each saw herself.',
    ],
    words: [
      { term: 'original', means: 'the first file or paper, kept untouched' },
      { term: 'memo to file', means: 'your own dated written account of events, made while fresh' },
      { term: 'exhibit index', means: 'a list of every item in the file and what it proves' },
      { term: 'metadata', means: 'hidden data in a file, such as the date and device' },
      { term: 'headers', means: 'the lines of an email showing sender, recipient, date and time' },
      { term: 'witness list', means: 'names of people who know facts, and what each knows' },
    ],
    homework: {
      deed: 'Collect at least three exhibits and write a memo to file',
      how: '1. Open your plan from last lesson. 2. For at least three facts, gather one item each: a lease, receipt, bank record, photo, text thread or email. 3. Save copies in a folder named like EX-01_date_what, leaving originals untouched. 4. Make an index sheet: number, what, date, source, fact proved. 5. Write a memo to file of one key event, dated today. Do not record anyone or enter any account but your own.',
      link: 'https://www.law.cornell.edu/rules/fre/rule_901',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'law303-15',
    title: 'Test your file the way the other side would',
    minutes: 14,
    goals: [
      'Run the evidence tests on your own file',
      'Find and fill gaps',
      'Hand the file to a cold reader and fix what confuses them',
    ],
    steps: [
      {
        say: 'Now switch sides. Read your own file as the person who disagrees with you would. Every weakness you find today is one the other side never finds.',
        board: {
          title: 'Lesson 15: Test your file',
          lines: [
            'Relevant: does each exhibit prove one of your facts?',
            'Hearsay: who said it, to prove what, under which rule?',
            'Authentic: how do you show it is what you say?',
            'Fair: is anything missing that changes the story?',
            'Cold reader: can a stranger say your claim in a minute?',
          ],
        },
      },
      {
        say: 'Build a matrix. Put your facts down the side and your exhibits across the top. Mark each cell where an exhibit supports a fact.',
        board: {
          title: 'The test matrix',
          lines: [
            'Rows: your facts, A, B, C …',
            'Columns: your exhibits, EX-01, EX-02 …',
            'A mark where an exhibit supports a fact',
            'An empty row is a gap; an empty column is clutter',
          ],
        },
      },
      { say: 'Relevance test. For each exhibit, say which fact it proves. If you cannot, it is clutter. Move it to an appendix or cut it.' },
      { say: 'Hearsay test. A neighbor’s “he never returns deposits” is hearsay. The landlord’s own text, offered against him, is his statement.' },
      {
        check: {
          ask: 'A text from the landlord says, “I’ll keep $400 for cleaning.” You offer it against him. Why does it count?',
          replies: [
            'It is the opposing party’s own statement, offered against him',
            'It is a business record',
            'It is an excited utterance',
            'It is a statement of memory',
          ],
          right: 0,
          why: 'Rule 801(d)(2): a party’s own words, offered against him, are not hearsay.',
        },
      },
      {
        say: 'Authentication test. For each exhibit write one sentence: “This is X, because Y.” If Y is missing, find a witness or a second source.',
        board: {
          title: 'This is X, because Y',
          lines: [
            'Lease: I signed it and kept this copy',
            'Photo: I took it; the file shows its date',
            'Email: it came to my account; headers show the sender',
            'No “because”? Find a witness or a second source',
          ],
        },
      },
      {
        say: 'Look for gaps and weak spots. A fact with no exhibit, or one weak exhibit, needs work.',
        board: {
          title: 'Gaps and weak spots',
          lines: [
            'A fact with no exhibit: find one, or say it is your word',
            'A fact with one weak exhibit: find a second source',
            'Bad facts: face them in your summary',
            'Mark what you could not find, and why',
          ],
        },
      },
      { say: 'Bad facts matter. If the lease has a cleaning fee, or you missed his call, your summary should face it. A file that hides a problem loses trust.' },
      {
        check: {
          ask: 'The matrix shows the forwarding-address fact has no exhibit. What is the best fix?',
          replies: [
            'Delete that fact from the summary',
            'Find the sent email or letter, or say honestly it is your word and who saw you mail it',
            'Make a copy of an email that you did not send',
            'Argue harder in the summary',
          ],
          right: 1,
          why: 'Find real proof, or be honest that a fact rests on your word and name who can back it. Hiding a gap or inventing support destroys credibility.',
        },
      },
      { say: 'Unfair-prejudice test, Rule 403 in a file: an angry exchange can distract from the facts. Ask whether an exhibit proves a fact or only feels good.' },
      { say: 'Test for completeness too. If you include one text, include the rest of that thread. Cherry-picking is easy to spot and costs you credibility.' },
      { say: 'Date every version. When you fix something, save a new file and keep the old one. A visible history is easier to trust than a file that just appears.' },
      { say: 'Cold-reader test. Give a friend five minutes with the summary and ask what the claim is and what proves it. Their questions are your edits.' },
      {
        check: {
          ask: 'What is the cold-reader test for?',
          replies: [
            'To find out whether a stranger understands your claim and sees your proof',
            'To make your friend agree with you',
            'To check your spelling only',
            'To find a lawyer',
          ],
          right: 0,
          why: 'A stranger’s confusion shows where the file fails to tell its story. You fix those spots before anyone with a stake reads it.',
        },
      },
      {
        solve: {
          title: 'Find the gaps in the matrix',
          prompt: 'Facts: A paid a $900 deposit; B left it clean; C gave a forwarding address; D no itemized list sent; E landlord kept $400. Exhibits: lease → A; bank statement → A; dated photos → B; screenshot of the landlord’s “keeping $400” text → E. How many facts have no exhibit?',
          answer: 2,
          hints: [
            'Mark each fact with the exhibits that support it, and look for empty rows.',
            'A, B and E have exhibits. Check C and D.',
          ],
          solution: 'A is supported by the lease and bank statement, B by photos, E by the text. C and D have nothing, so they are gaps: look for the sent email and note what proves no list arrived. Two.',
          after: 'Two gaps found now, not at the hearing. That is the point of the matrix.',
        },
      },
      {
        lab: {
          title: 'The cold reader’s seat',
          at: 2,
          intro: 'Come sit in the jury box. For this lab you are the cold reader. Dutch hands you a sample summary page, and you tell the author what is missing.',
          steps: [
            {
              do: 'Read the one-page summary',
              ask: 'It says only, “The landlord owes Jess $400.” What do you tell the author first?',
              replies: [
                'Add the dates and amounts: what she paid and when she left',
                'Make it longer and angrier',
                'Take out all the numbers',
              ],
              right: 0,
              why: 'A claim without dates and amounts cannot be checked. Cold readers need the who, what, when and how much.',
            },
            {
              do: 'Check the index',
              ask: 'Exhibit 5 is a screenshot of a thread with no date showing. What is the weakness?',
              replies: [
                'None: screenshots prove themselves',
                'It cannot be tied to a date; recapture the whole screen',
                'It is too long',
              ],
              right: 1,
              why: 'Without a visible date and number, the screenshot is hard to authenticate. Recapture it with the whole screen.',
            },
            {
              do: 'Read the odd exhibit',
              ask: 'A friend’s text says, “I heard the landlord does this to everyone.” What do you tell the author?',
              replies: [
                'Keep it: it is the strongest exhibit',
                'It is hearsay and character; drop it or find someone with personal knowledge',
                'Move it to the front',
              ],
              right: 1,
              why: 'It is a rumor, not firsthand knowledge, and it argues from the landlord’s character. It weakens the file.',
            },
            {
              do: 'Give your verdict',
              see: 'Dutch collects your note. “A good reader,” he says, “tells the truth kindly. The author will thank you before the hearing.”',
            },
          ],
          record: 'In your own words: what three questions would you ask a cold reader to answer?',
          after: 'A fresh pair of eyes beats a fresh pair of arguments.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: why test your own file against hearsay, authentication and gaps before showing anyone?',
          look: ['weak', 'other side', 'gap', 'trust', 'fix'],
          model: 'Testing it yourself finds the weak spots first: exhibits that prove nothing, rumors, undated captures and facts with no support. You can fix them or be honest about them, which builds trust instead of losing it.',
        },
      },
      { say: 'Good. Fix what you found. Next sitting is the last: you finish the file, learn to say what you did, and look at what to learn next.' },
    ],
    recap: [
      'Build a matrix of facts against exhibits. A fact with no exhibit is a gap. An exhibit that proves no fact is clutter. Rumors weaken a file.',
      'Authenticate each exhibit in a sentence: “This is X, because Y.” A party’s own words offered against him are not hearsay.',
      'Face bad facts, name what you could not find, and hand the file to a cold reader: their confusion tells you what to fix.',
    ],
    words: [
      { term: 'matrix', means: 'a table of facts against the exhibits that support each' },
      { term: 'gap', means: 'a fact with no evidence behind it' },
      { term: 'clutter', means: 'exhibits that prove no fact in the claim' },
      { term: 'bad fact', means: 'a fact that hurts your side and must be faced' },
      { term: 'cold reader', means: 'a person who sees your file for the first time' },
      { term: 'appendix', means: 'extra items kept behind the main file' },
    ],
    homework: {
      deed: 'Run the matrix and the cold-reader test on your file and fix three things',
      how: '1. Make a matrix: your facts down the side, your exhibits across the top, a mark where one supports the other. 2. Mark the gaps and the clutter. 3. For each exhibit write “This is X, because Y.” 4. Give the summary and index to a friend for five minutes and note their questions. 5. Fix at least three things and save the file as version 2.',
      link: 'https://www.law.cornell.edu/rules/fre/rule_803',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'law303-16',
    title: 'Finish and show it: summary, résumé and interview',
    minutes: 14,
    goals: [
      'Finish the file: summary, index and a clean folder',
      'Describe the project honestly on a résumé and in an interview',
      'Choose what to learn next',
    ],
    steps: [
      {
        say: 'Last lesson. A file nobody can use is a drawer of paper. Today you finish yours, learn to say what you did, and see where evidence goes next.',
        board: {
          title: 'Lesson 16: Finish and show it',
          lines: [
            'Summary on top; index second; exhibits behind',
            'Clean names, a backup, originals kept',
            'Use it: a letter, a dispute form, a calm talk',
            'Say it: résumé line, portfolio piece, interview story',
            'Learn next: LAW 402, LAW 304, mock trial',
          ],
        },
      },
      {
        say: 'The summary page: the claim, the key dates, what you want and your three strongest exhibits. A busy reader should be able to stop there.',
        board: {
          title: 'The one-page summary',
          lines: [
            'The claim in one neutral sentence',
            'Five or six key dates, from the timeline',
            'The three strongest exhibits, by number',
            'What you are asking for, and by when',
          ],
        },
      },
      {
        say: 'The folder: summary, timeline and index first, then the exhibits in numbered files. Copy it to a second place. Keep the originals separate.',
        board: {
          title: 'The folder',
          lines: [
            '00_Summary',
            '01_Timeline',
            '02_Exhibit_Index',
            'EX-01_2026-06-30_receipt … and so on',
          ],
        },
      },
      { say: 'Using it. A calm letter to the company or landlord, with your summary and two exhibits, resolves many disputes. Small claims courts exist too.' },
      {
        check: {
          ask: 'What is the best first use of your finished file?',
          replies: [
            'Post the whole file online',
            'Send a short, calm letter with the key dates and two exhibits attached',
            'Send twelve angry messages',
            'Wait a year and hope',
          ],
          right: 1,
          why: 'A short, factual letter with proof attached is how most disputes get settled. Posting private papers or sending angry messages usually hurts.',
        },
      },
      { say: 'If the matter is serious or goes to court, take the file to a licensed lawyer or legal aid. An organized file saves time. Give them a copy.' },
      {
        say: 'Now say it honestly. A résumé line names what you did and what it shows, in the verbs of the work, with a number.',
        board: {
          title: 'On a résumé',
          lines: [
            '“Built an evidence file: timeline, 12 exhibits, summary”',
            '“Captured, dated and indexed texts, emails and photos”',
            '“Drafted a one-page summary used in a demand letter”',
            'Never write: “practiced law,” “litigated,” “represented”',
          ],
        },
      },
      { say: 'In a portfolio, show a redacted copy with names, addresses and numbers blacked out. Two pages: summary and index. Ask before showing anyone’s words.' },
      { say: 'Keep the file alive. Add to it as the matter moves: each reply, each payment, each call, with a date. Close it out only when the matter is truly done.' },
      { say: 'In an interview, tell a short story: the situation, what you did, the result, what you learned. Say only what is true. If it is still open, say that.' },
      {
        check: {
          ask: 'Which résumé line is honest for a student who built this file for his own deposit dispute?',
          replies: [
            'Litigated a landlord case',
            'Represented a tenant in court',
            'Built a 12-exhibit evidence file for my own deposit dispute, with a timeline and a summary',
            'Practiced law for a year',
          ],
          right: 2,
          why: 'It says what he did, with numbers, and claims no role he did not have. The others overstate and could cost him a job.',
        },
      },
      { say: 'Where next: LAW 402 Trial Advocacy puts these rules on your feet; LAW 304 covers lawyers’ duties. Paralegal programs and mock trial help too.' },
      { say: 'Evidence is not only for courts. A manager asks “how do you know?” An auditor wants support. A claim needs proof. You built the same habit here.' },
      {
        lab: {
          title: 'Sixty seconds before the judge',
          at: 0,
          intro: 'Come up to the bench. You will present your file to the judge in sixty seconds, in the right order. Odessa keeps the clock.',
          steps: [
            {
              do: 'Open',
              ask: 'Which opening sentence is best?',
              replies: [
                '“The landlord is a crook.”',
                '“May I tell the whole story?”',
                '“Your Honor, my former landlord owes me $400 of my $900 deposit.”',
              ],
              right: 2,
              why: 'The claim, in one neutral sentence, with the amount. The judge knows at once what the dispute is.',
            },
            {
              do: 'Give the facts',
              ask: 'What comes next?',
              replies: [
                'The key dates, then the exhibits that prove them',
                'Every message in order',
                'Your opinion of him',
              ],
              right: 0,
              why: 'Dates and proof, in order. The judge has little time and wants the line from fact to exhibit.',
            },
            {
              do: 'Pick the first exhibit',
              ask: 'Which exhibit do you hand up first?',
              replies: [
                'The longest',
                'The strongest and clearest: the lease and the landlord’s own text',
                'The funniest',
              ],
              right: 1,
              why: 'Lead with your best proof. A clear lease and the other side’s own words carry the most weight.',
            },
            {
              do: 'Close',
              ask: 'What do you end with?',
              replies: [
                'What you ask the court to do',
                'A warning to the landlord',
                'An apology for taking time',
              ],
              right: 0,
              why: 'End with the ask: the amount and the order you want. The judge knows exactly what to decide.',
            },
            {
              do: 'Hand back the clock',
              see: 'Odessa reads out fifty-eight seconds. “Short and orderly,” she says. “That is half of winning.”',
            },
          ],
          record: 'In your own words: what are the four parts of a sixty-second presentation?',
          after: 'Claim, facts, best exhibit, ask. You can do that for any dispute.',
        },
      },
      {
        code: {
          title: 'Your résumé line and interview answer',
          kind: 'write',
          prompt: 'Write one résumé bullet and then a two-to-three sentence interview answer about an evidence file you built for your own $400 deposit dispute (12 exhibits, a timeline, a one-page summary). Be honest.',
          starter: 'Practiced law for a landlord case.',
          tests: [
            { name: 'Names the evidence file', uses: 'evidence file|proof file', flags: 'i' },
            { name: 'Gives the number 12', uses: '\\b12\\b' },
            { name: 'Mentions the timeline', uses: 'timeline', flags: 'i' },
            { name: 'Mentions the summary', uses: 'summary', flags: 'i' },
            { name: 'No overclaiming', lacks: 'practiced law|litigat|represented|attorney', flags: 'i' },
            { name: '3 to 5 sentences', sentences: [3, 5] },
            { name: '35 to 110 words', words: [35, 110] },
          ],
          hints: [
            'Bullet first: a verb, what you built, a number. Then the interview answer: situation, what you did, what you learned.',
            'Built an evidence file for a $400 deposit dispute: a timeline, 12 exhibits and a summary. In the interview: I built the file for my own dispute, checked it for gaps, and learned …',
          ],
          solution: 'Built an evidence file for a $400 deposit dispute: a timeline, 12 indexed exhibits and a one-page summary.\n\nRecently I built a proof file for my own deposit dispute. I gathered texts, emails and photos, checked each one for gaps, and wrote a one-page summary. I learned that a clear timeline makes any story easier to follow.',
          review: 'Good answers use the verbs of the work, include a number and claim only what was done. They never say the student practiced law or represented anyone.',
          after: 'True, specific and short. That is what employers remember.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the sixty-second version of your own file in four lines: claim, key dates, best exhibit, what you want.',
          example: 'My old landlord owes me $400 of my $900 deposit. I moved out on June 30. Best proof: his text. I ask for $400.',
        },
      },
      { say: 'That is Evidence from the first rule to a finished file of your own. Whatever you do next, you will ask of every claim: how do they know?' },
    ],
    recap: [
      'Finish with a one-page summary on top, an exhibit index next and the exhibits behind, in a clean, backed-up folder with originals kept.',
      'Use it with a short, calm letter. For serious matters, see a licensed lawyer or legal aid. Small claims court may be an option: check your state.',
      'Describe it honestly: use the verbs of the work with a number, never claim you practiced law, and keep a redacted copy for a portfolio.',
    ],
    words: [
      { term: 'summary page', means: 'one page with the claim, key dates, ask and best exhibits' },
      { term: 'redacted', means: 'with names and private details blacked out' },
      { term: 'demand letter', means: 'a letter stating what you claim and what you ask for' },
      { term: 'small claims court', means: 'a court for small money disputes with simpler procedures' },
      { term: 'legal aid', means: 'free or low-cost legal help for people who qualify' },
      { term: 'portfolio', means: 'a set of samples that shows your work' },
    ],
    homework: {
      deed: 'Finish your proof file and say it: summary, backup, résumé line, 60 seconds',
      how: '1. Write the one-page summary: claim, key dates, what you want, three best exhibits. 2. Finish the folder: 00_Summary, 01_Timeline, 02_Exhibit_Index, then exhibits. Copy it to a second place. 3. Write one honest résumé bullet. 4. Record a sixty-second voice memo of your presentation. 5. If your matter is open, you may send a short, calm letter with two exhibits. For a serious matter, ask a lawyer or legal aid first.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Maria offers evidence that Dale had been driving eleven hours straight before the crash. Fastlane says it has nothing to do with whether he ran the light. Under Rule 401, what is the ruling?',
    replies: [
      'Irrelevant: it does not prove he ran the light',
      'Irrelevant: it is character evidence',
      'Relevant: fatigue tends to make careless driving more probable',
      'Relevant, and therefore automatically admitted',
    ],
    right: 2,
    why: 'Relevance needs only a tendency to make a fact of consequence more probable. Fatigue does that. “Relevant” does not mean “admitted”: other rules may still apply.',
  },
  {
    ask: 'A gruesome photo of an injury nobody disputes is offered mainly to inflame the jury. What is the best objection?',
    replies: [
      'Rule 403: its slight probative value is substantially outweighed by unfair prejudice',
      'Hearsay',
      'Lack of personal knowledge',
      'Rule 407: a later repair',
    ],
    right: 0,
    why: 'When the point is undisputed, the photo adds little, and its pull toward anger or sympathy is the kind of danger Rule 403 targets.',
  },
  {
    ask: 'A defendant charged with forging a check is accused of using a distinctive, odd method. The State offers two earlier forgeries done the same odd way, to prove identity. What does Rule 404(b) allow?',
    replies: [
      'Nothing: other acts are never admissible',
      'Only if the defendant testifies',
      'Only if he was convicted of them',
      'It may be admitted for identity, not to show he is a criminal type',
    ],
    right: 3,
    why: 'Rule 404(b) forbids character reasoning but allows other acts for a different purpose, such as identity or plan, when the shared detail is distinctive.',
  },
  {
    ask: 'After the crash, Fastlane installs a phone lockout in its vans. Maria offers it to prove Fastlane was negligent before. What is the likely result?',
    replies: [
      'Admitted: it is an admission',
      'Excluded for that purpose under Rule 407',
      'Admitted: policies are public',
      'Excluded under the hearsay rule',
    ],
    right: 1,
    why: 'Rule 407 keeps out later safety fixes to prove negligence, so people are free to fix things. It could come in for another purpose, such as control, if disputed.',
  },
  {
    ask: 'Maria’s engineer wants to give an opinion from a new calculation method nobody has tested or published. What must the judge decide before the jury hears it?',
    replies: [
      'Whether the engineer is likeable',
      'Whether the other side agrees',
      'Nothing: jurors will weigh it',
      'Whether it is more likely than not that the method is reliable and reliably applied',
    ],
    right: 3,
    why: 'Under Rule 702 the judge is the gatekeeper. The side offering the expert must show the basis and method are reliable. An untested method is a poor start.',
  },
  {
    ask: 'A non-party witness was convicted of felony perjury six years ago. The other side offers it to attack her credibility. What is the result?',
    replies: [
      'It must be admitted: perjury is a crime of dishonesty, with no balancing',
      'It is excluded: it is too old',
      'It is excluded: only parties can be impeached',
      'It is admitted only with the judge’s balancing',
    ],
    right: 0,
    why: 'Rule 609(a)(2): a crime whose elements require proving a dishonest act or false statement is admitted automatically, felony or not, within ten years.',
  },
  {
    ask: 'Maria offers Dale’s text to a friend, “I never saw the light,” against Dale to prove he did not look. Is it hearsay?',
    replies: [
      'Yes, with no exception',
      'Yes, but an exception applies',
      'No: it is the opposing party’s own statement, offered against him',
      'No: texts are never hearsay',
    ],
    right: 2,
    why: 'Rule 801(d)(2) defines a party’s own statement, offered against him, as not hearsay. It need not have been against his interest when written.',
  },
  {
    ask: 'A man bolts from a store shouting, “Call 911, that car just hit the girl!” At trial a clerk repeats it for its truth. What is the best basis for admission?',
    replies: [
      'Business record',
      'Excited utterance',
      'Prior inconsistent statement',
      'Dying declaration',
    ],
    right: 1,
    why: 'Words blurted out under the stress of a startling event are trusted because there was no time to make up a story. That is Rule 803(2).',
  },
  {
    ask: 'Maria offers a screenshot of a text, saying Dale sent it. Which evidence best authenticates it?',
    replies: [
      'Testimony that it came from Dale’s known number and mentions facts only he knew',
      'A statement that it is relevant',
      'The lawyer’s say-so in opening',
      'Nothing: screenshots prove themselves',
    ],
    right: 0,
    why: 'Rule 901(b) allows authentication by distinctive characteristics and circumstances, such as the sender’s number and content only he would know.',
  },
  {
    ask: 'Maria told her lawyer privately about the crash, then told her friend the same story. The other side asks what she said to each. What is protected?',
    replies: [
      'Both: the story is the same',
      'Neither: she is a party',
      'Only the talk with her friend',
      'Only the private talk with her lawyer: sharing with the friend was not privileged',
    ],
    right: 3,
    why: 'The attorney–client privilege covers a confidential talk for legal advice. A friend is an outsider, and the facts themselves are never privileged.',
  },
  {
    ask: 'On direct, Maria’s lawyer asks Walt, “The van ran the red light, didn’t it?” When must Fastlane’s lawyer object?',
    replies: [
      'After Walt answers, by moving to strike',
      'At closing argument',
      'Before Walt answers, on the ground of leading',
      'Never: leading questions are always allowed',
    ],
    right: 2,
    why: 'Rule 611(c) bars leading on direct. The objection must come before the answer; the lawyer then rephrases with an open question.',
  },
  {
    ask: 'The judge sustains an objection to Maria’s evidence. Her lawyer says nothing more and later appeals. What is lost?',
    replies: [
      'Nothing: the appeals court will guess what the answer was',
      'The record of what the answer would have shown, since no offer of proof was made',
      'The right to a jury',
      'The objection itself',
    ],
    right: 1,
    why: 'An offer of proof puts the substance of the excluded answer on the record. Without it, the appeals court cannot tell whether the ruling mattered.',
  },
  {
    ask: 'A nurse’s chart says, “Patient reports left wrist pain after being hit by a van.” Maria offers it to show she had wrist pain. What is the best basis?',
    replies: [
      'Opposing party’s statement',
      'Excited utterance',
      'Present sense impression',
      'Statement made for medical diagnosis or treatment',
    ],
    right: 3,
    why: 'Rule 803(4) covers symptoms and the cause a doctor needs to treat them. The chart itself still needs its own route, such as a business record.',
  },
  {
    ask: 'Walt cannot remember the van’s plate. He wrote it on a card an hour after the crash. Maria’s lawyer lets him read the card to himself, then takes it back. What is she doing?',
    replies: [
      'Refreshing his memory under Rule 612',
      'Impeaching him under Rule 613',
      'Offering a business record under Rule 803(6)',
      'Offering other acts under Rule 404(b)',
    ],
    right: 0,
    why: 'Any item may refresh memory. The testimony must then come from memory, and the other side may inspect the card and cross on it.',
  },
  {
    ask: 'Every morning for years Fastlane’s dispatcher has texted every driver the same “beat your route time.” Maria offers it to show he did so on May 4. What is the best basis?',
    replies: [
      'Character evidence, to show Fastlane is careless',
      'A settlement offer under Rule 408',
      'Routine practice of an organization under Rule 406',
      'State of mind under Rule 803(3)',
    ],
    right: 2,
    why: 'A regular, specific practice repeated in the same situation is habit or routine practice (Rule 406). “Careless” would be character, which is barred.',
  },
  {
    ask: 'Maria wants Fastlane’s dispatch log admitted without calling a records custodian. Which route is available?',
    replies: [
      'A Rule 902(11) certification, with written notice and access for the other side before trial',
      'The lawyer’s statement in opening',
      'None: logs always need a live witness',
      'A footnote in a brief',
    ],
    right: 0,
    why: 'A certified business record can authenticate itself if the proponent gives advance written notice and makes the record and certificate available.',
  },
  {
    ask: 'The judge rules definitively before trial that Maria’s old injury claim is out. Fastlane objected. What must Fastlane do at trial to keep that issue for appeal?',
    replies: [
      'Object every time the topic comes up',
      'Make a new motion each day',
      'Ask the jury to disregard it',
      'Nothing more: a definitive ruling preserves the claim of error',
    ],
    right: 3,
    why: 'Rule 103(b): once the court rules definitively on the record, a party need not renew the objection or offer of proof to preserve the claim of error.',
  },
  {
    ask: 'You find an email from Fastlane’s in-house lawyer, plainly advice, in a document production. What should happen first?',
    replies: [
      'Read it fully and use it at trial',
      'Stop reading and tell the supervising lawyer, who will notify the sender',
      'Post it online',
      'Delete it without telling anyone',
    ],
    right: 1,
    why: 'Rule 26(b)(5)(B) and the ethics rules call for prompt notice to the sender, then return, sequester or destroy. Using it risks sanctions.',
  },
  {
    ask: 'You want to keep a text thread as evidence for your own dispute. Which capture helps most later?',
    replies: [
      'A tight crop of the one message you like',
      'A retyped copy in your notes',
      'A full-screen capture with the number and dates visible, with the original left on the phone',
      'Deleting the thread and remembering it',
    ],
    right: 2,
    why: 'The whole screen with number and dates shows who and when and answers “what else was said?” The original backs it up.',
  },
  {
    ask: 'Testing your proof file, you find a key fact with no exhibit. What is the best move?',
    replies: [
      'Delete the fact from the summary',
      'Make up a document',
      'Hope no one notices',
      'Look for another source, or say plainly it rests on your word and name who saw it',
    ],
    right: 3,
    why: 'Find real proof, or be honest that the fact rests on your word and name a witness. Hiding a gap or inventing support destroys credibility.',
  },
];
