// PARA 301 — Civil Litigation & Trial Preparation. Professor Mei-Ling Szeto, the
// Reading Room (the Chancery, Gavelrock). One lawsuit carried from first facts
// to trial, as a litigation paralegal does it: investigating the case and
// building the chronology; drafting a complaint, a summons and discovery from
// forms; managing what comes back and summarizing depositions; and preparing
// exhibits, witnesses and the trial notebook. The practice case throughout is
// the made-up Torres v. Orion Delivery (a collision on March 14, 2025).
// American federal practice (the Federal Rules of Civil Procedure and
// Evidence), as it is today; states and local courts differ and the lessons say
// so. Its stations: 0 the demonstration table, 1 the case reporters (Ezekiel),
// 2 the research slates (Marisol the paralegal). The shape of a lesson is in
// ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'para301-1',
    title: 'Investigating the case: facts, records, the chronology',
    minutes: 14,
    goals: [
      'List the sources a litigation paralegal gathers facts and records from',
      'Interview a witness and request records without crossing an ethics line',
      'Build a chronology that cites a source for every fact',
    ],
    steps: [
      {
        say: 'Welcome to PARA 301. For this class we will carry one lawsuit all the way to trial. Our case: Maya Torres was hit by a delivery van on March 14.',
        board: {
          title: 'PARA 301 · Lesson 1: Investigating the Case',
          lines: [
            'Torres v. Orion Delivery: our practice case',
            'Where facts and records come from',
            'Interviews, records requests, and the limits',
            'The chronology: the case on one page',
          ],
        },
      },
      { say: 'The lawyer decides the strategy. But strategy is only as good as the facts, and the facts are gathered by someone like you.' },
      { say: 'Start with what must be proven. In an injury case: the other side owed a duty of care, breached it, caused harm, and the harm has a cost.' },
      { say: 'Every piece of evidence you collect should connect to one of those. If you can say which one, you are collecting well. If you cannot, ask.' },
      {
        say: 'Now sources. Most facts come from a short list of places, and a good paralegal checks every one.',
        board: {
          title: 'Where the facts live',
          lines: [
            'The client: her story, photos, phone, receipts',
            'Witnesses: people who saw or heard',
            'Official records: police report, 911 log, court records',
            'Medical, billing and employment records',
            'Public sources: maps, weather, business filings',
          ],
        },
      },
      { say: 'Time matters. Surveillance video is often recorded over in days or weeks. A vehicle gets repaired or sold. Move first on what disappears first.' },
      { say: 'That is why firms send a preservation letter to the other side, early. It names the van, its data recorder, the driver’s phone and the camera footage.' },
      { say: 'Medical records have a rule of their own. A provider releases them on the patient’s signed authorization, under the federal privacy law, HIPAA.' },
      {
        check: {
          ask: 'You need Maya’s hospital records for the case. What do you need before the hospital will release them?',
          replies: [
            'A letter from the firm on its letterhead',
            'Maya’s signed HIPAA authorization',
            'A phone call from the lawyer',
            'Nothing; hospitals send records to law firms',
          ],
          right: 1,
          why: 'Under HIPAA, a provider releases a patient’s records on her signed authorization, or a subpoena or court order. The firm’s letterhead is not permission.',
        },
      },
      {
        say: 'Witnesses next. A good interview is plain: who are you, what did you see, where were you standing, what did you hear, who else was there.',
        board: {
          title: 'Interviewing a witness',
          lines: [
            'Open questions first: “Tell me what you saw”',
            'Then details: distances, colors, times, words',
            'Ask who else saw it, and how to reach them',
            'Do not lead, coach or suggest the answer',
            'Write it up the same day; sign if the witness agrees',
          ],
        },
      },
      { say: 'Say who you work for. If a witness is not represented, never imply you are a neutral party, and never give them legal advice. That is for the lawyer.' },
      { say: 'And if someone has a lawyer, do not contact them about the case at all. The ethics rules bind the lawyer, who is responsible for what you do.' },
      {
        check: {
          ask: 'You learn the van’s driver has a lawyer. You find the driver’s social media and want to message him about the crash. What do you do?',
          replies: [
            'Message him using a fake name',
            'Message him from the firm’s account and be friendly',
            'Do not contact him; any contact goes through his lawyer, so tell your lawyer',
            'Send a friend request and see what he posts',
          ],
          right: 2,
          why: 'A lawyer may not contact a person who has a lawyer about the matter, and the lawyer answers for staff. Deception is never allowed. Tell your lawyer. Public posts he made may be saved, with no contact.',
        },
      },
      {
        say: 'Now the tool that ties it all together. A chronology is a table of events in date order, each with its source. It is the case on one page.',
        board: {
          title: 'The chronology',
          lines: [
            'Date and time · Event · Source · Notes',
            '3/14/25 3:42 PM · Van enters intersection · Police rpt p.2',
            'One event per row; facts, not conclusions',
            'Every row cites its source: document and page',
            'Mark gaps and conflicts; never pick a winner',
          ],
        },
      },
      { say: 'A fact is what happened: the van entered on a yellow light. A conclusion is a judgment: the driver was reckless. In the chronology, only facts.' },
      {
        lab: {
          title: 'Build the chronology',
          at: 2,
          intro: 'Come to the research slates. Marisol has five sources open for the Torres case. We will turn them into chronology rows.',
          steps: [
            {
              do: 'Read the police report',
              see: 'It says the crash happened at 3:42 PM at Dunmore and 5th. It says the driver, Lee, “stated he did not see the plaintiff’s car.” Row one: 3/14/25, 3:42 PM, crash. Source: report, page 2.',
            },
            {
              do: 'Read Maya’s phone log',
              ask: 'Her phone shows a 911 call at 3:47 PM. The report says the crash was at 3:42. How do you enter it?',
              replies: [
                'Change the crash to 3:47 so they agree',
                'Enter both times with their sources and flag the five-minute gap',
                'Leave out the call',
              ],
              right: 1,
              why: 'Never change a source to make it fit. Record both facts with their sources and flag the gap for the lawyer. A five-minute gap may be nothing, or it may matter.',
            },
            {
              do: 'Read the ER record',
              see: 'It says Maya arrived by ambulance at 4:20 PM with neck pain and a wrist injury. Row: 3/14/25, 4:20 PM, arrival at the ER. Source: hospital record, page 1.',
            },
            {
              do: 'Read the follow-up note',
              ask: 'Maya next saw a doctor on March 29. Which note belongs in the “Notes” column of that row?',
              replies: [
                'Maya was not hurt that badly',
                'Gap in treatment: no visit recorded between March 14 and March 29',
                'Maya is lying about her pain',
              ],
              right: 1,
              why: 'A gap in treatment is a fact the other side will use. Record it plainly, and say nothing about what it means. Opinions about Maya’s honesty never go in the chronology.',
            },
            {
              do: 'Read the pay stub',
              see: 'It shows Maya missed five shifts. Rows are added for each missed day, source: employer’s pay record. The chronology now shows the injury and its cost on one page.',
            },
          ],
          record: 'In your own words: why does each row of a chronology cite a source?',
          after: 'Every row can be checked, and every gap is flagged. That is a chronology a lawyer can trust.',
        },
      },
      {
        solve: {
          title: 'The gap in treatment',
          prompt: 'The crash was March 14. Maya next saw a doctor on March 29. Both dates are in 2025. How many days after the crash was the follow-up visit?',
          answer: 15,
          unit: 'days',
          hints: [
            'Count from March 14 to March 29. The first date does not count; the last one does.',
            'March 29 minus March 14 is 15.',
          ],
          solution: 'Both dates are in March, so subtract the days: 29 − 14 = 15 days.',
          after: 'Fifteen days. You do not argue about it in the chronology. You just put the number there.',
        },
      },
      { say: 'One more thing. A statute of limitations sets how long a person has to sue, and each state sets its own. The lawyer fixes the date; you calendar it.' },
      {
        note: {
          prompt: 'In your own words: write two chronology rows from a made-up event in your own life, each with a source.',
          example: '5/2/25, 9:00 AM — Dentist visit. Source: appointment email.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: the lawyer decides to sue, and you start drafting. The complaint, the summons and the first discovery are all built from forms.' },
    ],
    recap: [
      'Investigation starts from what must be proven and from sources: the client, witnesses, official, medical and employment records, and public sources.',
      'Preserve fast what disappears fast: video, vehicles, phones. Medical records need the patient’s signed HIPAA authorization.',
      'Interview with open questions, never coach, and never contact a person who has a lawyer about the case.',
      'A chronology lists facts in date order, one event a row, each with a source. Flag gaps and conflicts; do not resolve them.',
    ],
    words: [
      { term: 'chronology', means: 'a table of case events in date order, each with its source' },
      { term: 'preservation letter', means: 'a letter asking the other side to keep evidence that may matter to the case' },
      { term: 'HIPAA authorization', means: 'a patient’s signed permission for a provider to release her medical records' },
      { term: 'witness statement', means: 'a written account of what a witness saw or heard, often signed by the witness' },
      { term: 'source', means: 'the document, person or record a fact comes from' },
      { term: 'statute of limitations', means: 'the deadline, set by each state’s law, for filing a particular kind of lawsuit' },
    ],
    homework: {
      deed: 'Build a ten-row chronology of one real week in your life',
      how: 'Pick a week of your own. Build a table with five columns: date, time, event, source, notes. Fill ten rows from real sources such as texts, receipts, calendar entries and emails, and write the source on every row. Mark one gap or conflict between sources and flag it without deciding which is right. Use only your own information.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'para301-2',
    title: 'Drafting pleadings and discovery from forms',
    minutes: 14,
    goals: [
      'Name the parts of a complaint and a summons and what each is for',
      'Draft from a form without leaving the last case’s facts in it',
      'Write discovery requests that are specific and count the days they run',
    ],
    steps: [
      {
        say: 'The investigation is done and the lawyer has decided to sue. Now the case enters the court, and you will draft much of what is filed.',
        board: {
          title: 'PARA 301 · Lesson 2: Pleadings and Discovery',
          lines: [
            'The complaint and its parts',
            'The summons and serving it',
            'Drafting from forms, safely',
            'Interrogatories, requests for documents and admissions',
          ],
        },
      },
      { say: 'A lawsuit begins when the plaintiff files a complaint. The pleadings are the first papers: the complaint, and the defendant’s answer.' },
      {
        say: 'A federal complaint has a few standard parts, set by Rules 8 and 10. Each one has a job, and a form will have every one of them in place.',
        board: {
          title: 'The complaint',
          lines: [
            'Caption: court, parties, case number, title',
            'Why this court has power (jurisdiction)',
            'Facts, in short numbered paragraphs',
            'Counts: each legal claim, with its facts',
            'Demand for relief, signature block, jury demand',
          ],
        },
      },
      { say: 'The caption names the court and the parties. Paragraphs are numbered, so an answer can respond to each: “admitted,” “denied,” or “no knowledge.”' },
      { say: 'Jurisdiction is a short statement of why this court may hear the case. In federal court: a federal question, or different states and over $75,000.' },
      { say: 'The lawyer signs the complaint under Rule 11, which says the claims have a basis in fact and law. You draft, and the lawyer reads every word.' },
      {
        say: 'Next, the summons. The clerk issues one for each defendant. It tells the defendant to answer, and by when. It goes out with the complaint.',
        board: {
          title: 'Serving the defendant',
          lines: [
            'A summons for each defendant, from the clerk',
            'Served with the complaint by someone 18 or older, not a party',
            'Serve within 90 days of filing (Rule 4(m))',
            'File proof of service with the court',
            'Answer due 21 days after service (Rule 12)',
          ],
        },
      },
      { say: 'A defendant may also agree to waive formal service. Then the time to answer is 60 days from when the request was sent. Check the rule for the details.' },
      {
        check: {
          ask: 'A defendant is served with a federal complaint on a Tuesday, with no waiver. How long does the defendant have to answer, in general?',
          replies: [
            '10 days',
            '14 days',
            '21 days',
            '90 days',
          ],
          right: 2,
          why: 'The general rule in Rule 12(a)(1)(A)(i) is 21 days after service. A waiver gives 60 days. Ninety days is the time to serve, not to answer.',
        },
      },
      {
        say: 'Now forms. Firms keep form complaints, and courts publish forms for some filings. They save hours, and they have a trap you now know well.',
        board: {
          title: 'Drafting from a form',
          lines: [
            'Start from the clean form, never an old case',
            'Fill from the case facts sheet, not from memory',
            'Search for [brackets] and the last case’s names',
            'Check the court’s local rules: format and page limits',
            'Give the lawyer a clean copy to review',
          ],
        },
      },
      {
        lab: {
          title: 'Fill and check a complaint form',
          at: 0,
          intro: 'Come to the demonstration table. The firm’s negligence form is open, and the Torres facts sheet lies beside it. Let us fill it carefully.',
          steps: [
            {
              do: 'Fill the caption from the facts sheet',
              see: 'Court, Maya Torres as plaintiff, Orion Delivery Co. and the driver, Ben Lee, as defendants, and a blank for the case number: the clerk assigns it at filing.',
            },
            {
              do: 'Search the form for leftovers',
              ask: 'Paragraph 12 still says “Plaintiff Obi was struck on Route 9.” What do you do?',
              replies: [
                'Fix that paragraph; the rest is probably fine',
                'Fix it, then search the whole form for every other old name, date and place',
                'Leave it; the lawyer will notice',
              ],
              right: 1,
              why: 'One leftover means there may be more. Search for the old names, places, dates and brackets throughout, then read it once more as a stranger.',
            },
            {
              do: 'Check the paragraphs against the facts sheet',
              see: 'Each fact paragraph traces to the chronology: the date, the intersection, the injuries. You note a source beside each in your own draft notes, not in the filed text.',
            },
            {
              do: 'Prepare a summons for each defendant',
              ask: 'There are two defendants. How many summonses are needed?',
              replies: ['One, for both', 'Two, one for each defendant', 'None until they answer'],
              right: 1,
              why: 'The clerk issues a summons for each defendant, since each must be served and each has a deadline of its own to answer.',
            },
            {
              do: 'Give the packet to the lawyer',
              see: 'The lawyer reads the complaint, changes a paragraph, and signs. You then e-file it and calendar the 90-day service deadline. Pleadings go out only with her signature.',
            },
          ],
          record: 'In your own words: what are three things you search for in a form before it goes to the lawyer?',
          after: 'Careful drafting, a clean form, and a lawyer’s signature. That is how pleadings are really made.',
        },
      },
      {
        say: 'Once the case is on file comes discovery, the exchange of information. The rules give each side tools, and you will draft requests for most of them.',
        board: {
          title: 'The written discovery tools',
          lines: [
            'Interrogatories (Rule 33): questions answered under oath; 25 max',
            'Requests for production (Rule 34): documents, ESI, things',
            'Requests for admission (Rule 36): admit or deny one fact',
            'Answers due in 30 days after service',
            'No requests before the 26(f) conference (few exceptions)',
          ],
        },
      },
      { say: 'Be careful with requests for admission. If the other side does not answer in 30 days, each matter is admitted. That cuts both ways, so calendar it.' },
      { say: 'A good request is specific. “All documents about the crash” invites an objection. “Dispatch records for van 14 on March 14” gets a straight answer.' },
      {
        solve: {
          title: 'Count the days to the answer',
          prompt: 'Our interrogatories are handed to opposing counsel on Monday, June 2, 2025. Answers are due 30 days after service. On what date are they due? Give the month and day.',
          answer: 'July 2',
          accept: ['July 2, 2025', 'Jul 2', 'Wednesday, July 2', '7/2', '7/2/2025', 'July 2nd'],
          hints: [
            'Do not count June 2. Count the next day as day 1.',
            'June has 30 days, so day 28 is June 30. Day 30 is two days into July. July 2, 2025 is a Wednesday, so no weekend rule applies.',
          ],
          solution: 'Exclude the day of service, so June 3 is day 1. June 30 is day 28, July 1 is day 29, July 2 is day 30. July 2, 2025 is a Wednesday, so the deadline is July 2.',
          after: 'Wednesday, July 2. It goes on the calendar with two reminders before it.',
        },
      },
      {
        check: {
          ask: 'Which is the best request for admission?',
          replies: [
            'Admit that Lee drove carelessly and the crash was his fault',
            'Admit that on March 14, 2025, Lee was driving van 14 at Dunmore and 5th',
            'Admit everything in the police report and Maya’s medical records',
            'Admit you owe Maya damages',
          ],
          right: 1,
          why: 'A request for admission works best as one plain fact that can be admitted or denied. Opinions, big bundles and legal conclusions invite objections.',
        },
      },
      {
        code: {
          kind: 'write',
          title: 'Draft two requests for production',
          prompt: 'In Torres v. Orion Delivery, write two specific requests for production aimed at driver Lee’s phone use on March 14, 2025, between 3:00 and 4:00 PM. Each should begin “All documents” and name what you want.',
          starter: 'All documents about this case and everything Lee did.',
          tests: [
            { name: 'Begins requests with “All documents”', count: 'All documents', min: 2, flags: 'i' },
            { name: 'Names the date, March 14, 2025', uses: 'March 14, 2025', flags: 'i' },
            { name: 'Asks about the phone: call, text or phone records', uses: 'phone|text message|call log|cell', flags: 'i' },
            { name: 'Names the time window', uses: '3:00|4:00|3 ?(PM|p\\.m\\.)', flags: 'i' },
            { name: 'Is not overbroad', lacks: 'everything|this (case|lawsuit)|any and all', flags: 'i' },
            { name: '25 to 90 words', words: [25, 90] },
          ],
          hints: [
            'Make each request about one thing: phone records in one, text messages and app use in the other.',
            'Name Lee, the date and the time window in each.',
            'Avoid “everything” and “this case.” They make a request easy to object to.',
          ],
          solution: 'All documents showing Ben Lee’s cell phone calls and texts between 3:00 PM and 4:00 PM on March 14, 2025, including carrier call logs. All documents showing any app use on Lee’s phone between 3:00 PM and 4:00 PM on March 14, 2025.',
          review: 'A good request begins “All documents,” names what is wanted (phone records, texts, app use), the person, the date and the time window. It avoids “everything,” “any and all,” and “this case,” which invite an objection that it is overbroad.',
          after: 'Specific, bounded and easy to answer. That is a request a judge would enforce.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you search a form for old names even after you have filled in the new ones?',
          look: ['old', 'client', 'confidential', 'search', 'form'],
          model: 'A form carries the last case’s facts in places a quick look misses. One leftover name or fact is a breach of another client’s confidence and an embarrassment, so you search the whole document before the lawyer sees it.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: the answers come back, and a deposition is taken. You will learn to keep track of it all and to summarize testimony.' },
    ],
    recap: [
      'A complaint has a caption, a statement of jurisdiction, numbered fact paragraphs, counts, and a demand for relief. The lawyer signs under Rule 11.',
      'Each defendant gets a summons, served with the complaint within 90 days. The answer is generally due 21 days after service.',
      'Draft from a clean form, fill from the facts sheet, and search for leftover names and brackets. Local rules govern format.',
      'Interrogatories, document requests and admissions are due in 30 days. Make requests specific, and calendar every deadline.',
    ],
    words: [
      { term: 'complaint', means: 'the first pleading, which starts a lawsuit by stating the plaintiff’s claims and the relief sought' },
      { term: 'summons', means: 'a court document, issued by the clerk, ordering a defendant to answer within a set time' },
      { term: 'interrogatory', means: 'a written question one side sends the other, to be answered under oath' },
      { term: 'request for production', means: 'a written demand that the other side produce documents, ESI or things' },
      { term: 'request for admission', means: 'a request that the other side admit or deny a single fact; unanswered, it is deemed admitted' },
      { term: 'caption', means: 'the heading of a court paper naming the court, the parties, the case number and the paper’s title' },
      { term: 'pleading', means: 'a formal first paper in a case, such as a complaint or an answer' },
    ],
    homework: {
      deed: 'Find a real complaint on PACER or a state court site and mark it up',
      how: 'Search a free source such as CourtListener (its RECAP archive) or your state court’s public site for a civil complaint. Read it, then mark and label its caption, jurisdiction statement, numbered facts, counts and demand for relief. Write down how many paragraphs it has and what each count claims. Use only public filings.',
      link: 'https://www.courtlistener.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'para301-3',
    title: 'Managing discovery and summarizing depositions',
    minutes: 14,
    goals: [
      'Track discovery with a log and spot a deficient response',
      'Describe what a paralegal does before, during and after a deposition',
      'Write a neutral page-and-line summary of testimony',
    ],
    steps: [
      {
        say: 'Discovery is where cases are won in the file room. Paper arrives in batches, deadlines multiply, and one missed date can cost the case.',
        board: {
          title: 'PARA 301 · Lesson 3: Managing Discovery',
          lines: [
            'The discovery log',
            'Reading responses: what is missing or evasive',
            'Depositions: before, during and after',
            'The deposition summary',
          ],
        },
      },
      { say: 'Start with a discovery log, a table with a row for every request sent or received. You build it on day one and update it every day.' },
      {
        say: 'Each row says what was served, when, how, when the answer is due, and what has happened since. A glance should show what needs attention.',
        board: {
          title: 'The discovery log',
          lines: [
            'Tool · Served on · By · Due · Received',
            'Interrogs set 1 · 6/2/25 · hand · 7/2/25 · 7/2/25',
            'Issues: what is missing or objected to',
            'Next step · Who · By when',
            'Mark duties in both directions: ours and theirs',
          ],
        },
      },
      { say: 'The log runs both ways. When the other side serves requests on our client, the same 30-day clock starts, and your log must show it.' },
      { say: 'Interrogatory answers come under oath, signed by the party, and any objection is signed by the lawyer. Check both signatures are there.' },
      {
        say: 'When responses come back, read them against the request. The questions are not a formality. Look for what was skipped.',
        board: {
          title: 'Reading a response',
          lines: [
            'Did every request get an answer?',
            'Are objections specific, not boilerplate?',
            'Do they say if documents are being withheld (Rule 34)?',
            'Signed under oath where required?',
            'Anything that conflicts with the chronology?',
          ],
        },
      },
      { say: 'If an answer is evasive or incomplete, the rules treat it as no answer. The first step is a deficiency letter from the lawyer, and often a call.' },
      { say: 'A motion to compel comes only after the lawyers confer in good faith; Rule 37(a)(1) requires a certificate saying so. The lawyer decides to file.' },
      {
        check: {
          ask: 'The other side answers our document request only with “objection: overbroad,” says nothing about withholding, and gives nothing. Best next step?',
          replies: [
            'File a motion to compel that day',
            'Log it, flag it, and give the lawyer the facts for a deficiency letter',
            'Ignore it, since they objected',
            'Send the other side the same objection',
          ],
          right: 1,
          why: 'Rule 34 asks a party to state whether responsive materials are being withheld. You log the response and flag the gap. The lawyer decides on a letter, a conferral, and any motion.',
        },
      },
      { say: 'Our client’s own answers need care too. Draft from what she told you, never guess, and let her read and sign. Update an answer if new facts turn up.' },
      {
        say: 'Now depositions: sworn testimony, answered out loud, with a court reporter taking it down. In federal court the usual limit is one day of seven hours.',
        board: {
          title: 'Depositions: the paralegal’s part',
          lines: [
            'Before: notice or subpoena, reporter, room, exhibits marked',
            'Before: an outline of documents to use',
            'During: keep the exhibits in order; note times',
            'After: order the transcript; calendar the review',
            'Summarize it for the lawyer, in neutral words',
          ],
        },
      },
      { say: 'The witness may read the transcript. Under Rule 30(e), if she asks before it ends, she has 30 days after notice to list changes and give reasons.' },
      { say: 'The original answers stay in the record. Changes go on an errata sheet that travels with them. A big change is a flag for the lawyer, not your edit.' },
      {
        check: {
          ask: 'After a deposition, Lee’s errata sheet changes “I glanced at it” to “I did not look at it.” What does the paralegal do?',
          replies: [
            'Replace the old answer in the transcript with the new one',
            'Throw the errata sheet away',
            'Keep both, note the change in the summary, and tell the lawyer',
            'Call Lee’s lawyer to object',
          ],
          right: 2,
          why: 'The original answer stays in the record beside the changes. Note it in the summary and flag it. Whether to challenge it is the lawyer’s call.',
        },
      },
      {
        say: 'Why summarize? A transcript runs hundreds of pages, and the lawyer must find one point in seconds. The most useful format is page-line.',
        board: {
          title: 'A page-line summary',
          lines: [
            '41:8–11 Admits glancing at phone for 1–2 seconds before',
            '   entering intersection. (Ex. 7: phone log)',
            '58:3 States he never touches his phone while driving.',
            'Neutral words, a page and line for each point',
            'Flag conflicts: “compare 41:9”',
          ],
        },
      },
      {
        lab: {
          title: 'Summarize testimony',
          at: 2,
          intro: 'Come to the research slates. Marisol has Lee’s deposition on screen. We will turn two passages into summary lines and check them against the file.',
          steps: [
            {
              do: 'Read page 41, lines 8 through 11',
              ask: 'Q: Did you look at your phone before entering? A: I glanced at it. Q: How long? A: A second, maybe two. Which summary line is best?',
              replies: [
                '41:8–11 Driver was texting and clearly negligent',
                '41:8–11 Says he glanced at his phone for a second or two before entering the intersection',
                '41:8–11 Talks about his phone',
              ],
              right: 1,
              why: 'A good line is neutral, specific and in his own terms. The first is a conclusion, and the last is too vague to help anyone find the point.',
            },
            {
              do: 'Read page 58, line 3',
              see: 'Q: Do you use your phone while driving? A: “I never touch my phone while driving.” That seems to conflict with the testimony at 41. Add a flag: “compare 41:9.”',
            },
            {
              do: 'Check the phone log exhibit',
              ask: 'Exhibit 7, the carrier log, shows a text sent at 3:41 PM. What goes in the summary?',
              replies: [
                'Nothing; it is not testimony',
                'A note linking 58:3 to Ex. 7 and the 3:41 PM text, for the lawyer',
                'A line calling Lee a liar',
              ],
              right: 1,
              why: 'A summary may point to related exhibits so the lawyer sees the conflict at once. State facts and sources. The lawyer decides what the conflict means.',
            },
            {
              do: 'Read the errata sheet that arrives later',
              see: 'It changes “I glanced at it” to “I did not look at it.” Both versions stay in the record. You add a note under 41:9 that the answer was changed on the errata sheet, and tell the lawyer.',
            },
          ],
          record: 'In your own words: why do we keep opinions out of a deposition summary?',
          after: 'Neutral lines, flagged conflicts, and sources. The lawyer can find the point and decide what to do with it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a deposition summary give a page and line for every point?',
          look: ['page', 'line', 'find', 'transcript', 'cite'],
          model: 'The page and line let the lawyer jump straight to the testimony, check the exact words, and cite it in a motion or at trial. A summary without them is only an opinion about what was said.',
        },
      },
      {
        code: {
          kind: 'write',
          title: 'Write a page-line summary entry',
          prompt: 'Summarize this testimony in one or two sentences, starting with the page and lines: 27:14 Q. What color was your light? 27:15 A. Yellow when I first saw it. 27:16 Q. How far from the line? 27:17 A. Maybe forty feet. 27:18 Q. Did you slow? 27:19 A. No, I thought I could make it.',
          starter: 'Lee obviously ran the light.',
          tests: [
            { name: 'Starts with the page and lines, like 27:14–19', uses: '27:14' },
            { name: 'Says the light was yellow', uses: 'yellow', flags: 'i' },
            { name: 'Gives the distance, forty feet', uses: 'forty|40', flags: 'i' },
            { name: 'Says he did not slow', uses: 'not slow|n.t slow|never slow|without slow|did not brake|didn.?t brake|no slow|not decelerate', flags: 'i' },
            { name: 'Stays neutral: no opinion words', lacks: 'obvious|clearly|reckless|negligent|careless|lied|liar|ran the light', flags: 'i' },
            { name: '12 to 55 words', words: [12, 55] },
          ],
          hints: [
            'Start with “27:14–19” so the lawyer can find the passage.',
            'Report what he said: the light was yellow, about forty feet away, and he did not slow down.',
            'Leave out how you feel about it. “Clearly” and “reckless” are opinions, not testimony.',
          ],
          solution: '27:14–19 States the light was yellow when he first saw it, about forty feet from the line. He did not slow because he thought he could make it.',
          review: 'A good entry begins with the page and line range, reports the yellow light, the distance of about forty feet and that he did not slow, in neutral words close to the testimony. It leaves out conclusions such as negligence.',
          after: 'The lawyer can use that line without checking the transcript first. Then she checks it anyway, and finds you were right.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, the last stage: everything you have gathered becomes exhibits, witnesses and the notebook that goes to trial.' },
    ],
    recap: [
      'Keep a discovery log of every request sent and received, with due dates, and update it daily. The 30-day clock runs both ways.',
      'Read each response against its request. Flag skipped, evasive or boilerplate answers; the lawyer decides on a letter, a conferral or a motion.',
      'A paralegal handles notice, reporter, exhibits and the transcript for a deposition. Changes on an errata sheet are flagged for the lawyer.',
      'A deposition summary is neutral and gives a page and line for each point. It flags conflicts with exhibits and does not give opinions.',
    ],
    words: [
      { term: 'discovery log', means: 'a table tracking each request and response: what, when, due date and next step' },
      { term: 'deficiency letter', means: 'a letter pointing out what is missing or inadequate in a discovery response' },
      { term: 'motion to compel', means: 'a request that the court order the other side to answer or produce' },
      { term: 'deposition', means: 'sworn out-of-court testimony taken with a court reporter' },
      { term: 'errata sheet', means: 'a witness’s list of changes to her transcript, with reasons' },
      { term: 'page-line summary', means: 'a summary that gives the page and lines of each point of testimony' },
    ],
    homework: {
      deed: 'Write a page-line summary of five minutes of a recorded talk',
      how: 'Choose a short public talk or interview with a transcript, such as a TED talk. Read about five minutes of the transcript and write a page-line style summary: a line number or timestamp, then one neutral sentence for each point. Write at least six entries, and flag one place where the speaker seems to contradict an earlier point.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'para301-4',
    title: 'Trial preparation: exhibits, witnesses, the notebook',
    minutes: 14,
    goals: [
      'Build an exhibit list and mark exhibits so each can be found and offered',
      'Prepare witnesses’ logistics, subpoenas and lists without coaching testimony',
      'Assemble a trial notebook and count a pretrial deadline backward',
    ],
    steps: [
      {
        say: 'The case is nearly ready for trial. Months of work come together now, and what you built in the first three lessons feeds every part.',
        board: {
          title: 'PARA 301 · Lesson 4: Trial Preparation',
          lines: [
            'Pretrial disclosures and deadlines',
            'Exhibits: choosing, marking, listing',
            'Witnesses: lists, subpoenas, logistics',
            'The trial notebook',
          ],
        },
      },
      { say: 'Judges set a schedule, and near the end comes a pretrial conference. The court’s order controls here, so read it twice and calendar every date.' },
      {
        say: 'Rule 26(a)(3) is the default. Unless the court orders otherwise, each side discloses its trial witnesses and exhibits at least 30 days before trial.',
        board: {
          title: 'Pretrial disclosures (Rule 26(a)(3))',
          lines: [
            'Witnesses: names, addresses, phone, will call or may call',
            'Deposition testimony to be offered',
            'Exhibits: each identified, will offer or may offer',
            'Due 30 days before trial, unless the court orders otherwise',
            'Objections due 14 days later, unless the court sets a time',
          ],
        },
      },
      { say: 'Now exhibits. An exhibit is a document or object offered as evidence. Start from the chronology and discovery file, and choose what proves each point.' },
      { say: 'Each exhibit gets a number before trial, marked on it. Courts differ: some give plaintiffs numbers and the defense letters. Follow the judge’s order.' },
      {
        say: 'An exhibit is not evidence until the judge admits it. The lawyer lays a foundation through a witness who can say what it is. Your list helps her plan.',
        board: {
          title: 'The exhibit list',
          lines: [
            'No. · Description · Bates · Witness · Admitted?',
            'PX 1 · Police report · TORRES0004–9 · Officer',
            'PX 2 · ER bill · TORRES0012–15 · Records custodian',
            'Look for gaps in numbering and duplicate numbers',
            'Mark documents both sides use: seek a stipulation',
          ],
        },
      },
      { say: 'Business records, like a hospital bill, usually come in through a custodian or a certification (Evidence Rules 803(6), 902(11)). Plan early.' },
      {
        check: {
          ask: 'You find a photograph of the intersection in the file. Nobody on the witness list took it or was there. What do you tell the lawyer?',
          replies: [
            'Nothing; photos need no foundation',
            'It needs a witness who can say it is fair; she can add one or seek a stipulation',
            'That the photo is useless and should be dropped',
            'That the judge will assume it is accurate',
          ],
          right: 1,
          why: 'Evidence must be authenticated, often by a witness who knows the scene and can say the photo is fair and accurate. Flag the gap early, so the lawyer can solve it.',
        },
      },
      {
        lab: {
          title: 'Build the exhibit list',
          at: 0,
          intro: 'Come to the demonstration table. The Torres file is laid out here. Let us select, mark and list the exhibits, and check the list for gaps.',
          steps: [
            {
              do: 'Sort the documents by point they prove',
              see: 'The crash report shows what happened. The ER bill and the treatment notes show injury and cost. The pay stub shows lost wages. Each point has at least one exhibit.',
            },
            {
              do: 'Mark the first three exhibits',
              ask: 'Following the order that numbers plaintiff exhibits, what does the crash report get?',
              replies: ['PX 1', 'Exhibit A', 'Defense Exhibit 1'],
              right: 0,
              why: 'In this court’s order, plaintiff exhibits are numbered and defense exhibits lettered. Always follow the order of the judge in front of you; some courts use another scheme.',
            },
            {
              do: 'Check the draft list',
              ask: 'The list shows PX 1, PX 2, PX 4, PX 5. What do you do?',
              replies: [
                'Nothing; skipped numbers are normal',
                'Find PX 3: it was dropped, moved, or never listed, and fix the list before it is served',
                'Renumber PX 4 and 5 and say nothing',
              ],
              right: 1,
              why: 'A gap may mean a missing document, or a duplicate. Find out which before the list is served. Renumbering quietly can break every reference to the old numbers.',
            },
            {
              do: 'Compare with the other side’s list',
              see: 'Both lists include the police report. Marking it as a joint exhibit, by stipulation, saves a witness and court time. You flag it for the lawyer to propose.',
            },
          ],
          record: 'In your own words: why is the exhibit list checked for gaps before it is served?',
          after: 'A clean list is half the work of a trial. The lawyer can go straight to what she needs.',
        },
      },
      { say: 'Demonstratives, like a timeline chart, come from the evidence and must be accurate. Check the judge’s order on whether they are disclosed first.' },
      {
        say: 'Witnesses next. Your lists and logistics matter, and your line stays clear: the lawyer prepares the witness, never you.',
        board: {
          title: 'Witnesses: what you do',
          lines: [
            'Keep the witness list: contact, availability, notes',
            'Subpoena (Rule 45): served with a day’s fee and mileage',
            'Arrange travel, parking, time and place',
            'Collect each one’s prior statements and exhibits',
            'Never tell a witness what to say',
          ],
        },
      },
      { say: 'Friendly non-party witnesses are often subpoenaed anyway. A subpoena is the court’s order, and it protects the schedule if a witness wavers.' },
      {
        say: 'And the trial notebook, the lawyer’s control panel. Paper or digital, it holds everything she may need within a few seconds.',
        board: {
          title: 'The trial notebook',
          lines: [
            'Pleadings and the judge’s orders',
            'Chronology and discovery responses',
            'A tab for each witness: outline, statements, summary',
            'Exhibit list and copies',
            'Motions, jury instructions, courtroom and contacts',
          ],
        },
      },
      { say: 'Pack the courtroom kit too: copies for the judge, the witness and the other side, spare chargers, tape, a stapler. Little things can stop a trial.' },
      {
        solve: {
          title: 'Counting back from trial',
          prompt: 'Trial begins Monday, September 14, 2026. Pretrial disclosures are due at least 30 days before trial. Counting back as Rule 6(a) says, on what date must they be served? Give the month and day.',
          answer: 'August 14',
          accept: ['Aug 14', 'Aug. 14', 'August 14, 2026', 'Friday, August 14', '8/14', '8/14/2026', 'August 14th'],
          hints: [
            'Counting back 30 days from September 14 lands on August 15.',
            'August 15, 2026 is a Saturday. Counting backward, a weekend moves the date earlier, not later: the Friday before.',
          ],
          solution: 'Sept. 14 minus 30 days is Aug. 15, 2026, a Saturday. Under Rule 6(a), when counting back, move to the earlier day that is not a weekend or holiday: Friday, Aug. 14.',
          after: 'Backward counts go the other way on a weekend. A paralegal who knows that can save the case.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what are the three things you would put first in the trial notebook, and why?',
          example: 'The judge’s trial order, the exhibit list, and the witness list.',
        },
      },
      {
        check: {
          ask: 'A friendly witness asks you, “What should I say when they ask about the light?” What do you say?',
          replies: [
            '“Say it was yellow.”',
            '“Tell the truth in your own words; the attorney will go over what to expect.”',
            '“Say you do not remember.”',
            '“Just agree with whatever the plaintiff said.”',
          ],
          right: 1,
          why: 'A witness must testify honestly in her own words. Shaping testimony is wrong, and preparing the witness is the lawyer’s job. You may arrange the meeting.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the class. From the first interview to the last tab, you carry the file. Keep it honest, keep it clean, and keep every date on the calendar.' },
    ],
    recap: [
      'Under Rule 26(a)(3), pretrial disclosures of witnesses and exhibits are due at least 30 days before trial unless the court says otherwise.',
      'Choose exhibits from the chronology, number them as the judge’s order says, list them, and check the list for gaps and duplicates.',
      'Evidence needs foundation. Flag documents and photos that lack a witness, and propose stipulations for exhibits both sides use.',
      'The trial notebook holds orders, chronology, witnesses and exhibits. You manage logistics and subpoenas, and never coach testimony.',
    ],
    words: [
      { term: 'exhibit', means: 'a document or object offered to the court as evidence' },
      { term: 'foundation', means: 'the showing, usually through a witness, that an exhibit is what it claims to be' },
      { term: 'stipulation', means: 'an agreement between the parties, such as that an exhibit is authentic' },
      { term: 'subpoena', means: 'a court order requiring a person to testify or produce documents' },
      { term: 'pretrial disclosures', means: 'the lists of trial witnesses and exhibits each side serves before trial' },
      { term: 'trial notebook', means: 'the lawyer’s organized binder or file of everything needed at trial' },
    ],
    homework: {
      deed: 'Build a mock exhibit list and notebook index for a made-up case',
      how: 'Invent a small case, such as a dispute over a security deposit. Write a list of eight exhibits, each with a number, a description and the witness who could identify it. Then write a trial notebook index of at least eight tabs. Check the exhibit numbers for gaps, and write a one-line note on how each tab would be used. Use no real people.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'para301-5',
    title: 'Practice: chronologies with conflicts and bad clocks',
    minutes: 14,
    goals: [
      'Record two sources that disagree without choosing a winner',
      'Correct a camera clock and a UTC time stamp to the local time',
      'Write chronology rows that give facts, sources and flags',
    ],
    steps: [
      {
        say: 'Welcome to Unit 2. In Unit 1 you learned the chronology. Now you practice it where it gets hard: sources that disagree and clocks that lie.',
        board: {
          title: 'PARA 301 · Lesson 5: Chronologies Under Pressure',
          lines: [
            'Unit 2 · Practice: the same skills on harder material',
            'When two sources disagree',
            'When the clock itself is wrong',
            'Rows you can hand to the lawyer with confidence',
          ],
        },
      },
      { say: 'Real files are messy. Witnesses remember differently, cameras run fast, and phone companies report in a time zone nobody in town uses.' },
      {
        say: 'A good paralegal expects three trouble spots. Learn their names, and you will spot them in minutes instead of weeks.',
        board: {
          title: 'Three trouble spots',
          lines: [
            'Conflict: two sources say different things',
            'Gap: a stretch of time with nothing recorded',
            'Bad clock: a time stamp that is off, or in another zone',
            'Flag each one in the Notes column',
            'Never settle one yourself; the lawyer decides',
          ],
        },
      },
      { say: 'Start with a conflict. Witness Omar Hale told the officer the light “had just turned red.” Witness Dana Pruitt’s statement says “yellow.”' },
      { say: 'You do not choose. Enter two rows, one for each statement, each with its own source, and write “conflict: red vs. yellow” in both Notes.' },
      { say: 'Then ask how each person knows. Someone who watched the light is firsthand. Someone repeating a story is secondhand.' },
      {
        check: {
          ask: 'A coworker tells you, “Lee told me he was texting when it happened.” How do you record it?',
          replies: [
            'As a fact: Lee was texting at 3:42 PM',
            'Leave it out, since it is only gossip',
            'As a secondhand report, with the coworker as source, flagged for the lawyer',
            'Ask the coworker to say it was firsthand',
          ],
          right: 2,
          why: 'Record what the source actually said, labeled secondhand, and flag it. The lawyer may want to interview the coworker. Never upgrade a source, and never throw one away.',
        },
      },
      {
        say: 'A gap works the same way. If Maya saw no doctor for fifteen days, enter both visits and flag the gap in Notes. Do not explain it away.',
        board: {
          title: 'Entering a gap',
          lines: [
            '3/14/25, 4:20 PM · ER arrival · hospital record p. 1',
            '3/29/25 · Next doctor visit · clinic note p. 1',
            'Notes: no treatment recorded 3/15 to 3/28',
            'The gap is a fact too; leave the reasons out',
          ],
        },
      },
      {
        say: 'Now the bad clock. Every device keeps its own time, and small errors are real. One minute can change who entered an intersection first.',
        board: {
          title: 'Fixing a time stamp',
          lines: [
            'Camera: compare its clock to a trusted clock the same day',
            'Fast clock: subtract the error. Slow clock: add it',
            'Carrier and server logs are often in UTC',
            'Eastern Daylight Time (March to Nov.) is UTC minus 4 hours',
            'Write the fix in Notes: “camera 4:30 fast”',
          ],
        },
      },
      { say: 'Ask who measured the error and when. A technician’s note that the camera ran 4 minutes 30 seconds fast, checked that day, is a source too. Cite it.' },
      {
        lab: {
          title: 'Reconcile three sources',
          at: 2,
          intro: 'Come to the research slates. Marisol has the Torres light conflict, the carrier log and the camera video open. Let us fix the rows.',
          steps: [
            {
              do: 'Enter the two witness rows',
              see: 'Row one: Hale, report page 3, “light had just turned red.” Row two: Pruitt, statement page 1, “yellow.” Both rows carry the note “conflict: red vs. yellow.”',
            },
            {
              do: 'Read the carrier log',
              ask: 'The log says Lee’s last text went out at 19:41 UTC on March 14, 2025, in Eastern time. What is the local time?',
              replies: ['11:41 AM', '3:41 PM', '5:41 PM'],
              right: 1,
              why: 'The crash was during daylight time, so Eastern is UTC minus 4. 19:41 minus 4 hours is 15:41, or 3:41 PM. One minute before the crash, so flag it for the lawyer.',
            },
            {
              do: 'Read the technician’s note',
              see: 'The technician wrote that the camera showed 3:47:00 PM when his phone, set from the network, showed 3:42:30 PM. So the camera runs 4 minutes 30 seconds fast.',
            },
            {
              do: 'Decide what the row says',
              ask: 'The video shows impact at 3:47:10 PM. What goes in the row?',
              replies: [
                'Impact at 3:47:10 PM, as the video shows',
                'Impact at 3:42:40 PM, with the camera error and its source in Notes',
                'Drop the video; its clock is wrong',
              ],
              right: 1,
              why: 'Correct the time and show your work. Keep the video’s stamp in the Notes so anyone can check the math. A flawed clock is fixed, not discarded.',
            },
          ],
          record: 'In your own words: why do you keep the original time stamp in the Notes after you correct it?',
          after: 'The corrected time matches the police report, and every number can be traced. That is a chronology a lawyer can rely on.',
        },
      },
      { say: 'Look at what you just did. You kept the source, showed the math and let the lawyer see the difference. That is what makes a row trustworthy.' },
      {
        solve: {
          title: 'Fix a camera time',
          prompt: 'A different camera, at the gas station next door, shows the van passing at 3:41:20 PM. The same technician found that camera runs 2 minutes 15 seconds slow. What was the actual time? Give hours, minutes and seconds with PM.',
          answer: '3:43:35 PM',
          accept: ['3:43:35', '15:43:35', '3:43:35PM', '3:43:35 pm'],
          hints: [
            'A slow clock shows too little time, so you add the error to get the real time.',
            '3:41:20 plus 2 minutes is 3:43:20. Then add the remaining 15 seconds.',
          ],
          solution: 'The camera is slow, so it shows a time earlier than the real one. Add the error: 3:41:20 + 2:15 = 3:43:35 PM.',
          after: 'The van passed the gas station about a minute after the crash time. Note the distance too.',
        },
      },
      {
        check: {
          ask: 'You corrected a fast camera clock. Where should you put the original stamp and the fix?',
          replies: [
            'Nowhere; only the corrected time matters',
            'In the Notes column, with the technician’s note as source',
            'On a separate sheet only the lawyer sees',
            'In the Event column, replacing the facts',
          ],
          right: 1,
          why: 'The Notes column keeps the original, the adjustment and the source in one row. Anyone, including an expert, can check the arithmetic later.',
        },
      },
      { say: 'Now write the rows yourself. Use only the facts I give you, and no word that judges. If a time is only approximate, say “about.”' },
      {
        code: {
          kind: 'write',
          title: 'Write three chronology rows',
          prompt: 'Write three rows, each starting with a date and time, using only these facts: Hale told the officer the light had just turned red (report p. 3); Pruitt’s statement says yellow (statement p. 1); the ER record shows arrival at 4:20 PM (hospital record p. 1). Use “Source:” and flag the conflict.',
          starter: 'The driver was reckless and ran the light.\nMaya got to the hospital.',
          tests: [
            { name: 'Gives the crash time, 3:42 PM', uses: '3:42' },
            { name: 'Gives the ER arrival, 4:20 PM', uses: '4:20' },
            { name: 'Cites a source in each row', count: 'Source:', min: 3, flags: 'i' },
            { name: 'Flags the conflict in the Notes', uses: 'conflict|disagree|differ', flags: 'i' },
            { name: 'Gives facts, not conclusions', lacks: 'reckless|careless|negligent|at fault|lying', flags: 'i' },
            { name: '40 to 120 words', words: [40, 120] },
          ],
          hints: [
            'Row one: the crash at about 3:42 PM. Row two: the two witness statements. Row three: the ER arrival.',
            'Put “Source:” and the document and page in each row. Add “Notes: conflict, red vs. yellow” to the witness rows.',
          ],
          solution: '3/14/25, about 3:42 PM. Van and car collide at Dunmore and 5th. Source: police report p. 2.\n3/14/25, about 3:42 PM. Hale says the light had just turned red; Pruitt says yellow. Source: report p. 3; statement p. 1. Notes: conflict, red vs. yellow.\n3/14/25, 4:20 PM. Maya arrives at the ER by ambulance. Source: hospital record p. 1.',
          review: 'Each row is a date and time, a plain fact and a source. The conflict is flagged, not settled, and no row gives a conclusion such as reckless or at fault.',
          after: 'Plain facts, each with its source, and the conflict flagged. A lawyer can start from this.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you record both witness statements instead of picking the more believable one?',
          look: ['lawyer', 'conflict', 'source', 'decide', 'both'],
          model: 'Deciding who is believable is the lawyer’s job, and a judge or jury decides it at trial. I record both with sources and flag the conflict, so nothing is lost and the lawyer can investigate.',
        },
      },
      { say: 'Keep one habit from today. Every time you fix, convert or flag something, write down how, so the next reader can check you.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next time we practice the court papers: complaints that state facts, and counting deadlines the way the rules do.' },
    ],
    recap: [
      'When sources conflict, record each one with its own source and flag the conflict. Never choose a winner.',
      'Label a source firsthand or secondhand. Never upgrade a secondhand report into a fact.',
      'Fix a camera clock by the measured error, and convert UTC to local time. Keep the original stamp in Notes.',
    ],
    words: [
      { term: 'conflict', means: 'two sources that say different things about the same fact' },
      { term: 'firsthand', means: 'from someone who personally saw or heard the thing' },
      { term: 'secondhand', means: 'from someone repeating what another person said' },
      { term: 'UTC', means: 'Coordinated Universal Time, the world’s reference time that many logs use' },
      { term: 'clock drift', means: 'the slow gain or loss of time by a device’s clock' },
    ],
    homework: {
      deed: 'Build a ten-row chronology from a real court opinion',
      how: '1. On CourtListener, find a published opinion in a car-crash or injury case that states the facts. 2. Make a table: Date and time, Event, Source, Notes. 3. Enter ten events, each citing the page of the opinion. 4. Flag any conflict or gap in Notes. 5. Save the sheet. Use public opinions only.',
      link: 'https://www.courtlistener.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'para301-6',
    title: 'Practice: pleadings and deadlines without errors',
    minutes: 14,
    goals: [
      'Rewrite a conclusion as a short numbered paragraph of facts',
      'Count a federal deadline, including a weekend landing',
      'Catch the common service mistakes before they cost the case',
    ],
    steps: [
      {
        say: 'Today you practice the court papers. Two skills carry the day: drafting facts, and counting time exactly as the rules say.',
        board: {
          title: 'PARA 301 · Lesson 6: Pleadings and Deadlines',
          lines: [
            'Facts, not adjectives, in every paragraph',
            'Counting days under Rule 6(a)',
            'Who may serve, and who may not',
            'A last read before the lawyer sees it',
          ],
        },
      },
      { say: 'Federal Rule 8 asks for a short and plain statement of the claim. Courts want enough facts to make the claim plausible, not labels and conclusions.' },
      { say: 'Two Supreme Court cases, Twombly (2007) and Iqbal (2009), are why. A paragraph that only says “the defendant was negligent” can be dismissed.' },
      { say: 'So every paragraph does one small job: it tells the reader a fact the defendant can admit or deny. Facts first; the law comes in the counts.' },
      {
        say: 'Compare a weak paragraph with a strong one. The strong one says what happened, who, where and when, and it carries one fact.',
        board: {
          title: 'Weak and strong paragraphs',
          lines: [
            'Weak: “Lee was a careless driver.”',
            'Strong: “At about 3:42 PM on March 14, 2025, Lee drove van 14',
            'into the intersection of Dunmore and 5th.”',
            'One fact a paragraph, so an answer can admit or deny it',
            'Keep adjectives and law for the lawyer',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence belongs in a paragraph of a complaint’s facts?',
          replies: [
            'Orion Delivery is a reckless company',
            'Lee failed to use reasonable care',
            'Lee was driving van 14 on a delivery for Orion at the time',
            'Maya will suffer for the rest of her life',
          ],
          right: 2,
          why: 'It is a plain fact that can be admitted or denied. “Reckless” and “failed to use reasonable care” are conclusions, and the future is a prediction. Those belong in counts or in proof.',
        },
      },
      {
        code: {
          kind: 'write',
          title: 'Rewrite two paragraphs',
          prompt: 'Rewrite the two bad paragraphs as numbered paragraphs 12 and 13 of facts. Facts sheet: about 3:42 PM, March 14, 2025; Ben Lee driving Orion van 14 on a delivery; Dunmore and 5th; the van struck Maya’s car; Maya reached the ER by ambulance at 4:20 PM.',
          starter: '12. Lee was a careless and reckless driver who ruined Maya’s life.\n13. Orion is a bad company that never trains anyone.',
          tests: [
            { name: 'Numbers paragraphs 12 and 13', count: '^\\s*1[23]\\.', min: 2, flags: 'm' },
            { name: 'Gives the time, 3:42 PM', uses: '3:42' },
            { name: 'Names van 14 and the intersection', uses: 'van 14', flags: 'i' },
            { name: 'Says Maya reached the ER at 4:20 PM', uses: '4:20' },
            { name: 'Uses no conclusions or adjectives', lacks: 'careless|reckless|ruined|bad company|never trains', flags: 'i' },
            { name: '30 to 100 words', words: [30, 100] },
          ],
          hints: [
            'Use only the facts sheet. Do not add any fact it does not give.',
            'Paragraph 12 can be the crash. Paragraph 13 can be Maya’s trip to the ER.',
          ],
          solution: '12. At about 3:42 PM on March 14, 2025, Ben Lee was driving Orion van 14 on a delivery. The van entered the intersection of Dunmore and 5th and struck Maya Torres’s car.\n13. Maya Torres was taken by ambulance to the emergency room and arrived at 4:20 PM.',
          review: 'Each numbered paragraph holds plain facts from the facts sheet: time, date, driver, vehicle, place and result. No adjectives such as careless or reckless, and nothing invented.',
          after: 'Plain facts, one idea each. The defendant can admit or deny every line.',
        },
      },
      { say: 'Now counting. Rule 6(a) gives the method for counting days. Learn it by heart; missed deadlines cause many malpractice claims.' },
      {
        say: 'The method has four steps. Follow them in order every time, even when the date looks easy.',
        board: {
          title: 'Counting days: Rule 6(a)',
          lines: [
            '1. Leave out the day of the event that starts the clock',
            '2. Count every day after it, weekends and holidays too',
            '3. Count the last day',
            '4. If it lands on a weekend or legal holiday, go to the next day',
            'Mail adds 3 days (Rule 6(d)); e-service adds none',
          ],
        },
      },
      { say: 'Worked case: Lee is served Wednesday, September 3, 2025. Twenty-one days later is Wednesday, September 24, a weekday, so that is the deadline.' },
      { say: 'Before you try one, a warning. Do not count the day the paper was filed, and do not count a day twice. Most errors are off by one.' },
      {
        solve: {
          title: 'Count the service deadline',
          prompt: 'The Torres complaint is filed on Monday, January 12, 2026. Rule 4(m) gives 90 days to serve the defendants. What is the last day to serve? Give the month and day.',
          answer: 'April 13',
          accept: ['April 13, 2026', 'Apr 13', '4/13', '4/13/2026', 'Monday, April 13', 'April 13th'],
          hints: [
            'Do not count January 12. Day 1 is January 13.',
            '90 days after January 12 is Sunday, April 12. Rule 6(a)(1)(C) says what to do when the last day is a Sunday.',
          ],
          solution: 'Day 1 is January 13. Ninety days later is Sunday, April 12, 2026. Under Rule 6(a)(1)(C), when the last day is a Saturday, Sunday or legal holiday, the period runs to the next day: Monday, April 13.',
          after: 'Monday, April 13. Still, the firm sets its own serve-by date much earlier. Never plan to use the last day.',
        },
      },
      { say: 'Notice the firm’s own habit. A good paralegal sets a serve-by date a month before the rule’s last day, and a reminder before that.' },
      {
        check: {
          ask: 'Maya’s brother, 30, offers to hand Lee the summons and complaint. Maya herself wants to do it. Who may serve under Rule 4(c)?',
          replies: [
            'Only Maya, since she is the plaintiff',
            'Only a sheriff or a process server',
            'Neither one, since they are both family',
            'Her brother, as an adult who is not a party; Maya may not',
          ],
          right: 3,
          why: 'Rule 4(c)(2): any person at least 18 who is not a party may serve. Maya is a party, so she cannot. A professional server is still wise, because proof of service is easier.',
        },
      },
      {
        say: 'Always file proof of service. If a defendant ignores the case, the court will not enter a default without it.',
        board: {
          title: 'Service checklist',
          lines: [
            'A summons issued for each defendant',
            'Server is 18 or older and not a party',
            'Summons and complaint served together',
            'Proof of service signed and filed',
            'Answer date counted from the day of service',
          ],
        },
      },
      {
        check: {
          ask: 'Our requests go to defense counsel by e-mail, with written consent. Does Rule 6(d) add 3 days to the response time?',
          replies: [
            'Yes, 3 days for any service not in person',
            'No; since 2016 electronic service adds no days under Rule 6(d)',
            'Yes, but only on weekends',
            'Yes, 10 days for e-mail service',
          ],
          right: 1,
          why: 'Rule 6(d) adds 3 days after service by mail, by leaving with the clerk, or by other consented means, but not for electronic service. Do not add days that the rule does not give.',
        },
      },
      { say: 'Good. Notice that you added nothing the facts sheet did not give. The lawyer signs under Rule 11, so every fact must have a source behind it.' },
      {
        note: {
          prompt: 'Write the four steps of counting days in your own words, and say what you do when the last day is a Sunday.',
          example: 'Skip the start day, count every day, count the last day. If it lands on a weekend or holiday, move to the next business day.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'One more habit: before the lawyer sees any paper, read it once as a stranger. Next time: the answers come back, and you check them.' },
    ],
    recap: [
      'A complaint’s fact paragraphs state one plain fact each. Conclusions and adjectives belong to the lawyer’s counts.',
      'Count days under Rule 6(a): skip the start day, count every day, and move off a weekend or holiday.',
      'A party cannot serve. Anyone 18 or older who is not a party may. Always file proof of service.',
      'Mail adds 3 days to a deadline under Rule 6(d). Electronic service adds none.',
    ],
    words: [
      { term: 'plausible', means: 'enough facts that the claim could be true; the standard for a complaint' },
      { term: 'Rule 6(a)', means: 'the federal rule that says how to count days in a time period' },
      { term: 'proof of service', means: 'a signed statement filed with the court showing how and when papers were served' },
      { term: 'default', means: 'a judgment against a defendant who does not answer in time' },
      { term: 'legal holiday', means: 'a day, such as a federal holiday, that the rules count as a weekend for deadlines' },
    ],
    homework: {
      deed: 'Write six deadline-counting problems and solve them with Rule 6',
      how: '1. Read Rule 6(a) and 6(d) at Cornell’s Legal Information Institute. 2. Write six problems: 21, 30 and 90 days from a date you choose. 3. Make one end on a Saturday and one on a federal holiday. 4. Solve each with a calendar and write the rule you used. 5. Save the page.',
      link: 'https://www.law.cornell.edu/rules/frcp/rule_6',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'para301-7',
    title: 'Practice: discovery responses, objections and the log',
    minutes: 14,
    goals: [
      'Read an objection and find what it fails to say',
      'Count a response deadline when the request went by mail',
      'Write a neutral note that flags a gap for the lawyer',
    ],
    steps: [
      {
        say: 'Today you work with the paper that comes back. The skill is reading closely and writing down exactly what is missing, in a way the lawyer can use.',
        board: {
          title: 'PARA 301 · Lesson 7: Discovery in Motion',
          lines: [
            'Reading objections word by word',
            'What Rule 34 requires a response to say',
            'Counting a deadline for a mailed request',
            'The note to the lawyer',
          ],
        },
      },
      { say: 'Here is a real-style response. Request 3 asks for Lee’s phone records, March 14, 2025, 3:00 to 4:00 PM. One paragraph comes back.' },
      {
        say: 'It says: “Objection: overbroad, unduly burdensome, vague. Subject to and without waiving, Defendants will produce responsive documents.”',
        board: {
          title: 'The response to Request 3',
          lines: [
            '“Objection: overbroad, unduly burdensome, vague.',
            'Subject to and without waiving these objections,',
            'Defendants will produce responsive documents.”',
            'No date. No list. No word on what is withheld.',
          ],
        },
      },
      { say: 'Notice the problems. The request was one hour of one phone, so “overbroad” is a stretch. And “will produce” gives no date.' },
      {
        say: 'Rule 34(b)(2) is the yardstick. It asks several things of a response, and a paralegal checks each one in turn.',
        board: {
          title: 'What a Rule 34 response must do',
          lines: [
            'State the grounds for each objection with specificity',
            'Say which part is objected to, and answer the rest',
            'State whether any responsive materials are being withheld',
            'Give a date for production, or say production is today',
            'Be signed by the lawyer (Rule 26(g))',
          ],
        },
      },
      {
        check: {
          ask: 'Which part of the Request 3 response most clearly fails Rule 34?',
          replies: [
            'It was typed instead of handwritten',
            'It gives no date and does not say whether anything is withheld',
            'It was sent by e-mail',
            'It mentions the word “objection”',
          ],
          right: 1,
          why: 'Since 2015 an objection must say whether responsive materials are being withheld, and a response must set a reasonable date for production. This one does neither.',
        },
      },
      { say: 'Notice what the response gives us: a promise, and nothing to hold it to. Log it as an open item, with a date to follow up.' },
      { say: 'Also read what the response does not mention. If it cites a privilege, the rules require a privilege log describing what is withheld. Is one promised?' },
      {
        code: {
          kind: 'write',
          title: 'Write the note to the lawyer',
          prompt: 'Write a short note to the lawyer about the response to Request 3. Say what the response says, name what is missing under Rule 34, and leave the next step to her. Do not tell her what to file.',
          starter: 'The other side is dodging. We should file a motion right away.',
          tests: [
            { name: 'Names Request 3', uses: 'Request (No\\. ?)?3', flags: 'i' },
            { name: 'Cites Rule 34', uses: 'Rule 34', flags: 'i' },
            { name: 'Says no date is given', uses: 'date', flags: 'i' },
            { name: 'Raises withholding', uses: 'withh', flags: 'i' },
            { name: 'Leaves the decision to the lawyer', lacks: 'should file|motion right away|dodging', flags: 'i' },
            { name: '40 to 110 words', words: [40, 110] },
          ],
          hints: [
            'Quote the response in a few words, then list what it leaves out.',
            'End by saying you have logged it and will draft a deficiency letter if she wants one.',
          ],
          solution: 'Defendants’ response to Request 3, Lee’s phone records for March 14, 2025, from 3:00 to 4:00 PM, objects as overbroad, burdensome and vague, then says they will produce responsive documents. Under Rule 34(b)(2), it gives no date for production and does not say whether anything is being withheld. I have logged it and flagged it. Please tell me if you would like a deficiency letter drafted.',
          review: 'A good note quotes the response briefly, names what Rule 34 requires and the response omits (a date, a statement on withholding), and leaves the next step to the lawyer. It does not argue or recommend a motion.',
          after: 'Short, accurate and neutral. The lawyer can decide in one minute.',
        },
      },
      { say: 'Keep notes like that factual. A note that argues belongs in the lawyer’s letter, not in the file. You report, and the lawyer decides.' },
      {
        say: 'Now deadlines. When our requests go out, their clock starts, and when theirs come in, ours does. Both go on the log, with how each was served.',
        board: {
          title: 'A discovery log row',
          lines: [
            'Tool and number: Interrogatories, set 1',
            'Served on, and how: 2/4/26, mail',
            'Due: 3/9/26 (30 days + 3 for mail)',
            'Received: blank until it comes',
            'Issues and next step: who does what by when',
          ],
        },
      },
      { say: 'Worked case: requests hand-delivered Friday, May 1, 2026. Thirty days later is Sunday, May 31, so the answer is due Monday, June 1.' },
      {
        solve: {
          title: 'Count the response date for a mailed request',
          prompt: 'Our interrogatories were mailed on Wednesday, February 4, 2026. Responses are due 30 days after service, and Rule 6(d) adds 3 days for mail. What is the due date? Give the month and day.',
          answer: 'March 9',
          accept: ['March 9, 2026', 'Mar 9', '3/9', '3/9/2026', 'Monday, March 9', 'March 9th'],
          hints: [
            'Thirty days after February 4 is March 6, a Friday. That date alone would be the deadline if the requests were hand-delivered.',
            'Now add the 3 days for mail, and check whether the new date is a weekday.',
          ],
          solution: 'February has 28 days in 2026. Day 30 is Friday, March 6. Add 3 days for mail under Rule 6(d): Monday, March 9, a weekday, so no further move is needed.',
          after: 'Monday, March 9. Calendar it with two reminders, and write “mail +3” in the log.',
        },
      },
      { say: 'Log the method too. If you write “mail +3,” the next person knows why the date is not 30 days. Dates without reasons get “fixed” by mistake.' },
      {
        check: {
          ask: 'Our set of interrogatories has 17 questions. The rule allows 25 including subparts. How many more can we serve without permission?',
          replies: [
            'None; one set is all that is allowed',
            '8, if no question hides discrete subparts',
            '25 more, because each set is separate',
            '13, because the total is 30',
          ],
          right: 1,
          why: 'Rule 33(a)(1) caps interrogatories at 25 per party, subparts included. Seventeen leaves 8, and discrete subparts could use some of them. Count with care before serving more.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is “subject to and without waiving” by itself not a good enough response?',
          look: ['withheld', 'date', 'specific', 'rule', 'produce'],
          model: 'It tells us nothing. It does not say what is being withheld, what the objections cover or when documents will come. Rule 34 asks a response to be specific, so I flag it for the lawyer.',
        },
      },
      { say: 'Calendar a follow-up for every promise to produce. Promises are easy to forget, and the date is yours to track.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next time: sworn testimony. You will practice a page-line summary and counting exhibit pages exactly.' },
    ],
    recap: [
      'Read objections word by word. A Rule 34 response must give specific grounds, say what is withheld and set a date.',
      'Write the note to the lawyer in plain, neutral words: what the response says, what is missing and the rule. She decides what to do.',
      'Count a mailed request’s deadline as 30 days plus 3 for mail, then check that the date is a weekday.',
    ],
    words: [
      { term: 'objection', means: 'a formal reason a party gives for not answering a request fully' },
      { term: 'boilerplate', means: 'standard wording copied into every response without regard to the request' },
      { term: 'deficiency letter', means: 'a lawyer’s letter pointing out what is missing from a discovery response' },
      { term: 'privilege log', means: 'a list describing documents withheld as privileged, without revealing their contents' },
    ],
    homework: {
      deed: 'Build a discovery log for a made-up case with ten entries',
      how: '1. Invent a small case, such as a landlord and tenant dispute. 2. In a spreadsheet, make columns: Tool, Served on, Method, Due, Received, Issues, Next step. 3. Enter ten entries, five yours and five theirs. 4. Use a formula to compute each due date, adding 3 days for mail. 5. Highlight any date that falls on a weekend and fix it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'para301-8',
    title: 'Practice: deposition summaries and exact page counts',
    minutes: 14,
    goals: [
      'Write a page-line summary entry that stays neutral',
      'Count the pages in a Bates range without an off-by-one error',
      'Check a deposition against the seven-hour limit',
    ],
    steps: [
      {
        say: 'Today is a drill day for sworn testimony. A good summary is accurate, short and neutral, and a good page count is exact. Both reward careful habits.',
        board: {
          title: 'PARA 301 · Lesson 8: Precision Drills',
          lines: [
            'Page-line entries from a transcript',
            'Neutral words: say, testify, state',
            'Bates ranges and the off-by-one trap',
            'The seven-hour limit',
          ],
        },
      },
      { say: 'A page-line summary is a map of the transcript. Each entry gives the pages and lines, then one or two sentences of what was said.' },
      {
        say: 'Here is the shape. The cite comes first, written page, colon, line. Then the sentence says who testified to what, and nothing more.',
        board: {
          title: 'A page-line entry',
          lines: [
            '31:3–31:10',
            'Lee testified his phone was in the cup holder. He said he',
            'glanced at it once, when the app spoke, for “a second,',
            'maybe two,” as he came up on Dunmore.',
            'Quote key words; do not add adjectives',
          ],
        },
      },
      {
        say: 'Use verbs that report: testified, stated, said, described. Avoid verbs that judge: admitted, conceded, confessed.',
        board: {
          title: 'Report, do not judge',
          lines: [
            'Use: testified, stated, said, described',
            'Avoid: admitted, claimed, conceded, confessed',
            'Quote the witness’s own key words',
            'One or two sentences an entry',
            'Cite page and line for every point',
          ],
        },
      },
      {
        check: {
          ask: 'Lee says he “glanced” at his phone. Which summary verb is the most neutral?',
          replies: [
            'Lee admitted he glanced at his phone',
            'Lee confessed to glancing at his phone',
            'Lee testified he glanced at his phone',
            'Lee conceded that he glanced at his phone',
          ],
          right: 2,
          why: 'Testified reports what he said. Admitted, confessed and conceded each add a judgment, and they make the summary read as if the firm has taken a side.',
        },
      },
      { say: 'Quote a few key words. “A second, maybe two” says more than any paraphrase, and it is exact. Do not quote more than you need.' },
      { say: 'Now you do one. You will see the transcript lines on your writing desk, and you will turn them into one entry.' },
      {
        code: {
          kind: 'write',
          title: 'Summarize page 31',
          prompt: 'Write one page-line entry for these lines of Lee’s deposition: 31:3 Q. Where was your phone? 31:4 A. In the cup holder. 31:5 Q. Did you look at it? 31:6 A. Once. The navigation app spoke and I glanced down. 31:8 A. A second, maybe two. 31:10 A. Coming up on Dunmore.',
          starter: 'Q. Where was your phone?\nA. In the cup holder.\nQ. Did you look at it?\nA. Once.',
          tests: [
            { name: 'Starts with the page and line cite', uses: '31:3', flags: 'i' },
            { name: 'Mentions the cup holder', uses: 'cup holder', flags: 'i' },
            { name: 'Mentions the navigation app', uses: 'navigation', flags: 'i' },
            { name: 'Reports the length, a second or two', uses: 'second', flags: 'i' },
            { name: 'Uses neutral words', lacks: 'admit|confess|concede|lied|lying|obviously|careless', flags: 'i' },
            { name: 'Is a summary, not Q and A lines', lacks: '^\\s*(Q|A)\\.', flags: 'm' },
            { name: '25 to 80 words', words: [25, 80] },
          ],
          hints: [
            'Begin with 31:3–31:10, then one or two sentences with “Lee testified.”',
            'Include the cup holder, the navigation app, “a second, maybe two,” and Dunmore.',
          ],
          solution: '31:3–31:10. Lee testified his phone was in the cup holder. He said he looked at it once, when the navigation app spoke, for “a second, maybe two,” as he was coming up on Dunmore.',
          review: 'A good entry has the page and line cite, a neutral verb such as testified, the key facts (cup holder, navigation app, a second or two, Dunmore) and no adjectives, judgments or Q and A lines.',
          after: 'Accurate, short and neutral. The lawyer can find the page in seconds.',
        },
      },
      { say: 'Check yourself by finding each fact on the page. If you cannot point to the line, take it out of the summary.' },
      { say: 'Next, counting pages. Every page produced carries a Bates number, a prefix and a counter. TORRES0100 is the one hundredth page.' },
      { say: 'Here is the trap. A range from page 100 through page 187 is not 187 minus 100 pages. Both ends count, so you must add one.' },
      {
        solve: {
          title: 'Count a Bates range',
          prompt: 'The other side’s production is stamped DEF0100 through DEF0187. How many pages is that?',
          answer: 88,
          unit: 'pages',
          hints: [
            'Subtract the first number from the last: 187 minus 100.',
            'The page numbered 100 is also in the range, so add one to your subtraction.',
          ],
          solution: '187 − 100 = 87. Both end pages are in the range, so add 1: 88 pages. Check with a tiny range: 100 through 101 is two pages, not one.',
          after: 'Eighty-eight pages. Check that against the cover letter before you log it.',
        },
      },
      { say: 'The same plus-one habit works for hours, days and pages. Whenever both ends of a range count, add one to your subtraction.' },
      {
        say: 'Always check a production for gaps. If a letter says pages 100 to 187 but you find 100 to 150 and 160 to 187, ten pages are missing.',
        board: {
          title: 'Checking a production',
          lines: [
            'Count the pages: last minus first, plus one',
            'Look for skipped numbers and duplicates',
            'Compare to the cover letter and the request',
            'Log what came, and what did not',
            'Flag any gap at once',
          ],
        },
      },
      {
        check: {
          ask: 'A production letter says DEF0100–DEF0187. You find DEF0100–0150 and DEF0161–0187. How many pages are missing?',
          replies: ['10', '11', '37', '61'],
          right: 0,
          why: 'Pages 151 through 160 are missing. That is 160 − 151 + 1 = 10 pages. Remember to add one for the end pages. Flag the gap to the lawyer.',
        },
      },
      {
        check: {
          ask: 'Lee’s deposition has been on the record for 6 hours 45 minutes, breaks excluded. The lawyer wants more questions. What is the rule?',
          replies: [
            'Rule 30(d)(1) allows one day of 7 hours, unless the parties agree or the court orders more',
            'There is no limit in federal court',
            'The limit is 3 hours for any deposition',
            'Time spent on breaks counts toward the limit',
          ],
          right: 0,
          why: 'Under Rule 30(d)(1), a deposition is limited to one day of 7 hours unless the parties stipulate or the court orders otherwise. The paralegal keeps the clock and tells the lawyer.',
        },
      },
      {
        note: {
          prompt: 'Write the Bates counting rule in a sentence, with a tiny example, and name the verb you will use for what a witness said.',
          example: 'Last minus first, plus one: pages 5 to 7 is three pages. I will write “testified.”',
        },
      },
      { say: 'When a transcript arrives, the witness has 30 days to read it and send corrections on an errata sheet. Calendar that date too.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'That finishes the practice unit. Next, Unit 3: how the work is done on the job, starting with the day a new client calls.' },
    ],
    recap: [
      'A page-line entry gives the cite, then one or two neutral sentences using verbs like testified and stated.',
      'A Bates range counts both end pages: last minus first, plus one. Always compare to the cover letter.',
      'A federal deposition is generally limited to one day of 7 hours on the record. Keep the clock.',
    ],
    words: [
      { term: 'page-line summary', means: 'a summary of testimony that cites each point by page and line of the transcript' },
      { term: 'Bates number', means: 'a unique number stamped on each page produced in a lawsuit' },
      { term: 'on the record', means: 'taken down by the court reporter, as opposed to breaks and off-record talk' },
      { term: 'errata sheet', means: 'the list of corrections a witness may make to a transcript after reading it' },
    ],
    homework: {
      deed: 'Write a page-line summary of three pages of a public transcript',
      how: '1. Open an oral-argument transcript on the Supreme Court’s website, which is public. 2. Choose three pages. 3. Write page-line entries for each exchange, in neutral verbs only. 4. Count your cites against the transcript twice. 5. Save the summary with the transcript’s name and date.',
      link: 'https://www.supremecourt.gov',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'para301-9',
    title: 'On the job: opening a new injury case',
    minutes: 14,
    goals: [
      'Take an intake, run a conflict check and open a file correctly',
      'Calendar a limitations deadline the lawyer has set, with reminders',
      'Write the handoff email that tells the lawyer what she needs to know',
    ],
    steps: [
      {
        say: 'Welcome to Unit 3, the work itself. Each lesson is one realistic day on the job. Today, a new client calls, and the file must be opened right.',
        board: {
          title: 'PARA 301 · Lesson 9: Opening a New Case',
          lines: [
            'Unit 3 · On the Job: how the work is done today',
            'The intake: what to gather',
            'The conflict check and the engagement letter',
            'The limitations date, and the handoff to the lawyer',
          ],
        },
      },
      { say: 'Dana Whitfield calls the firm. On November 10, 2025, she slipped on a wet floor at Greenway Market and broke her wrist. You take the intake.' },
      {
        say: 'An intake is a structured conversation. A form keeps you from forgetting the questions that matter months later.',
        board: {
          title: 'The intake sheet',
          lines: [
            'Name, phone, e-mail, best time to call',
            'Date, time and place; what happened, in her words',
            'Injuries, treatment so far, who treated her',
            'Witnesses, photos, store reports, insurance',
            'Has she talked to anyone else, or signed anything?',
          ],
        },
      },
      { say: 'Listen and write. Never say “you have a great case” or “you will win.” Only the lawyer can evaluate a case, and promises can hurt the client.' },
      { say: 'Before the firm agrees to anything, it runs a conflict check. It searches its database for the client, the other side and anyone else involved.' },
      {
        check: {
          ask: 'The conflict check shows Greenway Market LLC’s parent company was once a client of the firm. What do you do?',
          replies: [
            'Open the file anyway; it was a long time ago',
            'Tell the lawyer, with the details, and hold the file until she decides',
            'Tell Dana the firm cannot take her case',
            'Delete the old client’s record',
          ],
          right: 1,
          why: 'Deciding whether a conflict exists is the lawyer’s call. Your job is to find it, report it fully and wait. Never delete records, and never accept or turn down a case yourself.',
        },
      },
      {
        say: 'If the lawyer accepts, a signed engagement letter comes first. It says who the client is, what the firm will do and how fees work.',
        board: {
          title: 'Opening the file: checklist',
          lines: [
            'Conflict check cleared by the lawyer',
            'Engagement letter signed and saved',
            'Medical and other authorizations signed',
            'Case number and folders set up in the system',
            'Deadlines on the calendar',
          ],
        },
      },
      { say: 'The most important entry is the statute of limitations, the last date to sue. Miss it and the claim can be lost forever, whatever the facts.' },
      {
        say: 'The law differs by state and by kind of claim. The lawyer sets the date. You enter it, with reminders, and you put the rule’s name next to it.',
        board: {
          title: 'The limitations date',
          lines: [
            'Set by state law and the kind of claim; check your state',
            'Many states allow two or three years for injury; some differ',
            'Claims against a government can need notice in months',
            'The lawyer confirms the date; you calendar it',
            'Add reminders at six months, 90 days and 30 days before',
          ],
        },
      },
      {
        check: {
          ask: 'The lawyer tells you the limitations period is two years from the injury. Where do you put it?',
          replies: [
            'In Dana’s intake sheet, only',
            'On the firm calendar, with the rule, reminders and the lawyer’s initials',
            'In a sticky note on your monitor',
            'Nowhere until the case is filed',
          ],
          right: 1,
          why: 'A deadline must sit in the firm’s shared calendar where others see it, with the rule it comes from and reminders well ahead. A note on a monitor is how deadlines get missed.',
        },
      },
      { say: 'Evidence at a store vanishes fast. Video is often recorded over in days or weeks. The lawyer sends a preservation letter right away.' },
      {
        lab: {
          title: 'Open the Whitfield file',
          at: 2,
          intro: 'Come to the research slates. Marisol has the new intake, the firm’s checklist and the calendar open. Let us open the file in order.',
          steps: [
            {
              do: 'Run the conflict search',
              see: 'You search Whitfield, Dana; Greenway Market LLC; and the store’s address. The system returns no matches. You note the date, the names searched and the result, and send it to the lawyer.',
            },
            {
              do: 'Check the engagement letter',
              ask: 'The letter is signed, but the medical authorization is blank. What do you do?',
              replies: [
                'Request records anyway',
                'Ask Dana to sign the authorization first, and note it as outstanding',
                'Fill in her signature yourself',
              ],
              right: 1,
              why: 'Providers need the patient’s own signature. Never sign for a client. Note it as outstanding and follow up with her.',
            },
            {
              do: 'Enter the limitations date',
              see: 'The lawyer’s note says two years from the injury. You enter that date, with “state statute, per lawyer, initials,” and three reminders on the firm calendar.',
            },
            {
              do: 'Prepare the preservation letter',
              see: 'You draft the letter for the lawyer’s signature. It names the store, the aisle, the camera footage, the incident report and the cleaning log for November 10, 2025.',
            },
          ],
          record: 'In your own words: why does the file wait until the engagement letter is signed?',
          after: 'The file is open, the deadline is on the calendar, and nothing was promised. That is a good first day.',
        },
      },
      {
        solve: {
          title: 'Enter the limitations date',
          prompt: 'Dana was injured on Monday, November 10, 2025. The lawyer says the limitations period is two years from the injury. On what date does it run? Give the month, day and year.',
          answer: 'November 10, 2027',
          accept: ['Nov 10, 2027', '11/10/2027', 'Nov. 10, 2027', 'Wednesday, November 10, 2027', '11/10/27'],
          hints: [
            'Two years from a date lands on the same month and day, two years later.',
            'Check that November 10, 2027 is a weekday. The lawyer will still want an earlier internal date.',
          ],
          solution: 'Two years from November 10, 2025 is November 10, 2027, a Wednesday. The lawyer or the statute decides whether a weekend would push it. The firm also sets an internal target months earlier.',
          after: 'November 10, 2027. Reminders go in well before it, and the lawyer initials the entry.',
        },
      },
      { say: 'Now tell the lawyer. A good handoff email is short and has a pattern: who, what happened, what is done, what is outstanding, what needs her decision.' },
      {
        code: {
          kind: 'write',
          title: 'Write the handoff email',
          prompt: 'Write the handoff email to the lawyer. Include: client Dana Whitfield, the November 10, 2025 fall at Greenway Market, the limitations date you calendared (November 10, 2027, per her), the conflict search result, and what you need her to confirm.',
          starter: 'Hi. New client. I think she has a strong case, and we should sue soon.',
          tests: [
            { name: 'Names the client', uses: 'Whitfield' },
            { name: 'Gives the limitations date', uses: 'November 10, 2027', flags: 'i' },
            { name: 'Reports the conflict search', uses: 'conflict', flags: 'i' },
            { name: 'Asks the lawyer to confirm something', uses: 'confirm|please (let me know|approve|review)', flags: 'i' },
            { name: 'Gives no opinion on the case', lacks: 'strong case|should sue|will win|good case', flags: 'i' },
            { name: '50 to 130 words', words: [50, 130] },
          ],
          hints: [
            'Open with one line: new client, what happened, when.',
            'Then say what is done (conflict search, calendar) and what is outstanding (the authorization).',
          ],
          solution: 'Hi, a new intake: Dana Whitfield, injured November 10, 2025 when she slipped on a wet floor at Greenway Market. The conflict search on Whitfield and Greenway Market LLC returned no matches. I calendared the limitations date as November 10, 2027, per your note, with reminders. Outstanding: her signed medical authorization. Please confirm the date and let me know whether to send the preservation letter for your signature.',
          review: 'A good handoff names the client and the event, says what has been done and what is outstanding, gives the deadline and asks for the lawyer’s decision. It gives no opinion on the strength of the case.',
          after: 'Clear, complete and neutral. She can act on it in a minute.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you report a possible conflict to the lawyer instead of deciding it yourself?',
          look: ['lawyer', 'decide', 'conflict', 'client', 'report'],
          model: 'A conflict of interest is a legal judgment, and the lawyer is responsible for it. I find it, report it with the details and wait. If I decided myself, I could cost the client or the firm.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        say: 'Most firms do this in case management software, with a spreadsheet or calendar beside it. The tool matters less than the habits.',
        board: {
          title: 'The tools of intake',
          lines: [
            'Case management software: one record per client and matter',
            'Calendar: shared, with reminders, visible to the team',
            'Spreadsheet: lists and tallies you build yourself',
            'Templates: engagement letter, authorization, intake sheet',
            'Habit: write down what you did, when, and why',
          ],
        },
      },
      { say: 'Next time: getting evidence from people who are not in the case at all, and the paper that makes them hand it over.' },
    ],
    recap: [
      'An intake gathers the facts on a form. You gather and you listen, and you never evaluate the case or promise a result.',
      'The lawyer clears conflicts and the engagement letter comes first. Never open a file, sign for a client or accept a case on your own.',
      'Calendar the limitations date the lawyer sets, with the rule and reminders. Many states differ, so check yours.',
      'A handoff email says who, what happened, what is done, what is outstanding and what you need decided.',
    ],
    words: [
      { term: 'intake', means: 'the first interview and form that gather a new client’s facts' },
      { term: 'conflict check', means: 'a search of the firm’s records for any interest that could conflict with a new case' },
      { term: 'engagement letter', means: 'the signed agreement setting out the client, the work and the fees' },
      { term: 'statute of limitations', means: 'the law setting the last date by which a claim can be filed' },
      { term: 'preservation letter', means: 'a letter asking someone to keep evidence they hold' },
    ],
    homework: {
      deed: 'Build a one-page intake sheet and test it on a made-up accident',
      how: '1. Make a one-page intake form with the fields from today’s board. 2. Invent a small accident and fill it in. 3. Add a calendar event for a made-up two-year deadline, with reminders at six months, 90 days and 30 days. 4. Write a five-line handoff email about the made-up client. 5. Save all three. Use no real people.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'para301-10',
    title: 'On the job: preserving evidence and subpoenaing records',
    minutes: 14,
    goals: [
      'Draft a preservation letter that names exactly what to keep',
      'Choose the right tool for evidence held by a party or an outsider',
      'Assemble a subpoena packet and track its costs',
    ],
    steps: [
      {
        say: 'Back to Torres v. Orion Delivery. The lawyer wants Lee’s phone records and the van’s GPS data. One is held by a party, the other by a stranger.',
        board: {
          title: 'PARA 301 · Lesson 10: Getting the Evidence',
          lines: [
            'Preserving what exists',
            'Parties and non-parties: different tools',
            'The Rule 45 subpoena packet',
            'Costs and the custodian’s certification',
          ],
        },
      },
      { say: 'Keeping evidence is a duty once suit is reasonably expected. Failing to take reasonable steps to keep e-data can bring remedies (Rule 37(e)).' },
      {
        say: 'A preservation letter, signed by the lawyer, tells the other side what to keep. The more exact it is, the harder it is to ignore.',
        board: {
          title: 'The preservation letter',
          lines: [
            'Who: the company, its drivers, its record keeper',
            'What: van 14 GPS and telematics, dispatch logs, dash camera',
            'Lee’s phone and its records for March 14, 2025',
            'Turn off automatic deletion; keep originals as they are',
            'A contact name and a date to confirm in writing',
          ],
        },
      },
      { say: 'The letter is a request, not a court order. If a party still destroys evidence, the lawyer can ask the court for a remedy. The letter shows they knew.' },
      {
        check: {
          ask: 'Orion’s dash cameras erase footage every 30 days. The crash was 10 days ago. What is the best step now?',
          replies: [
            'Wait until the complaint is filed',
            'Send the preservation letter at once, for the lawyer’s signature, and calendar a follow-up',
            'Ask Maya to call Orion',
            'Assume the video is already gone',
          ],
          right: 1,
          why: 'Twenty days remain, so speed matters. A letter naming the footage and the date should go out immediately, and you follow up in writing. Waiting for a complaint risks the video.',
        },
      },
      { say: 'Start with the easy way. A hospital will release Maya’s own records on her signed authorization, so a subpoena is for what asking cannot get.' },
      { say: 'The tool depends on who holds the evidence. A party like Orion gets a Rule 34 request. A non-party like Lee’s carrier cannot be asked that way.' },
      {
        say: 'For a non-party the tool is a subpoena under Rule 45. The lawyer issues it as an officer of the court, and you prepare the packet.',
        board: {
          title: 'Party or non-party?',
          lines: [
            'Orion, Lee: a party. Rule 34 request, Rule 33 questions',
            'Phone carrier, hospital, employer: a non-party',
            'Non-party documents: Rule 45 subpoena',
            'Non-party testimony: Rule 45 subpoena and a witness fee',
            'Ask first for records with the client’s signed authorization',
          ],
        },
      },
      { say: 'Two Rule 45 habits matter. Notice goes to the other parties before a documents subpoena is served. And it must not impose undue burden.' },
      {
        check: {
          ask: 'You need Lee’s phone carrier’s call and text logs. Carrier is not a party. How do you get them?',
          replies: [
            'A Rule 34 request to the carrier',
            'A Rule 45 subpoena to the carrier, after notice to the other parties',
            'Ask Orion to call the carrier',
            'A letter from the firm to the carrier, which must obey',
          ],
          right: 1,
          why: 'Rule 34 reaches only parties. A non-party is bound by a subpoena, which needs prior notice to the other parties. A letter is only a request.',
        },
      },
      { say: 'A carrier can sign a declaration that its records are authentic, as Evidence Rule 902(11) allows. That can save a records witness at trial.' },
      {
        lab: {
          title: 'Assemble the carrier subpoena packet',
          at: 0,
          intro: 'Come to the demonstration table. The carrier’s address, the lawyer’s order and a blank form lie here. Let us build the packet.',
          steps: [
            {
              do: 'Fill in the subpoena form',
              see: 'The form needs the court, the case, the carrier’s custodian of records, the date and place for production, and the lawyer’s signature. You prepare it; she signs.',
            },
            {
              do: 'Write the attachment that lists what to produce',
              ask: 'Which description is best for the attachment?',
              replies: [
                'All records of Lee’s phone',
                'Call and text logs, with times, for Lee’s number, March 14, 2025, 2:00 to 5:00 PM',
                'Whatever the carrier has on Lee',
              ],
              right: 1,
              why: 'Name the records, the number and a bounded window. A narrow request is easy to answer and hard to call burdensome. A vague one invites objections.',
            },
            {
              do: 'Add the certification form',
              see: 'A one-page declaration for the custodian to sign, saying the records are kept in the ordinary course and made at the time. You enclose it with the subpoena.',
            },
            {
              do: 'Send the notice to the other side',
              see: 'You prepare the notice and a copy of the subpoena for the defense lawyers, and log the date it goes out. The packet is not served until the lawyer approves.',
            },
          ],
          record: 'In your own words: why do you list a time window on the attachment?',
          after: 'The subpoena is specific, the certification is enclosed and the other side has notice. That is a clean packet.',
        },
      },
      { say: 'Notice what the packet does. It asks for little, explains itself and makes the answer easy. Recipients cooperate with clear, narrow requests.' },
      {
        solve: {
          title: 'Track the cost',
          prompt: 'The carrier sends 420 pages and charges $0.25 a page, plus a $35 processing fee. What is the total cost to record in the file?',
          answer: 140,
          unit: 'dollars',
          accept: ['$140', '140.00', '$140.00'],
          hints: [
            'First multiply the pages by the price per page.',
            '420 × 0.25 is $105. Then add the fee.',
          ],
          solution: '420 × $0.25 = $105. Add the $35 fee: $140. Enter it in the costs log with the date, the vendor and the invoice number.',
          after: '$140. Costs like this can sometimes be recovered after trial, so every one is logged.',
        },
      },
      {
        say: 'Log every cost as it happens: subpoena fees, transcripts, copies, filing fees. Receipts found a year later are receipts lost.',
        board: {
          title: 'The costs log',
          lines: [
            'Date · Vendor · What for · Amount · Invoice number',
            'Subpoena and witness fees; the process server',
            'Transcripts, copies and filing fees',
            'Scan the receipt into the file the same day',
            'Keep a running total at the top',
          ],
        },
      },
      {
        check: {
          ask: 'The carrier says producing the records will take 20 days. What do you do?',
          replies: [
            'Tell them 20 days is unacceptable',
            'Tell the lawyer, calendar the new date, and confirm in writing',
            'Serve a new subpoena at once',
            'Do nothing until the deadline',
          ],
          right: 1,
          why: 'Reasonable time is part of Rule 45. The lawyer may agree to an extension, and you record the agreement in writing so everyone is clear on the new date.',
        },
      },
      {
        code: {
          kind: 'write',
          title: 'Write the preservation paragraph',
          prompt: 'Write the key paragraph of a preservation letter to Orion Delivery for the lawyer’s signature. Ask it to keep the GPS data and dispatch logs for van 14 and Lee’s phone records for March 14, 2025. Be firm and polite.',
          starter: 'Preserve everything or we will sue you.',
          tests: [
            { name: 'Names van 14', uses: 'van 14', flags: 'i' },
            { name: 'Names the date, March 14, 2025', uses: 'March 14, 2025', flags: 'i' },
            { name: 'Names GPS and dispatch records', uses: 'GPS', flags: 'i' },
            { name: 'Asks it to preserve', uses: 'preserve|retain|keep', flags: 'i' },
            { name: 'Asks about automatic deletion', uses: 'automatic|auto-delet|overwrit', flags: 'i' },
            { name: 'Does not threaten', lacks: 'sue you|or else|will regret', flags: 'i' },
            { name: '45 to 120 words', words: [45, 120] },
          ],
          hints: [
            'Say what you ask them to keep: GPS and telematics, dispatch logs, and phone records.',
            'Ask them to turn off any automatic deletion, and ask for written confirmation by a date.',
          ],
          solution: 'We ask Orion Delivery Co. to preserve all records relating to March 14, 2025, including the GPS and telematics data and dispatch logs for van 14 and any records of Ben Lee’s cell phone for that day. Please suspend any automatic deletion or overwriting of these records, and keep them in their original form. We would appreciate written confirmation by the date in this letter.',
          review: 'A good paragraph names the vehicle, the date and the record types, asks that automatic deletion be turned off, and asks for written confirmation. It is firm and courteous, with no threats.',
          after: 'Specific and polite. A company’s lawyer can act on that the same day.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why can’t you ask a phone carrier for records with a Rule 34 request?',
          look: ['party', 'subpoena', 'Rule 45', 'carrier', 'non-party'],
          model: 'Rule 34 reaches only parties to the case. The carrier is an outsider, so I use a Rule 45 subpoena, after notice to the other parties, and a custodian’s certification to make the records usable.',
        },
      },
      { say: 'One last habit: write down every call to a carrier or company, with the date, the person’s name and what was promised.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next time: the numbers behind a claim, and the package that goes to the other side.' },
    ],
    recap: [
      'A duty to preserve starts when a suit is reasonably expected. A specific preservation letter, signed by the lawyer, goes out at once.',
      'Parties are asked under Rules 33 and 34. Non-parties need a Rule 45 subpoena, after notice to the other parties.',
      'A subpoena packet has the form, a bounded attachment, a certification form and a notice. The lawyer signs.',
      'Log every cost as it happens, and record any agreed change of a date in writing.',
    ],
    words: [
      { term: 'subpoena', means: 'a court order to produce documents or testify, which can bind a non-party' },
      { term: 'non-party', means: 'a person or company that is not one of the sides in the lawsuit' },
      { term: 'custodian of records', means: 'the person who keeps an organization’s records and can vouch for them' },
      { term: 'undue burden', means: 'a demand so costly or hard that a court may limit it' },
      { term: 'telematics', means: 'data a vehicle records about its speed, location and driving' },
    ],
    homework: {
      deed: 'Draft a preservation letter and a subpoena attachment for a made-up case',
      how: '1. Invent a made-up case, such as a contractor dispute. 2. Write a one-page preservation letter that names at least five kinds of records, a date range and an automatic deletion warning. 3. Write a subpoena attachment of three bounded requests to a made-up bank. 4. Check every request for a date window. 5. Save both. Use no real people or companies.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'para301-11',
    title: 'On the job: damages sheets and the demand package',
    minutes: 14,
    goals: [
      'Build a specials sheet that adds up and cites every bill',
      'Identify liens and billed-versus-paid questions for the lawyer',
      'Report totals to the lawyer without valuing the case',
    ],
    steps: [
      {
        say: 'Maya Torres is still treating, and the lawyer wants to know what the injury has cost so far. You build the numbers; she decides what they mean.',
        board: {
          title: 'PARA 301 · Lesson 11: Damages and the Demand',
          lines: [
            'Special damages: the bills and the lost pay',
            'The spreadsheet that adds up',
            'Liens: who may be owed from a settlement',
            'The package, and what you report',
          ],
        },
      },
      { say: 'Damages come in two broad kinds. Special damages are exact money losses, like bills and wages. General damages are pain and lost enjoyment of life.' },
      { say: 'The lawyer values the second kind. You document the first, accurately, because the other side will check every line.' },
      {
        say: 'A specials sheet is a simple spreadsheet, in Excel or Google Sheets. One row for every bill, and every row traceable to the page it came from.',
        board: {
          title: 'The specials sheet',
          lines: [
            'Provider · Dates of service · What for',
            'Amount billed · Amount paid by insurance · Balance',
            'Source: the Bates numbers of the bill',
            'Total row with a SUM formula, never typed by hand',
            'Check the total against the bills, once, then again',
          ],
        },
      },
      { say: 'Billed and paid are different numbers. A hospital may bill $4,820 and accept less from insurance. States differ on which counts, so record both.' },
      {
        check: {
          ask: 'The ER billed $4,820, and Maya’s health insurer paid $3,100. What goes in the sheet?',
          replies: [
            'Only $3,100, since that was paid',
            'Only $4,820, since that is the bill',
            'Both amounts in separate columns, with the source; the lawyer decides which counts',
            'Neither, until the case ends',
          ],
          right: 2,
          why: 'States differ on whether billed or paid amounts are recoverable. Record both with the source, and let the lawyer apply her state’s rule. Never choose for her.',
        },
      },
      { say: 'Lost wages are simple: hours missed times the hourly rate. Back them with pay records or an employer’s letter, and show the math in a cell.' },
      {
        say: 'Maya missed five shifts of eight hours at $18.50 an hour. Her ER bill was $4,820, the ambulance $1,150, therapy $2,640 and imaging $980.',
        board: {
          title: 'Torres: specials so far',
          lines: [
            'ER: $4,820 · Ambulance: $1,150',
            'Physical therapy, 12 visits: $2,640',
            'Imaging: $980',
            'Lost wages: 5 shifts × 8 hours × $18.50',
            'Total specials: medical plus wages',
          ],
        },
      },
      {
        solve: {
          title: 'Total the specials',
          prompt: 'Use the board. What is the total of Maya’s medical bills plus her lost wages? Medical: $4,820 + $1,150 + $2,640 + $980. Wages: 5 shifts × 8 hours × $18.50.',
          answer: 10330,
          unit: 'dollars',
          accept: ['$10,330', '10330.00', '$10,330.00'],
          hints: [
            'Medical bills first: add the four amounts. Then compute the wages: 5 × 8 = 40 hours.',
            'Medical is $9,590. Wages are 40 × $18.50 = $740. Now add them.',
          ],
          solution: 'Medical: 4,820 + 1,150 + 2,640 + 980 = $9,590. Wages: 5 × 8 = 40 hours; 40 × $18.50 = $740. Total specials: $9,590 + $740 = $10,330.',
          after: '$10,330. Put the formula in the sheet so the total updates as bills arrive.',
        },
      },
      { say: 'Now liens. A health insurer, a hospital or a government program that paid the bills may have a right to be repaid out of any settlement.' },
      {
        say: 'Medicare and Medicaid have their own rules, and ignoring them can be costly for the client. You identify who paid, and the lawyer handles the claims.',
        board: {
          title: 'Who may be owed',
          lines: [
            'Private health insurer or employer plan',
            'Medicare or Medicaid, if either paid',
            'A hospital with a lien under state law',
            'Ask the client early who paid each bill',
            'The lawyer decides how to handle each claim',
          ],
        },
      },
      {
        check: {
          ask: 'Maya says her health plan paid the ER bill. What do you tell the lawyer?',
          replies: [
            'Nothing; the plan has no claim',
            'That the plan may have a reimbursement claim, with the plan’s name and the amount paid',
            'That the case is now worth less',
            'That Maya must repay the plan at once',
          ],
          right: 1,
          why: 'Plans often have rights to repayment. Your job is to spot the issue and report the facts: who paid, how much and the plan’s name. The lawyer decides how to deal with it.',
        },
      },
      {
        say: 'The demand package goes to the other side or its insurer. The lawyer writes the letter and the demand figure. You assemble the support.',
        board: {
          title: 'The demand package',
          lines: [
            'Cover letter and amount: the lawyer’s work',
            'Short statement of the facts, citing the file',
            'Medical chronology and the records behind it',
            'The specials sheet, with bills attached',
            'Photos; only what helps and is properly labeled',
          ],
        },
      },
      { say: 'Settlement offers generally cannot be used to prove a claim’s validity or amount (Evidence Rule 408). Still, send only what the lawyer approves.' },
      { say: 'Medical records are private. Send only what the claim needs, and double-check that every page belongs to Maya. A stray page is a privacy breach.' },
      {
        code: {
          kind: 'write',
          title: 'Report the totals to the lawyer',
          prompt: 'Write a short memo to the lawyer with the specials: medical $9,590, lost wages $740, total $10,330. Flag the health plan’s possible reimbursement claim. Do not say what the case is worth.',
          starter: 'The case is worth about $50,000. The bills are big.',
          tests: [
            { name: 'Gives the medical total', uses: '9,590' },
            { name: 'Gives the lost wages', uses: '740' },
            { name: 'Gives the total', uses: '10,330' },
            { name: 'Flags the plan’s possible claim', uses: 'lien|reimburse|plan', flags: 'i' },
            { name: 'Does not value the case', lacks: 'worth|should settle|should demand|good settlement', flags: 'i' },
            { name: '45 to 120 words', words: [45, 120] },
          ],
          hints: [
            'Give the three numbers, then say where they come from.',
            'Flag the open questions: the health plan, and whether billed or paid amounts count.',
          ],
          solution: 'Attached is the specials sheet for Torres. Medical bills total $9,590 (ER, ambulance, therapy, imaging), each tied to its Bates pages. Lost wages are $740 for five shifts, per the pay records. Total specials: $10,330, with the sheet updating as bills arrive. Open items: Maya’s health plan may have a reimbursement claim, and we should confirm which amounts, billed or paid, your state counts. Please advise.',
          review: 'A good memo gives the totals, says where they come from, flags the plan’s possible claim and the billed-versus-paid question, and leaves valuation to the lawyer. It does not predict what the case is worth.',
          after: 'Totals, sources and open questions, with no opinion on value. That is a paralegal’s memo.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you give the lawyer totals and sources but not an opinion on what the case is worth?',
          look: ['lawyer', 'value', 'sources', 'totals', 'opinion'],
          model: 'Valuing a case is legal judgment and belongs to the lawyer. My job is accurate numbers with sources, plus any issues I spot. An opinion from me could mislead her or the client.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next time: the trial itself, and what happens after the verdict.' },
    ],
    recap: [
      'A specials sheet has one row per bill, billed and paid amounts, and a source for each. Totals use a SUM formula.',
      'States differ on billed versus paid. Record both and let the lawyer decide.',
      'Spot liens and reimbursement claims early and report the facts. The lawyer handles them.',
      'Report totals and sources. Never value the case; that is the lawyer’s judgment.',
    ],
    words: [
      { term: 'special damages', means: 'exact money losses, such as medical bills and lost wages' },
      { term: 'general damages', means: 'losses without a bill, such as pain and loss of normal life' },
      { term: 'lien', means: 'a legal claim on a settlement to repay a bill someone else paid' },
      { term: 'demand letter', means: 'a letter setting out a claim and the amount sought, to try to settle' },
      { term: 'medical chronology', means: 'a dated list of a person’s treatment, with its sources' },
    ],
    homework: {
      deed: 'Build a damages spreadsheet with formulas for a made-up injury',
      how: '1. Invent an injury with six bills and two missed work weeks. 2. In Excel or Google Sheets, make columns: Provider, Dates, Billed, Paid, Balance, Source. 3. Add a SUM row, and a wages row that multiplies hours by rate. 4. Make one bill paid by an insurer and flag it as a possible lien. 5. Write a five-line memo giving totals. Use no real people.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'para301-12',
    title: 'On the job: trial week, the verdict and the deadlines after',
    minutes: 14,
    goals: [
      'Prepare a trial week checklist and run a courtroom tech check',
      'Keep an exhibit log in court without crossing a line with witnesses',
      'Count the post-judgment deadlines and track costs for the bill of costs',
    ],
    steps: [
      {
        say: 'Torres v. Orion Delivery goes to trial Monday. The paralegal’s job this week is to remove surprises so the lawyer can think about the case alone.',
        board: {
          title: 'PARA 301 · Lesson 12: Trial Week and After',
          lines: [
            'The checklist and the tech check',
            'Witnesses and what you may not do',
            'The exhibit log in the courtroom',
            'After the verdict: judgment, deadlines, costs',
          ],
        },
      },
      { say: 'Start a checklist the week before. Trials fail on small things: a dead projector, a missing exhibit, a witness who was told the wrong day.' },
      {
        say: 'Judges have standing orders about courtroom technology, electronics and who sits where. Ask the clerk early and write down what you learn.',
        board: {
          title: 'Trial week checklist',
          lines: [
            'Courtroom tech: screen, cables, adapters, a tested laptop',
            'Exhibits marked, copies made, the originals secured',
            'Witness schedule confirmed with each witness',
            'Binders, notepads, chargers, water, a stapler',
            'The judge’s orders, the clerk’s phone number, the parking',
          ],
        },
      },
      { say: 'Witnesses will call you. You may give them times, directions and parking. You may not tell them what to say or how to answer.' },
      {
        check: {
          ask: 'A witness calls and asks, “What should I say if they ask about my phone?” What do you do?',
          replies: [
            'Tell her what the lawyer wants her to say',
            'Tell her to tell the truth, and say the lawyer will talk with her about the process',
            'Hang up',
            'Suggest she say she does not remember',
          ],
          right: 1,
          why: 'Coaching testimony is improper and can taint the witness. You may give logistics and tell her to tell the truth. Questions about substance go to the lawyer.',
        },
      },
      {
        lab: {
          title: 'The courtroom tech check',
          at: 0,
          intro: 'Come to the demonstration table. A laptop, a projector, the exhibit binder and the witness list are laid out. Let us run the check.',
          steps: [
            {
              do: 'Connect the laptop and projector',
              see: 'The screen is blank. The adapter is the wrong type for the courtroom’s cable. You note it, and add the correct adapter and a spare to the supply list.',
            },
            {
              do: 'Count the exhibits against the list',
              ask: 'The list shows PX 1 through PX 14. In the binder, PX 9 is missing. What do you do?',
              replies: [
                'Cross PX 9 off the list',
                'Search the file and the scanned set, then tell the lawyer today if you cannot find it',
                'Renumber the others to close the gap',
              ],
              right: 1,
              why: 'A gap means a lost document, a misfiling or an exhibit that was dropped. Look first, then report. Never renumber exhibits already disclosed, because the other side has the numbers.',
            },
            {
              do: 'Confirm the witness times',
              see: 'You phone each witness, confirm the day and time, the courthouse entrance and the check-in. You write the time and date of each call beside the name on the witness list.',
            },
            {
              do: 'Prepare the exhibit log',
              see: 'You make a page for each exhibit with columns for offered, objection, admitted, date and the judge’s ruling. It will be filled in as the trial goes on.',
            },
          ],
          record: 'In your own words: why do you test the equipment before the day of trial?',
          after: 'Equipment works, the exhibits are complete and the witnesses know where to be. Monday can start on time.',
        },
      },
      { say: 'Your seat in court is for the judge and the lawyer to decide. At counsel table, you stay quiet, keep the log and pass notes, not conversation.' },
      {
        say: 'The exhibit log is your main job during trial. It records what was offered, objected to, admitted and when, so the lawyer knows where things stand.',
        board: {
          title: 'The exhibit log in court',
          lines: [
            'No. · Offered when · Objection · Ruling · Admitted?',
            'PX 2 · Day 1, 10:15 · hearsay · overruled · yes',
            'Mark what the clerk holds after each admitted exhibit',
            'Keep a running list of what is still to offer',
            'Check it with the clerk at each break',
          ],
        },
      },
      { say: 'Keep your own notes too: where each witness stood on key points, and what the lawyer asked you to follow up. Plain words, dated.' },
      { say: 'The verdict is not the end. The court enters a judgment, and that date starts the clocks that decide whether the loser may challenge it.' },
      {
        say: 'Post-judgment deadlines are short, and some cannot be stretched at all. The lawyer chooses what to file; you calendar every date at once.',
        board: {
          title: 'After the judgment: deadlines',
          lines: [
            'Judgment entered by the clerk (Rule 58); this date starts clocks',
            'Motions for new trial or to alter: 28 days (Rules 50, 59)',
            'Notice of appeal: 30 days (60 if the U.S. is a party)',
            'Bill of costs: set by local rule; check your court',
            'Count with Rule 6(a), and add no days for e-service',
          ],
        },
      },
      {
        check: {
          ask: 'Judgment is entered Monday, October 5, 2026. When is a motion for a new trial due under the 28-day rule?',
          replies: [
            'October 12, 2026',
            'October 19, 2026',
            'November 2, 2026',
            'November 4, 2026',
          ],
          right: 2,
          why: 'Twenty-eight days after October 5 is Monday, November 2. November 4 is 30 days, the notice of appeal deadline. The two rules have different clocks, so keep them apart.',
        },
      },
      {
        solve: {
          title: 'Calendar the notice of appeal',
          prompt: 'Judgment is entered Monday, October 5, 2026. A notice of appeal is due 30 days after entry, and the U.S. is not a party. What is the last day? Give the month and day.',
          answer: 'November 4',
          accept: ['November 4, 2026', 'Nov 4', '11/4', '11/4/2026', 'Wednesday, November 4', 'November 4th'],
          hints: [
            'Do not count October 5. Day 1 is October 6, and October has 31 days.',
            'October 31 is day 26, so day 30 is four days into November.',
          ],
          solution: 'October 6 is day 1. October 31 is day 26. November 1 is day 27, November 2 is day 28, November 3 is day 29, November 4 is day 30, a Wednesday. So the last day is November 4, 2026.',
          after: 'Wednesday, November 4. It goes on the calendar the day judgment is entered, with reminders.',
        },
      },
      { say: 'Costs are the last chore. A winning party can often recover costs such as filing fees and transcripts, listed in 28 U.S.C. section 1920.' },
      { say: 'This is why you logged every receipt. You pull the costs log, attach the receipts and give the lawyer a clean list. She decides what to claim.' },
      {
        code: {
          kind: 'write',
          title: 'Write the Monday morning email',
          prompt: 'Write the email to the lawyer for Sunday night. Say: the laptop and adapter are tested, exhibits PX 1 to PX 14 are marked and PX 9 was found, the first witness is confirmed for 9:30 AM, and the exhibit log is ready. Close with what you need from her.',
          starter: 'Hi. Everything is fine. See you at court.',
          tests: [
            { name: 'Mentions the laptop or equipment', uses: 'laptop|projector|adapter', flags: 'i' },
            { name: 'Mentions the exhibits', uses: 'PX 1', flags: 'i' },
            { name: 'Mentions PX 9', uses: 'PX 9', flags: 'i' },
            { name: 'Gives the first witness time', uses: '9:30', flags: 'i' },
            { name: 'Mentions the exhibit log', uses: 'log', flags: 'i' },
            { name: '45 to 120 words', words: [45, 120] },
          ],
          hints: [
            'List what is done in short lines, and what you need from her at the end.',
            'Use the exact numbers: PX 1 to PX 14, PX 9, and 9:30 AM.',
          ],
          solution: 'Trial is ready for Monday. The laptop, projector and a spare adapter are tested and packed. Exhibits PX 1 to PX 14 are marked, and PX 9, which was misfiled, is back in the binder. Our first witness is confirmed for 9:30 AM. The exhibit log is set up and I will keep it at counsel table if the judge allows. Please tell me if you want anything else brought to court.',
          review: 'A good Sunday-night email lists what is ready in short, concrete lines with the exact numbers, mentions the problem found and solved, and ends by asking what else she needs.',
          after: 'Short, concrete and calm. She can walk into court knowing the team is ready.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why may you give a witness directions to the courthouse but not tell her what to say?',
          look: ['coach', 'testimony', 'truth', 'lawyer', 'logistics'],
          model: 'Directions and times are logistics. What a witness says must be her own truthful account, and coaching it is improper and can hurt the case. Questions about substance go to the lawyer.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'That is the job, from first call to the last deadline. In the final unit you will build a project of your own that shows you can do it.' },
    ],
    recap: [
      'Trial week runs on a checklist: tech tested, exhibits marked and counted, witnesses confirmed, supplies packed.',
      'You give witnesses logistics, never coaching. In court you keep the exhibit log and follow the judge’s orders.',
      'Calendar post-judgment deadlines the day judgment is entered: 28 days for new-trial motions, 30 for notice of appeal.',
      'Log costs all along. After judgment you give the lawyer a clean list for the bill of costs.',
    ],
    words: [
      { term: 'judgment', means: 'the court’s final decision, entered by the clerk, which starts post-trial clocks' },
      { term: 'standing order', means: 'a judge’s general instructions for how cases and courtroom matters are handled' },
      { term: 'exhibit log', means: 'a running record of which exhibits were offered, objected to and admitted' },
      { term: 'notice of appeal', means: 'the paper filed to start an appeal, with a short deadline' },
      { term: 'bill of costs', means: 'a request to recover certain litigation costs after winning' },
    ],
    homework: {
      deed: 'Watch part of a real trial or hearing and keep an exhibit log',
      how: '1. Visit a public courtroom or watch a public hearing online from a court’s own site. 2. Spend 30 minutes. 3. Keep a log: time, who spoke, any document offered, objections and rulings. 4. Write three lines on what a paralegal could have prepared for it. 5. Save the log. Say nothing in the courtroom, and follow its rules.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'para301-13',
    title: 'Your project: plan a case file from a public case',
    minutes: 14,
    goals: [
      'Choose a closed public civil case that is right for a project',
      'List the six pieces of the finished case file',
      'Plan four sittings and set the rules you will keep',
    ],
    steps: [
      {
        say: 'Welcome to Unit 4. For four lessons you will carry one real project, and it will be yours to keep. Today you plan it.',
        board: {
          title: 'PARA 301 · Lesson 13: Plan Your Project',
          lines: [
            'Unit 4 · Your Project: plan, do, check, finish',
            'The project and its six pieces',
            'Choosing a case',
            'Four sittings and the rules',
          ],
        },
      },
      { say: 'The project: build a trial-ready case file from a closed, public federal civil case. It is the job from this class, done on real papers.' },
      {
        say: 'You will make six pieces. Together they are what a litigation paralegal hands a lawyer who is picking up a case.',
        board: {
          title: 'The six pieces',
          lines: [
            '1. Docket index · 2. Chronology (15+ cited facts)',
            '3. Pleadings summary · 4. Deadline log',
            '5. Exhibit list and trial notebook index',
            '6. A one-page memo on top',
          ],
        },
      },
      { say: 'Now the case. Federal dockets are public. CourtListener’s RECAP archive and PACER, the courts’ own system, let anyone look up a case.' },
      { say: 'PACER charges small per-page fees, and many documents sit free in the RECAP archive. Start there, and keep your reading to what you need.' },
      {
        say: 'Choose with care. A good case is small enough to finish in four sittings, and clear enough that you can follow its facts.',
        board: {
          title: 'A good case to choose',
          lines: [
            'A civil case that has ended',
            'Complaint and answer both available to read',
            'About 20 to 60 docket entries',
            'A story you can follow: a contract, a fall, a dispute',
            'No children, sealed papers or sensitive records',
          ],
        },
      },
      {
        check: {
          ask: 'You find a closed case with 400 docket entries and many sealed filings. Another has 40 entries, a complaint and an answer. Which do you choose?',
          replies: [
            'The 400-entry case, since it has more to learn from',
            'The 40-entry case; it fits four sittings and every document can be read',
            'Either; size does not matter',
            'Neither; a project must use a case you have been in',
          ],
          right: 1,
          why: 'A project you cannot finish teaches little. A smaller case, with open papers, lets you do all six pieces well. Sealed filings cannot be used at all.',
        },
      },
      { say: 'Set your rules now. Use public papers only. Cite every fact to a page. Give no legal advice, and do not contact anyone connected to the case.' },
      {
        check: {
          ask: 'Which action keeps your project inside its rules?',
          replies: [
            'Calling the plaintiff to ask what really happened',
            'Emailing the judge for her view',
            'Citing each fact to a page and paragraph of a public filing',
            'Copying an exhibit that was filed under seal',
          ],
          right: 2,
          why: 'You work only from public papers and cite them. Contacting people in the case, or using sealed papers, breaks the rules of the project and may break real ones.',
        },
      },
      { say: 'You are practicing the work, not practicing law. Your file is an exercise. It shows what you can do, and it never tells anyone what to do.' },
      {
        say: 'Plan your time. You get four sittings of an hour or so each. Reading is the slow part, so plan for it first.',
        board: {
          title: 'Four sittings',
          lines: [
            'Lesson 13: choose the case, set up the folder, read the docket',
            'Lesson 14: docket index, chronology and pleadings summary',
            'Lesson 15: check every cite and date; fix the errors',
            'Lesson 16: exhibit list, notebook index, memo, and showing it',
          ],
        },
      },
      {
        solve: {
          title: 'Fit the reading to the time',
          prompt: 'A docket has 40 entries. You have 60 minutes to read, and each entry takes about 3 minutes to read closely. How many entries can you read closely?',
          answer: 20,
          unit: 'entries',
          hints: [
            'Divide the minutes you have by the minutes each entry takes.',
            '60 divided by 3.',
          ],
          solution: '60 minutes ÷ 3 minutes an entry = 20 entries. So you read the key ones closely (the complaint, the answer, the orders) and skim the routine ones.',
          after: 'Twenty. Choose the entries that carry the story, and skim the rest.',
        },
      },
      { say: 'If a docket turns out thin, you can still finish. A short docket makes a short, clean file, and clean is what a reviewer wants.' },
      { say: 'Set up your folder first. A tidy folder saves hours, and it is the first thing a reviewer sees.' },
      {
        lab: {
          title: 'Scope a case and set up the folder',
          at: 2,
          intro: 'Come to the research slates. Marisol has three candidate dockets open and an empty folder. Let us choose and set up.',
          steps: [
            {
              do: 'Look at the first candidate',
              see: 'Case A: a lease dispute. 45 entries, closed, complaint and answer posted, one order on a motion. The story is clear: a landlord, a tenant and a deposit.',
            },
            {
              do: 'Look at the other two',
              ask: 'Case B has 180 entries and mostly sealed motions. Case C has 12 entries and only the complaint. Which suits the project best?',
              replies: ['Case B', 'Case A', 'Case C'],
              right: 1,
              why: 'Case A has what you need: both pleadings, an order and a size you can finish. B is too big and too sealed, and C has no answer or discovery to log.',
            },
            {
              do: 'Create the folders',
              see: 'You make one folder per piece: 01-docket, 02-chronology, 03-pleadings, 04-deadlines, 05-exhibits, 06-memo. Each file name starts with a date, such as 2026-03-03_answer.',
            },
            {
              do: 'Write the first line of the log',
              see: 'In a text file you write today’s date, the case name and number, where you found it, and the rule: public papers only. The log will grow with each sitting.',
            },
          ],
          record: 'In your own words: why do you name files by date?',
          after: 'A case chosen, folders set up and the rules written. That is a real start.',
        },
      },
      {
        code: {
          kind: 'write',
          title: 'Write your project plan',
          prompt: 'Write your plan in a few lines. Say which case you chose (use a placeholder name), name the six pieces, give a job for each of the four sittings, and state one rule you will keep.',
          starter: 'I will do a case and write about it.',
          tests: [
            { name: 'Names the docket index', uses: 'docket', flags: 'i' },
            { name: 'Names the chronology', uses: 'chronology', flags: 'i' },
            { name: 'Names the memo', uses: 'memo', flags: 'i' },
            { name: 'Plans the sittings', uses: 'sitting|session|lesson', flags: 'i' },
            { name: 'States a rule about public papers or sources', uses: 'public|cite|source', flags: 'i' },
            { name: '60 to 150 words', words: [60, 150] },
          ],
          hints: [
            'Start with the case: a closed lease dispute, say, and where you found it.',
            'List the six pieces, then give each sitting one job, and end with your rule.',
          ],
          solution: 'My case is a closed federal lease dispute, Case A, from CourtListener, with 45 docket entries. I will build six pieces: a docket index, a chronology of 15 or more facts, a pleadings summary, a deadline log, an exhibit list with a notebook index, and a one-page memo. Sitting one: set up the folder and read the docket. Sitting two: build the index, chronology and summary. Sitting three: check every cite and date. Sitting four: finish and show it. My rule: public papers only, and every fact gets a cite.',
          review: 'A good plan names the case, lists the six pieces, gives each sitting a job and states a rule about public papers and cites. It is short and specific enough to follow without rereading the lesson.',
          after: 'A plan you can follow tonight. Do the first sitting this week.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you use only public papers and cite every fact?',
          look: ['public', 'cite', 'confidential', 'check', 'source'],
          model: 'Public papers protect private people and keep me from handling anything confidential. A cite for every fact lets anyone check my work, which is the standard a lawyer expects from a paralegal.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Do the homework in real life, because it is the first sitting of your project. Next time we build the middle of the file.' },
    ],
    recap: [
      'The project is a case file with six pieces: docket index, chronology, pleadings summary, deadline log, exhibit and notebook lists, and a memo.',
      'Choose a closed, small, public civil case with both pleadings available. Avoid sealed, huge or sensitive matters.',
      'Plan four sittings, put reading first and set your rules: public papers, a cite for every fact, no advice.',
    ],
    words: [
      { term: 'docket', means: 'the court’s numbered list of every paper filed and order entered in a case' },
      { term: 'PACER', means: 'the federal courts’ online system for dockets and documents, which charges small fees' },
      { term: 'RECAP', means: 'a free archive of federal court documents that other users have shared' },
      { term: 'closed case', means: 'a case that has ended, by judgment, settlement or dismissal' },
    ],
    homework: {
      deed: 'Choose your project’s case, set up the folder and read its docket',
      how: '1. On CourtListener, search for a closed federal civil case with 20 to 60 docket entries and a complaint and an answer available. 2. Save its name, number and web address in a text file. 3. Make the six folders from the lab. 4. Read the complaint once, without taking notes. 5. Write your four-sitting plan in the text file. Public papers only.',
      link: 'https://www.courtlistener.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'para301-14',
    title: 'Your project: the docket index, chronology and pleadings',
    minutes: 14,
    goals: [
      'Build a docket index with exact dates, numbers and descriptions',
      'Cite a source by its docket number and page',
      'Summarize the pleadings neutrally, as allegations and defenses',
    ],
    steps: [
      {
        say: 'Your case is chosen and your folders are ready. Today is the long sitting: you build the middle of the file, from the docket and the pleadings.',
        board: {
          title: 'PARA 301 · Lesson 14: Do the Work',
          lines: [
            'The docket index: the spine of the file',
            'Citing by docket number and page',
            'The chronology, from the pleadings',
            'A neutral summary of the claims and defenses',
          ],
        },
      },
      { say: 'Start with the docket index. It is the spine, because every other piece points back to it.' },
      {
        say: 'One row for each entry, copied exactly. Add a short note of your own only for the entries that matter.',
        board: {
          title: 'The docket index',
          lines: [
            'Date · Doc. no. · What it is · Your note',
            '1/12/26 · Doc. 1 · Complaint · starts the case',
            '2/10/26 · Doc. 5 · Summons returned executed · service',
            '3/3/26 · Doc. 9 · Answer · answer filed',
            'Copy descriptions as the court wrote them',
          ],
        },
      },
      { say: 'Cite a source by its docket number and page: “Doc. 9 at 3.” Use the page number the court’s system stamps at the top, not the one in the document.' },
      { say: 'Tidy habits help. One row per entry, no merged cells, dates in one format. A sorted sheet can be checked at a glance.' },
      {
        check: {
          ask: 'You see “Doc. 9 at 3.” What does it point to?',
          replies: [
            'Docket entry 9, page 3',
            'Document 3, page 9',
            'Paragraph 9 of exhibit 3',
            'The ninth of three filings',
          ],
          right: 0,
          why: 'Doc. 9 is the docket number and “at 3” is the page. Using the court’s stamped page number means anyone can find the line.',
        },
      },
      { say: 'Next, the pleadings. The summary has a plain order: the parties, the plaintiff’s claims, the defendant’s reply, and what is asked for.' },
      {
        say: 'Keep it short. A paragraph for the complaint and a paragraph for the answer is enough. Cite each point.',
        board: {
          title: 'The pleadings summary',
          lines: [
            'Parties and court, with the case number',
            'The claims: what the plaintiff alleges (Doc. 1)',
            'The answer: what is admitted, denied, and any defenses (Doc. 9)',
            'The relief asked: money, orders, costs',
            'Use “alleges” and “asserts”; never “shows” or “proves”',
          ],
        },
      },
      { say: 'The key habit: a complaint’s facts are allegations, not proven facts. In your chronology, say “alleged,” and cite the paragraph.' },
      {
        check: {
          ask: 'The complaint says the tenant never paid the deposit back. How do you enter it in the chronology?',
          replies: [
            'The landlord kept the deposit (Doc. 1)',
            'Landlord alleges the tenant never paid it back (Doc. 1 at 4, ¶ 12)',
            'The tenant paid the deposit (Doc. 9)',
            'Leave it out until the court decides',
          ],
          right: 1,
          why: 'It is the plaintiff’s allegation, not a finding. The row says who alleges it and cites the page and paragraph, so the reader knows how much weight it has.',
        },
      },
      {
        say: 'Work in passes. Read once with no notes. Then go back and write rows, one fact at a time, with its cite beside it.',
        board: {
          title: 'Work in passes',
          lines: [
            'Pass 1: read without taking notes',
            'Pass 2: write rows, each with its cite',
            'Pass 3: mark conflicts and gaps',
            'Pass 4: save, and log the time it took',
          ],
        },
      },
      {
        lab: {
          title: 'Turn a pleading into rows',
          at: 2,
          intro: 'Come to the research slates. Marisol has page 4 of a lease complaint open. Let us turn its paragraphs into chronology rows.',
          steps: [
            {
              do: 'Read paragraph 11',
              see: 'It says the lease began on August 1, 2024, at $1,200 a month, with a $1,200 deposit. Row: 8/1/24, lease begins; alleged, Doc. 1 at 4, ¶ 11.',
            },
            {
              do: 'Read paragraph 12',
              ask: 'It says the tenant moved out on June 30, 2025 and was owed the deposit within 30 days. How do you enter the 30 days?',
              replies: [
                'As a fact: the deposit was due July 30',
                'As an allegation that it was due within 30 days, with the cite',
                'Skip it, since it is a legal point',
              ],
              right: 1,
              why: 'The 30 days comes from the complaint’s account of the lease or the law, not from the court. Enter it as alleged, with the paragraph, and leave the legal conclusion to the lawyer.',
            },
            {
              do: 'Read the answer’s paragraph 12',
              see: 'The answer denies the tenant was owed the deposit and says the apartment was damaged. You add a row for the denial, cited to Doc. 9 at 2, and mark a conflict beside paragraph 12.',
            },
            {
              do: 'Count your rows',
              see: 'You now have three rows from one page, each with a cite and a flag. At that rate, 15 rows come from about five pages. The chronology is on track.',
            },
          ],
          record: 'In your own words: why does the answer’s denial get its own row?',
          after: 'Claims and denials side by side, each with a cite. That is a chronology that stays neutral.',
        },
      },
      { say: 'Notice how fast it goes once the method is set: slow reading, quick rows and a cite in every row. Speed comes from the routine, not from rushing.' },
      {
        solve: {
          title: 'Find the answer date',
          prompt: 'The docket shows the defendant was served on Tuesday, February 10, 2026, with no waiver. The answer is due 21 days after service. What is the last day to answer? Give the month and day.',
          answer: 'March 3',
          accept: ['March 3, 2026', 'Mar 3', '3/3', '3/3/2026', 'Tuesday, March 3', 'March 3rd'],
          hints: [
            'Do not count February 10. February 2026 has 28 days.',
            'February 28 is day 18, so day 21 is three days into March.',
          ],
          solution: 'Day 1 is February 11. February 28 is day 18, March 1 is day 19, March 2 is day 20 and March 3 is day 21, a Tuesday. The last day to answer is March 3, 2026.',
          after: 'March 3. Compare it with the date the answer was actually filed, and put both in your deadline log.',
        },
      },
      {
        code: {
          kind: 'write',
          title: 'Summarize the pleadings',
          prompt: 'Write a short neutral summary of these pleadings. The complaint (Doc. 1) alleges the tenant owes $1,200 for an unreturned deposit; the answer (Doc. 9) denies it and asserts the apartment was damaged. Cite both documents.',
          starter: 'The landlord obviously stole the deposit, and the tenant clearly lied in the answer.',
          tests: [
            { name: 'Cites Doc. 1', uses: 'Doc\\. 1', flags: 'i' },
            { name: 'Cites Doc. 9', uses: 'Doc\\. 9', flags: 'i' },
            { name: 'Uses “alleges” or “asserts”', uses: 'alleg|assert', flags: 'i' },
            { name: 'Mentions the $1,200 deposit', uses: '1,200' },
            { name: 'Takes no side', lacks: 'obviously|clearly|stole|lied|frivolous|admitted', flags: 'i' },
            { name: '40 to 100 words', words: [40, 100] },
          ],
          hints: [
            'One sentence for the complaint, one for the answer, with a cite in each.',
            'Use “alleges” for the plaintiff and “asserts” for the defendant’s defense.',
          ],
          solution: 'The complaint alleges that the tenant owes $1,200 for a security deposit that was not returned (Doc. 1). The answer denies that any deposit is owed and asserts that the apartment was damaged when the tenant moved out (Doc. 9). The plaintiff seeks the $1,200 and costs.',
          review: 'A good summary cites each document, uses “alleges” and “asserts,” states the amount and takes no side. It uses no loaded words like obviously, stole or lied.',
          after: 'Short, cited and neutral. A lawyer picking up the file can read it in under a minute.',
        },
      },
      { say: 'Save a copy of this version before you start editing. You will want to compare it with the corrected one.' },
      {
        explain: {
          ask: 'In your own words: why is a complaint’s fact an allegation and not yet a proven fact?',
          look: ['allegation', 'prove', 'court', 'plaintiff', 'neutral'],
          model: 'A complaint states what the plaintiff claims happened. Nobody has proved it yet, and the defendant may deny it. So I write “alleged” and cite the paragraph, which keeps my file neutral and accurate.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Your homework is the heart of the project. Next time you check all of it, and fix what you find.' },
    ],
    recap: [
      'The docket index is the spine of the file. Copy each entry exactly, with its date, number and description.',
      'Cite by docket number and the court’s stamped page: “Doc. 9 at 3.” Cite every fact to a page.',
      'A complaint’s facts are allegations. Write “alleged,” cite the paragraph and give a denial its own row.',
    ],
    words: [
      { term: 'allegation', means: 'something a party claims in a pleading that has not yet been proved' },
      { term: 'answer', means: 'the defendant’s response to the complaint, admitting or denying each allegation' },
      { term: 'cite', means: 'to point to the exact place, such as a page, where a fact is found' },
      { term: 'relief', means: 'what a party asks the court to order, such as money or an injunction' },
    ],
    homework: {
      deed: 'Build your docket index, 15-row chronology and pleadings summary',
      how: '1. In a spreadsheet, enter every docket entry of your case: date, Doc. no., description. 2. Add notes only for the key entries. 3. Build a chronology of at least 15 rows, each with a cite like “Doc. 1 at 4, ¶ 11,” marked alleged where it is. 4. Write a two-paragraph pleadings summary using “alleges” and “asserts.” 5. Save all three in your folders.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'para301-15',
    title: 'Your project: check, correct and improve your file',
    minutes: 14,
    goals: [
      'Check every cite, date and word of your draft against its source',
      'Keep an error log that shows what you found and fixed',
      'Use a second reader and a gap check to improve the file',
    ],
    steps: [
      {
        say: 'You have a draft. A draft is not a finished file. Today you check it the way a careful paralegal does, because a lawyer will rely on every line.',
        board: {
          title: 'PARA 301 · Lesson 15: Check and Improve',
          lines: [
            'Four checks: sources, dates, words, completeness',
            'Keeping an error log',
            'A second reader',
            'Fixing the gaps you find',
          ],
        },
      },
      { say: 'Everyone makes errors in a long table. The skill is not in avoiding them. It is in finding them before anyone else does.' },
      {
        say: 'Run four checks, one at a time. Doing them together means you miss things in all four.',
        board: {
          title: 'Four checks',
          lines: [
            'Sources: does every cite lead to that fact?',
            'Dates: recount every deadline and weekday',
            'Words: neutral, no loaded adjectives',
            'Completeness: anything on the docket you missed?',
            'Always: nothing beyond the public record',
          ],
        },
      },
      { say: 'The source check is slow but sure. For each row, open the page you cited, find the line and read it against your words. Then tick the row.' },
      { say: 'In a table of twenty rows, check all of them. You may check a sample of a thousand rows, but never a sample of twenty.' },
      {
        check: {
          ask: 'Row 7 cites “Doc. 1 at 4, ¶ 11.” You open page 4 and paragraph 11 is on page 5. What do you do?',
          replies: [
            'Leave it; the paragraph is close enough',
            'Fix the cite to page 5, and log the correction',
            'Delete the row',
            'Change the paragraph number to match page 4',
          ],
          right: 1,
          why: 'A wrong cite sends the reader to the wrong place. Fix it to point exactly where the fact is, and log it. Never change the source to fit the row.',
        },
      },
      { say: 'The date check uses what you learned in Unit 2. Recount each deadline with Rule 6(a), and look at every date that falls on a weekend.' },
      { say: 'The word check is a search. Look for “clearly,” “obviously,” “only,” “just” and “admitted.” Each one is a judgment you should remove.' },
      {
        say: 'Keep an error log as you go. It shows you what you found and fixed, and it shows a reader that your file was checked.',
        board: {
          title: 'The error log',
          lines: [
            'Row or page · What was wrong · The fix · Date',
            'Row 7 · cite said page 4; ¶ 11 is on 5 · fixed to 5',
            'Row 12 · “clearly denied” · changed to “denied”',
            'Count the errors and the rows checked',
            'Keep the log with the file',
          ],
        },
      },
      {
        check: {
          ask: 'You checked 20 rows and found errors in 3. A friend says that means your work is bad. What do you say?',
          replies: [
            'Agree and start over',
            'Say that finding and logging errors is the point of checking',
            'Hide the log',
            'Say the three rows do not count',
          ],
          right: 1,
          why: 'A check that finds nothing may not have been careful. Errors found and fixed, with a log, are what make the finished file trustworthy.',
        },
      },
      {
        lab: {
          title: 'Audit a draft with planted errors',
          at: 2,
          intro: 'Come to the research slates. Marisol has a short draft chronology with a few errors planted in it. Let us find them.',
          steps: [
            {
              do: 'Check the first row’s cite',
              see: 'Row 1 cites Doc. 1 at 3, and paragraph 8 is on page 3. The cite is right. You tick it. A clean row goes into the log as checked.',
            },
            {
              do: 'Check the second row’s date',
              ask: 'Row 2 says the answer was due March 2. Service was February 10; the answer is due 21 days later. What is wrong?',
              replies: [
                'Nothing; March 2 is correct',
                'Twenty-one days after February 10, 2026 is March 3, so the date is off by a day',
                'It should be March 10',
              ],
              right: 1,
              why: 'Count from February 11: day 18 is February 28, and day 21 is March 3. An off-by-one error is the most common date mistake. Fix it and log it.',
            },
            {
              do: 'Run a word search',
              see: 'Searching for “clearly” finds “the tenant clearly refused.” You replace it with “the tenant refused (Doc. 9 at 2),” and log the change.',
            },
            {
              do: 'Compare to the docket',
              ask: 'The docket lists an order at Doc. 14, but your chronology skips it. What do you do?',
              replies: [
                'Nothing; orders are not facts',
                'Read the order and add a row for it, with its cite',
                'Delete the docket row',
              ],
              right: 1,
              why: 'Orders are events in the case, and often the most important ones. A gap against the docket means your file is missing something. Read it and add it.',
            },
          ],
          record: 'In your own words: why check the chronology against the docket one more time?',
          after: 'Cites checked, a date fixed, a word removed and a gap closed. That is a file you can stand behind.',
        },
      },
      { say: 'Check again after the fixes. A second pass should find fewer errors, and the log should show the count falling.' },
      {
        solve: {
          title: 'Measure your error rate',
          prompt: 'You checked 20 rows and found wrong cites or dates in 3. What percent of the rows had an error?',
          answer: 15,
          unit: 'percent',
          accept: ['15%', '15 percent'],
          hints: [
            'Divide the rows with errors by the rows checked.',
            '3 divided by 20 is 0.15.',
          ],
          solution: '3 ÷ 20 = 0.15, which is 15%. Write it in the log, and then check again after the fixes: the second pass should find fewer.',
          after: 'Fifteen percent. Fix them, then check again, and record the second count.',
        },
      },
      {
        say: 'Now find a second reader. A friend who knows nothing about law is ideal. Ask them to find three things that confuse them.',
        board: {
          title: 'A second reader',
          lines: [
            'Pick someone who knows nothing about law',
            'Give them the memo and the chronology',
            'Ask: what confuses you, and what is missing?',
            'Do not explain; just write down what they say',
            'Fix the unclear parts, then thank them',
          ],
        },
      },
      { say: 'Their confusion is data. If a plain reader cannot follow a row, a busy lawyer under pressure will not either.' },
      {
        code: {
          kind: 'write',
          title: 'Write an error log entry',
          prompt: 'Write three entries for your error log: a wrong cite on row 7 (page 4 should be page 5), an off-by-one answer date on row 2 (March 2 should be March 3), and the word “clearly” removed from row 9. Give what was wrong and the fix.',
          starter: 'Fixed some things.',
          tests: [
            { name: 'Logs row 7', uses: 'row 7', flags: 'i' },
            { name: 'Logs row 2', uses: 'row 2', flags: 'i' },
            { name: 'Logs row 9', uses: 'row 9', flags: 'i' },
            { name: 'Gives the fixed date', uses: 'March 3', flags: 'i' },
            { name: 'Says what was wrong and the fix', uses: 'fix|changed|corrected', flags: 'i' },
            { name: '35 to 100 words', words: [35, 100] },
          ],
          hints: [
            'One line for each row: what was wrong, then what you changed it to.',
            'Name the exact numbers: page 4 to page 5, March 2 to March 3.',
          ],
          solution: 'Row 7: cite said page 4; paragraph 11 is on page 5. Corrected to page 5. Row 2: answer date said March 2; 21 days after service on February 10, 2026 is March 3. Corrected to March 3. Row 9: removed “clearly” from the description, which was a judgment. Fixed to the plain word “refused.”',
          review: 'A good entry names the row, says what was wrong in plain terms and gives the fix with the exact numbers. It keeps a record a reader can verify.',
          after: 'Row, problem, fix. That is a log a reviewer can follow in a minute.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why check the source, the date and the words separately instead of all at once?',
          look: ['separately', 'focus', 'miss', 'check', 'errors'],
          model: 'Each check needs a different kind of attention. If I do them together I read for one thing and miss the others. One pass for each is slower but catches more errors.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next time you finish the file, write the memo, and learn how to tell people what you built.' },
    ],
    recap: [
      'Run four checks one at a time: sources, dates, words and completeness. Check every row of a short table.',
      'Fix a cite to point where the fact really is, never the reverse. Recount every date with Rule 6(a).',
      'Keep an error log with the row, the problem and the fix, and count your error rate.',
      'A second reader and a gap check against the docket find what you missed.',
    ],
    words: [
      { term: 'cite check', means: 'opening each source to confirm it says what the file says it does' },
      { term: 'error log', means: 'a record of the mistakes found in a draft and how each was fixed' },
      { term: 'off by one', means: 'a counting error in which the answer is one too high or too low' },
      { term: 'gap check', means: 'comparing a file against the docket to find what it leaves out' },
    ],
    homework: {
      deed: 'Check your draft: cites, dates, words, gaps, and log every error',
      how: '1. Open each cite in your chronology and read the line it points to; tick the row. 2. Recount every deadline with Rule 6(a). 3. Search your file for “clearly,” “obviously,” “only” and “admitted,” and fix each. 4. Compare your rows to the docket and add anything missing. 5. Ask a friend to read it and tell you three things that confuse them. 6. Write your error log with the count.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'para301-16',
    title: 'Your project: finish it, show it and say what you can do',
    minutes: 14,
    goals: [
      'Finish the file with an exhibit list, notebook index and one-page memo',
      'Turn the project into a strong résumé line',
      'Tell what you did and name the next steps for a paralegal career',
    ],
    steps: [
      {
        say: 'This is the last lesson. Today you finish the file, then learn how to show it, because a good project only helps if people see it.',
        board: {
          title: 'PARA 301 · Lesson 16: Finish and Show',
          lines: [
            'The exhibit list, notebook index and memo',
            'Assembling the file',
            'The résumé line and the interview answer',
            'Next steps for a paralegal career',
          ],
        },
      },
      { say: 'Two pieces remain: the exhibit list and the notebook index. Use what you learned in Lesson 4, but on your real case.' },
      { say: 'List the documents a trial would need, by the docket number you found them under. Group them by the point each would prove.' },
      {
        say: 'Then write the memo. It is one page, it goes on top of the file, and it is the only thing a busy lawyer may read first.',
        board: {
          title: 'The one-page memo',
          lines: [
            'The case: name, court, number, status',
            'What it is about, in three sentences',
            'Key dates and deadlines from your log',
            'Open issues and what you would check next',
            'Where each piece is in the file',
          ],
        },
      },
      {
        check: {
          ask: 'You are writing the memo’s “open issues” line. Which belongs there?',
          replies: [
            'The plaintiff will certainly win',
            'The docket shows no discovery log; I could not tell if discovery occurred',
            'The judge is biased',
            'The lawyers did a bad job',
          ],
          right: 1,
          why: 'Open issues are gaps in the record that someone should check. They are facts about the file, not opinions about outcomes or people.',
        },
      },
      { say: 'Assemble the file in order: memo, docket index, pleadings summary, chronology, deadline log, exhibit list, notebook index, error log.' },
      { say: 'Save it as one folder and one PDF with a table of contents. Make sure every name, date and cite is what you checked last time.' },
      {
        say: 'Now the résumé. Employers read bullets fast. A strong bullet starts with a verb, says what you made, how much, and to what standard.',
        board: {
          title: 'A strong résumé bullet',
          lines: [
            'Start with a verb: built, drafted, organized, prepared',
            'Say what: a chronology, an index, a deadline log',
            'Give a number: 22 rows, 46 entries, 6 pieces',
            'Say the standard: every fact cited to the record',
            'Avoid: “helped with,” “responsible for”',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the strongest résumé bullet?',
          replies: [
            'Helped with a case file for a class',
            'Responsible for legal projects',
            'Built a 22-row chronology and 46-entry docket index, citing every fact to the record',
            'Good at law and organization',
          ],
          right: 2,
          why: 'It starts with a verb, names the work, gives numbers and states the standard. The others are vague, and a reader cannot picture what you did.',
        },
      },
      { say: 'Keep the file where you can find it and show it. A link to a folder or a PDF in an email is enough for most employers.' },
      { say: 'Be honest about what it is. Say it was a self-directed project on a public case. Never suggest it was client work, or that you practiced law.' },
      {
        code: {
          kind: 'write',
          title: 'Write your résumé bullet',
          prompt: 'Write one résumé bullet for your project. Start with a verb, name what you built, include a number, and say that every fact was cited to the record. Use the numbers your project really has.',
          starter: 'Helped with a legal project and was responsible for notes.',
          tests: [
            { name: 'Starts with a strong verb', uses: '^\\s*(Built|Drafted|Prepared|Organized|Created|Compiled|Assembled)', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Names the work', uses: 'chronology|docket|file|index|memo', flags: 'i' },
            { name: 'Says the facts are cited', uses: 'cit|source|record', flags: 'i' },
            { name: 'Avoids weak phrases', lacks: 'helped with|responsible for|good at', flags: 'i' },
            { name: '15 to 50 words', words: [15, 50] },
          ],
          hints: [
            'Start with “Built” or “Compiled,” then the thing, then how many.',
            'End with the standard: every fact cited to the court record.',
          ],
          solution: 'Compiled a case file for a closed federal civil case: a 46-entry docket index, a 22-row chronology and a one-page memo, with every fact cited to the court record.',
          review: 'A strong bullet starts with a verb, names the work, gives numbers and states the standard that every fact is cited. It avoids weak phrases such as helped with or responsible for.',
          after: 'Specific, honest and short. A hiring manager can picture exactly what you did.',
        },
      },
      {
        say: 'In an interview, tell it in the same order, in thirty seconds. What was the problem, what did you do, what was the result, and what did you learn.',
        board: {
          title: 'Thirty seconds in an interview',
          lines: [
            'Task: I built a case file from a public case',
            'Action: docket index, cited chronology, deadline log',
            'Result: every fact checked; 3 errors found and fixed',
            'Lesson: checking separately catches more',
            'Offer to show the file',
          ],
        },
      },
      {
        say: 'Last, what comes next. Many paralegals learn on the job. Others complete a program, and some earn a certificate. Check your state, since rules differ.',
        board: {
          title: 'Next steps',
          lines: [
            'A paralegal program; the ABA approves some of them',
            'NALA’s Certified Paralegal exam, and NFPA’s PACE exam',
            'A state bar or court page on what a paralegal may do',
            'Local paralegal associations and their job boards',
            'Keep the project; add a second one next year',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: how would you describe your project to an interviewer in two sentences, honestly?',
          look: ['public', 'case', 'built', 'cited', 'checked'],
          model: 'I built a case file from a closed public federal case: a docket index, a cited chronology, a pleadings summary and a memo. I checked every cite and logged the errors I found. It was a self-directed project, not client work.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'You did the work: you planned it, built it, checked it and showed it. That is the whole job, and now you can prove it.' },
    ],
    recap: [
      'Finish the file with an exhibit list, notebook index and a one-page memo that opens with the case and the open issues.',
      'A résumé bullet starts with a verb, names the work, gives numbers and says every fact was cited. Say it was a project, not client work.',
      'In an interview, tell it in thirty seconds: task, action, result, lesson. Offer to show the file.',
      'Next steps are a program, a certification such as NALA or NFPA, and your state’s rules for paralegals.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your work samples that you can show an employer' },
      { term: 'cover memo', means: 'the one-page note on top of a file that tells a reader what it holds' },
      { term: 'résumé bullet', means: 'a short line on a résumé describing one thing you did' },
      { term: 'certification', means: 'a credential awarded for passing an exam from a professional group' },
    ],
    homework: {
      deed: 'Finish the file, write the memo and a résumé bullet, and show it to someone',
      how: '1. Add an exhibit list and a trial notebook index of at least eight tabs to your file. 2. Write the one-page memo, with open issues. 3. Assemble everything into one folder and one PDF with a contents page. 4. Write a résumé bullet and a thirty-second spoken answer. 5. Show the file to a friend, a teacher or a working paralegal and ask for one comment. 6. Back it up in two places.',
      link: 'https://www.nala.org',
    },
  },
];

export const EXAM = [
  {
    ask: 'You need a client’s medical records for her case. What does the provider generally require before releasing them to the firm?',
    replies: [
      'The client’s signed HIPAA authorization',
      'A letter on the firm’s letterhead',
      'A call from the paralegal',
      'Nothing; records go to any law firm',
    ],
    right: 0,
    why: 'Under HIPAA a provider releases records on the patient’s signed authorization, or a subpoena or court order. A letterhead or a phone call is not permission.',
  },
  {
    ask: 'In a chronology, which entry belongs in the “Event” column?',
    replies: [
      'The driver was reckless and careless',
      '3/14/25 3:42 PM: Van enters the intersection (Police report, p. 2)',
      'The defense will say the light was red',
      'Maya is clearly telling the truth',
    ],
    right: 1,
    why: 'A chronology holds facts with sources. Opinions, predictions and judgments of credibility do not belong in it.',
  },
  {
    ask: 'The police report puts a crash at 3:42 PM, and the client’s phone log shows a 911 call at 3:47 PM. What do you do?',
    replies: [
      'Change the crash time to 3:47 so they match',
      'Drop the phone log',
      'Enter both, with their sources, and flag the gap for the lawyer',
      'Pick whichever time helps the client',
    ],
    right: 2,
    why: 'Record each fact with its source and flag the conflict. Changing a source to fit would damage the chronology and the case.',
  },
  {
    ask: 'A defendant has a lawyer. May the firm’s paralegal send the defendant a friendly message about the case?',
    replies: [
      'Yes, if she says she is a paralegal',
      'Yes, if the message is polite',
      'Yes, from a personal account',
      'No; contact about the case goes through his lawyer',
    ],
    right: 3,
    why: 'The ethics rules bar a lawyer from contacting a represented person about the matter, and the lawyer answers for staff. Tell your lawyer and keep it formal.',
  },
  {
    ask: 'A defendant is served with a federal complaint and has not waived service. In general, how long does the defendant have to answer?',
    replies: [
      '7 days',
      '21 days',
      '60 days',
      '90 days',
    ],
    right: 1,
    why: 'Rule 12(a)(1)(A)(i) gives 21 days after service. Sixty days is for a waiver, and 90 days is the time to serve.',
  },
  {
    ask: 'You copy last year’s complaint form to start a new case. What is the most important safeguard before it goes to the lawyer?',
    replies: [
      'Change the caption and send it',
      'Print it and see how it looks',
      'Search the whole document for old names, places, dates and brackets',
      'Ask the client to proofread',
    ],
    right: 2,
    why: 'Forms carry the last case’s facts in places a quick glance misses. Search the whole document, and preferably start from the clean form each time.',
  },
  {
    ask: 'Which request for admission is drafted best?',
    replies: [
      'Admit that the crash was Lee’s fault and he should pay',
      'Admit everything in the police report',
      'Admit that Orion Delivery owns van 14',
      'Admit that you drove badly and hurt Maya',
    ],
    right: 2,
    why: 'A request for admission works best as one plain fact that can be admitted or denied. The others are legal conclusions, bundles or loaded phrases.',
  },
  {
    ask: 'A response to a document request is only “objection: overbroad,” with nothing produced. What does the paralegal do?',
    replies: [
      'Log it, flag it and give the lawyer what she needs for a deficiency letter and a conferral',
      'File a motion to compel herself',
      'Do nothing, since the other side objected',
      'Send back a matching objection',
    ],
    right: 0,
    why: 'You log the response and flag the problem. The lawyer decides on a letter, a good-faith conferral and, if needed, a motion to compel.',
  },
  {
    ask: 'Which line best summarizes this testimony: “27:15 A. Yellow when I first saw it. 27:18 Q. Did you slow? 27:19 A. No, I thought I could make it”?',
    replies: [
      '27:15–19 Says the light was yellow when first seen and that he did not slow, thinking he could make it',
      '27:15–19 Lee ran the light',
      '27:15–19 Talks about a traffic signal',
      'Lee lied about the light',
    ],
    right: 0,
    why: 'A good summary line gives a page and line range and states what was said in neutral words. The others give a conclusion, too little detail, or no cite at all.',
  },
  {
    ask: 'Trial begins Monday, September 14, 2026, and disclosures are due 30 days before. That count lands on Saturday, August 15. What is the proper date?',
    replies: [
      'Monday, August 17',
      'Saturday, August 15',
      'Sunday, August 16',
      'Friday, August 14',
    ],
    right: 3,
    why: 'Counting backward, a weekend moves the date to the earlier day that is not a weekend or holiday, so Friday, August 14. Moving forward would make the disclosure late.',
  },
  {
    ask: 'Two witnesses disagree on the color of the light when the crash happened. How does the chronology handle it?',
    replies: [
      'Enter only the witness who seems more believable',
      'Average the two statements into one row',
      'Enter each statement as its own row with its source, and flag the conflict',
      'Leave both out until trial',
    ],
    right: 2,
    why: 'The paralegal records both with sources and flags the conflict. Deciding who is believable belongs to the lawyer, the judge or the jury.',
  },
  {
    ask: 'A security camera shows 4:10:00 PM and a technician found its clock runs 3 minutes fast. What was the actual time?',
    replies: [
      '4:13:00 PM',
      '4:07:00 PM',
      '4:10:00 PM',
      '3:07:00 PM',
    ],
    right: 1,
    why: 'A fast clock shows too much time, so subtract the error: 4:10:00 minus 3 minutes is 4:07:00 PM. Keep the original stamp and the fix in Notes.',
  },
  {
    ask: 'Requests are hand-delivered on Friday, January 9, 2026. Answers are due in 30 days. That is Sunday, February 8. What is the deadline?',
    replies: [
      'Friday, February 6',
      'Sunday, February 8',
      'Tuesday, February 10',
      'Monday, February 9',
    ],
    right: 3,
    why: 'Under Rule 6(a)(1)(C), when the last day falls on a weekend or legal holiday, the period runs to the next day that is not one: Monday, February 9.',
  },
  {
    ask: 'A response to a request for documents says only “Objection: overbroad. Subject to that, Defendants will produce documents.” What does Rule 34 require it to add?',
    replies: [
      'Whether any responsive materials are being withheld, and a date for production',
      'The names of all employees who saw the documents',
      'A sworn statement by the party',
      'A copy of the other side’s own documents',
    ],
    right: 0,
    why: 'Rule 34(b)(2) requires specific grounds, a statement of whether materials are withheld on the objection, and a reasonable date for production.',
  },
  {
    ask: 'The other side produces pages stamped PLT0250 through PLT0309. How many pages is that?',
    replies: [
      '59',
      '61',
      '60',
      '309',
    ],
    right: 2,
    why: 'Both end pages count, so last minus first plus one: 309 − 250 + 1 = 60 pages. Check it against the cover letter.',
  },
  {
    ask: 'A new client asks, “Do you think I will win?” You are taking the intake. What do you say?',
    replies: [
      'Yes, cases like yours usually win',
      'That the lawyer cannot evaluate it yet, and that the lawyer, not you, will discuss her chances',
      'No, because most cases settle',
      'Nothing; you hang up',
    ],
    right: 1,
    why: 'Evaluating a case is legal advice, and only the lawyer may give it. A paralegal gathers facts, explains the process and promises no result.',
  },
  {
    ask: 'You need a client’s records from a company that is not a party to the lawsuit, and it will not release them on a letter. What is the tool?',
    replies: [
      'A Rule 34 request to the company',
      'A Rule 33 interrogatory',
      'A motion for summary judgment',
      'A Rule 45 subpoena, after notice to the other parties',
    ],
    right: 3,
    why: 'Rule 34 and Rule 33 reach only parties. A non-party is bound by a Rule 45 subpoena, and notice goes to the other parties before a documents subpoena is served.',
  },
  {
    ask: 'A hospital billed $2,000 and the client’s insurer paid $1,200. What does the specials sheet record?',
    replies: [
      'Both amounts, with the source; the lawyer decides which counts in her state',
      'Only $1,200, because that is what was paid',
      'Only $2,000, because that is the bill',
      'Neither, until trial',
    ],
    right: 0,
    why: 'States differ on whether billed or paid amounts are recoverable. Record both and cite the bill, and report a possible reimbursement claim by the insurer.',
  },
  {
    ask: 'Judgment is entered Wednesday, March 4, 2026. A notice of appeal is due 30 days after entry, and the U.S. is not a party. What is the deadline?',
    replies: [
      'April 1, 2026',
      'April 3, 2026',
      'April 4, 2026',
      'April 6, 2026',
    ],
    right: 1,
    why: 'Day 1 is March 5, and March 31 is day 27, so day 30 is Friday, April 3, a weekday. The new-trial motion deadline is shorter, at 28 days.',
  },
  {
    ask: 'For your portfolio case file, which choice keeps the project honest and safe?',
    replies: [
      'Use a client’s papers, with the names removed',
      'Include a witness’s private phone number you found online',
      'Use only public court papers, cite every fact, and say it was a self-directed project',
      'Give the lawyer in the case your opinion on who should win',
    ],
    right: 2,
    why: 'Public papers protect private people, cites let anyone check your work, and saying it was a project avoids suggesting client work or the practice of law.',
  },
];
