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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: "jour302-5",
    title: "Practice: a records request that survives pushback",
    minutes: 13,
    goals: [
      "Narrow an overbroad request without losing the records you need",
      "Work out what a fee estimate really costs, and cut it",
      "Answer a reply letter with a clear, polite follow-up",
    ],
    steps: [
      {
        say: "Welcome to unit two. Unit one gave you the tools. Now we practice on harder cases. The parks department has answered, and the answer is trouble.",
        board: {
          title: "JOUR 302 · Lesson 5: Surviving pushback",
          lines: [
            "Agencies push back: too broad, too costly, too slow",
            "Narrow it, do not abandon it",
            "Do the fee math before you pay or argue",
            "Every reply gets a written answer from you",
          ],
        },
      },
      { say: "Here is the letter. The department calls your five-year request “overbroad and unduly burdensome.” It quotes 40 hours of staff time." },
      { say: "That is a common move. Sometimes it is fair, because a request really is huge. Sometimes it is a way to slow you down. Either way, you answer it." },
      {
        say: "The fix is to narrow by what matters: dates, vendor, office and kind of record. You keep your target and shrink the haystack.",
        board: {
          title: "Ways to narrow",
          lines: [
            "Dates: five years down to the contract's term",
            "Vendor: only Greenline Lawn, under every spelling",
            "Record type: invoices and payments, not all emails",
            "Format: electronic files, so no paper to pull",
            "Offer to do it in two rounds if that helps",
          ],
        },
      },
      {
        check: {
          ask: "The agency calls your request overbroad. What is the best first reply?",
          replies: [
            "Offer a narrower scope that still covers the contract and invoices",
            "Repeat the same request in capital letters",
            "Drop it and look for another story",
          ],
          right: 0,
          why: "Narrowing keeps the records that test your claim and removes the burden the agency cites. Repeating the request does not solve their problem, and quitting solves yours too soon.",
        },
      },
      { say: "Next, the money. An estimate is a number you can check. Ask how it was built: hours, hourly rate, pages and price per page." },
      {
        say: "Here is the math. Search time is hours times the rate. Copy cost is pages times the price. Electronic files often cost nothing to copy.",
        board: {
          title: "Reading a fee estimate",
          lines: [
            "Search cost = hours × hourly rate",
            "Copy cost = pages × price per page",
            "Electronic copies: often no page charge",
            "Narrower dates usually mean fewer hours",
            "Ask for the estimate in writing, line by line",
          ],
        },
      },
      {
        solve: {
          title: "A narrower request, a smaller bill",
          prompt: "The agency says five years of records (60 months) will take 40 hours of staff time at $25 an hour. You narrow to 15 months. Assume the search time shrinks in proportion. What is the new search fee in dollars?",
          answer: 250,
          unit: "dollars",
          accept: ["$250", "250.00"],
          hints: [
            "First find what share of the original period you are asking for: 15 out of 60 months.",
            "15 ÷ 60 = one quarter, so the hours are one quarter of 40. Then multiply by $25.",
          ],
          solution: "15 ÷ 60 = 0.25 of the original period. 0.25 × 40 hours = 10 hours. 10 hours × $25 = $250.",
          after: "From $1,000 to $250 with one sentence. Many requests get cheaper just by being specific.",
        },
      },
      { say: "Also ask for a fee waiver or reduction. Many laws allow one when the public benefits. Say who you are, why the public cares and how you will share it." },
      {
        check: {
          ask: "The agency would charge $0.10 a page for paper copies of 150 pages. What is the cheapest sensible fix?",
          replies: [
            "Pay it, since $15 is small and the clerk is busy",
            "Ask for the same records as electronic files",
            "Ask for fewer pages by skipping the contract",
          ],
          right: 1,
          why: "Electronic copies remove the page fee and are easier to analyze. The contract is the record you cannot skip. Small fees are fine, but a better format is better and free.",
        },
      },
      { say: "A second pushback is silence. Check your log. If the deadline passed, send a polite follow-up that cites your request date and asks for a status." },
      {
        say: "Reply letters tend to arrive as one of four kinds. Learn to name the kind, and the answer almost writes itself.",
        board: {
          title: "Four kinds of reply",
          lines: [
            "Too broad: narrow by date, vendor or record type",
            "Too costly: ask for the math, then narrow or waive",
            "Silence: cite the date and ask for a status",
            "No records: ask what was searched, and under what name",
          ],
        },
      },
      { say: "A third is “no responsive records.” If you know a record must exist, say so. Ask what the agency searched, and by what name the record is kept." },
      { say: "Tone counts. You may need this clerk's help again next month, and a polite, plain message is more likely to get a fast yes." },
      { say: "Keep every message in writing, in one thread, with dates. You are building a record of your own, and an appeal or a story may rely on it." },
      {
        code: {
          title: "A follow-up that narrows",
          kind: "write",
          prompt: "Write a short reply to the parks department. Thank them, narrow your request to Greenline Lawn invoices and payments from January 1 of last year to today, ask for electronic copies, and ask for a fee estimate in writing.",
          starter: "Your estimate is too high, so I want everything anyway.",
          tests: [
            { name: "Names the vendor, Greenline Lawn", uses: "Greenline", flags: "i" },
            { name: "Asks for invoices and payments", uses: "invoice", flags: "i" },
            { name: "Gives the start date (January 1)", uses: "January 1|Jan\\. 1|1 January", flags: "i" },
            { name: "Asks for electronic copies", uses: "electronic|spreadsheet|CSV|digital", flags: "i" },
            { name: "Asks for a written fee estimate", uses: "estimate", flags: "i" },
            { name: "Thanks them", uses: "thank", flags: "i" },
            { name: "No threats or insults", lacks: "\\bsue\\b|lawsuit|incompeten|cover[- ]?up|lazy", flags: "i" },
            { name: "45 to 130 words", words: [45, 130] },
          ],
          hints: [
            "Open by thanking them for the reply, then say plainly what you now ask for.",
            "Name the vendor, the kind of record, the date range and the format. End by asking for the fee estimate in writing.",
          ],
          solution: "Thank you for your reply. To reduce the burden, I am narrowing my request to all invoices and payment records for Greenline Lawn, under any spelling of the name, from January 1 of last year to today. Please send them as electronic files, such as a spreadsheet or CSV. If any fee applies, please send an estimate in writing before you begin. I am glad to talk by phone if that helps.",
          review: "A good reply is polite and specific: it thanks the agency, narrows by vendor, record type and dates, asks for electronic copies and asks for a written fee estimate. No threats.",
          after: "Polite, specific and narrow. That is the kind of letter a clerk can actually say yes to.",
        },
      },
      {
        note: {
          prompt: "Write the three things you can change in a request that an agency calls too broad.",
          example: "Dates, vendor or office, and kind of record. Also the format.",
        },
      },
      { pause: "Any questions so far? Ask me anything. Hold V to talk, or type it." },
      { say: "Pushback is part of the process, not a verdict. Stay specific, stay polite and keep it all in writing." },
    ],
    recap: [
      "When an agency says too broad, narrow by dates, vendor, office and record type. Keep the records that test your claim.",
      "Check a fee estimate: hours × rate plus pages × price. Narrower scope and electronic copies cut both.",
      "Answer every reply in writing, in one thread, with dates. Follow up on silence and ask what was searched.",
      "Be polite and specific. A clerk can say yes to a clear request.",
    ],
    words: [
      { term: "overbroad", means: "so wide that an agency says it cannot reasonably search for it" },
      { term: "narrowing", means: "shrinking a request by date, vendor, office or record type" },
      { term: "fee waiver", means: "a request to reduce or drop fees because the public benefits" },
      { term: "responsive records", means: "the records that match what a request asks for" },
      { term: "follow-up", means: "a polite message asking for a status after a deadline" },
    ],
    homework: {
      deed: "Practice narrowing: rewrite a broad request three ways",
      how: "Pick a public body in your town, like the school district or the city. 1) Write a broad request in one sentence, such as all spending on contracts. 2) Rewrite it narrowed by dates. 3) Rewrite it narrowed by vendor or office and with the format named. 4) Do the fee math for each if the clerk quoted 40 hours at $25. Save all three versions on one page. 25 minutes.",
      link: "https://www.foia.gov/",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: "jour302-6",
    title: "Practice: cleaning a messy file and checking your math",
    minutes: 14,
    goals: [
      "Standardize names and fix number types before you total anything",
      "Treat a possible duplicate as a question for the agency",
      "Check a result a second way before you trust it",
    ],
    steps: [
      {
        say: "The payment file came back from the parks department, and it is messy, like most real data. Today we clean it, then we check our own math.",
        board: {
          title: "JOUR 302 · Lesson 6: Clean, then check",
          lines: [
            "Real files have variant names and text numbers",
            "Keep the original, log every change",
            "A duplicate might be a mistake or a real second payment",
            "Check each total a second way",
          ],
        },
      },
      { say: "Remember the first rule from unit one: work on a copy. Rename the original “raw” and never touch it. Everything you change, you change in the copy." },
      { say: "Why so strict? Because the raw file is your proof of what the agency sent. If your copy goes wrong, you start again from it." },
      {
        say: "Look at what you usually find. The same vendor under several spellings. Amounts stored as text. Blank rows. Dates in different formats.",
        board: {
          title: "Typical mess",
          lines: [
            "Names: Greenline Lawn / GREENLINE LAWN LLC / Greenline Lawn Co.",
            "Amounts typed as text, like “$18,400”, will not sum",
            "Dates as text will not sort in order",
            "Blank rows and stray spaces break filters",
            "Same invoice number listed twice",
          ],
        },
      },
      { say: "In a spreadsheet, a few moves fix most of it: TRIM removes stray spaces, find and replace fixes names, and a number format turns text into numbers." },
      {
        check: {
          ask: "You add up a column of amounts and the total is 0, though you see numbers. What is the likely cause?",
          replies: [
            "The numbers are stored as text, so the sum ignores them",
            "The agency hid the real amounts",
            "The spreadsheet is broken and you need a new one",
          ],
          right: 0,
          why: "Text that looks like numbers is not counted by a sum. Convert the column to numbers, then total again. It is a formatting problem, not a conspiracy.",
        },
      },
      { say: "Now the careful part: never “fix” by guessing. If two names might be different companies, check before you merge them." },
      {
        say: "Here is the order Elise follows with every file. The same order each time means you never skip a step on a deadline.",
        board: {
          title: "Elise's cleaning order",
          lines: [
            "1. Copy the raw file and name it raw",
            "2. Trim spaces, then fix names and dates",
            "3. Turn text into numbers, then look for duplicates",
            "4. Total each key figure two different ways",
            "5. Log every change on a second tab",
          ],
        },
      },
      { say: "Keep a cleaning log: a short list of each change and why. Elise keeps hers on a second tab. If someone challenges your total, the log is your defense." },
      {
        lab: {
          title: "Cleaning the Greenline file",
          at: 2,
          intro: "Come to the data wall. Elise has the parks file open: payments to Greenline Lawn, under three spellings, with one odd repeat. Let's clean it.",
          steps: [
            {
              do: "Look at the vendor column",
              see: "You see “Greenline Lawn,” “GREENLINE LAWN LLC” and “Greenline Lawn Co.” All three use the same street address and vendor number 5521.",
            },
            {
              do: "Decide what to do with the names",
              ask: "What is the safest way to treat the three spellings?",
              replies: [
                "Merge them, noting the shared address and vendor number in your log",
                "Leave them apart, so no payment is missed",
                "Delete the two longer ones",
              ],
              right: 0,
              why: "A shared address and vendor number are good evidence of one vendor. Merge them and note why. Leaving them apart splits the total, and deleting loses payments.",
            },
            {
              do: "Convert the amount column to numbers",
              see: "After you strip the dollar signs and commas, the six rows add up to $156,900. Invoice 4471 for $24,600 appears twice, with the same date.",
            },
            {
              do: "Decide about invoice 4471",
              ask: "Invoice 4471 appears twice. What do you do?",
              replies: [
                "Count both: more payments make a bigger story",
                "Remove one in your copy, then ask the finance office if it was paid twice",
                "Delete it from both columns and say nothing",
              ],
              right: 1,
              why: "It may be an export glitch or a real double payment. Do not assume either. Mark it, total both ways and ask the agency. Never boost a story by double counting.",
            },
            {
              do: "Total the unique invoices",
              ask: "With 4471 counted once, what is the total?",
              replies: ["$156,900", "$132,300", "$106,000"],
              right: 1,
              why: "$156,900 minus the second $24,600 is $132,300. Keep both totals in your notes until the agency answers.",
            },
          ],
          record: "In your own words: why did we ask the agency about invoice 4471 instead of just deleting it?",
          after: "Clean carefully and say what you did. The cleaning log is part of the story's proof.",
        },
      },
      { say: "Notice what the lab did. It never guessed, and it never hid the odd row. It kept both totals visible until the agency could answer." },
      { say: "Now, checking. Every important number gets a second path to the same answer: a different formula, a by-hand check or a total from another document." },
      {
        say: "Percent change is the number readers repeat, so get it right. Subtract old from new, divide by the old, and multiply by 100. Round at the end.",
        board: {
          title: "Check your math",
          lines: [
            "Percent change = (new − old) ÷ old × 100",
            "Check the sum a second way, such as a pivot table",
            "Spot-check five rows against the raw file",
            "Say which year or period, and the source file",
          ],
        },
      },
      {
        solve: {
          title: "How much did payments grow?",
          prompt: "Last fiscal year the city paid Greenline Lawn $96,000. This year, with the duplicate removed, it paid $132,300. What was the percent increase? Round to one decimal place.",
          answer: 37.8,
          tolerance: 0.1,
          unit: "%",
          accept: ["37.8%", "37.8 percent"],
          hints: [
            "Subtract the old figure from the new one: 132,300 − 96,000.",
            "Divide that difference by the OLD figure, 96,000, then multiply by 100.",
          ],
          solution: "132,300 − 96,000 = 36,300. 36,300 ÷ 96,000 = 0.378125. × 100 = 37.8%.",
          after: "Divide by the old number, always. Dividing by the new one is the most common slip.",
        },
      },
      {
        check: {
          ask: "Your pivot table total for Greenline is $132,300. Your hand check of the five unique invoices gives $131,300. What now?",
          replies: [
            "Publish the higher one, since it is more newsworthy",
            "Average the two numbers",
            "Find the difference before you publish either",
          ],
          right: 2,
          why: "Two methods that disagree mean an error somewhere, a missed digit or a bad row. Find it. Here, adding the five again shows the true total is $132,300.",
        },
      },
      {
        note: {
          prompt: "Write your own cleaning checklist: the first four things you will do to any file you receive.",
          example: "Copy the raw file. Fix names. Convert text to numbers. Look for duplicates. Log it.",
        },
      },
      { pause: "Any questions so far? Ask me anything. Hold V to talk, or type it." },
      { say: "Clean slowly, log every change and check each number two ways. Careless data work is how good reporters make bad corrections." },
    ],
    recap: [
      "Copy the raw file, then standardize names, fix text-as-numbers and remove blank rows. Log every change.",
      "A possible duplicate is a question for the agency. Keep both totals until you know.",
      "Percent change is (new − old) ÷ old × 100. Divide by the old figure.",
      "Check every key number a second way. If two methods disagree, find the error before you publish.",
    ],
    words: [
      { term: "cleaning log", means: "a list of each change made to a data file, and why" },
      { term: "duplicate", means: "a row that repeats another, by mistake or by a real second event" },
      { term: "text vs number", means: "a figure stored as text will not add or sort like a number" },
      { term: "raw file", means: "the original data exactly as the agency sent it, never edited" },
      { term: "spot-check", means: "checking a few rows by hand against the source" },
    ],
    homework: {
      deed: "Clean a small public file and keep a cleaning log",
      how: "Download a small public spreadsheet, like a city's list of vendors or restaurant inspections. 1) Save the original and rename it raw. 2) Work on a copy. 3) Fix at least three problems, such as variant names, text numbers or blank rows. 4) On a second tab, log each change and why. 5) Total one column two different ways. 30 minutes.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: "jour302-7",
    title: "Practice: reading a contract against the payments",
    minutes: 14,
    goals: [
      "Find the key terms of a contract: cap, term, scope and changes",
      "Compare what a contract allowed with what was paid",
      "Tell invoiced from paid, and one fiscal year from another",
    ],
    steps: [
      {
        say: "Two documents decide the parks story: the contract, which says what was allowed, and the payments, which show what happened. Side by side.",
        board: {
          title: "JOUR 302 · Lesson 7: Contract vs payments",
          lines: [
            "The contract: what was allowed",
            "The payments: what was actually paid",
            "Read the cap, the term, the scope and the changes",
            "Invoiced, approved and paid are different dates",
          ],
        },
      },
      { say: "Contracts are long, but a reporter reads them in layers. Start with the first page and the signatures, then find four things." },
      {
        say: "The cap is the most the city may pay, often written “not to exceed.” The term is how long it lasts. The scope is what work is covered.",
        board: {
          title: "Four things to find",
          lines: [
            "Cap: “not to exceed $300,000”",
            "Term: start date and end date, plus any renewal",
            "Scope: what work, where, how often",
            "Changes: amendments or change orders, and who signed",
          ],
        },
      },
      { say: "Changes matter most here. A change order is a signed paper that adds or removes work, often with money. It can raise a cap, if approved." },
      {
        check: {
          ask: "A contract says “not to exceed $300,000.” A signed change order adds $45,000. What is the cap now, if the change order was properly approved?",
          replies: [
            "$300,000, since the original cap never changes",
            "$345,000, the original plus the approved change",
            "$45,000, since the new document replaces the old one",
          ],
          right: 1,
          why: "An approved change order adds to the contract. The new limit is $345,000. Whether it was approved the right way is a separate question you check in the record.",
        },
      },
      { say: "Many contracts are posted online in council packets or a purchasing page. If not, they are a classic records request, as you learned in lesson two." },
      { say: "So the tip’s claim, paid $412,000 on a $300,000 contract, cannot be judged by those two numbers alone. You need the contract plus every change order." },
      {
        lab: {
          title: "Reading the Greenline contract",
          at: 0,
          intro: "Come to the demonstration table. The city produced Greenline's contract and two change orders. Let's read them like a reporter.",
          steps: [
            {
              do: "Find the cap on page one",
              see: "Section 3 reads: “Total compensation shall not exceed $300,000 over the term.” The term runs from March 1 of last year to the end of this fiscal year.",
            },
            {
              do: "Read the change orders",
              see: "Change Order 1 adds $45,000 for two new parks. It cites a council vote and is signed by the director and the council clerk. Change Order 2 adds $38,000 for storm cleanup, signed by the director.",
            },
            {
              do: "Add up what was authorized",
              ask: "What is the most the city had authorized in all?",
              replies: ["$383,000", "$345,000", "$412,000"],
              right: 0,
              why: "$300,000 plus $45,000 plus $38,000 is $383,000. The $412,000 figure is what the tip says was paid, not what was allowed.",
            },
            {
              do: "Compare it with what was paid",
              ask: "The payment records show $412,000. What does the record show?",
              replies: [
                "That $29,000 was paid beyond anything the documents authorized",
                "That the director stole $29,000",
                "That everything was legal, since change orders exist",
              ],
              right: 0,
              why: "$412,000 minus $383,000 is $29,000 with no document behind it, so far. That is a finding about records. Why it happened is a question for the agency.",
            },
            {
              do: "Check how Change Order 2 was approved",
              see: "City rules in the file say changes over $30,000 need council approval. Change Order 2 is $38,000 and has only the director's signature.",
            },
          ],
          record: "In your own words: what is the difference between “the documents do not explain $29,000” and “someone took $29,000”?",
          after: "A gap in the paperwork is a lead, not an accusation. If Change Order 2 fails the vote rule, the gap is $67,000. Ask the agency.",
        },
      },
      {
        solve: {
          title: "What the paper does not cover",
          prompt: "A contract caps pay at $300,000. Two change orders add $45,000 and $38,000. The city actually paid $412,000. How many dollars of the payments are not covered by the contract and those two change orders?",
          answer: 29000,
          unit: "dollars",
          accept: ["$29,000", "29000"],
          hints: [
            "First add the cap and the two change orders to find the total authorized.",
            "Then subtract that total from the amount paid.",
          ],
          solution: "Authorized: 300,000 + 45,000 + 38,000 = 383,000. Paid 412,000 − 383,000 = $29,000 not covered.",
          after: "That number goes in your ledger under KNOW, with the documents beside it.",
        },
      },
      { say: "Notice the last step of the lab. A signature alone is not approval if the city's own rule asks for a council vote. Check the rule, then the record." },
      { say: "Now three traps. First, invoiced is not paid. An invoice is a bill. A payment is money sent. Use the payment date for “paid.”" },
      {
        say: "Here is the comparison you will write in your ledger. Put the three numbers side by side, with the document behind each.",
        board: {
          title: "The comparison table",
          lines: [
            "Cap in the contract: $300,000 (Section 3)",
            "Change orders: +$45,000 and +$38,000",
            "Authorized on paper: $383,000",
            "Paid, per the payment records: $412,000",
            "Not covered by any document so far: $29,000",
          ],
        },
      },
      { say: "Second, fiscal years. Many cities run their budget year from July 1 to June 30. A payment in August falls in a later fiscal year than one in May." },
      {
        say: "Third, the scope. A payment for work outside the scope, like a mowing contract used to build a fence, is its own question.",
        board: {
          title: "Three traps",
          lines: [
            "Invoice date is not payment date",
            "Fiscal year is not calendar year",
            "Work outside the scope is its own question",
            "Cap total vs paid total: use all the changes",
          ],
        },
      },
      {
        check: {
          ask: "A report says “paid in fiscal year 2 a total of $190,000.” Your sheet adds calendar-year payments. What is the likely problem?",
          replies: [
            "You compared periods that do not match, a calendar year and a fiscal year",
            "Spreadsheets cannot add years",
            "The agency lied about the total",
          ],
          right: 0,
          why: "A fiscal year may run July to June. Compare like with like by using the same dates the agency used, or say which dates yours cover.",
        },
      },
      {
        explain: {
          ask: "In your own words: why can you not judge the tip by comparing two numbers, $412,000 and $300,000?",
          look: ["change order", "authorized", "contract", "approved"],
          model: "The $300,000 is the original cap, but change orders can legally add money. I must add every approved change to find what was authorized, then compare that with what was paid.",
        },
      },
      { pause: "Any questions so far? Ask me anything. Hold V to talk, or type it." },
      { say: "Before we finish, a word on timing. Keep a dated copy of each document you rely on, in case the city later changes a web page." },
      { say: "Read the contract before you read the headlines about it. The paper usually has a more careful answer than the rumor." },
    ],
    recap: [
      "In a contract find the cap, the term, the scope and every change order, and who signed each.",
      "Authorized = original cap plus approved changes. Compare that with what was actually paid.",
      "A gap between the papers is a lead, not a verdict. Ask the agency before you say why.",
      "Watch for traps: invoice vs payment date, fiscal vs calendar year, and work outside the scope.",
    ],
    words: [
      { term: "not to exceed", means: "a contract phrase that sets the most that may be paid" },
      { term: "change order", means: "a signed change to a contract's work, price or time" },
      { term: "scope", means: "the work a contract covers" },
      { term: "fiscal year", means: "a government's budget year, which may not match the calendar" },
      { term: "invoice", means: "a bill from a vendor, not the same as a payment" },
      { term: "authorized", means: "approved in advance, by a contract or a vote" },
    ],
    homework: {
      deed: "Read a real public contract and fill in its four key terms",
      how: "Find a real contract on your city, county or school district website, often in meeting packets or a purchasing page. 1) Save the link. 2) Write down the cap, the term, the scope and any amendments. 3) Note who signed. 4) Write two questions the contract raises that a record or a person could answer. One page. 30 minutes.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: "jour302-8",
    title: "Practice: the call with the documents in hand",
    minutes: 13,
    goals: [
      "Ask specific, document-based questions that invite a real answer",
      "Record a call properly, with consent, and quote accurately",
      "Handle “no comment” and a vague answer without losing your cool",
    ],
    steps: [
      {
        say: "You have the contract, the payments and a $29,000 gap. Now you call the finance office. You learned interviewing in JOUR 201. This is that with paper.",
        board: {
          title: "JOUR 302 · Lesson 8: The call with documents",
          lines: [
            "Documents first, then the call",
            "Ask about the paper, not about motives",
            "Record only with consent",
            "Check names, titles and quotes afterward",
          ],
        },
      },
      { say: "Start by deciding what you need from this person. Not a confession. You need an explanation, the document that covers the gap, or a new document." },
      {
        say: "The best questions point at a page. “Change Order 2 is $38,000 and has one signature. Can you tell me how it was approved?” is specific and fair.",
        board: {
          title: "Good questions vs weak ones",
          lines: [
            "Weak: “Why did you waste our money?”",
            "Weak: “Is there a problem with this contract?”",
            "Strong: “Which document covers the $29,000 above the cap?”",
            "Strong: “Who approved Change Order 2, and when?”",
          ],
        },
      },
      {
        check: {
          ask: "Which question is the best opening for the finance officer?",
          replies: [
            "Why did you let the director overspend?",
            "Payments to Greenline total $412,000. Which documents authorize the amount above $383,000?",
            "Do you think the contract was fair?",
          ],
          right: 1,
          why: "It states two numbers and asks about a document. The first accuses, and the third invites an opinion. A specific question gets a specific answer or an honest “I don't know.”",
        },
      },
      { say: "Next, recording. In the U.S., some states let one person on a call record it, and others need everyone’s consent. Check yours, and ask on tape." },
      {
        say: "Prepare a one-page call sheet. It keeps you calm and keeps you from forgetting the one question that mattered.",
        board: {
          title: "The call sheet",
          lines: [
            "Goal: an explanation or the document that covers the gap",
            "Three questions, each pointing at a page or number",
            "The consent sentence, word for word",
            "Documents open in front of you",
            "A close: spelling, title, who else to call",
          ],
        },
      },
      { say: "Say it at the start: “Do you mind if I record this so I get your words right?” Then wait for a yes. A recorded yes protects both of you." },
      {
        lab: {
          title: "Recording the call",
          at: 1,
          intro: "Step into the microphone booth with Kofi. He plays the finance officer. We will run the call and handle each moment as it comes.",
          steps: [
            {
              do: "Set up the microphone",
              see: "Kofi checks the level. “Hand's width from your mouth,” he says. “And a quiet room, so your voice and hers are both clear.”",
            },
            {
              do: "Open the call",
              ask: "What do you say first?",
              replies: [
                "State who you are, why you are calling, and ask if you may record",
                "Start recording quietly, to avoid making her nervous",
                "Begin with your hardest question",
              ],
              right: 0,
              why: "Say who you are and what the call is for, and get consent on tape. Secret recording can be illegal in some states and always damages trust.",
            },
            {
              do: "Ask about the $29,000",
              see: "She says: “I'd have to look at that. I know the director signed off on the storm cleanup. I can't speak for the council.”",
            },
            {
              do: "Follow up on the vague answer",
              ask: "She says she “thinks” it was approved. What do you ask?",
              replies: [
                "“Is there a document that shows the approval, and could you send it?”",
                "“So you admit it was not approved?”",
                "“Thanks, that's all I need.”",
              ],
              right: 0,
              why: "“Thinks” is not a record. Ask for the document. Do not put words in her mouth, and do not accept a guess as proof.",
            },
            {
              do: "End the call",
              see: "You read back her name, title and the key quote. She corrects the spelling of her last name and asks you to send the document request in writing.",
            },
          ],
          record: "In your own words: why read a person's name, title and key quote back to them at the end?",
          after: "A careful end to a call saves a correction later. Always confirm the spelling and the title.",
        },
      },
      { say: "Take notes even while recording. Machines fail, and notes help you find the best moment in the tape quickly afterward." },
      { say: "If a person says “no comment,” do not argue. Ask whether there is someone else who can answer, and when you may call back. Then write that you asked." },
      {
        check: {
          ask: "She says, “No comment on anything about the contract.” What is the best response?",
          replies: [
            "Say you will report that she refused to talk",
            "Ask who else can answer, and send your specific questions in writing",
            "Hang up and publish anyway",
          ],
          right: 1,
          why: "A written list gives a real chance to answer and a record that you tried. Reporting “declined to comment” is fine later, but only after a fair effort.",
        },
      },
      {
        say: "Here is how to handle the moments that rattle people. Each has a simple, honest answer you can use without a fight.",
        board: {
          title: "Hard moments on a call",
          lines: [
            "Vague answer: “Is there a document for that?”",
            "“No comment”: ask who else can answer; send questions in writing",
            "“Off the record”: agree only before they say it",
            "Angry: stay calm, restate the question, offer a callback",
          ],
        },
      },
      { say: "When you write the quote, use her exact words, and keep the context. Trimming a quote to change its meaning is the quickest way to lose trust." },
      {
        code: {
          title: "Three questions with paper",
          kind: "write",
          prompt: "Write three questions for the parks finance officer about the $29,000 gap. Put each on its own line, end each with a question mark, and have each point to a document or a number.",
          starter: "Why is the parks department so corrupt?",
          tests: [
            { name: "Three questions, each ending with a question mark", count: "\\?", min: 3, max: 6 },
            { name: "Mentions the contract or a change order", uses: "contract|change order", flags: "i" },
            { name: "Mentions a dollar amount", uses: "\\$\\s?\\d", flags: "i" },
            { name: "Asks about approval or authorization", uses: "approv|authoriz|signed", flags: "i" },
            { name: "No loaded words", lacks: "steal|stole|corrupt|crook|scam|fraud|waste", flags: "i" },
            { name: "Each question on its own line", count: "^.+\\?\\s*$", min: 3, flags: "m" },
            { name: "30 to 110 words", words: [30, 110] },
          ],
          hints: [
            "Point at a page: the change order, the signature or the dollar amount.",
            "Try: “Who approved Change Order 2 for $38,000?” Then ask for the document and for the $29,000 above the authorized total.",
          ],
          solution: "Who approved Change Order 2 for $38,000, and on what date?\nWhich document authorizes the payments above the $383,000 total of the contract and change orders?\nCould you send the council vote or other approval for the $29,000 difference?",
          review: "Good questions are specific, name a document or dollar figure, ask about approval, avoid loaded words and each stand on their own line.",
          after: "Those are questions a fair person can answer, and a fair story can quote.",
        },
      },
      {
        note: {
          prompt: "Write the sentence you will say at the start of every recorded call.",
          example: "Hi, I'm ___ with ___. Is it okay if I record this so I get your words right?",
        },
      },
      { pause: "Any questions so far? Ask me anything. Hold V to talk, or type it." },
      { say: "After the call, write up your notes the same day. What you remember today is better than what you remember next week." },
      { say: "Calm and specific wins the call. You do not need to win the argument. You need the document or an honest answer." },
    ],
    recap: [
      "Ask questions that point at a document or a number, not at motives. “Which document authorizes this?”",
      "Record only with consent, stated on tape. Check your state's rule, and ask permission when unsure.",
      "Follow a vague answer with a request for the paper. If told “no comment,” ask who else can answer and offer written questions.",
      "Read back names, titles and key quotes, and quote exactly with the context kept.",
    ],
    words: [
      { term: "on the record", means: "said in a way the reporter may quote with the speaker's name" },
      { term: "consent to record", means: "a clear yes from the person being recorded" },
      { term: "no comment", means: "a refusal to answer, which you may report fairly" },
      { term: "follow-up question", means: "a question that presses for detail on an earlier answer" },
      { term: "read back", means: "repeating a quote to a source to confirm it is right" },
    ],
    homework: {
      deed: "Practice a recorded call with a friend and fix three questions",
      how: "Ask a friend or family member to play an official. 1) Write five questions about a local document, such as a school board agenda, each pointing at a page or number. 2) Ask for consent to record, on tape, using your phone's voice recorder. 3) Run the call for five minutes. 4) Play it back, and mark one question that was weak and rewrite it. Keep the recording and your notes. 30 minutes.",
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: "jour302-9",
    title: "On the job: the records tracker and the status email",
    minutes: 13,
    goals: [
      "Keep a request tracker that shows deadlines and next steps",
      "Count a statutory deadline in business days",
      "Write a status email an editor can act on in one read",
    ],
    steps: [
      {
        say: "Welcome to unit three, where we do the work the way newsrooms do it today. On the job, nobody files one request. A reporter juggles a dozen at once.",
        board: {
          title: "JOUR 302 · Lesson 9: The tracker",
          lines: [
            "A reporter may have ten requests open at once",
            "A tracker keeps dates, status and next steps",
            "Deadlines run in business days, not calendar days",
            "The editor needs a status in one read",
          ],
        },
      },
      { say: "Here is the case. Your editor, Marcus, stops by. “Where are we on the parks records, the school bus ones and the permit ones? I need it by noon.”" },
      { say: "Without a tracker you will dig through your inbox, miss a deadline and sound unsure. With one, you answer in two minutes." },
      {
        say: "A tracker is a plain spreadsheet. One row per request. It works in Excel or Google Sheets, and it needs no special software.",
        board: {
          title: "Columns for a request tracker",
          lines: [
            "Agency, contact and the records asked for",
            "Date filed, and the date the agency says it received it",
            "Legal deadline, with a note on how you counted it",
            "Status: waiting, partial, fee quote, denied, done",
            "Next step, who owns it, and the appeal deadline",
          ],
        },
      },
      { say: "Where do requests go? Federal ones go through FOIA.gov or the agency’s own portal." },
      { say: "State and local ones go to the agency’s records officer, often through an online form." },
      { say: "Some reporters use MuckRock, a nonprofit site that files and tracks requests. It can help, though a local office may prefer a direct email." },
      {
        check: {
          ask: "Why does your tracker record the date the agency RECEIVED the request, not only the date you sent it?",
          replies: [
            "Because the legal clock usually starts when the agency receives it",
            "Because agencies like to be told twice",
            "Because it makes the sheet look thorough",
          ],
          right: 0,
          why: "Deadlines usually run from receipt. Record the date from the agency's acknowledgment, and keep that email, so you can point to it in a follow-up.",
        },
      },
      { say: "Now deadlines. Under federal FOIA the agency has 20 business days to decide. Business days skip weekends and federal holidays." },
      { say: "State clocks differ, so check yours, and write down which rule you used." },
      {
        solve: {
          title: "Count the deadline",
          prompt: "The agency received your request on Monday, March 3. Count 20 business days, with the day after receipt as day 1 and no holidays. On what day of March does day 20 fall? Type the day number.",
          answer: 31,
          unit: "March",
          accept: ["March 31", "Mar 31", "31st"],
          hints: [
            "Count weekdays only. Five business days make one full week, from a Monday to the next Monday.",
            "Day 1 is Tuesday, March 4. Day 5 is Monday, March 10. Each next Monday adds five more days.",
          ],
          solution: "Day 5 is Mon. March 10, day 10 is March 17, day 15 is March 24, and day 20 is Monday, March 31.",
          after: "Put that date in the tracker on day one, and set a reminder for the day before.",
        },
      },
      { say: "Extensions are real: ten more business days in “unusual circumstances.” But the agency must say so in writing. Silence is not an extension." },
      {
        say: "When a deadline passes, you follow up politely. If no real answer comes, you may appeal, and some laws allow a lawsuit.",
        board: {
          title: "After the deadline",
          lines: [
            "Day 21: polite email citing your dates",
            "Ask for a status and a date you can expect records",
            "Note every call and reply in the tracker",
            "Appeals have deadlines: find yours in the letter",
          ],
        },
      },
      {
        check: {
          ask: "The deadline passed yesterday and you have heard nothing. What goes in your tracker, and what do you do?",
          replies: [
            "Mark it dead and move on",
            "Log the date, send a polite follow-up and set the next check date",
            "Send three angry emails today",
          ],
          right: 1,
          why: "A calm follow-up with dates is both polite and useful later. Anger rarely speeds a clerk up, and quitting wastes the work already done.",
        },
      },
      {
        say: "Now your status email. A good one has four parts, and an editor should find the first one in the first line.",
        board: {
          title: "The status email",
          lines: [
            "1. Headline status: what needs action today",
            "2. The decision you need from the editor",
            "3. The dates that matter",
            "4. The next step for each request",
          ],
        },
      },
      {
        lab: {
          title: "The tracker on the data wall",
          at: 2,
          intro: "Come to the data wall. Elise's tracker for three requests is on screen. Marcus wants the status by noon. Let's read it as a reporter would.",
          steps: [
            {
              do: "Read the parks row",
              see: "Parks: filed Feb. 3, received Feb. 4. Partial records came on Feb. 28. The finance office still owes the change orders. Next step: a call on Monday.",
            },
            {
              do: "Read the bus row",
              see: "School district buses: filed Feb. 10, received Feb. 10. Fee quote of $180. The deadline has passed. No reply since the quote.",
            },
            {
              do: "Choose what is most urgent",
              ask: "Which row needs action today?",
              replies: [
                "The bus row: the deadline passed and the fee quote has no answer",
                "The parks row, since it is the biggest story",
                "None, since all have some reply",
              ],
              right: 0,
              why: "A passed deadline and an unanswered fee quote need action now. The parks story is bigger, but its next step is already scheduled.",
            },
            {
              do: "Read the permit row",
              see: "City permits: filed Feb. 17. The agency acknowledged it and says it needs 10 more business days, in writing, citing the size of the file.",
            },
            {
              do: "Decide what to tell the editor",
              ask: "What belongs at the top of the status email?",
              replies: [
                "The one decision you need from him: whether to approve the $180 fee",
                "A long history of each request from the start",
                "The reasons you like the bus story",
              ],
              right: 0,
              why: "Put the thing the editor must decide first. Marcus can approve a fee in ten seconds. History goes below, for anyone who wants it.",
            },
          ],
          record: "In your own words: what makes a status email useful to a busy editor?",
          after: "Status first, decision second, details last. Editors read the top, and act on it.",
        },
      },
      {
        code: {
          title: "The status email",
          kind: "write",
          prompt: "Write a short status email to Marcus about the three requests. Say which one needs action today, what you need him to decide, and the next step for each of the other two.",
          starter: "Hi, I have a few requests going and they are in various states.",
          tests: [
            { name: "Greets the editor by name", uses: "Marcus", flags: "i" },
            { name: "Names the bus or school district request", uses: "bus|school", flags: "i" },
            { name: "Asks for a decision about the fee", uses: "fee|\\$180|approve", flags: "i" },
            { name: "Mentions parks and permits", uses: "parks[\\s\\S]*permit|permit[\\s\\S]*parks", flags: "i" },
            { name: "Gives a next step", uses: "next|will call|will follow|Monday", flags: "i" },
            { name: "Mentions a deadline or date", uses: "deadline|Mar\\.|March|Monday|days", flags: "i" },
            { name: "60 to 150 words", words: [60, 150] },
          ],
          hints: [
            "Lead with what needs action: the bus request and the $180 fee that needs his approval.",
            "Then one line each for parks (a call on Monday) and permits (agency has ten more business days). Name dates.",
          ],
          solution: "Hi Marcus,\n\nOne decision needed today: the school district wants $180 for the bus records, and its deadline has passed. Can I approve the fee? I will send a polite follow-up this afternoon either way.\n\nParks: we have partial records. I am calling finance on Monday for the missing change orders.\n\nPermits: the city says it needs ten more business days. The new deadline is in my tracker.\n\nThanks,\nAlex",
          review: "A good email names the editor, opens with the one decision needed, gives dates, and offers a next step for the other requests, all in about a screen.",
          after: "An editor can answer that in ten seconds. That is the whole point of a status email.",
        },
      },
      {
        note: {
          prompt: "List the columns you would put in your own request tracker, and one habit that keeps it current.",
          example: "Agency, records, filed, received, deadline, status, next step. Update it each time I get a reply.",
        },
      },
      { pause: "Any questions so far? Ask me anything. Hold V to talk, or type it." },
      { say: "A good tracker is dull and powerful. It turns a month of waiting into a list, and the list wins stories." },
    ],
    recap: [
      "Keep a tracker with one row per request: agency, records, filed and received dates, deadline, status, next step and appeal date.",
      "Count deadlines in business days from the date the agency received the request. Extensions must be in writing.",
      "After a deadline, send a polite follow-up with your dates, and log every reply.",
      "Write status emails with the needed decision first, then dates and next steps, in about a screen.",
    ],
    words: [
      { term: "tracker", means: "a spreadsheet listing each records request, its dates and status" },
      { term: "business day", means: "a weekday that is not a holiday" },
      { term: "statutory deadline", means: "the time limit set by a public records law" },
      { term: "status email", means: "a short update that puts the decision needed first" },
      { term: "records officer", means: "the person at an agency who handles records requests" },
    ],
    homework: {
      deed: "Build a request tracker and fill in three rows",
      how: "Open Google Sheets or Excel. 1) Make columns: agency, records, filed, received, deadline, status, next step, appeal date. 2) Fill in three real or practice requests, such as a school board, a city office and a county office. 3) For one, count the deadline in business days and write how you counted. 4) Write a six-sentence status email to an imaginary editor. Keep the sheet and the email. 30 minutes.",
      link: "https://www.foia.gov/",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: "jour302-10",
    title: "On the job: the data desk and a pitch to your editor",
    minutes: 14,
    goals: [
      "Read a data dictionary before you analyze a file",
      "Use a pivot table and rates to find a fair comparison",
      "Pitch a data story with its finding, denominator and limits",
    ],
    steps: [
      {
        say: "Many newsrooms have a data desk: a small team that turns big public files into stories. Today you work as one of them, on a metro editor's request.",
        board: {
          title: "JOUR 302 · Lesson 10: The data desk",
          lines: [
            "Read the data dictionary first",
            "Pivot tables group and count",
            "Compare rates, not raw counts",
            "A pitch states the finding, the denominator and the limits",
          ],
        },
      },
      { say: "The case. The county health department publishes restaurant inspections. Your editor asks which neighborhoods have the most serious violations." },
      { say: "Before you open a spreadsheet, find the data dictionary. It is a page that says what each column means, how each code is used and what is left out." },
      {
        say: "Skipping it is the most common mistake. A column named “score” may mean points lost, not points earned. Reading it wrong reverses your story.",
        board: {
          title: "What a data dictionary tells you",
          lines: [
            "What each column means, and its units",
            "How codes work, such as C for critical",
            "What counts as a row: a visit, or a restaurant?",
            "Which dates are covered, and what is missing",
            "Who to call with questions",
          ],
        },
      },
      {
        check: {
          ask: "A column is named “score,” and your top restaurant has a score of 4. What do you check first?",
          replies: [
            "Nothing: 4 is clearly low, so it must be a bad restaurant",
            "The data dictionary: it may count points lost, where lower is better",
            "Ask a restaurant critic what 4 means",
          ],
          right: 1,
          why: "Data columns can mean the opposite of what they seem. The dictionary tells you. Reading it wrong could make you call the best restaurants the worst.",
        },
      },
      { say: "Now the tools. A pivot table groups rows and totals them. In Sheets and in Excel, it is under the Insert menu." },
      { say: "Pick a row field, a value, and how to summarize it: count, sum or average." },
      {
        say: "Three more tools do most of the daily work. COUNTIF and SUMIF count or add only the rows that match a condition.",
        board: {
          title: "The data desk's everyday tools",
          lines: [
            "Pivot table: group rows and total them",
            "COUNTIF: how many rows match",
            "SUMIF: add the amounts that match",
            "XLOOKUP or VLOOKUP: match rows across two tables",
          ],
        },
      },
      { say: "XLOOKUP, or the older VLOOKUP, matches rows between two tables, like inspections and a list of ZIP codes." },
      {
        check: {
          ask: "You want the number of critical violations in each ZIP code. Which tool fits best?",
          replies: [
            "A pivot table with ZIP as the rows and a count of violations",
            "Sorting by restaurant name",
            "Adding up all the scores by hand",
          ],
          right: 0,
          why: "A pivot table groups rows by ZIP and counts them in seconds, and you can change the grouping to check your work. Sorting by name does not group anything.",
        },
      },
      {
        lab: {
          title: "Pivoting the inspection file",
          at: 2,
          intro: "Come to the data wall. Elise has the county inspection file open with a pivot table by ZIP code. Let's find a fair comparison.",
          steps: [
            {
              do: "Open the data dictionary",
              see: "It says: one row is one inspection. Violations are coded C for critical and N for non-critical. The file covers the last two years. Closed restaurants are left out.",
            },
            {
              do: "Pivot by ZIP",
              see: "The pivot shows ZIP 11 with 40 critical violations across 200 inspections. ZIP 12 has 30 critical violations across 100 inspections.",
            },
            {
              do: "Compare the rates",
              ask: "Which ZIP has more critical violations per inspection?",
              replies: [
                "ZIP 11: 0.20 per inspection, since 40 is bigger than 30",
                "ZIP 12: 0.30 per inspection, higher than ZIP 11's 0.20",
                "They are the same, since both are under 50",
              ],
              right: 1,
              why: "30 ÷ 100 is 0.30 and 40 ÷ 200 is 0.20. ZIP 12 has fewer violations in total but a higher rate. Compare rates when groups differ in size.",
            },
            {
              do: "Note what the file leaves out",
              see: "The dictionary says closed restaurants are not in the file, and inspections are not random. The health department visits problem places more often.",
            },
            {
              do: "Decide what you can claim",
              ask: "What can the story fairly say?",
              replies: [
                "ZIP 12 restaurants are dirtier than ZIP 11's",
                "ZIP 12 had a higher critical rate, with caveats on how places are chosen",
                "Nobody should eat in ZIP 12",
              ],
              right: 1,
              why: "Say what the data shows, with its limits. Because inspectors may revisit problem places, a higher rate is not proof that a ZIP is dirtier.",
            },
          ],
          record: "In your own words: why is a higher rate in one ZIP not proof that its restaurants are worse?",
          after: "A pattern in a file is a finding about the file. Say that, then call the health department and ask why.",
        },
      },
      { say: "One more trap: an average can hide one extreme place. Look at the median and the biggest and smallest values before you trust a mean." },

      { say: "Notice that the lab never called a restaurant dirty. The file shows inspections, and an inspection is not the same as cleanliness." },
      {
        solve: {
          title: "Mean and median",
          prompt: "Eight restaurants in one ZIP had these counts of critical violations in two years: 0, 0, 1, 1, 2, 2, 3 and 23. What is the median?",
          answer: 1.5,
          accept: ["1.5", "3/2"],
          hints: [
            "Put the numbers in order. With eight, the median is halfway between the 4th and 5th numbers.",
            "The 4th is 1 and the 5th is 2. Find the number halfway between them.",
          ],
          solution: "Sorted: 0, 0, 1, 1, 2, 2, 3, 23. The 4th and 5th are 1 and 2. Median = (1 + 2) ÷ 2 = 1.5. The mean is 32 ÷ 8 = 4, pulled up by one place with 23.",
          after: "One restaurant with 23 is its own story. The typical place had about one or two.",
        },
      },
      {
        say: "Now the pitch. An editor wants it short: the finding, the denominator, the caveat and the next step. A strong pitch is three or four sentences.",
        board: {
          title: "A data pitch in four parts",
          lines: [
            "Finding: what the numbers show, in a plain sentence",
            "Denominator: per what? over which dates?",
            "Caveat: what the data cannot say",
            "Next step: who you will call, what you will check",
          ],
        },
      },
      {
        code: {
          title: "The data pitch",
          kind: "write",
          prompt: "Write a pitch to your editor in three or four sentences: state the finding about ZIP 12 and ZIP 11, give the rate and the dates, name one caveat, and name your next step.",
          starter: "ZIP 12 has dirty restaurants and we should write about it.",
          tests: [
            { name: "Mentions both ZIP codes", uses: "ZIP 11[\\s\\S]*ZIP 12|ZIP 12[\\s\\S]*ZIP 11", flags: "i" },
            { name: "Gives a rate or per-inspection figure", uses: "per (100 )?inspection|rate|0\\.3|30 percent|30%|0\\.2|20%", flags: "i" },
            { name: "Names the time covered", uses: "two years|last two|2 years", flags: "i" },
            { name: "Names a caveat", uses: "caveat|limit|cannot|does not show|may|not random|revisit", flags: "i" },
            { name: "Names a next step", uses: "call|ask|health department|next|interview", flags: "i" },
            { name: "No claim that restaurants are dirtier", lacks: "dirtier|filthy|disgusting|worst", flags: "i" },
            { name: "3 to 5 sentences", sentences: [3, 5] },
            { name: "45 to 120 words", words: [45, 120] },
          ],
          hints: [
            "Start with the rate: ZIP 12 had 0.30 critical violations per inspection, against 0.20 in ZIP 11, over two years.",
            "Add one caveat, such as inspectors revisiting problem places, then say you will call the health department.",
          ],
          solution: "Over the past two years, county inspectors found critical violations at a higher rate in ZIP 12 than in ZIP 11: 0.30 per inspection against 0.20. That is 30 violations in 100 inspections, versus 40 in 200. A caveat: the department may revisit problem places more often, so the rate does not prove which ZIP is cleaner. My next step is to call the health department and ask how it chooses places to inspect.",
          review: "A good pitch states the finding with a rate and the dates, includes one honest caveat, avoids loaded claims, and names a next step, in three to five sentences.",
          after: "Finding, denominator, caveat, next step. An editor can say yes to that.",
        },
      },
      {
        explain: {
          ask: "In your own words: why compare rates instead of raw counts when places differ in size?",
          look: ["rate", "size", "inspections", "fair"],
          model: "A bigger group has more of everything. Dividing by how many inspections there were puts the places on the same scale, so a place with fewer violations can still have a higher rate.",
        },
      },
      { pause: "Any questions so far? Ask me anything. Hold V to talk, or type it." },
      { say: "A data desk is a skeptical desk. It reads the dictionary, uses rates and writes down the limits before it writes a headline." },
    ],
    recap: [
      "Read the data dictionary first: what a row is, what codes mean, which dates are covered and what is left out.",
      "Use a pivot table to group and count, and COUNTIF or XLOOKUP to match across tables.",
      "Compare rates, not raw counts, and check the median before you trust an average.",
      "Pitch with a finding, a denominator, a caveat and a next step, and avoid claims the data cannot support.",
    ],
    words: [
      { term: "data dictionary", means: "a page that explains a data file's columns, codes and limits" },
      { term: "pivot table", means: "a tool that groups rows and totals them by a field" },
      { term: "XLOOKUP", means: "a spreadsheet function that finds a matching row in another table" },
      { term: "caveat", means: "a limit on what the data can show" },
      { term: "data desk", means: "a newsroom team that turns datasets into stories" },
    ],
    homework: {
      deed: "Pivot a public file and write a four-sentence data pitch",
      how: "Find a public dataset from your city or county open data site, such as restaurant inspections, 311 requests or building permits. 1) Find and read its data dictionary. 2) Make a pivot table that groups by one field. 3) Calculate one rate. 4) Write a four-sentence pitch with a finding, a denominator, a caveat and a next step. Save the sheet and the pitch. 35 minutes.",
      link: "https://www.data.gov/",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: "jour302-11",
    title: "On the job: following ownership, money and court records",
    minutes: 14,
    goals: [
      "Name the public records that show who owns or runs a company",
      "Say what a record proves and what it does not",
      "Show a company's share of the money in fair context",
    ],
    steps: [
      {
        say: "Back to the parks tip. Claim 2 says the director's relative owns the landscaping company. How would a working reporter check that today? With records.",
        board: {
          title: "JOUR 302 · Lesson 11: Ownership and money",
          lines: [
            "Business filings, property, court and campaign records",
            "Each record proves something, and only that",
            "A family tie needs its own proof",
            "Give money in context: a share of the whole",
          ],
        },
      },
      { say: "Let us build a map of where such records live. Most are public, free or cheap, and kept by different offices, so you need to know whom to ask." },
      {
        say: "Here are the main stops. Companies: the state's secretary of state. Land: the county recorder or assessor. Lawsuits: the court clerk.",
        board: {
          title: "Where the records live",
          lines: [
            "Company filings: the state secretary of state",
            "Land and property: the county recorder or assessor",
            "Lawsuits: the court clerk; PACER for federal cases",
            "Political gifts: the FEC federally; state or city agencies",
            "Nonprofits: IRS Form 990s, e.g. ProPublica Nonprofit Explorer",
          ],
        },
      },
      { say: "A business filing lists the company's legal name, a registered agent, the date it formed and an address. Some states add managers." },
      { say: "Many states do not list an LLC’s owners at all, and the agent may be a lawyer or a service. A filing often says less than people expect." },
      {
        check: {
          ask: "The filing names a registered agent at a law office. Does that show who owns the company?",
          replies: [
            "Yes, the agent is the owner",
            "No: an agent receives legal papers, and may not own anything",
            "Yes, if the agent's name is first on the page",
          ],
          right: 1,
          why: "A registered agent is a contact for legal papers, often a lawyer or a service. Ownership needs another record, such as a filing that lists managers or members.",
        },
      },
      { say: "Court records can show disputes, liens or judgments. Campaign finance records show gifts to candidates, which are public by law." },
      { say: "Neither proves wrongdoing alone. Each is one more piece of the picture." },
      {
        lab: {
          title: "Reading the Greenline records",
          at: 0,
          intro: "Come to the demonstration table. Four records on Greenline Lawn are laid out. We will read what each proves, and what it does not.",
          steps: [
            {
              do: "Read the secretary of state filing",
              see: "Greenline Lawn LLC formed six years ago. Manager: Dale Pruitt. Registered agent: a business service at a mailing address. No members are listed.",
            },
            {
              do: "Read the county property record",
              see: "A house on Alder Road is owned by the Pruitt Family Trust. It shows a mailing address, a purchase date and a sale price. It names no relatives.",
            },
            {
              do: "Read the campaign finance report",
              see: "A $500 gift from Dale Pruitt to a council member's campaign two years ago. It is in the public report, within the legal limit.",
            },
            {
              do: "Check the family claim",
              ask: "What do these records prove about the claim that the director's relative owns the firm?",
              replies: [
                "That it is true, since Pruitt gave to the council",
                "Nothing yet: none of them links Pruitt to the director",
                "That the claim is false, since no relative is named",
              ],
              right: 1,
              why: "These records show a manager, a house and a gift. None links him to the director. Not proven is different from disproven, and the tie needs its own proof.",
            },
            {
              do: "Choose the next record",
              ask: "Which is the best next step to test the family tie?",
              replies: [
                "Ask the director on the record; request his disclosure forms",
                "Post the claim and ask readers to confirm it",
                "Look at his family's social media for photos",
              ],
              right: 0,
              why: "Many officials file disclosure forms listing outside interests, and bids may carry conflict statements. Asking him directly gives a fair chance to answer. Social media photos prove little.",
            },
          ],
          record: "In your own words: what is the difference between “the records do not show a tie” and “there is no tie”?",
          after: "Say what the records show, and no more. Not proven is a place to keep digging, never a place to publish a guess.",
        },
      },
      {
        say: "Privacy matters. A family tie is personal, so there is a high bar for printing one.",
        board: {
          title: "Handling personal ties",
          lines: [
            "Publish only with a document or an on-record source",
            "Only where it bears on a public decision",
            "Offer the person a real chance to respond",
            "Leave out relatives who are not part of the story",
          ],
        },
      },
      { say: "Names are slippery. Dale Pruitt, D. Pruitt and Dale R. Pruitt may be three people or one." },
      { say: "Match with a second detail, like an address or a date, before you link them." },
      {
        say: "Money needs context. A big number is just a number until you say what share it is of the whole. Divide the vendor's total by the total spent.",
        board: {
          title: "Context for money",
          lines: [
            "Share = vendor total ÷ category total × 100",
            "Compare with the same vendor last year",
            "Compare with other vendors doing similar work",
            "Say the dates and the source of each figure",
          ],
        },
      },
      {
        solve: {
          title: "Greenline's share of lawn care",
          prompt: "The city paid Greenline Lawn $132,300 this year. All lawn care vendors together were paid $529,200. What percent of the lawn care spending went to Greenline?",
          answer: 25,
          tolerance: 0.1,
          unit: "%",
          accept: ["25%", "25 percent", "0.25"],
          hints: [
            "Divide Greenline's total by the total for all lawn care vendors.",
            "132,300 ÷ 529,200 gives a decimal. Multiply it by 100 to get a percent.",
          ],
          solution: "132,300 ÷ 529,200 = 0.25. × 100 = 25%. One vendor received a quarter of the lawn care money.",
          after: "A quarter is neither good nor bad on its own. Compare it with how many vendors bid and how big their jobs were.",
        },
      },
      {
        check: {
          ask: "Greenline got a quarter of the lawn care money. What is the most useful next comparison?",
          replies: [
            "How much of the city's land and work each vendor covered, and how many bid",
            "How long Greenline's owner has lived in town",
            "How many stories ran about the parks last year",
          ],
          right: 0,
          why: "A quarter of the money might match a quarter of the work. The share alone is not a finding. Compare with the work done and the bids received.",
        },
      },
      {
        explain: {
          ask: "In your own words: why does a business filing alone not prove who owns a company, or a family tie?",
          look: ["filing", "agent", "owner", "proof"],
          model: "A filing lists a legal name, an agent and sometimes a manager. It may not list owners, and it says nothing about families. Each fact needs its own record or an on-the-record source.",
        },
      },
      { pause: "Any questions so far? Ask me anything. Hold V to talk, or type it." },
      { say: "Following the money is mostly following the paper, one office at a time. It is slow, public and fair, and that is its strength." },
    ],
    recap: [
      "Know where records live: the secretary of state for companies, the county for property, the court clerk, campaign finance agencies and Form 990s.",
      "A record proves what it shows. A registered agent is not an owner, and no record of a tie is not proof of no tie.",
      "Match names with a second detail, and publish personal ties only with a document or an on-record source.",
      "Give money in context: a vendor's share of the whole, compared with last year, other vendors and the work done.",
    ],
    words: [
      { term: "registered agent", means: "a person or service that receives legal papers for a company" },
      { term: "LLC", means: "a limited liability company, a common business form" },
      { term: "lien", means: "a legal claim on property to secure a debt" },
      { term: "conflict of interest", means: "a personal stake that could affect a public decision" },
      { term: "campaign finance report", means: "a public list of gifts and spending by a campaign" },
      { term: "PACER", means: "the federal courts' online system for case records, with small fees" },
    ],
    homework: {
      deed: "Look up a local business and map what each record shows",
      how: "Pick a business that has a public contract with your city or school district, or any local company. 1) Search your state's secretary of state business search and note the name, date formed, agent and any managers. 2) Look for its county property record if it owns land. 3) Make a table: record, what it shows, what it does NOT show. Do not publish or accuse anyone. 30 minutes.",
      link: "https://projects.propublica.org/nonprofits/",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: "jour302-12",
    title: "On the job: the edit, the fact-check file and the legal read",
    minutes: 14,
    goals: [
      "Build a fact-check file that ties each statement to a source",
      "Sort a draft's claims into supported, weak and cut",
      "Hand a story to an editor and a lawyer with a clear risk note",
    ],
    steps: [
      {
        say: "Your parks story is drafted. In a real newsroom it now goes to an editor, a fact-checker and often a lawyer. Today you prepare it for them.",
        board: {
          title: "JOUR 302 · Lesson 12: The edit",
          lines: [
            "Every statement needs a source on file",
            "Sort claims: supported, weak, cut",
            "Editors and lawyers read for risk",
            "Hand over a file, not just a draft",
          ],
        },
      },
      { say: "Start with the fact-check file: a sheet with one row per statement of fact in your draft. It lets anyone verify your story fast." },
      {
        say: "Each row has the statement, the document, the page, a second source, who checked it and when. Opinions and quotes get their own handling.",
        board: {
          title: "A fact-check file",
          lines: [
            "Statement, exactly as printed in the draft",
            "Source document, with page or link",
            "Second source or a second record",
            "Checked by, and the date",
            "Status: confirmed, weak, or cut",
          ],
        },
      },
      { say: "For a quote, the source is your recording or notes, plus the speaker’s title and spelling, checked. For a number, it is the document and your math." },
      {
        check: {
          ask: "The draft says, “The city paid Greenline $412,000.” What goes in the source column?",
          replies: [
            "“From a tip”",
            "The payment records, with the file name, the rows and your total",
            "“Everyone knows it”",
          ],
          right: 1,
          why: "A source column should let a stranger repeat your work: the record, where in it and how you added it. A tip is a lead, and common knowledge is not a source.",
        },
      },
      {
        say: "Next, the standards. The Society of Professional Journalists has a code of ethics built on four ideas.",
        board: {
          title: "The SPJ code, in four ideas",
          lines: [
            "Seek truth and report it",
            "Minimize harm",
            "Act independently",
            "Be accountable and transparent",
          ],
        },
      },
      { say: "Anonymous sources need special care. Most newsrooms require an editor to know the identity, and the facts to be checked another way." },
      { say: "Never promise a source more than you can deliver. Say plainly what you can keep private, and clear it with your editor first." },
      { say: "Protect your sources. Use secure tools, like Signal for messages, and do not store names in plain email. Some newsrooms also run SecureDrop for tips." },
      {
        lab: {
          title: "Sorting the draft's claims",
          at: 0,
          intro: "Come to the demonstration table. Three sentences from your draft are on cards, with the file beside them. Let's decide how each is handled.",
          steps: [
            {
              do: "Read card one",
              see: "“The city paid Greenline Lawn $412,000 on a contract that capped pay at $300,000.” File: payment records, contract. Change orders are not mentioned.",
            },
            {
              do: "Fix card one",
              ask: "What is wrong with card one, and what is the fix?",
              replies: [
                "Nothing: both numbers are in the records",
                "It omits the change orders. Say $383,000 was authorized on paper",
                "It should drop the dollar amounts",
              ],
              right: 1,
              why: "$300,000 was the original cap, but the two change orders add up to $383,000 on paper. Leaving them out would mislead readers and invite a correction.",
            },
            {
              do: "Read card two",
              see: "“The director's brother-in-law owns the company.” File: the filing names Dale Pruitt as manager. No document links him to the director.",
            },
            {
              do: "Handle card two",
              ask: "How should card two be handled?",
              replies: [
                "Keep it, since an anonymous tip said so",
                "Cut it, unless a document or an on-record source proves it",
                "Soften it to “some people say”",
              ],
              right: 1,
              why: "A claim with no proof does not run, and “some people say” is the same claim with less honesty. Cut it, or prove it. If the director confirms it on the record, that can be the source.",
            },
            {
              do: "Read card three",
              see: "“The director steered the contract to Greenline.” File: the bid file shows three bids. Greenline's was the lowest by $11,000. No scoring notes.",
            },
            {
              do: "Handle card three",
              ask: "What is the right call on card three?",
              replies: [
                "Run it, since the director signed",
                "Cut or rewrite: the lowest bid won, and nothing here shows steering",
                "Keep it but add “allegedly”",
              ],
              right: 1,
              why: "“Steered” claims intent. The file shows a lowest bid that won. “Allegedly” does not make an unproven claim safe, so report what the record shows instead.",
            },
          ],
          record: "In your own words: what are two ways a draft sentence can be wrong even when its numbers are right?",
          after: "A claim is only as strong as its proof. The editor's job is to find the weak ones before the public does.",
        },
      },
      { say: "Notice the pattern in the three cards. Each held a true fact attached to a claim bigger than the fact." },
      {
        say: "The legal read. Defamation is a false statement of fact that harms a reputation. Truth is a strong defense, and you must be able to prove it.",
        board: {
          title: "A short legal note (U.S.)",
          lines: [
            "Defamation: a false statement of fact that harms reputation",
            "Truth is a defense, and you must be able to prove it",
            "Public officials must show actual malice (NYT v. Sullivan)",
            "Opinion on true facts is better protected",
            "A lawyer reads hard stories; laws vary by state",
          ],
        },
      },
      { say: "Actual malice means knowing it is false, or reckless disregard for the truth. A fact-check file is your best evidence of care." },
      {
        check: {
          ask: "Why does your lawyer ask for your notes, recordings and fact-check file?",
          replies: [
            "To prove you took care, and to check that each fact can be shown to be true",
            "To decide which sources to punish",
            "To make the story longer",
          ],
          right: 0,
          why: "Truth is your defense, and a careful file shows both truth and care. A lawyer wants to make the story safe, not to kill it.",
        },
      },
      {
        code: {
          title: "The handoff note",
          kind: "write",
          prompt: "Write a short handoff note to your editor and the lawyer. Say what the story claims, what each key claim rests on, the weakest point, and that the director and company have been given a chance to reply.",
          starter: "Here is the story. It is ready to go.",
          tests: [
            { name: "Names the editor or lawyer role", uses: "editor|counsel|lawyer|legal", flags: "i" },
            { name: "Says what the claims rest on: documents", uses: "document|record|contract|invoice", flags: "i" },
            { name: "Names the weakest or riskiest point", uses: "weak|risk|least certain|concern|riskiest", flags: "i" },
            { name: "Says the subject was offered a reply", uses: "repl|respon|comment|chance", flags: "i" },
            { name: "Mentions the fact-check file", uses: "fact-check|file|spreadsheet", flags: "i" },
            { name: "Does not say ready to go with no checks", lacks: "ready to go", flags: "i" },
            { name: "70 to 160 words", words: [70, 160] },
          ],
          hints: [
            "Open with what the story says: the city paid $412,000 against $383,000 authorized, with $29,000 unexplained by documents.",
            "Then name the weakest point, say the director and company were offered a reply, and point to the fact-check file.",
          ],
          solution: "Editor and counsel: attached is the parks draft and my fact-check file. The story says the city paid Greenline Lawn $412,000 against $383,000 authorized by the contract and two change orders, leaving $29,000 not covered by any document we have. Every figure rests on the payment records and the contract, with the file listing page and row. The weakest point is why the gap exists: we have no document explaining it, so the draft says only that none was provided. The director and the company were sent written questions and given until Friday to reply. Please flag anything you want softened.",
          review: "A good handoff names its readers, summarizes the claims and their documents, names the weakest point honestly, confirms the right of reply was given and points to the fact-check file.",
          after: "That note tells a lawyer where to look first. Honest handoffs make for strong edits.",
        },
      },
      {
        note: {
          prompt: "Write the three columns of your own fact-check file you would never leave blank.",
          example: "Source document with page; second source or record; date checked and by whom.",
        },
      },
      { pause: "Any questions so far? Ask me anything. Hold V to talk, or type it." },
      { say: "A hard story is safest when you hand it over honestly. Tell the editor where you are unsure, and the story will be better for it." },
    ],
    recap: [
      "Build a fact-check file: one row per statement, with its document and page, a second source, who checked and when.",
      "Sort claims into confirmed, weak or cut. A claim with no proof does not run, whatever word softens it.",
      "Protect sources, keep anonymous ones known to an editor and use secure tools. Know the basics of defamation and actual malice, and let a lawyer read.",
      "Hand over a note with what the story claims, what each rests on, the weakest point and the right of reply given.",
    ],
    words: [
      { term: "fact-check file", means: "a record tying every statement in a story to its source" },
      { term: "defamation", means: "a false statement of fact that harms someone's reputation" },
      { term: "actual malice", means: "knowing something is false, or reckless disregard for the truth" },
      { term: "legal read", means: "a lawyer's review of a story before it runs" },
      { term: "handoff note", means: "a summary that gives an editor the story's claims, support and risks" },
      { term: "Signal", means: "a free app for encrypted messages and calls" },
    ],
    homework: {
      deed: "Build a fact-check sheet for a short piece of writing",
      how: "Take a short piece you wrote, like a 200-word summary of a local news story, or a published article you admire. 1) List every statement of fact, one per row. 2) For each, record its source and page or link. 3) Mark each confirmed, weak or cut. 4) Write a five-sentence handoff note to an imaginary editor naming the weakest point. Keep the sheet and the note. 35 minutes.",
      link: "https://www.spj.org/ethicscode.asp",
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: "jour302-13",
    title: "Your project: choose a question and plan the records",
    minutes: 13,
    goals: [
      "Choose a local question about a public body that records can answer",
      "Match the question to a dataset or a records request",
      "Write a one-page plan with a method, a timeline and the risks",
    ],
    steps: [
      {
        say: "Welcome to the last unit. For four lessons you will carry one real project: a one-page records brief on a question about your own town. You keep it.",
        board: {
          title: "JOUR 302 · Lesson 13: Plan the project",
          lines: [
            "The project: a one-page records brief",
            "13 plan it · 14 do it · 15 check it · 16 show it",
            "A question about a public body, not a person",
            "Answered by public records or open data",
          ],
        },
      },
      { say: "Why a brief? Because it is small enough to finish in four sittings and real enough to show an employer. It uses everything from units one to three." },
      {
        say: "The topic rule is strict: ask how a public body performs, not whether one person is a crook. That keeps the project fair and safe.",
        board: {
          title: "Good project questions",
          lines: [
            "How fast does my city close 311 requests, by district?",
            "How do restaurant inspection results compare by ZIP?",
            "How much did the school district spend on one category?",
            "How long do building permits take to approve?",
          ],
        },
      },
      { say: "A good question is specific, measurable and answerable with records. It names a body, a measure and a time period. It can come out either way." },
      {
        check: {
          ask: "Which is the best project question?",
          replies: [
            "Is the mayor honest?",
            "How many days did my city take to close pothole requests, by council district, last year?",
            "Why is my town's government so bad?",
          ],
          right: 1,
          why: "It names a body, a measure, a breakdown and a period, and records can answer it. The others ask about character or opinion, which no record settles.",
        },
      },
      {
        say: "Next, match the question to its records. Start with open data, which many cities and counties post.",
        board: {
          title: "Where to find the records",
          lines: [
            "Search your city or county name plus “open data”",
            "Data.gov lists many government datasets",
            "The agency's website: reports, budgets, meeting packets",
            "A records request fills what is not posted",
            "Always find the data dictionary first",
          ],
        },
      },
      { say: "If the data is not posted, you file a records request, as in lessons two and five." },
      { say: "Plan for both. Open data is fast, and a request fills in what is missing." },
      {
        check: {
          ask: "Why plan for a boring answer?",
          replies: [
            "Because every project must end in a scandal",
            "Because a clean result is still a real, publishable finding",
            "Because boring projects are easier to grade",
          ],
          right: 1,
          why: "Records can show a public body doing well, and that is news too. A project that can only end one way is a hunch, not a test.",
        },
      },
      {
        lab: {
          title: "Scoping three candidate questions",
          at: 0,
          intro: "Come to the demonstration table. Three project ideas are on cards. Let's test each one the way an editor would.",
          steps: [
            {
              do: "Read card A",
              see: "Card A: “Is the parks director hiding something?” No measure, no body, no period. It is a suspicion about one person.",
            },
            {
              do: "Judge card A",
              ask: "What is wrong with card A as a project?",
              replies: [
                "Nothing: it is bold and clear",
                "It is about one person's motives, and no record can answer it",
                "It needs more adjectives",
              ],
              right: 1,
              why: "A project question should be answered by records, not by guessing what someone hides. Rephrase it as a measurable question about the department.",
            },
            {
              do: "Read card B",
              see: "Card B: “How long did the city take to approve building permits last year, by type of permit?” The city posts a permits file with dates.",
            },
            {
              do: "Judge card B",
              ask: "Is card B a good project, and what is its first step?",
              replies: [
                "Yes: find the permits file and read its data dictionary",
                "No: permits are boring",
                "Yes, but skip the dictionary to save time",
              ],
              right: 0,
              why: "It names a body, a measure and a period, and the data exists. Every data project starts with the dictionary, so you know what each column means.",
            },
            {
              do: "Read card C",
              see: "Card C: “How much did the school district spend on busing?” The district posts a budget summary, but not individual invoices.",
            },
            {
              do: "Plan for card C",
              ask: "What is the best plan for card C?",
              replies: [
                "Use the budget summary alone, since it is posted",
                "Use the budget, then file a request for the bus contract and invoices",
                "Drop it, since the invoices are not posted",
              ],
              right: 1,
              why: "A summary shows totals, and the invoices show what is behind them. When open data stops short, a narrow, specific request fills the gap.",
            },
          ],
          record: "In your own words: what three parts does a good project question have?",
          after: "A body, a measure and a period. If your idea has all three and the records exist, you can start.",
        },
      },
      { say: "Write your question down before you open any data. Looking first tempts you to ask only what the file already answers." },
      { say: "Your plan fits one page: question, records, method, timeline and risks. And plan for the project to find no scandal at all." },
      {
        say: "That is honest planning. A clean result, like “the city closes most requests in five days,” is still a result, and it goes in your brief.",
        board: {
          title: "The one-page plan",
          lines: [
            "Question: a body, a measure, a period",
            "Records: the dataset or request, and who holds it",
            "Method: what you will count, compare and check",
            "Timeline: four sittings, one step each",
            "Risks: missing data, delays, a boring answer",
          ],
        },
      },
      { say: "Pick something you can finish. A narrow question done well beats a big one half done. Choose one district, one year or one type of record." },
      {
        code: {
          title: "Your project plan",
          kind: "write",
          prompt: "Write your project plan in one short page. Start with a line beginning “Question:”. Then add lines beginning “Records:”, “Method:”, “Timeline:” and “Risks:”. Use a real question about your own town.",
          starter: "I want to investigate my town's government.",
          tests: [
            { name: "Has a Question line", uses: "^Question:", flags: "m" },
            { name: "Has a Records line", uses: "^Records:", flags: "m" },
            { name: "Has a Method line", uses: "^Method:", flags: "m" },
            { name: "Has a Timeline line", uses: "^Timeline:", flags: "m" },
            { name: "Has a Risks line", uses: "^Risks:", flags: "m" },
            { name: "Names a time period", uses: "last year|20\\d\\d|months|past (two|three|year)|since", flags: "i" },
            { name: "55 to 170 words", words: [55, 170] },
          ],
          hints: [
            "Write each of the five lines on its own row, starting with its label.",
            "Question: name the body, the measure and the period. Records: name the dataset or the request. Risks: name one thing that could go wrong.",
          ],
          solution: "Question: How many days did the city take to close pothole requests last year, by council district?\nRecords: The city's open data file of 311 requests, plus its data dictionary. If dates are missing, a records request for closing dates.\nMethod: Clean the file, count requests per district, find the median days to close and the share closed within five days, and check totals two ways.\nTimeline: Sitting 1 plan, sitting 2 clean and analyze, sitting 3 verify and ask the city, sitting 4 write the brief.\nRisks: Some requests may lack a closing date, and the city may be slow to reply.",
          review: "A good plan has all five labeled lines: a question naming a body, a measure and a period; the records; a method; a four-sitting timeline; and honest risks.",
          after: "That page is your map for the next three lessons. Keep it where you can find it.",
        },
      },
      {
        note: {
          prompt: "Write your project question in one sentence, then name the dataset or record that could answer it.",
          example: "How many days did the city take to close 311 pothole requests by district? The 311 open data file.",
        },
      },
      { pause: "Any questions so far? Ask me anything. Hold V to talk, or type it." },
      { say: "Choose your question tonight. The best project is the one you can still care about in four sittings." },
    ],
    recap: [
      "Your project is a one-page records brief on a question about how a public body performs, not about one person's character.",
      "A good question names a body, a measure and a period, and records can answer it. Start with open data and add a request for gaps.",
      "Write a one-page plan: question, records, method, timeline and risks. Plan for a boring answer too.",
      "Choose something narrow you can finish in four sittings.",
    ],
    words: [
      { term: "records brief", means: "a one-page report built on public records or data" },
      { term: "open data", means: "datasets that a government posts for anyone to download" },
      { term: "measure", means: "the thing you count or compare, such as days to close" },
      { term: "scope", means: "how wide a project is: its body, period and breadth" },
      { term: "project plan", means: "a short page with the question, records, method, timeline and risks" },
    ],
    homework: {
      deed: "Choose your project question and write the one-page plan",
      how: "1) Search your city, county or school district name plus “open data” and browse what is posted. 2) Pick one question with a body, a measure and a period. 3) Open the dataset's data dictionary and read it. 4) Write your plan: Question, Records, Method, Timeline, Risks. 5) If the data is missing something, draft the records request you would send. Save the plan. 35 minutes.",
      link: "https://www.data.gov/",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: "jour302-14",
    title: "Your project: get the data, clean it and find the pattern",
    minutes: 14,
    goals: [
      "Download, copy and clean the file for your project",
      "Compute a rate and a median that answer your question",
      "Keep an analysis log that someone else could repeat",
    ],
    steps: [
      {
        say: "Plan in hand, now you do the work. This lesson is the doing: get the data, clean it and find what it says. Slow and careful is the goal.",
        board: {
          title: "JOUR 302 · Lesson 14: Do the analysis",
          lines: [
            "Download once, copy, never edit the raw file",
            "Clean, and log each change",
            "Compute the measure you planned",
            "Write each result and its method in a log",
          ],
        },
      },
      { say: "Start with the raw file. Save it, name it raw, and note where it came from and the date you downloaded it. The source and date go in your brief." },
      { say: "Use public data only. If a file holds private details like home addresses, keep them out of your brief." },
      { say: "Then work in a copy. Fix names, dates and number types, remove blank rows and look for duplicates." },
      {
        say: "Write each step in a log the same day. Three short lines are enough for each entry.",
        board: {
          title: "One log entry",
          lines: [
            "Date: March 3",
            "Step: removed 31 blank rows from the copy tab",
            "Result: 8,381 rows left, was 8,412",
            "Why: blank rows break filters and pivots",
          ],
        },
      },
      {
        say: "Now compute what your plan said you would. Keep to your plan. If you wander into ten new questions, you will never finish.",
        board: {
          title: "Typical measures",
          lines: [
            "Count: how many rows in each group",
            "Median: the typical value, safe from outliers",
            "Rate or share: part ÷ whole × 100",
            "Percent change: (new − old) ÷ old × 100",
            "Always note the denominator and the dates",
          ],
        },
      },
      { say: "Pick the measure that answers your question, and no more. One or two good numbers beat ten weak ones." },
      {
        check: {
          ask: "Your 311 file has some requests with no closing date. What should you do?",
          replies: [
            "Count them as closed on day zero",
            "Decide how to treat them, such as counting them as open, and say so in your log",
            "Delete them quietly so the numbers look better",
          ],
          right: 1,
          why: "Missing closing dates mean the request is open or the data is incomplete. Choose a clear rule, report it and say how many rows it affects. Hiding them misleads readers.",
        },
      },
      {
        lab: {
          title: "Rates by district",
          at: 2,
          intro: "Come to the data wall. Elise has a sample of cleaned 311 data on screen, with requests by district and how many closed within five days.",
          steps: [
            {
              do: "Read the district table",
              see: "District 1: 120 requests, 96 closed within five days. District 2: 60 requests, 36 closed within five days. District 3: 20 requests, 18 closed within five days.",
            },
            {
              do: "Compute District 1's share",
              ask: "What share of District 1's requests closed within five days?",
              replies: ["96 percent", "80 percent", "60 percent"],
              right: 1,
              why: "96 ÷ 120 is 0.80, so 80 percent. District 2 is 36 ÷ 60, or 60 percent, and District 3 is 18 ÷ 20, or 90 percent.",
            },
            {
              do: "Compare the districts",
              ask: "Which district has the highest rate, and what is the caution?",
              replies: [
                "District 1, because it has the most requests",
                "District 3 at 90 percent, but only 20 requests, a small sample",
                "District 2, because its rate is lowest",
              ],
              right: 1,
              why: "District 3's rate is the highest, but 20 requests is a small sample, so a few requests move it a lot. Report the counts beside the rates.",
            },
            {
              do: "Note the open requests",
              see: "Elise points to a note: 14 requests in District 2 are still open, and are not counted among those closed within five days.",
            },
            {
              do: "Decide how to count them",
              ask: "How should the 14 open requests be handled?",
              replies: [
                "Leave them out and never mention them",
                "Keep them in the 60 requests, as not closed in five days, and say so",
                "Count them as closed to be fair",
              ],
              right: 1,
              why: "An open request has not been closed in five days, so it belongs in the denominator. State the rule in your method note so readers know what the 60 percent means.",
            },
          ],
          record: "In your own words: why report counts next to rates when a group is small?",
          after: "A rate with no count can mislead. Show both, and say how you handled the messy rows.",
        },
      },
      { say: "Notice that the lab wrote its rule for open requests down. Your brief should state yours the same way." },
      {
        solve: {
          title: "A typical wait",
          prompt: "Six pothole requests in one district took these days to close: 2, 3, 3, 4, 5 and 21. What is the median number of days?",
          answer: 3.5,
          unit: "days",
          accept: ["3.5 days", "7/2"],
          hints: [
            "The numbers are already in order. With six, the median lies halfway between the 3rd and 4th.",
            "The 3rd is 3 and the 4th is 4. Find the number halfway between them.",
          ],
          solution: "Sorted: 2, 3, 3, 4, 5, 21. The 3rd and 4th are 3 and 4. Median = (3 + 4) ÷ 2 = 3.5 days. The mean is 38 ÷ 6, about 6.3, pulled up by the 21.",
          after: "The median says a typical request closed in three and a half days. The 21 is worth its own question.",
        },
      },
      {
        check: {
          ask: "One district has a median of 4 days but a mean of 30 days. What does that suggest?",
          replies: [
            "A few extreme waits are pulling the mean up; look at them",
            "The median is wrong and the mean is right",
            "Every request in that district took about 30 days",
          ],
          right: 0,
          why: "The mean is dragged up by a few very long waits, while the median shows the typical case. Look at the outliers, and report both.",
        },
      },
      {
        solve: {
          title: "A share, done yourself",
          prompt: "In District 2, 36 of 60 requests were closed within five days. What percent is that?",
          answer: 60,
          unit: "%",
          accept: ["60%", "60 percent", "0.6"],
          hints: [
            "Divide the part, 36, by the whole, 60.",
            "36 ÷ 60 gives a decimal. Multiply by 100 to make it a percent.",
          ],
          solution: "36 ÷ 60 = 0.60. × 100 = 60 percent.",
        },
      },
      { say: "Now the analysis log: a second tab or notes file with the date, the step, the formula and the result. Anyone should be able to repeat it." },
      {
        say: "Before you move on, run four sanity checks. Each takes a minute and catches a bad download.",
        board: {
          title: "Sanity checks",
          lines: [
            "Row count matches the raw file, minus what you removed",
            "Your total matches any official report you can find",
            "No negative days, no dates in the future",
            "Spot-check ten rows against the raw file",
          ],
        },
      },
      { say: "Log surprises too. If a number looks odd, write it down, even if you fix it. A log with no mistakes in it usually means the author was not looking." },
      {
        note: {
          prompt: "Write the first three entries of your analysis log in your own words, with the date, the step and the result.",
          example: "Mar. 3: Downloaded 311 file, 8,412 rows. Copied to a working tab. Removed 31 blank rows.",
        },
      },
      { pause: "Any questions so far? Ask me anything. Hold V to talk, or type it." },
      { say: "Do the plan, not a bigger plan. A tidy analysis of one clear question is worth more than a messy one of five." },
    ],
    recap: [
      "Save the raw file with its source and date, then work in a copy and log every cleaning step.",
      "Compute the measure you planned: counts, a median, a rate or share, and note the denominator and dates.",
      "Decide a clear rule for missing and open rows, apply it and say so. Report counts beside rates for small groups.",
      "Keep an analysis log of dates, steps, formulas, results and surprises, so anyone could repeat your work.",
    ],
    words: [
      { term: "analysis log", means: "a dated record of each step, formula and result in your analysis" },
      { term: "outlier", means: "a value far from the others, such as one very long wait" },
      { term: "sample size", means: "how many rows a group has; small ones swing easily" },
      { term: "denominator rule", means: "your stated choice of which rows count in the whole" },
      { term: "open request", means: "a request not yet closed, so it has no closing date" },
    ],
    homework: {
      deed: "Download your data, clean it and compute your key measure",
      how: "1) Download the dataset for your project and save it as raw, with the source and date. 2) Work on a copy. 3) Clean it: fix names and dates, remove blank rows, look for duplicates, and log every change. 4) Compute your main measure, such as the median days or the share closed in five days, by group. 5) Write at least five lines in an analysis log. Keep the sheet. 40 minutes.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: "jour302-15",
    title: "Your project: check it, ask the agency and improve it",
    minutes: 14,
    goals: [
      "Verify every number in your brief two ways",
      "Share your findings with the agency and ask for its answer",
      "Fix weak spots and word results with the right amount of certainty",
    ],
    steps: [
      {
        say: "You have numbers. Now comes the part that separates a report from a rumor: checking. You test your work, then ask the people involved.",
        board: {
          title: "JOUR 302 · Lesson 15: Check and improve",
          lines: [
            "Recompute each number a second way",
            "Spot-check rows against the raw file",
            "Ask the agency to explain what you found",
            "Word each claim as strongly as the proof allows",
          ],
        },
      },
      { say: "Begin with your own math. For each number in the brief, make a second path to it: a pivot table against a formula, or a hand count of a small group." },
      { say: "Then spot-check. Pick ten rows at random, and compare them with the raw file. If a row disagrees, find out why before you go on." },
      {
        say: "Look for other explanations. Before you say a district is slower, ask what else could explain it: harder repairs, or different logging.",
        board: {
          title: "Questions to test your finding",
          lines: [
            "Could the data be incomplete or logged differently?",
            "Is the group too small to trust?",
            "Did something change over the period?",
            "Would a different cut of the data tell another story?",
            "What would the agency say?",
          ],
        },
      },
      {
        check: {
          ask: "District 2 closes fewer requests in five days. Which is the best alternative explanation to test?",
          replies: [
            "District 2 has more complicated repairs, or logs requests differently",
            "Residents in District 2 complain more",
            "The council member in District 2 is unpopular",
          ],
          right: 0,
          why: "A different mix of work or a different way of logging could explain the gap, and both can be checked with the agency. Popularity is a guess about people, not a test of the data.",
        },
      },
      {
        solve: {
          title: "Recheck a headline number",
          prompt: "Your brief says the average wait fell from 8 days to 5 days after a new system began. By what percent did the average wait fall?",
          answer: 37.5,
          tolerance: 0.1,
          unit: "%",
          accept: ["37.5%", "37.5 percent"],
          hints: [
            "Find the change first: 8 minus 5. Then divide by the OLD number, 8.",
            "3 ÷ 8 = 0.375. Multiply by 100 for a percent.",
          ],
          solution: "8 − 5 = 3. 3 ÷ 8 = 0.375. × 100 = 37.5 percent decrease.",
          after: "Always divide by the old figure. Your brief would have said 60 percent if you divided by the new one.",
        },
      },
      { say: "Now the agency. Send it your findings before publication, with a real deadline. This is the right of reply from lesson four." },
      {
        say: "A fair email to the agency has four parts. Keep it short, calm and specific.",
        board: {
          title: "Email to the agency",
          lines: [
            "Who you are, and what you are working on",
            "Your finding, with numbers, period and method",
            "Two specific questions, and an offer to correct errors",
            "A reply date a week away, and how to reach you",
          ],
        },
      },
      { say: "Remember that the right of reply is not a favor. It is how you learn what you got wrong before readers do." },
      { say: "Most agencies have a public information officer, often called a PIO. Email that person, call to follow up, and keep a record of every contact." },
      {
        lab: {
          title: "Calling the agency about your finding",
          at: 1,
          intro: "Step into the booth with Kofi. He plays a city public information officer. You are calling about your 311 findings.",
          steps: [
            {
              do: "Open the call",
              ask: "What do you say first?",
              replies: [
                "Who you are, that you are writing a brief, and ask to record",
                "That you have already decided the city is failing",
                "Nothing: start with the numbers at once",
              ],
              right: 0,
              why: "Say who you are and what you are working on, ask to record, and be fair. Announcing a verdict first shuts down the talk and ruins your standing.",
            },
            {
              do: "Share the finding",
              see: "You say: “In last year's 311 file, District 2 closed 60 percent of requests within five days, against 80 percent in District 1. I'd like your help understanding why.”",
            },
            {
              do: "Hear the reply",
              see: "Kofi, as the officer: “District 2 is older, with more storm-drain work, which takes longer. And some tickets are logged in a second system.”",
            },
            {
              do: "Check the new claim",
              ask: "What do you do with the officer's two explanations?",
              replies: [
                "Print them as fact, since an official said so",
                "Ask for data that shows them, and for the second system's records",
                "Ignore them, since they excuse the city",
              ],
              right: 1,
              why: "An explanation is a claim like any other. Ask for records that show it. If the second system holds more tickets, your numbers may change.",
            },
            {
              do: "Close the call",
              see: "You read back the officer's name and title and ask for the data by Friday. He agrees to send a file on the second system.",
            },
          ],
          record: "In your own words: why treat the agency's explanation as something to check instead of the final word?",
          after: "A fair brief reports the agency's answer and tests it. Both halves matter.",
        },
      },
      { say: "Notice that the officer gave two reasons. Each is a lead for you, and neither is proof until a record shows it." },
      {
        say: "Word your claims to match your proof. Strong proof gets plain statements. Partial proof gets “the data show” and a limit. No proof gets cut.",
        board: {
          title: "Matching words to proof",
          lines: [
            "Proven by records: state it plainly",
            "Shown by data with limits: “the data show…”",
            "Explained by an agency claim: attribute it",
            "Suspicion with no proof: leave it out",
          ],
        },
      },
      {
        check: {
          ask: "Your data show District 2 is slower, but the second system may hold more tickets. Which sentence is most accurate?",
          replies: [
            "District 2 is failing its residents",
            "The file shows fewer closures in District 2; the city cites a second system",
            "District 2 closes requests at the same speed as the others",
          ],
          right: 1,
          why: "It states what the file shows, names its limit and attributes the city's claim. The first overreaches and the third contradicts your data.",
        },
      },
      { say: "When you hear back, change the brief to match what you learn. If the agency shows you were wrong, say so and fix it." },
      {
        explain: {
          ask: "In your own words: why share your findings with the agency before you publish them?",
          look: ["fair", "reply", "mistake", "explanation"],
          model: "It is fair to give them a chance to respond, it can catch my mistakes, and their explanation may add context or point me to more data. The brief is stronger and safer for it.",
        },
      },
      { pause: "Any questions so far? Ask me anything. Hold V to talk, or type it." },
      { say: "Checking is not the slow part of the work. It is the work. Everything else is typing." },
    ],
    recap: [
      "Check each number two ways, and spot-check about ten rows against the raw file.",
      "Test alternative explanations: incomplete data, small groups, changes over time and different logging.",
      "Send your findings to the agency before publishing, with a deadline. Treat its explanation as a claim to check.",
      "Word each claim as strongly as the proof allows, and cut what you cannot support.",
    ],
    words: [
      { term: "spot-check", means: "comparing a few rows with the raw file to catch errors" },
      { term: "alternative explanation", means: "another reason that could produce the same pattern" },
      { term: "public information officer", means: "an agency staff member who handles questions from the press" },
      { term: "attribute", means: "to say whom a claim comes from, such as “the city says”" },
      { term: "hedge", means: "a word or phrase that shows the limit of what you know" },
    ],
    homework: {
      deed: "Verify your numbers and email the agency for its response",
      how: "1) For each key number in your project, recompute it a second way and write both results. 2) Pick ten rows at random and compare them with the raw file. 3) Write down two alternative explanations for your finding. 4) Email the agency's public information officer or records contact: give your finding, your method and two questions, and ask for a reply by a date a week away. Keep a copy of the email. 40 minutes.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: "jour302-16",
    title: "Your project: write the brief, show it and name it",
    minutes: 14,
    goals: [
      "Write a one-page brief with a method note and sources",
      "Show it in a portfolio, and describe it on a résumé",
      "Tell the project as a short interview story, and plan what to learn next",
    ],
    steps: [
      {
        say: "This is the last lesson: you finish and show your work. A project nobody sees is only a file. Now it becomes a brief, a portfolio piece and a story.",
        board: {
          title: "JOUR 302 · Lesson 16: Finish and show",
          lines: [
            "Write the one-page brief",
            "Add a method note and sources",
            "Put it in a portfolio, and on a résumé",
            "Tell it in an interview, and keep learning",
          ],
        },
      },
      { say: "The brief has five parts: a headline, a first paragraph with the finding, supporting findings, the agency's response and a method note." },
      {
        say: "Lead with the finding in plain words. Put the numbers, the period and the source in the first two sentences.",
        board: {
          title: "The one-page brief",
          lines: [
            "Headline: the finding in plain words",
            "First paragraph: the finding, the period, the source",
            "Two or three supporting findings, with counts and rates",
            "The agency's response, attributed",
            "Method note: data, dates, steps, limits",
          ],
        },
      },
      { say: "Headlines state facts, not feelings. “District 1 closed 80% of requests in five days, District 2 60%” beats “Potholes plague town.”" },
      {
        check: {
          ask: "Which is the best headline for your brief?",
          replies: [
            "City fails District 2 residents",
            "District 2 closed 60% of 311 pothole requests in five days, against 80% in District 1",
            "Shocking pothole numbers",
          ],
          right: 1,
          why: "It states two numbers, a place and a measure, with no judgment the data cannot support. The first assigns blame, and the third promises drama instead of a finding.",
        },
      },
      { say: "The method note is your credibility: the data, where and when you got it, how you cleaned it, what you counted and what you could not check." },
      {
        code: {
          title: "The method note",
          kind: "write",
          prompt: "Write a method note of three to five sentences for your brief. Say where the data came from and its date, what you counted, how you handled missing or open rows, and one limit.",
          starter: "I looked at some numbers from the city.",
          tests: [
            { name: "Says where the data came from", uses: "data|file|dataset|records", flags: "i" },
            { name: "Names a source or date", uses: "downloaded|obtained|received|from the city|portal|request|20\\d\\d", flags: "i" },
            { name: "Says what was counted", uses: "count|median|percent|share|rate|%", flags: "i" },
            { name: "Says how missing or open rows were handled", uses: "missing|open|blank|duplicate|excluded|removed|included", flags: "i" },
            { name: "States a limit", uses: "limit|cannot|could not|does not|did not|may not", flags: "i" },
            { name: "3 to 6 sentences", sentences: [3, 6] },
            { name: "50 to 130 words", words: [50, 130] },
          ],
          hints: [
            "Start with the source and date: “I downloaded the city's 311 file on March 3…”",
            "Then say what you counted, how you treated open and missing rows, and one thing the data cannot show.",
          ],
          solution: "I downloaded the city's 311 request file from its open data portal on March 3, and reviewed its data dictionary. I removed blank rows and counted each request once. I measured the median days to close and the share closed within five days, by council district. Requests still open were counted as not closed within five days. The file does not show how hard each repair was, and the city says a second system holds some tickets, so the results may change.",
          review: "A good method note names the data and its date, what was counted, how missing or open rows were treated, and honest limits, in three to six sentences.",
          after: "A reader can now judge your work. That is what a method note is for.",
        },
      },
      {
        check: {
          ask: "Which sentence belongs in a method note?",
          replies: [
            "“We used the city's file downloaded March 3; open requests were counted as not closed.”",
            "“We looked at lots of data and it was bad.”",
            "“The city obviously hides its numbers.”",
          ],
          right: 0,
          why: "A method note names the data, its date and the rules you applied, so a reader can judge the work. The others are judgments with no method behind them.",
        },
      },
      { say: "Save the brief as a PDF, and keep the spreadsheet and your logs. Together they are the proof that the work is real." },
      {
        say: "Now show it. A portfolio can be one page: a free Google Site, a shared folder with a clear name, or a simple page with a link. Put the brief first.",
        board: {
          title: "A one-page portfolio",
          lines: [
            "A title, and one line about you and the project",
            "The brief as a PDF, and a link to the data",
            "Your method note, and a short note on your role",
            "Contact information, a school email or professional one",
          ],
        },
      },
      { say: "Never put private information in a portfolio: no home address, no real sources' names without consent and no data that was not public." },
      {
        say: "On a résumé, use a strong verb, a number and a result. Name the tools. Keep it to one or two lines.",
        board: {
          title: "A résumé line",
          lines: [
            "Weak: “Looked into city data for a class”",
            "Strong: “Analyzed 8,400 city 311 requests in Google Sheets;",
            "found a 20-point gap in five-day closing rates by district;",
            "filed a records request and published a one-page brief”",
          ],
        },
      },
      {
        code: {
          title: "The résumé line",
          kind: "write",
          prompt: "Write one or two résumé bullets about your project. Begin each with a strong verb, name a tool, and include a number.",
          starter: "- Worked on a project about city stuff",
          tests: [
            { name: "Uses bullets starting with a dash", count: "^\\s*-\\s+\\S", min: 1, max: 2, flags: "m" },
            { name: "Starts with a strong verb", uses: "^\\s*-\\s+(Analyzed|Filed|Built|Compared|Verified|Cleaned|Wrote|Published|Requested|Calculated|Tracked|Found)", flags: "im" },
            { name: "Includes a number", uses: "\\d", flags: "" },
            { name: "Names a tool or source", uses: "Sheets|Excel|spreadsheet|open data|records request|pivot", flags: "i" },
            { name: "Avoids weak phrases", lacks: "worked on|helped with|responsible for|stuff", flags: "i" },
            { name: "12 to 60 words", words: [12, 60] },
          ],
          hints: [
            "Try the pattern: verb, what you did, the tool, the number, the result.",
            "For example: “Analyzed 8,400 city 311 requests in Google Sheets and found a 20-point gap…”",
          ],
          solution: "- Analyzed 8,400 city 311 requests in Google Sheets and found a 20-point gap in five-day closing rates by district.\n- Filed a public records request and published a one-page brief with a method note and sources.",
          review: "A good résumé bullet starts with a strong verb, says what was done with which tool, includes a real number and states a result, in one or two lines.",
          after: "Specific beats vague, every time. Numbers make a line believable.",
        },
      },
      { say: "In an interview, tell the project as a story in four beats: situation, task, action and result. Employers call this a STAR answer." },
      { say: "Keep it under two minutes. Name one hard moment, like a messy file or a slow agency, and what you did about it. Hard moments make stories real." },
      { say: "What next? Learn SQL for bigger datasets and a chart tool like Datawrapper. Later, try R or Python. IRE, a reporters' group, offers data training." },
      {
        explain: {
          ask: "In your own words: tell your project in four sentences, as an interview answer.",
          look: ["situation", "task", "did", "result"],
          model: "I wanted to know how fast my city closed 311 requests by district. I downloaded the file, cleaned it and compared rates. I asked the city for its response. I published a one-page brief showing an 80 to 60 percent gap, with a method note.",
        },
      },
      { pause: "Any questions so far? Ask me anything. Hold V to talk, or type it." },
      { say: "You started this class with a tip and you end with a published piece of your own. That is the work. Keep asking, keep checking and keep the paper." },
    ],
    recap: [
      "A brief has a plain headline, a first paragraph with the finding, supporting findings, the agency's response and a method note.",
      "The method note names the data and its date, what was counted, how messy rows were handled and the limits.",
      "Show it: a one-page portfolio with the brief, the data link and a method note, and a résumé line with a verb, a tool and a number.",
      "Tell it as a short story: situation, task, action, result. Then keep learning: SQL, a chart tool, R or Python and IRE training.",
    ],
    words: [
      { term: "method note", means: "a short explanation of how the work was done and its limits" },
      { term: "portfolio", means: "a page that collects your best work for others to see" },
      { term: "STAR answer", means: "an interview story: situation, task, action, result" },
      { term: "Datawrapper", means: "a free tool for making charts and maps for the web" },
      { term: "IRE", means: "Investigative Reporters and Editors, a group that trains reporters" },
    ],
    homework: {
      deed: "Finish the brief, put it in a portfolio and write your résumé line",
      how: "1) Write your one-page brief: headline, first paragraph, two supporting findings, the agency's response if you have it, and the method note. 2) Save it as a PDF. 3) Make a one-page portfolio, such as a Google Doc or a free Google Site, with the PDF linked and your name. 4) Write two résumé bullets and a two-minute interview story. Keep every file. 45 minutes.",
      link: "https://www.ire.org/",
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
  {
    ask: "An agency says your five-year request is too broad. You want only invoices for one vendor over the contract's term. What do you do first?",
    replies: [
      "File a lawsuit",
      "Send a narrower request by vendor, record type and dates",
      "Repeat the original request",
      "Drop the story",
    ],
    right: 1,
    why: "Narrowing keeps the records you need and removes the burden the agency cites. A lawsuit is premature, and repeating the request solves nothing.",
  },
  {
    ask: "The same invoice number appears twice in a payment file, with the same date and amount. What is the best handling?",
    replies: [
      "Count both, to show the biggest figure",
      "Delete both quietly",
      "Count it once in your copy, keep both totals and ask the agency",
      "Count it once and never mention it",
    ],
    right: 2,
    why: "It may be an export glitch or a double payment. Total both ways, ask the agency, and never inflate a story by double counting.",
  },
  {
    ask: "Payments to a vendor rose from $50,000 last year to $80,000 this year. What is the percent increase?",
    replies: [
      "37.5%",
      "30%",
      "160%",
      "60%",
    ],
    right: 3,
    why: "The change is $30,000. Divide by the old figure, $50,000, to get 0.60, or 60 percent. Dividing by the new figure gives the wrong 37.5%.",
  },
  {
    ask: "A contract caps pay at $200,000. Approved change orders add $30,000 and $20,000. The city paid $265,000. How much is not covered by those documents?",
    replies: [
      "$15,000",
      "$65,000",
      "$50,000",
      "$35,000",
    ],
    right: 0,
    why: "Authorized is $200,000 + $30,000 + $20,000 = $250,000. Paid $265,000 minus $250,000 leaves $15,000 not covered, a question for the agency.",
  },
  {
    ask: "Your data file's column named “score” could mean points lost or points earned. What do you do before analyzing it?",
    replies: [
      "Read the data dictionary",
      "Assume higher is better",
      "Ask readers what they think",
      "Delete the column",
    ],
    right: 0,
    why: "The dictionary says what each column means. Guessing wrong could reverse your story, such as calling the best places the worst.",
  },
  {
    ask: "A company filing names a registered agent at a law office and no owners. What does that prove about who owns the company?",
    replies: [
      "That the agent owns it",
      "Nothing about ownership; another record or source is needed",
      "That the owners are hiding",
      "That the company is not real",
    ],
    right: 1,
    why: "A registered agent receives legal papers and may own nothing. Ownership needs a filing that lists managers or members, or an on-record source.",
  },
  {
    ask: "In your fact-check file, a draft says “The city paid the company $412,000.” Which entry in the source column is best?",
    replies: [
      "“From an anonymous tip”",
      "“Widely reported”",
      "“The director told me”",
      "The payment records file, the rows used and your total",
    ],
    right: 3,
    why: "A source column should let someone repeat your work: the record, where in it and how you added it. A tip is a lead, and hearsay is not a source.",
  },
  {
    ask: "A draft says “The director steered the contract to his friend.” The bid file shows only that the lowest bid won. What is the right call?",
    replies: [
      "Cut it or rewrite it to what the record shows",
      "Keep it and add “allegedly”",
      "Keep it, since he signed",
      "Say “some people say” instead",
    ],
    right: 0,
    why: "“Steered” claims intent and the record does not show it. Words like “allegedly” or “some people say” do not make an unproven claim safe.",
  },
  {
    ask: "Which is the best project question for a one-page records brief?",
    replies: [
      "Is the school board corrupt?",
      "Why does the city waste money?",
      "How long did the permit office take to approve residential permits last year, by permit type?",
      "Who is hiding what at city hall?",
    ],
    right: 2,
    why: "It names a body, a measure and a period, and a records file can answer it. The others ask about motives, which no record settles.",
  },
  {
    ask: "In a small district, 18 of 20 requests were closed in five days. A larger district closed 80 of 100. What is the fair way to report this?",
    replies: [
      "The small district is better, since 90% is higher",
      "Report both rates and both counts, and note that 20 requests is a small sample",
      "Average the two rates",
      "Leave out the small district",
    ],
    right: 1,
    why: "90 percent against 80 percent looks clear, but 20 requests swing easily. Show counts beside rates, and say the sample is small.",
  },
];
