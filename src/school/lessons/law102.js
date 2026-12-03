// LAW 102 — Legal Research & Writing. Professor Mei-Ling Szeto, the Reading Room
// (the Chancery, Gavelrock). How lawyers find the law and write it down: a
// citation read as an address, statutes and regulations and the notes around
// them, checking that a case is still good law, and IRAC and the office memo.
// American law, as it is practiced today. Its stations: 0 the demonstration
// table, 1 the case reporters (Ezekiel the librarian), 2 the research slates
// (Marisol the paralegal). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'law102-1',
    title: 'Reading a citation and finding the case',
    minutes: 13,
    goals: [
      'Read every part of a case citation, including the pinpoint page',
      'Tell which set of books holds a case from the letters in its citation',
      'Find a case from its citation and tell the court’s words from an editor’s',
    ],
    steps: [
      {
        say: 'Welcome to the Reading Room. I’m Professor Szeto. I was a paralegal for eleven years, and my one rule is: never guess what you can look up.',
        board: {
          title: 'LAW 102 · Lesson 1: Finding the Case',
          lines: [
            'A citation is an address, not a label',
            'Which books hold which courts',
            'The pinpoint: the exact page',
            'Walk to the shelf and find one',
          ],
        },
      },
      { say: 'In LAW 101 you read a citation as a name tag. Today it becomes an address, and you are going to walk to it.' },
      {
        say: 'Take a real one: the case behind the warning police read to people they arrest. Every piece has a job.',
        board: {
          title: 'Anatomy of a citation',
          lines: [
            'Miranda v. Arizona, 384 U.S. 436, 444 (1966)',
            'Miranda v. Arizona — the parties',
            '384 — the volume · U.S. — the set of books',
            '436 — the page where the case begins',
            '444 — the pinpoint · (1966) — the year decided',
          ],
        },
      },
      { say: 'The pinpoint matters. The case runs many pages. If you quote line one of page 444, the reader should go straight to 444, not hunt.' },
      { say: 'Cases are printed in reporters: numbered sets of books, in the order the courts decided them. Each set has a short name.' },
      {
        say: 'The letters tell you which court you are looking at. Learn the main ones and you can read any citation in the country.',
        board: {
          title: 'Which book holds which court',
          lines: [
            'U.S. — U.S. Supreme Court (the official set)',
            'S. Ct. · L. Ed. 2d — the same Court, unofficial sets',
            'F.3d · F.4th — federal courts of appeals',
            'F. Supp. 3d — federal trial courts (district courts)',
            'P.3d · N.E.2d · S.W.3d · A.3d — state courts, by region',
          ],
        },
      },
      { say: 'When a set gets long, the publisher starts a new series. F.2d became F.3d, which became F.4th. The series is part of the address.' },
      { say: 'The court and year go in parentheses. U.S. already says Supreme Court, so it adds nothing. F.3d needs the court: (2d Cir. 1996).' },
      {
        check: {
          ask: 'A made-up cite: Doe v. Roe, 210 F.3d 55 (2d Cir. 2000). Which court decided it?',
          replies: [
            'The U.S. Supreme Court',
            'A federal trial court in New York',
            'The federal court of appeals for the Second Circuit',
            'A New York state court',
          ],
          right: 2,
          why: 'F.3d is the Federal Reporter, Third Series, which prints courts of appeals. The parenthetical (2d Cir.) names the Second Circuit. Federal trial courts are in F. Supp.',
        },
      },
      {
        lab: {
          title: 'Find Miranda on the shelf',
          at: 1,
          intro: 'Come over to the case reporters. Ezekiel, our librarian, is waiting. We are going to find a case using nothing but its citation.',
          steps: [
            {
              do: 'Find the U.S. Reports shelf',
              see: 'A long row of identical tan volumes with gold numbers on the spines, one set for the whole Court, in order of decision. Ezekiel taps a shelf: “U.S. — that’s us.”',
            },
            {
              do: 'Choose the volume for 384 U.S. 436',
              ask: 'Which number on the spine do you pull?',
              replies: ['384', '436', '1966'],
              right: 0,
              why: 'The first number is the volume. 436 is a page inside it, and 1966 is only the year. Volume first, then page.',
            },
            {
              do: 'Open to page 436',
              see: 'The first page of the case: the caption, the dates it was argued (February 28 and March 1, 1966) and decided (June 13, 1966), and a short summary above the opinion.',
            },
            {
              do: 'Ask about the summary at the top',
              see: 'Ezekiel: “That summary, the syllabus, is written for readers by the Court’s staff. It is not part of the opinion and it is not law. Read the opinion itself.”',
            },
            {
              do: 'Turn to page 444 for the quoted line',
              ask: 'Which citation points a reader exactly to this page?',
              replies: [
                '384 U.S. 436 (1966)',
                '384 U.S. 436, 444 (1966)',
                '384 U.S. 444 (1966)',
              ],
              right: 1,
              why: 'The case still begins at 436, and 444 follows as the pinpoint. “384 U.S. 444” would say the case starts on page 444, which is wrong.',
            },
            {
              do: 'Pull the same case from the other sets',
              see: 'The same opinion is also at 86 S. Ct. 1602 and 16 L. Ed. 2d 694, with different page numbers. Three addresses, one opinion. When there is a U.S. cite, you cite that one.',
            },
          ],
          record: 'In your own words: what are the three numbers in 384 U.S. 436, 444, and what does each tell a reader?',
          after: 'You never searched by topic. The citation alone took you to the page. That is what it is for.',
        },
      },
      { say: 'In the unofficial sets you will see small numbered paragraphs, headnotes, written by the publisher’s editors. Handy for finding things.' },
      { say: 'But never quote or cite a headnote. It is an editor’s summary, not the court’s words. Only the opinion counts.' },
      {
        say: 'You will not always have the books. Today most lawyers start on a screen.',
        board: {
          title: 'Where to find a case',
          lines: [
            'Free: Google Scholar (Case law), CourtListener, Justia',
            'Free: supremecourt.gov and Cornell LII for the Supreme Court',
            'Paid, in the law library: Westlaw, Lexis, Bloomberg Law',
            'Paid tools add notes and tell you if the case is still good',
            'Whatever you use: read the case, not a summary of it',
          ],
        },
      },
      { say: 'A summary is someone else’s reading, and it can be wrong. Pull the opinion, find your page, and read the lines around it.' },
      {
        check: {
          ask: 'A memo quotes Mapp v. Ohio on the exclusionary rule, from page 655 of a case that begins on page 643 of volume 367. Which cite is right?',
          replies: [
            'Mapp v. Ohio, 367 U.S. 643, 655 (1961)',
            'Mapp v. Ohio, 367 U.S. 643 (1961)',
            'Mapp v. Ohio, 367 U.S. 655 (1961)',
            'Mapp v. Ohio, 655 U.S. 367 (1961)',
          ],
          right: 0,
          why: 'Volume 367, first page 643, pinpoint 655. Leaving the pinpoint off makes the reader hunt. Swapping the numbers puts you in the wrong volume.',
        },
      },
      {
        solve: {
          title: 'How far in is the pinpoint?',
          prompt: 'A memo cites `Brown v. Board of Education, 347 U.S. 483, 495 (1954)`. The case begins on page 483. How many pages past the first page is the pinpoint?',
          answer: 12,
          hints: [
            'The first number after the reporter is where the case begins. The number after the comma is the page you are sent to.',
            '495 minus 483.',
          ],
          solution: 'The case begins on page 483 and the pinpoint is page 495. 495 − 483 = 12, so the passage sits twelve pages past the first page.',
          after: 'Twelve pages is a lot to hunt through. That is why a pinpoint is not optional when you quote.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do lawyers write a citation as volume, set, page and year instead of just naming the case?',
          look: ['address', 'find', 'volume', 'page'],
          model: 'A name alone does not say where to read it, and many cases share names. The volume, set and page are an exact address, so anyone can pull the same opinion and check it. The pinpoint takes them to the right page.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          kind: 'write',
          title: 'Write the citation',
          prompt: 'Write one correct citation, in the form you just learned, for this case. Tinker v. Des Moines Independent Community School District; volume 393 of the U.S. Reports; the case begins on page 503; the quote you want is on page 506; decided in 1969.',
          starter: 'Tinker v. Des Moines, volume 393, page 503, 1969',
          tests: [
            { name: 'The case name: Tinker v. Des Moines', uses: 'Tinker v\\. Des Moines' },
            { name: 'The volume and set, with the first page: 393 U.S. 503', uses: '393 U\\.S\\. 503' },
            { name: 'The pinpoint page: 506', uses: '503,\\s*506' },
            { name: 'The year in parentheses: (1969)', uses: '\\(1969\\)' },
            { name: 'No court named: U.S. already says it', lacks: 'Cir\\.|S\\. Ct\\.' },
          ],
          hints: [
            'The order is: parties, volume, set, first page, comma, pinpoint, then the year in parentheses.',
            'Tinker v. Des Moines Independent Community School District, 393 U.S. 503, …',
          ],
          solution: 'Tinker v. Des Moines Independent Community School District, 393 U.S. 503, 506 (1969)',
          review: 'A correct citation has the parties, the volume (393), the set (U.S.), the first page (503), a comma and the pinpoint (506), and the year in parentheses. It does not name the court, because U.S. already means the Supreme Court.',
          after: 'Anyone in the country can pull that one off a shelf and land on page 506. That is a good citation.',
        },
      },
      { say: 'Next time: statutes and regulations, where many answers start before any case. Ezekiel tells me you owe him a favor for the shelf work.' },
    ],
    recap: [
      'A citation is an address: parties, volume, set of books, first page, pinpoint, then (court and) year.',
      'The letters name the court: U.S. the Supreme Court, F.3d and F.4th the appeals courts, F. Supp. the federal trial courts, regional sets the states.',
      'Cite the opinion, never the headnotes or the syllabus. They are not the court’s words.',
      'Find the case from its cite, and read the opinion around your page, not a summary of it.',
    ],
    words: [
      { term: 'reporter', means: 'a numbered set of books that prints court opinions in the order they were decided' },
      { term: 'pinpoint cite', means: 'the exact page inside a case where the passage you rely on appears' },
      { term: 'parallel citation', means: 'another address for the same opinion, in a different set of books' },
      { term: 'headnote', means: 'a summary paragraph written by a publisher’s editors; not law and never cited' },
      { term: 'syllabus', means: 'a short summary placed above a Supreme Court opinion; not part of the opinion' },
      { term: 'circuit', means: 'one of the federal appeals courts’ regions, as in the Second Circuit (2d Cir.)' },
    ],
    homework: {
      deed: 'Find a famous case from its citation and cite one page of it',
      how: 'Go to Google Scholar, pick “Case law”, and type 347 U.S. 483 (Brown v. Board of Education). Open the opinion and find the sentence “separate educational facilities are inherently unequal.” Write down the page it is on, then write the full citation with that page as the pinpoint, in the form from today.',
      link: 'https://scholar.google.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'law102-2',
    title: 'Statutes, regulations and the notes around them',
    minutes: 13,
    goals: [
      'Read a statute or regulation citation and find the section it points to',
      'Tell a statute from a regulation, and which one wins',
      'Use the notes after a statute to find the cases that explain it',
    ],
    steps: [
      {
        say: 'Last time you found a case from its address. But for many questions the first stop is not a case at all. It is a statute.',
        board: {
          title: 'LAW 102 · Lesson 2: Statutes and Regulations',
          lines: [
            'The statute: what Congress wrote',
            'The regulation: what an agency wrote under it',
            'Reading the words, one at a time',
            'The notes: cases that explain the section',
          ],
        },
      },
      { say: 'When Congress passes a law, it first appears alone, in the order passed. Later it is sorted by subject into the United States Code.' },
      {
        say: 'The Code has fifty-four titles, each a subject. A statute citation is a title, the Code, and a section.',
        board: {
          title: 'Reading a statute citation',
          lines: [
            '42 U.S.C. § 1983',
            '42 — the title (the Public Health and Welfare)',
            'U.S.C. — the United States Code',
            '§ — “section” (§§ for more than one) · 1983 — the section',
            'A few titles: 11 bankruptcy · 17 copyright · 26 taxes · 29 labor',
          ],
        },
      },
      { say: 'Every state has its own code too, with its own format. California’s burglary law, for example, is Cal. Penal Code § 459. Check the format.' },
      { say: 'Now reading one. Do not skim a statute the way you skim an email. Read the definitions first. Words mean what the statute says they mean.' },
      {
        say: 'Here is a made-up park rule. Read it slowly, one word at a time.',
        board: {
          title: 'A made-up statute: Alder Park Code § 4-2',
          lines: [
            '“No person shall operate a motor vehicle in the park,',
            'except an ambulance or a police car.”',
            '“Motor vehicle” means any vehicle powered by an engine',
            'or an electric motor.',
          ],
        },
      },
      { say: '“Shall” means must. “Except” carves out a rule’s edge. And the definition decides who is covered. A pedal bicycle has no motor, so it falls outside.' },
      {
        check: {
          ask: 'Under the made-up Alder Park rule, a teenager rides an electric scooter on a park path. What is the best reading?',
          replies: [
            'It is covered: an electric motor is in the definition',
            'It is not covered: a scooter is not a car',
            'It is covered only if it is going fast',
            'The rule cannot be read without a case',
          ],
          right: 0,
          why: 'The definition reaches “any vehicle powered by … an electric motor.” That covers the scooter. Read the defined words first, then ask whether the statute says anything more.',
        },
      },
      { say: 'Watch the small words. “And” means all of them are required. “Or” means any one is enough. A statute can turn on one of those.' },
      {
        check: {
          ask: 'A made-up rule: you need a permit to sell food or drinks at the market. You sell only lemonade. Do you need one?',
          replies: [
            'No, because you sell no food',
            'Yes: the rule reaches either food or drinks',
            'Only if you sell both',
            'Only if you sell more than a few cups',
          ],
          right: 1,
          why: '“Or” means either one triggers the rule, and lemonade is a drink. With “and” you would need to sell both. The one word changes the answer.',
        },
      },
      {
        say: 'Now regulations. Congress cannot write every detail, so a statute often hands an agency the job of filling them in.',
        board: {
          title: 'Statute and regulation',
          lines: [
            '29 U.S.C. § 213(a)(1): the statute exempts some from overtime',
            '29 C.F.R. § 541.100: Labor Dept. rule on who is an “executive”',
            'U.S.C. = Congress’s laws · C.F.R. = agencies’ rules',
            'A rule must stay within what the statute allows',
            'Constitution, then statute, then regulation',
          ],
        },
      },
      { say: 'An agency proposes a rule in the Federal Register, a daily paper. The public comments; the final rule is printed there, then collected in the C.F.R.' },
      { say: 'The C.F.R. has fifty titles, one per subject. The Labor Department’s rules sit mostly in title 29, the same number as labor in the Code.' },
      {
        say: 'Statutes are hard to understand alone. So publishers print annotated codes: the statute’s text, then notes you could not write yourself.',
        board: {
          title: 'What sits after the statute',
          lines: [
            'The text, with its date of passage and later amendments',
            'Cross-references to related sections and rules',
            'Notes of decisions: cases that interpreted this section',
            'Often grouped by topic, so you can jump to yours',
            'Secondary sources too: treatises, ALR, law review articles',
          ],
        },
      },
      {
        lab: {
          title: 'Look up a statute and follow the notes',
          at: 2,
          intro: 'Come over to the research slates. Marisol is looking up whether copying part of a book for class is allowed. Sit down beside her.',
          steps: [
            {
              do: 'Search for 17 U.S.C. § 107',
              see: 'The section appears: “Limitations on exclusive rights: Fair use.” Marisol: “Title 17 is copyright. Section 107 is the one everybody argues about.”',
            },
            {
              do: 'Read the factors the statute lists',
              ask: 'The section lists four factors a court weighs, introduced by “shall include.” What does “include” tell you?',
              replies: [
                'Only those four may be weighed',
                'Those four count, and a court may weigh others too',
                'Those four are only suggestions',
              ],
              right: 1,
              why: '“Include” means the list is not closed. Courts must look at the four, but may also consider other things. A word of the statute set that rule.',
            },
            {
              do: 'Scroll past the text to the notes',
              see: 'After the text come the date it passed and every amendment, cross-references, and then Notes of Decisions: summaries of cases that applied the section, each with its citation.',
            },
            {
              do: 'Open a note about teaching and copying',
              see: 'One summary says what a court decided when a school copied material, and gives a citation. Marisol copies it into her research log, then goes to read the whole opinion.',
            },
            {
              do: 'Check the date on the page',
              ask: 'Why does Marisol note when the page was last updated?',
              replies: [
                'Statutes can be amended, so she must know the text is current',
                'The date shows which legislature wrote the statute',
                'Old statutes are not law',
              ],
              right: 0,
              why: 'Legislatures amend statutes. Using last year’s text is a real risk, so every researcher records the source and the date.',
            },
          ],
          record: 'In your own words: what is the order Marisol worked in, from the statute to the cases?',
          after: 'Statute first, then the notes, then the cases themselves. That order saves hours.',
        },
      },
      { say: 'If you do not know the area yet, start with a secondary source: a treatise, an encyclopedia like American Jurisprudence, or a law review article.' },
      { say: 'They explain the law in plain words and point to the real sources. But they are guides, not authority. You cite the statute and the cases.' },
      {
        solve: {
          title: 'Statute or regulation?',
          prompt: 'A memo cites `21 C.F.R. § 101.9`, the rule on nutrition labels on food. In one word, is that a statute or a regulation?',
          answer: 'regulation',
          accept: ['a regulation', 'reg', 'regulations'],
          hints: [
            'U.S.C. is the United States Code. What do the letters C.F.R. stand for?',
            'Code of Federal Regulations: the agencies’ rules. So the answer is the second choice in the question, not the first.',
          ],
          solution: 'C.F.R. is the Code of Federal Regulations, where agency rules are collected. Title 21 is food and drugs, and the Food and Drug Administration wrote this one. So it is a regulation.',
          after: 'Now you can tell by the letters. U.S.C. is Congress. C.F.R. is an agency.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how is a statute different from a regulation, and which one wins if they disagree?',
          look: ['Congress', 'agency', 'statute', 'regulation'],
          model: 'A statute is a law passed by a legislature. A regulation is a rule written by an agency under authority a statute gave it. If they conflict, the statute wins, because the agency must stay within what the legislature allowed.',
        },
      },
      { pause: PAUSE },
      { say: 'One more habit. Write down where you found each source and the date. Your boss will ask “Where did you get that?” and you should know.' },
    ],
    recap: [
      'A statute cite is title, Code, section: 42 U.S.C. § 1983. States have their own codes and formats.',
      'Read the definitions first. “Shall” means must, “or” means any one, “and” means all, and “include” leaves the list open.',
      'Regulations are agency rules made under a statute: proposed and final in the Federal Register, collected in the C.F.R. The statute wins a conflict.',
      'The notes after an annotated statute summarize the cases that interpret it. Start there, then read the cases.',
    ],
    words: [
      { term: 'statute', means: 'a law passed by a legislature, such as Congress or a state legislature' },
      { term: 'regulation', means: 'a rule written by an agency under authority a statute gave it' },
      { term: 'U.S. Code', means: 'the federal statutes sorted by subject into fifty-four titles' },
      { term: 'C.F.R.', means: 'the Code of Federal Regulations, where federal agency rules are collected by title' },
      { term: 'Federal Register', means: 'the daily publication of proposed and final federal rules' },
      { term: 'annotated code', means: 'a code that prints the statute with notes, cross-references and summaries of cases' },
      { term: 'secondary source', means: 'a treatise, encyclopedia or article that explains the law; a guide, not authority' },
    ],
    homework: {
      deed: 'Look up the federal minimum wage and your state’s',
      how: 'Open 29 U.S.C. § 206 on Cornell’s Legal Information Institute and find the hourly amount in subsection (a)(1)(C) (it should be $7.25). Then find your own state’s minimum wage law on your state’s labor department site. Write the two citations and say which one actually applies to a worker where you live.',
      link: 'https://www.law.cornell.edu/uscode/text/29/206',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'law102-3',
    title: 'Is it still good law? Updating your research',
    minutes: 13,
    goals: [
      'Name the ways a case or statute can stop being good law',
      'Read a citator’s flags and know what to do next',
      'Say why a case that is still good law may not bind your court',
    ],
    steps: [
      {
        say: 'You found a case. It says exactly what you need. Before you rely on it, one question: is it still the law?',
        board: {
          title: 'LAW 102 · Lesson 3: Is It Still Good Law?',
          lines: [
            'Cases can be overruled or reversed',
            'Statutes can be amended or repealed',
            'A citator shows what happened since',
            'Good law is not always binding law',
          ],
        },
      },
      { say: 'Lawyers have been sanctioned for citing cases that no longer stood for what they claimed. It is a mistake you can fully prevent.' },
      {
        say: 'A case is law the day it is decided. Then the world moves. Here are the ways it can lose its force.',
        board: {
          title: 'How a case loses force',
          lines: [
            'Reversed: a higher court undoes this very case on appeal',
            'Overruled: a later case says the old rule was wrong',
            'Superseded: the legislature changes the law by statute',
            'Distinguished: later courts limit it to its own facts',
            'Criticized: later courts doubt it, but have not ended it',
          ],
        },
      },
      { say: 'Here is a famous one. In 1940 the Supreme Court said public schools could make children salute the flag. Three years later, it changed its mind.' },
      {
        say: 'The citation shows it. When a later case ends the old one, the Bluebook adds that to the cite, as subsequent history.',
        board: {
          title: 'Subsequent history in a cite',
          lines: [
            'Minersville School District v. Gobitis, 310 U.S. 586 (1940),',
            'overruled by West Virginia State Board of Education v.',
            'Barnette, 319 U.S. 624 (1943).',
            'Cite a case with its history, or do not cite it for that rule',
          ],
        },
      },
      { say: 'Two kinds of history. Direct history is the same case moving up: affirmed, reversed, sent back. Indirect history is other cases that mention yours.' },
      { say: 'Checking all of that by hand would take days. So paid databases have citators. KeyCite is Westlaw’s. Shepard’s is Lexis’s.' },
      {
        say: 'You enter a citation. The citator lists every later case that cites yours, and flags the ones that matter.',
        board: {
          title: 'Reading a citator',
          lines: [
            'Red flag: serious negative history, such as overruled. Stop.',
            'Yellow flag: some negative treatment. Read before you cite.',
            'No flag: nothing found. It does not prove safety.',
            'Every flag has a case behind it. Read that case.',
            'Free tools (Google Scholar’s “How cited”) list citers, no flags',
          ],
        },
      },
      {
        check: {
          ask: 'A citator shows a yellow flag on your case: “distinguished by” a later decision. What is the best next step?',
          replies: [
            'Drop the case: any flag means it is dead',
            'Ignore the flag: yellow is only a color',
            'Read the later case to see how and why it limited yours',
            'Cite it with the words “overruled by”',
          ],
          right: 2,
          why: 'A yellow flag is a warning, not a verdict. The later case may only be saying yours does not apply to different facts. Read it to see if your facts are close.',
        },
      },
      { say: 'A red flag can also be narrow. A case may decide three questions and be overruled on one. The other two may still be good. Read the flag.' },
      {
        lab: {
          title: 'Run a citator',
          at: 2,
          intro: 'Back to the research slates. Marisol has a citator open and a case she is not sure about. Let us check it together.',
          steps: [
            {
              do: 'Enter 310 U.S. 586 in the citator',
              see: 'Minersville School District v. Gobitis appears with a red flag at the top and a line saying it was overruled by West Virginia State Board of Education v. Barnette, 319 U.S. 624 (1943).',
            },
            {
              do: 'Decide what the red flag means',
              ask: 'Marisol’s memo wants to cite Gobitis for the idea that schools may compel the salute. What do you do?',
              replies: [
                'Cite it: it is a Supreme Court case',
                'Do not rely on it for that rule: it was overruled',
                'Cite it, but leave out the date',
              ],
              right: 1,
              why: 'A Supreme Court case that was overruled is no longer the law on that point. The flag saved Marisol from relying on a rule the Court rejected.',
            },
            {
              do: 'Run a made-up case with a yellow flag',
              see: 'Doe v. Roe (made up) shows a yellow flag. Of forty-one citing cases, thirty-six followed it, four distinguished it, and one criticized a part of it.',
            },
            {
              do: 'Judge whether Doe v. Roe is still good law',
              ask: 'What is the honest answer?',
              replies: [
                'No: it was criticized once',
                'Yes, but read the four that distinguished it and the one that criticized it',
                'Yes: a case cited forty times is untouchable',
              ],
              right: 1,
              why: 'It was followed far more than it was limited, so it is still the law. But the cases that limited it may match your facts. Read them before you rely on it.',
            },
            {
              do: 'Check the statute behind a 2015 case',
              see: 'A 2015 case in the notes says an agreement “must be in writing.” The statute’s history shows a 2019 amendment that removed the words “in writing.”',
            },
            {
              do: 'Decide what the amendment does',
              ask: 'What should Marisol do with the 2015 case?',
              replies: [
                'Rely on it: cases never change with statutes',
                'Throw out the whole case',
                'Read the amendment: the rule on that point may be gone',
              ],
              right: 2,
              why: 'When the legislature rewrites the words a court interpreted, the court’s rule on those words may no longer apply. Read the new text and see.',
            },
          ],
          record: 'In your own words: what do you check before you cite a case, and what do you check before you cite a statute?',
          after: 'Cases get a citator run. Statutes get an amendment check, and citators flag statutes too. Marisol does both before anything leaves her desk.',
        },
      },
      {
        check: {
          ask: 'A 1995 appeals case interprets a statute. In 2010 the legislature rewrites the exact phrase it interpreted. Is the case safe to cite for that phrase?',
          replies: [
            'Yes: a court’s decision outranks a later statute',
            'Yes, if it was a federal case',
            'No: it is automatically overruled, so never cite it',
            'Probably not: the words changed, so check what the amendment did',
          ],
          right: 3,
          why: 'Legislatures can change what a statute says, and then a case about the old words may no longer apply. Read the amendment before deciding either way.',
        },
      },
      { say: 'Now a different problem. A case can be perfectly good law and still not control your case. A Ninth Circuit case does not bind a Texas court.' },
      { say: 'Good law and binding law are two questions. First: is it still good? Then: does it bind my court, or does it only persuade?' },
      {
        check: {
          ask: 'A Ninth Circuit decision on a federal statute is still good law. A federal trial court in Texas faces the same question. Is it bound?',
          replies: [
            'Yes: every federal court must follow every circuit',
            'No: it binds only courts in the Ninth Circuit; in Texas it can only persuade',
            'Yes: any case that is still good law binds every court',
            'No: a court may never read cases from another circuit',
          ],
          right: 1,
          why: 'A court is bound by higher courts in its own system. Texas lies in the Fifth Circuit, so a Ninth Circuit opinion is only persuasive there, and a judge may find it helpful.',
        },
      },
      { say: 'One last habit. Update your research again right before you file. A case can be overruled the week you are writing the memo.' },
      {
        solve: {
          title: 'The word for the end of a rule',
          prompt: 'In 1943 the Supreme Court said its 1940 rule in Minersville v. Gobitis was wrong, and replaced it, in a different case. In one word, what does a citator say happened to Gobitis?',
          answer: 'overruled',
          accept: ['overruling', 'it was overruled', 'was overruled'],
          hints: [
            'Reversed is for the same case moving up on appeal. This was a later, different case.',
            'The word starts with “over” and appears in the cite itself.',
          ],
          solution: 'A later case from the same Court (Barnette) rejected the rule of the earlier one (Gobitis), so Gobitis was overruled. Had a higher court undone Gobitis itself on appeal, the word would be reversed.',
          after: 'Reversed is the same case going up. Overruled is a different, later case. Keep the two apart.',
        },
      },
      {
        note: {
          prompt: 'Write your own updating routine: the steps you will take with every case and statute before it goes in a memo.',
          example: 'Case: run it in a citator, read every red or yellow flag. Statute: read its amendment history. Then: is it binding in my court? Last: re-check the day I file.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the habit that separates careful researchers from careless ones. The best lawyers are the ones who check.' },
    ],
    recap: [
      'A case can lose force by being reversed, overruled, superseded by statute, limited (distinguished) or criticized.',
      'A citator lists later cases and flags the serious ones. Red means stop and read. Yellow means read before you cite. No flag does not prove safety.',
      'Read the case behind every flag. A flag may touch only one point of a case.',
      'Good law and binding law are different questions. Update again right before you file.',
    ],
    words: [
      { term: 'good law', means: 'a case or statute that is still valid and can be relied on' },
      { term: 'overruled', means: 'a later case says an earlier case’s rule was wrong and is no longer the law' },
      { term: 'reversed', means: 'a higher court undoes the lower court’s decision in the same case' },
      { term: 'distinguished', means: 'a later court limits a case to its own facts instead of following it' },
      { term: 'superseded', means: 'replaced by a new statute that changes the law the case relied on' },
      { term: 'citator', means: 'a tool, such as KeyCite or Shepard’s, that lists later cases citing yours and flags the negative ones' },
      { term: 'subsequent history', means: 'what happened to a case later, added to its citation, such as “overruled by …”' },
    ],
    homework: {
      deed: 'Trace what happened to one famous case',
      how: 'On Google Scholar, search Minersville School District v. Gobitis and click “How cited.” Find West Virginia State Board of Education v. Barnette in the list. Then write the full citation for Gobitis with its subsequent history, as in today’s board, and one sentence on what changed.',
      link: 'https://scholar.google.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'law102-4',
    title: 'IRAC and the office memo',
    minutes: 14,
    goals: [
      'Organize any legal question as Issue, Rule, Application, Conclusion',
      'Name the parts of an office memo and what each is for',
      'Write an application paragraph that ties a rule to the facts',
    ],
    steps: [
      {
        say: 'All that research ends in writing. Today you learn the shape of nearly every legal analysis: IRAC. It also organizes an email or an argument.',
        board: {
          title: 'LAW 102 · Lesson 4: IRAC and the Office Memo',
          lines: [
            'Issue: the question',
            'Rule: the law that answers it',
            'Application: the rule meeting the facts',
            'Conclusion: the answer, with the reasons behind it',
          ],
        },
      },
      { say: 'Picture your supervising lawyer at the door: “Can the landlord keep this deposit? I need to know by two.” You answer with a memo.' },
      { say: 'An office memo is objective. It tells your boss what the law probably gives, including the bad news. A brief for a court argues. A memo informs.' },
      {
        say: 'A memo has a standard shape, so a busy lawyer finds any part in seconds.',
        board: {
          title: 'The parts of an office memo',
          lines: [
            'Heading: To, From, Date, Re',
            'Question Presented · Brief Answer',
            'Facts: only the ones that matter, told fairly',
            'Discussion: the IRAC, one issue at a time',
            'Conclusion: what to do next',
          ],
        },
      },
      { say: 'Mark it “Privileged and Confidential — Attorney Work Product.” It reveals the firm’s thinking, so it stays inside the office.' },
      { say: 'The Question Presented is one sentence: under this law, does this thing happen, when these key facts are true? The Brief Answer comes right after it.' },
      {
        say: 'A worked example, with a made-up statute. Most states have a similar one, but check yours.',
        board: {
          title: 'Made-up State Code § 12-5, and the facts',
          lines: [
            '§ 12-5: A landlord must return a tenant’s deposit, or send a',
            'written list of deductions, within 30 days after move-out.',
            'A landlord who does neither loses the right to keep any of it.',
            'Facts: Dana moved out March 1. Her landlord, Mr. Ruiz, mailed',
            '$900 of her $1,200 deposit on April 3, noting “$300, stove.”',
          ],
        },
      },
      {
        say: 'Issue: did Mr. Ruiz keep the $300 properly? Rule: the statute, and its two options inside thirty days. Now the heart of it, the application.',
        board: {
          title: 'IRAC on Dana’s deposit',
          lines: [
            'I: Did Ruiz comply with § 12-5 when he kept $300?',
            'R: Return the deposit or send a list within 30 days',
            'A: 30 days from March 1 ends March 31. He acted April 3.',
            'A: Neither option was met in time, so the right is lost.',
            'C: He likely cannot keep the $300; Dana is owed it back.',
          ],
        },
      },
      { say: 'The rule section states the law exactly, with its source. If cases explain how courts read it, say what they did and cite them.' },
      { say: 'The application is where the work happens. Take the rule apart into its elements, then match each one to a fact, one at a time.' },
      { say: 'Use the rule’s own words in your application. If the statute says “thirty days,” say “thirty days.” A reader should see the rule meeting the facts.' },
      {
        check: {
          ask: 'Which sentence is the application? “Ruiz mailed the check on April 3, three days after the thirty days ended on March 31.”',
          replies: ['Issue', 'Rule', 'Application', 'Conclusion'],
          right: 2,
          why: 'It ties a fact (April 3) to the rule’s requirement (thirty days). The issue asks, the rule states the law, the application connects them, and the conclusion answers.',
        },
      },
      {
        check: {
          ask: 'Which version would a supervising lawyer rather read in the Application?',
          replies: [
            'Ruiz violated the statute.',
            'The statute says thirty days.',
            'Ruiz had until March 31 and acted April 3, so neither option was met in time.',
            'Dana is obviously right.',
          ],
          right: 2,
          why: 'A conclusion with no reasons gives the lawyer nothing to check. A bare rule skips the facts. The third version shows both the rule and how the facts meet it.',
        },
      },
      { say: 'Be honest about doubt. Say “likely,” “probably” or “unclear” when it is true. If you found no case on point, say so. Never invent law to fill a gap.' },
      { say: 'Also address the other side’s best argument. Maybe Ruiz will say the note counts as a list. Answer it, briefly. A memo that ignores it is a trap.' },
      { say: 'Write plainly. Short sentences, one point each, a cite after every statement of law, and the answer up front. Your reader has more to do today.' },
      {
        solve: {
          title: 'How late was the notice?',
          prompt: 'Under the made-up § 12-5, Dana moved out March 1 and the landlord had thirty days. Counting the thirtieth day after March 1 as the deadline, he acted April 3. How many days after the deadline was that?',
          answer: 3,
          hints: [
            'March has 31 days. Thirty days after March 1 lands on March 31.',
            'April 3 is three days past March 31.',
          ],
          solution: 'Thirty days after March 1 is March 31, because March has 31 days. April 3 is three days later. So the landlord was three days late.',
          after: 'Three days is enough to lose it. This is why PARA 201 spends a whole lesson on counting days.',
        },
      },
      {
        code: {
          kind: 'write',
          title: 'Write the application and conclusion',
          prompt: 'Using the facts and § 12-5 above, write one paragraph: the Application, then the Conclusion. Show the deadline (March 31), the date he acted (April 3), that he met neither option, and what that likely means for the $300.',
          starter: 'Ruiz violated the statute.',
          tests: [
            { name: 'Names the deadline: March 31', uses: 'March 31' },
            { name: 'Names when he acted: April 3', uses: 'April 3' },
            { name: 'Says he was three days late', uses: '(three|3) days', flags: 'i' },
            { name: 'Says he met neither option: returned or listed', uses: 'neither|did not|didn.t|not (return|send)', flags: 'i' },
            { name: 'Honest about doubt: likely, probably or should', uses: 'likely|probably|should', flags: 'i' },
            { name: 'Mentions the $300', uses: '\\$?300' },
            { name: '40 to 130 words', words: [40, 130] },
          ],
          hints: [
            'Start with the rule’s clock: he had thirty days after March 1, so until March 31.',
            'Then the fact: he mailed the check and note on April 3, three days late. So he met neither the “return” nor the “list” option in time.',
            'End with the answer, hedged honestly: he likely lost the right to keep the $300.',
          ],
          solution: 'Mr. Ruiz had thirty days after Dana moved out on March 1, so his deadline was March 31. He mailed the check and the note on April 3, three days late. Because he neither returned the full deposit nor sent a written list of deductions by March 31, he met neither option in § 12-5. Ruiz therefore likely lost the right to keep the $300, and Dana is probably owed the other $300.',
          review: 'A strong paragraph works the statute’s own clock (thirty days from March 1 is March 31), sets the fact against it (April 3, three days late), says plainly that neither option was met, and ends on a hedged conclusion (he likely lost the $300). It uses the rule’s words and gives the reader reasons, not just a verdict.',
          after: 'A lawyer can check every step of that. Rule, facts, answer. That is the whole job.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does the application come before the conclusion, and why not just state the answer?',
          look: ['reasons', 'facts', 'rule', 'check'],
          model: 'The reader needs to see how the rule meets the facts so the lawyer can check the reasoning and trust the answer. A bare answer cannot be checked. The conclusion is the result of the application, not a replacement for it.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the whole class: find it, read it, check it, write it. Once you can do all four, you will not need to guess about the law.' },
    ],
    recap: [
      'IRAC: Issue, Rule, Application, Conclusion. Use it for one question at a time.',
      'An office memo is objective: heading, Question Presented, Brief Answer, Facts, Discussion, Conclusion.',
      'The application matches each part of the rule to a fact, in the rule’s own words, and includes the other side’s best argument.',
      'Hedge honestly, never invent law, and put the answer first so a busy reader can act on it.',
    ],
    words: [
      { term: 'IRAC', means: 'Issue, Rule, Application, Conclusion: the standard way to organize a legal analysis' },
      { term: 'office memo', means: 'an objective written analysis a lawyer relies on, telling what the law probably gives' },
      { term: 'question presented', means: 'the one-sentence legal question a memo answers, with its key facts' },
      { term: 'brief answer', means: 'the short answer, with the main reasons, placed right after the question' },
      { term: 'application', means: 'the part of the analysis where the rule is matched to the facts' },
      { term: 'attorney work product', means: 'materials a lawyer or staff prepare in anticipation of a lawsuit, which the other side generally cannot demand' },
    ],
    homework: {
      deed: 'Write an IRAC memo on a rule from your own life',
      how: 'Pick a real written rule you live under: a parking sign, a syllabus late policy, a lease clause. Write 150–250 words with four labeled parts: Issue, Rule (quote it), Application (match it to what actually happened to you), Conclusion. Then have a friend say whether they could check every step.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A brief cites Brown v. Board of Education, 347 U.S. 483, 495 (1954). What does the 495 tell a reader?',
    replies: [
      'The case begins on page 495',
      'The passage relied on is on page 495',
      'The volume the case is in',
      'The Court’s docket number',
    ],
    right: 1,
    why: 'The case begins on page 483. The number after it is the pinpoint: the exact page for the passage the writer relies on, so a reader can go straight there.',
  },
  {
    ask: 'A citation reads 88 F.3d 120 (4th Cir. 1996). Which court decided it?',
    replies: [
      'The U.S. Supreme Court',
      'A federal trial court in the Fourth Circuit',
      'A state supreme court',
      'The federal court of appeals for the Fourth Circuit',
    ],
    right: 3,
    why: 'F.3d prints the federal courts of appeals, and (4th Cir.) names the Fourth Circuit. Federal trial courts appear in F. Supp.',
  },
  {
    ask: 'A memo cites 29 U.S.C. § 206. What is that?',
    replies: [
      'Section 206 of title 29 of the United States Code, a federal statute',
      'A federal regulation in title 29 of the C.F.R.',
      'A case in volume 29 of the U.S. Reports',
      'Page 206 of a state code',
    ],
    right: 0,
    why: 'U.S.C. is the United States Code, so this is a statute: title 29, section 206. A regulation would say C.F.R., and a case would give parties and a reporter.',
  },
  {
    ask: 'A federal agency announces a proposed rule and asks the public to comment. Where is it first published?',
    replies: [
      'The United States Code',
      'The Statutes at Large',
      'The Federal Register',
      'The Supreme Court’s reports',
    ],
    right: 2,
    why: 'Proposed and final federal rules appear in the Federal Register, a daily publication. Final rules are later collected in the Code of Federal Regulations.',
  },
  {
    ask: 'Why should a researcher never quote a headnote as if it were the court’s words?',
    replies: [
      'Headnotes are too long',
      'Headnotes are written by the publisher’s editors, not the court',
      'Headnotes are only in state courts’ opinions',
      'Headnotes are always wrong',
    ],
    right: 1,
    why: 'A headnote is an editor’s summary, helpful for finding things but not part of the opinion. Only the court’s own words count as the case.',
  },
  {
    ask: 'You are using an annotated statute. What do the “notes of decisions” after a section give you?',
    replies: [
      'The president’s signing statement',
      'The statute’s original text only',
      'A list of every person who voted on it',
      'Summaries of cases that interpreted that section',
    ],
    right: 3,
    why: 'The notes of decisions collect cases that applied the section, often grouped by topic, so you can jump to the ones about your issue.',
  },
  {
    ask: 'A citator shows a red flag on a case: “overruled by” a later Supreme Court decision. What is the best step?',
    replies: [
      'Do not rely on it for the overruled point, and read the later case',
      'Cite it anyway, since a flag is only advice',
      'Cite it but change its date',
      'Cite the later case’s headnotes instead',
    ],
    right: 0,
    why: 'An overruled case is not good law on that point. Read the flagged case to see which part was overruled, then rely on the later case instead.',
  },
  {
    ask: 'A 2012 case interprets a statute. In 2018 the legislature amends that exact language. What should you check before citing the case?',
    replies: [
      'Nothing: a case always outranks a statute',
      'Only whether the case is from a federal court',
      'What the amendment changed in the words the case interpreted',
      'Whether the case has headnotes',
    ],
    right: 2,
    why: 'When the legislature rewrites the words a court interpreted, the court’s rule on those words may no longer apply. Read the amendment and see.',
  },
  {
    ask: 'In IRAC, which part matches each element of the rule to the facts of the client’s situation?',
    replies: ['Issue', 'Application', 'Rule', 'Conclusion'],
    right: 1,
    why: 'The application is where the rule meets the facts, element by element. The rule states the law, the issue asks the question, and the conclusion gives the answer.',
  },
  {
    ask: 'A statute gives a landlord 30 days after a March 1 move-out to return a deposit or list deductions. He acts April 3. The question is whether he lost the right to keep it. Which Brief Answer is best?',
    replies: [
      'See Discussion.',
      'It depends.',
      'The statute says thirty days.',
      'Probably yes: the deadline was March 31 and he was three days late.',
    ],
    right: 3,
    why: 'A Brief Answer gives the answer with its main reason, honestly hedged. “It depends” and “See Discussion” tell the reader nothing, and the bare rule skips the answer.',
  },
];
