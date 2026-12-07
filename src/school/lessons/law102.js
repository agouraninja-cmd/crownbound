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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'law102-5',
    title: 'Short cites, Id. and signals',
    minutes: 12,
    goals: [
      'Cite a case in full once, then in short form or with Id.',
      'Tell when Id. is safe and when it points to the wrong authority',
      'Choose a signal that says how an authority relates to your sentence',
    ],
    steps: [
      {
        say: 'Welcome back to the Reading Room. Unit one taught you to find the law. Now we practice until it is automatic, starting with how you cite it.',
        board: {
          title: 'LAW 102 · Lesson 5: Citing Without Clutter',
          lines: [
            'Full cite once, short form after',
            'Id.: “the same as the one just before”',
            'When Id. is safe, and when it lies',
            'Signals: how a source relates to your point',
          ],
        },
      },
      { say: 'A memo cites the same case again and again. If you wrote the full citation every time, the page would drown in numbers.' },
      {
        say: 'The rule of thumb: the first time you cite a case in a document, give the full cite. After that, use the short form.',
        board: {
          title: 'Full cite, then short cite',
          lines: [
            'First: Miranda v. Arizona, 384 U.S. 436, 444 (1966).',
            'Later: Miranda, 384 U.S. at 445.',
            'Short form: one party name, volume, set, “at”, page',
            'No year, no first page: the reader already has them',
            'The “at” says: this page is inside the case',
          ],
        },
      },
      { say: 'The pinpoint stays in the short form. A short cite with no page sends the reader hunting, which is the thing a citation exists to prevent.' },
      {
        say: 'There is an even shorter tool. Id. means “the same authority as the one cited immediately before.”',
        board: {
          title: 'Id.: the shortest cite',
          lines: [
            'Gideon v. Wainwright, 372 U.S. 335, 344 (1963).',
            'Id. at 345.        ← same case, a different page',
            'Id.                ← same case, same page',
            'Capital I, period after “Id.” — it is an abbreviation',
          ],
        },
      },
      { say: 'Here is the danger. Id. points to the cite right before it, whatever that was. Put another authority in between and Id. now points at the wrong one.' },
      { say: 'It is also unsafe if the cite before it listed two authorities, because the reader cannot tell which one you mean. Then use a short form instead.' },
      { say: 'And watch your edits. If you move a paragraph, every Id. in it may now follow a different cite. Re-read every Id. after you move text.' },
      {
        check: {
          ask: 'Your paragraph cites Gideon, then Miranda. Next sentence relies on Gideon again. What is the safest cite for it?',
          replies: [
            'Id.',
            'Gideon, 372 U.S. at 344.',
            'Miranda, 384 U.S. at 444.',
            'Gideon v. Wainwright (1963).',
          ],
          right: 1,
          why: 'Id. would point to Miranda, the cite just before. A short form with name, set, “at” and page points to Gideon exactly. Dropping the page leaves the reader hunting.',
        },
      },
      {
        say: 'Now signals. A signal is a short word before a citation that tells the reader how the authority relates to your sentence.',
        board: {
          title: 'Four signals worth knowing',
          lines: [
            '(no signal) — directly says it, or is the source of a quote',
            'See — clearly supports, but does not say it in so many words',
            'Cf. — supports by analogy: a related situation',
            'But see — points the other way: the reader should know',
          ],
        },
      },
      { say: 'No signal is a strong claim. It says the case states your point or you are quoting it. If it only supports the point, you need “See.”' },
      { say: 'Using no signal when the case merely supports you quietly overstates it. A careful reader pulls the page, and your credibility drops.' },
      { say: '“But see” is honesty built into the format. When real authority points the other way, you show it to the reader instead of hiding it.' },
      {
        check: {
          ask: 'A case on school speech supports your point about protest in a public park only by analogy. Which signal fits?',
          replies: ['No signal', 'See', 'But see', 'Cf.'],
          right: 3,
          why: 'Cf. means the authority supports the point by analogy, since the situation is related but not the same. No signal or “See” would say it fits more closely than it does.',
        },
      },
      {
        solve: {
          title: 'Which cites can be Id.?',
          prompt: 'A paragraph cites in order: (1) Gideon in full, (2) Gideon again, (3) Miranda in full, (4) Miranda again, (5) Gideon again, (6) Gideon again. Each cite stands alone. How many of cites 2 to 6 can safely be Id.?',
          answer: 3,
          hints: [
            'Id. is safe only when the cite just before is a single authority, and the very same one.',
            'Cite 2 follows Gideon, 4 follows Miranda, 5 follows Miranda but is Gideon, 6 follows Gideon.',
          ],
          solution: 'Cite 2 follows Gideon (Id. works). Cite 4 follows Miranda (works). Cite 5 is Gideon but follows Miranda, so it needs a short form. Cite 6 follows Gideon (works). Three.',
          after: 'Cite 5 is the trap. Id. looks lazy-safe, and it is the one that quietly points at the wrong case.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do lawyers use short forms and Id. instead of the full cite every time, and what is the risk of Id.?',
          look: ['short', 'reader', 'immediately', 'before'],
          model: 'Short forms keep the page readable while still sending the reader to the right case and page. Id. is the shortest, but it points to whatever was cited just before it, so it breaks if another cite comes between or the text moves.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          kind: 'write',
          title: 'Cite it three ways',
          prompt: 'Write three sentences about the right to a lawyer. Sentence 1 cites Gideon v. Wainwright in full: 372 U.S. 335, 344 (1963). Sentence 2 cites page 345 of the same case with Id. Sentence 3 cites Miranda in full: 384 U.S. 436, 444 (1966).',
          starter: 'The Court said a person facing a serious charge needs a lawyer.',
          tests: [
            { name: 'The full Gideon cite with the pinpoint', uses: 'Gideon v\\. Wainwright, 372 U\\.S\\. 335, 344 \\(1963\\)' },
            { name: 'Id. with a page for sentence 2', uses: 'Id\\. at 345' },
            { name: 'The full Miranda cite', uses: 'Miranda v\\. Arizona, 384 U\\.S\\. 436, 444 \\(1966\\)' },
            { name: 'Gideon’s name written out only once', count: 'Gideon v\\.', max: 1 },
            { name: '35 to 110 words', words: [35, 110] },
          ],
          hints: [
            'Sentence 1 ends with the full cite. Sentence 2 can end with: Id. at 345.',
            'Put the Miranda sentence last, so Id. is never left pointing at Miranda by mistake.',
          ],
          solution: 'A person charged with a serious crime has the right to a lawyer, even if poor. Gideon v. Wainwright, 372 U.S. 335, 344 (1963). The Court explained why that matters to a fair trial. Id. at 345. Police must also warn suspects of their rights before questioning. Miranda v. Arizona, 384 U.S. 436, 444 (1966).',
          review: 'The first Gideon cite should be full with its pinpoint and year. The second should use Id. at a page, directly after the Gideon cite, and the Miranda cite should be full on first use. Id. must never follow a different authority.',
          after: 'Every cite there lands on the right case and page. That is what clean citing looks like.',
        },
      },
      { say: 'Next, the step before all citing: turning a plain-English question into a research plan.' },
    ],
    recap: [
      'Cite a case in full the first time in a document. After that use a short form with the page: Miranda, 384 U.S. at 445.',
      'Id. means the single authority cited just before. Another cite between, or two cites before, makes it unsafe.',
      'Signals show how a source relates: no signal says it directly, See supports, Cf. is by analogy, But see points the other way.',
      'After you move text, re-read every Id.',
    ],
    words: [
      { term: 'short form', means: 'a trimmed citation used after the full one: a party name, the reporter, “at” and a page' },
      { term: 'Id.', means: 'short for “the same authority as the one just before”; a page can follow: Id. at 345' },
      { term: 'signal', means: 'a word before a citation, such as See or Cf., telling how it relates to the sentence' },
      { term: 'Cf.', means: 'a signal for authority that supports the point only by analogy' },
      { term: 'But see', means: 'a signal for authority that points the other way from the sentence' },
    ],
    homework: {
      deed: 'Cite two real cases in a short paragraph, using Id. correctly',
      how: '1. On Google Scholar, look up Gideon v. Wainwright (372 U.S. 335) and Brown v. Board of Education (347 U.S. 483). 2. Find one sentence in each you could quote. Note its page. 3. Write a five-sentence paragraph on how each case is used today, with a full cite the first time each appears, then a short cite or Id. 4. Re-read every Id. and check which cite comes right before it. Keep the paragraph.',
      link: 'https://scholar.google.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'law102-6',
    title: 'From a plain question to a research plan',
    minutes: 13,
    goals: [
      'Turn a client’s plain question into facts, an issue and a jurisdiction',
      'Choose search terms and start with a source that gives background',
      'Keep a research log so another person can retrace your path',
    ],
    steps: [
      {
        say: 'Nobody walks into a law office and says, “I have an issue under section 12-5.” They say, “My landlord kept my money.” Your job is the translation.',
        board: {
          title: 'LAW 102 · Lesson 6: A Plan Before a Search',
          lines: [
            'Facts first, then the legal question',
            'Which jurisdiction’s law governs?',
            'Search terms, and where to start',
            'The research log, and when to stop',
          ],
        },
      },
      { say: 'Start with the facts, in order, with dates. Who did what, when? Facts decide which rules even apply, so pin them down before you type a word.' },
      { say: 'Then the question, in legal terms. “My landlord kept my money” becomes: may a landlord keep part of a deposit after sending the list late?' },
      {
        say: 'Then the jurisdiction. Whose law governs? A state’s landlord law only applies in that state, and a federal law applies everywhere in the country.',
        board: {
          title: 'The plan, in order',
          lines: [
            '1. Facts: who, what, when, with dates',
            '2. Issue: the legal question in one sentence',
            '3. Jurisdiction: federal, which state, which court',
            '4. Search terms: the words the law itself would use',
            '5. Start broad: a source that gives background',
          ],
        },
      },
      { say: 'The wrong jurisdiction wastes hours. A perfect case from another state is only persuasive, never binding. Check where the events happened.' },
      { say: 'Search terms next. The law uses its own words. A tenant says “refund”; the statute says “security deposit.” Think of two or three names for each idea.' },
      {
        say: 'Search tools take simple operators. Learn the basics and you will find the law faster.',
        board: {
          title: 'Searching, the basics',
          lines: [
            '“security deposit” — quotes keep the words together',
            'deposit AND landlord — both must appear',
            'deposit OR bond — either may appear',
            'Westlaw: /s same sentence, /p same paragraph',
            'Too many hits? add a term. Too few? drop one',
          ],
        },
      },
      { say: 'Do not begin with a case. Begin with a secondary source: a practice guide, a legal encyclopedia or a treatise that explains the topic in plain terms.' },
      { say: 'Corpus Juris Secundum and American Jurisprudence are national legal encyclopedias. Many states have practice guides too. Ask the librarian.' },
      { say: 'A secondary source is a map, not the law. It explains and points to statutes and cases. You read those, and you cite those, not the map.' },
      {
        check: {
          ask: 'A friend says her landlord kept her deposit, and she lives in Ohio but the apartment was in Michigan. Which state’s law do you research first?',
          replies: [
            'Ohio, where she lives now',
            'Michigan, where the apartment and lease were',
            'Federal law, since two states are involved',
            'Whichever has the shorter statute',
          ],
          right: 1,
          why: 'A landlord-tenant dispute is usually governed by the law of the place the property is. Where she lives now does not change that. Confirm it, but start with Michigan.',
        },
      },
      {
        lab: {
          title: 'Plan Dana’s research',
          at: 2,
          intro: 'Come to the research slates. Marisol has Dana’s file open, and we are going to plan the search before touching a single case.',
          steps: [
            {
              do: 'Write the facts and the question',
              see: 'On the slate: Dana moved out March 1. Her landlord mailed back $900 of $1,200 on April 3, with a note, “$300, stove.” Question: may he keep the $300?',
            },
            {
              do: 'Choose the first search',
              ask: 'Which first search is most likely to find the right statute?',
              replies: [
                'landlord',
                'deposit',
                '“security deposit” AND tenant AND “30 days”',
              ],
              right: 2,
              why: 'One loose word returns thousands of results. Quotes and AND narrow the search to the idea and the deadline, which is exactly what this dispute turns on.',
            },
            {
              do: 'Open a secondary source first',
              see: 'Marisol pulls a state landlord-tenant practice guide. In two pages it explains deposits, the thirty-day deadline and the penalty, and lists the statute and three cases.',
            },
            {
              do: 'Choose the next move',
              ask: 'The guide names the statute. What do you do next?',
              replies: [
                'Stop: the guide is enough to cite',
                'Read the statute itself, then its notes and cases',
                'Search every state’s cases at once',
              ],
              right: 1,
              why: 'The guide is a map. The statute and the cases it leads to are the law. Read them yourself, and cite them, not the guide.',
            },
            {
              do: 'Write the log row',
              see: 'One line: today’s date, “practice guide,” the search terms used, the statute found, and “next: read § 12-5 and its cases.” Marisol: “If I get hit by a bus, someone can pick this up.”',
            },
          ],
          record: 'In your own words: why do you plan the facts, jurisdiction and terms before you search?',
          after: 'Ten minutes of planning, and the search that follows is aimed. That ratio is worth keeping.',
        },
      },
      {
        say: 'Keep a research log as you go. It can be a spreadsheet or a page, and it matters more than it seems.',
        board: {
          title: 'A research log, one row a step',
          lines: [
            'Date · Source · Search terms',
            'Finding: the authority, with its cite',
            'Dead end? Say so, so no one walks it twice',
            'Next step: what you will do next',
          ],
        },
      },
      { say: 'It saves you from repeating searches, it lets a supervisor see your path, and it records the dead ends so no one walks them twice.' },
      { say: 'Knowing when to stop is a skill too. When the same few authorities keep appearing in every source, you have likely found the core.' },
      { say: 'At your deadline, hand over what you have and say what is left. A clear report of the gaps is worth more than a hurried guess dressed as an answer.' },
      {
        check: {
          ask: 'Your log shows the same three cases cited in the guide, the annotations and two cases you found. What does that most likely mean?',
          replies: [
            'You made a mistake searching',
            'You probably have the core authorities',
            'You must search a different state',
            'The statute is invalid',
          ],
          right: 1,
          why: 'When different routes keep leading to the same few authorities, they are probably the main ones. You still update them, but the search is converging, not failing.',
        },
      },
      {
        note: {
          prompt: 'Write your own opening routine: the first four things you will do with any legal question before you search.',
          example: 'Dated facts. The question in one sentence. Which state or court. Two or three names for each idea. Then a practice guide.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          kind: 'write',
          title: 'Write the plan',
          prompt: 'Dana’s landlord kept $300 of a $1,200 deposit, then mailed the rest and a note on April 3, after she moved out March 1. Write a three-line plan labeled Facts, Issue and Search terms. Name the jurisdiction in the Issue line.',
          starter: 'Dana wants her money back.',
          tests: [
            { name: 'A line labeled Facts', uses: 'Facts?:', flags: 'i' },
            { name: 'A line labeled Issue', uses: 'Issues?:', flags: 'i' },
            { name: 'A line labeled Search terms', uses: 'Search terms?:', flags: 'i' },
            { name: 'The facts include the dates: March 1 and April 3', uses: 'March 1[\\s\\S]*April 3|April 3[\\s\\S]*March 1' },
            { name: 'A jurisdiction is named', uses: 'state|jurisdiction|federal|county', flags: 'i' },
            { name: 'The search uses the phrase “security deposit”', uses: 'security deposit', flags: 'i' },
            { name: '30 to 110 words', words: [30, 110] },
          ],
          hints: [
            'Facts: Dana moved out March 1; the landlord mailed $900 and a note on April 3, keeping $300.',
            'Issue: under the state’s deposit statute, may the landlord keep the $300 after the deadline? Then add search terms.',
          ],
          solution: 'Facts: Dana moved out March 1. On April 3 her landlord mailed back $900 of her $1,200 deposit with a note, “$300, stove.”\nIssue: Under this state’s deposit statute, may the landlord keep $300 when he acted after thirty days?\nSearch terms: “security deposit” AND tenant AND “30 days”; deductions; “written list”.',
          review: 'A good plan puts the dated facts in order, states the issue as one legal question with the jurisdiction named, and lists search terms the statute itself would use, such as the exact phrase “security deposit.”',
          after: 'That is a plan someone else could follow tomorrow. That is the point of writing it down.',
        },
      },
      { say: 'Next, once you have found an authority, how to read it for what it actually decides.' },
    ],
    recap: [
      'Plan first: facts with dates, the issue as one legal question, the governing jurisdiction, the law’s own search terms.',
      'Start with a secondary source for background and leads, then read and cite the statute and cases it points to.',
      'Quotes keep phrases together, AND narrows, OR widens. Too many hits means add a term.',
      'Keep a log: date, source, terms, finding, next step. When the same authorities keep appearing, you have likely found the core.',
    ],
    words: [
      { term: 'jurisdiction', means: 'the place and court system whose law applies, such as a state or the federal courts' },
      { term: 'secondary source', means: 'a work that explains the law, such as a treatise or practice guide; not law itself' },
      { term: 'primary source', means: 'the law itself: a statute, a regulation or a court opinion' },
      { term: 'research log', means: 'a running record of dates, sources, search terms, findings and next steps' },
      { term: 'treatise', means: 'a book by an expert that covers one area of law in depth' },
    ],
    homework: {
      deed: 'Write a research plan and log for one real legal question',
      how: '1. Pick a real question about a rule near you (a school policy, a state traffic law, a lease clause). 2. Write its facts, the issue as one sentence and the jurisdiction. 3. List three search terms and what each might be called in the law itself. 4. Make a log with columns: date, source, search terms, finding, next step. 5. Search for 15 minutes and fill in at least three rows. Keep the log.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'law102-7',
    title: 'Reading closely: holdings, dicta and statute text',
    minutes: 13,
    goals: [
      'Separate a case’s holding from dicta and from its facts',
      'Read a statute’s and, or, shall, may and exceptions exactly',
      'State a holding in one sentence that a reader can check',
    ],
    steps: [
      {
        say: 'You have found a case. Now the question that matters: what did it actually decide? Careless readers quote the wrong sentence.',
        board: {
          title: 'LAW 102 · Lesson 7: Reading Closely',
          lines: [
            'Holding: what the court decided, and why',
            'Dicta: the extra remarks that were not needed',
            'Statutes: and, or, shall, may, unless',
            'One sentence you could defend',
          ],
        },
      },
      { say: 'A made-up case to practice on, clearly fictional: Hale v. Marsh Creek Apartments, a state supreme court case from 2015, on our deposit statute.' },
      {
        say: 'Facts: Ms. Hale’s landlord emailed her his list of deductions on day twenty-nine. She said the statute’s word “written” meant paper only.',
        board: {
          title: 'Hale v. Marsh Creek Apartments (made up)',
          lines: [
            'Statute: list of deductions must be “in writing”',
            'Facts: landlord emailed the list on day 29',
            'Hale: “writing” means paper, so the list failed',
            'Court: an emailed list is a writing; the landlord won',
            'Court adds: “a text message may well be enough too”',
          ],
        },
      },
      { say: 'The holding is the answer to the question the case needed to decide, tied to the facts that mattered. Here: an emailed list counts as “written.”' },
      { say: 'The text-message line is dicta. The case was about an email. The judge did not need to decide texts, so the remark is not part of the holding.' },
      { say: 'Why does it matter? A holding binds courts below. Dicta only persuades, and a court may brush it aside. Do not cite dicta as if it were the law.' },
      {
        say: 'Test it: change a fact and ask if the result flips. Facts that would flip it belong to the holding; the rest is background.',
        board: {
          title: 'Finding the holding',
          lines: [
            'What was the question the court had to answer?',
            'What did it answer, in the court’s own reasoning?',
            'Which facts did that answer depend on?',
            'What did it say that it did not need to say? (dicta)',
          ],
        },
      },
      {
        check: {
          ask: 'In Hale, the court remarks that a text message “may well be enough too.” You are researching a text message. How should you treat that line?',
          replies: [
            'As the holding: it binds every court',
            'As dicta: persuasive, but the case decided an email',
            'As wrong, because courts never discuss other facts',
            'As the statute’s own words',
          ],
          right: 1,
          why: 'The case turned on an email. The text-message line was extra, so it is dicta. It may help your argument as persuasive, but it is not the court’s holding.',
        },
      },
      {
        say: 'Statutes need the same care, one small word at a time. “And” and “or” change everything.',
        board: {
          title: 'Small words, big effects',
          lines: [
            'and — all the listed conditions must be true',
            'or — any one of them is enough',
            'shall / must — required · may — allowed, not required',
            'unless / except — an exception that turns the rule off',
            'Read definitions and exceptions before the rule',
          ],
        },
      },
      { say: 'Take a made-up § 12-5(b): a landlord may keep money for damage beyond normal wear, if the deduction is listed in writing and its cost is stated.' },
      { say: 'Three conditions joined by “and”: damage beyond wear, listed in writing, cost stated. Miss one and the landlord cannot keep that money.' },
      {
        check: {
          ask: 'A statute lets a tenant end a lease if the unit is unsafe OR repairs fail within 30 days. She meets only the 30-day failure. Can she end it?',
          replies: [
            'No: both conditions are required',
            'Yes: “or” makes either condition enough',
            'No: “may” means the landlord decides',
            'Only if a court says so first',
          ],
          right: 1,
          why: '“Or” means any one condition is enough. “May” gives her the choice to end the lease. The word to watch was “or,” not “and.”',
        },
      },
      { say: 'Always look for the exception. “Except in case of fire” can turn off a whole section. Many wrong memos stopped before the last subsection.' },
      {
        note: {
          prompt: 'Write your own checklist for reading a case and a statute closely: the questions you will ask each time.',
          example: 'Case: the question, the answer, the facts it depended on, what was dicta. Statute: definitions, and/or, shall/may, exceptions, the last subsection.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          kind: 'write',
          title: 'State the holding',
          prompt: 'In one sentence, state the holding of Hale v. Marsh Creek Apartments. Leave out the dicta about text messages.',
          starter: 'The court said a lot about the landlord.',
          tests: [
            { name: 'Names the email', uses: 'e-?mail', flags: 'i' },
            { name: 'Ties it to the word “written” or “writing”', uses: 'written|writing', flags: 'i' },
            { name: 'Says the email counts or satisfies the statute', uses: 'count|satisf|qualif|meets?', flags: 'i' },
            { name: 'Leaves out the dicta about text messages', lacks: 'text message', flags: 'i' },
            { name: 'One sentence', sentences: [1, 1] },
            { name: '12 to 55 words', words: [12, 55] },
          ],
          hints: [
            'Subject: a list of deductions sent by email within the deadline. Verb: counts as.',
            'The statute’s word is “in writing,” and the case is about an email.',
          ],
          solution: 'Under the deposit statute, a landlord’s list of deductions sent by email is a list “in writing,” so an emailed list satisfies the statute.',
          review: 'A good holding answers the question the case decided (does an email count as a writing?), says yes, and ties the answer to the statute’s word. It leaves out remarks about texts, which the case did not decide.',
          after: 'One sentence, and a reader can check it against the case. That is a holding.',
        },
      },
      { say: 'Next time we put these skills to work on the page: writing the rule and the application so a reader trusts them.' },
    ],
    recap: [
      'The holding is what the court decided, tied to the facts that mattered. Dicta is extra and only persuades.',
      'Change a fact and ask if the result would flip. If so, that fact belongs to the holding.',
      'In a statute, and means all, or means any, shall requires, may allows, and unless or except can turn the rule off.',
      'Read definitions and exceptions first, and the last subsection too.',
    ],
    words: [
      { term: 'holding', means: 'the court’s answer to the question it had to decide, tied to the facts that mattered' },
      { term: 'dicta', means: 'remarks in an opinion that the decision did not need; persuasive but not binding' },
      { term: 'element', means: 'one condition that must be true for a rule to apply' },
      { term: 'exception', means: 'a clause that turns a rule off in particular situations' },
      { term: 'persuasive authority', means: 'a source a court may find helpful but is not required to follow' },
    ],
    homework: {
      deed: 'Brief a real case’s holding and flag its dicta',
      how: '1. On Google Scholar, open Tinker v. Des Moines (393 U.S. 503). 2. Write the question it decided, the answer, and the facts it depended on. 3. Find one remark you think was not needed to decide it (dicta) and say why. 4. State the holding in one sentence of under 40 words. Keep the page.',
      link: 'https://scholar.google.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'law102-8',
    title: 'Writing the rule and the application so they hold up',
    minutes: 13,
    goals: [
      'Combine two cases into one rule that fits both',
      'Write an application that answers the other side’s best point',
      'Edit a memo for plain English and check it before handing it in',
    ],
    steps: [
      {
        say: 'You can find the law and read it. Now you write it so a busy lawyer trusts it: the rule and the application, the hardest parts of IRAC.',
        board: {
          title: 'LAW 102 · Lesson 8: Writing That Holds Up',
          lines: [
            'The rule, built from more than one case',
            'The application: facts against each element',
            'The other side’s best argument',
            'Edit for plain English, then check',
          ],
        },
      },
      { say: 'Rarely does one case give you the whole rule. Usually two or three cases each add a piece. Combining them is called rule synthesis.' },
      {
        say: 'Two made-up cases on our statute. Hale held an emailed list counts as written. Ortiz v. Pine Court, 2018, held a phone call does not.',
        board: {
          title: 'Synthesizing a rule',
          lines: [
            'Hale (2015): an emailed list is a writing',
            'Ortiz (2018): a phone call is not a writing',
            'Common thread: the tenant has words she can keep',
            'Rule: a list is “written” if the tenant receives text to keep',
          ],
        },
      },
      { say: 'The synthesized rule has to fit every case you cite. If your rule would contradict Ortiz, it is wrong, or you need to explain the difference.' },
      { say: 'In the memo, state the rule first, with its source. Then explain the cases briefly: facts, what the court held, why. Then apply.' },
      {
        say: 'The application takes each element and sets the facts against it. Look at a shape that works.',
        board: {
          title: 'An application that works',
          lines: [
            'Element: the list must be in writing.',
            'Fact: Ruiz handwrote “$300, stove” on a mailed note.',
            'Compare: like Hale’s email, the note gave Dana text to keep.',
            'Result: the writing element is likely met.',
          ],
        },
      },
      { say: 'Notice the sequence: element, fact, comparison to a case, result. Do that for each element, and an honest reader can check every step.' },
      { say: 'Now the other side. Where could Ruiz lose? His note said only “$300, stove,” with no repair bill, and the statute asks that each cost be stated.' },
      { say: 'Raise that yourself, and answer it. A memo that hides its weak spot is a trap for the lawyer who relies on it in court.' },
      {
        check: {
          ask: 'Which sentence belongs in a rule section, not the application?',
          replies: [
            'Ruiz’s note gave one figure and no repair bill.',
            'A list is written if the tenant receives text she can keep. Hale; Ortiz.',
            'Dana likely wins on this point.',
            'Ruiz probably did not know the statute.',
          ],
          right: 1,
          why: 'The rule states the law and its sources. The other sentences are facts, the conclusion or a guess. A rule paragraph says what the law is and cites it.',
        },
      },
      {
        say: 'Then edit. First drafts run long. Cut the throat-clearing and lead with the point.',
        board: {
          title: 'Plain-English edits',
          lines: [
            'Lead each paragraph with its point',
            'Active voice: “Ruiz mailed it,” not “it was mailed”',
            'Cut “it is clear that,” “obviously,” “in order to”',
            'One idea per sentence; short beats long',
            'Quote only the words that matter, with a pinpoint',
          ],
        },
      },
      { say: 'Then check, before you hand it in. Every cite correct? Every quote exact, with a page? Every fact in the file? Every date counted again?' },
      { say: 'Read it aloud. If you stumble, your reader will. And ask someone else to read it. A fresh reader finds the gap you stopped seeing.' },
      {
        check: {
          ask: 'A draft says: “It is obvious that the landlord clearly violated the statute.” What is the best edit?',
          replies: [
            'Make it stronger: “It is entirely obvious…”',
            'Cut it, and show the deadline and the late date instead',
            'Add a citation after “obvious”',
            'Leave it: confident writing persuades',
          ],
          right: 1,
          why: 'Words like “obvious” assert instead of show. Replace the claim with the facts that make it true: the deadline and the date he acted. A reader checks facts, not adjectives.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why should a memo state the other side’s best argument instead of leaving it out?',
          look: ['honest', 'weak', 'lawyer', 'rely'],
          model: 'A memo exists to inform. If it hides the weak spot, the lawyer may rely on it and be surprised in court. Naming the other side’s best point, and answering it, makes the memo trustworthy and the conclusion honest.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          kind: 'write',
          title: 'Synthesize the rule',
          prompt: 'Using Hale (an emailed list counts as written) and Ortiz (a phone call does not), write two or three sentences stating the combined rule and citing both cases by name.',
          starter: 'The court said some lists count.',
          tests: [
            { name: 'Names Hale', uses: 'Hale' },
            { name: 'Names Ortiz', uses: 'Ortiz' },
            { name: 'Mentions the email', uses: 'e-?mail', flags: 'i' },
            { name: 'Mentions the phone call or spoken word', uses: 'phone|oral|spoken|call', flags: 'i' },
            { name: 'States the common thread: text the tenant can keep', uses: 'keep|receive|text|writ', flags: 'i' },
            { name: '30 to 90 words', words: [30, 90] },
          ],
          hints: [
            'Start with the rule: a list is “in writing” when the tenant gets something she can keep.',
            'Then show the two cases pointing the same way: Hale’s email counts; Ortiz’s phone call does not.',
          ],
          solution: 'A deductions list is “in writing” when the tenant receives words she can keep and reread. An emailed list qualifies. Hale v. Marsh Creek Apartments. A list given only by phone call does not. Ortiz v. Pine Court.',
          review: 'A synthesized rule fits both cases. It states the common thread (the tenant receives words she can keep) and uses each case as support: Hale for the email, Ortiz for the phone call.',
          after: 'One rule that fits both cases. That is the difference between a list of cases and an analysis.',
        },
      },
      { say: 'Unit two ends here. Next unit, we leave the classroom: how people paid to do research actually do it.' },
    ],
    recap: [
      'Rule synthesis combines cases into one rule that fits every one of them, stated first with its sources.',
      'An application runs element, fact, comparison to a case, result, for each element in turn.',
      'State the other side’s best argument and answer it. A memo that hides its weak point is a trap.',
      'Edit for plain English, lead with the point, then check every cite, quote, fact and date, and have a fresh reader try it.',
    ],
    words: [
      { term: 'rule synthesis', means: 'combining several cases into one statement of the rule that fits all of them' },
      { term: 'counterargument', means: 'the other side’s best argument, stated and answered in a memo' },
      { term: 'active voice', means: 'a sentence where the actor comes first: “Ruiz mailed the note”' },
      { term: 'cite-check', means: 'checking every citation and quotation against the source before the document goes out' },
    ],
    homework: {
      deed: 'Write and edit a one-page memo section on a real written rule',
      how: '1. Choose a real rule from a school or workplace handbook. 2. Write the Rule paragraph, quoting it. 3. Write an Application paragraph: element, fact, result. Add one honest sentence on the other side’s best point. 4. Edit: cut every “clearly” and “obviously,” switch passive to active. 5. Read it aloud, then ask a friend to mark anything unclear. Keep both versions.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'law102-9',
    title: 'The assignment: a research request from a lawyer',
    minutes: 13,
    goals: [
      'Ask the questions that turn a vague request into a clear assignment',
      'Keep a research log and track time in tenths of an hour',
      'Report progress by email with what you found and what is left',
    ],
    steps: [
      {
        say: 'Welcome to unit three. Now we leave practice behind. People are paid to do this research, and it begins with a lawyer leaning in your doorway.',
        board: {
          title: 'LAW 102 · Lesson 9: Taking the Assignment',
          lines: [
            'The request: “Can you look into this for me?”',
            'Questions to ask before you begin',
            'The log and the clock: tenths of an hour',
            'The progress email',
          ],
        },
      },
      { say: 'Ms. Idris represents Dana, our tenant. She says: “Look into whether Ruiz can keep that $300. I need something by Thursday.” That is the whole request.' },
      { say: 'It is vague, because lawyers are busy. The first skill is not research. It is asking the few questions that keep you from researching the wrong thing.' },
      {
        say: 'Ask before you start, politely and briefly. Better two minutes now than two days of work she cannot use.',
        board: {
          title: 'Five questions to ask',
          lines: [
            'What exactly is the question, and for which client?',
            'Which state or court’s law governs?',
            'What form do you want: email, memo, or a list of cites?',
            'When is it due, and how much time may I spend?',
            'Anything already done, or sources you want used?',
          ],
        },
      },
      { say: 'Write her answers down. Ms. Idris says: this state’s deposit statute, a short memo, Thursday noon, about four hours. She has read the statute already.' },
      { say: 'The four-hour budget matters. Firms bill clients for research time, so spending twelve hours on a four-hour question costs the client or the firm.' },
      { say: 'Time is recorded in tenths of an hour, six minutes each. You enter a short description with every entry. PARA 201 covers billing in depth.' },
      {
        say: 'Open the matter. Every client matter has a file and a number. Your research log goes inside it, in a spreadsheet such as Excel or Google Sheets.',
        board: {
          title: 'The log on the job',
          lines: [
            'Matter: Dana v. Ruiz · opened by Ms. Idris',
            'Columns: date · time spent · source · terms · finding',
            'Time in tenths: 18 minutes = 0.3 hours',
            'Mark confidential: it holds client facts',
          ],
        },
      },
      {
        check: {
          ask: 'Ms. Idris says “look into the deposit.” You do not know which state’s law, or how long she wants you to spend. What do you do?',
          replies: [
            'Start with federal law, it is the safest guess',
            'Pick the state you know best',
            'Ask her the state, the form and the time before you start',
            'Spend whatever time it takes to cover everything',
          ],
          right: 2,
          why: 'A short question now avoids researching the wrong law or overspending. Guessing the jurisdiction wastes hours, and open-ended time costs the client or the firm.',
        },
      },
      {
        lab: {
          title: 'Open the matter at the slate',
          at: 2,
          intro: 'Come to the research slates. Marisol will show how a request becomes a logged task, with the clock running.',
          steps: [
            {
              do: 'Open the matter and note the request',
              see: 'The slate lists the matter name and number. Marisol types the request in the first row, with Ms. Idris’s answers: state statute, short memo, due Thursday noon, four hours.',
            },
            {
              do: 'Record your first research session',
              ask: 'You worked from 9:00 to 9:42 on the practice guide. How many tenths of an hour do you enter, rounding up to the next tenth?',
              replies: ['0.4', '0.7', '4.2'],
              right: 1,
              why: '42 minutes is 7 six-minute tenths exactly, so 0.7 hours. Six minutes is a tenth. 0.4 would be 24 minutes, and 4.2 mixes up minutes and tenths.',
            },
            {
              do: 'Write a good time entry',
              ask: 'Which description is most useful to the client reading the bill?',
              replies: [
                'Worked on file',
                'Researched deposit statute and read practice guide section on deadlines',
                'Research',
              ],
              right: 1,
              why: 'A client who pays for time should see what it bought. Specific words show the work. “Worked on file” and “Research” tell neither the client nor the lawyer anything.',
            },
            {
              do: 'Flag what you do not know yet',
              see: 'In the log’s last column, Marisol writes: “Not yet checked: whether any case calls a handwritten note a ‘list.’” She adds: “A gap I wrote down is a gap she can see.”',
            },
          ],
          record: 'In your own words: what are two questions to ask before you start a research assignment, and why?',
          after: 'The request is written down, the clock is honest, and the gaps are visible. That is a professional start.',
        },
      },
      {
        say: 'Midway, send a short progress email. Do not wait until Thursday to tell her a problem exists. Bad news travels best early.',
        board: {
          title: 'A progress email, in order',
          lines: [
            'What I was asked and what I have done so far',
            'What I found: the authority, with its cite',
            'What is still open or unclear',
            'What I will do next, and when it will be ready',
          ],
        },
      },
      { say: 'Keep it short. A lawyer should read it in thirty seconds. Put the main finding first, and attach the log if she wants the detail.' },
      { say: 'Notice what it does not contain: advice to the client. You report what the law says to your supervisor. The lawyer decides what it means for Dana.' },
      {
        check: {
          ask: 'Which opening sentence best starts a progress email to Ms. Idris?',
          replies: [
            'Hi, I have been working a lot on this.',
            'The statute gives Ruiz 30 days, and he acted on day 33; one gap remains.',
            'You should tell Dana she will win her $300.',
            'I could not find anything yet.',
          ],
          right: 1,
          why: 'It leads with the finding and flags the gap in one line. Effort alone tells her nothing, a prediction is the lawyer’s call, and “nothing yet” hides what you actually learned.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why ask questions before researching, and why log your time and your gaps?',
          look: ['time', 'wrong', 'client', 'gap'],
          model: 'Questions prevent researching the wrong law, the wrong form or the wrong amount of time. The time log tells the client what the hours bought, and a written gap shows the lawyer what is still unknown so she can decide what to do.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          kind: 'write',
          title: 'Write the progress email',
          prompt: 'Write a short email to Ms. Idris. Say you found the thirty-day deposit statute (§ 12-5) and that Ruiz acted on April 3, three days late. Say one question is still open (whether his note counts as a list), and that you will finish by Thursday.',
          starter: 'Hi, I am still working on it.',
          tests: [
            { name: 'Addresses Ms. Idris', uses: 'Idris' },
            { name: 'Names the statute: § 12-5', uses: '12-5' },
            { name: 'Gives the date: April 3', uses: 'April 3' },
            { name: 'Says what is still open', uses: 'open|unclear|not yet|still|question', flags: 'i' },
            { name: 'Gives the finish time: Thursday', uses: 'Thursday' },
            { name: 'Gives no advice to the client', lacks: 'you should (tell|advise)|will win|guarantee', flags: 'i' },
            { name: '40 to 130 words', words: [40, 130] },
          ],
          hints: [
            'Lead with the finding: § 12-5 gave Ruiz thirty days, and he acted April 3.',
            'Then the open question, then: I will finish by Thursday.',
          ],
          solution: 'Ms. Idris, quick update on Dana’s deposit. The deposit statute, § 12-5, gave Ruiz thirty days to return the money or send a written list, and he acted on April 3, three days late. One question is still open: whether his handwritten note counts as a “list.” I am checking cases on that now and will have the full memo to you by Thursday noon.',
          review: 'A good progress email leads with the main finding (the statute and the late date), names the open question plainly, gives a time for the rest, and stays inside what the researcher can say: it reports the law and leaves the client’s advice to the lawyer.',
          after: 'Thirty seconds to read, nothing hidden, nothing overreached. That is the email lawyers want from a researcher.',
        },
      },
      { say: 'Next: a different kind of law that is not in any case. The court’s own rules, and the deadlines they set.' },
    ],
    recap: [
      'Ask before you start: the exact question, the governing law, the form wanted, the deadline and time budget, and what is already done.',
      'Log your work in a spreadsheet and your time in tenths of an hour, six minutes each, with a specific description.',
      'Write the gaps down. A gap you wrote down is a gap the lawyer can see.',
      'Send a short progress email early: finding first, what is open, what is next. Report the law; the lawyer advises the client.',
    ],
    words: [
      { term: 'matter', means: 'a client’s case or project at a firm, with its own file and number' },
      { term: 'tenth of an hour', means: 'six minutes, the unit most law firms use to record time' },
      { term: 'time entry', means: 'a line in a firm’s records saying what work was done and for how long' },
      { term: 'supervising attorney', means: 'the lawyer who assigns and reviews the work and answers for it' },
      { term: 'confidential', means: 'not to be shared outside the firm; client facts are always confidential' },
    ],
    homework: {
      deed: 'Run a mock research assignment with a log and a progress email',
      how: '1. Ask a friend or family member to “assign” you a question about a real rule (a lease, a school policy). 2. Ask the five questions on the board, and write the answers. 3. Research for 30 minutes and log it in a sheet, with time in tenths. 4. Write a 50 to 100 word progress email: finding first, what is open, what is next. 5. Send it to the “assigner.” Keep the log and email.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'law102-10',
    title: 'Court rules and counting a deadline',
    minutes: 13,
    goals: [
      'Find the rule that sets a deadline and read how it counts days',
      'Count a federal deadline, including weekends and holidays',
      'Put a deadline on the calendar with reminders and tell the lawyer',
    ],
    steps: [
      {
        say: 'Not all law is in statutes and cases. Courts also write rules for how a case is run. Missing one can lose the case, so learn to find and count them.',
        board: {
          title: 'LAW 102 · Lesson 10: Court Rules and Deadlines',
          lines: [
            'Where court rules live',
            'A real example: the time to answer a complaint',
            'Counting days: Rule 6(a)',
            'Calendaring it twice, and telling the lawyer',
          ],
        },
      },
      { say: 'Ms. Idris has another client, Mr. Vega, sued in federal court. A process server handed him a summons and complaint on Thursday, November 6, 2025.' },
      { say: 'The summons is the court’s notice to answer. The complaint is the plaintiff’s written claim. Mr. Vega now has a deadline, and nobody told him which.' },
      {
        say: 'Federal civil cases run under the Federal Rules of Civil Procedure. Each court may add its own local rules, and judges add their own orders.',
        board: {
          title: 'Where the deadline hides',
          lines: [
            'Federal Rules of Civil Procedure: for every federal court',
            'Local rules: that district court’s own additions',
            'Judge’s standing order or the scheduling order',
            'State courts: their own rules, different numbers',
          ],
        },
      },
      { say: 'Rule 12(a) says a defendant must answer within twenty-one days after being served with the summons and complaint. That is the usual deadline.' },
      { say: 'But usual is not certain. A judge’s order can change it, and other rules, such as waiver of service, give other times. Always check the file.' },
      {
        say: 'How you count matters as much as the number. Rule 6(a) is the counting rule. It is short, and you should know it.',
        board: {
          title: 'Counting days: Rule 6(a), in short',
          lines: [
            'Do not count the day of the event (the service)',
            'Count every day after it, weekends and holidays too',
            'Include the last day',
            'Last day a Saturday, Sunday or holiday? Next day that is not',
          ],
        },
      },
      { say: 'The trigger day is day zero. Service on November 6 means day one is November 7. This is where people lose a day, by counting from the wrong end.' },
      { say: 'State courts differ. Many give twenty to thirty days, and some count business days. Never assume a federal count. Look up the state’s rule.' },
      {
        check: {
          ask: 'Under Rule 6(a), a defendant is served on a Monday. What is day one of the count?',
          replies: [
            'The Monday itself',
            'The Tuesday after service',
            'The following Monday',
            'The first business day after any weekend',
          ],
          right: 1,
          why: 'The day of service is not counted. Day one is the next day. Weekends are counted too when the deadline is measured in days, so there is no skipping to Monday.',
        },
      },
      {
        lab: {
          title: 'Count Mr. Vega’s deadline',
          at: 0,
          intro: 'Come to the demonstration table. A wall calendar for November 2025 is spread out. We will count Mr. Vega’s twenty-one days together.',
          steps: [
            {
              do: 'Mark the day of service as day zero',
              see: 'Marisol circles Thursday, November 6 and writes a zero. “We do not count today. The clock starts tomorrow.”',
            },
            {
              do: 'Count twenty-one days forward',
              ask: 'Counting every day, including weekends, what date is day twenty-one?',
              replies: ['November 26', 'November 27', 'November 28'],
              right: 1,
              why: 'From November 6, adding 21 days lands on November 27. Weekends count in a deadline measured in days, so nothing is skipped on the way.',
            },
            {
              do: 'Look at what day November 27 is',
              see: 'It is the fourth Thursday of the month: Thanksgiving, a legal holiday. The clerk’s office is closed.',
            },
            {
              do: 'Apply the last-day rule',
              ask: 'The last day is a legal holiday. What is the deadline?',
              replies: [
                'November 26, the day before',
                'November 28, the next day that is not a weekend or holiday',
                'December 1, the next Monday',
              ],
              right: 1,
              why: 'Rule 6(a) moves the deadline forward to the next day that is not a Saturday, Sunday or legal holiday. Friday, November 28 is a normal court day. Do not move it earlier.',
            },
            {
              do: 'Put it in the calendar with reminders',
              see: 'Marisol enters November 28 as the deadline, plus reminders on November 21 and November 25. “If a rule is wrong or I misread the service date, I want it caught early.”',
            },
          ],
          record: 'In your own words: why is the day of service not counted, and what happens if the last day is a holiday?',
          after: 'Twenty-one days from a Thursday landed on Thanksgiving. A careful count found it. A careless one would be a day off.',
        },
      },
      {
        say: 'Then, tell the lawyer in writing, with the rule you relied on. The lawyer decides. Your job is to count accurately and say what you counted from.',
        board: {
          title: 'The deadline note to the lawyer',
          lines: [
            'Case, and the document served',
            'Date and manner of service',
            'The rule and the number of days',
            'The computed deadline, and any holiday adjustment',
            'Reminders set, and a request to confirm',
          ],
        },
      },
      { say: 'Calendar every deadline twice, on the firm’s docket and your own, with reminders ahead. Missed deadlines often lead to malpractice claims.' },
      { say: 'And remember what can happen: a defendant who does not answer may face a default, where the court rules for the plaintiff without hearing the defense.' },
      {
        check: {
          ask: 'What should your deadline note to the lawyer include besides the date?',
          replies: [
            'Only the date, to save her time',
            'The rule you counted under, the service date, and any holiday shift',
            'A prediction of whether the defendant will win',
            'Advice to the defendant on how to answer',
          ],
          right: 1,
          why: 'The lawyer needs to check your work, so show the rule, the service date and any adjustment. Predictions and advice belong to the lawyer, not to a researcher or paralegal.',
        },
      },
      {
        solve: {
          title: 'A second deadline',
          prompt: 'A defendant in federal court is served Monday, March 2, 2026. The answer is due 21 days after service, counting under Rule 6(a). March 23, 2026 is a Monday, not a holiday. What day of March is the deadline?',
          answer: 23,
          hints: [
            'Day zero is March 2. Add twenty-one days, counting every day.',
            '2 + 21 = 23. Then check what weekday March 23 is.',
          ],
          solution: 'Day zero is March 2. Counting every day, day twenty-one is March 23. It is a Monday and not a holiday, so no move is needed. The deadline is March 23.',
          after: 'Twenty-one days from a Monday is a Monday. Check the weekday anyway, every time.',
        },
      },
      {
        note: {
          prompt: 'Write your own deadline checklist: the steps you will take whenever a document with a deadline arrives.',
          example: 'Find the rule. Note the service date and how it was served. Count from day zero. Check the last day. Calendar twice with reminders. Email the lawyer.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          kind: 'write',
          title: 'Write the deadline note',
          prompt: 'Write a note to Ms. Idris about Mr. Vega. Mention that he was served on November 6, 2025, that Rule 12(a) gives twenty-one days, and that the count lands on Thanksgiving, so the deadline moves to November 28. Say you set reminders.',
          starter: 'Mr. Vega has about three weeks.',
          tests: [
            { name: 'Names Mr. Vega', uses: 'Vega' },
            { name: 'Gives the service date: November 6', uses: 'November 6' },
            { name: 'Cites the rule: Rule 12(a)', uses: '12\\(a\\)' },
            { name: 'Gives the number of days: twenty-one', uses: '21|twenty-one', flags: 'i' },
            { name: 'Names the deadline: November 28', uses: 'November 28' },
            { name: 'Mentions the holiday', uses: 'Thanksgiving|holiday', flags: 'i' },
            { name: 'Says reminders are set', uses: 'reminder', flags: 'i' },
            { name: '40 to 120 words', words: [40, 120] },
          ],
          hints: [
            'Say what was served and when, then the rule and the number of days.',
            'Then: 21 days lands on Thanksgiving, so Rule 6(a) moves it to November 28. Reminders are set.',
          ],
          solution: 'Ms. Idris, Mr. Vega was served with the summons and complaint on November 6, 2025. Under Rule 12(a), his answer is due twenty-one days later, which falls on November 27, Thanksgiving. Rule 6(a) moves the deadline to Friday, November 28. I put it on the docket with reminders on November 21 and 25. Please confirm the count.',
          review: 'A good deadline note names the document and service date, the rule and the days, the computed date and why it shifted (the holiday), what reminders were set, and asks the lawyer to confirm.',
          after: 'Every fact the lawyer needs to check your count is in that note. That is what a docket-minded researcher sends.',
        },
      },
      { say: 'Next: the biggest risk to research today is a tool that sounds sure and is wrong. Honest research, and checking before you trust.' },
    ],
    recap: [
      'Deadlines come from court rules: the Federal Rules of Civil Procedure, local rules, judge orders, and state rules that differ.',
      'Under Rule 6(a) the day of the event is not counted, every later day is, and a last day that is a weekend or holiday moves to the next court day.',
      'Calendar every deadline twice with reminders, and email the lawyer the rule, service date, count and any shift.',
      'Missing an answer deadline can bring a default. Count carefully and ask the lawyer to confirm.',
    ],
    words: [
      { term: 'summons', means: 'the court’s notice telling a defendant to answer a complaint within a set time' },
      { term: 'complaint', means: 'the plaintiff’s written claim that begins a civil lawsuit' },
      { term: 'service', means: 'the formal delivery of court papers to the other party' },
      { term: 'local rules', means: 'extra rules a particular court adds to the general rules' },
      { term: 'default', means: 'a judgment against a party who did not respond in time' },
      { term: 'docket', means: 'the court’s list of everything filed in a case, or a firm’s calendar of deadlines' },
    ],
    homework: {
      deed: 'Look up Rule 6(a) and count three deadlines',
      how: '1. Open the Federal Rules of Civil Procedure on Cornell’s Legal Information Institute and read Rule 6(a)(1). 2. Pick three start dates on a calendar. 3. For each, count 21 days and note if the last day is a weekend or federal legal holiday. 4. Write each deadline with one sentence on how you reached it. Keep the page.',
      link: 'https://www.law.cornell.edu/rules/frcp/rule_6',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'law102-11',
    title: 'Honest research: checking cites, AI tools, confidentiality',
    minutes: 14,
    goals: [
      'Cite-check an authority: does it exist, say that, and still stand?',
      'Explain why AI-written citations must always be verified',
      'Protect a client’s confidential information when using any tool',
    ],
    steps: [
      {
        say: 'A tool that sounds sure and is wrong is the biggest research risk today. This lesson is about the habits that keep you honest, and out of trouble.',
        board: {
          title: 'LAW 102 · Lesson 11: Honest Research',
          lines: [
            'Cite-checking: three questions for every authority',
            'AI tools: helpful, and sometimes inventing',
            'Candor: the duty to the court',
            'Confidentiality: what never goes in a public tool',
          ],
        },
      },
      { say: 'In 2023, in a case called Mata v. Avianca in New York, lawyers filed a brief citing cases that did not exist. An AI chatbot had made them up.' },
      { say: 'The judge sanctioned the lawyers. The cases looked real: names, courts, quotations. But no one had pulled one from a shelf.' },
      { say: 'Real tools are useful for finding leads and drafting. They are not sources. A source is the opinion itself, on a shelf or in a trusted database.' },
      {
        say: 'The lesson is not “never use a tool.” It is: verify every authority yourself before it goes out. A cite-check asks three questions.',
        board: {
          title: 'The three-question cite-check',
          lines: [
            '1. Does it exist? Pull it by its citation.',
            '2. Does it say that? Read the page you cite.',
            '3. Is it still good law? Run a citator.',
            'Also: is the quote exact, and the pinpoint right?',
          ],
        },
      },
      { say: 'You already know how. Pulling by citation was the shelf lab; the citator was lesson three. A cite-check is those steps, done carefully.' },
      {
        say: 'There is a rule behind this. Federal Rule 11 says a lawyer who signs a filing certifies the legal claims in it are supported by existing law.',
        board: {
          title: 'The duties behind it',
          lines: [
            'Rule 11: legal claims must rest on real, existing law',
            'Competence: understand your tools and their limits',
            'Candor: do not mislead the court about the law',
            'Adverse controlling authority: disclose it, even if hurtful',
          ],
        },
      },
      { say: 'Candor includes bad news. If a binding case in your state goes against your client and the other side misses it, the lawyer must tell the court.' },
      {
        check: {
          ask: 'An AI tool gives you a case that matches your issue perfectly, with a quotation. What do you do before it goes in a memo?',
          replies: [
            'Use it: the quote is specific, so it must be real',
            'Pull the case by its cite, read the page, and run a citator',
            'Ask the same tool if the case is real',
            'Cite it with “See” so it is hedged',
          ],
          right: 1,
          why: 'A tool can invent a perfect-looking case. Only the real opinion shows whether it exists and says that. Asking the tool again checks nothing, and “See” does not make a fake case real.',
        },
      },
      {
        lab: {
          title: 'Cite-check a draft',
          at: 1,
          intro: 'Come to the case reporters. Ezekiel has a junior writer’s draft with three citations. Your job is to check each one against the shelf.',
          steps: [
            {
              do: 'Check cite 1: Miranda, 384 U.S. 436 (1966)',
              see: 'Volume 384, page 436: Miranda v. Arizona is exactly there. The draft says it required police warnings before questioning, and page 444 says so. It checks out.',
            },
            {
              do: 'Check cite 2: Ruiz v. Alder Park, 912 U.S. 77 (2011)',
              ask: 'Ezekiel says the U.S. Reports run a little past 600 volumes. What do you conclude?',
              replies: [
                'The cite is probably real and just new',
                'Volume 912 does not exist, so the cite is invalid',
                'The cite is right but needs a pinpoint',
              ],
              right: 1,
              why: 'The set has no volume 912. A reference to a book that does not exist is a red flag for an invented case. You flag it, you do not fix it by guessing.',
            },
            {
              do: 'Check cite 3: Brown v. Board, 347 U.S. 483 (1954)',
              see: 'The case exists. But the draft says Brown “held that school prayer is unconstitutional.” Brown is about racial segregation in public schools, not prayer.',
            },
            {
              do: 'Decide what to report',
              ask: 'Cite 3 is real but misdescribed. What goes in your cite-check notes?',
              replies: [
                'Nothing: the case exists, so it is fine',
                'The case exists, but the draft misstates its holding; fix or remove',
                'Delete the case without saying why',
              ],
              right: 1,
              why: 'A real citation can still be used wrongly. Tell the writer exactly what is wrong so it is fixed or removed. Silence leaves a false statement of law in the memo.',
            },
          ],
          record: 'In your own words: what three things does a cite-check confirm?',
          after: 'One good cite, one that does not exist, one real but misused. Three different failures, three flags in your notes.',
        },
      },
      { say: 'Now confidentiality. A client’s facts are protected. A lawyer’s duty, and a paralegal’s under the lawyer, is to keep them from outsiders.' },
      {
        say: 'A free public chatbot or search box may keep what you type. So do not paste a client’s name, facts or documents into a tool the firm has not approved.',
        board: {
          title: 'Using tools without leaking',
          lines: [
            'Use only tools your firm has approved for client work',
            'Strip names and identifying facts from practice queries',
            'Ask your supervisor if you are unsure; follow firm policy',
            'Never put privileged documents in a public tool',
          ],
        },
      },
      { say: 'For a general question like “what is the usual deposit deadline,” a public tool is low risk. For Dana’s file, it is not. When in doubt, ask.' },
      {
        check: {
          ask: 'You want a quick summary of Dana’s lease. Which is the safest way to use an AI tool?',
          replies: [
            'Paste in the lease with her name and address',
            'Use the firm’s approved tool, or ask your supervisor first',
            'Paste it into a free chatbot, then delete the chat',
            'Type her name and describe her situation in detail',
          ],
          right: 1,
          why: 'Client information belongs only in tools the firm has approved for it. Deleting a chat afterwards does not undo the disclosure, and details can identify her without a name.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why must every citation from an AI tool be checked against the real source before it is used?',
          look: ['invent', 'real', 'pull', 'sanction'],
          model: 'AI tools can invent cases that look real, with names, courts and quotations. Only the real opinion shows whether a case exists and says what is claimed. Lawyers who filed fake cases were sanctioned, so every cite is pulled and read.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          kind: 'write',
          title: 'Write the cite-check note',
          prompt: 'Write a short note to the junior writer about two cites: Ruiz v. Alder Park, 912 U.S. 77 (2011), which you could not find because volume 912 does not exist, and Brown v. Board, which the draft misdescribes as about school prayer. Say what to fix.',
          starter: 'Some of your cites have problems.',
          tests: [
            { name: 'Names the Ruiz cite', uses: 'Ruiz' },
            { name: 'Says it could not be found or does not exist', uses: 'not exist|could not find|cannot find|cannot be found|could not be found|doesn.t exist|invalid|no such', flags: 'i' },
            { name: 'Names Brown', uses: 'Brown' },
            { name: 'Says Brown is misdescribed and what it is about', uses: 'segregation|school prayer|misstat|misdescrib|wrong', flags: 'i' },
            { name: 'Says what to do: remove, fix or replace', uses: 'remove|fix|replace|correct|delete', flags: 'i' },
            { name: '40 to 120 words', words: [40, 120] },
          ],
          hints: [
            'Say which cite is missing and why: volume 912 does not exist in the U.S. Reports.',
            'Then Brown is real, but it is about school segregation, not prayer. Say to remove or fix each.',
          ],
          solution: 'Two cites need work. Ruiz v. Alder Park, 912 U.S. 77, cannot be found: the U.S. Reports has no volume 912, so please remove it unless you can show where it came from. Brown v. Board is real, but the draft says it is about school prayer. It is about racial segregation in public schools, so please fix that sentence or replace the case.',
          review: 'A good cite-check note names each cite, says exactly what failed (does not exist, or misdescribed), states what the case is really about when correcting, and tells the writer what to do next.',
          after: 'The writer knows what is wrong and what to do. That is a cite-check that actually protects the memo.',
        },
      },
      { say: 'Last in this unit: once your research is checked and solid, how you tell the client, without giving legal advice.' },
    ],
    recap: [
      'A cite-check asks three things: does the authority exist, does it say that, and is it still good law.',
      'AI tools can invent cases that look real. Lawyers were sanctioned for filing them. Pull and read every cite yourself.',
      'Rule 11 and candor mean claims rest on real law, and binding adverse authority is disclosed to the court.',
      'Client facts are confidential. Use only firm-approved tools for client material, and ask when unsure.',
    ],
    words: [
      { term: 'cite-check', means: 'confirming every authority exists, says what is claimed and is still good law' },
      { term: 'sanction', means: 'a penalty a court imposes, such as a fine, for violating its rules' },
      { term: 'candor', means: 'the duty not to mislead the court, including about the law' },
      { term: 'adverse authority', means: 'binding law that goes against the position you are arguing' },
      { term: 'confidentiality', means: 'the duty to keep a client’s information from outsiders' },
      { term: 'hallucination', means: 'an AI tool’s confident but invented answer, such as a fake case' },
    ],
    homework: {
      deed: 'Cite-check five authorities from a short paragraph',
      how: '1. Write or find a paragraph that cites five real cases or statutes, such as from a Supreme Court opinion’s syllabus. 2. For each, pull it from Google Scholar or Cornell LII. 3. Make a table: cite, exists?, says what is claimed?, still good? 4. Note any problem and how you would fix it. Do not use real client or private information. Keep the table.',
      link: 'https://www.law.cornell.edu',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'law102-12',
    title: 'Telling the client in plain English, within limits',
    minutes: 13,
    goals: [
      'Say what a researcher or paralegal may and may not tell a client',
      'Write a plain-English update that separates known from unknown',
      'Hand a lawyer a clear summary of the research they can rely on',
    ],
    steps: [
      {
        say: 'Your research is checked and solid. The last step on the job is telling someone. How you say it, and who may say it, matters as much as the law.',
        board: {
          title: 'LAW 102 · Lesson 12: Telling the Client',
          lines: [
            'The line a non-lawyer may not cross',
            'Plain English for a worried reader',
            'Known, unknown, next step',
            'The handoff to the lawyer',
          ],
        },
      },
      { say: 'Dana calls the office. She says: “Marisol, you looked at my case. So tell me honestly: am I going to get my three hundred dollars back?”' },
      { say: 'Marisol cannot answer that, however kind she is. Telling someone what the law means for their case is legal advice, and only a lawyer may give it.' },
      {
        say: 'Doing it anyway is called the unauthorized practice of law, which is illegal in every state. Here is what a researcher or paralegal may do.',
        board: {
          title: 'May and may not',
          lines: [
            'May: pass along facts, dates, and what the lawyer decided',
            'May: say what the firm’s next step is',
            'May not: say what the law means for the client’s case',
            'May not: predict the outcome or recommend an action',
            'Safe words: “I will pass that to Ms. Idris.”',
          ],
        },
      },
      { say: 'Marisol says: “That is the right question for Ms. Idris. I will tell her you asked, and she will call you today.” It is honest, and it is kind.' },
      { say: 'Often the lawyer will ask you to draft the client update, for her to review and sign. Then plain writing is your job.' },
      {
        say: 'Write for a worried reader who is not a lawyer. Short sentences, everyday words, and the most important thing first.',
        board: {
          title: 'Plain English for a client',
          lines: [
            'Lead with the point: what happened or what is next',
            'Short sentences, one idea each, everyday words',
            'Explain any legal word the first time it appears',
            'Say what is known, what is unknown, what comes next',
          ],
        },
      },
      { say: 'Replace “pursuant to the statute” with “under the law.” Replace “deductions” with “money he took out” if the client has not heard the word.' },
      { say: 'Separate what is known from what is not. “The law gave your landlord thirty days” is known. “How the court will rule” is not, and you do not guess.' },
      {
        check: {
          ask: 'A client asks a paralegal, “Should I sue my landlord?” What is the best response?',
          replies: [
            'Yes, the law is clearly on your side',
            'No, small claims are not worth the trouble',
            'I cannot advise you on that; I will ask your attorney to call you',
            'Do what you think is best',
          ],
          right: 2,
          why: 'Whether to sue is legal advice, which only a lawyer may give. Say so honestly and arrange for the lawyer to call. A yes or no, even a friendly one, crosses the line.',
        },
      },
      { say: 'Do not promise results. “We will win” is false comfort. Say what the law says, what the firm is doing, and that the attorney will explain options.' },
      { say: 'Mark the message privileged and confidential, send it only to the client at the address she gave the firm, and copy the lawyer when she asks.' },
      {
        say: 'Then the handoff: a short summary for the lawyer with the answer, the authorities and the gaps. She relies on it, so make it checkable.',
        board: {
          title: 'The handoff summary',
          lines: [
            'Question and short answer, first',
            'The authorities, each with its cite and a pinpoint',
            'Checked: which cites you verified, and when',
            'Gaps and risks: what you could not resolve',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence is acceptable in a client update drafted by a paralegal for the lawyer’s review?',
          replies: [
            'You will definitely win your money back.',
            'You should not accept his offer of $200.',
            'The law gave your landlord thirty days; Ms. Idris will explain your options.',
            'A judge would never allow that.',
          ],
          right: 2,
          why: 'It states a known fact and hands the options to the lawyer. The others promise a result, give advice or predict a court, which a non-lawyer may not do.',
        },
      },
      {
        note: {
          prompt: 'Write the one sentence you will say when a client asks you for legal advice, kind and honest, without giving any.',
          example: 'I can’t advise you on that, because only Ms. Idris can. I’ll tell her you asked and she will call you today.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          kind: 'write',
          title: 'Write the client update',
          prompt: 'Write a short client update to Dana, for Ms. Idris to review. Say the law gave her landlord thirty days, that he acted on April 3, that whether his note counts as a list is still being checked, and that Ms. Idris will explain her options. Promise no result.',
          starter: 'Dana, you will probably win.',
          tests: [
            { name: 'Addresses Dana', uses: 'Dana' },
            { name: 'States the thirty-day law', uses: 'thirty|30', flags: 'i' },
            { name: 'States the date: April 3', uses: 'April 3' },
            { name: 'Says something is still being checked', uses: 'still|checking|not yet|open|unknown', flags: 'i' },
            { name: 'Hands the options to Ms. Idris', uses: 'Idris|your attorney', flags: 'i' },
            { name: 'Promises no result', lacks: 'definitely|guarantee|will win|you will get|certain', flags: 'i' },
            { name: 'Avoids legalese', lacks: 'pursuant|heretofore|aforementioned|wherein', flags: 'i' },
            { name: '50 to 130 words', words: [50, 130] },
          ],
          hints: [
            'Lead with what is known: the law gave the landlord thirty days, and he acted on April 3.',
            'Then what is unknown, and what happens next: Ms. Idris will call to explain your options.',
          ],
          solution: 'Dear Dana, here is where things stand. The law gave your landlord thirty days after you moved out to return your deposit or send a written list of deductions. He acted on April 3, after that time. We are still checking whether his handwritten note counts as a list, and I cannot say how it will turn out. Ms. Idris will call you to explain your options.',
          review: 'A good client update leads with what is known (the thirty days and the April 3 date), names what is still unknown in plain words, avoids predictions and legal terms, and hands the question of options to the lawyer.',
          after: 'A worried reader can follow every line, and nothing in it promises or advises. That is the right balance.',
        },
      },
      { say: 'Unit three ends here. Next unit is yours: one real project, four sittings, something you will keep.' },
    ],
    recap: [
      'Only a lawyer may tell a client what the law means for the case or predict an outcome. Doing so is the unauthorized practice of law.',
      'Safe, honest words: “I cannot advise you on that; I will ask your attorney to call you.”',
      'A client update uses plain words, leads with the point, and separates what is known, unknown and next. It promises no result.',
      'The handoff to the lawyer gives the answer, the authorities, what you checked and the gaps.',
    ],
    words: [
      { term: 'legal advice', means: 'telling a person what the law means for their situation or what they should do' },
      { term: 'unauthorized practice of law', means: 'giving legal advice or acting as a lawyer without a license; illegal in every state' },
      { term: 'privileged', means: 'a communication between lawyer and client that the other side cannot force out' },
      { term: 'handoff', means: 'the summary a researcher gives the lawyer, with answer, authorities and gaps' },
      { term: 'plain language', means: 'writing in short sentences and everyday words that a non-expert can follow' },
    ],
    homework: {
      deed: 'Rewrite a legal paragraph in plain English for a friend',
      how: '1. Find a short passage of a real statute or lease clause (50 to 100 words) on Cornell LII or in your own lease. 2. Rewrite it for a friend in plain words: lead with the point, short sentences, explain any legal term. 3. Add one line: “What I do not know is…” 4. Do not tell your friend what to do about it; end with “ask a lawyer or legal aid for advice on your own case.” Keep both versions.',
      link: 'https://www.lawhelp.org',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'law102-13',
    title: 'Your project: choose a rule and plan the research',
    minutes: 13,
    goals: [
      'Choose a rule from your own life that you can research in four sittings',
      'Narrow it to one question, with facts and a governing jurisdiction',
      'Write a project plan with a time budget and a log ready to use',
    ],
    steps: [
      {
        say: 'Welcome to unit four. For four lessons you build one thing in real life, in your own life, and keep it: a research packet on a rule that governs you.',
        board: {
          title: 'LAW 102 · Lesson 13: Plan Your Packet',
          lines: [
            'The packet: question, log, cites, memo, plain page',
            'Choosing a rule from your own life',
            'Narrowing it to one question',
            'Plan, time budget, and a log',
          ],
        },
      },
      { say: 'Here is the whole project, so you can see where we are going. Every lesson from now on is one step of it, and each homework is that step, done.' },
      {
        say: 'The finished packet has five parts. By lesson sixteen you will have all of them, and you can show it to an employer.',
        board: {
          title: 'The research packet',
          lines: [
            '1. One question presented, with the facts and jurisdiction',
            '2. A research log: dates, sources, terms, findings',
            '3. A cite-checked list of the authorities you used',
            '4. An IRAC memo of about 400 to 700 words',
            '5. A one-page plain-English summary for a friend',
          ],
        },
      },
      { say: 'Thirteen plans it. Fourteen is the research. Fifteen is checking and improving. Sixteen is finishing, showing it and saying it on a résumé.' },
      {
        say: 'Choose the rule well, because everything follows from it. It should come from your own life, so you care about the answer and know the facts.',
        board: {
          title: 'Where to find a good rule',
          lines: [
            'Your lease or a rental ad’s terms',
            'A school, campus or workplace policy',
            'A city ordinance or state law you live under',
            'A return, refund or subscription term you agreed to',
          ],
        },
      },
      { say: 'Good picks are public and written down: a city code, a state statute, a policy handbook. If you cannot read the rule’s words, you cannot research it.' },
      { say: 'Avoid three traps: a huge subject like “copyright law,” someone else’s case, and a live fight you are upset about.' },
      { say: 'If you are in a real dispute now, this is study, not advice. Talk to a lawyer or legal aid. Your packet may miss facts, and the stakes are yours.' },
      {
        check: {
          ask: 'Which is the best project question for four sittings of homework?',
          replies: [
            'What is the law of contracts?',
            'Will my brother win his lawsuit against his boss?',
            'Under my lease clause on overnight guests, did my cousin’s nine-night stay break it?',
            'Is the whole state tenant code fair?',
          ],
          right: 2,
          why: 'It is narrow, about your own life, and answerable by reading one written rule against known facts. The others are too broad, belong to someone else’s case, or ask for an opinion.',
        },
      },
      { say: 'Narrow it to one question, in the form you learned: under this rule, does this thing happen, when these key facts are true? One sentence.' },
      { say: 'Then write the dated facts and name the jurisdiction. A lease follows the law of the home’s state. A school rule follows the school’s policy.' },
      {
        say: 'Then decide where the law will come from, so the research in lesson fourteen is not a wander.',
        board: {
          title: 'Where the law lives',
          lines: [
            'Your lease or policy: the document itself',
            'City ordinances: the city’s code, often posted online',
            'State statutes: the state legislature’s website',
            'Federal law: uscode.house.gov and ecfr.gov',
            'Cases: Google Scholar, CourtListener',
          ],
        },
      },
      { say: 'Set a budget: four sittings of thirty to forty-five minutes. If the plan needs twenty hours, narrow the question until it fits.' },
      {
        check: {
          ask: 'Your question is about a campus rule on posting flyers. Where do you look first for the rule’s exact words?',
          replies: [
            'A federal court case on flyers',
            'The campus’s own handbook or policy page',
            'A news article about flyers',
            'A legal encyclopedia’s page on speech',
          ],
          right: 1,
          why: 'Start with the rule itself. The handbook’s words are the primary source. Cases and encyclopedias come after, to see how such a rule is read.',
        },
      },
      {
        note: {
          prompt: 'Write your project’s working title and the rule you plan to research, in one line each.',
          example: 'Title: The Nine-Night Guest. Rule: my lease’s clause limiting overnight guests to seven nights a month.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          kind: 'write',
          title: 'Write a question presented',
          prompt: 'Priya’s lease says a guest may not stay more than seven nights in a month without written permission. Her cousin stayed nine nights. Write one question presented, in one sentence, naming the lease clause, the seven-night limit and the nine nights.',
          starter: 'Did Priya do something wrong?',
          tests: [
            { name: 'Begins with Under, or asks does or did', uses: 'Under|Does|Did|May|Is', flags: 'i' },
            { name: 'Names the lease', uses: 'lease', flags: 'i' },
            { name: 'Names the seven-night limit', uses: 'seven|7', flags: 'i' },
            { name: 'Names the nine nights', uses: 'nine|9', flags: 'i' },
            { name: 'Is a question', uses: '\\?' },
            { name: '18 to 60 words', words: [18, 60] },
          ],
          hints: [
            'Use the form: Under the lease’s guest clause, does a stay of nine nights break the seven-night limit?',
            'Add the missing piece: no written permission.',
          ],
          solution: 'Under the guest clause of Priya’s lease, which limits a guest to seven nights a month without written permission, did her cousin’s nine-night stay breach the lease?',
          review: 'A good question presented is one sentence: it names the rule (the lease’s guest clause and its seven-night limit), the key fact (nine nights, no permission) and asks one legal question.',
          after: 'One sentence a stranger could research. That is the target for your own project too.',
        },
      },
      { say: 'Your homework is your plan: the rule, the question, the facts, the jurisdiction, the sources and a blank log. Next time, the research itself.' },
    ],
    recap: [
      'The packet has five parts: question, log, cite-checked authorities, an IRAC memo and a plain-English page.',
      'Choose a public, written rule from your own life that fits four sittings. Avoid huge subjects and other people’s cases.',
      'Narrow to one question with dated facts and a named jurisdiction, and decide where the law will come from.',
      'This is study, not advice. For a real dispute, see a lawyer or legal aid.',
    ],
    words: [
      { term: 'research packet', means: 'your project: question, log, cite-checked authorities, memo and a plain summary' },
      { term: 'ordinance', means: 'a law passed by a city or county government' },
      { term: 'municipal code', means: 'a city’s collected ordinances, often posted online' },
      { term: 'scope', means: 'how much a project covers; a narrow scope fits the time you have' },
      { term: 'legal aid', means: 'free or low-cost legal help for people who cannot afford a lawyer' },
    ],
    homework: {
      deed: 'Project step 1: choose your rule and write a one-page plan',
      how: '1. Choose a written rule from your own life (lease, school policy, city or state law, a service’s terms). Find its actual words. 2. Write the question presented in one sentence. 3. Write the dated facts and name the jurisdiction. 4. List where the law will come from. 5. Set a time budget for four sittings. 6. Create a log with columns: date, source, terms, finding, next step. 7. If you are in a real dispute, note “see a lawyer” at the top. Save the plan.',
      link: 'https://www.law.cornell.edu',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'law102-14',
    title: 'Your project: doing the research and keeping the trail',
    minutes: 14,
    goals: [
      'Follow a question from a plain source to the statute and cases',
      'Keep a log and save each source with the date you read it',
      'Note what you found and what you could not, honestly',
    ],
    steps: [
      {
        say: 'Today is the research step of your packet. You will see the path done once on a worked example, and then do it on your own rule for homework.',
        board: {
          title: 'LAW 102 · Lesson 14: Doing the Research',
          lines: [
            'Start broad: a plain source for background',
            'The statute or rule itself, read slowly',
            'Cases that read it, and what they held',
            'Update, log, and save what you used',
          ],
        },
      },
      { say: 'Worked example, a real federal question: may a student use thirty seconds of a song in a class video? It is common, and the answer is not a number.' },
      {
        say: 'Step one is a plain source. The U.S. Copyright Office has public pages on fair use. They explain the idea and point to the statute.',
        board: {
          title: 'The trail for the fair use question',
          lines: [
            'Background: the Copyright Office’s page on fair use',
            'Statute: 17 U.S.C. § 107, the four factors',
            'Case: Campbell v. Acuff-Rose Music, 510 U.S. 569 (1994)',
            'Update: how later courts treated Campbell',
          ],
        },
      },
      { say: 'The background says there is no fixed number of seconds or words that is automatically safe. That fact alone changes the question you ask.' },
      { say: 'Step two is the statute. Section 107 lists four factors a court weighs. Read them one at a time, with their exact words.' },
      {
        say: 'The four factors are the rule. The answer comes from weighing them on the facts, not from counting seconds.',
        board: {
          title: '17 U.S.C. § 107: what courts weigh',
          lines: [
            '1. Purpose and character: commercial, or educational?',
            '2. Nature of the work: creative, or factual?',
            '3. Amount used, and how central a part',
            '4. Effect on the market for the original',
          ],
        },
      },
      { say: 'Step three is a case. Campbell held that a commercial parody can still be fair use. It shows how the Court weighs the four factors in practice.' },
      { say: 'Read it as you learned: the question, the holding, the facts it depended on. Note any dicta. Pull the page for a quote and cite a pinpoint.' },
      {
        check: {
          ask: 'After reading § 107 and Campbell, you find no case with thirty seconds of a song in a class video. What is the honest way to write it up?',
          replies: [
            'State that thirty seconds is always fair use',
            'State that it is never fair use',
            'Weigh the four factors on the facts and say the result is uncertain',
            'Leave the question out of the packet',
          ],
          right: 2,
          why: 'Fair use is a weighing test with no seconds-count. The honest memo applies each factor to the facts and says plainly where it is uncertain. Overstating either way would mislead the reader.',
        },
      },
      {
        lab: {
          title: 'Follow the trail at the slate',
          at: 2,
          intro: 'Come to the research slates. Marisol will walk the fair use question from a plain source to a case, with the log open beside it.',
          steps: [
            {
              do: 'Open the plain source and log it',
              see: 'The Copyright Office’s fair use page loads. Marisol logs the date, the page, “background,” and the statute it names: 17 U.S.C. § 107. She saves a copy of the page with today’s date.',
            },
            {
              do: 'Read § 107 for its exact words',
              ask: 'What does the statute actually ask a court to weigh?',
              replies: [
                'Whether the clip is under 30 seconds',
                'Four factors, including the effect on the market',
                'Whether the use was for money only',
              ],
              right: 1,
              why: 'Section 107 lists four factors. It names no number of seconds, and money is only part of the first factor. Quote the factors, not a rule of thumb.',
            },
            {
              do: 'Open Campbell and find the holding',
              see: 'Campbell v. Acuff-Rose Music, 510 U.S. 569. Marisol finds the Court’s answer: a parody’s commercial nature does not make it unfair by itself. She notes the page and writes the holding in one sentence.',
            },
            {
              do: 'Run the citator on Campbell',
              ask: 'The citator shows later cases citing Campbell, with no negative flags. What does that tell you?',
              replies: [
                'Campbell is certainly still good law on every point',
                'Nothing bad was flagged, but read how later cases apply it',
                'Campbell can be ignored',
              ],
              right: 1,
              why: 'No flag is good news, not proof. Read the later cases that discuss it to see how courts use it now. That is what updating means.',
            },
            {
              do: 'Write the gaps in the log',
              see: 'Last column: “No case on a class video with a song clip. Result of weighing is uncertain.” Marisol: “That is an honest finding. It goes in the memo.”',
            },
          ],
          record: 'In your own words: what are the steps from the first plain source to a case you can cite?',
          after: 'Background, statute, case, update, log. That trail works for a lease, a city code or a federal law.',
        },
      },
      {
        say: 'Two habits keep your packet honest. Save each source with the date you read it, since websites change. And log dead ends, not just wins.',
        board: {
          title: 'Habits of an honest trail',
          lines: [
            'Save a dated copy of every source you rely on',
            'Log dead ends: a search that found nothing is a finding',
            'Write the exact words you quote, with the page',
            'Keep gaps visible: “I found no case on this”',
          ],
        },
      },
      { say: 'When you cannot find something, say so. “I found no case on this” is a finding. Inventing law to fill the hole is not allowed.' },
      { say: 'And watch your own sources. A blog or video explaining the law is a lead, not a citation. Follow it back to the statute or case it describes.' },
      { say: 'Stop when your question is answered as far as the law allows, or when your budget is spent. Then write what you have, with its gaps, in the memo.' },
      {
        check: {
          ask: 'A blog post says your city “bans overnight parking.” What do you cite in your memo?',
          replies: [
            'The blog post, since it is recent',
            'The city’s code section the blog points to, after reading it yourself',
            'Nothing: a blog is always wrong',
            'The blog’s author as the authority',
          ],
          right: 1,
          why: 'A blog is a lead. The law is the ordinance itself, so find the section, read its exact words and cite that. Blogs can be wrong or out of date.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why log your dead ends and save each source with the date you read it?',
          look: ['change', 'again', 'trail', 'honest'],
          model: 'Pages and codes change, so a dated copy shows what the law said when you read it. A log of dead ends keeps you from repeating searches and shows an honest trail. It lets someone else check or continue the work.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          kind: 'write',
          title: 'Write a log entry',
          prompt: 'Priya read her lease’s guest clause and then found her state’s tenant statute. Write one log entry with the labels Date, Source, Terms, Finding and Next. Use today’s date in any form, name the lease, and say what you will do next.',
          starter: 'Looked at some stuff.',
          tests: [
            { name: 'A line labeled Date', uses: 'Date:', flags: 'i' },
            { name: 'A line labeled Source', uses: 'Source:', flags: 'i' },
            { name: 'A line labeled Terms', uses: 'Terms?:', flags: 'i' },
            { name: 'A line labeled Finding', uses: 'Findings?:', flags: 'i' },
            { name: 'A line labeled Next', uses: 'Next', flags: 'i' },
            { name: 'Names the lease', uses: 'lease', flags: 'i' },
            { name: '30 to 100 words', words: [30, 100] },
          ],
          hints: [
            'Date: today. Source: the lease’s guest clause, and the state tenant statute.',
            'Finding: the clause sets seven nights; Next: find whether the statute limits lease terms.',
          ],
          solution: 'Date: March 12\nSource: Priya’s lease, guest clause; state tenant code, section on lease terms\nTerms: “overnight guest” OR “occupant” AND lease\nFinding: The lease limits guests to seven nights a month without written permission. The statute does not mention guests.\nNext: look for cases on whether such clauses are enforced.',
          review: 'A good log entry is dated and names the source, the search terms, the finding and the next step. It states what was and was not found.',
          after: 'Someone could pick up your search from that one entry. That is what a log is for.',
        },
      },
      { say: 'Your homework is the research itself. Next time we check it, because a packet is only as good as its weakest cite.' },
    ],
    recap: [
      'Trail: a plain source for background, then the statute or rule read slowly, then the cases that read it, then update.',
      'Read a case for its holding and facts, find dicta, and cite with a pinpoint. A statute may list factors; weigh them, do not shortcut.',
      'Log every step and save each source with the date you read it. Write dead ends and gaps down.',
      'When nothing is on point, say so. Never invent law to fill a gap.',
    ],
    words: [
      { term: 'fair use', means: 'a U.S. rule that lets some uses of copyrighted work without permission, judged by four factors' },
      { term: 'factor', means: 'one of several considerations a court weighs, none decisive on its own' },
      { term: 'parody', means: 'a work that imitates another to comment on it or mock it' },
      { term: 'primary source', means: 'the law itself: a statute, regulation, ordinance or court opinion' },
      { term: 'date accessed', means: 'the day you read a source, noted because online sources change' },
    ],
    homework: {
      deed: 'Project step 2: research your rule and fill in your log',
      how: '1. Open your plan from lesson 13. 2. Read the rule’s exact words again. 3. Spend 40 minutes: find a plain background source, then the statute or ordinance, then at least one case or official guidance. 4. Log every step with date, source, terms, finding, next. 5. Save a copy or screenshot of each source with its date. 6. Write one line on what you could not find. Keep the log and copies.',
      link: 'https://scholar.google.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'law102-15',
    title: 'Your project: write the memo, then check and improve it',
    minutes: 14,
    goals: [
      'Draft a memo from your research in the standard shape',
      'Run a full check of cites, quotes, facts and dates',
      'Improve the draft with a fresh reader’s notes',
    ],
    steps: [
      {
        say: 'You have a log and sources. Today you turn them into the memo and then try to break it. Checking is where good packets are made.',
        board: {
          title: 'LAW 102 · Lesson 15: Draft, Check, Improve',
          lines: [
            'Draft the memo in the standard shape',
            'The check: cites, quotes, facts, dates',
            'A fresh reader tells you where it breaks',
            'Revise one thing at a time',
          ],
        },
      },
      { say: 'Draft first, check second. Do not polish as you go. Get the whole memo down in about four hundred to seven hundred words, then work on it.' },
      {
        say: 'Use the shape from unit one: Question Presented, Brief Answer, Facts, Discussion, Conclusion. The Discussion is your IRAC.',
        board: {
          title: 'Your memo, in order',
          lines: [
            'Question Presented: one sentence',
            'Brief Answer: answer plus main reason, honestly hedged',
            'Facts: only the ones that matter, with dates',
            'Discussion: Rule, Application, the other side',
            'Conclusion: what the rule probably gives, and what is open',
          ],
        },
      },
      { say: 'Write the Brief Answer last, even though it sits near the top. You cannot answer briefly until you know the answer.' },
      { say: 'Be honest where the law is uncertain. “Probably,” “likely” and “unclear” are not weak words here. They are accurate ones.' },
      {
        say: 'Now the check. Run it in order, one pass for each kind of error. Mixing them is how mistakes hide.',
        board: {
          title: 'The check, one pass at a time',
          lines: [
            'Cites: pull each; right volume, page, year, court?',
            'Quotes: exact words, with a pinpoint',
            'Authorities: each says what you say; each still good law?',
            'Facts: each matches your file; each date counted again',
            'Honesty: is the other side’s best point in there?',
          ],
        },
      },
      { say: 'Make a cite-check table: authority, found, says what I claim, still good law. A blank in a cell is a problem to solve, not a detail to skip.' },
      { say: 'If a source fails, fix the memo, not the source. Change the claim, find a better case, or take the sentence out. Never leave a doubtful cite in.' },
      {
        check: {
          ask: 'Your table shows a case exists and is good law, but it does not say what your memo claims. What do you do?',
          replies: [
            'Keep it: the case exists and is good law',
            'Rewrite the sentence to what the case really says, or drop it',
            'Cite it with “Cf.” and leave the sentence as is',
            'Change the case’s citation so it matches',
          ],
          right: 1,
          why: 'A real, valid case can still be misused. Fix your claim to match it or remove it. A signal does not repair a claim the case does not support, and a citation cannot be bent to fit.',
        },
      },
      { say: 'Then get a fresh reader. A friend does not need to know law. Ask them to mark every spot where they got lost or stopped believing you.' },
      { say: 'Do not defend the draft. Their marks are data. If three people stumble on the same sentence, the sentence is the problem, not the readers.' },
      {
        say: 'Revise one thing at a time: first the substance, then the structure, then the sentences. And read it aloud at the end, one last time.',
        board: {
          title: 'Revising in three passes',
          lines: [
            'Substance: is the answer right, and are the reasons enough?',
            'Structure: is each part where a reader looks for it?',
            'Sentences: short, active, no “obviously”',
            'Last: read it aloud and fix every stumble',
          ],
        },
      },
      {
        check: {
          ask: 'A friend reads your memo and says the Application paragraph lost her. What is the best response?',
          replies: [
            'Explain what you meant and leave it',
            'Tell her she needs to read more carefully',
            'Rewrite it: break it into one element and fact at a time',
            'Cut the Application and keep the Rule',
          ],
          right: 2,
          why: 'A reader who is lost shows where the writing breaks. Fix it on the page, element by element. Explaining aloud helps her but not the next reader, and cutting the Application removes the analysis.',
        },
      },
      {
        solve: {
          title: 'How many cites may stay?',
          prompt: 'Your table lists 9 authorities. 6 pass every check. 2 exist but do not say what you claim. 1 was overruled. How many may go into the memo as written?',
          answer: 6,
          hints: [
            'An authority stays only if it exists, says what you claim and is still good law.',
            'Two are misused and one is overruled. Take those three away from nine.',
          ],
          solution: '9 authorities, minus 2 that do not say what you claim, minus 1 that was overruled, leaves 6 that pass every check.',
          after: 'Three of nine failing is ordinary on a first draft. This is why you check.',
        },
      },
      {
        note: {
          prompt: 'Write the three things you will check on your own memo before it counts as finished.',
          example: 'Every cite pulled and read. Every date recounted against my file. One person who is not a lawyer reads it and marks where they got lost.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          kind: 'write',
          title: 'Improve a Brief Answer',
          prompt: 'Priya’s lease limits a guest to seven nights a month without written permission. Her cousin stayed nine. Rewrite the weak Brief Answer: give the answer, the main reason with both numbers, and an honest hedge about the open point (whether the landlord’s waiver of the rule earlier matters).',
          starter: 'It depends.',
          tests: [
            { name: 'Gives an answer: probably or likely', uses: 'probably|likely', flags: 'i' },
            { name: 'Mentions the lease', uses: 'lease', flags: 'i' },
            { name: 'Gives the seven-night limit', uses: 'seven|7', flags: 'i' },
            { name: 'Gives the nine nights', uses: 'nine|9', flags: 'i' },
            { name: 'Names the open point: waiver or permission', uses: 'waiv|permission|unclear|open', flags: 'i' },
            { name: 'Drops “It depends”', lacks: 'it depends', flags: 'i' },
            { name: '30 to 80 words', words: [30, 80] },
          ],
          hints: [
            'Lead with the answer: probably yes, the stay broke the lease.',
            'Give the reason with numbers: seven nights allowed, nine used, no written permission. Then name the open point.',
          ],
          solution: 'Probably yes. The lease allows a guest seven nights a month without written permission, and Priya’s cousin stayed nine with none. One point is still open: if the landlord has ignored the limit before, a court might treat the rule as waived.',
          review: 'A strong Brief Answer leads with the answer (probably yes), gives the main reason with both numbers (seven allowed, nine used, no permission), and names the open point honestly (waiver) instead of saying “it depends.”',
          after: 'A reader gets the answer, the reason and the doubt in three sentences. That is a brief answer.',
        },
      },
      { say: 'Homework is your memo and your check. Next time, you finish the packet, and learn to say what you built.' },
    ],
    recap: [
      'Draft the whole memo first: Question Presented, Brief Answer, Facts, Discussion (IRAC), Conclusion. Write the Brief Answer last.',
      'Check in separate passes: cites, quotes, authorities and good law, facts and dates, and the other side’s best point.',
      'A cite-check table shows what is verified. If a source fails, fix the claim or cut it. Never leave a doubtful cite in.',
      'Give the draft to a fresh reader, treat their marks as data, then revise substance, structure and sentences in turn.',
    ],
    words: [
      { term: 'draft', means: 'a first full version, written to be improved' },
      { term: 'cite-check table', means: 'a table listing each authority and whether it exists, says what is claimed and is good law' },
      { term: 'hedge', means: 'to say honestly that something is likely or probable rather than certain' },
      { term: 'fresh reader', means: 'someone new to the draft whose confusion shows where the writing breaks' },
      { term: 'waiver', means: 'giving up a right or a rule’s protection, by words or by long failure to enforce it' },
    ],
    homework: {
      deed: 'Project step 3: write your memo and run the full check',
      how: '1. Draft your memo (400 to 700 words) using the headings from today’s board, from your log and sources. 2. Write the Brief Answer last. 3. Build a cite-check table: authority, found, says what I claim, still good law. Fix every failure. 4. Recount every date against your facts. 5. Ask one person to read it and mark where they got lost. 6. Revise using their marks. Keep the draft, the table and the marked copy.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'law102-16',
    title: 'Your project: finish it, show it and name it',
    minutes: 13,
    goals: [
      'Assemble the final packet with a cover note and plain summary',
      'Describe the project honestly on a résumé and in an interview',
      'Choose what to learn next in law and research',
    ],
    steps: [
      {
        say: 'Last lesson of the class, and the last step of your packet. Today you finish it, and learn to say what it is without overselling or underselling.',
        board: {
          title: 'LAW 102 · Lesson 16: Finish and Show It',
          lines: [
            'Assemble the packet and its cover note',
            'The one-page plain-English summary',
            'The résumé line and the interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Assemble it in one file or one folder. A packet someone can open in ten seconds will be read. A scattered one will not.',
        board: {
          title: 'The final packet, in order',
          lines: [
            'Cover note: title, date, jurisdiction, study not advice',
            'Page 1: plain-English summary for a friend',
            'Your memo, checked and revised',
            'The cite-check table and the research log',
            'Saved copies of sources, with dates',
          ],
        },
      },
      { say: 'The cover note matters. State the rule you researched, the date, the jurisdiction, and that it is a study exercise and not legal advice.' },
      { say: 'Lead with the plain summary. A reader who has one minute should learn the answer, why, and what is uncertain from page one alone.' },
      { say: 'Protect people. Take out other people’s names, addresses and private details before you show it. Use initials or made-up names for anyone not you.' },
      {
        check: {
          ask: 'You want to show your packet to a hiring manager, and it names your landlord and gives the address. What do you do?',
          replies: [
            'Show it as is: it is real work',
            'Replace names and addresses with initials or made-up details first',
            'Show only the cover note',
            'Send it to the landlord for approval',
          ],
          right: 1,
          why: 'Keeping the facts but removing identifying details protects other people and still shows your work. The packet is a writing sample, so it does not need real names.',
        },
      },
      {
        say: 'Now saying it. A résumé line has a verb, the work, the size and a result. Be exact about what you did, and do not claim legal experience.',
        board: {
          title: 'A résumé line',
          lines: [
            'Verb first: Researched, Wrote, Verified',
            'Name the work: a 2-page memo on a lease clause',
            'Give the size: 4 statutes, 3 cases, every cite checked',
            'Say the result: cite-checked, reviewed by a fresh reader',
          ],
        },
      },
      { say: 'Avoid “responsible for” and “worked on.” They say you were present. “Researched and wrote” says what you did. Numbers make it concrete and believable.' },
      { say: 'Use your own real numbers. Be honest about the setting: a self-directed project in a legal research course. That is fine, and it is true.' },
      { say: 'Interviews want a short story. Use a simple order: the situation, what you did, what happened. Thirty seconds, with one specific detail.' },
      {
        check: {
          ask: 'Which résumé line is best for this project?',
          replies: [
            'Responsible for legal research',
            'Gave legal advice on lease disputes',
            'Researched a lease clause; wrote a 2-page memo on it; cite-checked every authority',
            'Worked on a law project',
          ],
          right: 2,
          why: 'It starts with verbs, says what and how big, and shows the checking habit. The others are vague, or claim legal advice, which you did not and may not give.',
        },
      },
      {
        say: 'Last, what next. You have the core skills of legal research and writing. The rest of the Chancery builds on them.',
        board: {
          title: 'What to learn next',
          lines: [
            'LAW 201–204: constitutional, criminal, contracts, torts',
            'PARA 201: office practice, timekeeping and the calendar',
            'PARA 202: legal technology and e-discovery',
            'A county law library: many are open to the public',
            'Legal aid clinics: ask about volunteering, not advising',
          ],
        },
      },
      { say: 'Whatever you choose, keep the habit from lesson one: never guess what you can look up. It was my one rule at the start, and it is still the best.' },
      {
        explain: {
          ask: 'In your own words: what did your project teach you about finding and writing law, and what will you do differently now?',
          look: ['look up', 'check', 'cite', 'plain'],
          model: 'Answers vary. A good one names a habit: planning before searching, reading the actual rule, checking every cite, saying what is uncertain, and writing plainly for a reader who must rely on it.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          kind: 'write',
          title: 'Write the résumé line',
          prompt: 'Write one résumé line for the packet: a memo of about 2 pages on a lease clause, citing 2 statutes and 3 cases, with every authority cite-checked. Start with a verb. Do not claim legal advice.',
          starter: 'Responsible for legal research.',
          tests: [
            { name: 'Starts with a strong verb', uses: '^(Researched|Wrote|Drafted|Analyzed|Verified|Authored)', flags: 'i' },
            { name: 'Names the memo or packet', uses: 'memo|packet', flags: 'i' },
            { name: 'Gives a number', uses: '\\d|eight|two|three' },
            { name: 'Mentions checking the cites', uses: 'cite-?check|verified|checked', flags: 'i' },
            { name: 'Avoids “responsible for” and “worked on”', lacks: 'responsible for|worked on', flags: 'i' },
            { name: 'Claims no legal advice or license', lacks: 'advised|legal advice|attorney|paralegal', flags: 'i' },
            { name: '15 to 45 words', words: [15, 45] },
          ],
          hints: [
            'Begin: Researched a lease clause and wrote a 2-page memo…',
            'Add the size and the checking: citing 2 statutes and 3 cases, with every cite checked.',
          ],
          solution: 'Researched a lease clause and wrote a 2-page legal memo citing 2 statutes and 3 cases, cite-checking every authority and revising from a reader’s feedback.',
          review: 'A strong line starts with verbs, names the work (a 2-page memo), gives the size (2 statutes, 3 cases), shows the checking habit, and stays honest: no claim of legal advice or a legal job.',
          after: 'That line is true, specific and checkable. A hiring manager can ask about every part of it.',
        },
      },
      {
        code: {
          kind: 'write',
          title: 'Tell it in thirty seconds',
          prompt: 'Write what you would say in an interview, in order: the situation, what you did, what you learned. Use I, include one number, and keep it plain.',
          starter: 'I did a project.',
          tests: [
            { name: 'Says what the situation or question was', uses: 'lease|rule|question|policy|ordinance', flags: 'i' },
            { name: 'Says what you did, with “I”', uses: '\\bI (researched|wrote|read|found|checked|built|drafted|verified)', flags: 'i' },
            { name: 'Includes a number', uses: '\\d|one|two|three|four|eight' },
            { name: 'Says what you learned or changed', uses: 'learn|realize|now|changed|next time', flags: 'i' },
            { name: '50 to 110 words', words: [50, 110] },
          ],
          hints: [
            'Start with the question: I wanted to know whether my lease’s guest limit applied to…',
            'Then what you did, a number, and one thing you now do differently.',
          ],
          solution: 'I wanted to know whether a lease clause limiting overnight guests applied to a nine-night visit. I read the clause, found two statutes and three cases, and wrote a two-page memo. I checked every citation and had a friend mark where she got lost. I learned that a confident answer needs a checked source, and now I look it up before I say it.',
          review: 'A good thirty-second story has a clear situation, specific actions in the first person, a number or two, and a short lesson that shows a habit worth hiring.',
          after: 'Thirty seconds, specific, true. That is a story people remember.',
        },
      },
      { say: 'That completes Legal Research and Writing. You can find the law, read it, check it, write it and say it. Well done.' },
    ],
    recap: [
      'Assemble the packet in one place with a cover note: rule, date, jurisdiction and “study, not legal advice.” Lead with the plain summary.',
      'Remove other people’s names and addresses before showing it.',
      'A résumé line starts with verbs, names the work, gives numbers and the checking habit, and claims no legal advice or legal job.',
      'Tell it in thirty seconds: situation, what you did, what you learned. Then keep learning: law classes, PARA classes, a law library, legal aid.',
    ],
    words: [
      { term: 'cover note', means: 'a short first page that says what a document is, when it was written and its limits' },
      { term: 'writing sample', means: 'a short piece of your own writing shown to an employer to prove your skill' },
      { term: 'résumé line', means: 'one bullet that starts with a verb and states the work, its size and a result' },
      { term: 'portfolio', means: 'a collection of your best work, kept ready to show' },
      { term: 'law library', means: 'a library of law books and databases; many county ones are open to the public' },
    ],
    homework: {
      deed: 'Project step 4: finish the packet, write your résumé line and story',
      how: '1. Write a one-page plain-English summary for a friend and put it first. 2. Add a cover note: rule, date, jurisdiction, “study, not legal advice.” 3. Remove other people’s names and addresses. 4. Put the memo, table, log and dated source copies in one folder or file. 5. Write one résumé line (verbs, numbers, the checking) and a 30-second interview story. 6. Show the packet to one person and ask what they would ask you about it. Keep it all.',
      link: 'https://www.lawhelp.org',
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
  {
    ask: 'A memo cites Tinker in full, then Mapp, and next needs Tinker again with page 508. Which cite is safest?',
    replies: [
      'Tinker, 393 U.S. at 508.',
      'Id. at 508.',
      'Id.',
      'Tinker v. Des Moines (1969).',
    ],
    right: 0,
    why: 'Id. would point to Mapp, the cite just before it. A short form with the name, volume, set, “at” and page points to Tinker exactly and still gives the pinpoint.',
  },
  {
    ask: 'You cite a case that points the other way from your sentence, so the reader sees it. Which signal fits?',
    replies: ['See', 'Cf.', 'But see', 'No signal'],
    right: 2,
    why: '“But see” tells the reader the authority points the other way. “See” and “Cf.” say it supports you, and no signal says it directly states your point.',
  },
  {
    ask: 'You are choosing a research project. Which question is narrow enough, about your own life, and answerable from a written rule?',
    replies: [
      'Is American tenant law fair?',
      'Will my friend win her case?',
      'What should a landlord do about guests?',
      'Under my lease’s guest clause, did a nine-night stay break the seven-night limit?',
    ],
    right: 3,
    why: 'It names one written rule, uses facts you know and asks one legal question. The others are too broad, belong to someone else’s case, or ask for an opinion.',
  },
  {
    ask: 'A court holds that an emailed notice satisfies a “written notice” rule, and adds in passing that a voicemail would not. What is the voicemail remark?',
    replies: [
      'The holding',
      'Dicta',
      'The statute',
      'The rule’s exception',
    ],
    right: 1,
    why: 'The case decided an email. The voicemail comment was not needed for that result, so it is dicta: persuasive at best, not binding.',
  },
  {
    ask: 'A library waives a fine if the member is over 65 or is a student. A 70-year-old who is not a student owes a fine. Is it waived?',
    replies: [
      'Yes: “or” means one condition is enough',
      'No: she must be both over 65 and a student',
      'No: only students qualify',
      'Yes: but only after an appeal',
    ],
    right: 0,
    why: '“Or” means any one condition is enough. She is over 65, so the waiver applies. The word to catch was “or,” not “and.”',
  },
  {
    ask: 'You research for 33 minutes and your firm records time in tenths of an hour, rounding up to the next tenth. What do you enter?',
    replies: ['0.3 hours', '0.5 hours', '0.6 hours', '3.3 hours'],
    right: 2,
    why: 'A tenth is six minutes, and 33 divided by 6 is 5.5, so it rounds up to six tenths, 0.6 hours. 3.3 mixes up minutes and tenths.',
  },
  {
    ask: 'A federal deadline counted under Rule 6(a) lands on a Sunday, and Monday is not a holiday. When is it due?',
    replies: [
      'The Friday before',
      'The Monday after',
      'The Sunday itself',
      'The Tuesday after',
    ],
    right: 1,
    why: 'When the last day is a Saturday, Sunday or legal holiday, the period runs to the next day that is not. That is Monday here. Moving it earlier would only risk confusion.',
  },
  {
    ask: 'A draft cites a case by volume and page, but nothing exists at that address. What is the right move?',
    replies: [
      'Assume the volume number has a typo and guess the right one',
      'Keep it: a tool supplied it, so it is probably real',
      'Cite it with “See” to hedge',
      'Treat it as unverified, flag it, and remove it unless a real source is found',
    ],
    right: 3,
    why: 'A citation that leads nowhere may be an invented case. Never guess a fix or hedge it into the memo. Flag it, and remove it unless you find the real opinion.',
  },
  {
    ask: 'A client asks a paralegal, “Should I accept the landlord’s $200 offer?” What may the paralegal say?',
    replies: [
      'Yes, it is a fair offer',
      'No, you can get more',
      'That is a question for the attorney; I will ask her to call you',
      'It depends on how you feel about it',
    ],
    right: 2,
    why: 'Whether to accept an offer is legal advice, which only a lawyer may give. The paralegal says so honestly and arranges the call. Either yes or no crosses the line.',
  },
  {
    ask: 'Which résumé line best describes a self-directed legal research project?',
    replies: [
      'Gave legal advice on lease disputes',
      'Researched a lease clause and wrote a 2-page memo citing 2 statutes and 3 cases, with every cite checked',
      'Responsible for legal work',
      'Worked on a law project',
    ],
    right: 1,
    why: 'It starts with verbs and says what, how big and how it was checked, without claiming legal advice. “Responsible for” and “worked on” say little, and advice claims are false.',
  },
];
