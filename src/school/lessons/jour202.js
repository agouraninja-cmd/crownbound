// JOUR 202 — Media Law & Ethics. Professor Walter Szymanski, the Newsroom (the Herald House).
// What the First Amendment protects and does not, libel, privacy and copyright, ethics codes and
// hard calls, and anonymous sources and corrections. Its stations: 0 the demonstration table,
// 1 the copy desk, 2 the hand press. The people: Jun, the cub reporter, and Rosalind, the copy
// editor. U.S. law, taught as an introduction, never as legal advice; where states differ, the
// lessons say so. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'jour202-1',
    title: 'The First Amendment and a free press',
    minutes: 13,
    goals: [
      'Say whom the First Amendment limits, and whom it does not',
      'Explain prior restraint and why courts almost never allow it',
      'Sort speech into protected and unprotected, and know what a reporter cannot claim',
    ],
    steps: [
      {
        say: 'Welcome back. Thirty years at city hall taught me: you can’t use a freedom you don’t understand. Today, the one your trade stands on.',
        board: {
          title: 'JOUR 202 · Lesson 1: A free press',
          lines: [
            'The First Amendment limits the government',
            'No prior restraint: the state cannot stop a story in advance',
            'Some speech is not protected',
            'A free press is not a press above the law',
          ],
        },
      },
      {
        say: 'Here are the words: “Congress shall make no law… abridging the freedom of speech, or of the press.” Ratified in 1791.',
        board: {
          title: 'The First Amendment',
          lines: [
            'Speech, press, religion, assembly, petition',
            'Written to limit Congress; courts apply it to the states',
            '  through the 14th Amendment, and so to cities and police',
            'It restrains the GOVERNMENT, not private people',
          ],
        },
      },
      { say: 'Read that last line again. If your editor spikes your story, that is not a First Amendment violation. Same for a website ban.' },
      { say: 'A private company may decide what it publishes.' },
      { say: 'The amendment is a wall against the state: Congress, the mayor, the police, a public school or a state university.' },
      {
        check: {
          ask: 'A restaurant chain fires a cook for a harsh post about the owner. The cook says the First Amendment protects the post. What is the best answer?',
          replies: [
            'The cook is right. Free speech protects every job.',
            'Mostly wrong. The amendment limits the government, not a private employer',
            'The cook is right if the post was true.',
          ],
          right: 1,
          why: 'The First Amendment restrains government action. A private employer is not bound by it, though some states and some laws protect certain worker speech. Check your state.',
        },
      },
      {
        say: 'Now the heart of press freedom: prior restraint, an order that stops something before it is published. Courts see it as the worst censorship.',
        board: {
          title: 'Prior restraint',
          lines: [
            'A government order blocking publication in advance',
            'Near v. Minnesota (1931): a court cannot silence a paper',
            'NYT v. United States (1971): the Pentagon Papers',
            'Heavy presumption that it is unconstitutional',
          ],
        },
      },
      { say: 'The Pentagon Papers case was 1971. The government tried to stop the Times and the Post from printing a secret study of the Vietnam War.' },
      { say: 'The Supreme Court said no, six to three.' },
      { say: 'Notice what that means. A reporter can still be punished AFTER publishing something that breaks a valid law, such as libel.' },
      { say: 'The law prefers punishing afterward to silencing beforehand.' },
      {
        say: 'Next, the limits. Almost all speech is protected, even offensive speech and what people call hate speech, in the U.S. But a few categories are not.',
        board: {
          title: 'Not protected',
          lines: [
            'Incitement: meant and likely to cause IMMINENT lawless action',
            '  (Brandenburg v. Ohio, 1969)',
            'True threats against a person',
            'Defamation, fraud, obscenity, child sexual abuse material',
          ],
        },
      },
      { say: 'The word that matters in incitement is imminent. Saying angry things about a law is protected.' },
      { say: 'Telling a crowd in front of you to attack a building right now, and they are ready, is not.' },
      {
        check: {
          ask: 'One man posts, “The mayor is a crook; vote him out.” Another posts a man’s address: “Go get him tonight.” Which is more likely unprotected?',
          replies: [
            'The first, because it is harsh',
            'Neither, because both are only online',
            'The second, because it points at a person and urges action now',
          ],
          right: 2,
          why: 'Harsh opinion about an official is protected, even if it stings. A call for imminent violence against a named person can be incitement or a true threat. The medium doesn’t decide it.',
        },
      },
      { say: 'Now what the amendment does NOT give you. A press card is not a key.' },
      { say: 'You can’t trespass, you can’t break the law to get a story, and a reporter does not get a special right to enter a scene.' },
      {
        say: 'Two more limits are worth knowing. The first is in courts. The second is a reporter’s private notes and sources.',
        board: {
          title: 'What reporters get, and do not',
          lines: [
            'Open courtrooms: the public has a strong right to attend',
            '  (Richmond Newspapers v. Virginia, 1980)',
            'No right to refuse a grand jury (Branzburg v. Hayes, 1972)',
            'Shield laws in most states give some protection. Check yours.',
          ],
        },
      },
      { say: 'High school newspapers have a weaker shield. In Hazelwood v. Kuhlmeier, 1988, the Court let a school control its own paper for a teaching reason.' },
      { say: 'Some states have passed laws, often called New Voices laws, that protect student reporters. Check yours.' },
      {
        lab: {
          title: 'Sort the cases',
          at: 0,
          intro: 'Come to the demonstration table. Jun has laid out three case cards from real kinds of disputes. We’ll decide which ones the First Amendment is about.',
          steps: [
            {
              do: 'Read card one: a judge orders a paper to hold a story',
              see: 'A city judge has told the Alder Falls Courier not to print a lawful, true report on a contractor until a hearing next month. The paper wants to print it tonight.',
            },
            {
              do: 'Decide what this order is',
              ask: 'What is the judge’s order?',
              replies: [
                'A prior restraint, which courts almost never allow',
                'A correction, which the paper must accept',
                'Not censorship, because the story is true',
              ],
              right: 0,
              why: 'It stops publication in advance. That is prior restraint. Truth doesn’t change it, and the government carries a heavy burden to justify it, which it almost never meets.',
            },
            {
              do: 'Read card two: a private website removes a column',
              see: 'A reader’s column is taken off a private news site by its owner, with a note: “This does not fit our mission.” The writer calls it a violation of the First Amendment.',
            },
            {
              do: 'Decide whether the amendment applies',
              ask: 'Who is acting here?',
              replies: [
                'The government, so the amendment applies',
                'A private publisher, so the amendment does not restrain it',
              ],
              right: 1,
              why: 'The owner is not the government. A private publisher may choose its content. The writer can publish elsewhere, but cannot sue under the First Amendment.',
            },
            {
              do: 'Read card three: a city bans a protest for its message',
              see: 'A city council refuses a march permit only because it dislikes what the marchers will say. It would have given the same permit to a parade with a different message.',
            },
            {
              do: 'Decide what the court will ask',
              ask: 'Which question matters most?',
              replies: [
                'Whether the council’s members were polite',
                'Whether the ban is aimed at the message, which the Constitution tends to forbid',
                'Whether the march will be large',
              ],
              right: 1,
              why: 'Cities can regulate time, place and manner, such as a noise limit, evenly. A ban aimed at the message is the kind of government act the First Amendment exists to stop.',
            },
          ],
          record: 'In your own words: why does it matter that the First Amendment limits only the government?',
          after: 'Good. Ask “who is doing the restricting?” first. That one question sorts most cases.',
        },
      },
      {
        note: {
          prompt: 'Write the First Amendment in your own words: whom it limits, what prior restraint is, and one thing a reporter cannot claim.',
          example: 'It stops the government, not private companies, from punishing speech. A court can’t block a story in advance. A reporter still can’t trespass.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Explain a case to a reader',
          kind: 'write',
          prompt: 'Write 3 to 5 sentences for a reader. A private site removed a column, and the writer says her First Amendment rights were violated. Say who is bound by the amendment and why it does not apply here.',
          starter: 'The writer is angry about her column.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Says the amendment limits the government', uses: '\\bgovernment\\b' },
            { name: 'Says the site is private', uses: '\\bprivate\\b' },
            { name: 'Names the First Amendment', uses: 'First Amendment', flags: 'i' },
          ],
          hints: [
            'Start with whom the amendment restrains: the government, not private companies.',
            'Then say the site’s owner is private and may choose what it publishes, so the writer’s claim does not fit.',
          ],
          solution: 'The First Amendment limits what the government can do to speech. The news site that removed the column is a private company, not the government. A private publisher may choose what it prints. The writer can publish elsewhere, but the First Amendment does not require this site to run her column.',
          review: 'The piece should say the amendment restrains the government, that the site is private, and that a private publisher may choose its content. It should say the writer can publish elsewhere.',
          after: 'Clear and correct. That is the explanation you might one day give a reader in a news story.',
        },
      },
    ],
    recap: [
      'The First Amendment limits the government. A private employer, publisher or website is not bound by it.',
      'Prior restraint, an order blocking a story in advance, is almost never allowed. Punishment after publication, such as for libel, can be.',
      'Most speech is protected. Incitement to imminent lawless action, true threats and defamation are not.',
      'A free press gets no special right to break laws or enter any place, and its protection of sources varies by state.',
    ],
    words: [
      { term: 'First Amendment', means: 'the part of the Constitution that protects speech, press, religion, assembly and petition from government action' },
      { term: 'prior restraint', means: 'a government order stopping something from being published before it appears' },
      { term: 'incitement', means: 'speech meant and likely to cause imminent lawless action; not protected' },
      { term: 'true threat', means: 'a serious statement of intent to harm a person; not protected' },
      { term: 'shield law', means: 'a state law that gives reporters some protection from being forced to name sources' },
      { term: 'grand jury', means: 'a group of citizens that hears evidence to decide whether to bring criminal charges' },
    ],
    homework: {
      deed: 'Read the First Amendment and find one real free-press case',
      how: 'Read the full text of the First Amendment (one sentence). Then search for a recent news story about a free-speech or free-press dispute. Write three sentences: who is the government actor, what was restricted, and what you think the court will ask. 20 minutes.',
      link: 'https://constitution.congress.gov/constitution/amendment-1/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'jour202-2',
    title: 'Libel, privacy and copyright',
    minutes: 14,
    goals: [
      'List what a person must show to win a libel suit, and what defenses a reporter has',
      'Tell a privacy problem from a libel problem',
      'Say what copyright protects and what fair use asks',
    ],
    steps: [
      {
        say: 'Last time you learned the press is free of government censorship. Now the other side: you answer for what you print. Three laws will follow you.',
        board: {
          title: 'JOUR 202 · Lesson 2: Three risks',
          lines: [
            'Libel: a false statement that harms a reputation',
            'Privacy: intruding on, or exposing, a person’s private life',
            'Copyright: using someone else’s creative work',
            'Laws vary by state. This is a guide, not legal advice.',
          ],
        },
      },
      { say: 'Start with defamation. Libel is defamation in writing, broadcast or online. Slander is spoken. A news story is almost always libel.' },
      {
        say: 'To win a libel suit, a person has to show five things. Hold a story against the list and a risky sentence shows itself.',
        board: {
          title: 'What a libel plaintiff must show',
          lines: [
            '1. The words were published to someone else',
            '2. They identify the person',
            '3. They state a FALSE fact',
            '4. They harm the person’s reputation',
            '5. The publisher was at fault',
          ],
        },
      },
      { say: 'Truth is the best defense: in most states, substantially true is enough. On public issues the plaintiff usually must prove falsity.' },
      {
        check: {
          ask: 'A story says a local contractor “defrauded three families.” Police only investigated, and no charge was ever filed. What is the problem?',
          replies: [
            'None, because the police are investigating',
            'It states a damaging fact as true that the record does not support',
            'None, because the families probably agree',
          ],
          right: 1,
          why: 'Defrauded says he committed a crime. The record shows only an investigation. Say what is known: “police are investigating complaints from three families,” and attribute it.',
        },
      },
      { say: 'In 1964, New York Times v. Sullivan set a higher bar for public officials: they must prove actual malice.' },
      {
        say: 'Actual malice is a legal phrase that does NOT mean ill will. It is a narrow test about what the publisher knew.',
        board: {
          title: 'Actual malice',
          lines: [
            'The statement was false, and the publisher either:',
            '  knew it was false, or',
            '  acted with reckless disregard for the truth',
            'Public officials and public figures must prove it',
            'Private people usually need only show negligence',
          ],
        },
      },
      { say: 'Care protects you. If you checked and kept notes, reckless disregard is hard to prove. If you ignored a warning, it’s easier.' },
      { say: 'Opinion is protected when it can’t be proved false. “The plan is foolish” is opinion; “I think he took bribes” implies a fact.' },
      { say: 'The fair report privilege covers fair and accurate reports of official proceedings and records: a trial, a council meeting, an arrest report.' },
      {
        lab: {
          title: 'Rosalind’s libel check',
          at: 1,
          intro: 'Come over to the copy desk. Rosalind has three sentences from Jun’s drafts, and her red pencil is out. We’ll run the five-part test.',
          steps: [
            {
              do: 'Read the first sentence: “Hale is a thief.”',
              see: 'It names Marcus Hale, a hardware store owner. The only source is a neighbor’s complaint to Jun. No arrest, no charge, no document.',
            },
            {
              do: 'Choose Rosalind’s fix',
              ask: 'What does Rosalind do with the sentence?',
              replies: [
                'Add “allegedly” and leave the rest',
                'Cut it unless the record supports a specific, attributed fact',
                'Nothing, because a neighbor said it',
              ],
              right: 1,
              why: '“Allegedly” doesn’t cure a statement of fact you can’t support. Without an arrest or a document there is nothing to report; with one, attribute it to the record.',
            },
            {
              do: 'Read the second: “The council’s vote was a disgrace.”',
              see: 'It’s in a column, signed by the writer. It names no crime and states no hidden fact. It judges a vote that the paper reported in full.',
            },
            {
              do: 'Decide the risk',
              ask: 'Is this a libel risk?',
              replies: [
                'High risk, because it is negative',
                'Low risk, because it is opinion on a disclosed fact',
              ],
              right: 1,
              why: 'A harsh judgment of a public act, based on facts readers can see, is opinion. It can’t be proved false. Negative is not the same as false.',
            },
            {
              do: 'Read the third: a mistaken name in a crime brief',
              see: 'The brief says Daniel Park of Elm Street was arrested for a break-in. The arrest report says Daniel Parks of Elm Court. Two different men.',
            },
            {
              do: 'Choose what Rosalind does first',
              ask: 'The paper has not published yet. What now?',
              replies: [
                'Run it and correct it if someone complains',
                'Fix the name and address against the report before it runs',
                'Drop the street and keep the name',
              ],
              right: 1,
              why: 'A wrong name is the classic libel mistake: the false statement lands on an innocent person. The fix costs a minute before publication and much more after.',
            },
          ],
          record: 'In your own words: what makes a sentence a libel risk, and what do you do about it?',
          after: 'Good work. Most libel is not malice. It’s a wrong name or a claim that went beyond the record.',
        },
      },
      {
        say: 'Now privacy. It’s a bundle of separate claims, and they differ by state. Know the four so you know what to ask your editor.',
        board: {
          title: 'Four privacy claims',
          lines: [
            'Intrusion: trespass, hidden cameras, secret recording',
            'Private facts: exposing facts with no news value',
            'False light: a misleading picture, even from true facts',
            'Appropriation: using a name or face to sell something',
          ],
        },
      },
      { say: 'Private facts turn on newsworthiness. A mayor’s drunk-driving arrest is news; a private person’s medical history rarely is.' },
      { say: 'Recording calls is state law: many states allow one-party consent, some need everyone’s. Check the rules of every state on the call first.' },
      {
        check: {
          ask: 'A paper’s photo of a shopper runs with a story on prices. A week later the store uses it in an ad with her name. Which privacy claim fits?',
          replies: [
            'Appropriation, because her face and name were used to sell something',
            'Intrusion, because a photo was taken',
            'None, because she was in public',
          ],
          right: 0,
          why: 'Her presence in a news photo was one use. Her likeness in an ad is another, and it is a commercial use of her name or face without consent. Public places don’t license an ad.',
        },
      },
      {
        say: 'Last, copyright. It protects original work, such as a photo or an article, once it is fixed in a form. It protects expression, not facts.',
        board: {
          title: 'Copyright and fair use',
          lines: [
            'Facts and ideas are free. The exact words and picture are owned.',
            'Fair use asks four questions:',
            '  Purpose: news, criticism, teaching? Transformed?',
            '  Nature of the work  ·  Amount used',
            '  Effect on the market for the original',
          ],
        },
      },
      { say: 'Credit is not permission. Usually the photographer owns the photo. Use a licensed or free-license image and follow its terms.' },
      { say: 'Fair use is judged case by case, with no promises. A short quote in a book report may qualify; copying a whole photo to skip paying does not.' },
      {
        code: {
          title: 'Rewrite the risky sentence',
          kind: 'write',
          prompt: 'A different draft says: “Pratt is a thief.” The arrest report says police charged Marcus Pratt with theft on Tuesday. Write 2 sentences that report only that, attributed to the record. Do not call him a thief.',
          starter: 'Pratt is a thief who stole from the hardware store.',
          tests: [
            { name: 'Two sentences', sentences: [2, 2] },
            { name: 'Says he was charged', uses: '\\bcharged\\b' },
            { name: 'Attributes to the report or to police', uses: 'according to|\\breport\\b|\\bpolice\\b', flags: 'i' },
            { name: 'Does not call him a thief', lacks: '\\bthief\\b|\\bcrook\\b' },
            { name: 'Gives the name, Pratt', uses: '\\bPratt\\b' },
          ],
          hints: [
            'Say what the report says: police charged Marcus Pratt with theft, according to the arrest report.',
            'A second sentence can add context, such as that a charge is an accusation, not a finding of guilt.',
          ],
          solution: 'Police charged Marcus Pratt with theft on Tuesday, according to the arrest report. A charge is an accusation, not a finding of guilt.',
          review: 'It should report the charge, attribute it to the arrest report or police, and avoid calling Pratt a thief. A note that a charge is not a finding of guilt is good practice.',
          after: 'That is the fair-report habit: say what the record says, say whose record it is, and stop there.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why can a public official win a libel case only by proving more than a private person must?',
          look: ['actual malice', 'public', 'debate', 'knew', 'reckless'],
          model: 'The Supreme Court wanted debate about public officials to be open, so officials must prove actual malice: the publisher knew the statement was false or recklessly ignored the truth. A private person usually needs to show only negligence.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'To win a libel suit a person must show a published, identifying, false and harmful statement of fact, and fault. Truth is the best defense.',
      'Public officials and public figures must prove actual malice: the publisher knew it was false or acted with reckless disregard. Care is protection.',
      'Privacy has four claims: intrusion, private facts, false light and appropriation. Newsworthiness matters, and states differ.',
      'Copyright protects expression, not facts. Credit is not permission, and fair use is a case-by-case defense.',
    ],
    words: [
      { term: 'libel', means: 'a false written or published statement of fact that harms a person’s reputation' },
      { term: 'actual malice', means: 'knowing a statement was false, or reckless disregard for whether it was; a legal test, not ill will' },
      { term: 'fair report privilege', means: 'protection for fair and accurate reports of official proceedings and records' },
      { term: 'appropriation', means: 'using a person’s name or image for commercial gain without consent' },
      { term: 'copyright', means: 'a legal right over original creative work, such as a photo or an article' },
      { term: 'fair use', means: 'a defense that allows some use of copyrighted work, judged by four factors' },
    ],
    homework: {
      deed: 'Find one sentence in the news that might be a libel risk',
      how: 'Choose a news story or a post about a named person. Find one sentence that states something negative as fact. Write: is it true, is it attributed, is it opinion, and how would you fix it? Do not publish or share it. 15 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'jour202-3',
    title: 'Ethics codes and hard calls',
    minutes: 13,
    goals: [
      'Name the four principles of the SPJ Code of Ethics',
      'Tell a legal question from an ethical one',
      'Work through a hard call with a set of questions and defend the choice',
    ],
    steps: [
      {
        say: 'Last time we asked what the law lets you do. Today the question is harder: what should you do? Plenty of things are legal and still wrong.',
        board: {
          title: 'JOUR 202 · Lesson 3: Ethics',
          lines: [
            'Law says what you may do. Ethics asks what you should.',
            'A code gives you shared principles',
            'A decision process gives you a way to think',
            'You must be able to explain your choice',
          ],
        },
      },
      { say: 'Take a simple case. Publishing a legal, true address of a woman who fled an abusive husband may break no law. Ethically, it may put her in danger.' },
      {
        say: 'Newsrooms use codes of ethics. The Society of Professional Journalists wrote a widely used one, last revised in 2014. It rests on four principles.',
        board: {
          title: 'SPJ Code of Ethics: four principles',
          lines: [
            'Seek truth and report it',
            'Minimize harm',
            'Act independently',
            'Be accountable and transparent',
          ],
        },
      },
      { say: 'Seek truth: be accurate, verify, give context, and don’t distort.' },
      { say: 'Minimize harm: treat sources, subjects and colleagues as human beings, and weigh the cost of what you publish.' },
      { say: 'Act independently: don’t let gifts, favors or politics shape coverage.' },
      { say: 'Be accountable and transparent: explain your choices, and admit and fix mistakes. We’ll come back to that last one.' },
      {
        check: {
          ask: 'A restaurant owner offers a reporter a free dinner “to say thanks” right before the reporter reviews the place. Which principle is most at stake?',
          replies: [
            'Seek truth, because the food may be false',
            'Minimize harm, because the owner may be hurt',
            'Act independently, because a gift can shape coverage or look like it does',
          ],
          right: 2,
          why: 'Even if the review would be fair, a gift creates a conflict of interest, or its appearance. Independence includes how things look to readers. Most newsrooms refuse such gifts or pay.',
        },
      },
      { say: 'Conflicts of interest come in a few forms: gifts, free trips, paid speeches, and political activity such as a yard sign or a march.' },
      { say: 'Many newsrooms ask staff to avoid all of them, or to disclose.' },
      { say: 'Deception is a special case.' },
      { say: 'The code says to avoid undercover methods unless traditional methods fail and the story is of vital public importance, and then to explain it.' },
      {
        say: 'Here is a way to think through a hard call. Run the case against these questions and write down your answers. Slow beats a midnight gut call.',
        board: {
          title: 'Working a hard call',
          lines: [
            'What do I know? What do I still need to know?',
            'What is my purpose? Why does the public need this?',
            'Who is affected, and how much? Who has the least power?',
            'What are my other options? Could I tell it differently?',
            'Could I explain this choice to readers, and to the person?',
          ],
        },
      },
      {
        lab: {
          title: 'The hard-call desk',
          at: 1,
          intro: 'Come to the copy desk. Rosalind and Jun have a real kind of hard call. Take the questions in order and see what you would decide.',
          steps: [
            {
              do: 'Read the case',
              see: 'Jun has a story: a 16-year-old was arrested after a fight at a school game. Police released his name. A classmate’s video shows the fight. No one is seriously hurt. A charge is possible.',
            },
            {
              do: 'Ask what is known',
              ask: 'Which facts does Rosalind insist on before anything else?',
              replies: [
                'Whether the video went viral',
                'That the arrest is verified and the boy’s age is confirmed',
                'How the classmates feel',
              ],
              right: 1,
              why: 'Truth comes first. You must know he was arrested, what police say he did, and that he is a minor. Everything else depends on those facts.',
            },
            {
              do: 'Weigh the public purpose',
              ask: 'The fight is minor and no one is seriously hurt. What does that mean for naming the teen?',
              replies: [
                'It argues for NOT naming him: the public need is small and the harm to a minor is large',
                'It argues for naming him: names are always news',
                'It is irrelevant to the choice',
              ],
              right: 0,
              why: 'Harm is weighed against need. A minor’s name for a minor offense serves little public purpose and may follow him for years. Many newsrooms don’t name juveniles in such cases.',
            },
            {
              do: 'Look for another way to tell it',
              ask: 'Which version best serves readers and cuts harm?',
              replies: [
                'Run the video and the name',
                'Report the fight, the arrest of “a 16-year-old,” and the school’s response',
                'Drop the story entirely',
              ],
              right: 1,
              why: 'The community can still learn what happened and how officials responded, without a minor’s name. Sometimes the answer isn’t publish or kill but publish differently.',
            },
          ],
          record: 'In your own words: what would change your decision about naming the 16-year-old?',
          after: 'Good. There’s not always one right answer. There is a defensible one, and you can say why.',
        },
      },
      {
        say: 'Some calls come up again and again. Newsrooms often hold a line on each, and explain it when they depart from it.',
        board: {
          title: 'Calls that come up again',
          lines: [
            'Victims of sexual assault: most do not name without consent',
            'Suicide: take care with method and detail',
            'Minors: weigh the need to name against lasting harm',
            'Graphic images: news value against shock',
          ],
        },
      },
      { say: 'Neither the law nor a code decides for you. Codes are guides, not rules.' },
      { say: 'That is why editors talk these through, and why the code asks you to be able to explain.' },
      {
        check: {
          ask: 'A story is true and legal but will embarrass a private citizen over a matter of little public interest. What does the code suggest?',
          replies: [
            'Publish it, because truth is the only test',
            'Weigh the public need against the harm, and consider a different approach',
            'Publish and say it was legal',
          ],
          right: 1,
          why: 'Minimizing harm doesn’t mean never printing hard things. It means weighing the need to know against the cost, and looking for a less harmful way. Legal and true is a floor, not the finish.',
        },
      },
      {
        explain: {
          ask: 'Explain the difference between a legal question and an ethical question, with an example of something legal that may still be wrong.',
          look: ['legal', 'ethical', 'should', 'harm', 'example'],
          model: 'Law asks what you are allowed to do. Ethics asks what you should do. Publishing a true, legal home address of someone who fled an abuser may be allowed, but it could put her in danger, so it may be wrong.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Defend a hard call',
          kind: 'write',
          prompt: 'In 4 to 6 sentences, state whether to name a 16-year-old arrested after a minor fight, and defend it. Use the words “public” and “harm” and say what you would do instead.',
          starter: 'I think we should name him.',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Uses the word public', uses: '\\bpublic\\b', flags: 'i' },
            { name: 'Uses the word harm', uses: '\\bharm', flags: 'i' },
            { name: 'Says what to do instead', uses: '\\binstead\\b|\\brather than\\b|\\bwithout\\b', flags: 'i' },
          ],
          hints: [
            'State your choice first, in a sentence, and then give two reasons.',
            'Weigh the public need against the harm to a minor, and say what you would run instead of the name.',
          ],
          solution: 'I would not name the 16-year-old. The fight was minor and no one was seriously hurt, so the public need for his name is small. Naming a minor can cause lasting harm that is out of proportion to the offense. Instead, we can report the fight, the arrest of a teenager and the school’s response. If he is later charged with a serious crime, we can revisit the decision with our editors.',
          review: 'It should state a clear choice, weigh the public need against the harm to a minor, and offer an alternative. Either choice can be defended if the reasoning is sound and honest.',
          after: 'That is a defensible call. The best ones are the ones you can say out loud to the person in the story.',
        },
      },
    ],
    recap: [
      'The law sets a floor. Ethics asks what you should do, not only what you may.',
      'The SPJ Code rests on four principles: seek truth and report it, minimize harm, act independently, be accountable and transparent.',
      'Gifts and politics create conflicts of interest, or the look of them. Undercover methods are a last resort, and you explain them.',
      'Work a hard call with questions: what you know, the public purpose, who is affected, your options, and whether you can explain it.',
    ],
    words: [
      { term: 'code of ethics', means: 'a written set of principles that guides how members of a profession should act' },
      { term: 'conflict of interest', means: 'a situation where a personal tie or gain could shape, or seem to shape, your work' },
      { term: 'minimize harm', means: 'weigh the public need against the cost to people, and choose the less harmful way when you can' },
      { term: 'independence', means: 'making editorial choices free of outside pressure and favors' },
      { term: 'juvenile', means: 'a person under 18; many newsrooms are careful about naming juveniles' },
      { term: 'transparency', means: 'explaining to readers how and why you made a choice' },
    ],
    homework: {
      deed: 'Read the SPJ Code and work one hard call',
      how: 'Read the SPJ Code of Ethics (about 10 minutes). Then think of a real or imagined story with a hard call. Write answers to the five questions on the board and say what you would do and why. 25 minutes.',
      link: 'https://www.spj.org/ethicscode.asp',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'jour202-4',
    title: 'Sources, anonymity and corrections',
    minutes: 13,
    goals: [
      'Define on the record, on background and off the record, and agree terms before you hear the information',
      'Say when an anonymous source is justified and how to protect readers',
      'Write a clear correction and know how to handle errors online',
    ],
    steps: [
      {
        say: 'Two last things. How you handle the people who give you information, and what you do when you are wrong. A newsroom’s reputation is made right there.',
        board: {
          title: 'JOUR 202 · Lesson 4: Sources and fixes',
          lines: [
            'Agree on terms before the information is given',
            'Anonymity is a last resort, with rules',
            'A promise to a source is serious',
            'Errors get fixed fast, plainly and in public',
          ],
        },
      },
      {
        say: 'Start with the terms. They sound like a vocabulary test, but they matter, because a misunderstanding here can burn a source or the paper.',
        board: {
          title: 'The terms (agree on them first)',
          lines: [
            'On the record: you may use it and name the person',
            'On background: use it, describe the source, no name',
            'Deep background: use the info, no description of source',
            'Off the record: do not publish it. Meanings vary. Ask.',
          ],
        },
      },
      { say: 'Here is the rule that matters most: terms are agreed BEFORE the information. No one can blurt something out and then call it off the record.' },
      { say: 'Always spell it out. “Off the record” means different things to different people. Say: “Can I use this and say ‘a city official’?”' },
      { say: 'Then both of you know.' },
      {
        check: {
          ask: 'An official says something startling, then adds, “Oh, that was off the record.” You had not agreed to any terms. What is the usual standard?',
          replies: [
            'It is off the record from now on, retroactively',
            'Terms had to come first, so you may usually use it. Ask your editor',
            'You must delete your notes',
          ],
          right: 1,
          why: 'Terms must be agreed before the information. A claim afterward doesn’t bind you in most newsrooms. Still, talk to your editor: fairness and the source’s trust matter.',
        },
      },
      {
        say: 'Anonymous sources are a trade-off. They let people speak who could be punished for it, but readers must take your word. Newsrooms set strict tests.',
        board: {
          title: 'Before you grant anonymity',
          lines: [
            'Is the information vital, and unavailable another way?',
            'Does the source have direct knowledge?',
            'Is there a real risk, such as job loss or danger?',
            'Can I corroborate it with documents or other sources?',
            'Does an editor know who the source is?',
          ],
        },
      },
      { say: 'Describe the source as exactly as you honestly can: “a state official with direct knowledge of the plan.” Never mislead; never use it for insults.' },
      { say: 'And never let one anonymous source stand alone on a serious charge. Corroborate it. If two sources repeat one rumor, you have one source.' },
      {
        check: {
          ask: 'Two people tell you the same damaging rumor about the mayor. Both heard it from the same neighbor. How many sources do you have?',
          replies: ['One, because both trace back to the same person', 'Two, because two people said it', 'Three, counting the neighbor and you'],
          right: 0,
          why: 'Corroboration needs independent sources or a document. Two people repeating one origin is a single source, and a rumor needs more before it can run.',
        },
      },
      {
        say: 'A promise of confidentiality is serious. In Cohen v. Cowles Media (1991) the Court let a source sue a paper that broke one. Promise what you can keep.',
        board: {
          title: 'Keeping the promise',
          lines: [
            'Promise only what you and your editor can deliver',
            'A court may order you to name a source',
            'Shield laws help in many states, but not all, and not fully',
            'Protect notes, files and messages',
          ],
        },
      },
      {
        lab: {
          title: 'Sorting a source’s promise',
          at: 0,
          intro: 'Come to the demonstration table. Jun has a source who wants to talk about the school’s budget, and a nervous edge. Let’s set the terms.',
          steps: [
            {
              do: 'Hear the source’s request',
              see: 'A district accountant, Lena, says the budget hides a $400,000 gap. She’ll talk only if her name stays out. She has the figures on a spreadsheet and has told her supervisor.',
            },
            {
              do: 'Run the checklist',
              ask: 'Which fact best supports granting anonymity?',
              replies: [
                'She is willing to talk',
                'She has direct knowledge and documents, and her job is at risk',
                'She is nervous',
              ],
              right: 1,
              why: 'Direct knowledge, documents to check and a real risk meet the tests. Being willing to talk, or being nervous, doesn’t justify keeping a name from readers.',
            },
            {
              do: 'Decide what you do before you publish',
              ask: 'What should Jun do next?',
              replies: [
                'Print her claim as she gives it',
                'Verify the figures with the budget documents, and tell his editor who the source is',
                'Promise absolute secrecy for any reason',
              ],
              right: 1,
              why: 'The paper stands behind the story, so its editor needs to know who the source is, and the figures need checking against the documents. Never promise more than you can deliver.',
            },
            {
              do: 'Choose the source’s description',
              ask: 'Which description is most honest and still protects her?',
              replies: [
                'A district employee with knowledge of the budget',
                'A top school board member',
                'An unnamed source',
              ],
              right: 0,
              why: 'It tells readers where the information comes from without naming her. The board member wording would mislead readers. “An unnamed source” gives them nothing to weigh.',
            },
          ],
          record: 'In your own words: what would make you refuse a source’s request for anonymity?',
          after: 'Good. Anonymity is a tool you use rarely, with documents behind it and an editor in the loop.',
        },
      },
      { say: 'Now corrections. Everyone makes errors. Readers can forgive a mistake. They don’t forgive a paper that hides one.' },
      {
        say: 'A good correction is fast, plain and complete. It says what was wrong and what is right, and it is easy to find.',
        board: {
          title: 'A good correction',
          lines: [
            'Prompt: as soon as the error is confirmed',
            'Specific: what was wrong, and what is true',
            'Plain: no excuses, no blame, no fuss',
            'Visible: where the error ran, and noted online',
          ],
        },
      },
      { say: 'Online, never silently change a story. Fix it and add a note: “An earlier version of this story misspelled the name of the speaker.”' },
      { say: 'Readers who saw the first version deserve to know.' },
      {
        say: 'A correction fixes a fact. A clarification explains something unclear. A retraction withdraws a story. Use the smallest tool that tells the truth.',
      },
      {
        lab: {
          title: 'Setting a correction in type',
          at: 2,
          intro: 'Come over to the hand press. A correction once meant setting new type, letter by letter. Let’s see what a mistake costs.',
          steps: [
            {
              do: 'Read the published error',
              see: 'Wednesday’s Courier ran: “The school board voted 4-3 Tuesday.” The minutes say 5-2. Rosalind caught it Thursday, after 6,000 copies were printed.',
            },
            {
              do: 'Pick up the type',
              see: 'You set the correction line by line. Every letter is a block in a tray, backward. A wrong letter prints wrong, so you check it twice. The old page is already on doorsteps.',
            },
            {
              do: 'Choose the correction’s wording',
              ask: 'Which wording would a good paper use?',
              replies: [
                'Correction: A Wednesday story said the board voted 4-3. The vote was 5-2.',
                'We apologize for any confusion some readers may have felt.',
                'The board’s vote has been updated.',
              ],
              right: 0,
              why: 'It names the story, the error and the correct fact. The others are vague or hide what was wrong. Readers should know exactly what changed.',
            },
            {
              do: 'Pick where it runs',
              ask: 'Where should the printed correction go?',
              replies: [
                'In the same spot every day, easy to find',
                'On the last page, in small type',
              ],
              right: 0,
              why: 'A fixed, visible place builds trust. Burying a correction suggests the paper hopes you won’t notice, and that costs more trust than the error did.',
            },
          ],
          record: 'In your own words: why is it worse to hide a correction than to run one?',
          after: 'Online, you can fix a page in a second. The ink in a press room reminds us to get it right the first time.',
        },
      },
      {
        code: {
          title: 'Write the correction',
          kind: 'write',
          prompt: 'Write a correction of 2 or 3 sentences. A Tuesday story said the school board voted 4-3 to end Friday bus service. The vote was 5-2. Say what was wrong and what is right.',
          starter: 'We regret any confusion about the vote.',
          tests: [
            { name: 'Two or three sentences', sentences: [2, 3] },
            { name: 'Has the wrong figure, 4-3', uses: '4\\s*[-–]\\s*3' },
            { name: 'Has the right figure, 5-2', uses: '5\\s*[-–]\\s*2' },
            { name: 'Says Tuesday', uses: '\\bTuesday\\b' },
            { name: 'No excuse words', lacks: '\\bsorry\\b|\\bregret|\\bconfusion\\b|\\bunfortunately\\b', flags: 'i' },
          ],
          hints: [
            'Say which story ran: a Tuesday story about the board’s vote on Friday bus service.',
            'State what it said (4-3) and what is correct (5-2). Skip apologies and excuses.',
          ],
          solution: 'Correction: A Tuesday story about the school board’s vote on Friday bus service gave the wrong tally. The board voted 5-2, not 4-3, to end the service.',
          review: 'It should name the story, give the wrong figure and the right one, and avoid excuses or vague words. It should be short, plain and complete.',
          after: 'Clean. A reader sees the story, the error and the fact, and trusts you a little more for it.',
        },
      },
      {
        note: {
          prompt: 'Write your own rules: when you would grant anonymity, and how you would handle a mistake that you find after publishing.',
          example: 'Only with direct knowledge, documents and a real risk, with my editor told. A mistake gets fixed fast, with a note saying what changed.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Agree on terms, on the record, on background or off the record, before the information is given. Spell them out.',
      'Anonymity is a last resort: vital information, direct knowledge, a real risk, corroboration and an editor who knows the source.',
      'A promise of confidentiality is serious. Promise only what you and your editor can keep, and know that courts may press you.',
      'A good correction is prompt, specific, plain and visible. Online, never silently change a story: note the fix.',
    ],
    words: [
      { term: 'on the record', means: 'information that may be used with the speaker’s name' },
      { term: 'on background', means: 'information that may be used but not attributed to the person by name' },
      { term: 'off the record', means: 'information not to be published; the meaning varies, so agree on terms first' },
      { term: 'corroborate', means: 'confirm with a second, independent source or a document' },
      { term: 'correction', means: 'a notice that fixes a factual error' },
      { term: 'retraction', means: 'a notice withdrawing a story because it was seriously wrong' },
      { term: 'clarification', means: 'a note that explains something unclear but not wrong' },
    ],
    homework: {
      deed: 'Find a published correction and judge it',
      how: 'Search a major news site for “correction” or “editor’s note.” Read one. Write three sentences: what was wrong, how clearly it was fixed, and what you would change. Then write your own policy for anonymous sources in five lines. 20 minutes.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'jour202-5',
    title: 'Spotting libel in a draft',
    minutes: 13,
    goals: [
      'Run a draft sentence through the libel checklist, element by element',
      'Fix a risky sentence by attributing it to an official record',
      'Catch the common traps: “alleged,” loose headlines and look-alike names',
    ],
    steps: [
      {
        say: 'Unit one gave you the rules. Now you use them. Today you get a draft with a problem hidden in it, and you find the problem before the press does.',
        board: {
          title: 'JOUR 202 · Lesson 5: Libel check',
          lines: [
            'Published to someone else?',
            'About an identifiable person?',
            'A statement of fact that harms reputation?',
            'False? And did you take care? (fault)',
          ],
        },
      },
      { say: 'Here is Jun’s draft: “Contractor Dale Reston bilked the city out of $40,000 on the Mill Street repaving.” Let’s test it, one element at a time.' },
      { say: 'Published? It will be. Identified? He is named. Harmful? Calling a man a cheat hurts his business. So the questions left are truth and care.' },
      { say: 'Ask the last question as if a judge will ask it later: what did you do to check? Write the answer down while the story is fresh.' },
      {
        say: 'Rosalind’s rule: a sentence that accuses a person of a crime or of cheating needs a source you can point to. Not a feeling. A document or a witness.',
        board: {
          title: 'Where the proof comes from',
          lines: [
            'A court filing, audit, police report or minutes you can cite',
            'A named witness with direct knowledge',
            'The person’s own reply, sought and printed',
            'Never: rumor, “everyone knows,” a single anonymous tip',
          ],
        },
      },
      { say: 'Jun has the auditor’s report. It says the city paid $40,000 more than the contract allowed. It never says Reston cheated. That gap is the problem.' },
      {
        check: {
          ask: 'The audit says the city overpaid $40,000. Which sentence about Reston is safest?',
          replies: [
            'Reston bilked the city out of $40,000.',
            'The city’s auditor found the city paid Reston $40,000 more than his contract allowed.',
            'Reston is under suspicion of fraud, sources say.',
          ],
          right: 1,
          why: 'It states only what the audit says, names the source and makes no claim about motive. The first claims a crime. The third hints at fraud from unnamed sources.',
        },
      },
      {
        say: 'The fix has a name: the fair report privilege. In most states, an accurate and fair account of an official report or proceeding is protected.',
        board: {
          title: 'Fair report: how to use it',
          lines: [
            'Attribute it: “The auditor’s report says…”',
            'Be accurate: the same numbers, the same claims',
            'Be fair: include his reply and the outcome',
            'It covers official records, not a neighbor’s gossip',
          ],
        },
      },
      { say: 'Here is the trap. The privilege covers an accurate report of the audit. It does not cover a sentence that says more than the audit does.' },
      {
        say: 'Now four traps I see every year. First: the word “alleged.” It does not protect anyone. “Alleged thief” still calls him a thief.',
        board: {
          title: 'Four traps',
          lines: [
            '1. “Alleged” does not cure a false claim',
            '2. A headline that says more than the story',
            '3. The wrong man: two people with one name',
            '4. A photo or caption next to the wrong story',
          ],
        },
      },
      { say: 'Second: the headline. Readers see it first, and a court reads it with the story. “Contractor Cheated City” over an overcharge story is a problem.' },
      { say: 'Third: identity. A man named is “identified,” and so is one described closely. If two Dale Restons live in Alder Falls, confirm which one.' },
      {
        check: {
          ask: 'A story says police arrested “a Dale Reston, 44, of Elm Street.” Jun finds two men by that name in town. What do you do?',
          replies: [
            'Print it. The name matches.',
            'Match the age and street to the police report, and add the middle initial',
            'Remove the name and keep the arrest',
          ],
          right: 1,
          why: 'A wrong-man error is a classic libel case. Match every detail to the record. Dropping the name is sometimes right, but first check which man the record names.',
        },
      },
      { say: 'Now a check for your own work. Next to each accusing sentence, write where you know it from. If the margin stays empty, cut it or confirm it.' },
      {
        lab: {
          title: 'Margin check at the copy desk',
          at: 1,
          intro: 'Come over to the copy desk. Rosalind has a red pencil and three draft sentences. Write down where each comes from, or flag it.',
          steps: [
            {
              do: 'Read sentence one',
              see: '“Council member Hale took a $5,000 payment from the developer before the vote.” Jun’s note: “a source told me.” There is no record, no name and no reply from Hale.',
            },
            {
              do: 'Decide what to do with it',
              ask: 'What does Rosalind’s pencil say?',
              replies: [
                'Run it. The source is probably right.',
                'Hold it until a document, a named witness or Hale’s reply supports it',
                'Add “allegedly” and run it',
              ],
              right: 1,
              why: 'A claim of bribery is a serious accusation. One unnamed tip is not enough, and “allegedly” does not make it safe. Get proof or hold it.',
            },
            {
              do: 'Read sentence two',
              see: '“The county’s inspection report lists 12 violations at Marlow’s Diner, including mouse droppings in the pantry.” The report is public, dated and quoted exactly.',
            },
            {
              do: 'Decide what to do with it',
              ask: 'What is the margin note?',
              replies: [
                'Fine: attributed, accurate, public record. Add the owner’s reply if possible',
                'Cut it. A diner will be upset',
                'Soften it to “some concerns”',
              ],
              right: 0,
              why: 'This is the fair report privilege at work. Accurate, attributed and from a public record. A call to the owner makes it fairer and often adds the fix.',
            },
            {
              do: 'Read sentence three',
              see: 'The headline reads “Diner Owner Poisoned Customers.” The story says only that the county found violations. No one reported being sick.',
            },
            {
              do: 'Decide what to do with it',
              ask: 'What is wrong with the headline?',
              replies: [
                'Nothing. Headlines are not held to the story',
                'It claims more than the story shows, and may be defamatory on its own',
              ],
              right: 1,
              why: 'A headline must match the facts in the story. This one accuses the owner of a harm the story never reports.',
            },
          ],
          record: 'In your own words: what did you ask of each sentence before you passed it?',
          after: 'Where did you learn it, and does the record say that? Those two questions are your margin note.',
        },
      },
      {
        explain: {
          ask: 'Explain to a new reporter how to turn a risky sentence into a safe one. Use the audit example.',
          look: ['attribute', 'record', 'accurate', 'source', 'reply'],
          model: 'Say only what the record says and name it: “The auditor found the city paid $40,000 more than the contract allowed.” Don’t claim a motive or a crime the record doesn’t, and ask the person for a reply.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Fix the risky sentence',
          kind: 'write',
          prompt: 'Rewrite Jun’s sentence in 2 or 3 sentences. Say the auditor found the city paid Reston $40,000 over the contract and that Reston did not reply to a call. Do not accuse him of a crime.',
          starter: 'Contractor Dale Reston bilked the city out of $40,000 on the Mill Street repaving.',
          tests: [
            { name: 'Two or three sentences', sentences: [2, 3] },
            { name: 'Names the source, the auditor or audit', uses: '\\baudit' },
            { name: 'Gives the amount, $40,000', uses: '40,000' },
            { name: 'Says Reston did not reply', uses: '(did not|didn’t|has not|hasn’t|could not|couldn’t)\\s+(return|respond|reply|answer|be reached|comment)|no reply|declined to comment', flags: 'i' },
            { name: 'No accusation of a crime', lacks: '\\bbilk|\\bfraud|\\bcheat|\\bsteal|\\bstole|\\bscam|\\bcrook', flags: 'i' },
          ],
          hints: [
            'Start with the source: “The city auditor found…” and the number from the report.',
            'Add a second sentence that says Reston did not return a call seeking comment, and leave out any word that names a crime.',
          ],
          solution: 'The city auditor found that Alder Falls paid contractor Dale Reston $40,000 more than his contract for the Mill Street repaving allowed. Reston did not return a call seeking comment.',
          review: 'It should attribute the claim to the audit, give the amount, say the person was contacted and did not reply, and avoid any word that claims fraud or theft.',
          after: 'That is a sentence you can defend with a page in your hand. It says what the record says, no more.',
        },
      },
    ],
    recap: [
      'Test each accusing sentence: identified, harmful, false or unproven, and did you take care? Write where you know it from.',
      'An accurate, attributed report of an official record is usually privileged. Stay exactly as strong as the record.',
      '“Alleged” does not protect a false claim. Headlines, look-alike names and captions cause many errors.',
      'Seek the person’s reply, and print it. It is fair and often shows you what you missed.',
    ],
    words: [
      { term: 'fair report privilege', means: 'protection for an accurate, fair account of an official proceeding or record, in most states' },
      { term: 'attribution', means: 'naming the source of a statement or fact so readers can judge it' },
      { term: 'identified', means: 'named or described closely enough that readers can tell who is meant' },
      { term: 'defamatory', means: 'likely to harm a person’s reputation by a false statement of fact' },
      { term: 'margin note', means: 'a short note beside a sentence saying where its fact comes from' },
    ],
    homework: {
      deed: 'Margin-check one real news story for libel risk',
      how: '1) Pick a local news story that accuses someone of something (a lawsuit, arrest or audit). 2) Copy three accusing sentences into a document. 3) Next to each, write what source the story gives and whether the person replied. 4) Write two lines on whether the story stays within its record. Do not publish your notes; they are practice. 25 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'jour202-6',
    title: 'Privacy, recording and what to name',
    minutes: 13,
    goals: [
      'Judge whether a private fact is newsworthy enough to publish',
      'Say when you may record a call or a conversation, and what to do first',
      'Decide what to name for suspects, victims and minors, and defend it',
    ],
    steps: [
      {
        say: 'Libel is about falsehood. Privacy is about true facts a person would rather keep to themselves. A true story can still do harm, and bring a lawsuit.',
        board: {
          title: 'JOUR 202 · Lesson 6: Privacy',
          lines: [
            'Truth is not the end of the question',
            'Ask: is it of public concern?',
            'Ask: how did you get it?',
            'Ask: what harm could it do, and is it worth it?',
          ],
        },
      },
      { say: 'You know the kinds of privacy claim from unit one. Today we sort real situations. Start with the private-facts question.' },
      {
        say: 'A news judge asks three things. Is the fact truly private? Would publishing it be highly offensive to a reasonable person? And is it newsworthy?',
        board: {
          title: 'The private-facts test',
          lines: [
            'Really private: not already public record or known widely',
            'Highly offensive to a reasonable person if published',
            'Not a matter of legitimate public concern',
            'Newsworthiness is the biggest defense',
          ],
        },
      },
      { say: 'A mayor’s hospital stay while she is running the city may be newsworthy. A private citizen’s diagnosis almost never is.' },
      { say: 'Both things can be true at once: private and newsworthy. When they are, the call is yours and your editor’s. That is the hard part.' },
      {
        check: {
          ask: 'A councilwoman misses six meetings. Her office won’t say why. Jun hears it is a private medical condition. What is the best first step?',
          replies: [
            'Print the diagnosis. She is a public official.',
            'Report the missed meetings and ask her office on the record. Skip the diagnosis',
            'Drop the story completely',
          ],
          right: 1,
          why: 'Attendance is public business. A private diagnosis is not, unless it truly affects her duty. Report the public facts and ask for a statement.',
        },
      },
      {
        say: 'Second trap: how you get the information. Intrusion means invading a private space or secretly recording. It can be a claim even if you never publish.',
        board: {
          title: 'Getting it: do and do not',
          lines: [
            'Do not enter private property without permission',
            'Do not use a hidden camera or mic without an editor and a lawyer',
            'Public places and open meetings: generally fair game',
            'A source’s illegal tip is a different question: ask counsel',
          ],
        },
      },
      {
        say: 'Recording a call has its own law. Federal law and most states let you record a call you are part of. About a dozen states need everyone’s consent.',
      },
      { say: 'California and Florida are on the all-party list. If you can’t be sure where they are, ask on tape, “Do you mind if I record this?” That fixes it.' },
      { say: 'Whatever you decide, tell your editor your reason before the story runs, not after an angry reader’s phone call.' },
      {
        check: {
          ask: 'Jun wants to record a phone interview with a source in another state. He has not asked. What is the safest practice?',
          replies: [
            'Record without telling. It’s legal in his state',
            'Ask on the recording for consent, and keep the answer on tape',
            'Never record any interview',
          ],
          right: 1,
          why: 'Laws differ by state, and a call crosses lines. Asking and recording the “yes” protects you in every state and is also fair to the source.',
        },
      },
      {
        say: 'Now what to name. A police report names a suspect. That is public, but it is also a person who may be innocent. Newsrooms set their own rules.',
        board: {
          title: 'Naming: ask before you print',
          lines: [
            'Arrested is not guilty: say charged, not convicted',
            'Minors: many papers do not name juveniles',
            'Victims of sexual assault: most papers do not name',
            'Does the name add to the public’s understanding?',
          ],
        },
      },
      { say: 'The law and a paper’s policy differ. In Florida Star v. B.J.F. (1989), the Court barred punishing a paper for a victim’s name police had released.' },
      { say: 'Most papers still leave that name out. Legal does not mean right. Your ethics code and your editor decide.' },
      {
        lab: {
          title: 'Three situations at the table',
          at: 0,
          intro: 'Come to the demonstration table. Jun has three situations on cards. For each, decide what to publish and what to leave out.',
          steps: [
            {
              do: 'Read card one: a house fire',
              see: 'A house fire in Alder Falls kills no one. The fire marshal’s release names the owner, a 71-year-old widow, and says she was taken to the hospital for smoke. Her condition is not given.',
            },
            {
              do: 'Decide what to print',
              ask: 'What is the best handling of her condition?',
              replies: [
                'Guess at her condition from neighbors’ talk',
                'Print what the release says, and say the hospital has not given her condition',
                'Leave out the fire entirely',
              ],
              right: 1,
              why: 'Stay with the official record and say what you do not know. Guessing at health is a privacy risk and an accuracy risk.',
            },
            {
              do: 'Read card two: a school fight',
              see: 'A video of a fight at the high school spreads online. A student, 15, is identifiable in it. The school will not name students. A parent offers the boy’s name to Jun.',
            },
            {
              do: 'Decide on the name',
              ask: 'What is the best call?',
              replies: [
                'Name him. A parent gave it',
                'Don’t name a juvenile not charged as an adult; report what the school says',
                'Post the video as it is',
              ],
              right: 1,
              why: 'Many papers don’t name minors, and a parent’s tip doesn’t verify the boy’s role or add public value. Reposting the video also repeats the intrusion.',
            },
            {
              do: 'Read card three: a phone interview',
              see: 'Jun interviews a union leader by phone from the newsroom. She lives in another state, and he has started a recording app without saying so.',
            },
            {
              do: 'Decide what Jun does',
              ask: 'What should Jun do right now?',
              replies: [
                'Keep recording. The source will never know',
                'Stop, say he’d like to record, and ask her on tape for permission',
              ],
              right: 1,
              why: 'A hidden recording of a call into an all-party state can break the law and hurts trust. Ask first, and tape the permission.',
            },
          ],
          record: 'In your own words: what did you weigh besides “is it true?”',
          after: 'Truth, harm, public interest and how you got it. Every hard privacy call is those four.',
        },
      },
      {
        note: {
          prompt: 'Write your own naming rule in two or three lines: when you would name a suspect, a minor or a victim, and when not.',
          example: 'I name an adult suspect once charged and when it informs the public. I don’t name minors or victims of sexual assault without a very strong reason and my editor’s okay.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Tell your editor what you will leave out',
          kind: 'write',
          prompt: 'Write 3 or 4 sentences to Rosalind. Jun’s fire story has the widow’s name from the fire marshal, but no word on her health. Say what you will print, what you will not guess at, and why.',
          starter: 'Rosalind, I have the fire story.',
          tests: [
            { name: 'Three or four sentences', sentences: [3, 4] },
            { name: 'Says what the fire marshal released', uses: 'fire marshal' },
            { name: 'Says her condition is not known', uses: '(not|n’t)\\s+(been\\s+)?(given|released|known|available|confirmed|said)|unknown|no word', flags: 'i' },
            { name: 'Says why, with a reason', uses: '\\bbecause\\b|\\bso that\\b|\\bsince\\b|\\bprivacy\\b', flags: 'i' },
            { name: 'Does not guess', lacks: '\\bprobably\\b|\\bI think she\\b|\\bneighbors say she\\b', flags: 'i' },
          ],
          hints: [
            'Start with what the fire marshal’s release says, including her name and the trip to the hospital.',
            'Say her condition has not been released, that you will not guess, and give the reason: health is private and a guess could be wrong.',
          ],
          solution: 'Rosalind, the fire marshal’s release names the owner and says she was taken to the hospital for smoke. Her condition has not been released. I will print only that and say the hospital has not given an update. I won’t guess at her health because it is private and a wrong guess could hurt her.',
          review: 'It should say what the official release states, say her condition is unknown, state the reason (privacy and accuracy) and not speculate.',
          after: 'A short note like that is exactly what an editor wants. It shows your call and your reason.',
        },
      },
    ],
    recap: [
      'Private facts: a true fact can still be a problem if it is private, highly offensive and not of public concern.',
      'Don’t invade private spaces or secretly record. Ask for consent on tape, because some states need everyone’s.',
      'An arrest is not guilt. Many newsrooms don’t name minors or sexual assault victims, though the law may allow it.',
      'Legal does not mean right. Weigh truth, harm, public interest and how you got the information.',
    ],
    words: [
      { term: 'public concern', means: 'a matter of legitimate interest to the community, such as how officials do their jobs' },
      { term: 'intrusion', means: 'invading someone’s private space or secretly recording them' },
      { term: 'one-party consent', means: 'a rule that you may record a call you are part of; most states follow it' },
      { term: 'all-party consent', means: 'a rule that everyone on a call must agree to its recording; about a dozen states' },
      { term: 'juvenile', means: 'a minor; many news organizations do not name them' },
    ],
    homework: {
      deed: 'Write your own naming and recording rules, in one page',
      how: '1) Look up your state’s recording law (search your state name plus “recording law”). Write what it says in two lines. 2) Read a local story that names a suspect, a minor or a victim. 3) Write a one-page note with your rule for naming and your rule for recording, each with one reason. 25 minutes.',
      link: 'https://www.rcfp.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'jour202-7',
    title: 'Fair use and permissions, worked through',
    minutes: 13,
    goals: [
      'Run the four fair use factors on a real case and reach a defensible answer',
      'Know who owns a photo or a freelancer’s story, and what a license can say',
      'Ask for permission in a short, clear email',
    ],
    steps: [
      {
        say: 'Every week someone says, “It’s on the internet, so I can use it.” That sentence has cost newsrooms real money. Today you learn to answer it properly.',
        board: {
          title: 'JOUR 202 · Lesson 7: Permissions',
          lines: [
            'Copyright starts the moment a work is created and fixed',
            'It covers expression, not bare facts',
            'Fair use is a defense, not a permission slip',
            'When unsure: ask, license or use something else',
          ],
        },
      },
      { say: 'Facts are free. That the board voted 5 to 2 belongs to no one. A writer’s description of the vote, or a photographer’s framing, belongs to them.' },
      {
        say: 'Fair use is in the law, Section 107. A judge weighs four factors together. No one factor wins alone, and nobody can tell you the result in advance.',
        board: {
          title: 'The four factors',
          lines: [
            '1. Purpose: news, criticism, teaching, or transforming it?',
            '2. Nature: factual work, or a creative one?',
            '3. Amount: how much, and is it the heart of the work?',
            '4. Market: does it replace the original for buyers?',
          ],
        },
      },
      { say: 'Let’s work one. Jun wants a local photographer’s picture of the flooded Mill Street bridge, posted on her page, as the lead photo.' },
      { say: 'Purpose: news, but no comment on the photo itself. Nature: a creative photograph. Amount: the whole picture. Market: she could have sold it to us.' },
      {
        check: {
          ask: 'Using that bridge photo whole, as the lead image, because it was on her public page. Which view is best?',
          replies: [
            'Safe: it is public, so it is free to use',
            'Risky: the factors lean against fair use, so ask her for a license or credit and pay',
            'Safe if you add a credit line',
          ],
          right: 1,
          why: 'Public does not mean free. The whole creative work, used for the same purpose it was made for, can replace a sale. A credit line is not permission.',
        },
      },
      { say: 'Compare Jun quoting two sentences of a book review in a story about the review. Purpose is commentary. Amount is small. That leans toward fair use.' },
      {
        say: 'Two cases to remember. In Harper & Row, 1985, a news magazine used about 300 words from a president’s unpublished memoir.',
        board: {
          title: 'Two cases to remember',
          lines: [
            'Harper & Row v. Nation (1985): 300 words, unpublished book',
            '  Not fair use: it took the core and hurt the first sale',
            'Campbell v. Acuff-Rose (1994): a parody can be fair use',
            '  because it changes the work into something new',
          ],
        },
      },
      { say: 'News use gets no free pass. The Nation was a magazine, and it still lost. Use as little as the story needs, and say where it came from.' },
      {
        say: 'Next, who owns what. A photographer owns her photo unless she took it as an employee. A freelancer owns her story unless a contract says otherwise.',
        board: {
          title: 'Who owns it',
          lines: [
            'Photo by an employee on the job: the employer (work for hire)',
            'Freelance photo or story: the freelancer, unless a contract says',
            'A license says what you may do, where, how long',
            'Credit alone is not permission',
          ],
        },
      },
      { say: 'A license is a deal with terms: how often, where, how long, how much. Read them. “Web use only” does not cover a print edition.' },
      {
        check: {
          ask: 'A photographer emails: “Sure, use it online.” Rosalind wants it in the Sunday print edition. What should Jun do?',
          replies: [
            'Use it. A yes is a yes.',
            'Reply and ask for print rights too, and keep the answer',
            'Use a screenshot of the web page instead',
          ],
          right: 1,
          why: 'Her permission was for online use. Print is a different use. A short follow-up email costs nothing, and the reply is your record.',
        },
      },
      { say: 'Some creators put a Creative Commons license on their work. It is a public set of permissions. Read which one: some forbid commercial use or changes.' },
      { say: 'The term of copyright matters too, because old works become free to use. A work made today lasts for the author’s life plus 70 years.' },
      {
        solve: {
          title: 'When does the term end?',
          prompt: 'A writer created a book in 1985 and died in 1990. Copyright lasts for the author’s life plus 70 years, through the end of that calendar year. In what year does the work enter the public domain on January 1?',
          answer: '2061',
          accept: ['2061.'],
          hints: [
            'Add 70 years to the year of the author’s death, 1990.',
            '1990 + 70 = 2060. The term runs through the end of 2060.',
          ],
          solution: '1990 + 70 = 2060. Protection lasts through December 31, 2060, so the work enters the public domain on January 1, 2061. (Rules differ for older works and for works made for hire.)',
          after: 'Good. Count the year of death, add 70, then go to the next January. Older works follow older rules, so check.',
        },
      },
      {
        note: {
          prompt: 'Write your own quick test for any image or text you did not make: what you would ask before using it.',
          example: 'Who made it? Do I have their written OK or a license? Is it only facts? If I can’t say yes, I ask, pay or use my own.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Ask for permission',
          kind: 'write',
          prompt: 'Write a short email of 3 or 4 sentences to the photographer. Ask to use her Mill Street bridge photo in the Courier’s print and online editions on one date. Offer a credit and say you will pay.',
          starter: 'Hi, I saw your photo.',
          tests: [
            { name: 'Three or four sentences', sentences: [3, 4] },
            { name: 'Names the photo, the bridge', uses: '\\bbridge\\b', flags: 'i' },
            { name: 'Says print and online', uses: '\\bprint\\b[\\s\\S]*\\bonline\\b|\\bonline\\b[\\s\\S]*\\bprint\\b', flags: 'i' },
            { name: 'Offers credit', uses: '\\bcredit', flags: 'i' },
            { name: 'Offers to pay', uses: '\\bpay\\b|\\bfee\\b|\\bcompensat', flags: 'i' },
          ],
          hints: [
            'Say who you are, which photo (the Mill Street bridge) and where it would run: print and online, one date.',
            'Finish with the credit you will give, that the Courier will pay a fee, and ask her to reply to confirm.',
          ],
          solution: 'Hello, I am a reporter at the Alder Falls Courier. We would like to run your photo of the flooded Mill Street bridge in our print and online editions on Sunday. We will credit you by name, and we will pay a fee. Could you reply to confirm that is all right and tell us your rate?',
          review: 'It should identify the sender, name the photo, state the uses (print and online, one date), offer credit and payment, and ask for a written reply.',
          after: 'Short, clear and complete. A yes in writing is your permission, and it is on file if anyone asks.',
        },
      },
    ],
    recap: [
      'Facts are free; the way a person expressed them is not. Public does not mean free.',
      'Fair use weighs four factors together: purpose, nature, amount and market effect. It is a defense, and the outcome is never certain.',
      'The photographer or freelancer usually owns the work. A license sets limits. Credit alone is not permission.',
      'When in doubt, ask in writing, name the exact use and keep the reply.',
    ],
    words: [
      { term: 'fair use', means: 'a defense that allows some use of copyrighted work without permission, judged on four factors' },
      { term: 'license', means: 'permission to use a work on stated terms: how, where, how long and for what price' },
      { term: 'work for hire', means: 'work made by an employee on the job, which the employer owns' },
      { term: 'public domain', means: 'works whose copyright has ended, free for anyone to use' },
      { term: 'Creative Commons', means: 'public licenses that let creators allow certain uses of their work in advance' },
    ],
    homework: {
      deed: 'Run the four factors on one real image or quote and write it up',
      how: '1) Choose a real news photo or quote used in a recent story. 2) Write one line for each fair use factor: purpose, nature, amount and market. 3) Write your guess: fair use, risky or license needed, with a reason. 4) Find the Creative Commons or copyright note on a site you use and write what it allows. 25 minutes.',
      link: 'https://www.copyright.gov/fair-use/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'jour202-8',
    title: 'Hard calls and source promises under pressure',
    minutes: 13,
    goals: [
      'Use a step-by-step method to reach an ethical decision and write down why',
      'Say what a promise of confidentiality can cost, and what to do if a subpoena comes',
      'Choose the right fix for an error: correction, clarification or retraction',
    ],
    steps: [
      {
        say: 'Here is the hard part of the job. The law tells you what you must not do. Ethics asks what you should do, and no one hands you the answer on deadline.',
        board: {
          title: 'JOUR 202 · Lesson 8: Hard calls',
          lines: [
            'The law is a floor, not a guide',
            'Use a method so you don’t decide on a gut flash',
            'Write down your reasons',
            'Your editor must be part of the call',
          ],
        },
      },
      { say: 'Here is the method I used for thirty years. Five steps, in order. It takes ten minutes and saves you from the mistake you regret at midnight.' },
      {
        say: 'Know the facts. Name who is affected. Look at the code. List your options. Decide, and write down your reason.',
        board: {
          title: 'A five-step method',
          lines: [
            '1. Facts: what do I know and what don’t I know?',
            '2. Who is affected: sources, subjects, readers, you?',
            '3. Principles: seek truth, minimize harm, act independently,',
            '   be accountable (the SPJ code)',
            '4. Options: at least three  5. Decide, and say why',
          ],
        },
      },
      { say: 'Let me give you a case. A man tells Jun that the school’s bus company has been skipping safety checks. He will talk only if his name is kept secret.' },
      { say: 'Facts: one worker, no documents. Affected: his job, the company, the children, the readers. Principles: truth, and minimizing harm to a source.' },
      {
        check: {
          ask: 'The worker has no documents, and he knows of the skipped checks only from what coworkers said. What is the best step first?',
          replies: [
            'Print his claim, with his name hidden',
            'Look for records or a second source who saw it, before promising anything',
            'Tell the bus company he talked to you',
          ],
          right: 1,
          why: 'Secondhand claims, unsupported, are weak ground for a promise or a story. Find inspection logs, state records or a firsthand witness, then decide on anonymity.',
        },
      },
      {
        say: 'Now the promise itself. In Cohen v. Cowles Media (1991), the Court let a source sue a paper that broke its promise of confidentiality.',
        board: {
          title: 'The cost of a promise',
          lines: [
            'A broken promise can be a legal claim (Cohen v. Cowles, 1991)',
            'Promise only what you and your editor will keep',
            'A subpoena may demand your notes and source',
            'Shield laws vary by state; there is no federal one',
          ],
        },
      },
      { say: 'If a subpoena arrives, don’t ignore it or answer alone. Call your editor, the paper’s lawyer and a press-law group like the Reporters Committee.' },
      { say: 'Do not delete notes or files either. Destroying them after a subpoena can be a serious offense. Keep everything, and let the lawyers decide.' },
      {
        say: 'The same goes for a lawyer’s letter threatening a suit. Here is what to do the day it lands on your desk.',
        board: {
          title: 'A subpoena or a legal threat arrives',
          lines: [
            'Tell your editor now',
            'Keep every note, file, text and draft: delete nothing',
            'Do not reply to the other side yourself',
            'Let the paper’s lawyer, or a press-law group, answer',
          ],
        },
      },
      { say: 'Reporters get into trouble by being clever, not careless. Hand the matter up the line and keep working on the story.' },
      {
        check: {
          ask: 'A subpoena arrives asking for Jun’s notes on the bus story. What should he do first?',
          replies: [
            'Delete the notes so nothing can be taken',
            'Call his editor and the paper’s lawyer, and keep every note and file',
            'Hand over the notes to be polite',
          ],
          right: 1,
          why: 'Never delete after a subpoena. Preserve everything and get legal counsel. A lawyer, not a reporter alone, decides how to respond.',
        },
      },
      {
        lab: {
          title: 'The hard-call method at the copy desk',
          at: 1,
          intro: 'Come over to the copy desk. Rosalind has a decision sheet and a pencil. Work the bus case through the five steps.',
          steps: [
            {
              do: 'Write down the facts',
              see: 'Facts: one bus worker says safety checks were skipped for months. No records. No second source yet. The company has not been asked to comment.',
            },
            {
              do: 'List who is affected',
              see: 'The worker could lose his job. Children ride the buses. The company’s name could be harmed if the claim is false. Readers want to know.',
            },
            {
              do: 'Pick the principle that matters most here',
              ask: 'Which principle most requires you to do more reporting first?',
              replies: [
                'Seek truth and report it',
                'Be accountable and transparent',
                'Act independently',
              ],
              right: 0,
              why: 'One unsupported voice isn’t yet the truth. Seek truth means verifying before publishing, and the safety of children raises the stakes for getting it right.',
            },
            {
              do: 'Choose your option',
              ask: 'Which option do you choose?',
              replies: [
                'Run it now before a rival does',
                'Hold it, request inspection records, and ask the company for comment',
                'Drop the story',
              ],
              right: 1,
              why: 'There is a real public-safety issue, so don’t drop it. But a rush with one source risks error and libel. Gather proof and ask for comment first.',
            },
            {
              do: 'Write your reason in one line',
              see: 'Rosalind’s sheet reads: “Holding for records and a second source. Children’s safety matters, and so does being right. Editor informed.” That is the written reason.',
            },
          ],
          record: 'In your own words: what did the five steps stop you from doing?',
          after: 'The method made you slow down, and slowing down is the whole point. A written reason also protects you later.',
        },
      },
      { say: 'Last, fixing an error. A correction fixes a fact. A clarification explains something unclear. A retraction withdraws a story that was basically wrong.' },
      { say: 'Use the smallest tool that tells the truth. A wrong date gets a correction. A story built on a forged document gets a retraction.' },
      {
        explain: {
          ask: 'Explain the five-step method and why you write down your reason.',
          look: ['facts', 'affected', 'principles', 'options', 'reason'],
          model: 'Get the facts, name who is affected, check the code’s principles, list options and choose one. Writing the reason makes you think and shows an editor or a court that the call was careful.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the decision note',
          kind: 'write',
          prompt: 'Write 4 or 5 sentences to Rosalind about the bus story. Say what you know, who could be hurt, what you will do before running it, and why.',
          starter: 'Rosalind, about the bus story.',
          tests: [
            { name: 'Four or five sentences', sentences: [4, 5] },
            { name: 'Says what is known: one worker, no records', uses: '\\bone\\b[\\s\\S]*\\b(worker|source)\\b|\\bno\\s+(records|documents)\\b', flags: 'i' },
            { name: 'Names who could be hurt', uses: '\\bchildren\\b|\\bstudents\\b|\\bworker\\b|\\bcompany\\b', flags: 'i' },
            { name: 'Says the next step: records or a second source', uses: '\\brecords\\b|\\bsecond source\\b|\\bcomment\\b', flags: 'i' },
            { name: 'Gives a reason', uses: '\\bbecause\\b|\\bso that\\b|\\bsince\\b', flags: 'i' },
          ],
          hints: [
            'Say what you know now: one worker, no records, and the company has not been asked.',
            'Say who could be hurt, then what you will get first (inspection records, a second source, the company’s comment) and give your reason.',
          ],
          solution: 'Rosalind, I have one worker who says the bus checks were skipped, and no records yet. The worker could lose his job, the company could be wrongly harmed, and children ride those buses. I will request the state inspection records, look for a second source and ask the company for comment before we run anything. I am holding the story because one voice is not enough to be sure.',
          review: 'It should state what is known and not known, name who is affected, give the next steps (records, second source, comment) and a reason for holding.',
          after: 'That is a decision note an editor can trust. It shows your facts, your concern and your plan.',
        },
      },
    ],
    recap: [
      'Use the five steps: facts, who is affected, principles, options, decision with a written reason. Involve your editor.',
      'A promise of confidentiality binds you, and a broken one can bring a lawsuit. Promise only what you can keep.',
      'If a subpoena comes, keep everything, delete nothing, and call your editor and the paper’s lawyer.',
      'Fix errors with the smallest honest tool: a correction, a clarification or a retraction.',
    ],
    words: [
      { term: 'subpoena', means: 'a legal order to give testimony or hand over records' },
      { term: 'confidentiality', means: 'a promise to keep a source’s identity secret' },
      { term: 'SPJ code', means: 'the Society of Professional Journalists’ ethics code: seek truth, minimize harm, act independently, be accountable' },
      { term: 'retraction', means: 'a notice withdrawing a story that was seriously wrong' },
      { term: 'decision note', means: 'a short written record of a hard call, with the facts and the reason' },
    ],
    homework: {
      deed: 'Work one real ethics dilemma through the five steps in writing',
      how: '1) Read the SPJ Code of Ethics. 2) Pick a real or imagined dilemma (a source asks for anonymity, a photo shows a grieving family). 3) Write the five steps in a page: facts, who is affected, principles, three options, your decision and reason. 4) Note who you would tell first. 30 minutes.',
      link: 'https://www.spj.org/ethicscode.asp',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'jour202-9',
    title: 'The pre-publication legal read',
    minutes: 14,
    goals: [
      'Do a legal read of a story before it runs, using a flag list',
      'Write a short memo that tells an editor what is risky and what to do',
      'Know when to take a story to a lawyer, and what to bring',
    ],
    steps: [
      {
        say: 'A day on the job. Your editor hands you a story about a landlord: “Give it a legal read before it goes.” Most papers do this for big stories.',
        board: {
          title: 'JOUR 202 · Lesson 9: The legal read',
          lines: [
            'A second pair of eyes, before the story runs',
            'Done by an editor, and by a lawyer on big stories',
            'The tool: a flag list and a short memo',
            'The goal: fix problems early, not win in court',
          ],
        },
      },
      { say: 'The story: landlord Ina Voss has 31 code violations on her rental buildings. Jun has the city’s inspection records and two tenants on the record.' },
      { say: 'You read it slowly. At each claim you ask: where does this come from, and is that source in the file? Your flag list keeps you honest.' },
      { say: 'A flag is not a verdict. It is a note that says, “look here.” Most flags end in a small fix, such as a source named or a word cut.' },
      {
        say: 'Newsrooms keep a short checklist. Yours might be a page in a shared document. Here is the one I would hand a new editor.',
        board: {
          title: 'The flag list',
          lines: [
            'Accusation: of a crime, cheating or incompetence?',
            'Source: record, named witness, or anonymous?',
            'Reply: did we call the person, and when?',
            'Photos, headline, caption: do they match the story?',
            'Private facts, minors, recordings, borrowed material?',
          ],
        },
      },
      { say: 'Two tenants say Voss “ignores every complaint.” That is their opinion, but it is also checkable. Did she answer complaints? The city file may show it.' },
      {
        check: {
          ask: 'A tenant says on the record, “Ina Voss lies to the city about repairs.” The file shows no such false filing. What do you flag?',
          replies: [
            'Nothing. It is a quote, so it is safe',
            'The quote: it accuses her of lying, and a quote does not make a false claim safe',
            'Only the tenant’s name',
          ],
          right: 1,
          why: 'Repeating a defamatory claim in a quote can still be libel. If the paper can’t support the claim, cut it or reframe it as the tenant’s complaint with the record beside it.',
        },
      },
      { say: 'Jun called Voss twice and got no reply. The story says, “Voss did not respond to calls on Monday and Tuesday.” That is fair, and it is dated.' },
      { say: 'Check the dates and numbers too. A wrong date or a wrong total is a small error, but it is the kind that lets a plaintiff say the paper was careless.' },
      { say: 'Now the headline: “Landlord Cheats Tenants.” The story proves 31 violations, not cheating. You flag it and offer “Landlord Faces 31 Code Violations.”' },
      {
        say: 'Then the photo: Voss on her porch, taken from the sidewalk. A public view, no intrusion. The caption says only who she is and where.',
        board: {
          title: 'Photo and caption check',
          lines: [
            'Taken from a public place, or on private property?',
            'Does the caption say more than the picture shows?',
            'Is the person tied to a claim the story cannot prove?',
            'Do we have rights to use it?',
          ],
        },
      },
      {
        check: {
          ask: 'The photo caption reads, “Voss at the building where tenants say mold made children sick.” The story has no health records. What is the best fix?',
          replies: [
            'Leave it. The tenants said it',
            'Cut the health claim from the caption, or support it with a record',
            'Remove the photo of Voss from the story entirely',
          ],
          right: 1,
          why: 'A caption is a claim, and a photo ties it to a face. Without a record the claim is weak. Keep what you can prove, and say who says what.',
        },
      },
      {
        say: 'Finally, the memo. Write short. List each flag, the page or paragraph, what you did or suggest, and what is still open. Your editor can act on a list.',
        board: {
          title: 'The legal-read memo',
          lines: [
            'To, from, story, date, time of the read',
            'Each flag: where, what, your suggested fix',
            'What is confirmed and what is open',
            'Whether it needs a lawyer before it runs',
          ],
        },
      },
      {
        say: 'When does a lawyer see it? A story that accuses someone of a crime, rests on one anonymous source, or draws a threat to sue.',
      },
      {
        lab: {
          title: 'The legal read at the copy desk',
          at: 1,
          intro: 'Come over to the copy desk. Rosalind has printed the Voss story with a red pencil beside it. Make three flags and decide the story’s status.',
          steps: [
            {
              do: 'Read paragraph six',
              see: '“Voss, who has a history of fraud, owns nine buildings.” Nothing else in the story or the file mentions fraud. Jun says he heard it from a tenant.',
            },
            {
              do: 'Decide on the flag',
              ask: 'What does your pencil say?',
              replies: [
                'Keep it. A tenant said it',
                'Flag: fraud claim with no record; cut it unless a court record is found',
                'Change “fraud” to “allegedly dishonest”',
              ],
              right: 1,
              why: 'A claim of fraud is a claim of a crime. No record means no support. Softening it does not fix it. Cut it or find the court file.',
            },
            {
              do: 'Read paragraph nine',
              see: '“According to city records, 31 violations were open on Voss’s properties as of March 3, including 9 for heating.” Jun attached the printout.',
            },
            {
              do: 'Decide on the flag',
              ask: 'What is the status of this paragraph?',
              replies: [
                'Cleared: attributed, dated and backed by a record in the file',
                'Cut it. Records are risky',
                'Hold it until Voss agrees',
              ],
              right: 0,
              why: 'It says what the record says and when. A printout in the file is what the lawyer will ask to see. Voss’s approval is not required.',
            },
            {
              do: 'Decide the story’s status',
              ask: 'The headline and one paragraph are flagged. What do you tell the editor?',
              replies: [
                'Run it tonight as it stands',
                'Fix the two flags, then it can run; no lawyer needed unless Voss sends a letter',
                'Kill the story',
              ],
              right: 1,
              why: 'The problems are fixable and the rest is documented. State clearly what must change, and what you would do if she objects.',
            },
          ],
          record: 'In your own words: what did the flag list help you notice?',
          after: 'The list makes you ask the same questions of every story. That habit is how papers stay out of court.',
        },
      },
      {
        explain: {
          ask: 'Explain what a legal read is, and what a good memo to an editor contains.',
          look: ['flag', 'source', 'record', 'reply', 'fix'],
          model: 'A legal read is a careful check of a story before it runs. A good memo lists each flag with where it is, what to fix, what is confirmed, what is open and whether a lawyer is needed.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the memo',
          kind: 'write',
          prompt: 'Write a memo of 4 or 5 sentences to the editor on the Voss story. Name the headline flag and the fraud flag, say what you changed, and say the story can run.',
          starter: 'Editor, here is my read of the Voss story.',
          tests: [
            { name: 'Four or five sentences', sentences: [4, 5] },
            { name: 'Flags the headline', uses: '\\bheadline\\b', flags: 'i' },
            { name: 'Flags the fraud claim', uses: '\\bfraud\\b', flags: 'i' },
            { name: 'Says what was changed or cut', uses: '\\bcut\\b|\\bchanged\\b|\\bremoved\\b|\\brevised\\b|\\breplaced\\b', flags: 'i' },
            { name: 'Says it can run', uses: '\\bcan run\\b|\\bready to run\\b|\\bokay to run\\b|\\bcleared to run\\b|\\bcan go\\b', flags: 'i' },
          ],
          hints: [
            'Name the two problems: the headline “Landlord Cheats Tenants” and the line about fraud with no record.',
            'Say you changed the headline and cut the fraud line, then end by saying the story can run.',
          ],
          solution: 'Editor, I flagged two problems in the Voss story. The headline said “Landlord Cheats Tenants,” but the records show 31 violations, so I changed it to “Landlord Faces 31 Code Violations.” I cut the line about a history of fraud because nothing in the file supports it. With those changes the rest is attributed to city records, and the story can run.',
          review: 'It should name both flags, say what was changed, and give a clear status. It should be short and specific.',
          after: 'Clear, short and actionable. That is the memo your editor will ask for the next time.',
        },
      },
    ],
    recap: [
      'A legal read checks each claim for its source, the person’s reply, the headline, the photo and the caption before the story runs.',
      'A quote doesn’t make a defamatory claim safe. Cut it or support it with a record.',
      'Write a short memo: each flag, the fix, what is confirmed and what is open. Say plainly whether the story can run.',
      'Send the story to a lawyer if it accuses someone of a crime, rests on one anonymous source or draws a legal threat.',
    ],
    words: [
      { term: 'legal read', means: 'a careful check of a story for legal risk before it is published' },
      { term: 'flag', means: 'a note marking a claim, line or photo that needs checking or fixing' },
      { term: 'code violation', means: 'a breach of a city’s building, housing or safety rules, found by an inspector' },
      { term: 'caption', means: 'the words beside a photo; it is a claim readers will believe' },
      { term: 'memo', means: 'a short written note to a colleague about a decision or a finding' },
    ],
    homework: {
      deed: 'Do a legal read on one real news story and write a memo',
      how: '1) Pick a real local story with an accusation in it. 2) Make your own flag list from the board in this lesson. 3) Go through the story and mark three flags with where they are. 4) Write a 5-line memo: flags, fixes, what is open and your call on whether a lawyer should see it. 30 minutes.',
      link: 'https://www.spj.org/ethicscode.asp',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'jour202-10',
    title: 'When a lawyer’s letter arrives',
    minutes: 14,
    goals: [
      'Say the steps to take the day a legal threat or complaint arrives',
      'Judge whether a complaint calls for a correction, a clarification or a defense',
      'Keep a corrections log and read its numbers',
    ],
    steps: [
      {
        say: 'Every newsroom gets the letter one day. It says the story is false and defamatory. Your heart beats faster. That is normal. Now be calm.',
        board: {
          title: 'JOUR 202 · Lesson 10: The letter',
          lines: [
            'Stay calm; do not answer it yourself',
            'Tell your editor and the paper’s lawyer now',
            'Preserve everything; delete nothing',
            'Check the story again, honestly',
          ],
        },
      },
      { say: 'The case: Ina Voss’s lawyer writes. The letter says the headline is false, demands a retraction in seven days and says Voss may sue.' },
      { say: 'Step one is nearly always the same: tell the editor within the hour. Jun does. He doesn’t call Voss’s lawyer, and he posts nothing about it.' },
      { say: 'Do not talk about it on social media or in the break room either. A casual remark can be read aloud later.' },
      {
        say: 'Step two is to preserve. A court can expect you to keep what you have: notes, emails, drafts, texts, recordings, even a phone’s voice memo.',
        board: {
          title: 'Preserve it all',
          lines: [
            'Notes, drafts and every version of the story',
            'Emails, texts, chats and voice memos with sources',
            'The records and printouts you relied on',
            'Turn off auto-delete; ask the lawyer how to store it',
          ],
        },
      },
      {
        check: {
          ask: 'The letter arrives. Jun’s phone deletes texts after thirty days. What is the best move?',
          replies: [
            'Do nothing. The texts are old news',
            'Turn off auto-delete and tell the editor, so everything is kept',
            'Delete the texts that look bad',
          ],
          right: 1,
          why: 'Keep everything once a legal threat is possible. Destroying records after a letter can be treated as a serious wrong and makes the case look worse.',
        },
      },
      { say: 'Step three: reread the story with fresh eyes, and with your notes. Is each claim supported? Did a headline run ahead of the facts? Be honest.' },
      {
        say: 'Rosalind finds it. The headline said “Cheats Tenants,” and the story shows violations, not cheating. The record supports less than the headline.',
      },
      { say: 'That decides the response. Some complaints are right. If part of a story is wrong, correct it fast, in public, and tell the lawyer you did.' },
      {
        say: 'Here is the menu. Your editor and your lawyer choose. A reporter never answers the lawyer alone.',
        board: {
          title: 'Responses, smallest first',
          lines: [
            'No change: the story is accurate and supported',
            'Clarification: something unclear, not wrong',
            'Correction: a fact or a headline was wrong',
            'Retraction: the story cannot be supported at all',
            'The lawyer’s reply goes out under the lawyer’s name',
          ],
        },
      },
      {
        check: {
          ask: 'The headline overreached, but every fact in the story is backed by a record. Which response fits best?',
          replies: [
            'A retraction of the entire story',
            'A correction of the headline, with the story left standing',
            'No response at all, since the story is accurate',
          ],
          right: 1,
          why: 'The error is limited to the headline. A correction fixes it, the supported story stays up, and the fix itself shows good faith.',
        },
      },
      {
        say: 'Some states have retraction laws. A prompt, prominent correction after a demand can limit what a plaintiff may recover. So move fast.',
      },
      { say: 'Many states also have anti-SLAPP laws, which let a court throw out a weak suit meant to silence reporting. Your lawyer will know yours.' },
      {
        say: 'A corrections log helps all year. Each line: date, story, what was wrong, who found it, how it was fixed. Editors read the totals for patterns.',
        board: {
          title: 'The corrections log',
          lines: [
            'Date and story link',
            'The error, in one line',
            'Who caught it and how',
            'The fix, and the date it ran',
            'Cause: name, number, headline, caption, source',
          ],
        },
      },
      {
        solve: {
          title: 'Reading the log',
          prompt: 'The Courier ran 312 stories in a month and printed 6 corrections. How many corrections is that for every 100 stories? Round to one decimal.',
          answer: 1.9,
          tolerance: 0.05,
          unit: 'per 100 stories',
          hints: [
            'Divide corrections by stories: 6 ÷ 312.',
            'Multiply by 100 to get a rate per 100 stories. 6 ÷ 312 × 100 is about 1.92.',
          ],
          solution: '6 ÷ 312 = 0.01923. Times 100 is 1.92, so about 1.9 corrections for every 100 stories. A newsroom watches the rate and the causes, not just the count.',
          after: 'Good. A rate lets you compare months of different size. The causes in the log show where to train.',
        },
      },
      {
        note: {
          prompt: 'Write the three things you will do first if a legal letter or a threat arrives about something you wrote.',
          example: 'Tell my editor right away. Keep every note and message and turn off auto-delete. Do not reply to the lawyer myself.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the incident note',
          kind: 'write',
          prompt: 'Write 4 or 5 sentences to the editor. A lawyer’s letter arrived about the Voss story. Say what you have preserved, what you found in the headline, and what you suggest.',
          starter: 'Editor, a letter arrived about the Voss story.',
          tests: [
            { name: 'Four or five sentences', sentences: [4, 5] },
            { name: 'Says the letter came from Voss’s lawyer', uses: '\\blawyer\\b|\\battorney\\b', flags: 'i' },
            { name: 'Says records are kept', uses: '\\bpreserv|\\bkept\\b|\\bkeeping\\b|\\bsaved\\b', flags: 'i' },
            { name: 'Names the headline problem', uses: '\\bheadline\\b', flags: 'i' },
            { name: 'Suggests a correction', uses: '\\bcorrection\\b', flags: 'i' },
          ],
          hints: [
            'Say the letter came from Voss’s lawyer and that you have kept all notes, drafts and messages.',
            'Say the headline said more than the records show, and suggest a correction, with the lawyer and editor to decide.',
          ],
          solution: 'Editor, a letter from Ina Voss’s lawyer arrived today demanding a retraction of the landlord story. I have preserved all my notes, drafts, emails and texts and turned off auto-delete. Rereading the story, I found that the headline said “cheats” while the records show only code violations. I suggest a correction of the headline, and I will leave any reply to the lawyer to you and the paper’s counsel.',
          review: 'It should report the letter and its source, say records are preserved, name the headline problem, suggest a correction and leave the reply to the editor and counsel.',
          after: 'That note reports what happened, what you did and what you think, in order. It is what a lawyer would want to read first.',
        },
      },
    ],
    recap: [
      'When a legal letter arrives: tell the editor, preserve everything, reread the story honestly, and let the lawyer reply.',
      'Match the response to the fault: no change, clarification, correction or retraction. Fix real errors fast and in public.',
      'Retraction and anti-SLAPP laws exist in some states. Your lawyer knows your state’s version.',
      'Keep a corrections log with the cause of each error. Read the rate and the patterns.',
    ],
    words: [
      { term: 'demand letter', means: 'a letter from a lawyer demanding a change, such as a retraction, and threatening a suit' },
      { term: 'preserve', means: 'keep all records that might matter, and delete none of them' },
      { term: 'corrections log', means: 'a running record of errors, their causes and how they were fixed' },
      { term: 'anti-SLAPP law', means: 'a state law letting courts dismiss weak suits meant to silence reporting or speech' },
      { term: 'counsel', means: 'a lawyer who advises or represents the paper' },
    ],
    homework: {
      deed: 'Write a one-page “if a legal letter arrives” plan and start a corrections log',
      how: '1) Write a one-page plan in five numbered steps for what you would do if a lawyer’s letter arrived about your work. 2) Find your state’s retraction or anti-SLAPP law with a quick search and write one line on what you found. 3) Make a corrections log as a spreadsheet with the five columns from the board. 4) Log one real correction from a news site. 30 minutes.',
      link: 'https://www.rcfp.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'jour202-11',
    title: 'Comments, sponsors and the side gig',
    minutes: 13,
    goals: [
      'Say who is responsible for user comments, and for your own posts',
      'Label sponsored content so readers are not misled',
      'Read a freelance contract for rights, pay and promises you are making',
    ],
    steps: [
      {
        say: 'Not everyone who publishes works at a newspaper. A bakery posts online, a student runs a blog, a freelancer sells stories. The same law reaches all.',
        board: {
          title: 'JOUR 202 · Lesson 11: Beyond the newsroom',
          lines: [
            'Your own words: you are the publisher',
            'Other people’s comments: different rules',
            'Paid or free gifts: tell readers',
            'Freelance work: read the contract',
          ],
        },
      },
      { say: 'Start with comments. Under a federal law called Section 230, a website is generally not treated as the publisher of what other users post.' },
      { say: 'That is why a news site is not sued for every reader comment. But it does not cover your own words. A post you write is yours.' },
      { say: 'A site that promises something can be held to it. If it says it checks every comment, it should. Say only what you will really do.' },
      {
        say: 'It also does not mean you must ignore bad comments. You may set rules and remove what breaks them. A clear policy tells people what to expect.',
        board: {
          title: 'A comment policy says',
          lines: [
            'What is allowed: on topic, civil, signed',
            'What is removed: threats, harassment, spam',
            'Who decides, and how to report a comment',
            'That the site does not check what users claim',
          ],
        },
      },
      {
        check: {
          ask: 'A reader comment on the Courier’s site accuses a named neighbor of theft. Under Section 230, who is generally responsible for that comment?',
          replies: [
            'The Courier, because it hosts the comment',
            'The reader who wrote it, though the Courier may still remove it under its rules',
            'No one, because it is only a comment',
          ],
          right: 1,
          why: 'Section 230 generally keeps the site from being treated as the speaker of a user’s words. The writer is responsible, and the site may remove it. Check with a lawyer for special cases.',
        },
      },
      { say: 'The line shifts when you write the words yourself, or add your own claims to a reshare. Then it is your statement.' },
      {
        say: 'Now sponsors. If a company pays you or gives you a free product to post about, readers should know. The Federal Trade Commission requires it.',
        board: {
          title: 'Disclosing a sponsor',
          lines: [
            'Say it plainly: “Sponsored,” “Ad,” or “Paid partnership”',
            'Put it where readers see it first, not buried in tags',
            'Free products and trips count as payment',
            'Your honest opinion still has to be honest',
          ],
        },
      },
      { say: 'A bakery owner posting about her own bread is advertising, and people know it. A freelancer posting a paid review of a bakery must say it was paid.' },
      { say: 'The rule is the same for a company and a student: if there is a connection a reader would not expect, say it.' },
      {
        check: {
          ask: 'A blogger gets a free pair of shoes and writes a review. The only disclosure is “#sp” at the bottom of a long post. What is the best advice?',
          replies: [
            'It is fine. A hashtag is enough',
            'Put a clear line near the top, such as “The shoes were a free gift from the company”',
            'Delete the hashtag so nobody asks',
          ],
          right: 1,
          why: 'A disclosure must be easy to see and easy to understand. A hidden or vague tag does not do that. Plain words near the top do.',
        },
      },
      { say: 'Now the side gig. A freelancer sells a story to a magazine. Before you sign, read what rights you give away, what you are paid and what you promise.' },
      {
        say: 'Many contracts have an indemnity clause: if the story causes a suit, you pay. That is why accuracy and records matter for a freelancer.',
        board: {
          title: 'Read the contract for',
          lines: [
            'Rights: first use only, or all rights forever?',
            'Pay: the amount, the date, and a kill fee',
            'Indemnity: do you promise to cover legal costs?',
            'Credit, edits and who owns the photos',
          ],
        },
      },
      { say: 'A kill fee is money paid if the publication cancels your story. Ask for one in writing. If you don’t understand a clause, ask before you sign.' },
      {
        lab: {
          title: 'Three beyond-the-newsroom cases',
          at: 0,
          intro: 'Come to the demonstration table. Jun has three cards from people who publish outside a newsroom. Say what each one should do.',
          steps: [
            {
              do: 'Read card one: the bakery',
              see: 'Marlow’s Bakery runs a social media page. A customer comments that the owner’s nephew “steals from the register.” The owner wants to know if she is liable for it.',
            },
            {
              do: 'Decide on the advice',
              ask: 'What is the best advice for the owner?',
              replies: [
                'She is responsible for every comment, so close the page',
                'She is generally not the publisher of the comment, but may remove it under a posted policy',
                'She must reply and agree with it',
              ],
              right: 1,
              why: 'A page owner is generally not treated as the publisher of another user’s comment. Removing it and posting a policy is sensible. Her own posts remain her responsibility.',
            },
            {
              do: 'Read card two: a paid post',
              see: 'A student with 5,000 followers is paid $200 by a coffee company to post about a new drink. She plans to write only, “Loving this new drink!”',
            },
            {
              do: 'Decide on the wording',
              ask: 'What should she add?',
              replies: [
                'Nothing. Her opinion is her own',
                'A clear note near the post: “Ad: paid by the company”',
              ],
              right: 1,
              why: 'Readers must be told of a paid relationship, plainly and where they will see it. Without it, the post can mislead people.',
            },
            {
              do: 'Read card three: a contract',
              see: 'A magazine offers Jun $400 for a freelance piece. The contract gives it “all rights, in all media, forever” and says he will pay any legal costs if the piece draws a suit.',
            },
            {
              do: 'Decide what to ask for',
              ask: 'What should Jun do before signing?',
              replies: [
                'Sign. $400 is $400',
                'Ask to limit rights, add a kill fee and narrow the indemnity; get advice if unsure',
              ],
              right: 1,
              why: 'Rights, kill fees and indemnity are all negotiable. A clause you do not understand deserves a question before a signature.',
            },
          ],
          record: 'In your own words: who is responsible for what in these three cases?',
          after: 'You are responsible for what you write and for what you promise. A clear policy, a plain label and a careful read protect you.',
        },
      },
      {
        note: {
          prompt: 'Write one line each: your rule for comments, your rule for sponsors, and one clause you would check in any contract.',
          example: 'Remove threats and spam. Say plainly when I was paid or given something. Check who owns the rights and who pays legal costs.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the comment policy',
          kind: 'write',
          prompt: 'Write a comment policy of 3 or 4 sentences for Marlow’s Bakery’s page. Say what is welcome, what will be removed, and how to report a comment.',
          starter: 'Comments are welcome.',
          tests: [
            { name: 'Three or four sentences', sentences: [3, 4] },
            { name: 'Says what is removed', uses: '\\bremove|\\bdelete', flags: 'i' },
            { name: 'Names threats, harassment or spam', uses: '\\bthreat|\\bharass|\\bspam|\\babus', flags: 'i' },
            { name: 'Says how to report', uses: '\\breport\\b|\\bmessage us\\b|\\bemail\\b|\\bcontact\\b', flags: 'i' },
            { name: 'Says what is welcome', uses: '\\bwelcome\\b|\\bkind\\b|\\bcivil\\b|\\brespectful\\b|\\bhonest\\b', flags: 'i' },
          ],
          hints: [
            'Start with what is welcome: respectful comments about the bakery.',
            'Then say what will be removed (threats, harassment, spam) and where to report a comment, such as an email address.',
          ],
          solution: 'Respectful comments about our bread, our service and our shop are welcome here. We will remove threats, harassment, spam and personal attacks on named people. To report a comment, message us or email the shop, and we will look at it quickly. We cannot check every claim a commenter makes, so please judge them for yourself.',
          review: 'It should say what is welcome, what is removed (threats, harassment, spam), how to report, and that the page does not verify user claims.',
          after: 'Short, plain and fair. A policy like that, posted where people see it, is half the protection.',
        },
      },
    ],
    recap: [
      'Under Section 230, a site is generally not the publisher of users’ comments. Your own posts and reshared claims are yours.',
      'Post a comment policy: what is welcome, what is removed, and how to report a comment.',
      'Tell readers plainly and near the top when a post is paid or a product was free.',
      'Read a freelance contract for rights, pay, a kill fee and indemnity before you sign.',
    ],
    words: [
      { term: 'Section 230', means: 'a federal law that generally keeps websites from being treated as the publisher of what other users post' },
      { term: 'disclosure', means: 'a plain statement that a post was paid for, or that a gift was received' },
      { term: 'indemnity clause', means: 'a contract term in which you agree to cover the other side’s legal costs if a suit follows' },
      { term: 'kill fee', means: 'money paid to a freelancer when a publication cancels an assigned story' },
      { term: 'all rights', means: 'a contract term that gives a publisher every use of your work, often forever' },
    ],
    homework: {
      deed: 'Write a comment policy and a sponsor-disclosure line for a page you know',
      how: '1) Choose a real page you run or know well (a club, team or small shop). 2) Write a four-sentence comment policy like the one in class. 3) Write a one-line disclosure for a paid or gifted post. 4) Read a sample freelance contract online and list three clauses you would check. 25 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'jour202-12',
    title: 'Conflicts, gifts and the standards memo',
    minutes: 14,
    goals: [
      'Spot a conflict of interest and say what a reporter should do about it',
      'Apply a gifts rule and a rule for new tools, including AI, to real cases',
      'Write a short disclosure to an editor, so the choice is theirs to make',
    ],
    steps: [
      {
        say: 'You can follow every law and still lose readers’ trust. A newsroom’s standards cover the gap: who covers what, what you accept, what you must tell.',
        board: {
          title: 'JOUR 202 · Lesson 12: Standards',
          lines: [
            'A conflict is a tie that could sway your coverage',
            'Appearances count as well as facts',
            'Tell your editor early, in writing',
            'The editor decides; you don’t decide alone',
          ],
        },
      },
      { say: 'The case. Jun’s cousin sits on the Alder Falls zoning board. A story is coming about a controversial vote that the board will take next month.' },
      { say: 'Jun says, “I can be fair.” He may be. But readers can’t see inside his head. They see the family tie.' },
      { say: 'So the test is not “am I fair?” It is “would a reasonable reader doubt that I am?” If yes, you tell your editor.' },
      { say: 'Trust is the paper’s main asset. A conflict that readers discover on their own costs more than one we tell them about up front.' },
      {
        say: 'Newsrooms use a disclosure form. It is short. The reporter says what the tie is, which story it touches, and what he proposes.',
        board: {
          title: 'A conflict disclosure',
          lines: [
            'Who: you, and the person you are tied to',
            'What the tie is: family, money, friendship, a job',
            'Which story or beat it touches',
            'What you propose, and the date you told your editor',
          ],
        },
      },
      {
        check: {
          ask: 'Jun’s cousin sits on the board he is assigned to cover. What is the best step?',
          replies: [
            'Say nothing; he can be fair',
            'Tell the editor in writing and let the editor reassign him or set rules for the coverage',
            'Cover it and mention the cousin in a footnote only',
          ],
          right: 1,
          why: 'The editor, not the reporter, weighs the conflict. Telling early lets the editor reassign the story or add safeguards. Silence is the worst choice.',
        },
      },
      { say: 'Now gifts. A restaurant offers Jun a free meal “to say thanks” after a kind story. Most newsrooms say no, or require you to pay your own way.' },
      { say: 'Papers differ on small things. Some allow a pen or a cup of coffee, some allow nothing. That is why you ask for the policy in writing.' },
      {
        say: 'Rule of thumb: would a reader think the gift bought a kind word? Coffee at a press event is minor. A free meal, a trip or a ticket is not.',
        board: {
          title: 'Gifts: a simple rule',
          lines: [
            'Pay your own way when you can',
            'Decline gifts; return what you cannot decline',
            'Tell your editor about anything offered',
            'A policy beats a guess: ask for the paper’s own',
          ],
        },
      },
      {
        check: {
          ask: 'A company gives every reporter at its press event a $150 gift card. What should Jun do?',
          replies: [
            'Keep it. Everyone got one',
            'Decline it or give it back, and tell his editor',
            'Use it, but only on weekends',
          ],
          right: 1,
          why: 'A gift of real value can look like influence even if it isn’t. Returning it and telling the editor protects Jun and the paper.',
        },
      },
      { say: 'New tools raise new questions. Many newsrooms have an AI policy. Ask for yours. If there isn’t one, ask before using a tool for anything readers see.' },
      {
        say: 'Some is common sense. Check every fact an AI tool gives you against a real source. Never paste confidential notes or a source’s name into one.',
        board: {
          title: 'Using a new tool, such as AI',
          lines: [
            'Follow the paper’s policy; if none, ask your editor',
            'Verify every fact against a real source',
            'Never invent or “fix” a quote',
            'Do not put confidential material in a tool without OK',
            'Tell readers when a tool did substantial work, as policy says',
          ],
        },
      },
      { say: 'The same goes for photos. You may crop and brighten. You may not change what a picture shows. Label an illustration so no one takes it for a photo.' },
      {
        lab: {
          title: 'Standards calls at the copy desk',
          at: 1,
          intro: 'Come over to the copy desk. Rosalind has a stack of standards questions from this week’s newsroom. Make the call on each.',
          steps: [
            {
              do: 'Read card one: a tool’s summary',
              see: 'A reporter pastes the 80-page school budget into an AI tool and gets a summary. One line says the board “cut art by 12%.” The reporter hasn’t found 12% anywhere in the budget.',
            },
            {
              do: 'Decide what to do',
              ask: 'What is the right step?',
              replies: [
                'Use it. The tool is usually right',
                'Find the figure in the budget itself, and use only what the document shows',
                'Print it with “according to AI”',
              ],
              right: 1,
              why: 'A tool can invent or misread a number. Check against the real document, and use what you can verify. A label does not make a false figure true.',
            },
            {
              do: 'Read card two: a photo edit',
              see: 'A photographer removed a trash can from the edge of a parade photo. It does not change the story, but a reader would notice only if they knew the street.',
            },
            {
              do: 'Decide whether it is allowed',
              ask: 'What does a standards editor say?',
              replies: [
                'Fine. It improves the look',
                'Not allowed: removing or adding elements changes what the photo shows',
              ],
              right: 1,
              why: 'News photos may be cropped and adjusted for tone, not altered in content. Any removal can destroy trust if it comes out, and it usually does.',
            },
            {
              do: 'Read card three: a campaign sign',
              see: 'Jun posts a yard sign for a school board candidate in front of his house. He covers education for the Courier.',
            },
            {
              do: 'Decide what the editor says',
              ask: 'What is the likely response?',
              replies: [
                'Fine. It is his yard',
                'It can look like bias; many papers bar reporters’ signs and political activity',
              ],
              right: 1,
              why: 'Reporters are asked to avoid public political activity that could cast doubt on their coverage. Policies differ. Ask before you post a sign.',
            },
          ],
          record: 'In your own words: what test did you apply to each case?',
          after: 'Would a reasonable reader doubt our fairness or accuracy? If yes, change it, disclose it, or take it to the editor.',
        },
      },
      {
        explain: {
          ask: 'Explain how to handle a conflict of interest, and why you tell the editor in writing.',
          look: ['tell', 'editor', 'writing', 'reassign', 'appearance'],
          model: 'Tell your editor early, in writing, what the tie is and what it touches. The editor decides: reassign, set rules or accept. Appearances matter because readers can’t see your intent.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the disclosure',
          kind: 'write',
          prompt: 'Write a disclosure of 3 or 4 sentences to Rosalind. Jun’s cousin sits on the zoning board. Say the tie, the story it touches, and what you propose, and ask her to decide.',
          starter: 'Rosalind, I need to tell you something.',
          tests: [
            { name: 'Three or four sentences', sentences: [3, 4] },
            { name: 'Names the cousin', uses: '\\bcousin\\b', flags: 'i' },
            { name: 'Names the zoning board', uses: '\\bzoning\\b', flags: 'i' },
            { name: 'Proposes a step', uses: '\\bpropose\\b|\\bsuggest\\b|\\brecommend\\b|\\bwould\\b|\\bcould\\b', flags: 'i' },
            { name: 'Leaves the decision to her', uses: '\\byou decide\\b|\\bup to you\\b|\\byour call\\b|\\byour decision\\b|\\bdecide\\b|\\bletting you know\\b', flags: 'i' },
          ],
          hints: [
            'Say who is on the zoning board (your cousin) and which story that touches.',
            'Propose reassigning the story or having a second editor read it, then say it is her decision.',
          ],
          solution: 'Rosalind, my cousin sits on the zoning board, which votes next month on the Hillside project. I am telling you now because I am assigned to that story. I would suggest giving it to another reporter, or at least having a second editor read my copy. Please decide how you want to handle it.',
          review: 'It should state the tie, the story it affects, a proposal and leave the decision to the editor. It should be short and plain.',
          after: 'That is a good disclosure. It says what the tie is, offers a fix and trusts your editor to decide.',
        },
      },
    ],
    recap: [
      'A conflict is a tie that could sway or seem to sway your coverage. Tell your editor early, in writing, and let them decide.',
      'Gifts: pay your own way, decline what you can, and report what you are offered. Follow the paper’s own policy.',
      'With AI and other tools, verify every fact, never invent a quote and protect confidential material. Follow the paper’s policy.',
      'Photos may be cropped and toned but not altered. Label illustrations so no one takes them for photos.',
    ],
    words: [
      { term: 'conflict of interest', means: 'a tie, such as family, money or a job, that could sway or seem to sway your coverage' },
      { term: 'disclosure', means: 'telling an editor or the public about a tie or a gift' },
      { term: 'recusal', means: 'stepping away from a story or decision because of a conflict' },
      { term: 'appearance of bias', means: 'how things look to a reasonable reader, even if you are fair' },
      { term: 'standards editor', means: 'the editor who sets and explains a newsroom’s ethics rules' },
    ],
    homework: {
      deed: 'Write a conflict disclosure and a one-page standards note for yourself',
      how: '1) Think of a tie in your own life (a club, job or friend) that could affect something you write or post. 2) Write a four-sentence disclosure to an imaginary editor using the board’s four parts. 3) Write a one-page standards note with your own rules on gifts, AI tools and photo edits. 4) Compare it with the SPJ code. 30 minutes.',
      link: 'https://www.spj.org/ethicscode.asp',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'jour202-13',
    title: 'Project: plan your publishing standards kit',
    minutes: 13,
    goals: [
      'Choose a real publication of your own and say who reads it',
      'List its five biggest legal and ethical risks, from what you have learned',
      'Plan a four-part standards kit with a finish line you can reach',
    ],
    steps: [
      {
        say: 'For four lessons you build something real and keep it: a standards kit for a publication you have, like a club newsletter, a blog or a team page.',
        board: {
          title: 'JOUR 202 · Lesson 13: The project',
          lines: [
            'A standards kit for a real publication of yours',
            'Part 1: a one-page standards policy',
            'Part 2: a pre-publish checklist',
            'Part 3: a corrections page and log',
            'Part 4: a risk review of three of your own posts',
          ],
        },
      },
      { say: 'Why this one? Because anyone who publishes needs these. A newsroom has them in a binder. You will have yours in a folder, ready to show an employer.' },
      { say: 'You will use what the class taught: libel, privacy, permissions, sources, corrections and conflicts. Nothing is new. It is all put to work.' },
      { say: 'If you have no publication, make a small one this week. A page for your study group, a neighborhood newsletter, or a blog about a hobby will do.' },
      { say: 'Keep it small. A page with fifty readers has real risks too, and a small one is easier to finish and to test.' },
      {
        say: 'Step one: know your publication. Who reads it, what do you post, how often, who helps? A policy for ten friends differs from one for a town.',
        board: {
          title: 'Know your publication',
          lines: [
            'Name and place: where does it appear?',
            'Readers: who are they, and how many?',
            'Content: news, opinion, photos, ads, comments?',
            'Staff: just you, or helpers who need the rules?',
          ],
        },
      },
      {
        check: {
          ask: 'A student runs a team Instagram page with photos of teammates and posts from parents. Which risk is probably most common for that page?',
          replies: [
            'Prior restraint by the school board',
            'Copyright and privacy: using photos of minors and music without permission',
            'Shield law disputes over sources',
          ],
          right: 1,
          why: 'A team page runs on photos, videos and music. Those raise copyright and privacy questions, including photos of minors. Start with the risks your page really has.',
        },
      },
      { say: 'Step two is the risk map. Look back at units one and two. Which of those risks could happen on your publication? Be honest. It is not every one.' },
      {
        say: 'Rank your top five. A newsletter of reprinted photos has copyright first. A blog naming shops has libel first. A page for minors has privacy first.',
        board: {
          title: 'Your risk map: pick five',
          lines: [
            'Libel: claims about named people or businesses',
            'Privacy: private facts, minors, recording',
            'Copyright: photos, text, music you did not make',
            'Sources and corrections: who told you, who fixes errors',
            'Conflicts and gifts: sponsors, friends, free items',
          ],
        },
      },
      {
        check: {
          ask: 'Your blog reviews local restaurants and accepts free meals. Which two items belong near the top of your map?',
          replies: [
            'Libel and conflicts or gifts',
            'Prior restraint and incitement',
            'Copyright term and public domain',
          ],
          right: 0,
          why: 'Reviews make claims about named businesses, which is a libel risk, and free meals are a conflict and a disclosure question. Rank by what you actually do.',
        },
      },
      { say: 'Step three is scope. A kit that never gets finished helps no one. Four parts, one page each at most. Your finish line is four sittings.' },
      { say: 'Each sitting is one lesson’s homework, about half an hour. By the fourth you will have something you can show anyone.' },
      {
        say: 'Write the plan as a brief. It names the publication, the readers, the five risks, the four parts and the dates. Short enough that you will follow it.',
        board: {
          title: 'The plan, in one page',
          lines: [
            'The publication, its readers and its helpers',
            'The five risks, ranked, with a reason each',
            'The four parts, and one sentence on each',
            'Dates: lesson 14 draft, 15 test, 16 finish',
          ],
        },
      },
      { say: 'A good plan is specific. “I will write a policy” is vague. “I will write a one-page policy for the soccer page by Friday” you can finish.' },
      {
        lab: {
          title: 'Map the risks of three publications',
          at: 0,
          intro: 'Come to the demonstration table. Jun has three small publications on cards. For each, pick the top risk. You will do the same for yours.',
          steps: [
            {
              do: 'Read card one: a club newsletter',
              see: 'The chess club’s monthly newsletter runs game results, member photos and a column where a member can criticize named opponents’ play.',
            },
            {
              do: 'Pick the top risk',
              ask: 'Which risk is most likely to come up first?',
              replies: [
                'Libel from sharp claims about named people',
                'Prior restraint by a court',
                'A subpoena for a reporter’s notes',
              ],
              right: 0,
              why: 'A column that criticizes named people can state false facts about them. Opinion is protected, but a claim of cheating is a fact claim that must be true.',
            },
            {
              do: 'Read card two: a neighborhood blog',
              see: 'A neighbor blogs about local crime, reposting police reports with names and posting photos of strangers she thinks look suspicious.',
            },
            {
              do: 'Pick the top risk',
              ask: 'What is the main danger?',
              replies: [
                'Copyright on police reports',
                'Libel and privacy: naming people who have not been charged and posting photos of strangers',
              ],
              right: 1,
              why: 'Naming people as suspects and photographing strangers risks false accusation and invasion of privacy. It also hurts people. Her kit needs a naming rule first.',
            },
            {
              do: 'Read card three: a podcast',
              see: 'A student podcast uses popular songs as intro music and records phone interviews with guests in other states without saying so.',
            },
            {
              do: 'Pick the top risk',
              ask: 'Which pair of risks should be on the list?',
              replies: [
                'Copyright for the songs and recording consent for the calls',
                'Shield laws and subpoenas',
              ],
              right: 0,
              why: 'Music is copyrighted, and recording calls across states can require everyone’s consent. Each is easy to fix with a license or royalty-free music and asking on tape.',
            },
          ],
          record: 'In your own words: what is the top risk of your own publication, and why?',
          after: 'The risks come from what a publication does. Yours will not match anyone else’s, and that is why you map it yourself.',
        },
      },
      {
        note: {
          prompt: 'Write your publication in one sentence, then your top three risks and the one rule you would write first.',
          example: 'The Eastside Soccer page posts photos and scores. Risks: photos of minors, music and rumors. First rule: get a parent’s okay for every photo of a player.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write your plan in 4 to 6 sentences. Name your publication and its readers, list your top three risks, and say what the four parts of the kit are and when you will finish.',
          starter: 'My publication is',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Names readers or an audience', uses: '\\breaders\\b|\\baudience\\b|\\bfollowers\\b|\\bmembers\\b|\\bparents\\b|\\bstudents\\b|\\bneighbors\\b', flags: 'i' },
            { name: 'Names risks', uses: '\\brisk', flags: 'i' },
            { name: 'Mentions the checklist or policy', uses: '\\bchecklist\\b|\\bpolicy\\b', flags: 'i' },
            { name: 'Mentions corrections', uses: '\\bcorrection', flags: 'i' },
            { name: 'Gives a time frame', uses: '\\bweek\\b|\\bdays\\b|\\bby (Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\\b|\\bsittings?\\b', flags: 'i' },
          ],
          hints: [
            'Start with the publication and who reads it. Then name three risks from the map.',
            'Say the four parts: a policy, a checklist, a corrections page and a risk review, and give a time frame such as one week.',
          ],
          solution: 'My publication is the Eastside Soccer team page, and its readers are players, parents and local fans. Its top risks are photos of minors, music used without a license and rumors about players or referees. I will build a one-page policy, a pre-publish checklist, a corrections page and a review of three of my past posts. I will draft the policy and checklist this week, test them on old posts within a few days and finish in about a week.',
          review: 'It should name the publication and its readers, three real risks, the four parts of the kit, and a time frame.',
          after: 'That is a plan you can follow. Keep it where you will see it, because the next lesson starts from it.',
        },
      },
    ],
    recap: [
      'The project: a standards kit for a real publication of yours, with a policy, a checklist, a corrections page and a risk review.',
      'Start from what your publication does and who reads it. Your risks come from your content, not from a list.',
      'Rank your top five risks and say why each is on the list.',
      'A plan is short, specific and dated. A kit you can finish is better than a big one you cannot.',
    ],
    words: [
      { term: 'standards policy', means: 'a short written set of rules for how a publication gathers, checks and corrects what it publishes' },
      { term: 'risk map', means: 'a ranked list of the legal and ethical risks that your own publication really faces' },
      { term: 'scope', means: 'what a project will include and will not, set so that it can be finished' },
      { term: 'pre-publish checklist', means: 'a short list of checks to run before every post or story goes out' },
      { term: 'audience', means: 'the people who read, watch or follow a publication' },
    ],
    homework: {
      deed: 'Project step 1: choose your publication and write the one-page plan',
      how: '1) Choose a real publication you run or can start this week: a club newsletter, a blog or a team page. 2) Write its name, its readers, what it posts and who helps. 3) Rank your top five risks with one line of reason each. 4) Write the one-page plan with four parts and dates. Save it as “Standards Kit – Plan”. 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'jour202-14',
    title: 'Project: write the policy and the checklist',
    minutes: 14,
    goals: [
      'Write standards rules that are short, specific and checkable',
      'Turn your risk map into a pre-publish checklist you can run in five minutes',
      'Write a corrections rule readers can find and trust',
    ],
    steps: [
      {
        say: 'Today you build the middle of the kit: the policy and the checklist. Pull out your plan. Every rule you write answers one of your five risks.',
        board: {
          title: 'JOUR 202 · Lesson 14: Write it',
          lines: [
            'Each rule answers one risk from your map',
            'Short, specific, checkable',
            'The checklist is the policy in question form',
            'A corrections rule readers can find',
          ],
        },
      },
      { say: 'A bad rule is “be accurate.” Nobody can check it. A good rule is “check every name and number against a second source or a document before posting.”' },
      { say: 'Test every rule with one question: could a helper tell, after the fact, whether it was followed? If not, rewrite it until the answer is yes.' },
      { say: 'Avoid words like “try,” “aim” and “as appropriate.” They let you off the hook, and the point of a rule is to hold you to it.' },
      {
        say: 'A one-page policy has five short sections. Use plain words. If a new helper could not follow a line, it is too long.',
        board: {
          title: 'The one-page policy',
          lines: [
            'Accuracy: how facts are checked, and by whom',
            'Sources: who is named, when anonymity is allowed',
            'Privacy and photos: minors, permission, recording',
            'Borrowed work: credit, licenses, music, images',
            'Corrections and conflicts: how errors and ties are handled',
          ],
        },
      },
      {
        check: {
          ask: 'Which rule is the most checkable?',
          replies: [
            'We try to be fair to everyone.',
            'Every photo of a player under 18 needs a parent’s written OK, saved in the team folder.',
            'We respect privacy.',
          ],
          right: 1,
          why: 'It says who, what and where the proof is kept. A helper can check it after the fact. The others are wishes, not rules.',
        },
      },
      { say: 'Write for your own situation. If you never use anonymous sources, say so: “We name our sources and decline requests for secrecy.” That is a rule too.' },
      {
        say: 'Now the checklist. Turn each rule into a yes or no question: five to eight, on one screen. It must take five minutes, or nobody will use it.',
        board: {
          title: 'From rule to checklist',
          lines: [
            'Rule: names and numbers are checked twice',
            'Question: Did I check every name and number twice?',
            'Rule: photos of minors need written OK',
            'Question: Do I have the OK saved for each photo?',
          ],
        },
      },
      { say: 'A pilot checks the plane every flight, even after ten thousand flights. A checklist is not for beginners. It is for everyone, on tired days.' },
      { say: 'Keep the checklist where you will see it: a note on your phone, a pinned file. A list you have to hunt for is a list you skip.' },
      {
        check: {
          ask: 'You rewrite “We credit our sources” as a checklist item. Which is best?',
          replies: [
            'Credit: yes or no?',
            'Is every quote and photo credited, and is each image mine, licensed or permitted?',
            'Think about whether credit is needed.',
          ],
          right: 1,
          why: 'A checklist item is a clear question with a yes or no answer, and it names the thing to check. The others can be answered without looking.',
        },
      },
      { say: 'Next, corrections. Your rule says where corrections go, how quickly, and what they say. Readers should be able to find it in ten seconds.' },
      {
        say: 'Here is a model. “We fix errors fast. A correction appears at the top of the post and on our corrections page, naming the error and the right fact.”',
        board: {
          title: 'A corrections rule has',
          lines: [
            'Where: one page, easy to find, linked from every post',
            'When: how fast, such as within a day of finding the error',
            'What it says: the error, the fix and the date',
            'Never delete or silently change a post',
          ],
        },
      },
      { say: 'Also write who decides: “Alex decides on corrections. If Alex is involved, Dana decides.” A rule with no owner is a rule nobody follows.' },
      {
        note: {
          prompt: 'Draft three rules for your own publication in plain words. After each, write the yes or no question that checks it.',
          example: 'Rule: Check names and numbers twice. Question: Did I check each one twice? Rule: Ask a parent before posting a child. Question: Is the OK saved?',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write your corrections rule',
          kind: 'write',
          prompt: 'Write the corrections rule for your publication in 3 or 4 sentences. Say where corrections appear, how fast they run, what they say and who decides.',
          starter: 'We fix errors.',
          tests: [
            { name: 'Three or four sentences', sentences: [3, 4] },
            { name: 'Says where corrections appear', uses: '\\bpage\\b|\\btop of\\b|\\bhere\\b|\\bpinned\\b|\\bat the top\\b', flags: 'i' },
            { name: 'Says how fast', uses: '\\bwithin\\b|\\bas soon as\\b|\\bday\\b|\\bhours?\\b|\\bpromptly\\b', flags: 'i' },
            { name: 'Says who decides', uses: '\\bdecides?\\b|\\bresponsible\\b|\\beditor\\b|\\bI\\b|\\bwe\\b', flags: 'i' },
            { name: 'Says never delete or hide', uses: '\\bnever\\b[^.]*\\b(delete|hide|change|erase)', flags: 'i' },
          ],
          hints: [
            'Say where a correction appears (at the top of the post and on a corrections page) and how soon (within a day).',
            'Say what it states (the error and the fix), who decides, and that you never quietly delete or change a post.',
          ],
          solution: 'We fix errors within a day of finding them. A correction appears at the top of the post and on our corrections page, and it names the error, the right fact and the date. The editor decides what needs a correction, and we never quietly delete or change a post.',
          review: 'It should say where corrections go, how quickly, what they say, who decides, and that posts are never silently changed.',
          after: 'Short, specific and checkable. A reader can hold you to every line of that.',
        },
      },
    ],
    recap: [
      'A good rule is short, specific and checkable. Test each by asking whether a helper could tell it was followed.',
      'Each rule answers one risk from your map: accuracy, sources, privacy, borrowed work, and corrections or conflicts.',
      'The checklist turns every rule into a yes or no question. Five to eight questions, five minutes.',
      'A corrections rule says where, how fast, what it states and who decides. Never silently change a post.',
    ],
    words: [
      { term: 'checkable', means: 'specific enough that someone can tell afterward whether a rule was followed' },
      { term: 'owner', means: 'the named person responsible for a rule or a decision' },
      { term: 'second source', means: 'a different, independent source or document that confirms a fact' },
      { term: 'silent edit', means: 'changing a published post without telling readers what changed; a breach of trust' },
      { term: 'checklist item', means: 'one clear yes or no question to answer before publishing' },
    ],
    homework: {
      deed: 'Project step 2: draft your one-page policy and your checklist',
      how: '1) Open your plan from last time. 2) Write a one-page policy with the five sections on the board, one or two checkable rules each. 3) Turn each rule into a yes or no question: five to eight in all, as your checklist. 4) Add your corrections rule, name who decides, and set up an empty corrections log with the five columns from lesson 10. Save all as “Standards Kit – Draft”. 40 minutes.',
      link: 'https://www.spj.org/ethicscode.asp',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'jour202-15',
    title: 'Project: test it on real posts and fix it',
    minutes: 14,
    goals: [
      'Test your checklist on three real pieces and find what it misses',
      'Ask a reader to try it, and learn from where they got stuck',
      'Revise your kit and record what changed and why',
    ],
    steps: [
      {
        say: 'A draft policy is a guess. Today you test it on real work and find what it misses. Every good policy changed after its first test.',
        board: {
          title: 'JOUR 202 · Lesson 15: Test it',
          lines: [
            'Run the checklist on three real past posts',
            'Count what it caught and what it missed',
            'Hand it to a reader and watch',
            'Revise, and write down what changed',
          ],
        },
      },
      { say: 'Step one is a test set. Pick three of your own past posts or stories that are different from each other. One routine, one risky and one in between.' },
      { say: 'Now run the checklist exactly as written. Do not skip a question you know the answer to. Mark each yes, no or not sure, and write what you find.' },
      {
        say: 'A checklist can fail two ways. It can miss a risk that was really there. Or it can be so long and vague that nobody finishes it.',
        board: {
          title: 'Two ways a checklist fails',
          lines: [
            'It misses a real risk: a hole to patch',
            'It is too long or vague: nobody finishes it',
            'It has questions anyone can answer without looking',
            'It has no owner and no date',
          ],
        },
      },
      {
        check: {
          ask: 'You run your checklist on an old post and it passes every item, yet the post named a neighbor as “the one who dumped trash.” What does this show?',
          replies: [
            'The post was fine; the checklist is working',
            'The checklist has a hole: nothing asks whether a claim about a named person is supported',
            'The neighbor should have objected sooner',
          ],
          right: 1,
          why: 'A test that finds a real problem the checklist missed is a success for the test. Add an item that asks about each claim of wrongdoing and its proof.',
        },
      },
      { say: 'Step two is a reader test. Hand your policy and checklist to someone who does not know the project. A friend, a teammate, a family member.' },
      { say: 'Say nothing. Watch where they pause or frown. Ask them to read one rule aloud and tell you what it means. Their confusion is your edit list.' },
      {
        say: 'Your reader test needs a few set questions. Ask these, then be quiet and write down what they say.',
        board: {
          title: 'Questions for your reader',
          lines: [
            'What does this rule ask me to do?',
            'Which line is unclear or too long?',
            'What would you skip if you were in a hurry?',
            'What is missing that you expected to see?',
          ],
        },
      },
      {
        check: {
          ask: 'Your reader says, “I would skip the third question, it is hard to answer.” What is the best response?',
          replies: [
            'Tell her it is important and she must read it',
            'Rewrite the question in plainer words and test it again',
            'Delete the whole checklist',
          ],
          right: 1,
          why: 'If a reader skips a question, a tired you will too. Plainer words fix it, and a second test shows whether the fix worked.',
        },
      },
      { say: 'Do not defend your draft while they read. You will have the rest of your life to explain it. The test is for listening.' },
      {
        say: 'Count what you learn. A rate beats a feeling. If the checklist caught two of three real problems, your next version should aim at the third.',
        board: {
          title: 'Count it',
          lines: [
            'Problems really in the test posts: how many?',
            'Problems the checklist flagged: how many?',
            'Catch rate = flagged ÷ real, as a percent',
            'Where did the reader stop or ask a question?',
          ],
        },
      },
      {
        solve: {
          title: 'The catch rate',
          prompt: 'In three test posts there were 8 real problems. Your checklist flagged 6 of them. What is the catch rate, as a percent?',
          answer: 75,
          unit: '%',
          accept: ['75%'],
          hints: [
            'Divide the problems flagged by the real problems: 6 ÷ 8.',
            '6 ÷ 8 = 0.75. Multiply by 100 for a percent.',
          ],
          solution: '6 ÷ 8 = 0.75, which is 75%. The other 25% are two problems the checklist missed, so those two are what your revision should target.',
          after: 'Right. The number itself matters less than the two misses. Those tell you what to add.',
        },
      },
      { say: 'Step three is the revision. For every miss, add or sharpen one rule and one question. For every confusion, rewrite the line in plainer words.' },
      { say: 'Keep a change note. Date, what was wrong, what you changed, why. In a year you will want to know why the rule reads the way it does.' },
      { say: 'Then test again. A revision is a new draft, and a new draft deserves its own small test before you call it done.' },
      {
        lab: {
          title: 'Test a checklist at the copy desk',
          at: 1,
          intro: 'Come over to the copy desk. Rosalind has a short checklist and a sample post. Run the list, find what it missed and fix it.',
          steps: [
            {
              do: 'Read the sample post',
              see: 'A team page post: “Coach Dell cut Maya for being lazy. Parents say he plays favorites.” It has a team photo of eleven minors and a pop song playing under a video clip.',
            },
            {
              do: 'Run the checklist',
              see: 'The list asks: names and numbers checked twice? yes. Photos of minors approved? not sure. Music licensed? no. It has no item about claims against a named person.',
            },
            {
              do: 'Find the biggest miss',
              ask: 'Which hole in the checklist matters most?',
              replies: [
                'It lacks an item for claims of wrongdoing about a named person',
                'It has too few questions about the team’s colors',
                'It does not ask for the post’s length',
              ],
              right: 0,
              why: '“Lazy” and “plays favorites” are claims about a named man, from people who are not named. The list needs a question: is each claim about a person supported and answered?',
            },
            {
              do: 'Write the fix',
              ask: 'Which new checklist item is best?',
              replies: [
                'Is the post nice?',
                'For a claim about a named person: do I have proof, and did I ask for a reply?',
                'Did I think about the coach?',
              ],
              right: 1,
              why: 'It is a clear yes or no question, and it names the proof and the reply, which are the two things that were missing.',
            },
            {
              do: 'Record the change',
              see: 'Rosalind writes in the change log: “Added a claims question after the Dell post test. The checklist had passed a post with unsupported claims about a named person.”',
            },
          ],
          record: 'In your own words: what did this test teach you about checklists?',
          after: 'A test that fails your first draft is doing its job. Fix the draft, write the note and test again.',
        },
      },
      {
        explain: {
          ask: 'Explain how to test a checklist on past posts and what to do with the results.',
          look: ['test', 'posts', 'missed', 'reader', 'revise'],
          model: 'Run the checklist on three real past posts, mark what it caught and what it missed, hand it to a reader to see where they stumble, then add or sharpen rules for each miss and record what changed and why.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the change note',
          kind: 'write',
          prompt: 'Write a change note of 3 or 4 sentences. Say what the test found, what the checklist missed, what you changed, and why.',
          starter: 'After testing the checklist,',
          tests: [
            { name: 'Three or four sentences', sentences: [3, 4] },
            { name: 'Says what was tested', uses: '\\btest|\\bran\\b|\\bposts?\\b', flags: 'i' },
            { name: 'Says what was missed', uses: '\\bmiss|\\bnot catch|\\bdid not flag|\\bdidn’t flag|\\bdid not ask|\\bdidn’t ask', flags: 'i' },
            { name: 'Says what changed', uses: '\\badded\\b|\\bchanged\\b|\\brewrote\\b|\\brevised\\b|\\bnow asks\\b', flags: 'i' },
            { name: 'Gives a reason', uses: '\\bbecause\\b|\\bso that\\b|\\bsince\\b|\\bto make sure\\b', flags: 'i' },
          ],
          hints: [
            'Say you ran the checklist on three past posts and name one thing it missed.',
            'Say what you added or rewrote, and give the reason, such as so that unsupported claims are caught.',
          ],
          solution: 'After testing the checklist on three past posts, I found that it missed unsupported claims about named people. It passed a post that called a coach lazy with no record or reply. I added a question that asks whether each claim about a person has proof and a reply, because that was the biggest hole. I also rewrote one rule that my reader said was confusing.',
          review: 'It should say what was tested, name a specific miss, say what changed and give the reason. It should be specific, not general.',
          after: 'That is a record someone can learn from, including you next year.',
        },
      },
    ],
    recap: [
      'Test your kit on three real past posts, one routine, one risky and one in between. Mark what it caught and what it missed.',
      'Hand it to a reader without explaining. Where they stumble is where your words need work.',
      'Count a catch rate, and use the misses to add or sharpen one rule and one question each.',
      'Keep a change note with the date, the problem, the fix and the reason.',
    ],
    words: [
      { term: 'test set', means: 'a small group of real examples used to try out a checklist or a rule' },
      { term: 'catch rate', means: 'the share of real problems that a check actually flagged, as a percent' },
      { term: 'false pass', means: 'a post that passes a checklist even though it has a real problem' },
      { term: 'change note', means: 'a short record of what was changed in a policy, and why' },
      { term: 'reader test', means: 'handing a draft to someone new and watching where they get stuck' },
    ],
    homework: {
      deed: 'Project step 3: test your kit on three posts and a reader, then revise',
      how: '1) Choose three of your own past posts or stories (or practice ones if you are new). 2) Run your checklist on each and write what it caught and missed. 3) Give your draft to one real person and note where they stopped. 4) Revise the policy and checklist, then write a four-line change note with the catch rate. Save as “Standards Kit – Tested”. 40 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'jour202-16',
    title: 'Project: finish it, show it and name it',
    minutes: 13,
    goals: [
      'Publish your standards and corrections page where your readers can find it',
      'Describe the project on a résumé, in a portfolio and in an interview',
      'Choose what to learn next in law, ethics and reporting',
    ],
    steps: [
      {
        say: 'Last lesson of the project. A kit in a folder protects no one. Today you put it where readers can see it, and learn to tell people what you did.',
        board: {
          title: 'JOUR 202 · Lesson 16: Finish and show',
          lines: [
            'Publish the standards and corrections page',
            'Add the checklist to your routine',
            'Name the project on a résumé and in a portfolio',
            'Tell it as a story in an interview',
          ],
        },
      },
      { say: 'Publishing it matters. A standards page tells readers what to expect and holds you to it. Readers trust a publication that says how it works.' },
      {
        say: 'Put it where it is easy to find: a link in your profile, a page on your site, a pinned post. The checklist may stay private. The policy is public.',
        board: {
          title: 'Publish it',
          lines: [
            'Standards page: plain words, one page, dated',
            'Corrections page: linked from every post or profile',
            'Name the person who handles corrections',
            'Checklist: a file or note you open before posting',
          ],
        },
      },
      { say: 'Put a date on it and a way to reach you. “Last updated” tells readers it is alive. A contact address lets people tell you about an error.' },
      {
        check: {
          ask: 'You finish your standards page. Where is the best place to link your corrections page?',
          replies: [
            'In a footer no one reads',
            'On your profile or the top of your page, and in each post where a correction appears',
            'Nowhere; corrections are embarrassing',
          ],
          right: 1,
          why: 'Corrections build trust only when people can find them. Linking from where readers already are, and from each corrected post, shows you have nothing to hide.',
        },
      },
      { say: 'Now use it. For the next month run the checklist before every post. Log every correction. At the month’s end read the log, and revise the policy once.' },
      {
        say: 'Now name it for others. A résumé line has a verb, a thing and a result. Not “responsible for the team page,” but what you did and what changed.',
        board: {
          title: 'A résumé line, three parts',
          lines: [
            'Verb: wrote, built, tested, published',
            'Thing: a standards policy, checklist and corrections log',
            'Result: a number or a change you can state',
            'Example: “Built a one-page standards policy and checklist',
            '  for a team page; tested on 3 posts; 75% catch rate”',
          ],
        },
      },
      { say: 'Use only true numbers. If you did not count followers, do not guess. “Tested on three past posts” is a real result. Employers can tell the difference.' },
      {
        check: {
          ask: 'Which résumé line is strongest and honest?',
          replies: [
            'Responsible for ethics',
            'Wrote a standards policy and corrections page for a team page; tested it on 3 posts',
            'Expert in media law',
          ],
          right: 1,
          why: 'It names what you made, what it was for and a real result. The others are vague or claim more than a student can honestly claim.',
        },
      },
      { say: 'For a portfolio, show the page itself: the policy, the checklist and the change note. Add two sentences about the biggest thing the test found.' },
      {
        say: 'In an interview, tell it as a story: situation, task, action, result. When they ask, “Tell me about a time you solved a problem,” this is your answer.',
        board: {
          title: 'The interview story',
          lines: [
            'Situation: a page with photos of minors and no rules',
            'Task: protect players and readers; stay out of trouble',
            'Action: wrote the policy, tested it, fixed what it missed',
            'Result: a checklist used on every post, corrections logged',
          ],
        },
      },
      { say: 'Say what you learned, not only what you did: “My first draft missed claims about named people, so I added a question.” Employers want that judgment.' },
      {
        lab: {
          title: 'Show your kit at the press',
          at: 2,
          intro: 'Come over to the hand press. Every page printed here carried a name and a date. Think about what you would put at the bottom of yours.',
          steps: [
            {
              do: 'Read the printer’s mark on an old page',
              see: 'At the foot of the page, small type gives the printer’s name, the town and the date. If something was wrong, readers knew whom to ask.',
            },
            {
              do: 'Draft your own foot line',
              ask: 'Which line is the best foot line for your standards page?',
              replies: [
                'Last updated March 3. Report an error: corrections@example.com',
                'All rights reserved.',
                'See our terms and conditions.',
              ],
              right: 0,
              why: 'A date shows the page is current, and a contact address lets readers report an error. That is the digital version of the printer’s mark.',
            },
            {
              do: 'Choose what goes in the portfolio',
              ask: 'What is the most useful item to show an employer?',
              replies: [
                'The published policy page, the checklist and the change note',
                'A list of all the laws you remember',
              ],
              right: 0,
              why: 'Employers like to see something real that you made and improved. A change note shows you test and learn, which is what the job requires.',
            },
          ],
          record: 'In your own words: write the foot line and the one-line result you would put on your résumé.',
          after: 'Put a name and a date on your work. It is a promise to readers, and it is how a printer, or you, stays accountable.',
        },
      },
      { say: 'What next? JOUR 203 teaches editing and the final read. JOUR 302 teaches public records and investigations. Both lean on everything you did here.' },
      { say: 'Read the SPJ code again once a year, and follow the Reporters Committee and the Student Press Law Center. The law changes. Good habits keep you safe.' },
      {
        note: {
          prompt: 'Write the one résumé line for this project and the first sentence of the interview story you would tell about it.',
          example: 'Built and tested a standards policy and checklist for a team page. In the test, my first draft missed claims about named people, so I added a question.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the interview answer',
          kind: 'write',
          prompt: 'Write your interview answer in 4 to 6 sentences. Tell the project as a story: the situation, what you did, what the test found, and what you changed.',
          starter: 'For my media law class I built',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Says what was built', uses: '\\bpolicy\\b|\\bchecklist\\b|\\bcorrections?\\b', flags: 'i' },
            { name: 'Says it was tested', uses: '\\btest|\\bran\\b|\\btried\\b', flags: 'i' },
            { name: 'Says what was found or changed', uses: '\\bfound\\b|\\bmissed\\b|\\bchanged\\b|\\badded\\b|\\bnoticed\\b|\\blearned\\b', flags: 'i' },
            { name: 'Uses I or my', uses: '\\bI\\b|\\bmy\\b', flags: '' },
          ],
          hints: [
            'Start with the situation: a real publication, the risks, and what you decided to build.',
            'Then say you tested it on real posts, what the test found, what you changed and what you learned.',
          ],
          solution: 'For my media law class I built a standards kit for a team page that posted photos of minors and used music with no rules. I wrote a one-page policy, a pre-publish checklist and a corrections page. I tested the checklist on three past posts, and it missed an unsupported claim about a named coach. I added a question about proof and a reply for any claim about a person. Now I run the checklist before every post and log every correction, and I learned that a first draft is only a guess.',
          review: 'It should be a short story: situation, what was built, how it was tested, what the test found and changed, and what was learned, in the first person.',
          after: 'That is a real answer with a real story behind it. Tell it with your own numbers and your own examples.',
        },
      },
    ],
    recap: [
      'Publish your standards page and corrections page where readers can find them, dated, with a way to report an error.',
      'Use the checklist before every post for a month, log corrections, then revise the policy once.',
      'On a résumé: a verb, the thing you made and a true result. In a portfolio: the page, the checklist and the change note.',
      'In an interview, tell it as a story: situation, task, action, result, and what you learned.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of real work you can show to an employer or a school' },
      { term: 'résumé line', means: 'a short bullet with a verb, a thing you made and a true result' },
      { term: 'last updated', means: 'a date on a page that tells readers it is current' },
      { term: 'STAR story', means: 'situation, task, action, result: a simple way to tell what you did in an interview' },
    ],
    homework: {
      deed: 'Project step 4: publish your kit and write your résumé line and interview story',
      how: '1) Put your policy and corrections page where readers can find them: a profile link, a page or a pinned post. 2) Add “Last updated” and a contact address. 3) Write one résumé line with a verb, the thing and a true result. 4) Write a five-sentence interview story: situation, task, action, result. Save all of it in one folder named “Standards Kit – Final”. 35 minutes.',
      link: 'https://splc.org',
    },
  },
];

export const EXAM = [
  {
    ask: 'A city judge orders a newspaper not to print a true story until a hearing next month. What is this order called, and how do courts treat it?',
    replies: [
      'A gag correction, which is common',
      'A prior restraint, which is almost never allowed',
      'A libel judgment, which is automatic',
      'A shield order, which is routine',
    ],
    right: 1,
    why: 'An order that stops publication in advance is a prior restraint. Courts presume it unconstitutional, as in the Pentagon Papers case. Punishing after publication is treated very differently.',
  },
  {
    ask: 'A private website owner deletes a reader’s column. The writer says this violates the First Amendment. Which reply is best?',
    replies: [
      'Right, because deleting speech is always unconstitutional',
      'Right, but only if the column was true',
      'Wrong, because the amendment restrains the government and a private owner may choose content',
      'Wrong, because online speech has no protection at all',
    ],
    right: 2,
    why: 'The First Amendment limits government action. A private publisher chooses what it runs. Online speech is protected against the government, but not against a private owner’s editing.',
  },
  {
    ask: 'Which of these is most likely NOT protected by the First Amendment?',
    replies: [
      'A harsh editorial about the mayor’s budget',
      'An offensive but nonviolent protest sign',
      'A speech criticizing the Supreme Court',
      'A message urging an angry crowd to attack a building right now, which they are ready to do',
    ],
    right: 3,
    why: 'Speech meant and likely to cause imminent lawless action is incitement. Harsh, offensive and critical speech is generally protected.',
  },
  {
    ask: 'A landlord sues for libel over a story saying he “cheated his tenants.” Which of these must he be able to show, among other things?',
    replies: [
      'The statement is false and states a fact that harms his reputation',
      'The story was published online',
      'He is in a hurry',
      'Tenants are unhappy',
    ],
    right: 0,
    why: 'Libel needs a published, identifying, false statement of fact that harms reputation, plus fault. Whether it ran online or in print, or how anyone feels, is not the test.',
  },
  {
    ask: 'In New York Times v. Sullivan, what must a public official prove to win a libel case?',
    replies: [
      'Actual malice: the publisher knew the statement was false or recklessly disregarded the truth',
      'Only that the story hurt his feelings',
      'That the paper intended to hurt him',
      'That the statement was negative',
    ],
    right: 0,
    why: 'Actual malice is a legal test about what the publisher knew, not about ill will. It protects open debate about public officials.',
  },
  {
    ask: 'A newspaper photo of a customer in a story on grocery prices is used a week later in the store’s ad, with her name. Which privacy claim fits best?',
    replies: [
      'Intrusion upon seclusion',
      'Appropriation of her name or likeness',
      'Public disclosure of private facts',
      'No claim, because she was in public',
    ],
    right: 1,
    why: 'Using a person’s name or face to sell something, without consent, is appropriation. A news use and an advertising use are different things.',
  },
  {
    ask: 'A blogger copies a whole news photo, credits “photo from the web,” and posts it. What is true?',
    replies: [
      'A credit makes it legal',
      'It is legal, because the photo was online',
      'Credit is not permission; the photographer or owner usually holds the copyright',
      'Photos have no copyright',
    ],
    right: 2,
    why: 'Copyright protects expression such as a photo, and credit doesn’t replace a license. Fair use is possible but is judged case by case, and copying a whole image to avoid paying is a weak case.',
  },
  {
    ask: 'A reporter is offered a free weekend trip by a company she is about to cover. Which SPJ principle is most directly at stake?',
    replies: [
      'Minimize harm',
      'Seek truth and report it',
      'Be accountable and transparent',
      'Act independently',
    ],
    right: 3,
    why: 'A gift creates a conflict of interest or the look of one. Acting independently means not letting favors shape coverage. Most newsrooms say decline, or pay your own way.',
  },
  {
    ask: 'An official tells you something major, then says it was off the record. You agreed to no terms beforehand. What is the usual rule?',
    replies: [
      'It is retroactively off the record',
      'Terms are set before the information, so afterward is generally too late, but consult your editor',
      'You must destroy your notes',
      'The official may sue you right away',
    ],
    right: 1,
    why: 'Agreement on terms comes first. A request afterward doesn’t usually bind you, though fairness and the source’s trust are good reasons to talk with your editor.',
  },
  {
    ask: 'A story ran with a wrong vote count. Which correction is best?',
    replies: [
      'We regret any confusion about the vote.',
      'The story has been updated.',
      'Correction: A Tuesday story said the board voted 4-3. The vote was 5-2.',
      'Our reporters worked hard on this story.',
    ],
    right: 2,
    why: 'A good correction names the story, the error and the correct fact, plainly. The others are vague or hide what changed.',
  },
  {
    ask: 'A story says, “Contractor Dale Reston bilked the city out of $40,000.” The audit only says the city overpaid by $40,000. What is the safest rewrite?',
    replies: [
      'Reston allegedly bilked the city out of $40,000.',
      'Reston may have cheated the city, officials suggest.',
      'Reston is accused of fraud over $40,000, though he denies it.',
      'The auditor found the city paid Reston $40,000 more than his contract allowed.',
    ],
    right: 3,
    why: 'It states only what the audit says and names the source. “Alleged,” “may have” and “accused of fraud” still carry the claim of a crime that the record does not make.',
  },
  {
    ask: 'Jun wants to record a phone interview with a source in another state. He is not sure of that state’s law. What is the safest practice?',
    replies: [
      'Ask for consent on the recording and keep the “yes” on tape',
      'Record without telling; most states allow it',
      'Ask afterward, once the interview is over',
      'Take notes only, and never record',
    ],
    right: 0,
    why: 'A number of states need everyone’s consent. Asking on tape covers you in every state and is fair to the source. Asking afterward comes too late.',
  },
  {
    ask: 'A reporter wants to use a photographer’s picture, posted publicly, as a lead photo. The photographer said “online only.” The editor wants it in print too. What now?',
    replies: [
      'Use it in print. Online permission covers all uses',
      'Credit her by name; that is enough',
      'Ask her in writing for print rights as well, and keep her reply',
      'Take a screenshot from a different site and use that',
    ],
    right: 2,
    why: 'A license covers the uses it states. Print is a new use that needs a new yes. Credit is not permission, and a screenshot is still her photograph.',
  },
  {
    ask: 'A lawyer’s letter arrives threatening a suit over Jun’s story. His phone deletes texts after 30 days. What should he do first?',
    replies: [
      'Reply to the lawyer himself to clear it up',
      'Tell his editor, turn off auto-delete and keep every note and message',
      'Delete messages that could look bad',
      'Wait to see whether a suit is really filed',
    ],
    right: 1,
    why: 'Tell the editor and preserve everything. Destroying records after a threat can look like hiding the truth, and the reply to the lawyer belongs to the editor and the paper’s counsel.',
  },
  {
    ask: 'The headline overreached, but every fact in the story is backed by a record. A complaint arrives. Which response fits best?',
    replies: [
      'A retraction of the whole story',
      'No response; the facts are fine',
      'Deleting the story without notice',
      'A correction of the headline, with the supported story left standing',
    ],
    right: 3,
    why: 'The error is limited to the headline, so the fix is limited to it. A correction, named and visible, shows good faith, and the accurate story needs no retraction.',
  },
  {
    ask: 'A blogger gets a free pair of shoes and writes a review with the word “sponsored” in a tag buried among twenty others. What is the better practice?',
    replies: [
      'Leave it; any tag counts',
      'Remove the tag and say nothing',
      'Say the review is paid only if a reader asks',
      'Put a plain line near the top: “The company gave me these shoes for free”',
    ],
    right: 3,
    why: 'A disclosure must be easy to see and easy to understand. A buried tag fails that test. A free product counts as a connection readers should know about.',
  },
  {
    ask: 'A bakery’s page owner is told a customer’s comment says her nephew steals. Which is the best description of her position under Section 230?',
    replies: [
      'She is generally not the publisher of the comment, but can remove it under a posted policy',
      'She is liable for every comment and must close the page',
      'She must reply to the comment and agree with it',
      'She is protected for her own posts as well as the comment',
    ],
    right: 0,
    why: 'Section 230 generally keeps a site from being treated as the publisher of another user’s words. It does not protect her own posts, and she may remove comments by a clear policy.',
  },
  {
    ask: 'Jun’s cousin sits on the zoning board he has been assigned to cover. What should he do?',
    replies: [
      'Say nothing, since he can be fair',
      'Tell his editor in writing and let the editor decide whether to reassign him',
      'Cover it and mention the cousin only if readers ask',
      'Quit the beat without a word to anyone',
    ],
    right: 1,
    why: 'The editor weighs a conflict, and readers judge appearances. Telling early and in writing lets the editor reassign or set safeguards. Silence or a surprise later is worse.',
  },
  {
    ask: 'Which of these standards rules is the most checkable?',
    replies: [
      'We respect everyone we write about.',
      'We aim for accuracy in all posts.',
      'Every photo of a player under 18 needs a parent’s written OK saved in the team folder.',
      'We try hard to be fair and honest.',
    ],
    right: 2,
    why: 'It says who, what and where the proof is kept, so someone can check it afterward. The others are good wishes that cannot be tested.',
  },
  {
    ask: 'You test a checklist on 5 real problems in three old posts, and it flags 4 of them. What is the catch rate, and what do you do with the miss?',
    replies: [
      '40%; ignore it, since most were caught',
      '80%; add or sharpen a rule and a question to catch the one it missed',
      '125%; the checklist is too strict',
      '20%; throw the checklist away',
    ],
    right: 1,
    why: '4 ÷ 5 = 80%. The number matters less than the miss. Study the one it missed, add a rule and a question for it, and test again.',
  },
];
