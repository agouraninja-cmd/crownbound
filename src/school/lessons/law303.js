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
];
