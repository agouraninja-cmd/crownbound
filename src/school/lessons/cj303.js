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
];
