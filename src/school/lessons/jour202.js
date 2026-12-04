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
];
