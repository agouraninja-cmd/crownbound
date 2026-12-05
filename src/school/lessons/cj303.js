// CJ 303 — Ethics & Professional Practice in CJ. Professor Ilhan Barutcu, the
// Council Chamber (the Agora, Highstrand Commons). Ethics and the oath, then
// corruption, bias and speaking up, then report writing and testifying, then
// stress and a lasting career — as a justice professional meets them in the U.S.
// Its stations: 0 the demonstration table (the cases laid out as cards), 1 the
// lectern (Odalys, the debate student, is rehearsing there), 2 the ballot table.
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything. Hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'cj303-1',
    title: 'Ethics, duty and the oath',
    minutes: 12,
    goals: [
      'Tell what is legal from what is right, and why the gap matters',
      'Run a hard case through three ethical lenses',
      'Say what the oath, and a duty of honesty, ask of a justice professional',
    ],
    steps: [
      {
        say: 'Welcome to the Council Chamber. I’m Professor Barutcu. Today’s question is an old one: what do you owe people who trust you with power?',
        board: {
          title: 'CJ 303 · Lesson 1: Ethics, duty, the oath',
          lines: [
            'Law is not the same as ethics',
            'Three lenses for a hard case',
            'The oath is a promise to the public',
            'A duty to the truth, not only to a win',
          ],
        },
      },
      { say: 'A badge, a gavel, a ring of keys. Each one gives you power over another person’s freedom. Ethics is how you use it when no rule spells out the answer.' },
      {
        say: 'Start with a distinction. Law tells you what you must do or may not do. Ethics asks what you should do. The two overlap, but they are not the same.',
        board: {
          title: 'Law and ethics',
          lines: [
            'Law: what the state requires or forbids',
            'Ethics: what a good professional should do',
            'Some things are legal and still wrong',
            'Example: a lawful power used on someone you dislike',
          ],
        },
      },
      {
        say: 'Philosophers have given us three lenses for a hard case. None is perfect. Together they catch a lot.',
        board: {
          title: 'Three lenses',
          lines: [
            'Consequences: do the most good, the least harm',
            'Duty: some acts are required or forbidden, whatever the result',
            'Character: what would an honest, fair, brave person do?',
            'Use all three. When they agree, the answer is clear.',
          ],
        },
      },
      { say: 'A case. Dana is a jail officer. A dying man’s son, an inmate, begs her to make one call on her own phone. Rules forbid it. Nobody would know.' },
      {
        check: {
          ask: 'Which lens asks, “What will happen to everyone afterward if I do this?”',
          replies: ['Consequences', 'Duty', 'Character', 'The law'],
          right: 0,
          why: 'The consequences lens weighs outcomes for everyone affected. Duty asks what the rules and promises require. Character asks what a person of integrity would do.',
        },
      },
      { say: 'Consequences first. A call may comfort one man. But it opens a channel nobody can monitor, others will ask next, and he can say Dana owes him.' },
      { say: 'Duty next. The rule exists and Dana promised to follow it. Character: an honest officer would look for a proper way to help.' },
      { say: 'And there is one: a supervisor or chaplain can arrange a monitored call. All three lenses agree. Do not make the call, and do help.' },
      {
        say: 'Now the oath. Officers swear to support the Constitution and the laws. Agencies adopt codes of ethics, and lawyers and judges have their own.',
        board: {
          title: 'The oath and the codes',
          lines: [
            'Police: oath to the Constitution and laws; agency code of ethics',
            'Lawyers: state rules of professional conduct',
            'Judges: a code of judicial conduct',
            'The oath is a promise to the public, not to your colleagues',
          ],
        },
      },
      { say: 'Prosecutors carry a special duty. In Berger v. United States, in 1935, the Court said their aim is justice, not simply winning a case.' },
      { say: 'In Brady v. Maryland, in 1963, the Court said prosecutors must hand over material evidence that helps the accused. That can cost a conviction.' },
      {
        check: {
          ask: 'A prosecutor finds a witness statement that helps the defendant. What does the duty of justice require?',
          replies: ['Keep it unless the defense asks', 'Disclose it to the defense', 'Destroy it if it is weak', 'Let the judge find it'],
          right: 1,
          why: 'Under Brady, material evidence favorable to the accused must be disclosed, whether or not the defense asks. Hiding or destroying it is misconduct.',
        },
      },
      {
        lab: {
          title: 'Three lenses on one case',
          at: 1,
          intro: 'Come up to the lectern. Odalys is rehearsing a debate and needs a case argued from three sides.',
          steps: [
            {
              do: 'Hear Odalys state the case',
              see: 'Odalys: “A probationer, eleven months clean, drank once the night his brother died. His conditions bar alcohol, and policy says report every violation. What does his officer, Sam, do?”',
            },
            {
              do: 'Pick out the consequences argument',
              ask: 'Which of these is the consequences lens?',
              replies: ['“A report may cost his job and housing, the things keeping him clean.”', '“Sam promised to enforce every condition.”', '“A fair officer is honest with his client.”'],
              right: 0,
              why: 'It weighs outcomes: lost work and housing could make a relapse more likely. The other two are duty and character.',
            },
            {
              do: 'Hear the duty argument',
              see: 'Odalys: “The court set this condition and Sam swore to enforce it. He has no authority to waive it in private, however sorry he feels.”',
            },
            {
              do: 'Ask what the honest officer does first',
              ask: 'What would a fair, honest officer do?',
              replies: ['Quietly delete the test result', 'Report it honestly and tell the court about the context and the treatment options', 'Say nothing and hope it never repeats'],
              right: 1,
              why: 'Honesty rules out hiding it. Where the system allows discretion, such as a graduated response, use it openly, in the record, with the facts.',
            },
            {
              do: 'Find what all three lenses share',
              ask: 'Which action do all three lenses rule out?',
              replies: ['Reporting the violation', 'Hiding the violation', 'Asking a supervisor for advice'],
              right: 1,
              why: 'Hiding it breaks the duty, deceives the court and, over time, erodes trust. The hard part is how to report with fairness, not whether to be honest.',
            },
          ],
          record: 'In your own words: which lens felt strongest to you in this case, and which felt weakest?',
          after: 'Hard cases rarely have a perfect answer. A good one is honest, fair and open to review.',
        },
      },
      { say: 'One more tool: the front-page test. Could I explain what I did to my boss, my family and a reporter? It checks you; it does not replace the lenses.' },
      {
        check: {
          ask: 'A deputy thinks, “If I shade this report, a guilty man goes to prison and the town is safer.” What is wrong with that?',
          replies: ['Nothing; protecting people comes first', 'It follows his duty, so it is fine', 'It counts one result and ignores the harm of a dishonest system', 'It is only wrong if he is caught'],
          right: 2,
          why: 'That is a consequences argument counting only one outcome. A false report can also be a crime, can free the guilty later and destroys trust in everything he writes.',
        },
      },
      {
        note: {
          prompt: 'Think of a time someone had power over you and used it well, or badly. Which lens best explains why?',
          example: 'My coach cut a teammate for missing practice but never for being slow. That was fair, and a duty and character view explains it.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Law tells you what you must do. Ethics asks what you should do. Some legal acts are still wrong.',
      'For a hard case use three lenses: consequences, duty and character. When all three agree, act.',
      'The oath is a promise to the public. Prosecutors owe justice, not only wins, including disclosure under Brady.',
      'The front-page test is a final check: could you explain exactly what you did to anyone?',
    ],
    words: [
      { term: 'ethics', means: 'the study and practice of deciding what you should do, beyond what the law requires' },
      { term: 'consequences lens', means: 'judging an act by its good and bad results for everyone affected' },
      { term: 'duty lens', means: 'judging an act by the rules and promises that bind you, whatever the result' },
      { term: 'character lens', means: 'asking what an honest, fair and courageous person would do' },
      { term: 'oath of office', means: 'a public promise to uphold the Constitution and laws and to do the job honestly' },
      { term: 'Brady duty', means: 'a prosecutor’s duty to disclose material evidence that favors the accused' },
    ],
    homework: {
      deed: 'Run one real dilemma through the three lenses on paper',
      how: 'Pick a real dilemma from the news or your own life. Write two sentences from each lens, then your decision and whether it passes the front-page test. Fifteen minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'cj303-2',
    title: 'Corruption, bias and speaking up',
    minutes: 13,
    goals: [
      'Name the common forms of corruption and how a small favor grows',
      'Check a decision for bias using facts and patterns',
      'Report misconduct through the right channel instead of staying silent',
    ],
    steps: [
      {
        say: 'Most corrupt officers did not begin that way. They began with a free coffee. This lesson is about that slope, and your duty when you see it.',
        board: {
          title: 'CJ 303 · Lesson 2: Corruption, bias, speaking up',
          lines: [
            'What corruption is, and how it starts',
            'Bias: how to check yourself',
            'Speaking up: duty to intervene and to report',
          ],
        },
      },
      { say: 'Corruption is misusing a position of trust for private gain. The gain is not always money. It can be a favor, a friend’s protection, or revenge.' },
      {
        say: 'Here are the common forms. You will meet most of them as small temptations first.',
        board: {
          title: 'Forms of corruption',
          lines: [
            'Gratuities: free meals or discounts because of the badge',
            'Bribes: payment to change a decision',
            'Theft: evidence, seized cash, property, padded overtime',
            'False statements: lying on a report or on the stand',
            'Misuse of access: looking up an ex in a database',
          ],
        },
      },
      { say: 'The slope looks like this. Free coffee. Then a discount. Then a ticket fixed for a friend. Each step is small. By the end, someone owns you.' },
      { say: 'That is why many agencies ban all gratuities. A free meal makes you feel you owe someone, and the public cannot tell thanks from a payoff.' },
      {
        check: {
          ask: 'An owner at a diner you patrol always says your coffee is on the house. What is the best response?',
          replies: ['Accept it; it is only coffee', 'Pay, thank the owner kindly and explain the rule', 'Accept it and patrol the diner more', 'Report the owner for bribery'],
          right: 1,
          why: 'Paying keeps you clear of the slope and keeps the owner’s goodwill. Taking the coffee while patrolling more is a quid pro quo. Reporting a friendly owner is excessive.',
        },
      },
      { say: 'A special trap is noble cause corruption: breaking rules for a result you think is good, like planting evidence on a man you are sure is guilty.' },
      { say: 'It feels like justice. It is the reverse. Such cases collapse in court, the real offender goes free, and sometimes an innocent person is convicted.' },
      {
        say: 'Now bias. Everyone has mental shortcuts, and many are unconscious. Justice workers hold power, so their shortcuts matter more.',
        board: {
          title: 'Checking a decision for bias',
          lines: [
            'Ask: would I do the same if this person were different?',
            'Name the behavior or facts behind the decision',
            'Look at your records for patterns, not single cases',
            'The Equal Protection Clause bars discrimination by government',
          ],
        },
      },
      { say: 'Bias shows up in discretion: who gets a warning and who gets an arrest, who gets the benefit of the doubt. Facts are the guard against it.' },
      { say: 'Even a stop needs facts. In Terry v. Ohio, in 1968, the Court said an officer needs specific, describable reasons, not a hunch or a look.' },
      {
        check: {
          ask: 'Which is the best check on your own possible bias?',
          replies: ['Trust your gut; experience is enough', 'Ask whether you would act the same toward a different person in the same behavior', 'Avoid writing down your reasons', 'Only act when a supervisor is watching'],
          right: 1,
          why: 'Swapping the person while keeping the behavior the same reveals whether the person, not the behavior, drove your choice. Writing reasons down helps too.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Now the hardest part: speaking up. The old phrase is the wall of silence. It protects the wrong person.',
        board: {
          title: 'Why silence costs',
          lines: [
            'The person harmed gets no help',
            'The public loses trust in everyone in uniform',
            'The colleague keeps going, and the next case is worse',
            'You may be breaking policy by covering it up',
          ],
        },
      },
      { say: 'If a colleague is about to cross a line, step in, in the moment. Many agencies require it and a growing number of states have laws on it. Check yours.' },
      {
        say: 'Afterward, report. Know the channels and use the one that fits. Write down what you saw, with dates and times, not guesses.',
        board: {
          title: 'Where to report',
          lines: [
            'Your supervisor, or the chain of command',
            'Internal affairs, or an inspector general or ombudsman',
            'A prosecutor, state attorney general or the FBI for crimes',
            'If your supervisor is the problem, go around him',
            'Whistleblower protection varies: check your state',
          ],
        },
      },
      {
        lab: {
          title: 'Sort the cards: allowed, violation or crime',
          at: 0,
          intro: 'Come over to the demonstration table. I laid out four cases on cards. Read each one and decide what you would do.',
          steps: [
            {
              do: 'Read card one',
              ask: 'A deputy checks the records database for a new neighbor’s criminal history, out of curiosity. Is it fine?',
              replies: ['Yes; he has access', 'No; access is for official duties only', 'Only if he tells nobody'],
              right: 1,
              why: 'Access exists for the job. Looking up people for curiosity is a policy violation at minimum and, in some places, a crime. The login records can show it.',
            },
            {
              do: 'Read card two',
              ask: 'A jail clerk keeps $40 found in a released inmate’s property bag. What is it?',
              replies: ['A small tip', 'Theft, whatever the amount', 'Fine if the inmate never asks'],
              right: 1,
              why: 'The property belongs to the inmate. Taking it is theft, and small thefts end careers because they show a person will take what is not theirs.',
            },
            {
              do: 'Read card three',
              ask: 'Your partner raises a baton at a handcuffed man who is no threat. What do you do first?',
              replies: ['Wait and talk to him later', 'Say “Stop” and step in, then report it', 'Look away and write nothing'],
              right: 1,
              why: 'A duty to intervene means acting in the moment, in whatever safe way works, then reporting. Talking later is too late for the man in handcuffs.',
            },
            {
              do: 'Read card four',
              ask: 'A sergeant sees his officers search one group of drivers far more often, yet find contraband less often. What now?',
              replies: ['Nothing; it is only data', 'Review the stops, retrain and keep watching the numbers', 'Tell officers to stop searching anyone'],
              right: 1,
              why: 'A pattern with a lower hit rate suggests the searches rest on assumption. A good supervisor audits the stops, trains and tracks the data over time.',
            },
          ],
          record: 'In your own words: which card would be hardest for you to act on, and why?',
          after: 'The hard part is rarely knowing it is wrong. It is acting when it costs you. Practice makes it easier.',
        },
      },
      {
        check: {
          ask: 'You saw your own sergeant falsify his overtime sheet. Where should you go?',
          replies: ['Let it go; he outranks you', 'Tell coworkers first', 'Internal affairs or the inspector general, with your dates and facts', 'Confront him alone in the parking lot'],
          right: 2,
          why: 'When the supervisor is the problem, go around him to the body that investigates. Venting to coworkers or confronting alone gives him time to cover and exposes you.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why a small gift can be a big problem for a justice professional.',
          look: ['owe', 'trust', 'slope', 'favor', 'public'],
          model: 'A small gift makes me feel I owe someone, and the public cannot tell a thank-you from a payoff. Each small step makes the next one easier, and eventually the giver can ask for a favor I should not give.',
        },
      },
    ],
    recap: [
      'Corruption is misusing trust for gain: gratuities, bribes, theft, false statements and misuse of access. It grows by small steps.',
      'Noble cause corruption, breaking rules for a good end, ruins cases and can convict the innocent.',
      'Check bias by swapping the person but keeping the behavior, naming the facts and auditing the patterns in your records.',
      'Step in when a colleague crosses a line, then report through the right channel with facts and dates.',
    ],
    words: [
      { term: 'gratuity', means: 'a gift or discount given to an official because of the job' },
      { term: 'noble cause corruption', means: 'breaking the rules to reach a result you believe is good' },
      { term: 'implicit bias', means: 'an unconscious shortcut in thinking that can steer a decision' },
      { term: 'duty to intervene', means: 'a duty to stop a colleague who is about to misuse force or break the rules' },
      { term: 'internal affairs', means: 'the unit of an agency that investigates its own employees’ misconduct' },
      { term: 'whistleblower', means: 'a person who reports wrongdoing inside an organization' },
    ],
    homework: {
      deed: 'Read one real agency’s gift and misconduct-reporting policy',
      how: 'Many police and sheriff policy manuals are posted online. Find one for a department near you, then write five lines: its gratuity rule, its duty-to-intervene rule, and where an employee reports misconduct.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'cj303-3',
    title: 'Report writing and testifying',
    minutes: 14,
    goals: [
      'Separate facts from conclusions in a report',
      'Write a clear, honest report in order, in plain words',
      'Answer questions under oath truthfully and calmly',
    ],
    steps: [
      {
        say: 'A report is the one witness that never forgets or gets tired. Long after you lose the details, it speaks for you. Make it say only what is true.',
        board: {
          title: 'CJ 303 · Lesson 3: Reports and testimony',
          lines: [
            'Facts first, conclusions second',
            'Plain words, in order, written soon',
            'Testifying: the report out loud',
          ],
        },
      },
      { say: 'Your readers include supervisors, prosecutors, defense lawyers, judges and sometimes jurors. Write for a stranger who reads it a year from now.' },
      {
        say: 'The core skill is separating what you observed from what you think it means. Copy this down.',
        board: {
          title: 'Fact versus conclusion',
          lines: [
            'Conclusion: “He was drunk and aggressive.”',
            'Facts: “His eyes were red. He swayed. I smelled alcohol.',
            'He clenched his fists and said, ‘Come closer and see.’”',
            'Facts let the reader reach the conclusion on their own.',
          ],
        },
      },
      { say: 'You may state a conclusion, but give the facts that led you to it. A reader who sees the facts trusts you more. A defense lawyer has less to attack.' },
      { say: 'Quote exact words in quotation marks when they matter. Do not tidy them up. Record what you did too, in order, with times.' },
      {
        say: 'Here is what a good report holds.',
        board: {
          title: 'What a good report holds',
          lines: [
            'Who: names, roles and descriptions',
            'What happened, in the order it happened',
            'When and where: date, time, address',
            'What you did, and evidence you collected',
            'First person, past tense, plain words',
          ],
        },
      },
      { say: 'Plain words. Write “I grabbed his arm,” not “I effected control of the subject’s upper extremity.” Skip jargon. Use short sentences.' },
      {
        check: {
          ask: 'Which sentence belongs in a report as a fact?',
          replies: ['“He was clearly lying.”', '“He looked suspicious.”', '“He looked at the floor and said he was home all night.”', '“He is a dangerous man.”'],
          right: 2,
          why: 'Only the third says what you saw and heard. The others are conclusions or labels with no facts under them.',
        },
      },
      { say: 'Write soon, while memory is fresh. Never add or remove facts to fit a story. Correct a mistake in a supplement; do not alter the original.' },
      { say: 'Leaving out something that hurts you is a lie of omission. If your mistake or a doubt is in the facts, it belongs in the report, plainly.' },
      {
        code: {
          title: 'Rewrite a report as facts',
          kind: 'write',
          prompt: 'The sentence below is conclusions only. Rewrite it as a short factual report in your own words: use “I”, give a time, include one thing he said in quotation marks, and cut the labels.',
          starter: 'The suspect was clearly drunk and acted aggressively toward me, so I took him down. He was obviously guilty.',
          tests: [
            { name: 'Between 40 and 140 words', words: [40, 140] },
            { name: 'Four to twelve sentences', sentences: [4, 12] },
            { name: 'Written in the first person (“I”)', uses: '\\bI\\b' },
            { name: 'Gives a time or date with a number', uses: '\\d' },
            { name: 'Quotes his words in quotation marks', uses: '[“"][^”"]+[”"]' },
            { name: 'No labels like drunk, aggressive, obviously, guilty', lacks: '\\b(clearly|obviously|aggressive|aggressively|drunk|guilty|suspicious)\\b', flags: 'i' },
          ],
          hints: [
            'Start with when and where: “At about 11:40 p.m. I saw a man standing in the street.”',
            'Replace “drunk” with what you saw and smelled: red eyes, swaying, the smell of alcohol.',
            'Replace “aggressive” with what he did and said: clenched fists, and his words in quotation marks.',
          ],
          solution: 'At about 11:40 p.m. on Friday, March 7, I saw a man standing in the middle of Elm Street, outside the Corner Tap. His eyes were red and he swayed from side to side. I smelled alcohol on his breath. I told him to step onto the sidewalk. He said, “Come closer and see.” He clenched both fists. I took hold of his right arm and guided him to the ground.',
          review: 'Look for observed facts instead of labels, a time and place, exact quoted words, first person and plain words, in order. Conclusions only when facts support them.',
          after: 'Notice the report never says “drunk.” It does not need to. The reader gets there on facts alone.',
        },
      },
      { pause: PAUSE },
      { say: 'Testimony is your report spoken aloud, under oath, to people who may not like your answers. Your side’s lawyer asks first, then the other side.' },
      {
        say: 'On cross, the lawyer may lead you with yes-or-no questions and hint that you are careless or biased. Keep these five rules.',
        board: {
          title: 'Testifying',
          lines: [
            'Prepare: reread your report and notes beforehand',
            'Listen to the whole question, then pause',
            'Answer only the question asked, nothing more',
            '“I don’t know” and “I don’t recall” are honest answers',
            'Stay calm and courteous, and speak to the jury',
          ],
        },
      },
      { say: 'Never guess and never argue. If you need your report to refresh your memory, ask the court if you may look at it. The judge decides.' },
      {
        lab: {
          title: 'A mock cross-examination',
          at: 1,
          intro: 'Come up to the lectern. Odalys will play the defense lawyer, and you are the witness. Take your time with each answer.',
          steps: [
            {
              do: 'Take the oath',
              see: 'Odalys: “Raise your right hand. Do you swear to tell the truth, the whole truth, and nothing but the truth?” That promise is what gives your words weight. Some people affirm instead of swearing.',
            },
            {
              do: 'Answer a question on time',
              ask: 'She asks what time you arrived. You do not remember exactly, but your report says 11:40. Best answer?',
              replies: ['“About 11:40. My report, written that night, says 11:40.”', '“Exactly 11:40 and fifteen seconds.”', '“I never write times down.”'],
              right: 0,
              why: 'It is honest about your memory and points to the record you made at the time. Claiming a precision you do not have gives her an easy target.',
            },
            {
              do: 'Face a loaded question',
              ask: 'She says, “You were hoping for an arrest that night, weren’t you?” How do you answer?',
              replies: ['Argue: “How dare you suggest that!”', 'Say “Yes” just to end it', 'Calmly: “I was doing my job. I made the arrest because of what I saw.”'],
              right: 2,
              why: 'A calm, truthful answer tied to facts shows the jury a professional. Anger looks like bias. Agreeing with a false premise hurts your credibility.',
            },
            {
              do: 'Meet a gap in memory',
              ask: 'She asks, “Did he say anything else?” You do not recall. What do you say?',
              replies: ['“I think he might have said something about money.”', '“Yes, he confessed.”', '“I don’t recall anything else.”'],
              right: 2,
              why: 'If you do not remember, say so. Guessing or filling the gap can be shown false later and makes your true testimony look doubtful.',
            },
          ],
          record: 'In your own words: which answer was hardest to give, and why?',
          after: 'Truthful, calm and exact. A jury believes that witness even when the lawyer is clever.',
        },
      },
      {
        check: {
          ask: 'When is the best time to write your report?',
          replies: ['After the case is charged', 'As soon as you can after the event, while it is fresh', 'The night before the trial', 'After talking to the other witnesses'],
          right: 1,
          why: 'Memory fades and shifts fast. A report written soon, before talk with others, is the most accurate and the most believed.',
        },
      },
      {
        explain: {
          ask: 'Explain why a report should give facts before conclusions.',
          look: ['facts', 'conclusion', 'reader', 'trust', 'defense'],
          model: 'Facts show what I actually saw, so the reader can check my reasoning and reach their own conclusion. A bare conclusion is easy to attack as opinion, and facts make me more believable.',
        },
      },
    ],
    recap: [
      'Report what you saw, heard and did, in order, in plain first-person words. Quote exact words that matter.',
      'A conclusion needs the facts that led to it. Facts let the reader decide and make you hard to attack.',
      'Write soon, never alter an original and correct errors in a supplement. Omitting a bad fact is dishonest.',
      'On the stand: prepare, listen, answer only the question, say “I don’t recall” when true and stay calm.',
    ],
    words: [
      { term: 'incident report', means: 'a written account of what happened and what you did, made soon after an event' },
      { term: 'conclusion', means: 'what you think the facts mean, as opposed to what you observed' },
      { term: 'direct examination', means: 'questions asked of a witness by the side that called them' },
      { term: 'cross-examination', means: 'questions put to a witness by the opposing side, often leading' },
      { term: 'refresh recollection', means: 'looking at a record, with the court’s leave, to recall details' },
      { term: 'supplemental report', means: 'an added report that corrects or extends an earlier one' },
    ],
    homework: {
      deed: 'Write a facts-only report of something you saw today',
      how: 'Choose any small event, like a fender bender or a spill. Write 6–10 sentences with a time, place, order and one exact quote. Then strike every label like “rude” or “angry” and replace it with what you saw.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'cj303-4',
    title: 'Stress, wellness and a lasting career',
    minutes: 12,
    goals: [
      'Name the stressors of justice work and the warning signs in yourself',
      'Build a simple plan for sleep, body, people and help',
      'Say what keeps a career honest and lasting over decades',
    ],
    steps: [
      {
        say: 'Last lesson. The job will ask for your best on its worst days. This lesson is about being there in year thirty, not just year one.',
        board: {
          title: 'CJ 303 · Lesson 4: Stress and a lasting career',
          lines: [
            'The stress this work brings',
            'Warning signs, and what helps',
            'A wellness plan, and a career built on integrity',
          ],
        },
      },
      { say: 'Stress is normal. Justice work adds danger, night shifts, long hours, exposure to violence and grief, and public criticism.' },
      {
        say: 'Two kinds matter. One arrives all at once. The other builds quietly over years.',
        board: {
          title: 'Kinds of stress',
          lines: [
            'Critical incident: a shooting, a child’s death — sudden',
            'Cumulative: years of little doses — lost sleep, conflict',
            'Secondary trauma: absorbing others’ stories of harm',
            'Burnout: exhaustion, cynicism, feeling it makes no difference',
          ],
        },
      },
      { say: 'The cumulative kind is sneakier. There is no one bad day, only a drip. And people usually notice it in themselves last.' },
      {
        say: 'Learn the warning signs now, so you can spot them in yourself and in a partner.',
        board: {
          title: 'Warning signs',
          lines: [
            'Sleeping badly, or far too much',
            'More drinking, a shorter temper',
            'Pulling away from family and friends',
            'Numbness, constant cynicism, dread before shifts',
            'Thoughts of hurting yourself: get help that day',
          ],
        },
      },
      { say: 'None of this is weakness. It is a normal reaction to an abnormal job. Early help is cheap and works. Waiting is expensive.' },
      {
        check: {
          ask: 'A partner has become withdrawn, snaps at everyone and drinks more since a hard call. What helps most?',
          replies: ['Ignore it; he will get over it', 'Tell him to toughen up', 'Check in privately, listen and encourage peer support or counseling', 'Tell the whole shift'],
          right: 2,
          why: 'A private, caring check-in lowers the barrier to help. Dismissing it or shaming him deepens the isolation. Broadcasting it breaks his trust.',
        },
      },
      { say: 'What helps? Sleep, regular exercise, people who care about you, limits on alcohol, and talking to someone trained. None of those is exotic.' },
      { say: 'Many agencies offer peer support and an employee assistance program, or EAP. Ask what is confidential, and its limits, before you need it.' },
      { say: 'In the U.S., call or text 988 any hour for the Suicide and Crisis Lifeline. Veterans can press 1. Save it in your phone today.' },
      {
        solve: {
          title: 'The hours of a long shift',
          prompt: 'You work a 12-hour shift, commute 45 minutes each way and need 8 hours of sleep. How many hours of a 24-hour day are left for everything else?',
          answer: 2.5,
          unit: 'hours',
          hints: [
            'Commuting both ways is 45 + 45 = 90 minutes, which is 1.5 hours.',
            'Add 12 + 1.5 + 8 = 21.5 hours, then subtract that from 24.',
          ],
          solution: 'Shift 12 h + commute 1.5 h + sleep 8 h = 21.5 h. A day is 24 h, so 24 − 21.5 = 2.5 hours for meals, family, exercise and everything else.',
          after: 'Two and a half hours. That is why protecting sleep and a little exercise has to be planned on purpose.',
        },
      },
      {
        say: 'So plan on purpose. Here is a small plan to copy down. It should fit on an index card.',
        board: {
          title: 'A wellness plan',
          lines: [
            'Sleep: a fixed wind-down and a dark room, even on night shifts',
            'Body: something that moves you, a few times a week',
            'People: one friend or relative you talk to for real',
            'Mind: a habit of talking through the hard calls',
            'Help: a counselor, peer team, 988 — names and numbers saved',
          ],
        },
      },
      { say: 'Now the long game. Integrity follows you from agency to agency. Every honest report and every kept promise builds a name people trust.' },
      {
        say: 'Careers last when you keep growing and keep a life outside the badge.',
        board: {
          title: 'A lasting career',
          lines: [
            'Keep learning: training, degrees, new roles',
            'Find a mentor, and later be one',
            'Stay honest in the small things',
            'Keep a life, friends and hobbies outside the job',
            'Know when to ask for help or change roles',
          ],
        },
      },
      {
        check: {
          ask: 'Which weekly routine best protects a night-shift officer’s wellbeing?',
          replies: ['Skip sleep, then sleep a lot on days off', 'Drink to unwind after each shift', 'A steady sleep window, some exercise and one real talk with someone close', 'Avoid anyone outside the job'],
          right: 2,
          why: 'A steady sleep window, movement and connection are the best-supported habits. Alcohol and isolation make stress worse over time.',
        },
      },
      {
        code: {
          title: 'Write your wellness plan',
          kind: 'write',
          prompt: 'In a short paragraph, write your own plan. Say what you will do for sleep, for your body, for your people and for getting help. Use “I will.”',
          starter: 'I will take care of myself.',
          tests: [
            { name: 'Between 50 and 160 words', words: [50, 160] },
            { name: 'Four to ten sentences', sentences: [4, 10] },
            { name: 'Says “I will”', uses: '\\bI will\\b', flags: 'i' },
            { name: 'Names something for sleep', uses: '\\bsleep' , flags: 'i' },
            { name: 'Names a way to move your body', uses: '\\b(walk|run|lift|exercise|gym|swim|bike|workout|hike|yoga)', flags: 'i' },
            { name: 'Names a person you will talk to', uses: '\\b(friend|family|partner|mentor|sister|brother|mom|dad|wife|husband|teammate|roommate|parent)\\b', flags: 'i' },
            { name: 'Names a source of help', uses: '(counsel|therap|988|\\bpeer|\\bEAP\\b|chaplain|doctor)', flags: 'i' },
          ],
          hints: [
            'Make each sentence do one job: sleep, body, a person, then help.',
            'Be specific: “I will walk for 30 minutes after shift” beats “I will exercise.”',
          ],
          solution: 'I will go to bed at the same time each night and keep my room dark, even after a late shift. I will lift weights or go for a long walk at least three times a week. I will call my brother every Sunday and tell him how the week really went. I will save the number for 988 and for my agency’s peer support team in my phone. If I notice I am drinking more or sleeping badly, I will talk to a counselor within a week.',
          review: 'Look for four concrete, personal commitments (sleep, movement, people, help), each one specific and doable, not slogans.',
          after: 'A plan that is specific is a plan you will actually follow. Put it somewhere you will see it.',
        },
      },
      {
        explain: {
          ask: 'Explain the difference between critical-incident stress and cumulative stress, and why the second is easy to miss.',
          look: ['sudden', 'years', 'drip', 'notice', 'sleep'],
          model: 'Critical incident stress comes from one event, so it is obvious. Cumulative stress builds from many small doses over years, with no single bad day, so people often notice it in themselves last.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Justice work brings sudden stress and a slow, cumulative kind. The slow kind is easier to miss.',
      'Warning signs: poor sleep, more drinking, a short temper, pulling away, numbness or dread. Get help early.',
      'A plan covers sleep, body, people, mind and help. In the U.S., call or text 988 for crisis support.',
      'A lasting career rests on integrity, learning, mentors, a life outside work and asking for help in time.',
    ],
    words: [
      { term: 'critical incident', means: 'a sudden, severe event, like a shooting or a death, that can overwhelm coping' },
      { term: 'cumulative stress', means: 'stress that builds from many small doses over years' },
      { term: 'secondary trauma', means: 'stress from hearing about or seeing others’ suffering' },
      { term: 'burnout', means: 'exhaustion, cynicism and a loss of sense that the work matters' },
      { term: 'EAP', means: 'employee assistance program, a confidential counseling service some employers offer' },
      { term: '988', means: 'the U.S. number to call or text for suicide and crisis support' },
    ],
    homework: {
      deed: 'Write your wellness plan, save 988 in your phone and tell one person',
      how: 'Put your plan from the slate on an index card. Save 988 in your phone contacts. Tell one friend or relative one thing from your plan, so someone can ask how it is going. Fifteen minutes.',
    },
  },
  // ═════════════════════════════════════════════════ Unit 2 · Practice
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'cj303-5',
    title: 'A five-step model for hard calls',
    minutes: 13,
    goals: [
      'Work a hard case through five steps, from facts to review',
      'Find more than two options before you choose',
      'Catch the excuses people use to talk themselves into a bad call',
    ],
    steps: [
      {
        say: 'Unit two is practice. In lesson one you met three lenses. Today we put them inside a model you can use in a hallway, in two minutes, under pressure.',
        board: {
          title: 'CJ 303 · Lesson 5: A model for hard calls',
          lines: [
            '1  Get the facts',
            '2  Name who is affected',
            '3  List at least three options',
            '4  Test each: rules, three lenses, front page',
            '5  Decide, act, write it down, review later',
          ],
        },
      },
      { say: 'Step one, facts. Many ethical mistakes are really fact mistakes. Ask what you know, what you are assuming and what the policy actually says.' },
      { say: 'Step two, people. List everyone your choice touches: the person in front of you, victims, coworkers, the agency, the public, and you.' },
      {
        say: 'Step three is where most people fail. They see two options, do it or don’t, and miss the third, which is often the best one.',
        board: {
          title: 'Escape the false choice',
          lines: [
            'Not “break the rule” or “do nothing”',
            'Ask a supervisor, chaplain or legal adviser',
            'Use the proper channel that already exists',
            'Delay, if delay harms no one, to get facts',
            'Do the right thing openly, in the record',
          ],
        },
      },
      {
        say: 'Step four tests each option. Is it legal and within policy? What do consequences, duty and character say? Could you explain it to anyone?',
        board: {
          title: 'Testing an option',
          lines: [
            'Legal? Within policy?',
            'Consequences: who is helped, who is harmed?',
            'Duty: what did I promise?',
            'Character: what would a fair, honest person do?',
            'Front page: could I explain it to anyone?',
          ],
        },
      },
      { say: 'Step five: decide, act, and write down what you did and why. Later, look back. Did it work? Would you choose the same again?' },
      { say: 'A worked case. Maria is a court clerk. A close friend asks her to peek at a sealed juvenile file about the friend’s new boyfriend.' },
      { say: 'Facts: sealed means closed by law, and her access is for court business only. People: the friend, the boyfriend, the court, Maria herself.' },
      { say: 'Options: look and tell; refuse flatly; or refuse kindly and point the friend to what is public, such as adult court records anyone may search.' },
      {
        check: {
          ask: 'Which option passes every test in Maria’s case?',
          replies: ['Look, but tell only the headline', 'Refuse kindly and point to public records', 'Look, but tell nobody', 'Ask the boyfriend’s permission and then look'],
          right: 1,
          why: 'Her access is for court business, so any look is misuse. Refusing kindly and naming a lawful route helps her friend without breaking the seal. Permission from him does not unseal a file.',
        },
      },
      {
        say: 'Now the excuses. Researchers call them rationalizations. Learn to hear them in your own head.',
        board: {
          title: 'Excuses to catch in yourself',
          lines: [
            '“Everyone does it.”',
            '“It’s not hurting anyone.”',
            '“They deserve it.”',
            '“Nobody will ever know.”',
            '“Just this once.”',
          ],
        },
      },
      { say: 'When you hear one of those, stop. It usually means you have already decided and are now looking for permission. Go back to step one.' },
      {
        check: {
          ask: 'A jailer thinks, “Nobody will ever know if I skip this cell check.” What should that thought tell him?',
          replies: ['That skipping it is safe', 'That he is rationalizing and should go back to the facts', 'That the rule is pointless', 'That he should ask a coworker to cover'],
          right: 1,
          why: '“Nobody will know” is a rationalization, not a test. Missed checks are a known cause of deaths in custody, and logs and cameras often show them.',
        },
      },
      {
        lab: {
          title: 'Vote on the options',
          at: 2,
          intro: 'Come to the ballot table. I will read a case. For each option, drop a ballot: passes the tests, or fails them.',
          steps: [
            {
              do: 'Hear the case',
              see: 'A deputy finds a lost wallet with $300 and a license. The owner lives on his route. His shift ends in ten minutes and the property room closes at six.',
            },
            {
              do: 'Vote on option one',
              ask: 'Option one: keep the cash as a finder’s reward, return the wallet. Pass or fail?',
              replies: ['Pass', 'Fail'],
              right: 1,
              why: 'Taking property found on duty is theft, whatever the owner might have offered. A reward, if any, is the owner’s to give, never the officer’s to take.',
            },
            {
              do: 'Vote on option two',
              ask: 'Option two: book the wallet into property with a short report, cash counted in front of a witness. Pass or fail?',
              replies: ['Pass', 'Fail'],
              right: 0,
              why: 'It follows policy and protects him: a witness and a count mean nobody can later say money went missing.',
            },
            {
              do: 'Count the ballots',
              ask: 'Option three is to stop at the owner’s house and hand it back, then write it up. What makes it pass?',
              replies: ['That it is quick', 'That it is written up, with the cash counted, and policy allows it', 'That the owner says thanks'],
              right: 1,
              why: 'A direct return can be fine where policy allows it. What makes it safe is the record: the count, the time and the owner’s name.',
            },
          ],
          record: 'In your own words: which option would you have chosen before this lesson, and why?',
          after: 'Three options, two good ones. The record is what turns a kind act into a safe one.',
        },
      },
      {
        code: {
          title: 'A short decision memo',
          kind: 'write',
          prompt: 'Take the wallet case. Write a decision memo of five to nine sentences: the key facts, three options, how you tested them, your decision and what you will write down.',
          starter: 'I would just do what feels right.',
          tests: [
            { name: 'Five to nine sentences', sentences: [5, 9] },
            { name: 'Names at least three options', count: '\\boption', min: 3, flags: 'i' },
            { name: 'Uses a lens or the policy test', uses: '\\b(consequence|consequences|duty|character|policy|front.page)\\b', flags: 'i' },
            { name: 'States the decision', uses: '\\b(I will|I would|I decide|my decision)\\b', flags: 'i' },
            { name: 'Says what goes in the record', uses: '\\b(report|record|write|log)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the facts: what was found, where and when.',
            'Name each one: “Option one … Option two … Option three …”',
            'End with “I will …” and what you will write in your report.',
          ],
          solution: 'I found a wallet with $300 and a license near the end of my shift. Option one is to keep the cash as a reward, but that is theft under any policy. Option two is to book the wallet into property with a witness count. Option three is to return it to the owner on my route if policy allows. Options two and three pass the duty and character tests, and both pass the front-page test. I will book it into property today, because the property room is still open. I will write a short report with the count, the witness and the time.',
          review: 'Look for real facts, three distinct options, a test applied to each, a clear decision and a record made.',
          after: 'A memo like that takes two minutes and can save a career.',
        },
      },
      {
        note: {
          prompt: 'Which of the five excuses do you hear most often in your own head? Write when it shows up.',
          example: '“Just this once” shows up when I am tired and want to skip a step at work.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time, misconduct cases that are not black and white, and what happens to an officer whose honesty is in doubt.' },
    ],
    recap: [
      'Five steps: facts, people, at least three options, test each, then decide, act, record and review.',
      'The best answer is often a third option: a proper channel, a supervisor’s advice or doing it openly.',
      'Excuses like “everyone does it” or “just this once” mean you have decided already. Go back to the facts.',
      'Writing down what you did and why protects you and lets you learn from it later.',
    ],
    words: [
      { term: 'decision model', means: 'a set of steps for working through a hard choice in order' },
      { term: 'stakeholder', means: 'anyone your decision affects' },
      { term: 'false dilemma', means: 'seeing only two options when more exist' },
      { term: 'rationalization', means: 'an excuse you give yourself to make a wrong choice feel acceptable' },
      { term: 'sealed record', means: 'a court file closed by law to everyone except those the law allows' },
    ],
    homework: {
      deed: 'Write a five-step decision memo for one real choice of your own',
      how: 'Pick a real choice you face this week at work, school or home. On one page, write the facts, who it affects, three options, how each does on the three lenses, and your decision. After you act, add one line on how it went. Twenty minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'cj303-6',
    title: 'Gray-area misconduct and honesty on the record',
    minutes: 13,
    goals: [
      'Sort gray-area conduct into allowed, policy violation or crime',
      'Explain why one proven lie can end a justice career',
      'Write a factual misconduct complaint with dates and no guesses',
    ],
    steps: [
      {
        say: 'In lesson two the cases were clear. Real ones rarely are. Today you practice the gray, and you practice writing it up.',
        board: {
          title: 'CJ 303 · Lesson 6: Gray areas and honesty',
          lines: [
            'Sorting the gray cases',
            'Why honesty is the one thing you cannot lose',
            'Disclosure lists: Brady and Giglio',
            'Writing a complaint that holds up',
          ],
        },
      },
      { say: 'A gray case is one where the act might be fine, might break policy, or might be a crime, depending on facts you must find out.' },
      {
        say: 'Three questions sort most of them.',
        board: {
          title: 'Sorting a gray case',
          lines: [
            'Was the power or access used for the job?',
            'Did anyone gain something they were not owed?',
            'Was anything hidden, shaded or left out?',
            'Yes to the last two: at least a violation, maybe a crime',
          ],
        },
      },
      { say: 'Example: an officer works an approved off-duty security job. Fine. He bills it while also on the clock for the city. That is time theft.' },
      { say: 'Another: a detective gets a holiday card from a victim’s family after the trial. Usually fine. A gift card in it, before the trial, is not.' },
      {
        lab: {
          title: 'Sort the gray cards',
          at: 0,
          intro: 'Back to the demonstration table. Four gray cards this time. Use the three questions on each.',
          steps: [
            {
              do: 'Read card one',
              ask: 'A probation officer’s client offers to fix her car at cost. She accepts. What is it?',
              replies: ['Fine; she pays for it', 'A policy violation: a business tie with a client', 'A felony every time'],
              right: 1,
              why: 'A deal with someone you supervise gives him leverage over you. Most agencies forbid it as a conflict of interest, even when you pay.',
            },
            {
              do: 'Read card two',
              ask: 'An officer rounds his arrival time from 10:14 to 10:05 so the response looks faster. What is it?',
              replies: ['A harmless rounding', 'A false entry in an official record'],
              right: 1,
              why: 'Nine minutes is not rounding. A changed time is a false statement on a record, and it can surface at trial or in an audit.',
            },
            {
              do: 'Read card three',
              ask: 'A detective tells a suspect, falsely, that his prints were found. Most U.S. courts have allowed this. Is it a crime by the detective?',
              replies: ['Yes, lying is always a crime', 'No, but it is risky and some states now limit it, especially with minors'],
              right: 1,
              why: 'Frazier v. Cupp (1969) allowed some deception in questioning. Several states now bar lying to juveniles. Deception in a report or in court is never allowed.',
            },
            {
              do: 'Read card four',
              ask: 'A jail sergeant tells officers to “lose” a grievance form. What is it?',
              replies: ['Paperwork management', 'Misconduct, and possibly destroying a public record'],
              right: 1,
              why: 'Inmates have a right to file grievances. Hiding one blocks their complaints and can be a crime under records laws. Reporting it is the duty.',
            },
          ],
          record: 'In your own words: which card was hardest to sort, and what fact would have settled it?',
          after: 'Notice how often the answer turned on the record. Honest records are where gray turns clear.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Now the hardest rule of the trade. A proven lie may end a career even when the lie was small. Here is why.',
        board: {
          title: 'Disclosure lists',
          lines: [
            'Brady (1963): disclose evidence that helps the accused',
            'Giglio (1972): includes what hurts a witness’s credibility',
            'An officer found dishonest must be disclosed in every case',
            'Many offices keep a list: a Brady or Giglio list',
            'An officer on it may never testify well again',
          ],
        },
      },
      { say: 'Giglio v. United States, 1972, said evidence that impeaches a government witness must be disclosed too. A police officer is a government witness.' },
      { say: 'So if an officer is found to have lied, prosecutors must tell the defense in every later case. Many will stop calling him. His usefulness is gone.' },
      {
        check: {
          ask: 'Why might one proven lie on a report end an officer’s career?',
          replies: ['Lying is always a felony', 'Prosecutors must disclose it, so he can rarely testify again', 'His pay is cut', 'He must retake the academy'],
          right: 1,
          why: 'Under Giglio, his dishonesty is impeachment evidence that must be disclosed. An officer who cannot testify cannot make cases.',
        },
      },
      { say: 'The lesson is simple. Your word is your most valuable tool. Guard it more carefully than your badge, because it is harder to get back.' },
      { say: 'When you report misconduct, write like a report: facts, dates, times, places, what you saw and heard yourself. Leave out guesses about motive.' },
      {
        say: 'A complaint that holds up has these parts.',
        board: {
          title: 'A complaint that holds up',
          lines: [
            'Who: name, rank or role',
            'What you saw or heard yourself, in order',
            'When and where, as exact as you can',
            'Any records or witnesses that can confirm it',
            'No guesses, labels or rumors',
          ],
        },
      },
      {
        code: {
          title: 'A complaint to internal affairs',
          kind: 'write',
          prompt: 'You saw Officer Lee change an arrival time on a report. Write a short complaint, five to ten sentences: what you saw, when and where, what record shows it and who else was there. No guesses about why.',
          starter: 'Lee is a liar and everyone knows he fakes his times. Somebody should fire him.',
          tests: [
            { name: 'Five to ten sentences', sentences: [5, 10] },
            { name: 'Written in the first person', uses: '\\bI\\b' },
            { name: 'Gives a date or time with a number', uses: '\\d' },
            { name: 'Names a record or witness that can confirm it', uses: '\\b(record|records|log|CAD|camera|video|witness|present)\\b', flags: 'i' },
            { name: 'No labels or rumors', lacks: '\\b(liar|everyone knows|always|obviously|fake|fakes)\\b', flags: 'i' },
          ],
          hints: [
            'Begin: “On March 3 at about 10:30, in the report room, I saw …”',
            'Name what can confirm it: the dispatch log, the GPS, another officer.',
            'Cut every word that guesses at his reasons.',
          ],
          solution: 'On March 3 at about 10:30, I was in the report room at the North Station. I saw Officer Lee open his report for call 4471 on the shared computer. He changed the arrival time from 10:14 to 10:05 and saved the report. The dispatch log for call 4471 shows his unit arriving at 10:14. Officer Kim was at the next desk at the time. I am reporting what I saw and have not discussed it with anyone else.',
          review: 'Look for first-hand facts, exact dates and times, a record that can confirm them and no speculation about motive.',
          after: 'That complaint can be checked in ten minutes. That is what makes it fair to him and hard to dismiss.',
        },
      },
      {
        check: {
          ask: 'Which belongs in a misconduct complaint?',
          replies: ['“I think he needed the overtime.”', '“The dispatch log shows his unit arriving at 10:14.”', '“Everyone says he does this.”', '“He has always been sloppy.”'],
          right: 1,
          why: 'A record that can be checked is the strongest thing a complaint can hold. Guesses, rumors and labels weaken it and are unfair to the person accused.',
        },
      },
      {
        explain: {
          ask: 'Explain why an honest record matters more in a gray case than in a clear one.',
          look: ['record', 'facts', 'check', 'trust', 'gray'],
          model: 'In a gray case, whether it is fine or wrong depends on the facts. An honest record lets a supervisor or court check those facts later, so the record decides it instead of memory or rumor.',
        },
      },
      { say: 'Next time, the report itself: we edit a real-looking report until it would survive a defense lawyer.' },
    ],
    recap: [
      'Sort gray cases with three questions: used for the job, anyone gain, anything hidden.',
      'Under Giglio, a proven lie must be disclosed in later cases, so one lie can end a career.',
      'A complaint holds up with first-hand facts, dates, times and records that confirm it, and no guesses.',
    ],
    words: [
      { term: 'conflict of interest', means: 'a private tie that could pull you away from your public duty' },
      { term: 'Giglio material', means: 'evidence that could damage a government witness’s credibility, which must be disclosed' },
      { term: 'Brady list', means: 'a prosecutor’s list of officers with credibility problems that must be disclosed' },
      { term: 'impeachment', means: 'in court, attacking a witness’s believability' },
      { term: 'time theft', means: 'being paid for hours not worked' },
    ],
    homework: {
      deed: 'Read one news story about a Brady or Giglio list and sum it up',
      how: 'Search the news for “Brady list” or “Giglio list” and one U.S. county. Read one full article. Write five sentences: what happened, what the officer did, what the prosecutor did, and one thing the agency could have done differently. Twenty minutes.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'cj303-7',
    title: 'Editing a report until it holds up',
    minutes: 13,
    goals: [
      'Spot the five mistakes that most often weaken a report',
      'Turn passive, jargon-filled sentences into plain active ones',
      'Check a report’s times, order and gaps before you sign it',
    ],
    steps: [
      {
        say: 'Lesson three taught facts before conclusions. Today we edit. Most bad reports are not lies. They are vague, out of order or full of fog.',
        board: {
          title: 'CJ 303 · Lesson 7: Editing a report',
          lines: [
            'The five common mistakes',
            'Active voice: who did what',
            'Times and order: build a timeline',
            'A checklist before you sign',
          ],
        },
      },
      {
        say: 'Here are the five mistakes defense lawyers love most.',
        board: {
          title: 'Five common mistakes',
          lines: [
            'Conclusions with no facts under them',
            'Passive voice that hides who acted',
            'Jargon: “the subject exited the vehicle”',
            'Boilerplate copied from an old report',
            'Gaps: times missing, steps skipped',
          ],
        },
      },
      { say: 'Passive voice first. “Force was used” does not say who used it, how or why. A reader cannot check it, and it looks like hiding.' },
      { say: 'Active voice names the actor: “I pushed him back with both hands.” It is shorter, clearer and more honest. Use it, especially about force.' },
      {
        check: {
          ask: 'Which sentence is in plain active voice?',
          replies: ['“The door was opened and entry was made.”', '“I opened the door and walked in.”', '“Entry was effected.”', '“The residence was entered by officers.”'],
          right: 1,
          why: 'Only the second names who acted and what they did. The others hide the actor or use jargon, so a reader cannot check them.',
        },
      },
      { say: 'Jargon next. “Exited the vehicle” is “got out of the car.” Write the way you would tell it to a juror who has never worked a shift.' },
      { say: 'Boilerplate is a paragraph copied from report to report. When a lawyer finds the same words in ten reports, she asks if any of them are true.' },
      { say: 'Gaps last. If a step happened, it goes in, even a dull one: you waited, you searched and found nothing, you lost sight of him for a minute.' },
      {
        say: 'Times and order matter. Build a timeline first, then write. Dispatch logs, body camera clocks and your notes should agree.',
        board: {
          title: 'Build the timeline first',
          lines: [
            'Dispatch log: call received, units sent',
            'Your notes: arrival, contacts, actions',
            'Body camera: the clock on the video',
            'If two clocks differ, say so; do not adjust',
          ],
        },
      },
      {
        solve: {
          title: 'Response time from the log',
          prompt: 'The dispatch log shows your unit was sent at 21:52. Your body camera shows you arriving at 22:09. How many minutes did it take you to arrive?',
          answer: 17,
          unit: 'minutes',
          hints: ['From 21:52 to 22:00 is 8 minutes.', 'Then add the 9 minutes from 22:00 to 22:09.'],
          solution: 'From 21:52 to 22:00 is 8 minutes. From 22:00 to 22:09 is 9 minutes. 8 + 9 = 17 minutes.',
          after: 'Seventeen minutes, written plainly. If you had rounded it to ten, the log would have caught you.',
        },
      },
      { say: 'Video. Agencies differ on whether you may watch your body camera footage before writing. Some say yes, some want a first statement before.' },
      { say: 'Follow your agency’s policy, and say in the report whether you watched the video. Never change what you remember to match it without saying so.' },
      {
        code: {
          title: 'Clear the fog',
          kind: 'write',
          prompt: 'Rewrite the foggy report below in plain, active, first-person sentences. Give at least one time with a number. Name who did each thing.',
          starter: 'The subject was observed to be in an agitated state. Force was applied and the subject was taken into custody without further incident.',
          tests: [
            { name: 'Four to ten sentences', sentences: [4, 10] },
            { name: 'Written in the first person', uses: '\\bI\\b' },
            { name: 'Gives a time with a number', uses: '\\d' },
            { name: 'No passive “was observed / applied / taken”', lacks: '\\bwas (observed|applied|taken|effected)\\b', flags: 'i' },
            { name: 'No jargon (subject, agitated, without further incident)', lacks: '\\b(subject|agitated|without further incident)\\b', flags: 'i' },
          ],
          hints: [
            'Replace “the subject” with who he was: “a man in a gray jacket.”',
            'Replace “agitated” with what he did and said.',
            'Replace “force was applied” with exactly what you did: “I held his right wrist.”',
          ],
          solution: 'At 22:09 I arrived at 410 Pine Street and saw a man in a gray jacket shouting at a woman on the porch. He yelled, “Get out of my house,” and waved his arms near her face. I told him to step back twice, and he did not. I took hold of his right wrist and moved him off the porch. I handcuffed him at 22:12. No one was hurt.',
          review: 'Look for active, first-person sentences that name each actor, times from the timeline, and what was seen and said in place of labels.',
          after: 'Same event, but now a reader can see it. That is what a jury needs.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Before you sign, run this checklist. It takes three minutes and catches most errors.',
        board: {
          title: 'Before you sign',
          lines: [
            'Who, what, when, where, how: all there?',
            'Times match the log and the video, or the gap is noted',
            'Every action has an actor',
            'Read it aloud: would a stranger follow it?',
            'Nothing left out because it looks bad for you',
          ],
        },
      },
      {
        check: {
          ask: 'Your notes say you arrived at 22:09 but the dispatch log says 22:11. What do you do?',
          replies: ['Write 22:11 and drop your notes', 'Write 22:10 to split it', 'Give your time and note the log shows 22:11', 'Leave the time out'],
          right: 2,
          why: 'Clocks differ, and that is normal. Say what each source shows. Quietly picking or averaging one looks like adjusting the facts.',
        },
      },
      { say: 'Last, read your report as the defense would. Mark every sentence you could not prove with your notes, the log or the video. Fix those.' },
      { say: 'Next time, you take the stand again, and this time the lawyer has read your report as closely as you just did.' },
      {
        note: {
          prompt: 'Which of the five mistakes do you make in your own writing, at school or work? Write one example and its fix.',
          example: 'I write “it was decided” in emails. Fix: “I decided.”',
        },
      },
    ],
    recap: [
      'The five common mistakes: bare conclusions, passive voice, jargon, boilerplate and gaps in time or order.',
      'Active voice names who did what. Use it, above all when you describe force.',
      'Build a timeline from the log, your notes and the video. If clocks differ, say so; never adjust.',
      'Run the checklist and read your report as the defense would before you sign it.',
    ],
    words: [
      { term: 'passive voice', means: 'a sentence that hides who acted: “force was used”' },
      { term: 'active voice', means: 'a sentence that names who acted: “I pushed him back”' },
      { term: 'boilerplate', means: 'stock wording copied from one report to another' },
      { term: 'dispatch log', means: 'the record, often called CAD, of when a call came in and units were sent and arrived' },
      { term: 'body-worn camera', means: 'a camera an officer wears that records video and sound, with a time stamp' },
    ],
    homework: {
      deed: 'Edit one page of your own writing for passive voice and jargon',
      how: 'Take one page you wrote recently, such as an email or a school paper. Underline every passive sentence and every piece of jargon. Rewrite each one in plain active words. Keep both versions. Twenty minutes.',
      link: 'https://www.plainlanguage.gov/guidelines/conversational/use-active-voice/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'cj303-8',
    title: 'Practice on the stand',
    minutes: 14,
    goals: [
      'Prepare for testimony the right way, and admit to it',
      'Handle a prior inconsistent statement and a mistake of your own',
      'Stay truthful and calm through a full mock cross-examination',
    ],
    steps: [
      {
        say: 'Lesson three gave you five rules for the stand. Today you use them, start to finish, with traps the real courtroom sets.',
        board: {
          title: 'CJ 303 · Lesson 8: Practice on the stand',
          lines: [
            'Preparing, and saying that you prepared',
            'Prior inconsistent statements',
            'Correcting a mistake on the stand',
            'A full mock cross-examination',
          ],
        },
      },
      {
        say: 'Preparation is proper. Reread your report and notes, review the evidence and meet the prosecutor if asked. That is not coaching. It is your job.',
        board: {
          title: 'Preparing',
          lines: [
            'Reread your report, notes and the log',
            'Review photos, video and evidence lists',
            'Meet the prosecutor if asked',
            'Never agree on a story with other witnesses',
            'Dress plainly; arrive early',
          ],
        },
      },
      { say: 'A common trap: “Did you talk to anyone about your testimony?” The truthful answer is often “Yes, I met with the prosecutor.” Say it plainly.' },
      { say: 'What you must never do is meet with other witnesses to line up your stories. Each of you tells what you saw, even where the accounts differ.' },
      {
        check: {
          ask: 'The defense asks, “Did you meet with the prosecutor before today?” You did. What is the best answer?',
          replies: ['“No.”', '“Yes, we went over my report.”', '“I can’t answer that.”', '“Why does that matter?”'],
          right: 1,
          why: 'Meeting the prosecutor is normal and proper. Denying it would be a lie that is easy to prove, and evasion makes a jury suspect something worse.',
        },
      },
      {
        say: 'Now the prior inconsistent statement. If your testimony differs from your report, the lawyer will read the report aloud and ask which is true.',
        board: {
          title: 'Prior inconsistent statements',
          lines: [
            'Report: “He ran north.” Testimony: “He ran south.”',
            'The lawyer reads the report and asks which is true',
            'Answer honestly; explain only if you truly can',
            'The fix comes before: reread your report',
          ],
        },
      },
      { say: 'The cure is before trial. Reread the report. If the report was wrong, say so before you testify and file a supplement, not on the stand by surprise.' },
      { say: 'If you realize on the stand that you made a mistake, correct it at once: “I need to correct my last answer.” Juries forgive mistakes. Not cover-ups.' },
      { say: 'Remember why this matters. False testimony under oath about something material is perjury, a crime in every state and in federal court.' },
      {
        say: 'A few more habits for cross-examination.',
        board: {
          title: 'Cross-examination habits',
          lines: [
            'Answer yes or no if you can; ask to explain if you can’t',
            'If you don’t understand, ask for the question again',
            'Don’t volunteer what was not asked',
            'Look at the jury when you answer',
            'Same calm tone for both lawyers',
          ],
        },
      },
      { say: 'Sometimes a yes or no would mislead. Then say, “I can’t answer that with a yes or no.” Your side’s lawyer can ask you to explain later.' },
      { say: 'Volunteering is the classic mistake. Extra words give the lawyer new ground. Answer the question, then stop and wait.' },
      { say: 'And keep your face the same for both lawyers. A juror who sees you smile at one and glare at the other stops trusting either of your answers.' },
      {
        lab: {
          title: 'A full mock cross-examination',
          at: 1,
          intro: 'To the lectern. Odalys plays the defense again, and this time she has read your report closely.',
          steps: [
            {
              do: 'Hear her read your report',
              see: 'Odalys: “Officer, your report says the man ran north on Elm. Ten minutes ago you told this jury he ran south. Which is it?”',
            },
            {
              do: 'Answer the inconsistency',
              ask: 'You check your memory. The report, written that night, is right. What do you say?',
              replies: ['“South. My report is wrong.”', '“North. My report, written that night, is correct. I misspoke a moment ago.”', '“Either one, it doesn’t matter.”'],
              right: 1,
              why: 'Owning the slip and pointing to the record made at the time is honest and believable. Calling it unimportant invites the jury to doubt everything else.',
            },
            {
              do: 'Face a misleading yes-or-no',
              ask: 'She asks, “Yes or no: you used force on an unarmed man?” He was unarmed, but swinging a bottle at you. What do you say?',
              replies: ['“Yes.”', '“No.”', '“I can’t answer that with a yes or no.”'],
              right: 2,
              why: 'A bare yes would mislead the jury and a no would be false. Saying you cannot answer that way is proper; the prosecutor can let you explain on redirect.',
            },
            {
              do: 'Resist the urge to add',
              ask: 'She asks, “Was it dark?” It was dark, and you want to add that the streetlight was on. What do you do?',
              replies: ['Answer “Yes” and stop', 'Give a long answer about the light'],
              right: 0,
              why: 'Answer what was asked. If the streetlight matters, the prosecutor knows it from your report and can ask about it.',
            },
            {
              do: 'Finish and step down',
              see: 'Odalys: “No further questions.” The judge thanks you. You nod, gather nothing you did not bring, and leave without looking at either table.',
            },
          ],
          record: 'In your own words: which trap caught you, or nearly did? What will you do differently?',
          after: 'Good. That witness told the truth, owned a slip and never fought. That is a credible witness.',
        },
      },
      {
        check: {
          ask: 'On the stand you realize an earlier answer was wrong. What should you do?',
          replies: ['Hope nobody noticed', 'Wait for the lunch break and tell your sergeant', 'Correct it right away on the record', 'Repeat it so you look consistent'],
          right: 2,
          why: 'A prompt correction on the record shows honesty. A known error left standing becomes false testimony, and that can be perjury.',
        },
      },
      {
        explain: {
          ask: 'Explain why rereading your report before trial protects both you and the truth.',
          look: ['report', 'memory', 'inconsistent', 'correct', 'supplement'],
          model: 'Memory changes over months, and the report was written when it was fresh. Rereading it keeps my testimony consistent, and if I find an error I can correct it in a supplement before trial instead of being caught on the stand.',
        },
      },
      { pause: PAUSE },
      { say: 'That is unit two. In unit three you leave the classroom: real cases on the job, starting with a use-of-force report and its review.' },
    ],
    recap: [
      'Preparing is proper: reread, review and meet the prosecutor. If asked, say so plainly.',
      'A prior inconsistent statement is fixed before trial by rereading and, if needed, filing a supplement.',
      'Correct a mistake on the stand at once. Answer only the question, and say when a yes or no would mislead.',
    ],
    words: [
      { term: 'prior inconsistent statement', means: 'an earlier statement by a witness that differs from the testimony now' },
      { term: 'redirect', means: 'questions from the side that called the witness, after cross-examination' },
      { term: 'perjury', means: 'knowingly lying under oath about something that matters, a crime' },
      { term: 'volunteering', means: 'giving information on the stand that the question did not ask for' },
      { term: 'pretrial conference', means: 'a meeting with the attorney before trial to prepare testimony' },
    ],
    homework: {
      deed: 'Record yourself answering five cross-examination questions about your report',
      how: 'Use the facts-only report you wrote for lesson three. Have a friend, or your phone’s timer and a list, ask five hard questions about it. Record your answers on your phone. Play it back and mark one place you volunteered, guessed or argued. Twenty minutes.',
    },
  },
  // ═════════════════════════════════════════════════ Unit 3 · On the Job
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'cj303-9',
    title: 'On the job: the use-of-force report',
    minutes: 14,
    goals: [
      'Judge force by the Graham v. Connor standard and agency policy',
      'Review a force incident from video, log and report as a supervisor does',
      'Write a force narrative that explains what you did and why',
    ],
    steps: [
      {
        say: 'Unit three is the job itself. Each lesson is a real kind of case. Today: a use-of-force incident, the report and the sergeant’s review.',
        board: {
          title: 'CJ 303 · Lesson 9: The use-of-force report',
          lines: [
            'The case: a struggle at a traffic stop',
            'The law: Graham v. Connor',
            'The tools: report form, video, policy',
            'The result: a narrative and a review',
          ],
        },
      },
      { say: 'The case. Officer Ruiz stops a car at 01:20. The driver refuses to get out, then pulls away from Ruiz’s grip and punches him. Ruiz takes him down.' },
      { say: 'The driver has a cut on his forehead. Policy says any force beyond cuffing gets a report, and any injury gets a sergeant’s review and medical care.' },
      {
        say: 'The law first. Graham v. Connor, 1989, set the test for force during an arrest: was it objectively reasonable?',
        board: {
          title: 'Graham v. Connor (1989)',
          lines: [
            'Objectively reasonable, under all the circumstances',
            'Judged from a reasonable officer on the scene',
            'Not with 20/20 hindsight; split-second calls count',
            'Factors: how serious the crime is',
            'An immediate threat? Resisting or fleeing?',
          ],
        },
      },
      { say: 'Policy usually asks more than the Constitution: de-escalate when you safely can, use only the force needed, stop when resistance stops, give aid.' },
      { say: 'Many agencies also require you to step in if a partner uses too much force, and to report it. You met that duty to intervene in lesson two.' },
      {
        check: {
          ask: 'Under Graham v. Connor, from whose view is force judged?',
          replies: ['The suspect’s', 'A reasonable officer on the scene', 'The jury’s, with full hindsight', 'The officer’s own feelings at the time'],
          right: 1,
          why: 'The test is objective: what a reasonable officer would have done with the same facts at that moment. Neither hindsight nor the officer’s private fear alone decides it.',
        },
      },
      {
        say: 'The tools on the job. These are the documents a sergeant pulls for a review.',
        board: {
          title: 'What the review pulls',
          lines: [
            'The use-of-force report form, and the narrative',
            'Body-worn and dash camera video',
            'The dispatch log and radio traffic',
            'Photos of injuries, and medical records',
            'Statements from witnesses and the person',
          ],
        },
      },
      {
        lab: {
          title: 'Review the incident like a sergeant',
          at: 0,
          intro: 'Come to the demonstration table. I laid out stills from Ruiz’s body camera with their clock times. Review them in order.',
          steps: [
            {
              do: 'Look at the still at 01:21:40',
              see: 'Ruiz at the open door, hand on the driver’s arm. The audio has him saying, “Step out, please,” three times, calm, over about a minute.',
            },
            {
              do: 'Look at the still at 01:22:05',
              ask: 'The driver jerks free and swings at Ruiz. Which Graham factor does this speak to most?',
              replies: ['How serious the original offense was', 'An immediate threat and active resistance', 'Whether he was fleeing in the car'],
              right: 1,
              why: 'A punch thrown at the officer is active resistance and an immediate threat. It is what can make a takedown reasonable here.',
            },
            {
              do: 'Look at the still at 01:22:20',
              see: 'The driver is on the ground, cuffed, not moving to resist. Ruiz stands him up. Blood on his forehead. Ruiz radios for medics at 01:22:40.',
            },
            {
              do: 'Compare the report with the video',
              ask: 'Ruiz’s draft says, “The subject was taken to the ground.” What should the sergeant ask for?',
              replies: ['Nothing; it is accurate', 'A rewrite naming who did what, how, and why', 'That the cut be left out'],
              right: 1,
              why: 'Passive voice hides the actor and the method. A force narrative must say exactly what the officer did and what he perceived that made it necessary.',
            },
          ],
          record: 'In your own words: what in the video made the takedown look reasonable, and what would have made it unreasonable?',
          after: 'That is a real review: video, log and report side by side, the standard applied to each moment.',
        },
      },
      { say: 'Notice the timing. Force that is reasonable while he swings can stop being reasonable a second after he is cuffed and still.' },
      { say: 'Notice too what Ruiz did well: three calm requests first, and medics called within a minute. Both belong in his report, because both are true.' },
      {
        say: 'Now the narrative. It explains what you perceived, what you did, and why. Here is its order.',
        board: {
          title: 'A force narrative',
          lines: [
            'Why you were there, and what you saw first',
            'What you said and tried before force',
            'What he did that made force necessary',
            'Exactly what force you used, and when it stopped',
            'Injuries, aid given, and who was told',
          ],
        },
      },
      {
        code: {
          title: 'Ruiz’s force narrative',
          kind: 'write',
          prompt: 'Write Ruiz’s force narrative in the first person, six to twelve sentences, from the stills: what he tried first, what the driver did, the exact force, when it stopped and the aid given.',
          starter: 'The subject became combative and was taken to the ground. He sustained minor injuries.',
          tests: [
            { name: 'Six to twelve sentences', sentences: [6, 12] },
            { name: 'Written in the first person', uses: '\\bI\\b' },
            { name: 'Gives times with numbers', count: '\\d{1,2}:\\d{2}', min: 2 },
            { name: 'Says what he tried before force', uses: '\\b(asked|told|said)\\b', flags: 'i' },
            { name: 'Says aid was called or given', uses: '\\b(medic|medics|ambulance|EMS|aid)\\b', flags: 'i' },
            { name: 'No “was taken to the ground” or “combative”', lacks: '\\b(was taken|combative|subject)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the stop and the first request: “At 01:21 I asked the driver to step out.”',
            'Say what he did in plain words: “He pulled his arm free and swung his right fist at my face.”',
            'Say what you did and when it ended: “I pulled him to the ground … he stopped resisting … at 01:22 I called for medics.”',
          ],
          solution: 'At 01:20 I stopped a gray sedan on Route 9 for running a red light. At 01:21 I asked the driver three times to step out of the car, and he refused. I took hold of his left arm to guide him out. He pulled his arm free and swung his right fist at my face, striking my shoulder. I pulled him out and down to the pavement and held him there. He hit his forehead on the road as he went down. He stopped resisting, and I handcuffed him and stopped using force. At 01:22 I saw a cut on his forehead and radioed for medics. I told my sergeant about the force and the injury before the medics arrived.',
          review: 'Look for first-person, active sentences in order: the request, the resistance, the exact force, when it stopped, the injury and the aid. No labels.',
          after: 'Every sentence there can be checked against the video. That is a narrative that protects an honest officer.',
        },
      },
      { pause: PAUSE },
      {
        check: {
          ask: 'The driver is cuffed and still. A second officer arrives and knees him in the back. What does Ruiz do?',
          replies: ['Nothing; the arrest is done', 'Step in to stop it, then report it', 'Leave it out of his own report', 'Ask the officer about it next week'],
          right: 1,
          why: 'Force on a restrained, compliant person is not reasonable. The duty to intervene means stopping it in the moment, and the report must tell it.',
        },
      },
      { say: 'Last, the result is told. The sergeant’s review goes up the chain with a finding: within policy, outside policy, or a training issue.' },
      { say: 'The sergeant writes what the video shows, what the report says, where they differ, and the finding. She does not soften it for a friend.' },
      { say: 'Next time, a case that starts not on the street but on a phone: an off-duty post, and the rules for speech when you wear a badge.' },
      {
        explain: {
          ask: 'Explain how force can be reasonable one second and unreasonable the next.',
          look: ['threat', 'resistance', 'stop', 'cuffed', 'reasonable'],
          model: 'Force is judged moment by moment against the threat. While he swings, a takedown may be reasonable. Once he is cuffed and has stopped resisting, the threat is gone, so more force is no longer reasonable.',
        },
      },
    ],
    recap: [
      'Graham v. Connor: force must be objectively reasonable from a reasonable officer’s view, given the crime, the threat and resistance.',
      'Policy usually asks more: de-escalate, use only what is needed, stop when resistance stops, give aid, step in.',
      'A review sets the video, log and narrative side by side and judges each moment.',
      'The narrative says what you tried first, what he did, the exact force, when it stopped and the aid given.',
    ],
    words: [
      { term: 'objective reasonableness', means: 'the Graham standard: what a reasonable officer would do with the same facts' },
      { term: 'use-of-force report', means: 'the form and narrative an officer completes after using force' },
      { term: 'de-escalation', means: 'words and tactics that lower tension so less force, or none, is needed' },
      { term: 'force review', means: 'a supervisor’s check of a force incident against law and policy' },
      { term: 'duty to render aid', means: 'a duty to get medical care for someone hurt in your custody' },
    ],
    homework: {
      deed: 'Read one agency’s use-of-force policy and note its five main rules',
      how: 'Many U.S. agencies post their use-of-force policy online. Find one, read it and write five lines: when force is allowed, its de-escalation rule, its duty to intervene, its duty to give aid and what must be reported. Note one way it asks more than Graham. Thirty minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'cj303-10',
    title: 'On the job: the post that went viral',
    minutes: 13,
    goals: [
      'Explain what speech the First Amendment protects for a public employee',
      'Judge a post against an agency’s social media policy',
      'Write a clear, fair memo to a supervisor about a post',
    ],
    steps: [
      {
        say: 'Today’s case starts on a phone. An off-duty deputy posts a joke about the people he arrests. By morning it has fifty thousand views.',
        board: {
          title: 'CJ 303 · Lesson 10: The post that went viral',
          lines: [
            'The case: a deputy’s post',
            'The law: Pickering and Garcetti',
            'The policy: the agency’s social media rules',
            'The result: a memo up the chain',
          ],
        },
      },
      { say: 'The post mocks people with addiction he has booked, with a photo taken in the jail. His name and badge number are in his profile.' },
      { say: 'He says, “It was my own account, off duty. Free speech.” Is he right? Partly. Public employees have speech rights, but they have limits.' },
      { say: 'A private employer usually could simply fire him. A government agency is bound by the First Amendment, so it must have a reason the courts accept.' },
      {
        say: 'Two Supreme Court cases set the limits.',
        board: {
          title: 'A public employee’s speech',
          lines: [
            'Pickering (1968): speech as a citizen on public matters',
            'is weighed against the agency’s need to work well',
            'Garcetti (2006): speech made as part of your job',
            'is not protected by the First Amendment',
            'Many states add protections for whistleblowers',
          ],
        },
      },
      { say: 'Under Pickering, a court balances his interest in speaking on a public concern against the agency’s interest in order, trust and public confidence.' },
      { say: 'Mocking people in custody, with a photo from the jail, weighs heavily against him. It also may break privacy rules on jail photos and records.' },
      {
        check: {
          ask: 'A deputy writes a letter to the newspaper criticizing the county’s jail budget, on his own time. Which case is most on point?',
          replies: ['Garcetti, because he is an employee', 'Pickering, because he speaks as a citizen on a public matter', 'Graham, because it is about the jail', 'None; employees have no speech rights'],
          right: 1,
          why: 'Pickering covers citizens speaking on public concerns. A budget letter is the classic case, and it is weighed for real harm to the agency. Garcetti covers speech made as part of the job.',
        },
      },
      { say: 'There is a second cost. Posts that show bias can be used to impeach an officer in court. Some prosecutors add such officers to disclosure lists.' },
      {
        say: 'In 2019 a research group published thousands of public posts by officers in several cities. Dozens were disciplined, and some were fired.',
        board: {
          title: 'What a post can cost',
          lines: [
            'Discipline or firing under agency policy',
            'Impeachment in every later case',
            'A place on a prosecutor’s disclosure list',
            'The public’s trust in the whole agency',
          ],
        },
      },
      {
        say: 'Most agencies have a social media policy. Read yours. Here is what most of them say.',
        board: {
          title: 'Common social media rules',
          lines: [
            'No photos or details from cases, scenes or the jail',
            'No posts that show bias against any group',
            'Don’t speak for the agency unless authorized',
            'Uniform or badge in a post: you represent the agency',
            'Assume everything is public and permanent',
          ],
        },
      },
      {
        lab: {
          title: 'Vote on the posts',
          at: 2,
          intro: 'Come to the ballot table. Four posts, all by off-duty officers. For each, vote: within policy or a violation.',
          steps: [
            {
              do: 'Read post one',
              ask: '“Proud of my daughter’s soccer team today!” with a family photo. Within policy or a violation?',
              replies: ['Within policy', 'Violation'],
              right: 0,
              why: 'A private life post with nothing from the job is what officers are free to share.',
            },
            {
              do: 'Read post two',
              ask: 'A crash scene photo with “Guess who wasn’t wearing a seatbelt” on an officer’s public page. Within policy or a violation?',
              replies: ['Within policy', 'Violation'],
              right: 1,
              why: 'It shares a scene from work and mocks a victim. It breaks privacy rules and dishonors the person and the agency.',
            },
            {
              do: 'Read post three',
              ask: 'An officer, on her own time, posts support for a ballot measure to fund mental health crisis teams. Within policy or a violation?',
              replies: ['Within policy, if she does not claim to speak for the agency', 'A violation, because she is an officer'],
              right: 0,
              why: 'Speaking as a citizen on a public matter is protected under Pickering. Using the uniform or claiming the agency’s view would change that.',
            },
            {
              do: 'Read post four',
              ask: 'A group chat where an officer shares a slur about the people on his beat. It is “private.” Within policy or a violation?',
              replies: ['Within policy; it is private', 'Violation, and it may be disclosed in his future cases'],
              right: 1,
              why: 'Private chats get screenshotted and subpoenaed. Shown bias is impeachment material and has ended careers.',
            },
          ],
          record: 'In your own words: where would you draw the line for your own accounts?',
          after: 'The line is not “on duty or off.” It is whether the post shows the job, shows bias, or claims to speak for the agency.',
        },
      },
      { pause: PAUSE },
      { say: 'The result. A sergeant who sees the deputy’s post sends a memo to the lieutenant. It must be factual, fair and fast. Here is its shape.' },
      { say: 'Facts first: the account, the date and time, what the post shows. Then the policy it may break, the evidence you saved, and a recommendation.' },
      {
        code: {
          title: 'A memo up the chain',
          kind: 'write',
          prompt: 'Write the sergeant’s memo, five to ten sentences: what was posted, when and where it was seen, which policy it may break, what you have done so far and what you recommend. No opinions about the deputy as a person.',
          starter: 'Deputy Hale posted something disgusting. He’s a bad apple. Fire him.',
          tests: [
            { name: 'Five to ten sentences', sentences: [5, 10] },
            { name: 'Says when, with a number', uses: '\\d' },
            { name: 'Names the policy', uses: '\\bpolicy\\b', flags: 'i' },
            { name: 'Says what was saved or done', uses: '\\b(saved|screenshot|preserved|copy|copied)\\b', flags: 'i' },
            { name: 'Makes a recommendation', uses: '\\b(recommend|suggest|request)\\b', flags: 'i' },
            { name: 'No labels about the person', lacks: '\\b(disgusting|bad apple|fire him|idiot|pig)\\b', flags: 'i' },
          ],
          hints: [
            'Open with the facts: account, date, time, what the post showed.',
            'Name the policy section and what you saved as evidence.',
            'End with a recommendation: an internal review, the post taken down, the photo’s source checked.',
          ],
          solution: 'On June 4 at 07:15, I saw a public post on the personal account of Deputy Hale. It shows a photo taken inside the jail booking area with text mocking people booked for drug charges. His profile lists his agency and badge number. The post may break our social media policy on photos from the jail and posts that show bias. I saved screenshots of the post, its time stamp and the profile. I have not discussed it with Deputy Hale. I recommend an internal review and a check of how the photo was taken.',
          review: 'Look for facts with a date and time, the policy named, the evidence preserved, a recommendation and no personal attack.',
          after: 'Facts, policy, evidence, a next step. A memo like that is fair to the deputy and protects the agency.',
        },
      },
      {
        check: {
          ask: 'Why should the sergeant save screenshots before doing anything else?',
          replies: ['To share them with the press', 'Because the post may be deleted, and the review needs the evidence', 'To embarrass the deputy', 'Policy forbids screenshots'],
          right: 1,
          why: 'Posts vanish fast. A preserved copy with its time stamp lets the review judge what was really posted, fairly to both sides.',
        },
      },
      {
        note: {
          prompt: 'Scroll your own public posts for one minute. Would any of them be a problem if you worked in justice? Write what you would change.',
          example: 'An old joke post that mocks a group. I would delete it and set my account to private.',
        },
      },
    ],
    recap: [
      'Pickering: a public employee speaking as a citizen on public matters is weighed against the agency’s need to function.',
      'Garcetti: speech made as part of the job is not protected by the First Amendment.',
      'Posts that show the job or show bias can break policy, lead to discipline and be used to impeach you in court.',
      'A memo up the chain gives facts, the policy, the evidence saved and a recommendation, never a personal attack.',
    ],
    words: [
      { term: 'Pickering balancing', means: 'weighing an employee’s speech on public matters against the employer’s needs' },
      { term: 'Garcetti rule', means: 'speech made as part of a public employee’s duties is not protected by the First Amendment' },
      { term: 'matter of public concern', means: 'a subject of political, social or community interest' },
      { term: 'social media policy', means: 'an agency’s rules for what employees may post' },
      { term: 'preserve evidence', means: 'save a copy, with its date and source, before it can change or vanish' },
    ],
    homework: {
      deed: 'Audit your own social media as if you worked in justice',
      how: 'Go through your public profiles. List any posts that show bias, share private details of others or would embarrass an employer. Delete or hide them, and set your accounts to the privacy you want. Write five lines on what you changed. Thirty minutes.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'cj303-11',
    title: 'On the job: boundaries behind the walls',
    minutes: 14,
    goals: [
      'Recognize the steps of a setup by a person in custody',
      'Apply PREA and the rules on dual relationships in corrections and probation',
      'Write an incident report on a boundary problem, early and in full',
    ],
    steps: [
      {
        say: 'Today’s case is in a county jail. Most corruption behind the walls does not begin with money. It begins with friendship.',
        board: {
          title: 'CJ 303 · Lesson 11: Boundaries behind the walls',
          lines: [
            'The case: Officer Tran and a friendly inmate',
            'How a setup works',
            'PREA, and relationships that are never allowed',
            'The result: an early, honest report',
          ],
        },
      },
      { say: 'Officer Tran is new on a housing unit. Inmate Cole is polite, helpful, and tells her she is the only officer who treats people like humans.' },
      { say: 'Week two, he asks her to mail a birthday card for his daughter, outside the mail system. It seems kind. It is the first test.' },
      {
        say: 'A setup, sometimes called grooming, follows a pattern. Staff are trained to see it.',
        board: {
          title: 'How a setup works',
          lines: [
            'Watch: find staff who are new, lonely or kind',
            'Befriend: praise, small talk, shared complaints',
            'Test: a small favor outside the rules',
            'Hook: “You already broke a rule for me.”',
            'Demand: contraband, information, or more',
          ],
        },
      },
      { say: 'Once Tran mails the card outside the system, Cole holds a secret over her. The next request is a phone charger, then a phone, then drugs.' },
      {
        check: {
          ask: 'Cole asks Tran to mail a card outside the mail system. What should she do?',
          replies: ['Mail it; it is only a card', 'Decline kindly, explain the mail process, and report the request', 'Ignore him from now on', 'Mail it but read it first'],
          right: 1,
          why: 'Declining and pointing to the proper process is kind and safe. Reporting the request protects her: if it was a test, her supervisor now knows, and she cannot be hooked.',
        },
      },
      { say: 'Note what she does not do. She does not turn cold or cruel. Respect for people in custody is part of the job. Favors outside the rules are not.' },
      {
        say: 'Some lines are written into law. The Prison Rape Elimination Act, PREA, passed in 2003, sets national standards.',
        board: {
          title: 'Lines that are never crossed',
          lines: [
            'PREA (2003): zero tolerance for sexual abuse in custody',
            'Sexual contact by staff with a person in custody is a crime',
            'in every state; consent is no defense',
            'No business deals, romance or gifts with those you supervise',
            'Report any allegation at once, through the PREA line',
          ],
        },
      },
      { say: 'Consent is no defense because the power is all on one side. Someone who controls your food, your cell and your release cannot be truly refused.' },
      { say: 'Probation and parole have the same rule in another form: no romance, no business, no favors with the people on your caseload, or their families.' },
      { say: 'Some of the best officers are trapped this way because they are kind. Kindness is not the problem. Secrecy is.' },
      {
        lab: {
          title: 'Spot the steps of a setup',
          at: 0,
          intro: 'Come to the demonstration table. Five cards, from a real-style log of Tran’s first month. Name the step on each.',
          steps: [
            {
              do: 'Read card one',
              ask: '“Cole asks other inmates which officers are new and which ones are soft.” Which step is this?',
              replies: ['Watch', 'Test', 'Demand'],
              right: 0,
              why: 'Picking a target comes first. New staff are chosen because they do not yet know the patterns.',
            },
            {
              do: 'Read card two',
              ask: '“Cole says, ‘The other officers are cruel. You’re different.’” Which step?',
              replies: ['Befriend', 'Hook', 'Demand'],
              right: 0,
              why: 'Praise and a shared enemy build a bond. It feels like rapport. It is the setup’s second step.',
            },
            {
              do: 'Read card three',
              ask: '“Cole says, ‘You mailed my card. You want the captain to hear about that?’” Which step?',
              replies: ['Test', 'Hook', 'Befriend'],
              right: 1,
              why: 'The earlier favor is now used as leverage. Once the secret exists, he owns part of her.',
            },
            {
              do: 'Find the way out',
              ask: 'Tran has already mailed the card. What is her best move now?',
              replies: ['Do what he asks to keep it quiet', 'Report everything to her supervisor today, the card included', 'Transfer and say nothing'],
              right: 1,
              why: 'Coming forward early, even about her own mistake, breaks the hook. A small policy slip told honestly can be handled; a cover-up becomes a crime.',
            },
          ],
          record: 'In your own words: at which step would you have noticed what was happening?',
          after: 'The setup works only in secret. Telling your supervisor early is how you take its power away.',
        },
      },
      { pause: PAUSE },
      {
        say: 'The tools on the job are plain ones. Know where each is before you need it.',
        board: {
          title: 'The tools behind the walls',
          lines: [
            'Post orders: the written rules for your unit',
            'The incident report form',
            'The PREA reporting line, for staff and inmates',
            'Your chain of command, and when to go around it',
          ],
        },
      },
      { say: 'The result is told in an incident report, the same day. It records the request, what you said and what you did, without judging the inmate.' },
      {
        code: {
          title: 'Tran’s incident report',
          kind: 'write',
          prompt: 'Write Tran’s report of Cole’s first request, five to ten sentences, first person: the date and time, what he asked in his words, what she said and did, and who she told.',
          starter: 'Cole is a manipulator who tried to play me.',
          tests: [
            { name: 'Five to ten sentences', sentences: [5, 10] },
            { name: 'Written in the first person', uses: '\\bI\\b' },
            { name: 'Gives a date or time with a number', uses: '\\d' },
            { name: 'Quotes his words', uses: '[“"][^”"]+[”"]' },
            { name: 'Says who she told', uses: '\\b(sergeant|supervisor|lieutenant|captain|notified|told)\\b', flags: 'i' },
            { name: 'No labels', lacks: '\\b(manipulator|manipulative|con|liar|creep|play me)\\b', flags: 'i' },
          ],
          hints: [
            'Start with when and where: “On May 2 at 14:30, on Unit 3B, …”',
            'Put his request in quotation marks, word for word as best you recall.',
            'Say what you answered and that you told your sergeant, with the time.',
          ],
          solution: 'On May 2 at 14:30, I was on duty on Unit 3B. Inmate Cole, number 22-1187, came to the officer station. He said, “Can you mail this card for my daughter? The mailroom is too slow.” I told him I could not take mail outside the mail system and explained how to send it through the mailroom. I did not take the card. At 14:50 I told Sergeant Ortiz about the request.',
          review: 'Look for the date, time and place, his words quoted, her answer and action, and the supervisor notified, with no labels about the inmate.',
          after: 'Plain, prompt and complete. If Cole tries again, there is a record that she said no from the start.',
        },
      },
      {
        check: {
          ask: 'An officer says, “The inmate wanted it too, so it was consensual.” Under the law, what is true?',
          replies: ['Consent makes it legal', 'It is a crime; consent is no defense in custody', 'Only a policy matter', 'Legal if both are adults'],
          right: 1,
          why: 'Every state makes staff sexual contact with a person in custody a crime, and PREA sets zero tolerance. The power imbalance makes real consent impossible.',
        },
      },
      {
        explain: {
          ask: 'Explain why a small favor for a person in custody is dangerous for the officer.',
          look: ['secret', 'leverage', 'test', 'report', 'rule'],
          model: 'A small favor outside the rules creates a secret the inmate can hold over the officer. It is often a test, and once the officer has broken one rule, the inmate can use it as leverage to demand more.',
        },
      },
    ],
    recap: [
      'A setup runs watch, befriend, test, hook and demand. The first favor is the test.',
      'Decline kindly, point to the proper process and report the request the same day.',
      'PREA means zero tolerance. Staff sexual contact with a person in custody is a crime in every state; consent is no defense.',
      'Coming forward early, even about your own slip, breaks the hook. A cover-up turns a mistake into a crime.',
    ],
    words: [
      { term: 'setup', means: 'a pattern by which a person in custody draws staff into breaking rules' },
      { term: 'PREA', means: 'the Prison Rape Elimination Act of 2003, setting zero tolerance for sexual abuse in custody' },
      { term: 'contraband', means: 'any item not allowed in a jail or prison, like phones, drugs or weapons' },
      { term: 'dual relationship', means: 'a personal, business or romantic tie with someone you supervise' },
      { term: 'post orders', means: 'the written duties and rules for a particular post or unit' },
    ],
    homework: {
      deed: 'Read your state’s PREA or staff misconduct page and list three rules',
      how: 'Find your state department of corrections website and its PREA page. Read it and write: how a person in custody or a family member reports abuse, what staff must do on hearing an allegation, and one rule about staff conduct. Twenty minutes.',
      link: 'https://www.prearesourcecenter.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'cj303-12',
    title: 'On the job: a dispatcher’s hard night',
    minutes: 13,
    goals: [
      'Recognize acute stress and fatigue in a coworker on shift',
      'Use peer support, an EAP and a supervisor’s check-in the right way',
      'Write a calm, private check-in and a factual handoff note',
    ],
    steps: [
      {
        say: 'Our last case is on the other end of the radio. A 911 dispatcher takes the call that every dispatcher dreads. Then the next call comes in.',
        board: {
          title: 'CJ 303 · Lesson 12: A dispatcher’s hard night',
          lines: [
            'The case: Jess, 911, a child not breathing',
            'Signs of acute stress and fatigue',
            'What helps: peer support, EAP, time',
            'The result: a check-in and a handoff note',
          ],
        },
      },
      { say: 'At 02:10 Jess talks a father through CPR on his infant for nine minutes until medics arrive. The baby does not survive. Her shift ends at 06:00.' },
      { say: 'Dispatchers hear the worst moments of people’s lives and rarely learn how they end. That is a heavy, steady form of secondary trauma.' },
      {
        say: 'You are her shift supervisor. What do you watch for?',
        board: {
          title: 'Signs of acute stress on shift',
          lines: [
            'Shaking, a racing heart, tears or numbness',
            'Mistakes on routine tasks; missing radio traffic',
            'Replaying the call; “I should have …”',
            'Pulling away, or joking too hard',
          ],
        },
      },
      { say: 'These are normal reactions to an abnormal event. They are not weakness. Most people recover, and support in the first days helps.' },
      { say: 'Watch longer than one night, too. If the signs last more than a few weeks or get worse, that is the time for a counselor, not only a friend.' },
      {
        check: {
          ask: 'Right after the call, Jess’s hands are shaking. What is the best first step for her supervisor?',
          replies: ['Tell her to push through until 06:00', 'Relieve her from the console for a break and check in privately', 'Send a group email about the call', 'Ask her to write a full statement now'],
          right: 1,
          why: 'A short break off the console and a private, calm check-in is the first step. It protects her and the callers who depend on her next.',
        },
      },
      {
        say: 'What helps, from the research.',
        board: {
          title: 'What helps after a critical call',
          lines: [
            'Safety and calm: a break, water, a quiet room',
            'Connection: a trained peer, a trusted coworker',
            'Practical help: cover the shift, a ride home',
            'Offer, don’t force: a forced one-time debrief can harm',
            'Follow up in the next days; offer the EAP',
          ],
        },
      },
      { say: 'This is psychological first aid. Note the warning: studies found that forcing everyone through one debriefing session does not help and may harm.' },
      { say: 'Peer support is voluntary and confidential within limits set by policy and state law. Check what yours covers before you promise secrecy.' },
      {
        say: 'Now fatigue. Long shifts and overtime are common in dispatch, and tired people make mistakes. One well-known study measured it.',
        board: {
          title: 'Fatigue is impairment',
          lines: [
            '17 hours awake: about like a 0.05 blood alcohol level',
            '24 hours awake: about like 0.10, over the driving limit',
            'Tired staff miss calls and drive home drowsy',
            'Plan rest, rides and limits on overtime',
          ],
        },
      },
      { say: 'In 1997 researchers found that 17 hours awake impairs performance about as much as a 0.05 blood alcohol level, and 24 hours about as much as 0.10.' },
      {
        solve: {
          title: 'Hours awake',
          prompt: 'Jess woke at 05:30 yesterday for a day of errands, then started her overnight shift at 18:00. Her shift ends at 03:30 if you send her home early. How many hours will she have been awake at 03:30?',
          answer: 22,
          unit: 'hours',
          hints: ['From 05:30 to midnight is 18.5 hours.', 'Then add the 3.5 hours from midnight to 03:30.'],
          solution: 'From 05:30 to 24:00 is 18.5 hours. From 00:00 to 03:30 is 3.5 hours. 18.5 + 3.5 = 22 hours awake, past the level the 1997 study tied to a 0.05 blood alcohol level.',
          after: 'Twenty-two hours. That is a reason to arrange a ride home, not a judgment of her.',
        },
      },
      { pause: PAUSE },
      { say: 'The result is told twice. A private message to Jess, warm and short. And a factual note for the next supervisor, with nothing private in it.' },
      {
        code: {
          title: 'A check-in and a handoff note',
          kind: 'write',
          prompt: 'Write two short paragraphs. First, a private message to Jess: what you noticed, what support is there and when you will check in. Second, a handoff note for the day supervisor: coverage and follow-up, with no details of her feelings.',
          starter: 'Jess had a bad call and lost it.',
          tests: [
            { name: 'Two paragraphs (a blank line between)', paragraphs: [2, 2] },
            { name: 'Five to twelve sentences', sentences: [5, 12] },
            { name: 'Names a support (peer support, EAP or counselor)', uses: '\\b(peer support|EAP|counselor|counseling|988)\\b', flags: 'i' },
            { name: 'Says when you will check in again', uses: '\\b(tomorrow|tonight|later|next shift|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|check in)\\b', flags: 'i' },
            { name: 'No harsh labels', lacks: '\\b(lost it|weak|crazy|snapped|broke down)\\b', flags: 'i' },
          ],
          hints: [
            'Paragraph one, to Jess: “You did everything right on that call. …”',
            'Name the support and when you will check in: “The EAP number is … I will call you tomorrow afternoon.”',
            'Paragraph two, for the next supervisor: who covered her console, that follow-up is offered. Leave out how she felt.',
          ],
          solution: 'Jess, you did everything right on that call, and you stayed with that father the whole time. I have covered the rest of your shift, and Sam will drive you home. Peer support and our EAP are both there for you, and you can call 988 at any hour. I will check in with you tomorrow afternoon.\n\nHandoff: At 02:10 Dispatcher Jess Moreno handled a cardiac arrest call involving an infant. I relieved her from the console at 02:30 and Dispatcher Kim covered it. She went home at 03:30 with a ride. Peer support has been offered. Please confirm her next shift with her before scheduling.',
          review: 'Look for warmth and specific support in the first paragraph, and only facts, coverage and follow-up in the second, with nothing private.',
          after: 'Kind to her, plain for the next shift, and nothing in the handoff she would mind reading herself.',
        },
      },
      {
        check: {
          ask: 'Which belongs in the handoff note for the next supervisor?',
          replies: ['“She cried for twenty minutes.”', '“She was relieved at 02:30; peer support was offered.”', '“She is probably not cut out for this.”', '“Her marriage is struggling.”'],
          right: 1,
          why: 'The next supervisor needs facts about coverage and follow-up. Her private reactions and guesses about her fitness are not his business and can harm her.',
        },
      },
      {
        note: {
          prompt: 'Who would you want to check on you after a terrible day at work? Write their name and what you would want them to say.',
          example: 'My older sister. I would want her to say, “You don’t have to talk, but I’m coming over with food.”',
        },
      },
    ],
    recap: [
      'Shaking, mistakes, replaying and pulling away are normal reactions to a critical call. Relieve, check in, follow up.',
      'Psychological first aid: safety, connection and practical help. Offer support; a forced one-time debrief can harm.',
      'Twenty-four hours awake impairs about as much as a 0.10 blood alcohol level. Plan rides and rest.',
      'Tell it twice: a warm private check-in, and a handoff note with facts and nothing private.',
    ],
    words: [
      { term: 'telecommunicator', means: 'the professional title for a 911 call-taker and dispatcher' },
      { term: 'psychological first aid', means: 'early, practical support after a crisis: safety, calm, connection and help' },
      { term: 'peer support', means: 'trained coworkers who offer confidential, voluntary support' },
      { term: 'handoff note', means: 'a written summary passed to the next shift so nothing is lost' },
      { term: 'fatigue impairment', means: 'slower reactions and more mistakes from too little sleep or too many hours awake' },
    ],
    homework: {
      deed: 'Write a check-in message to someone who had a hard week, and send it',
      how: 'Think of a friend, relative or coworker who had a hard week. Write a short, warm message: what you noticed, that you care and one practical offer. Send it. Save a copy and any reply. If you are worried someone is in danger, they or you can call or text 988 in the U.S. Fifteen minutes.',
    },
  },
  // ═════════════════════════════════════════════════ Unit 4 · Your Project
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'cj303-13',
    title: 'Project: plan your ethics-in-practice portfolio',
    minutes: 12,
    goals: [
      'Choose a public court hearing to watch and a real case to analyze',
      'Plan the three parts of the portfolio and when you will do each',
      'Set the ground rules: privacy, the court’s rules and honest sources',
    ],
    steps: [
      {
        say: 'Unit four is one project, carried through four lessons. You will build a small portfolio that shows how you think and write as a justice professional.',
        board: {
          title: 'CJ 303 · Lesson 13: Plan it',
          lines: [
            'Part 1: a court-watch report, facts only',
            'Part 2: a case analysis with the five-step model',
            'Part 3: your own code of professional conduct',
            'Four sittings: plan, do, check, finish and show',
          ],
        },
      },
      { say: 'Part one. You watch a real public court hearing for at least an hour, take notes, and write a report of what you saw, as you learned in lesson three.' },
      { say: 'Most U.S. criminal courtrooms are open to the public. Many courts also stream hearings online. Either way counts.' },
      { say: 'A busy calendar, like arraignments or a misdemeanor docket, is a good choice. In one hour you see many short cases and many decisions.' },
      {
        say: 'Know the court’s rules before you go.',
        board: {
          title: 'Watching court: the rules',
          lines: [
            'Check the court’s website for its rules on phones',
            'Never record or photograph unless the court allows it',
            'Juvenile and family hearings are often closed',
            'Dress neatly, arrive early, sit quietly',
            'Stand when the judge enters; whisper to no one',
          ],
        },
      },
      { say: 'Part two. You pick one real, published case about ethics in justice work, and run it through the five-step model from lesson five.' },
      {
        say: 'Use a solid source, not a rumor. Good ones are public and free.',
        board: {
          title: 'Good sources for the case',
          lines: [
            'A court opinion, from a free site like CourtListener',
            'An inspector general or auditor’s report',
            'A Justice Department investigation report',
            'A news story from an outlet that names its sources',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best source for your case analysis?',
          replies: ['A viral video with no context', 'A comment thread about an officer', 'A published inspector general report on the case', 'A friend’s account of what he heard'],
          right: 2,
          why: 'An inspector general report is public, investigated and cites its evidence. The others are rumors or fragments you cannot check.',
        },
      },
      { say: 'Part three. You write your own code of professional conduct: eight to twelve short commitments you would hold yourself to, in any job.' },
      { say: 'It draws on everything: honesty in records, gifts, bias, speaking up, boundaries, social media, wellness. It must be yours, in your words.' },
      { say: 'Why these three? Together they show an employer what this class is about: you can watch carefully, judge fairly and hold yourself to a standard.' },
      {
        say: 'Ground rules. In your writing, use roles, not the names of victims, witnesses or anyone under 18. Report only what you saw or read.',
        board: {
          title: 'Ground rules for the project',
          lines: [
            'Roles, not names, for private people',
            'Never name a minor or a victim',
            'Only what you saw, heard or read in the source',
            'Cite your sources so anyone can check',
          ],
        },
      },
      {
        lab: {
          title: 'Choose your hearing and your case',
          at: 2,
          intro: 'Come to the ballot table. Professor’s rule: three choices for each part, and you vote on them like a committee.',
          steps: [
            {
              do: 'Lay out three hearings',
              see: 'Cards: a traffic court docket on Monday morning; a misdemeanor arraignment calendar online on Wednesday; a felony jury trial downtown next week.',
            },
            {
              do: 'Vote on the hearing',
              ask: 'You have one free afternoon and no car this week. Which is the best choice?',
              replies: ['The felony trial downtown', 'The arraignment calendar streamed online', 'Skip it this week'],
              right: 1,
              why: 'The best plan is the one you will actually do. A streamed public calendar shows real hearings, rights and decisions, and fits your week.',
            },
            {
              do: 'Lay out three cases',
              see: 'Cards: a court opinion on a Brady violation; a city inspector general report on overtime fraud; an anonymous post claiming a cover-up.',
            },
            {
              do: 'Vote on the case',
              ask: 'Which case can you analyze with the five-step model most honestly?',
              replies: ['The anonymous post', 'Either the opinion or the inspector general report', 'None of them'],
              right: 1,
              why: 'Both are public records with facts you can cite. The anonymous post has nothing you can verify.',
            },
          ],
          record: 'Write your choices: which hearing, which case and where you found it.',
          after: 'Choices made in the open, with reasons. That is how a committee, and a good professional, decides.',
        },
      },
      { pause: PAUSE },
      { say: 'Last, the plan itself. Write it down with dates. A plan on paper is a promise you can check yourself against later.' },
      { say: 'Name one person you will show it to at the end: a teacher, a mentor, someone who works in justice. Knowing they will read it raises your game.' },
      {
        code: {
          title: 'Your project plan',
          kind: 'write',
          prompt: 'Write your plan in five to eight sentences: the hearing you will watch and when, the case and its source, when you will write your code of conduct, and when you will check and finish the portfolio.',
          starter: 'I will do the project sometime.',
          tests: [
            { name: 'Five to eight sentences', sentences: [5, 8] },
            { name: 'Names the hearing or court', uses: '\\b(court|hearing|trial|arraignment|docket|calendar)\\b', flags: 'i' },
            { name: 'Names a source for the case', uses: '\\b(opinion|report|inspector general|article|CourtListener)\\b', flags: 'i' },
            { name: 'Mentions the code of conduct', uses: '\\bcode\\b', flags: 'i' },
            { name: 'Gives days or dates', count: '\\b(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|January|February|March|April|May|June|July|August|September|October|November|December)\\b', min: 2 },
          ],
          hints: [
            'One sentence for each part, with a day for each.',
            'Name the source: “the city inspector general’s report on overtime, from its website.”',
            'End with when you will check your work and when you will show it.',
          ],
          solution: 'On Wednesday afternoon I will watch the misdemeanor arraignment calendar that my county court streams online. For my case, I will analyze the city inspector general report on overtime fraud, from its public website. On Thursday I will run that case through the five-step model. On Saturday I will write my code of conduct. On Sunday I will check all three parts and fix what is weak. By the next Wednesday I will show the finished portfolio to my cousin, who works as a paralegal.',
          review: 'Look for a real hearing, a real public source, the code of conduct, a day for each step and a person to show it to.',
          after: 'That is a plan you can hold yourself to. Put the dates in your calendar today.',
        },
      },
      {
        check: {
          ask: 'In your court-watch report, the victim’s name was said aloud in court. What do you write?',
          replies: ['Her full name, since it was public', '“The victim,” with no name', 'Her initials and street', 'Her name, but only once'],
          right: 1,
          why: 'Even when a name is said in open court, your project gains nothing from it and the person can be hurt. Use roles for private people, and never name a minor or a victim.',
        },
      },
      {
        note: {
          prompt: 'Write the three choices you made: your hearing, your case and its source, and one person you will show the finished portfolio to.',
          example: 'Arraignments streamed Wednesday; the city IG overtime report; my aunt, who was a court clerk.',
        },
      },
    ],
    recap: [
      'The portfolio has three parts: a court-watch report, a case analysis and your own code of conduct.',
      'Follow the court’s rules: no recording unless allowed, quiet, neat and early. Online public hearings count.',
      'Use public, checkable sources: court opinions, inspector general reports, careful news. Cite them.',
      'Use roles, not names, for private people, and never name a minor or a victim.',
    ],
    words: [
      { term: 'court watch', means: 'observing public court hearings to learn and report on how they work' },
      { term: 'arraignment', means: 'a first court hearing where charges are read and a plea is entered' },
      { term: 'inspector general', means: 'an independent office that investigates waste, fraud and misconduct in government' },
      { term: 'court opinion', means: 'a judge’s written decision explaining a ruling' },
      { term: 'portfolio', means: 'a collection of your own work that shows what you can do' },
    ],
    homework: {
      deed: 'Write your portfolio plan and put the dates in your calendar',
      how: '1. Find your county court’s website and check its rules for visitors and any livestream.\n2. Pick a hearing to watch and a day.\n3. Find your case: a court opinion on CourtListener, or an inspector general report, and save the link.\n4. Write the plan with a date for each part, and put the dates in your calendar. Twenty minutes.',
      link: 'https://www.courtlistener.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'cj303-14',
    title: 'Project: watch the court and work the case',
    minutes: 13,
    goals: [
      'Take facts-only notes at a public hearing',
      'Turn those notes into a short court-watch report',
      'Run your published case through the five-step model',
    ],
    steps: [
      {
        say: 'Today you do the work. Two jobs: watch the court and write it up, then take your case apart with the five-step model.',
        board: {
          title: 'CJ 303 · Lesson 14: Do it',
          lines: [
            'At the hearing: notes, facts only',
            'The court-watch report',
            'The case analysis, step by step',
            'Draft now, polish next time',
          ],
        },
      },
      {
        say: 'At the hearing, your notebook is your report’s first draft. Write what you see and hear, with times.',
        board: {
          title: 'What to note in court',
          lines: [
            'The time each case is called',
            'Who speaks: judge, prosecutor, defense, defendant',
            'What is decided: plea, bail, a date, a ruling',
            'Exact words that matter, in quotation marks',
            'Your questions, kept apart from your facts',
          ],
        },
      },
      { say: 'Keep two columns. Facts on the left. Your questions and reactions on the right. Never let the right column leak into the left.' },
      { say: 'Sit where you can hear. Courtrooms echo and microphones are weak. If you cannot make out a word, write “inaudible,” not your best guess.' },
      { say: 'You will hear words you do not know: continuance, bond, plea in abeyance. Note them and look them up after. Do not guess in your report.' },
      {
        check: {
          ask: 'Which note belongs in the facts column?',
          replies: ['“The judge seemed annoyed.”', '“10:42, case 3: bail set at $2,500; next date in two weeks.”', '“The defendant looked guilty.”', '“The lawyer was lazy.”'],
          right: 1,
          why: 'It records a time, what was decided and the numbers. The others are impressions or judgments that belong, if anywhere, in the other column.',
        },
      },
      { say: 'Watch for ethics in action, too. Did the judge explain rights clearly? Did anyone go without a lawyer? Note what you saw, not what you assume.' },
      { say: 'After the hearing, write the report the same day, while it is fresh. You learned why in lesson three: memory fades faster than you think.' },
      {
        say: 'The court-watch report has four short parts.',
        board: {
          title: 'The court-watch report',
          lines: [
            'Where, when, which court and how you watched',
            'Three to five cases, each in two or three facts',
            'One thing that showed ethics or professionalism',
            'One question it left you with',
          ],
        },
      },
      {
        code: {
          title: 'One case from the hearing',
          kind: 'write',
          prompt: 'Write the paragraph of your court-watch report for one case: the time it was called, who spoke, what was decided, one exact quote. Use roles, not names. Five to nine sentences.',
          starter: 'The judge was mean to the defendant, who seemed nervous and probably guilty.',
          tests: [
            { name: 'Five to nine sentences', sentences: [5, 9] },
            { name: 'Gives a time', uses: '\\d{1,2}:\\d{2}' },
            { name: 'Names the roles', count: '\\b(judge|prosecutor|defense|defendant|attorney|lawyer|clerk)\\b', min: 3, flags: 'i' },
            { name: 'Quotes exact words', uses: '[“"][^”"]+[”"]' },
            { name: 'No judgments or guesses', lacks: '\\b(mean|nervous|guilty|lazy|seemed|probably|obviously)\\b', flags: 'i' },
          ],
          hints: [
            'Begin: “At 10:42 the clerk called the third case.”',
            'Say who spoke and what they asked for, then what the judge decided.',
            'Use “the defendant,” not a name, and quote one line the judge said.',
          ],
          solution: 'At 10:42 the clerk called the third case on the arraignment calendar. The defendant stood with a public defender. The judge read the charge of driving with a suspended license and asked if he understood it. He answered, “Yes, Your Honor.” The prosecutor asked for no bail, and the defense agreed. The judge released him on his own recognizance and set the next hearing for March 18.',
          review: 'Look for a time, the roles named instead of private names, what was asked and decided, an exact quote and no guesses about anyone’s feelings or guilt.',
          after: 'A stranger could check every sentence against the court’s own record. That is the standard.',
        },
      },
      { pause: PAUSE },
      { say: 'Now the case analysis. Take your published case and walk it through the five steps, in writing, citing the source as you go.' },
      {
        say: 'Here is the frame.',
        board: {
          title: 'The case analysis',
          lines: [
            'Facts: what the source says happened (cite it)',
            'People: who was affected, and how',
            'Options: what the person could have done instead',
            'Tests: rules, three lenses, front page',
            'Lesson: what you would do, and what should change',
          ],
        },
      },
      { say: 'Step three is the heart of it. Name at least three things the person could have done at the moment of choice, including the right one.' },
      { say: 'Be fair to the people in it. Judge the choice, not the whole person. Say what the source proves and what it only claims.' },
      { say: 'End with the lesson: what you would have done, and one change in policy, training or supervision that would make the wrong choice less likely.' },
      {
        lab: {
          title: 'Test your analysis at the lectern',
          at: 1,
          intro: 'Bring your draft to the lectern. Odalys reads one paragraph and asks the questions a skeptical reader would.',
          steps: [
            {
              do: 'Read her your facts paragraph',
              see: 'Odalys: “You wrote that the officer ‘stole’ the overtime. Does your report say stole, or does it say billed hours not worked?”',
            },
            {
              do: 'Check the source’s words',
              ask: 'The report says “billed hours not supported by any record.” What do you write?',
              replies: ['“He stole the money.”', '“The report found he billed hours not supported by any record.”', '“He was obviously a thief.”'],
              right: 1,
              why: 'Report what the source found, in its terms. Whether it was theft is for a court. Overstating the source weakens the analysis.',
            },
            {
              do: 'Show her your options',
              ask: 'She asks, “What could he have done instead?” Which is a real third option?',
              replies: ['“Steal less.”', '“Asked his supervisor how to log the extra hours he thought he was owed.”', '“Not get caught.”'],
              right: 1,
              why: 'A real option is a proper channel available at the moment of choice. The others just restate the wrong act.',
            },
          ],
          record: 'Write the one change Odalys’s questions made to your draft.',
          after: 'A skeptical reader is a gift. Every question she asked is one a supervisor or a court would ask.',
        },
      },
      {
        check: {
          ask: 'Your source says an officer “was alleged to have” falsified a report. What should your analysis say?',
          replies: ['That he falsified it', 'That he was alleged to, and whether it was later proven', 'Nothing about it', 'That he was framed'],
          right: 1,
          why: 'An allegation is not a finding. Say what the source says, in its words, and whether a later finding confirmed it. Fairness applies to the accused too.',
        },
      },
      {
        explain: {
          ask: 'Explain why you keep your facts and your reactions in separate columns when you watch court.',
          look: ['facts', 'reaction', 'opinion', 'check', 'report'],
          model: 'Facts are what anyone could check: times, words, decisions. Reactions are mine. Keeping them apart stops my opinions from slipping into the report as if they were facts.',
        },
      },
    ],
    recap: [
      'In court, take two columns: facts with times on the left, your questions and reactions on the right.',
      'The court-watch report covers where and when, three to five cases, one example of ethics in action and one question.',
      'The case analysis follows the five steps and cites its source, with at least three real options.',
      'Judge the choice, not the whole person, and never turn an allegation into a finding.',
    ],
    words: [
      { term: 'continuance', means: 'a court’s order moving a hearing to a later date' },
      { term: 'own recognizance', means: 'release without bail, on a promise to come back to court' },
      { term: 'public defender', means: 'a government-paid lawyer for people who cannot afford one' },
      { term: 'allegation', means: 'a claim that something happened, not yet proven' },
      { term: 'finding', means: 'a conclusion reached by an investigation or court after weighing the evidence' },
    ],
    homework: {
      deed: 'Watch one public court hearing and draft your two reports',
      how: 'Watch at least one hour of a public hearing, in person or by the court’s own livestream, following its rules. Take two-column notes. Then draft the court-watch report (three to five cases) and the five-step case analysis of your chosen case. Drafts are fine. Forty-five minutes.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'cj303-15',
    title: 'Project: check and improve your work',
    minutes: 13,
    goals: [
      'Audit your two reports against a checklist and their sources',
      'Answer the strongest argument against your own conclusion',
      'Draft your personal code of professional conduct',
    ],
    steps: [
      {
        say: 'Today you check your own work as a supervisor, a defense lawyer and an inspector general would. Then you write your code.',
        board: {
          title: 'CJ 303 · Lesson 15: Check and improve',
          lines: [
            'Audit the court-watch report',
            'Audit the case analysis against its source',
            'Argue the other side',
            'Draft your code of conduct',
          ],
        },
      },
      {
        say: 'Start with the court-watch report. Run the checklist from lesson seven, with two lines added for this project.',
        board: {
          title: 'Audit: the court-watch report',
          lines: [
            'Every sentence a fact you saw or heard?',
            'Times, roles and decisions all there?',
            'Active voice; no jargon left unexplained?',
            'No private names, no minors, no victims named?',
            'Anything you could not hear marked as such?',
          ],
        },
      },
      { say: 'Go sentence by sentence. Put a check by each one you could prove from your notes. Rewrite or cut every sentence without a check.' },
      { say: 'Then look for a sneaky kind of opinion: adjectives. “A long wait,” “a harsh sentence.” Replace them with numbers or the exact words.' },
      { say: 'Read it aloud, too. Your ear catches the long, tangled sentence your eye skips over. Split every sentence you run out of breath in.' },
      {
        check: {
          ask: 'Your report says, “The defendant waited a long time for his case.” How do you fix it?',
          replies: ['Leave it; it is true', '“He waited from 9:05 until his case was called at 11:20.”', '“He waited forever.”', '“The court was slow and unfair.”'],
          right: 1,
          why: 'Numbers replace an impression with a fact. A reader can then decide whether that wait was long, and you have not slipped in a judgment.',
        },
      },
      { say: 'Now the case analysis. Open your source beside it. Every fact in your analysis should match the source, in its words, with the page or section.' },
      { say: 'Check that you kept allegations and findings apart, and that you named at least three real options at the moment of choice.' },
      { say: 'Check your citations too. A reader should be able to find every fact you used: the title of the source, who published it, the date and the link.' },
      {
        say: 'Then the bias check, the one from lesson two, turned on yourself.',
        board: {
          title: 'Check your own bias',
          lines: [
            'Would I judge this the same if the person were different?',
            'Did I pick facts that fit my view and skip the rest?',
            'Have I named the strongest point on the other side?',
            'Would the person in the case call my account fair?',
          ],
        },
      },
      { say: 'In this chamber everyone argues the side they dislike. So will you. The best conclusion is one that has met its strongest objection and still stands.' },
      {
        lab: {
          title: 'Argue the other side',
          at: 1,
          intro: 'To the lectern. You give your conclusion in one sentence. Odalys gives the strongest case against it. Then you answer.',
          steps: [
            {
              do: 'State your conclusion',
              see: 'You: “The officer should have asked his supervisor how to log the hours, and the agency should audit overtime monthly.”',
            },
            {
              do: 'Hear the other side',
              see: 'Odalys: “The agency was short-staffed and supervisors signed sheets without reading them. Isn’t the system more to blame than he is?”',
            },
            {
              do: 'Choose your answer',
              ask: 'Which reply takes the objection seriously and still holds your view?',
              replies: ['“That doesn’t matter at all.”', '“You’re right; he did nothing wrong.”', '“The system made it easy, so I call for audits. He still chose to bill it.”'],
              right: 2,
              why: 'It grants what is true in the objection and folds it into the conclusion. Waving it away looks biased; giving up ignores the facts.',
            },
            {
              do: 'Add it to your analysis',
              see: 'You add one paragraph: the strongest objection, what is true in it, and why your conclusion still stands, with a change it suggests.',
            },
          ],
          record: 'Write the strongest objection to your own conclusion, in one sentence, and your answer to it.',
          after: 'An analysis that names its strongest objection is far more convincing than one that pretends there is none.',
        },
      },
      { pause: PAUSE },
      { say: 'Now part three: your code of conduct. Eight to twelve lines, each a promise in the first person, specific enough that you could break it.' },
      { say: 'Write it from the lessons, one or two lines each: the oath, gifts, bias, speaking up, reports, the stand, force, posts, boundaries and your health.' },
      {
        say: '“I will be ethical” cannot be broken, so it promises nothing. “I will pay for my own meals” can be. That is the test of a good line.',
        board: {
          title: 'A good code line',
          lines: [
            'First person: “I will …” or “I will not …”',
            'Specific enough that you could break it',
            'About an act, not a feeling',
            'Covers: records, gifts, bias, speaking up,',
            'boundaries, social media, wellness',
          ],
        },
      },
      {
        code: {
          title: 'Your code of conduct, first draft',
          kind: 'write',
          prompt: 'Draft your code: at least eight short lines, each beginning “I will”, each specific enough to break. Cover honesty in records, gifts, bias, speaking up, boundaries, social media and your own wellness.',
          starter: 'I will be a good and ethical person.',
          tests: [
            { name: 'At least eight “I will” lines', count: '\\bI will\\b', min: 8 },
            { name: 'Covers records or reports', uses: '\\b(report|reports|record|records)\\b', flags: 'i' },
            { name: 'Covers gifts', uses: '\\b(gift|gifts|meal|meals|discount|discounts|favor|favors)\\b', flags: 'i' },
            { name: 'Covers speaking up', uses: '\\b(report misconduct|speak up|step in|intervene)\\b', flags: 'i' },
            { name: 'Covers wellness', uses: '\\b(sleep|rest|counselor|988|exercise|help)\\b', flags: 'i' },
            { name: 'No empty lines like “be ethical” or “be good”', lacks: '\\bbe (ethical|good|a good person)\\b', flags: 'i' },
          ],
          hints: [
            'Turn each lesson into one promise: lesson three gives “I will write my report the same day.”',
            'Make it breakable: “I will pay for my own meals on duty,” not “I will avoid corruption.”',
            'End with yourself: a line on sleep, and one on asking for help.',
          ],
          solution: 'I will write my reports the same day, in plain facts, and never leave out what hurts me.\nI will correct a mistake in a supplement and never alter an original record.\nI will pay for my own meals and accept no gifts from anyone I serve.\nI will ask whether I would treat a different person the same way before I act.\nI will step in when a colleague crosses a line and report misconduct through the proper channel.\nI will decline every favor from a person in custody or on my caseload and report the request.\nI will post nothing from work and nothing that shows bias.\nI will sleep seven hours before a shift whenever I can, and talk to a counselor if I stop sleeping well.',
          review: 'Look for eight or more first-person promises, each concrete and breakable, covering records, gifts, bias, speaking up, boundaries, social media and wellness.',
          after: 'Every line there could be broken, which is exactly what makes each one worth keeping.',
        },
      },
      {
        check: {
          ask: 'Which line is the strongest for a code of conduct?',
          replies: ['“I will always be honest.”', '“I will write my reports the same day and never alter an original.”', '“I will try my best.”', '“I will be professional.”'],
          right: 1,
          why: 'It names an act you could fail to do, so you can check yourself against it. The others are too broad to break, and so too broad to guide you.',
        },
      },
      {
        note: {
          prompt: 'Which line of your code would be hardest for you to keep, and what would help you keep it?',
          example: 'Sleep before a shift. A fixed bedtime alarm and no phone in bed would help.',
        },
      },
    ],
    recap: [
      'Audit the court-watch report sentence by sentence; cut or rewrite any line you cannot prove from your notes.',
      'Check the case analysis against its source, keep allegations and findings apart and run the bias check on yourself.',
      'Name the strongest objection to your conclusion and answer it; that makes the analysis more convincing.',
      'A good code line is first person, specific and breakable, about an act and not a feeling.',
    ],
    words: [
      { term: 'self-audit', means: 'checking your own work against a standard before anyone else does' },
      { term: 'confirmation bias', means: 'noticing facts that fit what you already believe and missing the rest' },
      { term: 'counterargument', means: 'the strongest case against your own conclusion' },
      { term: 'code of conduct', means: 'a written set of commitments about how you will act' },
    ],
    homework: {
      deed: 'Audit your two reports and draft your code of conduct',
      how: 'Check the court-watch report line by line against your notes and the checklist. Check the case analysis against its source and add a paragraph answering the strongest objection. Write your code of conduct, eight to twelve lines. Ask one person to read one part and mark anything unclear. Forty minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'cj303-16',
    title: 'Project: finish, show it and what comes next',
    minutes: 13,
    goals: [
      'Assemble and present your portfolio in three minutes',
      'Name the project on a résumé and in an interview answer',
      'Choose your next step toward a career in justice',
    ],
    steps: [
      {
        say: 'Last sitting. You finish the portfolio, show it to someone, and learn how to talk about it when it counts.',
        board: {
          title: 'CJ 303 · Lesson 16: Finish and show',
          lines: [
            'Assemble the portfolio',
            'Present it in three minutes',
            'A résumé line and an interview answer',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Assemble it in one document or folder, in this order.',
        board: {
          title: 'The finished portfolio',
          lines: [
            'A cover page: your name, the date, one-line summary',
            '1  Court-watch report (one to two pages)',
            '2  Case analysis, with sources cited',
            '3  Your code of conduct (one page)',
            'Last: a short note on what you learned',
          ],
        },
      },
      { say: 'Save it as a PDF so it looks the same on any screen. Name the file plainly: your name, “ethics portfolio” and the year.' },
      { say: 'The note on what you learned is short: three things that surprised you, and one way you have changed how you write or decide.' },
      {
        say: 'Then show it. Three minutes, out loud, to the person you named in your plan. Here is a shape that works.',
        board: {
          title: 'A three-minute presentation',
          lines: [
            'What I did: watched court, analyzed a case, wrote a code',
            'One thing I saw in court that taught me something',
            'My case in two sentences, and my conclusion',
            'The line of my code that matters most to me',
            'Ask: “What would you add?”',
          ],
        },
      },
      {
        lab: {
          title: 'Rehearse at the lectern',
          at: 1,
          intro: 'Take the lectern. Odalys times you and plays your audience. Three minutes.',
          steps: [
            {
              do: 'Open with what you did',
              see: 'You give the three parts in one breath. Odalys nods. “Good. I know what I’m about to hear.”',
            },
            {
              do: 'Tell the court moment',
              ask: 'Which opening for the court moment is strongest?',
              replies: ['“Court was boring.”', '“At 10:42 the judge stopped to make sure a man with no lawyer understood his rights.”', '“The judge was nice.”'],
              right: 1,
              why: 'A specific moment, with a time and what happened, shows you watched carefully. General impressions tell your listener nothing.',
            },
            {
              do: 'Take a hard question',
              ask: 'Odalys asks, “Isn’t a code of conduct just words?” Best answer?',
              replies: ['“Yes, probably.”', '“Each line is specific enough to break, so I can check myself against it every week.”', '“Everyone has one.”'],
              right: 1,
              why: 'It answers the doubt with the design of the thing: breakable lines you can be held to. That is what separates a code from a slogan.',
            },
            {
              do: 'Check the clock',
              see: 'Odalys: “Two minutes fifty. Stop at the line that matters most to you, then ask your question.” You do, and she has a good one ready.',
            },
          ],
          record: 'Write the question your listener asked and how you answered it.',
          after: 'Three minutes, specific and honest. That is how you will sound in an interview.',
        },
      },
      { say: 'Now name it on a résumé. Put it under projects or coursework. Say what you did, with numbers, in plain words.' },
      {
        say: 'A résumé line, and an interview answer, look like this.',
        board: {
          title: 'Naming the project',
          lines: [
            'Ethics in Practice Portfolio, CJ 303:',
            'observed 3 hours of public criminal hearings;',
            'wrote a facts-only court report, a case analysis',
            'and a personal code of professional conduct',
            'Interview: situation, task, action, result',
          ],
        },
      },
      { say: 'Interviewers in justice almost always ask about ethics: “Tell me about a time you faced a hard choice.” Use the situation, task, action, result shape.' },
      { say: 'You can use the project itself: the task was to judge a real case fairly, the action was the five-step model and arguing the other side.' },
      {
        check: {
          ask: 'Which résumé line is strongest?',
          replies: ['“Learned about ethics.”', '“Observed 3 hours of public hearings; wrote a facts-only court report and case analysis.”', '“Very ethical person.”', '“Took a class.”'],
          right: 1,
          why: 'It names what you did, with a number and real products. An employer can ask to see them. The others are claims with nothing behind them.',
        },
      },
      {
        code: {
          title: 'Your résumé line and interview answer',
          kind: 'write',
          prompt: 'Write two paragraphs. First, your résumé line for the project, with a number. Second, a four-to-six sentence interview answer about a hard ethical choice, using situation, task, action and result.',
          starter: 'I did a project about ethics. It was good.',
          tests: [
            { name: 'Two paragraphs (a blank line between)', paragraphs: [2, 2] },
            { name: 'Gives a number', uses: '\\d' },
            { name: 'Names real products (report, analysis, code)', count: '\\b(report|analysis|code)\\b', min: 2, flags: 'i' },
            { name: 'Says what you did, in the first person', uses: '\\bI\\b' },
            { name: 'Tells the result', uses: '\\b(result|learned|now|since then|as a result)\\b', flags: 'i' },
          ],
          hints: [
            'Paragraph one: “Ethics in Practice Portfolio, CJ 303: observed 3 hours of …”',
            'Paragraph two can be about the project, or a real choice from work or school.',
            'Finish with the result and what you learned: “As a result, …”',
          ],
          solution: 'Ethics in Practice Portfolio, CJ 303: observed 3 hours of public criminal hearings and wrote a facts-only court report, a case analysis of a published inspector general report and a personal code of conduct.\n\nAt my part-time job, a coworker asked me to clock him in when he was running late. My task was to stay fair to him without breaking the time rules. I told him I could not clock him in, and I offered to cover his first task until he arrived. He arrived ten minutes late and told our manager himself. As a result, I learned that a kind third option is usually there if I look for it.',
          review: 'Look for a résumé line with a number and real products, and an interview answer with a clear situation, task, action and result in the first person.',
          after: 'Short, specific and true. That answer will serve you in more than one interview.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Last, what to learn next. Pick one step you can take this month.',
        board: {
          title: 'What comes next',
          lines: [
            'A citizen police academy or a ride-along, where offered',
            'Volunteer with a court-watch or victim-services group',
            'Intern with a public defender or prosecutor’s office',
            'Crisis intervention or de-escalation training',
            'Check your state’s training board for job rules',
          ],
        },
      },
      { say: 'Requirements for police, corrections and probation jobs differ by state and agency. Check your state’s officer standards board before you plan.' },
      {
        check: {
          ask: 'Where do you find the training and hiring rules for officers in your state?',
          replies: ['A TV crime drama', 'Your state’s officer standards and training board, often called POST', 'Any agency in another state', 'A social media forum'],
          right: 1,
          why: 'Each state sets its own standards for officers through a board, often called POST. Its website lists the requirements and approved academies.',
        },
      },
      { say: 'That is CJ 303. Honest records, clean hands, calm words on the stand and care for yourself last a career. Keep your code where you can see it.' },
      {
        explain: {
          ask: 'Explain which part of your portfolio best shows an employer you are ready for justice work, and why.',
          look: ['report', 'facts', 'code', 'fair', 'specific'],
          model: 'The court-watch report, because it shows I can watch carefully and write only facts, with times and roles, which is what every report on the job needs. The code shows I hold myself to specific standards.',
        },
      },
    ],
    recap: [
      'The portfolio: a cover page, the court-watch report, the case analysis with sources, your code and a note on what you learned.',
      'Present it in three minutes: what you did, one moment, your case, your key line and a question.',
      'On a résumé, name what you did with numbers. In interviews, answer with situation, task, action and result.',
      'Next: a citizen academy, court-watch or victim services, an internship, de-escalation training, and your state’s POST rules.',
    ],
    words: [
      { term: 'STAR method', means: 'answering an interview question by situation, task, action and result' },
      { term: 'POST', means: 'a state’s Peace Officer Standards and Training board, which sets officer requirements' },
      { term: 'citizen police academy', means: 'a free program some agencies run to show the public how they work' },
      { term: 'victim services', means: 'programs that support crime victims through the justice process' },
    ],
    homework: {
      deed: 'Finish your portfolio as a PDF and present it to one person',
      how: '1. Assemble the cover page, the three parts and your note on what you learned, and save it as a PDF.\n2. Present it in three minutes to the person you named, and ask what they would add.\n3. Add the résumé line to your résumé.\n4. Find your state’s POST board website and write down one next step with a date. Forty-five minutes.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A supervisor says, “It is legal, so it is fine.” Which statement about law and ethics is best?',
    replies: ['Whatever is legal is ethical', 'Ethics asks what you should do, and some legal acts are still wrong', 'Ethics only matters when no law exists', 'Ethics and law are the same thing'],
    right: 1,
    why: 'Law sets the minimum. Ethics asks what a good professional should do, so a lawful power can still be misused.',
  },
  {
    ask: 'An officer decides what to do by asking which choice causes the most good and least harm for everyone affected. Which lens is this?',
    replies: ['Duty', 'Character', 'Precedent', 'Consequences'],
    right: 3,
    why: 'Weighing outcomes for everyone is the consequences lens. Duty looks at rules and promises, character at what a person of integrity would do.',
  },
  {
    ask: 'A prosecutor finds a report that helps the defendant. Under Brady v. Maryland, what must she do?',
    replies: ['Disclose it, since it is material and favorable', 'Wait to see if the defense asks', 'Disclose it only if she thinks it is true', 'Give it to the judge only'],
    right: 0,
    why: 'Brady requires disclosure of material evidence favorable to the accused, whether or not the defense asks.',
  },
  {
    ask: 'A store owner offers every officer a free lunch each shift “to say thanks.” What is the main danger?',
    replies: ['It costs the owner money', 'Lunch breaks get longer', 'Officers will feel they owe him, and the public sees it as favoritism', 'There is no danger'],
    right: 2,
    why: 'Gratuities create a sense of obligation and the look of a payoff. Many agencies ban them for that reason.',
  },
  {
    ask: 'Which is an example of noble cause corruption?',
    replies: ['Planting evidence on a man you are sure is guilty', 'Accepting a bribe to ignore a crime', 'Taking a free coffee', 'Arriving late to a shift'],
    right: 0,
    why: 'Noble cause corruption means breaking the rules for a result you believe is good. It ruins cases and can convict an innocent person.',
  },
  {
    ask: 'Two drivers act in the same way, but only one is searched, and officers cannot name any behavior for it. What is the best next step?',
    replies: ['Nothing; it is discretion', 'Search both next time', 'Stop recording stops', 'Check whether the person, not the behavior, drove the choice, and review the pattern'],
    right: 3,
    why: 'When similar behavior gets different treatment, the person may be driving the decision. Checking facts and auditing patterns are the guards against bias.',
  },
  {
    ask: 'You see your partner about to strike a handcuffed man who is no threat. What does your duty ask?',
    replies: ['Wait until the shift ends and ask him about it', 'Step in to stop it, then report', 'Say nothing so you stay loyal', 'Write a report that leaves it out'],
    right: 1,
    why: 'A duty to intervene means acting in the moment, then reporting through proper channels. Silence protects the wrong person.',
  },
  {
    ask: 'Which sentence is a fact suited to a report?',
    replies: ['“He said, ‘I was home all night,’ and looked at the floor.”', '“He was clearly lying.”', '“He seemed dangerous.”', '“He is a known troublemaker.”'],
    right: 0,
    why: 'It records what was said and what was seen. The others are labels or conclusions with no observed facts behind them.',
  },
  {
    ask: 'On cross-examination you do not remember something the lawyer asks. What is the best answer?',
    replies: ['Guess to be helpful', 'Argue with the lawyer', 'Say “I don’t recall,” if that is the truth', 'Fill the gap with what usually happens'],
    right: 2,
    why: '“I don’t recall” is an honest answer. Guessing or filling gaps can be proved wrong and makes true testimony look doubtful.',
  },
  {
    ask: 'A colleague is withdrawn, drinking more and sleeping badly after a hard year. Which response helps the most?',
    replies: ['Tell him to tough it out', 'Spread the word so others can watch him', 'Wait for him to ask', 'Check in privately and point him to peer support or counseling'],
    right: 3,
    why: 'A private, caring check-in lowers the barrier to help. Shaming or broadcasting deepens isolation. In the U.S., 988 is there for any crisis.',
  },
  // ── units 2–4
  {
    ask: 'Using the five-step model, a clerk sees only two choices: break the rule or do nothing. Which step is she skipping?',
    replies: ['Getting the facts', 'Writing it down afterward', 'Listing at least three options, including a proper channel', 'Naming who is affected'],
    right: 2,
    why: 'Seeing only two choices is a false dilemma. Step three asks for at least three options, and the best is often a proper channel or a supervisor’s advice.',
  },
  {
    ask: 'An officer is found to have lied in an internal investigation. Under Giglio v. United States, what usually follows?',
    replies: ['Prosecutors must disclose it in his later cases, so he may rarely testify again', 'Nothing, since it was internal', 'Only a written warning in his file', 'He must retake the academy'],
    right: 0,
    why: 'Giglio requires disclosing evidence that impeaches a government witness. A proven lie follows an officer into every case, and many prosecutors stop calling him.',
  },
  {
    ask: 'Which sentence from a use-of-force report is written best?',
    replies: ['“The subject was taken to the ground.”', '“Force was applied to gain compliance.”', '“The subject became combative.”', '“He swung his fist at me, so I pulled him to the ground.”'],
    right: 3,
    why: 'Active, first-person words say who did what and why, so they can be checked against the video. The others hide the actor or use labels.',
  },
  {
    ask: 'Your notes say you arrived at 22:09, but the dispatch log says 22:11. What should your report do?',
    replies: ['Use 22:11 and throw out your notes', 'Give your time and note that the log shows 22:11', 'Average them to 22:10', 'Leave the time out'],
    right: 1,
    why: 'Clocks differ. Say what each source shows. Picking one quietly or averaging looks like adjusting the facts, and a defense lawyer will notice.',
  },
  {
    ask: 'On cross-examination you are asked whether you met with the prosecutor before trial. You did. What is the right answer?',
    replies: ['“Yes, we went over my report.”', '“No.”', '“I would rather not say.”', '“That is privileged.”'],
    right: 0,
    why: 'Preparing with the prosecutor is normal and proper. Denying it is a lie that is easy to prove; dodging it makes a jury suspect something worse.',
  },
  {
    ask: 'Under Graham v. Connor, how is an officer’s force during an arrest judged?',
    replies: ['By whether the suspect was later convicted', 'By the officer’s own fear alone', 'By objective reasonableness, from a reasonable officer on the scene', 'With the full hindsight of the jury'],
    right: 2,
    why: 'Graham set an objective test: the crime’s seriousness, any immediate threat, and resistance or flight, judged as a reasonable officer at that moment would see them.',
  },
  {
    ask: 'Under Garcetti v. Ceballos, which speech by a public employee is NOT protected by the First Amendment?',
    replies: ['A letter to the paper about the budget, on his own time', 'A post supporting a ballot measure, as a citizen', 'Talk about a hobby with friends', 'Statements made as part of his official duties'],
    right: 3,
    why: 'Garcetti held that speech made pursuant to official duties is not protected. Speech as a citizen on public matters is weighed under Pickering.',
  },
  {
    ask: 'An inmate asks a new officer to mail a card outside the mail system “because the mailroom is slow.” What is the best response?',
    replies: ['Mail it; it is a kind act', 'Decline kindly, explain the mail process and report the request', 'Ignore the inmate from now on', 'Mail it after reading it'],
    right: 1,
    why: 'A small favor outside the rules is often the test in a setup. Declining kindly and reporting the request the same day takes away any hook.',
  },
  {
    ask: 'After a dispatcher takes a call that ends in a child’s death, what does current practice recommend?',
    replies: ['A forced group debriefing for everyone that night', 'Telling her to finish the shift and move on', 'A break, calm support, voluntary peer support and follow-up in later days', 'A written statement of her feelings for the file'],
    right: 2,
    why: 'Psychological first aid offers safety, connection and practical help. Studies found forced one-time debriefings do not help and may harm.',
  },
  {
    ask: 'In a court-watch report, which is the best way to write about a person in a case?',
    replies: ['By role, such as “the defendant,” with no private names or minors named', 'By full name, since court is public', 'By a nickname you choose', 'By what you guess about their character'],
    right: 0,
    why: 'Roles keep the report factual and protect private people. A name said in open court still does not belong in your project, and a minor or victim is never named.',
  },
];
