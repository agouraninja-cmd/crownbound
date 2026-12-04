// JOUR 302 — Investigative & Data Journalism. Professor Naledi Mthembu, the Media
// Studio (the Herald House). From a tip to a plan, public records and how to ask for
// them, spreadsheets and the patterns in them, and checking, writing and publishing a
// hard story fairly. Its stations: 0 the demonstration table, 1 the microphone booth,
// 2 the data wall (Elise, the data reporter). One running case through the class: a
// tip about a city parks department and a landscaping contract. The shape of a lesson
// is in ./index.js.

const PAUSE = "Any questions so far? Ask me anything. Hold V to talk, or type it.";

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: "jour302-1",
    title: "From a tip to a story plan",
    minutes: 13,
    goals: [
      "Separate what you know from what you were told and what you need",
      "State a tip as a hypothesis that records could prove or disprove",
      "Plan the reporting in order, with the subject last",
    ],
    steps: [
      {
        say: "Welcome back to the Media Studio. This class is about the stories someone would rather you did not tell. Today: what to do the day a tip arrives.",
        board: {
          title: "JOUR 302 · Lesson 1: A tip to a plan",
          lines: [
            "A tip is a lead, not a fact",
            "Ask: what would prove it, what would disprove it?",
            "Documents first, then people, the subject last",
            "Keep a ledger: know, told, need",
          ],
        },
      },
      { say: "Investigative reporting is ordinary reporting with more patience. It asks the same questions, only slower and with more proof." },
      { say: "Most tips are partly right, partly wrong, or right for the wrong reason. Your job is to find out which, without falling in love with the story." },
      {
        say: "Here is our case for the whole class. An anonymous email says the parks department overpays a landscaper, and the director's brother-in-law owns it.",
        board: {
          title: "The tip (our case for the class)",
          lines: [
            "Source: anonymous email, says it works in parks accounting",
            "Claim 1: the company is paid more than its contract allows",
            "Claim 2: the director's brother-in-law owns it",
            "Claim 3: the director steered the contract to it",
          ],
        },
      },
      { say: "Notice that it is three claims, not one. Each can be true or false on its own, and each needs its own proof." },
      {
        say: "So the first move is a ledger with three columns: what I know, what I was told, and what I need. At the start, almost everything is in the middle.",
        board: {
          title: "The ledger",
          lines: [
            "KNOW: confirmed by a document I have seen",
            "TOLD: said by a person, not yet checked",
            "NEED: the record or interview that would settle it",
            "Move items right to left only when proof arrives",
          ],
        },
      },
      {
        check: {
          ask: "The email says the company was paid $412,000 on a $300,000 contract. In your ledger, where does that go on day one?",
          replies: [
            "KNOW, since it has exact numbers",
            "TOLD, with the payment records under NEED",
            "Nowhere. Anonymous tips are not usable",
          ],
          right: 1,
          why: "Exact numbers do not make it true. It is a claim until a record shows it. Anonymous tips are usable as leads, never as proof.",
        },
      },
      { say: "Next, ask why the source is telling you. It might be a whistleblower, a rival bidder or someone with a grudge. You need not decide. You must check." },
      {
        check: {
          ask: "You suspect the source is a rival bidder who lost the contract. What does that change?",
          replies: [
            "Nothing about the facts. Check every claim against records anyway",
            "You should drop the story, since the source has a motive",
            "You can trust the claims more, since the source knows the bids",
          ],
          right: 0,
          why: "A motive is a reason to be careful, not a reason to ignore a claim. A true fact stays true, and a false one stays false, whoever tells it. Check it.",
        },
      },
      {
        say: "Turn the tip into a hypothesis: if this is true, then certain records must exist and say certain things. That makes it testable, and that is the plan.",
        board: {
          title: "Hypothesis → records",
          lines: [
            "If the tip is true, the contract caps the pay at $300,000",
            "…and the payment records show more than that was paid",
            "…and company filings list the director's relative as an owner",
            "…and the bid file shows how the contract was awarded",
          ],
        },
      },
      { say: "Notice the hypothesis could also fail. If the records show change orders that raised the cap, the story changes. Be ready to be wrong." },
      {
        lab: {
          title: "Sorting the tip",
          at: 0,
          intro: "Come to the demonstration table. The anonymous email is printed here, with three index cards. Let's turn a tip into a plan.",
          steps: [
            {
              do: "Read the email and the three claims",
              see: "The email is two paragraphs, no name, sent from a throwaway address. It cites a figure, a company and a family tie, with no document attached.",
            },
            {
              do: "Sort the claims into know, told, need",
              ask: "Before any records come in, what have you verified?",
              replies: [
                "All three claims, since they fit together",
                "The payment claim only, since it has numbers",
                "Nothing yet. It is all told, and the proof is on the need card",
              ],
              right: 2,
              why: "Nothing has been checked against a record. A story that fits is not a story that is proven. Everything starts in TOLD.",
            },
            {
              do: "Choose the best first record",
              ask: "Which record best tests the overpayment claim?",
              replies: [
                "The contract and the city's payment records",
                "The director's social media accounts",
                "The company's website",
              ],
              right: 0,
              why: "The contract says what was allowed. The payments say what was paid. Those two documents answer the claim directly.",
            },
            {
              do: "Order your interviews",
              ask: "Who do you speak to last?",
              replies: [
                "The director and the company, once you have documents",
                "The source, since they started it",
                "A budget expert, to explain the numbers",
              ],
              right: 0,
              why: "Talk to the subject last, when you have documents and specific questions. Never skip them. A fair story gives them a real chance to respond.",
            },
          ],
          record: "In your own words: why is the subject of an investigation spoken to last but never skipped?",
          after: "Documents, then outside experts, then people affected, then the subject. That order protects the story and the people in it.",
        },
      },
      { say: "Your plan should fit on a page: the claim, the records you need and how to get them, the people to see and in what order, and what could go wrong." },
      { say: "Two more notes on risk. Keep your notes safe, and tell your editor early. A hard story is a team job, and a lawyer may need to read it before it runs." },
      {
        code: {
          title: "Hypothesis and records",
          kind: "write",
          prompt: "Using the parks tip, write one sentence beginning “If the tip is true,” that says what the records would show. Then list three records you would request, each on its own line starting with a dash.",
          starter: "There is a problem at the parks department.",
          tests: [
            { name: "Begins “If the tip is true,”", uses: "^If the tip is true," },
            { name: "Mentions the contract", uses: "contract", flags: "i" },
            { name: "Mentions payments or invoices", uses: "payment|invoice|paid", flags: "i" },
            { name: "Three records, each on a line starting with a dash", count: "^\\s*-\\s+\\S", min: 3, flags: "m" },
            { name: "One of the records is the company's ownership filing", uses: "owner|filing|incorporation|registration", flags: "i" },
            { name: "35 to 110 words", words: [35, 110] },
          ],
          hints: [
            "Start with the testable part: “If the tip is true, the payment records will show the company was paid more than its contract allowed.”",
            "Then list: the contract, the payment records or invoices, and the company's ownership filing with the state.",
          ],
          solution: "If the tip is true, the payment records will show the city paid the landscaping company more than its contract allowed.\n- The contract and any amendments\n- Invoices and payment records for the company\n- The company's ownership filing with the state",
          review: "A good answer is a testable sentence that begins with the required words, mentions the contract and payments, and lists three real records on separate lines, including one that shows ownership.",
          after: "That is a plan someone can act on tomorrow morning.",
        },
      },
      {
        explain: {
          ask: "In your own words: what is the difference between what you know, what you were told, and what you need?",
          look: ["document", "told", "proof", "claim"],
          model: "What I know is confirmed by a document I have seen. What I was told is a claim from a person, not yet checked. What I need is the record or interview that would settle it. Tips start as told.",
        },
      },
      { pause: PAUSE },
      { say: "A good plan is a bet that you can lose. Write it down so you will notice if you do." },
    ],
    recap: [
      "A tip is a lead. Split it into separate claims and sort each into know, told or need.",
      "Turn the tip into a hypothesis: if it is true, which records must exist and what must they say?",
      "Order the reporting: documents, outside experts, people affected, and the subject last, never skipped.",
      "Tell your editor early, keep notes safe, and be ready for the records to prove the tip wrong.",
    ],
    words: [
      { term: "tip", means: "information from a source that might lead to a story; not yet proven" },
      { term: "hypothesis", means: "a claim stated so that records could prove or disprove it" },
      { term: "ledger", means: "a reporter's list of what is known, what was told and what is needed" },
      { term: "source", means: "a person or document that gives you information" },
      { term: "whistleblower", means: "an insider who reveals wrongdoing in their own organization" },
      { term: "story plan", means: "a short plan listing claims, records, interviews and risks" },
    ],
    homework: {
      deed: "Write a story plan for a tip, claim by claim",
      how: "Pick a local issue you have heard rumors about, like a late road project. Write the tip as three separate claims. Make a know, told and need ledger. Name the three records that would test it and who you would speak to, in order, subject last. One page. 25 minutes.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: "jour302-2",
    title: "Public records and open-records requests",
    minutes: 14,
    goals: [
      "Explain what FOIA and state records laws let you ask for",
      "Write a clear request that an agency can act on",
      "Handle fees, delays, redactions and denials",
    ],
    steps: [
      {
        say: "Look at the data wall. A reporter's best friends are documents, and a surprising number of them belong to the public. You just have to ask correctly.",
        board: {
          title: "JOUR 302 · Lesson 2: Public records",
          lines: [
            "FOIA: federal agencies' records (1966)",
            "Every state has its own open-records law",
            "A request asks for records, not for answers",
            "Be specific, ask for the format, keep a log",
          ],
        },
      },
      { say: "The Freedom of Information Act was signed in 1966. It lets anyone request records from federal agencies, and you do not have to say why." },
      {
        say: "FOIA covers the executive branch: departments and agencies. It does not cover Congress, the federal courts or the president's immediate staff.",
        board: {
          title: "Federal and state",
          lines: [
            "FOIA: executive-branch agencies of the federal government",
            "Not covered: Congress, federal courts",
            "States, counties and cities: your state's own public records law",
            "Names and deadlines differ by state: check yours",
            "A few states limit requests to residents",
          ],
        },
      },
      { say: "Our parks department is a city agency, so our request goes under our state's law. The idea is the same: ask in writing and name the records." },
      {
        say: "The key rule: you ask for records, not answers. An agency must hand over what it has. It need not explain, investigate or create a document.",
        board: {
          title: "Weak and strong requests",
          lines: [
            "Weak: “Why is the parks contract so expensive?”",
            "Strong: “The contract with Greenline Lawn, with all amendments”",
            "Strong: “Invoices and payments to Greenline, Jan. 1 to today”",
            "Name the office, the dates and the kind of record",
          ],
        },
      },
      {
        check: {
          ask: "Which is a proper records request?",
          replies: [
            "Please explain why the city overspent on lawn care",
            "All records about the parks department since forever",
            "All invoices and payments to Greenline Lawn from Jan. 1 of last year through today",
          ],
          right: 2,
          why: "It names the records, the company and the dates. The first asks a question, and the second is so wide it will be slow, costly and refused.",
        },
      },
      { say: "Ask for a format too. Request electronic copies, and for data, a spreadsheet or CSV file you can sort. A PDF of a table is hard to analyze." },
      {
        say: "Now fees. Under FOIA, news media usually pay only for copying, and the first 100 pages are free. Ask for a fee waiver if the public benefits.",
        board: {
          title: "Parts of a good request",
          lines: [
            "To: the agency's records or FOIA officer, by email if allowed",
            "The records, described exactly, with dates",
            "The format: electronic, spreadsheet or CSV",
            "Who you are (news media) and a fee waiver request",
            "A date, a contact number, a thank you",
          ],
        },
      },
      { say: "State fees differ. Before you file, call the records officer. Ask what exists, what it is called and how it is kept. A friendly call saves weeks." },
      { say: "Time matters. Under FOIA an agency has 20 business days to decide, with a 10-day extension possible in unusual cases. State deadlines vary." },
      { say: "Not everything is released. FOIA has nine exemptions, such as national security, trade secrets, law enforcement files and personal privacy." },
      { say: "An exemption usually lets the agency redact, meaning black out, parts of a record. It does not usually let it withhold the whole thing." },
      {
        check: {
          ask: "An agency blacks out one name on a three-page record and withholds nothing else. Is that a normal use of an exemption?",
          replies: [
            "No. An exemption always means the whole record is withheld",
            "Yes. Exemptions usually cover only the protected parts",
            "No. The agency must release names in every case",
          ],
          right: 1,
          why: "Exemptions are usually applied line by line. The agency redacts what is protected and releases the rest, and you may appeal if the cuts look too broad.",
        },
      },
      {
        lab: {
          title: "Reading an agency's reply",
          at: 2,
          intro: "Come to the data wall. Elise has pinned the reply to one of our requests, along with the log we kept. Let's read it like reporters.",
          steps: [
            {
              do: "Read the request log",
              see: "Elise's log lists the date filed, the tracking number, the officer's name and the answer date our state's law sets. Agencies can miss it, so she follows up by email and phone.",
            },
            {
              do: "Read the agency's reply",
              see: "The agency has found the records and wants $240 for paper copies. A page of the contract has employee names blacked out, marked as a privacy exemption.",
            },
            {
              do: "Respond to the fee",
              ask: "The agency wants $240 for paper copies. What is the best next step?",
              replies: [
                "Pay it without a word",
                "Ask for electronic copies and restate the fee waiver request",
                "Withdraw the request",
              ],
              right: 1,
              why: "Electronic copies usually cost little or nothing, and a news request can seek a waiver. Always ask before paying.",
            },
            {
              do: "Read the redactions",
              ask: "Employee names are blacked out under a privacy exemption. What now?",
              replies: [
                "Nothing can be done: black means black",
                "Check whether the redaction looks too broad, and appeal if so",
                "Publish the names from another source without checking",
              ],
              right: 1,
              why: "Agencies must release what is not exempt, and they have to explain what they withhold. You can appeal a redaction or denial. Do not guess at what is hidden.",
            },
          ],
          record: "In your own words: what would you ask a records officer on a first friendly phone call?",
          after: "Persistence wins records. A polite follow-up, a narrower request and an appeal each work more often than anger.",
        },
      },
      { say: "If a request is denied, read the letter. It should say why and how to appeal. Appeals have deadlines, so find the date in the letter." },
      {
        code: {
          title: "Write the request",
          kind: "write",
          prompt: "Write a short email to the city's records officer asking, under your state's public records law, for the parks department's contract with Greenline Lawn and all invoices and payments to it from January 1 of last year through today. Ask for electronic or spreadsheet form and a fee waiver.",
          starter: "Why is the parks department paying Greenline so much? Please tell me.",
          tests: [
            { name: "Cites a public records request", uses: "public records|records request|open records", flags: "i" },
            { name: "Asks for the contract", uses: "contract", flags: "i" },
            { name: "Asks for invoices and payments", uses: "invoice", flags: "i" },
            { name: "Gives the dates", uses: "January 1", flags: "i" },
            { name: "Asks for electronic form, a spreadsheet or CSV", uses: "electronic|spreadsheet|CSV", flags: "i" },
            { name: "Asks for a fee waiver", uses: "fee waiver|waive", flags: "i" },
            { name: "Asks for records, not answers: no question marks", lacks: "\\?" },
            { name: "50 to 150 words", words: [50, 150] },
          ],
          hints: [
            "Open with who you are and what law you are using: “Under the state public records law, I request…”",
            "Then name the records and dates, the format, and the fee waiver. End with thanks and a contact number.",
          ],
          solution: "Dear Records Officer,\n\nUnder the state public records law, I request the following records of the parks department: the contract with Greenline Lawn and all amendments, and all invoices and payments to Greenline from January 1 of last year through today. Please provide them in electronic form, as a spreadsheet or CSV where possible. I am a reporter, and I ask for a fee waiver because this is in the public interest. Thank you. I can be reached at the number below.",
          review: "A strong request cites the law, names the records and dates exactly, asks for electronic or spreadsheet form, asks for a fee waiver and contains no questions.",
          after: "That request is specific enough that the officer knows what to pull, and it hands you a record you can sort.",
        },
      },
      {
        note: {
          prompt: "Find your state's public records law and write down its name, its deadline for answering, and who to send a request to.",
          example: "State public records act. Answer due within a set number of days (check). Send to the city clerk or records officer by email.",
        },
      },
      { pause: PAUSE },
      { say: "Remember: records first. The people are easier to talk to once you can say, “I have the contract in front of me.”" },
    ],
    recap: [
      "FOIA (1966) covers federal executive agencies. Each state has its own law for state and local records. Check your state's rules.",
      "A request asks for specific records, with dates, an office and a format. It does not ask for answers or opinions.",
      "News requesters usually pay only copying costs and can ask for a fee waiver. Ask for electronic copies and spreadsheets.",
      "Log deadlines and follow up. Exemptions allow redactions, and you can appeal a denial before its deadline.",
    ],
    words: [
      { term: "FOIA", means: "the Freedom of Information Act, a 1966 law letting anyone request federal agency records" },
      { term: "public records law", means: "a state law that gives the public access to state and local government records" },
      { term: "exemption", means: "a reason the law allows an agency to withhold or redact some information" },
      { term: "redact", means: "to black out the protected parts of a record" },
      { term: "fee waiver", means: "a request that the agency not charge for search or copying because the release serves the public" },
      { term: "appeal", means: "a formal request to review a denial or a redaction" },
      { term: "records officer", means: "the staff member who handles an agency's records requests" },
    ],
    homework: {
      deed: "File a real public records request",
      how: "Find your city, county or school district's records request page. Request something modest and public, like last year's budget or a contract, with dates, an electronic format and a note that you are a student. Log the date, tracking number and the deadline you were given. 25 minutes.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: "jour302-3",
    title: "Spreadsheets and finding patterns",
    minutes: 14,
    goals: [
      "Clean and protect a data file before analyzing it",
      "Sort, filter, sum and compare to find a pattern",
      "Say what a pattern means, and what it does not",
    ],
    steps: [
      {
        say: "The records came in. Now the work most reporters fear, then love: the spreadsheet. You need no math degree. You need patience and a copy.",
        board: {
          title: "JOUR 302 · Lesson 3: Spreadsheets and patterns",
          lines: [
            "A copy first, then clean, then ask questions",
            "Sort, filter, sum, group, compare",
            "A pattern is a question, not an answer",
            "Then call someone and ask",
          ],
        },
      },
      { say: "A spreadsheet is a table. Each row is one thing, like a payment, and each column is one fact about it: date, vendor, amount." },
      {
        say: "Before anything else, make a copy and work in the copy. Keep the original file untouched, so you can always show what the agency really sent.",
        board: {
          title: "Before analysis",
          lines: [
            "Save the original. Work on a copy",
            "Check for blanks, duplicates and odd rows",
            "Make names match: “Greenline Lawn” and “Greenline Lawn LLC”",
            "Check units: dollars or thousands? dates as dates?",
            "Keep a log of every change you make",
          ],
        },
      },
      { say: "Data is messy. One company may appear under three spellings, and the totals will lie until you fix that. Cleaning is not glamorous, but it is the job." },
      { say: "Think of each step as a question you put to the data: who got paid the most, when, how often, and how does it compare with last year?" },
      {
        say: "Then the main moves. Sort puts rows in order. Filter shows only matching rows. Sum, average and median summarize. Pivot tables group and total.",
        board: {
          title: "The reporter's moves",
          lines: [
            "Sort: largest to smallest, newest to oldest",
            "Filter: only one vendor, one month",
            "=SUM(), =AVERAGE(), =MEDIAN(), =COUNTIF()",
            "Pivot table: total by vendor, by month, by department",
            "Percent change = (new − old) ÷ old",
          ],
        },
      },
      {
        solve: {
          title: "A percent change",
          prompt: "The city paid a paving company $160,000 last year and $200,000 this year. By what percent did payments rise?",
          answer: 25,
          unit: "percent",
          accept: ["25%"],
          hints: [
            "Percent change is (new − old) ÷ old. First find the difference.",
            "200,000 − 160,000 = 40,000. Now divide by the old number, 160,000.",
          ],
          solution: "The difference is 200,000 − 160,000 = 40,000. 40,000 ÷ 160,000 = 0.25, which is a 25% increase.",
          after: "Always divide by the old number. Dividing by the new one gives 20%, a different and wrong answer.",
        },
      },
      { say: "Dates and numbers cause trouble too. A date typed as text will not sort right, and a figure typed with a dollar sign may not add up. Check the types." },
      { say: "Elise's habit: note each question and result, with the formula used. Anyone should be able to repeat your work and get your numbers." },
      { say: "Averages can fool you. One huge number drags the average up. The median, the middle value when sorted, resists that, so check both." },
      {
        solve: {
          title: "The median",
          prompt: "Five city payments to a vendor: $1,200, $1,500, $1,800, $2,100 and $48,000. What is the median payment?",
          answer: 1800,
          unit: "dollars",
          accept: ["$1,800", "1,800"],
          hints: [
            "Put the numbers in order, smallest to largest. They already are.",
            "With five numbers, the median is the middle one, the third.",
          ],
          solution: "In order: 1,200, 1,500, 1,800, 2,100, 48,000. The middle value is the third, $1,800. The mean is $10,920, pulled up by the one big payment.",
          after: "Mean $10,920 and median $1,800. The gap itself is a lead: why is one payment so large?",
        },
      },
      {
        say: "A rate beats a raw count when places or groups differ in size. Compare complaints per 1,000 people, not complaints alone.",
        board: {
          title: "Counts and rates",
          lines: [
            "Count: how many. Rate: how many compared with how big",
            "Rate per 1,000 = count ÷ population × 1,000",
            "Town C: 12 complaints, 4,000 people: 12 ÷ 4,000 × 1,000 = 3",
            "Compare rates when sizes differ",
          ],
        },
      },
      {
        check: {
          ask: "Town A had 30 complaints and 6,000 people. Town B had 50 complaints and 20,000 people. Which has more per 1,000 people?",
          replies: [
            "Town B, since 50 is more than 30",
            "Town A, at 5 per 1,000 against 2.5",
            "They are equal",
          ],
          right: 1,
          why: "30 ÷ 6 = 5 per 1,000 for Town A. 50 ÷ 20 = 2.5 for Town B. Raw counts hide the size of each town.",
        },
      },
      {
        lab: {
          title: "Finding the pattern on the data wall",
          at: 2,
          intro: "Come to the data wall. Elise has twelve purchase orders on screen. City rule: any purchase of $10,000 or more needs council approval.",
          steps: [
            {
              do: "Sort the amounts from largest to smallest",
              see: "The two biggest are $21,000 and $15,300, both approved by council. Below them: $9,990, $9,975, $9,960, $9,950, $9,925, $9,900, $9,800, then $7,800, $4,200 and $2,100.",
            },
            {
              do: "Count the ones between $9,800 and $9,999",
              ask: "How many of the twelve fall between $9,800 and $9,999?",
              replies: ["3", "7", "12"],
              right: 1,
              why: "Count them: 9,990, 9,975, 9,960, 9,950, 9,925, 9,900 and 9,800. That is seven, bunched just under the approval line.",
            },
            {
              do: "Filter by vendor",
              see: "All seven belong to Greenline Lawn. Together they add up to $69,500. Each one, alone, stayed under the approval threshold.",
            },
            {
              do: "Decide what the pattern means",
              ask: "What does this pattern prove?",
              replies: [
                "That the director took bribes",
                "It is a lead worth asking about, not proof of wrongdoing",
                "Nothing. Patterns never matter",
              ],
              right: 1,
              why: "Seven just-under purchases is a flag, not a verdict. There may be a dull explanation. Your job is to find out which, by asking.",
            },
            {
              do: "Plan your call",
              see: "Elise says: “Now I call the finance office. Maybe it is seven small jobs. Maybe not. The numbers gave me the question. A person gives me the answer.”",
            },
          ],
          record: "In your own words: what two ordinary explanations could a pattern like this have besides wrongdoing?",
          after: "Splitting a purchase to stay under a limit is something auditors do look for. Still, say what you see, and ask before you say why.",
        },
      },
      { say: "When you write about data, give the denominator, the dates and the source of the file. A number without them cannot be checked." },
      {
        check: {
          ask: "Your sorted file shows the total paid to a vendor doubled in one year. What is the best next question?",
          replies: [
            "Who is to blame?",
            "Did the work double, or did something else change, like a new contract?",
            "How can I make the chart bigger?",
          ],
          right: 1,
          why: "A jump needs an explanation before it becomes a story. More work, a new contract or a counting change can all double a total. Ask what changed.",
        },
      },
      {
        explain: {
          ask: "In your own words: why is a pattern in a spreadsheet a question to ask rather than an answer to publish?",
          look: ["pattern", "question", "explanation", "call"],
          model: "A pattern shows that something is unusual, not why. There could be an innocent reason. The reporter calls the people involved, checks records and only then decides what the pattern means.",
        },
      },
      { pause: PAUSE },
      { say: "Copy, clean, count, compare, call. If you remember five words from today, make it those." },
    ],
    recap: [
      "Copy the original file, clean it (names, blanks, units, duplicates), and log your changes.",
      "Sort, filter, sum, group and compare. Percent change is (new − old) ÷ old; rates beat raw counts when sizes differ.",
      "Check the mean and the median. One big number can drag the average, and the gap can be a lead.",
      "A pattern is a question. Ask the people involved, and report the denominator, dates and source.",
    ],
    words: [
      { term: "row and column", means: "a row is one record in a table; a column is one fact about each record" },
      { term: "filter", means: "show only the rows that match a condition" },
      { term: "pivot table", means: "a spreadsheet tool that groups rows and totals them" },
      { term: "median", means: "the middle value when numbers are sorted" },
      { term: "percent change", means: "(new − old) ÷ old, shown as a percent" },
      { term: "rate", means: "a count compared with a size, such as per 1,000 people" },
      { term: "denominator", means: "the number you divide by, such as the population or the old figure" },
    ],
    homework: {
      deed: "Analyze a public data file and find one question",
      how: "Download a small public data file, like your city's budget or restaurant inspections. Save the original, work on a copy, and sort by the biggest and smallest values. Calculate one percent change or one rate. Write one question you would ask a person about what you found. 30 minutes.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: "jour302-4",
    title: "Verifying, writing and publishing the hard story",
    minutes: 14,
    goals: [
      "Verify a claim with independent sources and original documents",
      "Give a subject a fair, specific chance to respond",
      "Write precisely and publish with your method shown",
    ],
    steps: [
      {
        say: "Now the serious part. A hard story names names, and one wrong fact puts the story and your reputation at risk. So you check, then check again.",
        board: {
          title: "JOUR 302 · Lesson 4: Verify, write, publish",
          lines: [
            "Two independent sources for what matters",
            "Original documents beat copies and retellings",
            "Give the subject a specific chance to respond",
            "Write what the records show, no more",
          ],
        },
      },
      { say: "The standard is simple to say and hard to meet: confirm every important fact, ideally by a document and by a person with no reason to agree." },
      {
        say: "Independent means the sources did not get the fact from the same place. Three outlets repeating one press release are one source, not three.",
        board: {
          title: "Verification",
          lines: [
            "Go to the original: the record, not the report of it",
            "Two independent sources for each key fact",
            "Check that a document is real: who made it, when, how you got it",
            "Distrust a perfect fit. Look for what would disprove it",
            "List what you could not confirm; keep it out of the story",
          ],
        },
      },
      {
        solve: {
          title: "Count the independent sources",
          prompt: "Four items support a claim: (1) the city's payment register, (2) a news site that quotes the register, (3) a TV station that quotes the news site, (4) an auditor's separate report built from bank records. How many independent sources are there?",
          answer: 2,
          hints: [
            "Ask of each one: where did it get the fact? If it got it from another item, it is not independent.",
            "Items 2 and 3 only repeat what the register says. The register and the auditor's report came from different places.",
          ],
          solution: "The news site and the TV station only repeat the register, so they add nothing. The register and the auditor's bank-record report are separate. That makes two independent sources.",
          after: "Repetition looks like confirmation, but it is not. Always ask where each source got it.",
        },
      },
      { say: "Keep a verification file as you go: for each key fact, the record, the second source and the date checked. It makes the final read fast." },
      { say: "Treat every document with care. Where did it come from, who made it, and is there a second copy elsewhere? A forged or altered page can ruin you." },
      {
        check: {
          ask: "A source hands you a photo of a page that says the contract cap was $300,000. What should you do before relying on it?",
          replies: [
            "Use it. The source is credible",
            "Request the contract from the city and compare, and ask who made the page",
            "Blur the page and publish it",
          ],
          right: 1,
          why: "A photo of a page can be edited or incomplete. Get the original from the agency and confirm it. The source's word is a lead, not verification.",
        },
      },
      {
        say: "Next, fairness. Before publishing, give every person or organization you criticize a specific, early and real chance to respond.",
        board: {
          title: "Right of reply",
          lines: [
            "Say exactly what you plan to report, with the records",
            "Ask specific questions, not “any comment?”",
            "Give a clear deadline, with enough time to answer",
            "Try by phone and in writing; keep the record",
            "Report what they say, fully and fairly",
          ],
        },
      },
      { say: "This is not a courtesy only. It catches your mistakes, it adds the other side, and it is a major part of how you show that you acted fairly." },
      {
        lab: {
          title: "The call to the director",
          at: 0,
          intro: "Come to the demonstration table. We have the register, the contract and the ownership filing. Time to give the director a fair chance to respond.",
          steps: [
            {
              do: "Draft the message",
              ask: "Which message gives a fair chance to respond?",
              replies: [
                "“Do you have any comment about the parks?”",
                "“Records show Greenline got $412,000 on a $300,000 contract. Reply by Friday noon.”",
                "“We know what you did, and we are going to print it.”",
              ],
              right: 1,
              why: "It states exactly what you have, who it concerns and when you need an answer. The first is too vague to answer, and the third is an accusation, not a request.",
            },
            {
              do: "Wait out the deadline",
              see: "Friday noon passes with no reply. You write down each call and email with the time: “Called Tuesday 10:15 a.m., Wednesday 3:40 p.m.; emailed Tuesday 10:20 a.m.” The story will say so, plainly.",
            },
            {
              do: "The director replies late",
              ask: "She writes that change orders raised the cap. What do you do?",
              replies: [
                "Ignore it, since it spoils the story",
                "Ask for the change orders, check them, and report her answer fully",
                "Cut the cap from the story",
              ],
              right: 1,
              why: "A response is new information. If the change orders are real, your story must reflect them. Ask for the documents, then follow the facts.",
            },
            {
              do: "Check the draft for overclaims",
              ask: "Your draft says “The director stole $112,000.” Which rewrite does the record support?",
              replies: [
                "“Records show the city paid $112,000 more than the contract's original $300,000 cap.”",
                "“The director pocketed $112,000 meant for parks.”",
                "“A scandal shook the parks department.”",
              ],
              right: 0,
              why: "The records show payment above the cap. They do not show who benefited or why. Write what the documents prove and attribute it.",
            },
          ],
          record: "In your own words: what did the draft claim that the records could not prove?",
          after: "Precision protects your subject, your reader and you. “Records show” is a strong sentence. “Stole” needs a court.",
        },
      },
      {
        say: "Writing the hard story takes discipline. Put the finding up top in plain words, attribute it to documents, and show your method.",
        board: {
          title: "Writing it",
          lines: [
            "Lead with the finding, precisely, and what it means",
            "Attribute to records: “records show”, “the register shows”",
            "Avoid loaded words: stole, corrupt, scheme, unless proven",
            "Include the response, in their words, fully",
            "A short note on your method: records, dates, limits",
          ],
        },
      },
      { say: "Show your work. Link the documents when you can, say how you got the data, and say what you could not find. Readers trust what they can check." },
      {
        code: {
          title: "State the finding and the response",
          kind: "write",
          prompt: "Facts: the payment register shows the city paid Greenline Lawn $412,000 on a contract capped at $300,000. Parks director Pat Moreno said change orders raised the cap but has not provided them. Write two sentences: the finding, attributed to the records, then Moreno's response.",
          starter: "Pat Moreno stole $112,000 from the city.",
          tests: [
            { name: "Two sentences", sentences: [2, 2] },
            { name: "Attributes the finding to the records or the register", uses: "\\b(records|register)\\b", flags: "i" },
            { name: "Gives both amounts", uses: "\\$412,000[\\s\\S]*\\$300,000|\\$300,000[\\s\\S]*\\$412,000" },
            { name: "Reports Moreno's response", uses: "Moreno (said|says|told|has not|did not|declined)" },
            { name: "Mentions the change orders", uses: "change orders", flags: "i" },
            { name: "No loaded words", lacks: "\\b(stole|stolen|corrupt|crook|fraud|illegal|scheme|scandal)\\b", flags: "i" },
            { name: "25 to 80 words", words: [25, 80] },
          ],
          hints: [
            "Sentence one: “The city's payment register shows it paid Greenline Lawn $412,000 on a contract capped at $300,000.”",
            "Sentence two: Moreno's answer, with her name first: “Moreno said change orders raised the cap, but she has not provided them.”",
          ],
          solution: "The city's payment register shows it paid Greenline Lawn $412,000 on a contract capped at $300,000. Moreno said change orders raised the cap, but she has not provided them.",
          review: "The finding should be attributed to records and give both amounts. The response should be reported plainly with Moreno's name and the change orders. No loaded words like stole or scheme.",
          after: "That says exactly what you know, what she says, and what is not yet shown. It is hard to attack and fair to everyone.",
        },
      },
      { say: "Before it runs, a lawyer or senior editor should read it. Keep your notes, documents and call logs. If challenged, your file is your defense." },
      { say: "And if you get it wrong, correct it at once, openly, with a note readers cannot miss. A fast, plain correction builds more trust than it costs." },
      {
        check: {
          ask: "After publication, you learn the register contained a typing error and the overpayment was $12,000 less. What do you do?",
          replies: [
            "Say nothing. Few have noticed",
            "Quietly change the number in the story",
            "Correct the story, note the correction visibly, and tell the people named",
          ],
          right: 2,
          why: "A visible correction keeps trust. A quiet change hides the error, and silence leaves a false fact in the world.",
        },
      },
      {
        explain: {
          ask: "In your own words: why is “independent” the key word in “two independent sources”?",
          look: ["same", "original", "repeat", "source"],
          model: "Two sources that got the fact from the same place are really one. Independent sources reached the fact separately, like a record and a person who saw the events, so they truly confirm each other.",
        },
      },
      { pause: PAUSE },
      { say: "Hard stories change things only if they hold up. Verify, be fair, write precisely, and show your work. That is the whole craft." },
    ],
    recap: [
      "Verify key facts with the original document and two independent sources. Repetition is not confirmation.",
      "Authenticate documents: who made them, when, and where they came from. Note what you could not confirm.",
      "Give subjects a specific, early and fair chance to reply, with a deadline, and report their answer fully.",
      "Write what the records show, attributed and precise, show your method, get a legal read, and correct errors openly.",
    ],
    words: [
      { term: "independent source", means: "a source that learned a fact separately from another, not by repeating it" },
      { term: "right of reply", means: "the chance for a person or group to answer before publication" },
      { term: "attribution", means: "saying where a fact came from, such as “records show”" },
      { term: "loaded word", means: "a word that makes a judgment, like “stole,” before it is proven" },
      { term: "method note", means: "a short explanation of how the reporting was done and its limits" },
      { term: "correction", means: "a clear published fix of an error, with what was wrong" },
    ],
    homework: {
      deed: "Verify a claim and draft a fair right-of-reply message",
      how: "Pick a surprising claim from social media or the news. Trace it to the original source and list who else confirms it independently. Then write a right-of-reply email to the person or group involved: state the claim, ask two specific questions and set a deadline. 25 minutes.",
    },
  },
];

export const EXAM = [
  {
    ask: "An anonymous email says a city contract was overpaid by $112,000. How should you treat this on day one?",
    replies: [
      "As a lead to test against records",
      "As confirmed, since it has exact numbers",
      "As unusable, since it is anonymous",
      "As ready to publish with a denial from the city",
    ],
    right: 0,
    why: "A tip is a lead. It needs a record to confirm it. Exact numbers do not prove anything, and anonymous tips can still point you to real documents.",
  },
  {
    ask: "In a reporter's ledger, where does a claim someone told you but you have not checked belong?",
    replies: [
      "KNOW",
      "TOLD",
      "NEED",
      "Nowhere: leave it out of the ledger",
    ],
    right: 1,
    why: "It was said by a person and is not yet confirmed. NEED holds the records that would settle it, and KNOW only what a document has shown.",
  },
  {
    ask: "In an investigation, who should be interviewed last?",
    replies: [
      "The expert who explains the documents",
      "The neighbors who were affected",
      "The subject of the story, after you have documents",
      "The person who gave you the tip",
    ],
    right: 2,
    why: "Speak to the subject once you have documents and can ask specific questions. Do not skip them: they must get a fair chance to respond.",
  },
  {
    ask: "Which of these is covered by the federal Freedom of Information Act?",
    replies: [
      "Records of Congress",
      "A county sheriff's records",
      "The records of federal courts",
      "Records of a federal executive agency",
    ],
    right: 3,
    why: "FOIA covers executive branch agencies. Congress and the federal courts are not covered, and county and city records fall under state law.",
  },
  {
    ask: "Which request is most likely to bring you the records you want?",
    replies: [
      "“Why did the school district spend so much on buses?”",
      "“All bus company invoices and payments, Aug. 1 last year to today, as a spreadsheet”",
      "“Everything about school transport”",
      "“Tell me everything the district knows about the bus company”",
    ],
    right: 1,
    why: "It names the records, the dates and the format. The others ask for answers or are too wide, which delays or defeats the request.",
  },
  {
    ask: "An agency estimates a $240 fee for paper copies of records you could receive in electronic form. What is a good response?",
    replies: [
      "Pay at once",
      "Give up the request",
      "File a lawsuit the same day",
      "Ask for electronic copies and a fee waiver",
    ],
    right: 3,
    why: "Electronic copies usually cost little or nothing, and a news request can ask for a waiver. Always ask before paying.",
  },
  {
    ask: "A spreadsheet lists payments to “Greenline Lawn,” “Greenline Lawn LLC” and “Greenline Lawn Co.” What do you do first?",
    replies: [
      "Total each spelling separately and compare them",
      "Delete the odd spellings",
      "Make a copy, then standardize the names so one vendor is one name",
      "Publish the largest total",
    ],
    right: 2,
    why: "Totals will be wrong until the names match. Work on a copy and log your change, so you can show what the agency sent.",
  },
  {
    ask: "A vendor's payments last year were $200,000 and this year are $250,000. What is the percent increase?",
    replies: [
      "20%",
      "50%",
      "125%",
      "25%",
    ],
    right: 3,
    why: "(250,000 − 200,000) ÷ 200,000 = 0.25, so 25%. Dividing by the new number would wrongly give 20%.",
  },
  {
    ask: "You find eight purchases from one vendor just under a $10,000 approval limit. What does it mean?",
    replies: [
      "It proves wrongdoing",
      "It is nothing, so ignore it",
      "It is a pattern worth asking about, not proof",
      "It proves the limit is too high",
    ],
    right: 2,
    why: "Such a pattern is a flag. There may be an ordinary explanation. Ask the people involved before you decide what it means.",
  },
  {
    ask: "Three news sites report a figure. All three cite one press release. How many independent sources support the figure?",
    replies: [
      "One",
      "Two",
      "Three",
      "None",
    ],
    right: 0,
    why: "All three came from the same release, so they are one source repeated. Go to the original document or find someone who knows it separately.",
  },
];
