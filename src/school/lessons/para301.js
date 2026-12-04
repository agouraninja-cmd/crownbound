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
];
