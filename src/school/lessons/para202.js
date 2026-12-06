// PARA 202 — Legal Technology & E-Discovery. Professor Mei-Ling Szeto, the
// Reading Room (the Chancery, Gavelrock). The software a law office runs on and
// the electronic evidence in a modern lawsuit: documents, forms and e-filing;
// preserving email and phone data with a litigation hold; reviewing documents
// for relevance and privilege and keeping a privilege log; and producing them,
// with security and the checking of AI. American federal practice (the Federal
// Rules of Civil Procedure), as it is today; states differ and the lessons say
// so. Its stations: 0 the demonstration table, 1 the case reporters (Ezekiel),
// 2 the research slates (Marisol the paralegal). The shape of a lesson is in
// ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'para202-1',
    title: 'The office’s software: documents, forms and e-filing',
    minutes: 13,
    goals: [
      'Name and file documents so any person in the office can find the right version',
      'Use a template or form without carrying one client’s facts into another’s',
      'Prepare a clean, redacted PDF and e-file it on time',
    ],
    steps: [
      {
        say: 'Welcome to PARA 202. Most of a paralegal’s day is spent in software. Learn it well and you become the person the office cannot do without.',
        board: {
          title: 'PARA 202 · Lesson 1: The Office’s Software',
          lines: [
            'A document system: one matter, one home',
            'Names and versions that anyone can follow',
            'Templates and forms: speed with one big trap',
            'E-filing: clean PDF, redacted, on time',
          ],
        },
      },
      { say: 'A law office runs on four kinds of tools: a document system, a practice-management system, email, and the court’s filing portal.' },
      { say: 'The practice-management system holds each matter: its parties, contacts, calendar and time entries. The document system holds the files.' },
      {
        say: 'First rule of the document system: every file lives in its matter’s folder, and its name says what it is. You can name a file in ten seconds.',
        board: {
          title: 'Naming a document',
          lines: [
            'Date first, so files sort in order: 2025-03-14',
            'Then what it is: Complaint, Letter to Dr. Park',
            'Then the version: v1, v2, v3',
            'Good: 2025-03-14 Complaint v3',
            'Bad: complaint_FINAL_final2 (copy)',
          ],
        },
      },
      { say: 'Why does it matter? Because the lawyer will ask for “the latest draft” at five o’clock on a Friday, and only a clear name lets you answer.' },
      { say: 'Never overwrite a version you have already shared. Save a new one. You may need to show what the document said on a certain day.' },
      {
        say: 'Every Word file also carries hidden data about itself, called metadata. It is where careless offices get hurt.',
        board: {
          title: 'What a file remembers',
          lines: [
            'Author names and who last saved it',
            'Dates created and changed, and total editing time',
            'Tracked changes and comments, even if hidden',
            'Old text a person “deleted” may still be inside',
            'Before it leaves the office: inspect and clean it',
          ],
        },
      },
      {
        check: {
          ask: 'You must email opposing counsel a draft agreement that still has comments from your lawyer in the margin. What is the safest way?',
          replies: [
            'Send the Word file; the margin comments are small',
            'Delete the comments by hand, then send the Word file',
            'Run the inspector, resolve the comments, and send a PDF unless a Word file is needed',
            'Send it as it is and warn them to ignore the comments',
          ],
          right: 2,
          why: 'Hand-deleting misses hidden data. Inspect the file, clear what must go, and send a PDF when the other side only needs to read. A warning protects nothing.',
        },
      },
      { say: 'Now templates and forms. A template is a document with blanks, fed by fields: client name, case number, court, date.' },
      { say: 'Templates are a gift. They keep the firm’s words consistent and save hours. But they have one famous trap: the last client’s facts.' },
      { say: 'You copy an old letter, change the name at the top, and Mr. Obi’s account number is still in paragraph three of Ms. Lee’s letter.' },
      {
        say: 'That is a breach of confidentiality, sent on firm letterhead. It happens in real offices, so use this routine every single time.',
        board: {
          title: 'Template routine',
          lines: [
            'Start from the clean template, never an old matter’s file',
            'Fill every field from the matter record',
            'Search for [brackets], XXXX and old names',
            'Read it once as a stranger would',
            'Lawyer reviews before it goes out',
          ],
        },
      },
      {
        lab: {
          title: 'Prepare a motion for filing',
          at: 0,
          intro: 'Come to the demonstration table. A motion is due at the court this afternoon. We will take it from draft to filed, one step at a time.',
          steps: [
            {
              do: 'Open the draft and run the inspector',
              see: 'The inspector lists three authors, two tracked changes and a margin comment from the lawyer: “Weak point — is this cite still good?” Sent as it is, that comment would hand the other side our doubts.',
            },
            {
              do: 'Clean the file and save it as a PDF',
              ask: 'Why file a PDF made from the document, not a scan of a printout?',
              replies: [
                'A scan is smaller, so it uploads faster',
                'A made PDF has searchable text; a scan is only a picture of a page',
                'The court accepts only scans',
              ],
              right: 1,
              why: 'A PDF made from the document has real text, so judges and clerks can search and copy it. A scan is a picture of a page, and most courts expect searchable text.',
            },
            {
              do: 'Read the exhibit for private numbers',
              ask: 'Exhibit A shows a Social Security number and a birth date. What may stay in a federal filing?',
              replies: [
                'The last four digits of the number and the birth year only',
                'The whole number; the court seals it later',
                'Nothing; the exhibit must be removed',
              ],
              right: 0,
              why: 'Federal Rule 5.2 says to file only the last four digits of a Social Security number, the year of a birth date, a minor’s initials, and the last four of an account number.',
            },
            {
              do: 'Upload it to the court’s portal',
              see: 'You choose the case, the filing type, and attach the main document and each exhibit as its own file. The portal asks for the signature block, which reads “/s/” and the lawyer’s name.',
            },
            {
              do: 'Submit and save the receipt',
              see: 'The portal returns a Notice of Electronic Filing with the date, the time and the docket number. You save it in the matter’s folder at once. It is your proof that the court received the motion.',
            },
          ],
          record: 'In your own words: what could go wrong if a draft with comments is sent out as a Word file?',
          after: 'Clean, redacted, searchable, receipted. That is a filing a lawyer can trust.',
        },
      },
      {
        say: 'Two more facts on e-filing. In federal court, e-filing runs through the system called CM/ECF, using a PACER login. State courts use their own portals.',
        board: {
          title: 'E-filing: what to remember',
          lines: [
            'Federal: CM/ECF and a PACER login. States differ: check',
            'Searchable PDF; main document and exhibits separate',
            'Redact private data (Rule 5.2) before you upload',
            'Federal e-filing is timely until midnight, court’s time zone',
            'Keep the Notice of Electronic Filing',
          ],
        },
      },
      { say: 'Midnight is the rule, but do not live there. Portals crash and uploads fail. File in the morning, and a glitch is an annoyance, not a disaster.' },
      { say: 'And a login is a signature. Courts give filing accounts to those who may use them. Check the rules, and never borrow a password you were not given.' },
      {
        check: {
          ask: 'The firm’s old demand letter template still has the last client’s name in the header and body. What is the best fix?',
          replies: [
            'Replace the name in the header only',
            'Start from the clean template, fill from the matter record, then search for old names',
            'Ask the new client to check for the old name',
          ],
          right: 1,
          why: 'Never start from an old matter’s file. A clean template, fields filled from the matter record, and a search for brackets and old names keep one client’s facts out of another’s.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do we name files with a date and a version, and never overwrite a version we have already shared?',
          look: ['version', 'date', 'find', 'shared', 'draft'],
          model: 'A date and version in the name let anyone find the latest draft and tell drafts apart. Overwriting a shared version destroys the record of what it said that day, and that can matter in a dispute.',
        },
      },
      { pause: PAUSE },
      { say: 'Next: what happens when the evidence itself is an email or a text, and the clock starts before anybody has filed a thing.' },
    ],
    recap: [
      'Keep each matter’s files in one place, named with a date, a description and a version. Never overwrite a shared version.',
      'Files carry metadata, including comments and tracked changes. Inspect and clean a file before it leaves the office.',
      'Start every template from the clean version, fill from the matter record, and search for old names and brackets.',
      'E-file a searchable PDF, redact under Rule 5.2, file early, and save the Notice of Electronic Filing.',
    ],
    words: [
      { term: 'metadata', means: 'hidden facts a file carries about itself: authors, dates, comments and tracked changes' },
      { term: 'template', means: 'a document with blanks and fields that is filled in again for each matter' },
      { term: 'CM/ECF', means: 'the federal courts’ case-management and electronic-filing system, used through a PACER login' },
      { term: 'redaction', means: 'permanently hiding private information in a document before it is filed or handed over' },
      { term: 'Notice of Electronic Filing', means: 'the court’s receipt that a document was filed, with its date, time and docket number' },
      { term: 'document management system', means: 'the office’s filing system for documents, with versions and access rules' },
    ],
    homework: {
      deed: 'Name and clean one real file the way a law office would',
      how: 'Pick a document of your own, like a résumé or a paper. Save it with a date, a description and a version, such as 2025-03-14 Resume v2. Then open the Document Inspector in Word, or File > Properties in a PDF reader, and write down every hidden item it finds: author names, comments, tracked changes. Remove them and save a PDF.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'para202-2',
    title: 'Electronic evidence: saving it before it is lost',
    minutes: 13,
    goals: [
      'Say what electronic evidence is and when the duty to save it begins',
      'Write the key parts of a litigation hold notice',
      'Explain what a hash value and metadata prove about an electronic file',
    ],
    steps: [
      {
        say: 'Think about your phone. Texts, photos, location, apps. Now picture a judge asking for all of it. That is the world this lesson lives in.',
        board: {
          title: 'PARA 202 · Lesson 2: Saving Electronic Evidence',
          lines: [
            'What counts as electronic evidence',
            'When the duty to save begins',
            'The litigation hold, step by step',
            'Keeping a file provably unchanged',
          ],
        },
      },
      { say: 'The federal rules call it electronically stored information, ESI. Email, text messages, chat apps, documents, photos, databases, voicemail, and more.' },
      { say: 'It is fragile. An email system can delete after sixty days. A phone is traded in. A teenager’s chat app erases messages on a timer.' },
      {
        say: 'So when must someone start saving? Not when the lawsuit is filed. Earlier. The duty to preserve starts when litigation is reasonably anticipated.',
        board: {
          title: 'When the duty begins',
          lines: [
            'When a lawsuit is reasonably anticipated',
            'A demand letter arrives: yes',
            'A serious injury or accident: often yes',
            'A threat to sue, a complaint to a regulator: often yes',
            'It lasts until the matter ends',
          ],
        },
      },
      { say: 'That applies to both sides, and to our client. The earlier the lawyer puts a tool in place to save things, the safer everyone is.' },
      { say: 'That tool is the litigation hold: a written notice, usually from the lawyer, telling the people who have relevant information to keep it.' },
      {
        say: 'A good hold notice is plain. It names the matter, says what to keep, for what dates, and what to stop doing. And it asks for a reply.',
        board: {
          title: 'A litigation hold says',
          lines: [
            'What the matter is, in one neutral sentence',
            'What to keep: email, texts, files, photos, calendars',
            'The dates it covers',
            'Stop deleting, and turn off auto-delete',
            'Confirm receipt in writing; the firm sends reminders',
          ],
        },
      },
      { say: 'The people who hold information are custodians. A manager, an assistant, and a driver can all be custodians, and so can your own client at home.' },
      { say: 'IT has a part too. Someone must stop automatic deletion, keep departing staff’s accounts and set aside backups. A notice nobody acts on is no hold.' },
      {
        check: {
          ask: 'A company gets a lawyer’s demand letter on Monday. It is not sued until August. When must it start saving its email?',
          replies: [
            'When the complaint is served in August',
            'When a judge orders it to',
            'On Monday, when it can reasonably expect a lawsuit',
            'Only when the other side asks for the emails in discovery',
          ],
          right: 2,
          why: 'The duty to preserve begins when litigation is reasonably anticipated. A demand letter is a clear signal. Waiting for a complaint or a request is too late.',
        },
      },
      {
        say: 'What if it is lost? Federal Rule 37(e) covers lost ESI that should have been kept, where reasonable steps were not taken and it cannot be replaced.',
        board: {
          title: 'Rule 37(e): if ESI is lost',
          lines: [
            'It should have been kept, and cannot be restored or replaced',
            'Prejudice to the other side: a cure no greater than needed',
            'Only with intent to deprive: the harshest penalties',
            'A jury may be told to assume the lost data was bad',
            'Or the case may be lost by default',
          ],
        },
      },
      {
        check: {
          ask: 'A client’s texts auto-deleted after a hold was due. The other person’s phone has the whole chat, and it is produced. How does Rule 37(e) apply?',
          replies: [
            'Always a default judgment',
            'Not much: it applies only to lost ESI that cannot be replaced',
            'It does not apply to texts at all',
          ],
          right: 1,
          why: 'Rule 37(e) reaches ESI that cannot be restored or replaced through other discovery. Here it was replaced. The lapse is still an embarrassment the lawyer must know about.',
        },
      },
      { say: 'Collection is the next step. Do not forward emails to yourself or drag files into a new folder. That can change dates and strip data.' },
      { say: 'Use a method that copies the file with its metadata, and write down who collected it, when, from where. That record is the chain of custody.' },
      {
        lab: {
          title: 'The fingerprint of a file',
          at: 0,
          intro: 'Come to the demonstration table. I have two copies of the same email and one altered copy. We will see how the law proves a file is unchanged.',
          steps: [
            {
              do: 'Run the hash tool on the original',
              see: 'It prints a long string of letters and numbers, the file’s hash value, a fingerprint made from every byte. This tool uses SHA-256, so it runs for 64 characters and starts 9f3a…',
            },
            {
              do: 'Run it on the forensic copy',
              ask: 'The copy’s hash is exactly the same as the original’s. What does that tell you?',
              replies: [
                'The files are identical in every byte',
                'The files probably look similar',
                'Nothing, hashes are random',
              ],
              right: 0,
              why: 'A match means the two files are identical, byte for byte. A hash cannot be matched by accident. That is how a collector proves a copy is faithful.',
            },
            {
              do: 'Change one comma in a third copy',
              see: 'The hash comes out as 4c01… and bears no resemblance to the first. One comma changed the whole fingerprint.',
            },
            {
              do: 'Open the properties of a dragged copy',
              ask: 'A copy dragged into a new folder shows a “date created” of today. What is the risk?',
              replies: [
                'None; dates never matter',
                'The dates may no longer show when the file was really made',
                'The file now has a virus',
              ],
              right: 1,
              why: 'A careless copy can change dates in the file’s properties. Dates can be crucial evidence, which is why we use a collection method that keeps metadata.',
            },
          ],
          record: 'In your own words: what are two things a hash value lets you prove in court?',
          after: 'A hash does not say what a file means. It says the file has not changed. In court that matters more than you would think.',
        },
      },
      { say: 'Last, the forms evidence takes. Native is the original format, like a Word file. An image is a PDF or TIFF picture of it. Each has its uses.' },
      { say: 'Early in a case the lawyers meet under Rule 26(f) to talk about what to save, where it lives, and how it will be produced. You prepare for that talk.' },
      { say: 'Your preparation: a list of custodians, the places their data lives, and any auto-delete settings. That list is gold to the lawyer.' },
      {
        code: {
          kind: 'write',
          title: 'Write the heart of a hold notice',
          prompt: 'Our client, Dana Ruiz, is being sued by a former landlord. Write a short hold paragraph to her: say what to keep (email, texts), tell her to stop deleting anything, and ask her to confirm she got it.',
          starter: 'Please keep stuff.',
          tests: [
            { name: 'Mentions email', uses: 'e-?mails?', flags: 'i' },
            { name: 'Mentions text messages', uses: 'texts?|text messages?', flags: 'i' },
            { name: 'Says not to delete or destroy', uses: '(do not|don.?t|never|stop|please do not|must not)[^.]{0,40}(delet|destroy|discard|erase|throw)|(delet|destroy|erase)[^.]{0,30}(nothing|none)', flags: 'i' },
            { name: 'Asks for confirmation', uses: 'confirm|acknowledge|reply|let (us|me) know|write back|respond', flags: 'i' },
            { name: 'Names the lease matter or landlord', uses: 'landlord|lease|lawsuit', flags: 'i' },
            { name: '25 to 110 words', words: [25, 110] },
          ],
          hints: [
            'Begin with why: “Because of the lawsuit with your former landlord, you must keep…”',
            'Be specific: email, text messages, photos, and anything about the apartment or the lease.',
            'End with an instruction: stop deleting anything, and reply to confirm you got this notice.',
          ],
          solution: 'Because of the lawsuit with your former landlord, you must keep every email, text message and photo about the lease or the apartment. Please do not delete anything, and turn off any setting that deletes messages automatically. Reply to this message to confirm that you have received it.',
          review: 'A good hold notice names the matter plainly, lists what to keep (email and texts at least), says to stop all deleting including automatic deletion, and asks for a written confirmation. It is clear to a non-lawyer and does not give legal opinions.',
          after: 'Clear, specific and answerable. That is a notice a court would respect.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does the duty to save evidence start before a lawsuit is filed?',
          look: ['anticipated', 'lawsuit', 'lost', 'delete', 'evidence'],
          model: 'Evidence can vanish long before anyone files, through auto-delete, new phones and departing staff. So the duty starts when a lawsuit can reasonably be expected, and a hold goes out then.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, once the data is saved, comes the largest job in e-discovery: reading it, and deciding what the other side may see.' },
    ],
    recap: [
      'The duty to preserve evidence begins when litigation is reasonably anticipated, not when a complaint is filed.',
      'A litigation hold is a written notice to custodians to keep specified information, stop deleting and confirm receipt. IT must also stop auto-deletion.',
      'If ESI that should have been kept is lost and cannot be replaced, Rule 37(e) lets a court cure the harm and, for intent, punish.',
      'Collect with a method that keeps metadata, record the chain of custody, and use a hash value to prove a copy is unchanged.',
    ],
    words: [
      { term: 'ESI', means: 'electronically stored information: email, texts, files, photos, databases and more' },
      { term: 'litigation hold', means: 'a written notice to keep information that may be evidence and to stop deleting it' },
      { term: 'custodian', means: 'a person or system that holds information that may be evidence' },
      { term: 'spoliation', means: 'the loss or destruction of evidence that should have been kept' },
      { term: 'hash value', means: 'a digital fingerprint of a file; any change to the file changes it' },
      { term: 'chain of custody', means: 'the written record of who collected and handled evidence, and when' },
      { term: 'native format', means: 'a file in its original form, such as a Word document or spreadsheet' },
    ],
    homework: {
      deed: 'List where your own important data lives and what deletes itself',
      how: 'Write a list of the places your own messages, photos and documents live: phone, email, cloud storage, chat apps. For each, find out whether it deletes automatically (look in settings, such as message timers or email retention). You are making the list a paralegal makes for a hold. Keep it, and note anything you would have to switch off.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'para202-3',
    title: 'Document review: relevance, privilege and the log',
    minutes: 14,
    goals: [
      'Decide whether a document is responsive, using relevance and proportionality',
      'Spot attorney-client privilege and work product, and know what waives them',
      'Write a privilege log entry that supports the claim without giving away the secret',
    ],
    steps: [
      {
        say: 'This is where e-discovery becomes work. Thousands of emails, one reviewer, and every decision matters. The big one is: privileged or not?',
        board: {
          title: 'PARA 202 · Lesson 3: Document Review',
          lines: [
            'The review workflow: from pile to production',
            'Relevant, responsive and proportional',
            'Privilege: attorney-client and work product',
            'The privilege log, and clawback',
          ],
        },
      },
      { say: 'First the pipeline. The data is collected, then processed: duplicates removed, text pulled out, dates extracted. Then people review it in a platform.' },
      { say: 'Software narrows the pile first: date ranges, custodians, search terms. Some systems also learn from a lawyer’s calls and rank what is left.' },
      { say: 'That learning approach is technology-assisted review. Courts accept it when lawyers test its results by sampling. A human is still responsible.' },
      {
        say: 'Now what is a reviewer deciding? Mostly three things, and each document gets a code for each.',
        board: {
          title: 'The three questions',
          lines: [
            'Responsive? Does it answer a request we received',
            'Privileged? Must it be protected from the other side',
            'Confidential? Does it need a protective-order stamp',
            'Sometimes: a hot document? Flag it for the lawyer',
          ],
        },
      },
      { say: 'Responsive starts with relevance. Rule 26(b)(1) says discovery covers matter relevant to a claim or defense and proportional to the needs of the case.' },
      { say: 'Proportional means the burden fits the stakes. A million emails to settle a small dispute is not proportional. That is for the lawyers to argue.' },
      {
        say: 'Now privilege. The attorney-client privilege protects a confidential communication, between a client and the lawyer, made to get or give legal advice.',
        board: {
          title: 'Attorney-client privilege',
          lines: [
            'A communication, in confidence',
            'Between client and lawyer (and their staff or agents)',
            'For the purpose of legal advice',
            'Not privileged: facts, or business advice, or a cc to a lawyer',
            'Told to an outsider? It can be waived',
          ],
        },
      },
      { say: 'Copying a lawyer on an email does not make it privileged. And a lawyer’s business advice, like “this price seems high,” may not be privileged either.' },
      { say: 'Work product is a second shield. Documents prepared in anticipation of litigation by a party or its representative are protected under Rule 26(b)(3).' },
      {
        check: {
          ask: 'A client emails her sister: “My lawyer says I will win.” The sister is not part of the case. How should the email be treated?',
          replies: [
            'Privileged, because it mentions a lawyer',
            'Privileged, because she is family',
            'Probably not privileged; she shared the advice with an outsider, so flag it for the lawyer',
            'Not responsive, because it is personal',
          ],
          right: 2,
          why: 'Repeating a lawyer’s advice to an outsider can give up the privilege. Mentioning a lawyer does not create it. The lawyer decides, so flag it.',
        },
      },
      {
        lab: {
          title: 'Review a batch of emails',
          at: 2,
          intro: 'Come to the research slates. Marisol has five emails open from a lease case. Code each one for responsive and privileged.',
          steps: [
            {
              do: 'Open email 1: Dana to Attorney Hale',
              ask: 'Dana asks her lawyer whether she may end the lease early. The request covers “communications about the lease.” How do you code it?',
              replies: [
                'Responsive, not privileged',
                'Responsive and privileged: withhold and log it',
                'Not responsive',
              ],
              right: 1,
              why: 'It is about the lease, so it is responsive. It is a confidential request for legal advice, so it is privileged. It is withheld and goes on the privilege log.',
            },
            {
              do: 'Open email 2: the landlord’s manager to Dana',
              see: 'It says the rent is late and a fee applies. It came from the opposing side and holds no legal advice. Responsive, not privileged: it will be produced.',
            },
            {
              do: 'Open email 3: a lunch invitation',
              see: 'A coworker suggests tacos on Friday. It says nothing about the lease or the case. Not responsive. It is not produced, and it does not go on the log.',
            },
            {
              do: 'Open email 4: Hale’s memo to the file',
              ask: 'The lawyer’s memo analyzes the weak points of Dana’s case, written after the landlord’s demand letter. What protects it?',
              replies: [
                'Nothing; a memo is just a document',
                'Work product: prepared in anticipation of litigation',
                'The cc line',
              ],
              right: 1,
              why: 'It was prepared by counsel because litigation was anticipated, and it holds mental impressions. That is work product, withheld and logged.',
            },
            {
              do: 'Open email 5: Dana to Hale, copying her roommate',
              see: 'Dana shares legal questions in an email and copies a roommate who is not part of the matter. A third party may have waived the privilege. Mark it and send it to the attorney to decide.',
            },
          ],
          record: 'In your own words: what are two clues that an email is probably privileged?',
          after: 'You code, the lawyer decides the hard calls. A good reviewer knows which are which.',
        },
      },
      {
        say: 'What happens with a document that is partly privileged? You produce it with the privileged part blacked out and stamped “Redacted — Privileged.”',
      },
      {
        say: 'Everything withheld is listed on a privilege log. Rule 26(b)(5)(A) requires you to describe what you hold back without revealing the secret.',
        board: {
          title: 'A privilege log entry',
          lines: [
            'Control number · date · type (email, memo)',
            'Author and every recipient, with roles (Esq.)',
            'The privilege claimed: AC or WP',
            'Description: the kind of advice, no secrets',
            'Good: “Email to counsel requesting legal advice on lease”',
          ],
        },
      },
      { say: 'The description must let the other side and the judge weigh your claim. “Privileged” alone is not enough. Giving away the advice defeats the point.' },
      { say: 'One safety net: a court order under Federal Rule of Evidence 502(d) can say that sending privileged material by mistake in this case waives nothing.' },
      { say: 'If privileged material slips out anyway, a clawback notice asks for it back. The other side must return, sequester or destroy it (Rule 26(b)(5)(B)).' },
      {
        check: {
          ask: 'Which privilege log description is best for an email from the client to her lawyer?',
          replies: [
            'Email about secret plan',
            'Email to counsel requesting legal advice regarding lease dispute',
            'Privileged',
            'Dana asks if she can get out of the lease without paying the last two months',
          ],
          right: 1,
          why: 'It tells the other side the kind of document, who and the purpose, so the claim can be tested. The last one gives away the advice sought, and “privileged” alone says nothing.',
        },
      },
      {
        code: {
          kind: 'write',
          title: 'Write a privilege log description',
          prompt: 'Email dated May 2, 2025, from client Dana Ruiz to Attorney Ellen Hale asking for legal advice about ending her lease. Write the log description in one or two sentences, without giving away what she asked.',
          starter: 'Dana asks Hale whether she can end her lease early without paying.',
          tests: [
            { name: 'Says it is an email', uses: 'e-?mail', flags: 'i' },
            { name: 'Names the author: Ruiz', uses: 'Ruiz' },
            { name: 'Names the lawyer: Hale', uses: 'Hale' },
            { name: 'Says it asks for legal advice', uses: 'legal advice', flags: 'i' },
            { name: 'Does not reveal what she asked', lacks: '\\b(end|ending|terminat\\w*|cancel\\w*|break\\w*|early|without paying|move out|get out)\\b', flags: 'i' },
            { name: '8 to 45 words', words: [8, 45] },
          ],
          hints: [
            'Name the kind of document, who wrote it, who got it, and the date.',
            'Say her purpose in general words: “requesting legal advice.”',
            'You may say the subject is her lease. Do not say what she wants to do about it.',
          ],
          solution: 'Confidential email dated May 2, 2025, from client Dana Ruiz to counsel Ellen Hale, requesting legal advice regarding her lease.',
          review: 'A good entry names the document type, the date, the author and the lawyer recipient, the privilege purpose (requesting legal advice) and a general subject. It must not reveal what she asked or what the lawyer replied.',
          after: 'Enough for a judge to test the claim and nothing a reader could use. That is the balance.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does copying a lawyer on an email not make it privileged?',
          look: ['legal advice', 'confidential', 'purpose', 'business'],
          model: 'Privilege protects confidential communications made to get or give legal advice. A cc line does not change the purpose of the email. A price list or business update stays unprotected even if a lawyer reads it.',
        },
      },
      { pause: PAUSE },
      { say: 'Next: the documents that survive review go to the other side. Numbering, format and a last look before the button. Then we deal with the machines.' },
    ],
    recap: [
      'Review codes each document for responsiveness, privilege and confidentiality. Relevance and proportionality set what is responsive.',
      'Attorney-client privilege covers a confidential client-lawyer communication for legal advice. Work product protects material prepared for litigation.',
      'Copying a lawyer does not create privilege, and sharing advice with an outsider may waive it. Flag hard calls for the lawyer.',
      'Log every withheld document so its claim can be tested without revealing the secret. A 502(d) order guards against accidental waiver.',
    ],
    words: [
      { term: 'responsive', means: 'answering a discovery request; a document that must be produced unless protected' },
      { term: 'proportionality', means: 'the idea that discovery’s burden should fit the needs and stakes of the case' },
      { term: 'attorney-client privilege', means: 'protection for confidential communications between client and lawyer made to get or give legal advice' },
      { term: 'work product', means: 'material prepared by or for a party in anticipation of litigation, protected from discovery' },
      { term: 'privilege log', means: 'a list of withheld documents, described enough to test the privilege claim without revealing the secret' },
      { term: 'waiver', means: 'giving up a privilege, for example by telling the protected communication to an outsider' },
      { term: 'technology-assisted review', means: 'software that learns from reviewers’ decisions to rank the documents still to be read' },
    ],
    homework: {
      deed: 'Sort ten of your own emails like a document reviewer',
      how: 'Pick ten emails from your inbox. For each, write whether it would be responsive to a request for “everything about my classes,” and whether a lawyer would likely consider any of them privileged. Then write one privilege-log style line (date, from, to, type, short description) for any that you believe is protected. Do not use real client information.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'para202-4',
    title: 'Producing documents, security, and checking AI',
    minutes: 14,
    goals: [
      'Assemble a production: Bates numbers, format, a cover letter and a final check',
      'Handle client data securely and know what to do after a mistake',
      'Check an AI tool’s summary or citation before anyone relies on it',
    ],
    steps: [
      {
        say: 'You have reviewed, coded and logged. Now the documents leave the building. Everything from here happens once, and mistakes cannot be pulled back.',
        board: {
          title: 'PARA 202 · Lesson 4: Producing and Protecting',
          lines: [
            'Preparing a production set',
            'Bates numbers and formats',
            'Protecting client data',
            'AI: use it, and check every word',
          ],
        },
      },
      { say: 'A production is the set of documents handed to the other side. The form is set by the request, an agreement between the lawyers, or a court order.' },
      { say: 'If a request names no ESI form, Rule 34(b)(2)(E) says produce it as ordinarily kept or in a reasonably usable form. Usually the lawyers agree early.' },
      {
        say: 'Every page gets a unique Bates number, a prefix and a counter. It lets anyone cite “page 17 of our production” with no doubt.',
        board: {
          title: 'Bates numbering',
          lines: [
            'Prefix names the party: RUIZ',
            'Counter runs on, never repeats: 000001, 000002…',
            'Doc 1 has 12 pages: RUIZ000001 to RUIZ000012',
            'Doc 2 starts at RUIZ000013',
            'Native files get one number and a slip sheet',
          ],
        },
      },
      { say: 'Confidential pages get a stamp too, if a protective order allows it. The stamp and the Bates number are burned onto the image, so they cannot be lost.' },
      {
        solve: {
          title: 'The last Bates number',
          prompt: 'The firm produces three documents with the prefix `ACME`, numbered from `ACME000001`. They run 12, 7 and 20 pages. What is the Bates number of the last page of the third document?',
          answer: 'ACME000039',
          accept: ['ACME 000039', 'acme000039'],
          hints: [
            'Add the pages: 12 + 7 + 20.',
            'The counter ends at 39. Keep the prefix and pad the number to six digits.',
          ],
          solution: '12 + 7 + 20 = 39 pages in all, and the counter starts at 1, so the last page is number 39. Padded to six digits: ACME000039.',
          after: 'Six digits, a prefix, and no gaps. That is a clean set.',
        },
      },
      {
        say: 'A production is not done until it is checked. Counts first: do the numbers run without gaps or repeats? Then a sample of pages against the log.',
        board: {
          title: 'Before the production goes out',
          lines: [
            'Bates numbers continuous, no gaps or repeats',
            'Nothing on the privilege log is inside the set',
            'Redactions are burned in, not a black box over text',
            'The lawyer has reviewed and approved',
            'A copy of exactly what was sent is saved',
          ],
        },
      },
      { say: 'Redactions have caused real disasters. A black box drawn over PDF text can leave the words underneath. Use a true redaction tool, then test it.' },
      { say: 'The lawyer is responsible. Under Rule 26(g), signing a response certifies a reasonable inquiry. Your care is what makes that signature honest.' },
      {
        check: {
          ask: 'A production runs RUIZ000001 to RUIZ000240, but a page check shows RUIZ000118 missing. What do you do?',
          replies: [
            'Send it; one page will not be noticed',
            'Find out why. Do not send until the gap is explained or fixed',
            'Renumber the pages after 118 to close the gap',
            'Add a blank page marked 118',
          ],
          right: 1,
          why: 'A missing number may mean a dropped page, or a withheld one that needs a slip sheet. Find out which before the set leaves. Renumbering hides the problem.',
        },
      },
      { say: 'Now protecting what you hold. ABA Model Rule 1.6(c) requires reasonable efforts to prevent unauthorized disclosure of client information.' },
      {
        say: 'In practice that is a short list of habits. Do them without fail and you will avoid nearly every breach a firm suffers.',
        board: {
          title: 'Habits that protect client data',
          lines: [
            'Encrypt laptops and phones; use two-step sign-in',
            'Send a secure link, not a large attachment, and set it to expire',
            'Send the password by a different channel',
            'Check every email recipient before you click Send',
            'Phone to confirm any change in wiring instructions',
          ],
        },
      },
      { say: 'Wire fraud costs real money: a fake email says “our bank details have changed.” Call a number you already have before moving a dollar.' },
      { say: 'And if you misdirect an email, tell the lawyer at once. A fast report can often fix it. A hidden one cannot.' },
      {
        check: {
          ask: 'A free public AI chatbot would summarize a client’s medical records in seconds. The firm has not approved it. What do you do?',
          replies: [
            'Paste in the records; speed helps the client',
            'Paste in only half of the records',
            'Do not paste them in; ask the lawyer which approved tool to use',
            'Remove the client’s name and paste in the rest',
          ],
          right: 2,
          why: 'Medical records are confidential, and a public tool may store what it is given. Use only a tool the firm has approved for client data. Removing a name rarely makes records anonymous.',
        },
      },
      {
        lab: {
          title: 'Check the machine’s work',
          at: 0,
          intro: 'Come to the demonstration table. A new AI tool has produced a summary and a citation. Your job is to check both before the lawyer sees them.',
          steps: [
            {
              do: 'Read the AI’s summary of an email thread',
              see: 'It reads: “Opposing counsel agreed to extend the deadline to June 30.” It is confident and clear.',
            },
            {
              do: 'Read the original email',
              ask: 'The email says: “I will ask my client whether she can agree to June 30.” What is wrong with the summary?',
              replies: [
                'Nothing; it is close enough',
                'It turned a question into an agreement',
                'It is too long',
              ],
              right: 1,
              why: 'A promise to ask is not an agreement. A summary that sounds right can state the opposite of what the source says. Check against the source.',
            },
            {
              do: 'Look up the case the AI cited',
              see: 'It cites “Harlan v. Orion Freight, 512 F.3d 311.” You search the reporter and the citator. No such case exists. The tool made up the name and the holding, and the cite leads nowhere.',
            },
            {
              do: 'Decide what to do',
              ask: 'The lawyer is waiting on the brief. What do you do about the citation?',
              replies: [
                'Remove it, tell the lawyer, and find real authority if needed',
                'Leave it; the AI is usually right',
                'Change the number until it works',
              ],
              right: 0,
              why: 'A citation you cannot find must not appear. In 2023 lawyers in a New York federal case were fined $5,000 for filing a brief with cases an AI made up. Tell the lawyer, and verify everything.',
            },
          ],
          record: 'In your own words: what two checks would you make on any AI summary or citation?',
          after: 'Use the tool, and check it. The lawyer’s name is on the paper, and so is yours.',
        },
      },
      {
        say: 'The American Bar Association’s Formal Opinion 512 (2024) is plain: lawyers must understand the tool, protect confidentiality and review the output.',
        board: {
          title: 'Using AI at a law office',
          lines: [
            'Use only the tools your firm has approved',
            'Never paste client secrets into a public chatbot',
            'Verify every fact, quote and citation against the source',
            'The lawyer stays responsible for the work',
            'Keep a note of what you used it for',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: why is it a problem to paste a client’s documents into a free public AI tool, and what do you do instead?',
          look: ['confidential', 'approved', 'firm', 'policy', 'client'],
          model: 'The client’s information is confidential, and a public tool may store or reuse what is typed into it, which could break that duty. Use only a tool the firm has approved for client data, under its policy, and ask the lawyer if unsure.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the class. Save early, read with care, protect what is secret, and check every machine. You are ready for a litigation team.' },
    ],
    recap: [
      'Produce in the agreed form, number every page with a Bates number, and check for gaps, privileged documents and real redactions before it leaves.',
      'The lawyer signs under Rule 26(g); your careful checking makes that signature honest. Keep a copy of exactly what was produced.',
      'Protect client data: encryption, secure links, a separate password, careful addressing, a phone call before wiring money. Report mistakes at once.',
      'Use only approved AI tools, never paste confidential data into a public one, and verify every fact, quote and citation against the source.',
    ],
    words: [
      { term: 'production', means: 'the set of documents one side hands to the other in discovery' },
      { term: 'Bates number', means: 'a unique number, with a prefix, stamped on each page of a production' },
      { term: 'protective order', means: 'a court order limiting how produced confidential information may be used' },
      { term: 'redaction', means: 'permanent removal of protected or private text from a produced page' },
      { term: 'hallucination', means: 'an AI tool’s confident statement that is false, such as a case that does not exist' },
      { term: 'two-step sign-in', means: 'a login that needs a password and a second proof, such as a code on a phone' },
    ],
    homework: {
      deed: 'Fact-check one AI answer against real sources',
      how: 'Ask a free AI tool a factual question about a law you can look up, such as how long a person in your state has to file a small-claims case. Then find the real answer on your state court’s website. Write down what the AI got right, what it got wrong and what it left out. Never type private information into it.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'para202-5',
    title: 'Search terms: finding the right emails',
    minutes: 13,
    goals: [
      'Build a search with AND, OR, NOT, a phrase and a proximity connector',
      'Test a search by reading samples of what it found and what it missed',
      'Estimate how many responsive documents a collection holds from a sample',
    ],
    steps: [
      {
        say: 'In lesson 3 you met search terms as a way to shrink the pile. Today you build them and test them, because a bad term list quietly ruins a review.',
        board: {
          title: 'PARA 202 · Lesson 5: Search Terms',
          lines: [
            'Connectors: AND, OR, NOT, phrases, nearness',
            'Too broad drowns you; too narrow hides the key email',
            'Test every list by reading samples',
            'Estimate the whole from a sample',
          ],
        },
      },
      { say: 'There are two ways to fail. A search that is too broad buries you in junk. A search that is too narrow misses the one email that decides the case.' },
      {
        say: 'Your tools are a handful of connectors. Learn these five and you can search almost any platform or mailbox.',
        board: {
          title: 'The connectors',
          lines: [
            'AND: both words appear (lease AND deposit)',
            'OR: either may appear (lease OR rental)',
            'NOT: drops a word (deposit NOT bank)',
            '“Phrase”: exact words together (“security deposit”)',
            'Near: deposit w/10 return, within ten words',
          ],
        },
      },
      { say: 'Syntax differs by platform. One writes w/10, another NEAR/10, and wildcards vary. Read the help page before you trust any result.' },
      { say: 'A phrase finds two words side by side. Security AND deposit finds them anywhere in an email, even sentences apart. Choose the one you mean.' },
      { say: 'Filters help too. A date range or a list of custodians narrows the pile before a single word is searched, and it is exact and cheap. Use them first.' },
      { say: 'Our case: a landlord, Harbor Properties, is sued by a tenant over a security deposit. We need emails about the deposit, move-out and damage.' },
      {
        say: 'Watch a search improve. The first draft is one word, and it finds the wrong things.',
        board: {
          title: 'Revising a search (an example)',
          lines: [
            'Draft 1: deposit  →  6,200 hits, many about banks',
            'Draft 2: deposit AND (tenant OR lease OR move-out)',
            'Read ten hits: eight fit the case',
            'Read ten misses: one says “she wants her bond back”',
            'Draft 3: add bond to the list',
          ],
        },
      },
      {
        check: {
          ask: 'A search for deposit returns thousands of emails about bank deposits. Which revision best narrows it to the tenant dispute?',
          replies: [
            'deposit AND (tenant OR lease OR move-out)',
            'deposit OR bank',
            'Delete the word deposit from the search',
            'Search only for the word the',
          ],
          right: 0,
          why: 'AND with a few context words keeps emails that mention the deposit along with the tenancy. OR adds more hits, and the other two defeat the search.',
        },
      },
      { say: 'The test has two halves. Read a random sample of the hits to see how many are on target. Then read a sample of the documents that did not hit.' },
      { say: 'The second half is the one people skip, and it is the only way to learn what your terms missed: nicknames, abbreviations, misspellings and slang.' },
      {
        lab: {
          title: 'Test a search term list',
          at: 2,
          intro: 'Come to the research slates. Marisol has run a first draft of our terms on the Harbor emails. Let us test it before anyone trusts it.',
          steps: [
            {
              do: 'Run the first draft: deposit',
              see: 'The slate reports 6,200 hits. You open ten at random: six are about a bank deposit, two about a catering order, two about the tenant.',
            },
            {
              do: 'Add context and run it again',
              ask: 'Which version best keeps the tenant emails and drops the bank talk?',
              replies: [
                'deposit AND (tenant OR lease OR move-out)',
                'deposit OR tenant',
                'NOT deposit',
              ],
              right: 0,
              why: 'AND with context words narrows to the tenancy. OR widens the search, and NOT deposit throws away the very thing we want.',
            },
            {
              do: 'Read ten emails that did not hit',
              see: 'Nine are lunch plans and newsletters. One, from the manager, says “she wants her bond back.” The manager’s word for the deposit was bond.',
            },
            {
              do: 'Add the nickname and run it again',
              ask: 'What is the lesson of that missed email?',
              replies: [
                'Search terms are tested and revised, never run just once',
                'Nicknames never matter in a lawsuit',
                'Fewer terms are always better',
              ],
              right: 0,
              why: 'People write in their own words. Reading what the search missed is how you find those words and add them.',
            },
          ],
          record: 'In your own words: why did we read emails that did not match the search?',
          after: 'Test, read, revise. A term list is a draft until a person has read what it found and what it missed.',
        },
      },
      {
        say: 'Now sampling. You cannot read everything, so read a random sample and scale up. Do not pick the interesting ones.',
        board: {
          title: 'Estimating from a sample',
          lines: [
            'Random: every document has the same chance',
            'Find the share in the sample',
            'Apply that share to the whole collection',
            'A bigger sample gives a tighter estimate',
            'Report: “about 1,500, from a sample of 200”',
          ],
        },
      },
      {
        solve: {
          title: 'Estimate from a sample',
          prompt: 'After processing, a collection holds 10,000 documents. A reviewer reads a random sample of 200 and finds 30 responsive. About how many responsive documents does the whole collection hold?',
          answer: 1500,
          unit: 'documents',
          hints: [
            'First find the share of the sample that was responsive: 30 out of 200.',
            '30 ÷ 200 = 0.15, which is 15 percent.',
            'Apply 15 percent to all 10,000 documents.',
          ],
          solution: '30 ÷ 200 = 15% responsive in the sample. 15% of 10,000 = 0.15 × 10,000 = 1,500 responsive documents, as an estimate.',
          after: 'About 1,500. Say “about,” and say how big the sample was. A bigger sample gives a tighter estimate.',
        },
      },
      {
        check: {
          ask: 'A colleague picks the 50 emails that look most interesting and calls it a sample. What is wrong?',
          replies: [
            'Nothing; interesting emails are the best sample',
            'A sample must be random, or its share cannot be scaled up honestly',
            'Fifty is always too many',
          ],
          right: 1,
          why: 'Hand-picked documents show your hunch, not the collection. A random sample gives every document the same chance, so its share stands for the whole.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do we read a sample of the documents that did NOT match a search?',
          look: ['missed', 'nickname', 'terms', 'sample', 'revise'],
          model: 'The hits only show what the terms caught. Reading a sample of the misses shows what they missed, like nicknames or misspellings, so we can add those words and search again.',
        },
      },
      { pause: PAUSE },
      { say: 'Next: the other half of preservation. A hold only works if it reaches the right people and gets followed up. That is a process, and we will run it.' },
    ],
    recap: [
      'Connectors build searches: AND, OR, NOT, exact phrases and nearness. Syntax differs by platform, so read the help page first.',
      'Test a search by reading a random sample of the hits and a sample of the misses, then revise the terms.',
      'Estimate by scaling a random sample’s share up to the whole collection, and say “about” and the sample’s size.',
      'People use nicknames, slang and misspellings. Reading the misses is how you find them.',
    ],
    words: [
      { term: 'Boolean search', means: 'a search built from connectors like AND, OR and NOT' },
      { term: 'proximity search', means: 'a search for words that appear within a set number of words of each other' },
      { term: 'hit', means: 'a document that matches a search' },
      { term: 'random sample', means: 'documents chosen by chance so each has an equal chance of being picked' },
      { term: 'false positive', means: 'a hit that turns out not to be relevant, like a bank deposit in a tenant case' },
    ],
    homework: {
      deed: 'Build, test and revise a search on your own email',
      how: '1. Pick a topic in your own mailbox, like a class, a trip or an order. 2. Write a search that uses quotes, OR and a minus sign (Gmail) or AND, OR and NOT (Outlook). 3. Read the first ten hits and note how many fit. 4. Read ten emails from the same dates that did NOT match and note any you wish had. 5. Revise the search once and rerun it. 6. Save a short table: draft, hits, ten read, ten fit.',
      link: 'https://support.google.com/mail/answer/7190',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'para202-6',
    title: 'Running a hold: custodians, sources and follow-up',
    minutes: 13,
    goals: [
      'Build a data-source list from an interview with a client',
      'Write a hold notice in plain words that people will actually follow',
      'Track confirmations, send reminders and know when a hold ends',
    ],
    steps: [
      {
        say: 'Lesson 2 told you what a hold is. Now you run one. A hold sent and forgotten protects nobody; it is a process with names, dates and follow-up.',
        board: {
          title: 'PARA 202 · Lesson 6: Running a Hold',
          lines: [
            'Interview: who, where, which devices',
            'The data-source list',
            'A notice in plain words',
            'Tracking, reminders, updates and release',
          ],
        },
      },
      { say: 'It begins with an interview of the client and the lawyer. Who worked on the matter? Where did they keep things? Which phones and apps did they use?' },
      { say: 'Ask about personal phones and chat apps too. People text about work all the time, and those messages count if they relate to the dispute.' },
      {
        say: 'Write what you learn as a data-source list: a simple table. You will reuse this table in lesson 10.',
        board: {
          title: 'A data-source list (example)',
          lines: [
            'Manager’s work email: cloud, auto-deletes at 90 days',
            'Manager’s phone texts: personal phone, deletes at 30 days',
            'Shared drive “Leases”: IT owns it, backed up weekly',
            'Former assistant’s account: scheduled for removal',
            'For each: owner, what deletes, who stops it',
          ],
        },
      },
      { say: 'The risky sources are always the same: personal phones, disappearing-message apps, shared drives, backups and the accounts of people who have left.' },
      {
        check: {
          ask: 'A manager texted a tenant from her personal phone about the deposit. Does the hold reach those texts?',
          replies: [
            'No, because the phone is personal',
            'Yes; relevant texts count wherever they sit, so she must keep them',
            'Only if the company paid the phone bill',
          ],
          right: 1,
          why: 'The duty follows the information, not the owner of the device. Relevant texts on a personal phone are within reach of the hold, and she must turn off auto-delete.',
        },
      },
      { say: 'The lawyer usually signs and sends the notice. You draft it, track it and chase it. The advice in it is the lawyer’s, never yours.' },
      {
        say: 'Now the notice itself. People skim legal language, so plain words win.',
        board: {
          title: 'A plain hold says',
          lines: [
            'The matter, in one neutral sentence',
            'The dates it covers',
            'Keep: email, texts, photos, files, notes',
            'Stop: deleting, and any auto-delete setting',
            'Reply by a date to confirm',
          ],
        },
      },
      { say: 'Do not forget the client at home. A client who “tidies up” old texts can hurt a case more than any mistake the firm makes, so tell her plainly.' },
      {
        code: {
          kind: 'write',
          title: 'Write the hold in plain words',
          prompt: 'The Ruiz lease dispute covers January 1, 2024 to today. Write the “what to do” part of a hold for a manager who is not a lawyer: what to keep, what to stop, and how to reply.',
          starter: 'Pursuant to the aforementioned litigation, you shall refrain from spoliation of ESI.',
          tests: [
            { name: 'Says to keep email and texts', uses: 'text', flags: 'i' },
            { name: 'Says to stop deleting', uses: 'delet', flags: 'i' },
            { name: 'Asks for a reply or confirmation', uses: 'repl|confirm', flags: 'i' },
            { name: 'Gives the dates', uses: '20\\d\\d' },
            { name: 'No legal jargon', lacks: '\\b(pursuant|aforementioned|shall|herein|spoliation)\\b', flags: 'i' },
            { name: '35 to 90 words', words: [35, 90] },
          ],
          hints: [
            'Say what to keep: email, text messages, photos and files about the dispute.',
            'Say what to stop: deleting anything, and any setting that deletes messages on its own.',
            'End with who to tell and by when, and give the dates the hold covers.',
          ],
          solution: 'Please keep everything about the Ruiz lease dispute from January 1, 2024 to today. That includes email, text messages, photos and files, on your phone and your computer. Do not delete anything, and turn off any setting that deletes messages on its own. Reply to this email by Friday to confirm you got this. Call me if you have any question.',
          review: 'A good hold names the matter and dates, lists what to keep including texts, says to stop deleting and turn off auto-delete, and asks for a reply, all in plain words a non-lawyer follows.',
          after: 'That is a hold a busy manager can follow in a minute. Plain words get done.',
        },
      },
      {
        say: 'After you send it, track it. A hold is only as good as the table that shows who has confirmed and who has gone quiet.',
        board: {
          title: 'The hold tracker',
          lines: [
            'One row per custodian, plus IT',
            'Columns: sent, confirmed, reminded, notes',
            'Silent after three business days: remind',
            'Still silent: tell the lawyer',
            'IT: confirm in writing that deletion is off',
          ],
        },
      },
      { say: 'Holds change. New people join the matter and new claims appear, so send updates and log them. A hold ends only when the lawyer says so in writing.' },
      { say: 'Save the notice you sent and every reply in the matter folder. They are the proof that the hold was real, and the court may ask to see them.' },
      {
        check: {
          ask: 'Ten days after the hold went out, one custodian still has not replied. What is the best next step?',
          replies: [
            'Assume he got it and move on',
            'Send a reminder, and tell the lawyer if he stays silent',
            'Delete his name from the tracker',
          ],
          right: 1,
          why: 'Silence is not confirmation. Remind him, and if it continues the lawyer decides what to do. The tracker should always show the truth.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a hold go to the IT team as well as to the people who hold the information?',
          look: ['automatic', 'delete', 'backups', 'IT', 'accounts'],
          model: 'People can keep what they control, but only IT can stop automatic deletion, set aside backups and keep the accounts of people who left. A notice nobody acts on is not a hold.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, review practice. You will code documents quickly, and learn which calls to make and which to hand to a lawyer.' },
    ],
    recap: [
      'Interview first, then keep a data-source list: each source, its owner, what deletes it and who stops it.',
      'The duty follows the information, so relevant texts on a personal phone are covered. Include disappearing-message apps and departed staff.',
      'Write the notice in plain words: what to keep, the dates, stop deleting, and reply to confirm.',
      'Track every confirmation, remind the silent, send updates, and end the hold only when the lawyer says so in writing.',
    ],
    words: [
      { term: 'custodian', means: 'a person who holds information that may be relevant and must keep it' },
      { term: 'data source list', means: 'a table of where relevant information lives, who owns it and what could delete it' },
      { term: 'auto-delete', means: 'a setting that erases messages or files after a set time' },
      { term: 'acknowledgment', means: 'a custodian’s written reply that he got the hold and will follow it' },
      { term: 'release', means: 'the lawyer’s written notice that a hold has ended' },
    ],
    homework: {
      deed: 'Make a data-source list and a plain hold for your own school work',
      how: '1. List every place your work for one class lives: email, phone, cloud drive, chat apps, notebooks. 2. For each, note whether anything auto-deletes. 3. Write a six-sentence plain-words hold to yourself for that class, with dates. 4. Turn off one auto-delete setting if you find one that matters. 5. Make a one-row tracker with the date you sent it and the date you confirmed.',
      link: 'https://www.law.cornell.edu/rules/frcp/rule_37',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'para202-7',
    title: 'Coding documents: responsive, privileged, hot',
    minutes: 14,
    goals: [
      'Code a document for responsiveness, privilege and confidentiality',
      'Escalate close calls and hot documents to the lawyer instead of guessing',
      'Measure a review tool with precision and recall',
    ],
    steps: [
      {
        say: 'You learned the three decisions in lesson 3. Today you practice them on real-looking emails, quickly and carefully, and learn when to hand a call up.',
        board: {
          title: 'PARA 202 · Lesson 7: Coding Documents',
          lines: [
            'The coding panel: what you click on each document',
            'Read the whole thread and every attachment',
            'Partly privileged: redact, do not withhold all',
            'Precision and recall: grading a tool',
          ],
        },
      },
      {
        say: 'On a review platform each document gets a coding panel. A few boxes, clicked a few hundred times a day.',
        board: {
          title: 'The coding panel',
          lines: [
            'Responsive: yes or no',
            'Privilege: no, yes, or needs lawyer',
            'Confidentiality designation, if an order has levels',
            'Hot: a key document for the lawyer today',
            'Notes: one line on why, for hard calls',
          ],
        },
      },
      { say: 'A hot document matters unusually: an admission, a smoking gun, a surprise. You flag it and tell the lawyer the same day. You do not sit on it.' },
      {
        say: 'Speed comes from a routine, but the routine must include these checks. Most review mistakes come from skipping one.',
        board: {
          title: 'Before you click',
          lines: [
            'Read the whole thread, bottom to top',
            'Open every attachment',
            'A lawyer in cc does not make it privileged',
            'An outsider on the email may have waived privilege',
            'Unsure? Code “needs lawyer.” Never guess.',
          ],
        },
      },
      { say: 'If only part of a document is privileged, usually produce it with that part redacted, and log the redaction. Do not withhold the whole email.' },
      { say: 'Teams write a review protocol so that two reviewers code the same document the same way, and they meet to compare their hard calls.' },
      { say: 'If a protective order has confidentiality levels, you stamp what qualifies. The order defines the levels, so read it; do not rely on a feeling.' },
      { say: 'Our case: Ruiz sued Harbor Properties over her deposit and the heat in unit 4B. We represent Harbor. The request asks for documents about both.' },
      {
        lab: {
          title: 'Code five emails',
          at: 2,
          intro: 'Come to the research slates. Marisol has five Harbor emails queued. Code each one as you would for the review team.',
          steps: [
            {
              do: 'Open email 1: maintenance to manager about unit 4B’s heater',
              ask: 'How do you code it?',
              replies: [
                'Responsive, not privileged',
                'Not responsive',
                'Privileged',
              ],
              right: 0,
              why: 'It is about the heat in unit 4B, which the request covers, and no lawyer is involved. It is responsive and not privileged.',
            },
            {
              do: 'Open email 2: manager forwards a complaint to the lawyer',
              ask: 'She asks, “How should we respond?” How do you code privilege?',
              replies: [
                'Privileged: a client asking its lawyer for advice',
                'Not privileged: it only forwards a complaint',
                'Needs no code',
              ],
              right: 0,
              why: 'A confidential request from the client to its lawyer for legal advice is privileged. The tenant’s complaint itself is not, and is produced if responsive.',
            },
            {
              do: 'Open email 3: lunch plans',
              see: 'It is about sandwiches. You code it not responsive in two seconds and move on. Most of review is quick calls like this one.',
            },
            {
              do: 'Open email 4: lawyer’s advice, a contractor copied',
              ask: 'The contractor is an outsider. What do you code?',
              replies: [
                'Privileged; a cc never matters',
                'Needs lawyer: an outsider on the email may have waived privilege',
                'Not privileged; produce it',
              ],
              right: 1,
              why: 'Sharing advice with an outsider can waive the privilege, but a contractor who needs the advice to do the work may be treated differently. That is a lawyer’s call.',
            },
            {
              do: 'Open email 5: “We never fixed the heater. Ruiz is right.”',
              ask: 'What do you do?',
              replies: [
                'Code it responsive, flag it hot, and tell the lawyer today',
                'Code it not responsive because it hurts the client',
                'Delete it',
              ],
              right: 0,
              why: 'Harmful documents that answer a request must be produced unless privileged. You never hide them. Flag it so the lawyer hears the bad news early.',
            },
          ],
          record: 'In your own words: why do you flag a harmful document instead of leaving it out?',
          after: 'Five calls, three of them judgment. A good reviewer is fast on the easy ones and honest on the hard ones.',
        },
      },
      {
        check: {
          ask: 'A two-page email is a business update, except for one paragraph where the lawyer’s legal advice is repeated. What is the usual handling?',
          replies: [
            'Withhold the whole email',
            'Produce the whole email; privilege is all or nothing',
            'Produce it with the one paragraph redacted, and log the redaction',
            'Delete the paragraph and send it without a note',
          ],
          right: 2,
          why: 'Privilege protects the advice, not the whole email. Redact that paragraph, produce the rest, and log the redaction so the other side can test the claim.',
        },
      },
      { say: 'Now grading the tool. Two numbers tell you how well software sorted documents. They sound alike and they are not, so say them slowly.' },
      {
        say: 'Precision asks, of what the tool flagged, how much was right. Recall asks, of all that truly existed, how much it found.',
        board: {
          title: 'Precision and recall',
          lines: [
            'Precision = right flags ÷ all flags',
            'Recall = right flags ÷ all truly responsive',
            'Precision low: you waste time on junk',
            'Recall low: you miss evidence',
            'Courts care most about reasonable recall',
          ],
        },
      },
      {
        solve: {
          title: 'Recall of a tool',
          prompt: 'A tool flags 1,000 documents as responsive. Reviewers confirm that 800 of them truly are. A full manual review of the whole set later shows 1,600 responsive documents exist. What is the tool’s recall, as a percent?',
          answer: 50,
          unit: 'percent',
          hints: [
            'Recall compares what the tool found with everything that truly exists.',
            'The tool found 800 correct ones. There were 1,600 in all.',
            '800 ÷ 1,600.',
          ],
          solution: 'Recall = right flags ÷ all truly responsive = 800 ÷ 1,600 = 0.50, or 50%. (Precision was 800 ÷ 1,000 = 80%.)',
          after: '50 percent. The tool looked tidy at 80 percent precision and still left half the evidence unread.',
        },
      },
      { say: 'Lawyers sometimes agree on a recall target with the other side. A sample of the leftovers, read by a person, shows whether the tool met it.' },
      {
        check: {
          ask: 'A tool has 90 percent precision and 40 percent recall. What does that mean?',
          replies: [
            'It flags mostly the right documents but finds well under half of the responsive ones',
            'It finds nearly every responsive document but flags a lot of junk',
            'It is accurate and can replace the lawyer’s review',
            'Both numbers say the same thing',
          ],
          right: 0,
          why: 'High precision means few of its flags are wrong. Low recall means it missed most of what exists. It looks tidy and leaves evidence unread.',
        },
      },
      {
        note: {
          prompt: 'Write down three signs that a document should go to the lawyer instead of being decided by you.',
          example: 'A lawyer is on it with an outsider. The advice is mixed with business talk. It could change the case.',
        },
      },
      { pause: PAUSE },
      { say: 'Next: the documents that survive review go out. Format, numbers and the last check before the button.' },
    ],
    recap: [
      'The coding panel records responsiveness, privilege, confidentiality, hot and a note. Read the whole thread and every attachment first.',
      'When unsure, code “needs lawyer.” Flag hot documents and tell the lawyer the same day. Never hide a document that hurts.',
      'Partly privileged documents are usually produced with the protected part redacted, and the redaction is logged.',
      'Precision is right flags ÷ all flags. Recall is right flags ÷ all that exist. A tool can be precise and still miss half.',
    ],
    words: [
      { term: 'coding panel', means: 'the boxes on a review platform where a reviewer records decisions about each document' },
      { term: 'hot document', means: 'a document of unusual importance flagged for the lawyer at once' },
      { term: 'redaction log', means: 'a record of each place text was blacked out, and the reason' },
      { term: 'precision', means: 'the share of documents a tool flagged that were truly responsive' },
      { term: 'recall', means: 'the share of all truly responsive documents that a tool found' },
    ],
    homework: {
      deed: 'Code twenty of your own emails and list your close calls',
      how: '1. Pick twenty emails you could safely share, with no one else’s private details. 2. Make a sheet with columns: date, from, subject, responsive to “everything about my classes” (yes or no), needs lawyer (yes or no), note. 3. Code each one. 4. Circle the three hardest calls and write one line on why each was hard. 5. Count your yes answers and write the percent that were responsive.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'para202-8',
    title: 'Producing it right: formats, Bates and the final check',
    minutes: 14,
    goals: [
      'Choose a production format from the request and the agreement',
      'Work out Bates ranges for documents and families of attachments',
      'Run a final check that catches gaps, fake redactions and miscounts',
    ],
    steps: [
      {
        say: 'Producing is where small errors turn into big ones: a missing batch, a black box that hides nothing, a count that does not match the letter.',
        board: {
          title: 'PARA 202 · Lesson 8: Producing It Right',
          lines: [
            'Formats: native, images with text, a load file',
            'Bates numbers and families of attachments',
            'The final check before the button',
            'Fake redactions and how to catch them',
          ],
        },
      },
      { say: 'Start with form. Under Federal Rule 34 the request may name a form. If it does not, you produce as the files are kept, or in a reasonably usable form.' },
      {
        say: 'Most lawyers agree on a form in advance, in an ESI protocol. Here is the usual shape in federal cases.',
        board: {
          title: 'Common production forms',
          lines: [
            'Email and Word files: images (TIFF or PDF) plus text',
            'Spreadsheets and databases: native files',
            'A load file ties images, text and metadata together',
            'Keep attachments with their parent email',
            'Say the same thing in the cover letter',
          ],
        },
      },
      { say: 'Why native for a spreadsheet? An image of a spreadsheet hides its formulas and hidden columns. The other side needs the real file to use it.' },
      { say: 'If an attachment is privileged but its parent email is not, produce the email with a slip sheet in the attachment’s place: “Withheld – Privilege.”' },
      { say: 'A cover letter goes with each volume. It states the Bates range, the form, any confidentiality stamps, and any documents withheld or redacted.' },
      { say: 'Count the days. A response to a Rule 34 request is due 30 days after service, unless the parties agree or the court orders otherwise. Calendar it.' },
      { say: 'Large cases often use a rolling production: batches over weeks, by agreement. Each volume has its own letter and a continuing number range.' },
      {
        say: 'A parent email and its attachments are a family. Produce them together, in order, with Bates numbers that run straight through.',
        board: {
          title: 'Bates numbers',
          lines: [
            'A prefix plus a number: HARB000412',
            'Numbers run on: no repeat, no skip',
            'Last number = first + pages − 1',
            'A family keeps one unbroken range',
            'A new volume continues where the last ended',
          ],
        },
      },
      {
        solve: {
          title: 'The last page of a document',
          prompt: 'A 37-page document begins at Bates number HARB000412. What is the numeric part of its last page’s Bates number? (Drop the zeros: HARB000412 is 412.)',
          answer: 448,
          hints: [
            'The first page is 412. The second page is 413.',
            'A 37-page document spans 37 numbers, counting the first.',
            '412 + 36 = the last page.',
          ],
          solution: 'Page 1 is 412, so page 37 is 412 + 36 = 448. The range is HARB000412 to HARB000448.',
          after: 'Add the pages minus one. It is the classic off-by-one mistake, and now you know to look for it.',
        },
      },
      {
        check: {
          ask: 'Volume 1 of a production ended at HARB000980. What should volume 2 begin with?',
          replies: [
            'HARB000001 again, to keep each volume tidy',
            'HARB000981, so the numbers never repeat or skip',
            'HARB001000, to leave room',
            'Any number, as long as the prefix matches',
          ],
          right: 1,
          why: 'Numbers continue without a repeat. A reader can then cite any page exactly, and a gap in the numbers tells you at once that something is missing.',
        },
      },
      {
        solve: {
          title: 'A family of attachments',
          prompt: 'A parent email of 3 pages begins at HARB000250. It has two attachments, one of 12 pages and one of 5 pages, produced right after it. What is the numeric part of the family’s last Bates number?',
          answer: 269,
          hints: [
            'Add the family’s pages: 3 + 12 + 5.',
            'That is 20 pages in all, starting at 250.',
            '250 + 20 − 1.',
          ],
          solution: '3 + 12 + 5 = 20 pages. Starting at 250, the last page is 250 + 20 − 1 = 269. The family runs HARB000250 to HARB000269.',
          after: 'Families keep their numbers together, so a reader sees the email and its attachments as one unit.',
        },
      },
      {
        say: 'Before anything leaves, run a fixed checklist. Do it in this order, every time, even when you are in a hurry.',
        board: {
          title: 'The final check',
          lines: [
            'Numbering: no gaps, no repeats',
            'Redactions: real, tested by copy and paste',
            'Withheld documents: absent from the set, and logged',
            'Count: set matches the cover letter',
            'Send securely; keep an exact copy',
          ],
        },
      },
      {
        say: 'Send by a secure link or an encrypted drive, with the password in a separate message, to the person named in the agreement. Check the address twice.',
        board: {
          title: 'A real redaction',
          lines: [
            'Use the redaction tool, never a drawn box',
            'Apply it so the text is removed from the file',
            'Label it: REDACTED – PRIVILEGE',
            'Test: copy, paste, and search the removed words',
            'Log each redaction with its reason',
          ],
        },
      },
      {
        lab: {
          title: 'Run the final check',
          at: 0,
          intro: 'Come to the demonstration table. Our production is built and the lawyer wants it out at five. First we run the final check, in order.',
          steps: [
            {
              do: 'Open the numbering report',
              ask: 'Pages run to HARB001480, but 001211 to 001240 are missing. What do you do?',
              replies: [
                'Find out why; withheld pages must be logged, and anything else is a mistake',
                'Ignore it; nobody counts pages',
                'Renumber the whole set to close it',
              ],
              right: 0,
              why: 'A gap is usually an error, or pages pulled after numbering for a reason that must be logged. Never close it by renumbering, which would break every earlier citation.',
            },
            {
              do: 'Select the black box on a redacted page and copy it',
              ask: 'You paste into a blank file and the words appear. What is wrong with this redaction?',
              replies: [
                'Nothing; the box hides the words on screen',
                'The text is still in the file; real redaction removes it permanently',
                'The box should have been white',
              ],
              right: 1,
              why: 'A shape drawn over text hides nothing. Use the redaction tool, then test by copying and pasting, and search for the redacted words.',
            },
            {
              do: 'Compare the count with the cover letter',
              see: 'The letter says “1,480 pages.” The platform’s export report lists only 1,450 pages. They do not match, and the missing 30 are the gap. You note it for the lawyer, and the letter is not signed until it is explained.',
            },
            {
              do: 'Check for privileged documents and confidential stamps',
              ask: 'The privilege log lists 12 withheld documents. What do you confirm?',
              replies: [
                'That each one is truly absent from the production set',
                'That the log is printed in color',
                'That none of the documents were important',
              ],
              right: 0,
              why: 'A withheld document that is in the set is a waiver waiting to happen. Search the set for each logged control number.',
            },
          ],
          record: 'In your own words: how would you test whether a redaction is real?',
          after: 'Gaps, boxes, counts and withheld documents. Four checks, ten minutes, and a very large mistake avoided.',
        },
      },
      {
        check: {
          ask: 'Why is a spreadsheet usually produced as a native file and not as a picture of its pages?',
          replies: [
            'A picture is bigger',
            'Native keeps formulas and hidden columns the other side may need',
            'Courts forbid pictures',
            'Native files cannot be changed',
          ],
          right: 1,
          why: 'An image shows only the screen. The formulas, hidden cells and sorting live in the real file, so the other side needs it to use the data.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do we keep a copy of exactly what was produced, and what could go wrong without one?',
          look: ['copy', 'produced', 'exactly', 'dispute', 'record'],
          model: 'If the other side says a page was missing, we must show exactly what we sent and when. A saved copy, with its numbers and a log, is the proof. Without it, we are arguing from memory.',
        },
      },
      { pause: PAUSE },
      { say: 'Unit 2 is done. You can search, hold, code and produce. Next unit, we leave the classroom and do the job as a firm does it.' },
    ],
    recap: [
      'Produce in the form the request or protocol names; otherwise as kept or in a reasonably usable form. Spreadsheets usually go native.',
      'Bates numbers run on without a repeat or a gap. A family of attachments stays together, and its last number is first + pages − 1.',
      'Run the final check: gaps in the numbering, real redactions, count against the cover letter, and no logged document in the set.',
      'Keep an exact copy of what was produced, with its numbers and a log, so you can prove it later.',
    ],
    words: [
      { term: 'native file', means: 'a file in its original format, such as an Excel spreadsheet, with formulas intact' },
      { term: 'load file', means: 'a data file that tells a review platform how images, text and metadata belong together' },
      { term: 'family', means: 'an email and its attachments, produced together in order' },
      { term: 'ESI protocol', means: 'an agreement or order on how both sides will handle electronic evidence, including its form' },
      { term: 'production volume', means: 'one batch of documents handed over with its own cover letter and number range' },
    ],
    homework: {
      deed: 'Build a Bates-numbered index for a ten-page mock production',
      how: '1. Choose three or four harmless documents of your own that add up to ten pages. 2. Number every page with a prefix, like PRAC000001, in the footer or with a pen. 3. Make a sheet with columns: first number, last number, pages, description. 4. Check that the ranges run on with no gap or repeat. 5. Write one cover-letter sentence stating the total pages. 6. Save the index and the numbered pages together.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'para202-9',
    title: 'On the job: the demand letter arrives on Monday',
    minutes: 14,
    goals: [
      'Run the first-day steps when a demand letter arrives at a client',
      'Use the cloud suite’s hold tools and the firm’s matter system the way a paralegal does',
      'Report the day’s work to the lawyer in a short, clear email',
    ],
    steps: [
      {
        say: 'From here we work cases the way a firm does. Our client is Tolliver Bakery Supply, a small company, and it is Monday morning.',
        board: {
          title: 'PARA 202 · Lesson 9: The Demand Letter',
          lines: [
            'The case: a former employee claims unpaid overtime',
            'Day one: calendar, hold, IT, devices, payroll',
            'The tools: matter system, cloud hold tools',
            'The result: a short email to the lawyer',
          ],
        },
      },
      { say: 'A lawyer for a former driver, Sam Reyes, mailed a demand letter. It claims unpaid overtime and threatens suit if there is no answer in 30 days.' },
      { say: 'The lawyer you work for, Ms. Ortiz, forwards it to you at 9:05 with one line: “Get us moving.” This is the real moment of the job.' },
      {
        say: 'Your first hour follows a checklist. The order matters, because the things that can vanish go first.',
        board: {
          title: 'Day-one checklist',
          lines: [
            'Calendar the response date and open the matter',
            'Run the conflict check; confirm who the client is',
            'Draft the hold for the lawyer to send',
            'Call IT: stop auto-delete, secure the ex-employee’s data',
            'Ask for payroll and time records',
          ],
        },
      },
      { say: 'The duty to preserve began the minute Tolliver read a threat to sue. So the hold is today’s job, not this week’s.' },
      {
        say: 'Firms keep a matter’s contacts, calendar and time in a practice-management system, such as Clio or MyCase. You open it and calendar the deadline.',
        board: {
          title: 'The tools you will touch',
          lines: [
            'Practice-management system: matter, calendar, time',
            'Document system: the matter’s folders',
            'Cloud suite hold tools: set by an administrator',
            'Payroll system: records an overtime claim needs',
            'Email: the firm’s secure channel to the client',
          ],
        },
      },
      { say: 'Microsoft 365 and Google Workspace have built-in hold tools: Purview and Vault. An administrator at Tolliver sets them, not you.' },
      {
        check: {
          ask: 'Who should send the hold notice to Tolliver’s employees?',
          replies: [
            'The paralegal, signing as the firm’s lawyer',
            'Any employee who feels like it',
            'The lawyer, usually, with the paralegal drafting and tracking it',
            'Nobody until the complaint is filed',
          ],
          right: 2,
          why: 'The hold carries the lawyer’s authority and advice. The paralegal drafts, sends at the lawyer’s direction, tracks and follows up, but does not give the legal advice.',
        },
      },
      {
        lab: {
          title: 'Day one at Tolliver',
          at: 0,
          intro: 'Come to the demonstration table. We will work Monday at Tolliver step by step, as if the clock were running.',
          steps: [
            {
              do: 'Read the demand letter for dates and claims',
              ask: 'When did Tolliver’s duty to preserve begin?',
              replies: [
                'When it received the threat to sue, today',
                'When a complaint is served',
                'Thirty days from now',
              ],
              right: 0,
              why: 'The duty begins when litigation is reasonably anticipated. A letter threatening suit is a clear signal, so the hold goes out now.',
            },
            {
              do: 'Call the IT administrator',
              see: 'He tells you email auto-deletes after 90 days. And Sam Reyes’s company laptop is scheduled to be wiped and reissued on Friday.',
            },
            {
              do: 'Decide what to do about the laptop',
              ask: 'What do you ask IT to do first?',
              replies: [
                'Stop the wipe and set the laptop aside untouched',
                'Wipe it as planned to protect privacy',
                'Look through it yourself tonight',
              ],
              right: 0,
              why: 'The laptop may hold evidence. Set it aside, untouched, and let a specialist copy it if the lawyer decides to. Do not poke around in it yourself.',
            },
            {
              do: 'Ask the payroll manager what records exist',
              ask: 'Which records matter most to an overtime claim?',
              replies: [
                'Time records, pay stubs and schedules',
                'The company picnic photos',
                'The delivery trucks’ paint colors',
              ],
              right: 0,
              why: 'An overtime claim turns on hours worked and pay received, so time records, pay stubs and schedules are the core. The lawyer decides the rest.',
            },
          ],
          record: 'In your own words: which two things could have been lost by Friday if no one had called IT?',
          after: 'One call, and the laptop and the email are safe. This is what a paralegal adds on day one.',
        },
      },
      { say: 'Ms. Ortiz also asks for a quick note on who might hold evidence. Name the driver’s supervisor, dispatch, payroll and the driver himself.' },
      { say: 'A word on ethics. You may tell the client what the lawyer decided. You may not decide it, and you may not answer a client’s “should we settle?”' },
      { say: 'The client may also ask, “Can I delete the messy texts with Sam?” The answer is no, and you pass the question to the lawyer at once.' },
      {
        say: 'Last, tell the lawyer what you did. A busy lawyer reads the first three lines, so put the news first and the question last.',
        board: {
          title: 'A day-one email',
          lines: [
            'First line: what arrived and what is done',
            'Next: what is still open, with a date',
            'Then: what you need from the lawyer',
            'Keep it to a few short lines',
            'Save a copy in the matter folder',
          ],
        },
      },
      {
        code: {
          kind: 'write',
          title: 'Write the day-one email to Ms. Ortiz',
          prompt: 'Write a short email to Ms. Ortiz: the demand letter is calendared, the hold is drafted, IT has been called about the laptop wipe, and you have one question for her.',
          starter: 'Hi. Everything is fine and I am working on it.',
          tests: [
            { name: 'Mentions the demand letter or the deadline', uses: 'demand|deadline|calendar', flags: 'i' },
            { name: 'Mentions the hold', uses: '\\bhold\\b', flags: 'i' },
            { name: 'Mentions IT and the laptop', uses: 'laptop', flags: 'i' },
            { name: 'Asks at least one question', uses: '\\?' },
            { name: 'Does not give legal advice', lacks: '\\b(we should settle|we will win|they have no case)\\b', flags: 'i' },
            { name: '40 to 110 words', words: [40, 110] },
          ],
          hints: [
            'Lead with the news: what you did this morning.',
            'Name the three things: the calendared date, the hold draft, and the call to IT about Friday’s laptop wipe.',
            'End with one question for her, such as whether to image the laptop.',
          ],
          solution: 'Ms. Ortiz, the Reyes demand letter is calendared; the response is due in 30 days. I drafted the hold for your review. I called Tolliver’s IT manager, who stopped Friday’s wipe of Mr. Reyes’s laptop and set it aside. Payroll will send time records tomorrow. One question: do you want the laptop copied by a specialist now, or after you speak with the client?',
          review: 'A good email puts the news first (calendared, hold drafted, laptop wipe stopped), says what is still open, and ends with a clear question. It gives no opinion on the merits.',
          after: 'That is an email a lawyer thanks you for. News first, one question, no advice.',
        },
      },
      {
        check: {
          ask: 'The client says, “I will just delete my old texts with Sam, they are embarrassing.” What do you do?',
          replies: [
            'Say it is fine, since they are the client’s texts',
            'Tell the client not to delete anything, and tell the lawyer right away',
            'Delete them for the client to be safe',
          ],
          right: 1,
          why: 'Deleting relevant texts after a threat to sue is a preservation failure. You pass on the lawyer’s instruction to keep everything and report the conversation to her.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is the first day of a matter the most important day for preserving evidence?',
          look: ['delete', 'auto', 'laptop', 'lost', 'begins'],
          model: 'Because the duty to preserve begins as soon as a lawsuit is expected, and the things that can vanish do so on timers: auto-delete and device wipes. Acting that day saves evidence that could not be recovered later.',
        },
      },
      { pause: PAUSE },
      { say: 'Next: the conference where both sides agree how the evidence will be handled, and the map that makes that talk possible.' },
    ],
    recap: [
      'On day one: calendar the deadline, open the matter, draft the hold, call IT about auto-delete and device wipes, and ask for the key records.',
      'The hold goes out under the lawyer’s authority. The paralegal drafts, tracks and follows up, and never gives the legal advice.',
      'Cloud suites have hold tools, such as Microsoft Purview and Google Vault, set by an administrator at the client.',
      'Report in a short email: the news first, what is open, and one clear question. Give no opinion on the merits.',
    ],
    words: [
      { term: 'demand letter', means: 'a letter from a person or lawyer claiming a debt or harm and threatening to sue' },
      { term: 'practice-management system', means: 'software for a firm’s matters, contacts, calendar and time records' },
      { term: 'legal hold tool', means: 'a feature of a cloud suite that locks mailboxes and files so they cannot be deleted' },
      { term: 'conflict check', means: 'a search to make sure the firm does not already represent someone on the other side' },
      { term: 'payroll records', means: 'time records, pay stubs and schedules that show hours worked and pay received' },
    ],
    homework: {
      deed: 'Draft a day-one checklist for a made-up demand letter',
      how: '1. Invent a small business and a demand letter about a late payment. 2. List the first ten actions you would take in the first day, in order. 3. Next to each, write who does it: the paralegal, the lawyer, IT or the client. 4. Mark the three that could cause lost evidence if they were delayed. 5. Write a five-line email to a pretend lawyer reporting your morning.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'para202-10',
    title: 'On the job: the data map and the meet-and-confer',
    minutes: 14,
    goals: [
      'Prepare a data map and a one-page summary for a Rule 26(f) conference',
      'List the topics both sides settle in an ESI protocol',
      'Estimate review time to argue a fair scope for the search',
    ],
    steps: [
      {
        say: 'Our case moves on. Tolliver has been sued, and the lawyers must meet to plan discovery. Your job is to make sure the lawyer walks in prepared.',
        board: {
          title: 'PARA 202 · Lesson 10: The Meet-and-Confer',
          lines: [
            'The Rule 26(f) conference, and why it is early',
            'The data map the lawyer needs in hand',
            'The ESI protocol: what both sides agree',
            'Scope and cost: showing a search is fair',
          ],
        },
      },
      { say: 'Federal Rule 26(f) requires the lawyers to confer early, at least 21 days before the court’s scheduling conference, and discuss a discovery plan.' },
      { say: 'The plan must cover electronic evidence: what exists, the form of production, and how privilege is handled. Bad plans make expensive fights.' },
      {
        say: 'Your tool is the data map, which grows from the data-source list you built in lesson 6. It is a spreadsheet, kept in Excel or Google Sheets.',
        board: {
          title: 'A data map (columns)',
          lines: [
            'Source: email, payroll system, shared drive, phones',
            'Custodian or owner, and where it lives',
            'Date range and approximate volume',
            'Retention: what deletes it, and when',
            'Cost or difficulty to collect: easy, hard, backups',
          ],
        },
      },
      { say: 'Some sources are hard, like old backup tapes. Under Rule 26(b)(2)(B) a party need not search sources not reasonably accessible, but must name them.' },
      { say: 'So the data map helps twice. It tells the lawyer what to ask for, and it lets her say honestly what is too costly to dig out and why.' },
      {
        say: 'At the conference the lawyers write their agreements in an ESI protocol, sometimes made a court order. Many courts publish models.',
        board: {
          title: 'What an ESI protocol covers',
          lines: [
            'Custodians and date range',
            'Search terms, or the review method',
            'Form of production: images, native, load file',
            'How privilege is logged and any 502(d) order',
            'Clawback of anything produced by mistake',
          ],
        },
      },
      {
        check: {
          ask: 'Which item belongs in an ESI protocol agreed before any documents are produced?',
          replies: [
            'Whether the client’s lawyer will win the case',
            'How privileged documents will be logged and what happens if one is produced by mistake',
            'The paralegal’s hourly rate',
            'The names of the jurors',
          ],
          right: 1,
          why: 'An ESI protocol settles how the evidence is handled: custodians, dates, form of production, privilege logging and clawback. It does not predict the outcome or set staff rates.',
        },
      },
      { say: 'Cost is the other half. Rule 26(b)(1) asks whether discovery is proportional to the needs of the case. Numbers make that argument real.' },
      {
        solve: {
          title: 'How long will the review take?',
          prompt: 'After the first search, 120,000 documents remain. Assume a reviewer reads 50 documents an hour. Four reviewers work 8 hours a day. How many working days will the review take?',
          answer: 75,
          unit: 'days',
          hints: [
            'First find the total reviewer hours: 120,000 ÷ 50.',
            'That is 2,400 hours. Four reviewers working 8 hours a day do 32 hours a day.',
            '2,400 ÷ 32.',
          ],
          solution: '120,000 ÷ 50 = 2,400 reviewer hours. Four reviewers × 8 hours = 32 hours a day. 2,400 ÷ 32 = 75 working days.',
          after: 'Seventy-five days. That number is what a lawyer shows a judge when she asks for narrower search terms.',
        },
      },
      { say: 'Review speed varies a lot with the documents, so the lawyer will test a sample before she quotes a figure. Treat 50 an hour as a planning number only.' },
      { say: 'You would not write the argument. You would give the lawyer the count, the hours and the cost, in a table she can drop into her notes.' },
      {
        say: 'Before the conference, send the lawyer a one-page summary. It should be short enough to read in the elevator.',
        board: {
          title: 'The one-page summary',
          lines: [
            'Top: the matter and the conference date',
            'The data map in a short table',
            'Hard-to-reach sources, flagged',
            'Search terms tried, with hit counts',
            'Open questions for the lawyer',
          ],
        },
      },
      {
        check: {
          ask: 'Your data map lists a set of old backup tapes. What is the right way to treat it in the summary?',
          replies: [
            'Leave it off; nobody needs to know about the tapes',
            'List it, flag it as hard to reach, and let the lawyer decide how to raise it',
            'Promise the other side the tapes will be searched',
            'Destroy the tapes to avoid the cost',
          ],
          right: 1,
          why: 'Rule 26(b)(2)(B) requires identifying sources claimed to be inaccessible. List it, flag the cost, and let the lawyer decide. Never hide it, promise anything, or destroy it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a lawyer want a data map before the Rule 26(f) conference?',
          look: ['sources', 'cost', 'agree', 'plan', 'burden'],
          model: 'The conference settles what will be searched and how. With a data map the lawyer knows what exists, where it lives and what is hard to reach, so she can agree to a sensible plan and explain honestly what would be too costly.',
        },
      },
      { pause: PAUSE },
      { say: 'Next: the review itself, run as a team on a platform, with numbers that tell you how it is going.' },
    ],
    recap: [
      'Rule 26(f) requires an early conference, at least 21 days before the scheduling conference, with a plan that covers electronic evidence.',
      'A data map lists each source, its owner, dates, volume, retention and the cost to collect. It grows from the data-source list.',
      'An ESI protocol settles custodians, dates, search method, form, privilege logging and clawback. Courts often publish models.',
      'Review hours = documents ÷ speed; days = hours ÷ team hours a day. Numbers back the argument for a proportional scope.',
    ],
    words: [
      { term: 'meet and confer', means: 'a required conversation between the two sides’ lawyers to plan or settle a discovery issue' },
      { term: 'data map', means: 'a table of where a party’s electronic information lives, who owns it and how hard it is to reach' },
      { term: 'ESI protocol', means: 'a written agreement or order on how electronic evidence will be preserved, searched and produced' },
      { term: 'not reasonably accessible', means: 'hard to reach because of undue burden or cost, like old backup tapes' },
      { term: 'proportionality', means: 'the idea that discovery’s burden should fit the needs and the stakes of the case' },
    ],
    homework: {
      deed: 'Map where a club or small group keeps its records',
      how: '1. Ask one person who runs a club, team or small shop if you may interview them for ten minutes. Do not copy any records. 2. Ask where they keep email, files, photos, sign-ups and money records, and whether anything deletes by itself. 3. Make a data map in a sheet with columns: source, owner, dates, retention, how hard to reach. 4. Mark the one source you think is riskiest and say why. 5. Write a five-line summary for a pretend lawyer.',
      link: 'https://thesedonaconference.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'para202-11',
    title: 'On the job: running a review team on a platform',
    minutes: 14,
    goals: [
      'Run a review in batches with a protocol, quality checks and daily numbers',
      'Supervise reviewers and respond to a security slip the right way',
      'Report review progress to the lawyer in a clear status email',
    ],
    steps: [
      {
        say: 'The lawyers have agreed on the terms, and 40,000 documents are loaded on the review platform. Six contract reviewers start Monday. You run the room.',
        board: {
          title: 'PARA 202 · Lesson 11: Running the Review',
          lines: [
            'The platform: batches, coding, access',
            'The protocol and the calibration meeting',
            'Quality checks and daily numbers',
            'Supervision, ethics and security',
          ],
        },
      },
      { say: 'Platforms such as Relativity, Everlaw and Logikcull are built for this. Documents are split into batches, and each reviewer codes a batch.' },
      {
        say: 'Before anyone clicks, you hold a short meeting. You walk through the review protocol, and then everyone codes the same ten documents.',
        board: {
          title: 'Starting a review right',
          lines: [
            'The protocol: the issues, with examples',
            'Calibration: everyone codes the same ten',
            'Compare and discuss every difference',
            'Fix the protocol where it was unclear',
            'Then release the batches',
          ],
        },
      },
      { say: 'You also set access. Each reviewer sees only this matter’s documents, can code but not delete, and has a login that is logged.' },
      { say: 'Calibration pays for itself. A protocol that two reviewers read differently means thousands of documents coded two ways.' },
      {
        say: 'During the review you watch quality with a second pair of eyes. A senior reviewer re-checks a sample of each person’s work.',
        board: {
          title: 'Quality control numbers',
          lines: [
            'Sample each reviewer’s coded documents',
            'Overturn rate = calls changed ÷ calls sampled',
            'High for one person: coach, then re-check',
            'High for everyone: the protocol is unclear',
            'Privilege calls get a second-level review',
          ],
        },
      },
      {
        check: {
          ask: 'A second-level reviewer samples 60 of one person’s calls and changes 9 of them. What is the overturn rate?',
          replies: ['9 percent', '15 percent', '60 percent', '6.7 percent'],
          right: 1,
          why: 'Overturn rate = calls changed ÷ calls sampled = 9 ÷ 60 = 0.15, or 15 percent. Note that it is calls sampled in the divisor, not the batch or the total.',
        },
      },
      {
        lab: {
          title: 'Run the review room',
          at: 2,
          intro: 'Come to the research slates. Marisol is running a live batch, and your job is to keep the room honest. Let us work through the week.',
          steps: [
            {
              do: 'Read the first-day calibration results',
              ask: 'Two reviewers coded the same email differently. What is the right response?',
              replies: [
                'Discuss why, then fix the protocol so both would code it the same way',
                'Let each keep their own answer',
                'Delete the email from the set',
              ],
              right: 0,
              why: 'Differences are the point of calibration. Discuss each, settle it with the lawyer if needed, and update the protocol so the next ten thousand are coded alike.',
            },
            {
              do: 'Review Wednesday’s quality report',
              see: 'One reviewer’s overturn rate is 22 percent. The others sit near 5 percent. She also codes about twice as fast as the rest.',
            },
            {
              do: 'Decide what to do about the fast reviewer',
              ask: 'What is the best step?',
              replies: [
                'Coach her, re-check her batches, and watch the numbers again',
                'Praise her for speed and say nothing',
                'Fire her on the spot',
              ],
              right: 0,
              why: 'Speed with a high overturn rate means she is skimming. Coach her, re-check what she has done, and watch again. Speed that costs accuracy helps no one.',
            },
            {
              do: 'Hear that a reviewer emailed a document to his own address',
              ask: 'He says he wanted to read it at home. What do you do?',
              replies: [
                'Stop it, tell the lawyer, and report it as a security incident',
                'Say nothing; he was only trying to work faster',
                'Ask him to delete it and never mention it again',
              ],
              right: 0,
              why: 'Client documents must stay in the platform. Moving one to a personal account is a confidentiality breach. Report it to the lawyer right away so it can be handled.',
            },
          ],
          record: 'In your own words: what do the daily numbers tell you that watching the room cannot?',
          after: 'Numbers, coaching and a firm rule on security. That is how a review stays honest.',
        },
      },
      {
        say: 'The lawyer is responsible for everyone you supervise. ABA Model Rule 5.3 says lawyers must supervise nonlawyer staff, and your reviewers are included.',
        board: {
          title: 'Supervising reviewers',
          lines: [
            'Everyone signs a confidentiality agreement',
            'Access only to the matter they work on',
            'No downloading, printing or personal email',
            'Hard calls go up to a lawyer',
            'A nonlawyer never gives legal advice',
          ],
        },
      },
      { say: 'Batches go out in a plan: easy ones first or the likeliest ones first, with privilege-heavy batches kept for your best reviewers.' },
      { say: 'Many contract reviewers are licensed lawyers, and the same rules apply. A supervising lawyer still approves the calls that need legal judgment.' },
      {
        solve: {
          title: 'How long will the review last?',
          prompt: 'A review has 40,000 documents. Six reviewers read 50 documents an hour each, for 7 hours a day. How many whole working days does the review take, counting any part of a day as a day?',
          answer: 20,
          unit: 'days',
          hints: [
            'Find what the team does in a day: 6 × 50 × 7.',
            'That is 2,100 documents a day.',
            '40,000 ÷ 2,100 is about 19.05. Part of a day counts as a day.',
          ],
          solution: '6 reviewers × 50 documents × 7 hours = 2,100 documents a day. 40,000 ÷ 2,100 ≈ 19.05, so the review takes 20 working days when part of a day counts as a day.',
          after: 'Twenty days. And that is before any second-level privilege review, which the plan must add.',
        },
      },
      {
        say: 'Every day the lawyer wants a status, short and in numbers. Here is the shape a good one takes.',
        board: {
          title: 'The daily status email',
          lines: [
            'Reviewed today and in total, out of the set',
            'Documents left and the projected finish date',
            'Overturn rate in the sample, and any coaching',
            'Hot documents and privilege questions, by number',
            'Anything that slowed the review',
          ],
        },
      },
      {
        check: {
          ask: 'What belongs in a daily status email to the lawyer?',
          replies: [
            'Only that the review is going well',
            'Documents reviewed and left, the projected finish, quality numbers and questions for her',
            'A list of every document each reviewer read',
            'Each reviewer’s personal opinion of the case',
          ],
          right: 1,
          why: 'A lawyer needs the progress, the projected finish, the quality numbers and what needs her decision. Unneeded detail buries those, and opinions of the case are not your report.',
        },
      },
      {
        note: {
          prompt: 'Write the three numbers you would put at the top of a daily status email, and why each matters.',
          example: 'Reviewed so far, documents left, overturn rate: they show speed, finish date and quality.',
        },
      },
      { pause: PAUSE },
      { say: 'Keep a log of the day’s problems: a frozen platform, a confusing document, a late reviewer. It explains the schedule if anyone asks.' },
      { say: 'Next: the last mile. Documents go out, the log is signed off, and one day someone finds a mistake. You will learn what a good paralegal does then.' },
    ],
    recap: [
      'A review starts with a protocol and a calibration meeting, in which everyone codes the same documents and the differences fix the protocol.',
      'Quality control samples each reviewer. Overturn rate = calls changed ÷ calls sampled. Privilege calls get a second-level review.',
      'Lawyers must supervise reviewers under Model Rule 5.3. Reviewers sign confidentiality agreements, stay in the platform and refer hard calls up.',
      'Days to finish = documents ÷ (reviewers × speed × hours a day), rounded up. Report progress daily in short numbers.',
    ],
    words: [
      { term: 'review platform', means: 'software where reviewers read documents in batches and code them, such as Relativity or Everlaw' },
      { term: 'batch', means: 'a group of documents assigned to one reviewer at a time' },
      { term: 'review protocol', means: 'the written instructions telling reviewers how to code each issue, with examples' },
      { term: 'calibration', means: 'a meeting where all reviewers code the same documents and settle their differences' },
      { term: 'overturn rate', means: 'the share of sampled review calls that a second reviewer changed' },
      { term: 'second-level review', means: 'a senior reviewer’s second look, often for privilege calls' },
    ],
    homework: {
      deed: 'Write a review protocol and run a calibration with a friend',
      how: '1. Choose a pile of thirty harmless items, such as old recipes, photos or school emails, and one question to code, such as “about travel.” 2. Write a half-page protocol with three rules and one example each. 3. Code ten items yourself, and ask a friend to code the same ten without talking to you. 4. Count the differences and the percent that matched. 5. Fix one unclear rule in the protocol and write what you changed.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'para202-12',
    title: 'On the job: a production goes out, then a mistake shows',
    minutes: 14,
    goals: [
      'Handle a privileged document produced by mistake with a prompt clawback',
      'Draft a clawback letter that a lawyer can sign without changes',
      'Close a matter properly: handoff, logs, return of data and release of the hold',
    ],
    steps: [
      {
        say: 'Back on the Harbor lease case. Two weeks after the production, on a Tuesday, you find one thing that should not have gone.',
        board: {
          title: 'PARA 202 · Lesson 12: After the Production',
          lines: [
            'The mistake: a privileged email in volume 2',
            'The clawback: who does what, in what order',
            'The letter the lawyer signs',
            'Closing the matter: handoff, logs, release',
          ],
        },
      },
      { say: 'Building the privilege log, you find email HARB001302 in volume 2: Harbor’s manager asking the lawyer for advice. It should have been withheld.' },
      { say: 'Your stomach drops. Good. Now do the next thing, which is to tell the lawyer, immediately, and without excuses.' },
      {
        say: 'The first rule is speed. The longer a mistake sits, the harder it is to say the disclosure was inadvertent and that you acted promptly.',
        board: {
          title: 'What to do within the hour',
          lines: [
            'Stop: do not send anything more to that party',
            'Tell the lawyer: the number, the volume, the date sent',
            'Do not contact the other side yourself',
            'Write down exactly how it happened',
            'Search the set for related documents',
          ],
        },
      },
      { say: 'A 502(d) order means the disclosure waives nothing. Without one, Rule 502(b) covers only a careful party’s mistake, fixed promptly.' },
      {
        say: 'The clawback itself is a written notice, signed by the lawyer. Federal Rule 26(b)(5)(B) says what the other side must then do.',
        board: {
          title: 'After a clawback notice',
          lines: [
            'The other side must return, sequester or destroy it',
            'It may not use or share it until the claim is settled',
            'It must take reasonable steps to retrieve copies',
            'It may take the question to the judge, under seal',
            'The producing side must preserve the document',
          ],
        },
      },
      { say: 'Lawyers have a duty too. Model Rule 4.4(b): one who knows or should know a document was sent by mistake must promptly notify the sender.' },
      {
        check: {
          ask: 'You discover a privileged email was produced in volume 2. What is your first move?',
          replies: [
            'Quietly hope nobody reads it',
            'Tell the lawyer at once, with the Bates number and the date sent',
            'Email the other side and ask them to ignore it',
            'Wait until the privilege log is finished',
          ],
          right: 1,
          why: 'Promptness is the heart of a clawback. Tell the lawyer immediately with the number and date. You never contact the other side or sit on it.',
        },
      },
      {
        say: 'The letter is short and calm. It states the facts, cites the rule, and asks for what the rule requires. It does not apologize or assign blame.',
        board: {
          title: 'A clawback letter has',
          lines: [
            'The document, by Bates number',
            'It is privileged and was produced inadvertently',
            'The rule: Federal Rule of Civil Procedure 26(b)(5)(B)',
            'The request: return, sequester or destroy, and confirm',
            'No details of the advice it contains',
          ],
        },
      },
      {
        code: {
          kind: 'write',
          title: 'Draft the clawback letter',
          prompt: 'Draft a short clawback notice for Ms. Ortiz to sign. Document HARB001302 is a privileged email produced inadvertently in volume 2. Do not reveal what the email says.',
          starter: 'Sorry for our careless mistake, we sent you a secret email. Please ignore it.',
          tests: [
            { name: 'Names the document by Bates number', uses: 'HARB0*1302' },
            { name: 'Says it is privileged and inadvertent', uses: 'inadvertent', flags: 'i' },
            { name: 'Cites Rule 26(b)(5)(B)', uses: '26\\(b\\)\\(5\\)\\(B\\)' },
            { name: 'Asks for return, sequester or destruction', uses: 'return|sequester|destroy', flags: 'i' },
            { name: 'Asks for confirmation', uses: 'confirm', flags: 'i' },
            { name: 'No apology or blame', lacks: '\\b(sorry|careless|negligen\\w*|our fault|our mistake)\\b', flags: 'i' },
            { name: '40 to 120 words', words: [40, 120] },
          ],
          hints: [
            'Name the document, HARB001302, and say it is privileged and was produced inadvertently.',
            'Cite the rule, Federal Rule of Civil Procedure 26(b)(5)(B), and state what you ask them to do.',
            'End by asking them to confirm in writing, and leave out any apology or the contents.',
          ],
          solution: 'Dear Counsel: Document HARB001302, produced in our second volume, is a privileged communication that was produced inadvertently. Under Federal Rule of Civil Procedure 26(b)(5)(B), we ask that you promptly return, sequester or destroy it and all copies, and refrain from using or sharing it. We will list it on our privilege log. Please confirm in writing by Friday that you have done so.',
          review: 'A good notice identifies the document by Bates number, says it is privileged and inadvertently produced, cites Rule 26(b)(5)(B), asks for return, sequestration or destruction and written confirmation, and neither apologizes nor reveals the content.',
          after: 'Calm, specific and short. A lawyer can sign that without changing a word.',
        },
      },
      { say: 'Then comes the wrap-up of the whole case. When the matter ends, a good paralegal closes it, not just drops it.' },
      {
        say: 'Closing has a routine. It protects the client, the firm and the next person who needs to find something in this file.',
        board: {
          title: 'Closing the matter',
          lines: [
            'The lawyer releases the hold in writing',
            'File the production log and the privilege log',
            'Return or destroy client data as agreed',
            'Write a handoff memo: what was done and where',
            'Close the matter in the system',
          ],
        },
      },
      { say: 'The engagement letter and the firm’s retention policy say what happens to the files and how long. Follow them; ask the lawyer if they are silent.' },
      {
        check: {
          ask: 'The case settles. A colleague says you can now delete all the collected data. What is the right step?',
          replies: [
            'Delete it all today to save storage',
            'Confirm the lawyer released the hold, then follow retention policy and client wishes',
            'Move it to a personal drive for safekeeping',
            'Keep every copy on every laptop forever',
          ],
          right: 1,
          why: 'Only the lawyer’s written release ends a hold. After that, the engagement letter, the client’s instructions and the firm’s retention policy decide what is returned or destroyed.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why should you tell the lawyer about a mistake right away, even if you are embarrassed?',
          look: ['promptly', 'waiver', 'clawback', 'inadvertent', 'protect'],
          model: 'A prompt report lets the lawyer send a clawback quickly, which helps show the disclosure was inadvertent and keeps the privilege. Delay can mean waiver, and hiding a mistake makes it worse.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the job. Unit 4 is yours. You will build a project from start to finish, and you will have something real to show an employer.' },
    ],
    recap: [
      'Tell the lawyer at once, with the Bates number and date, when a privileged document is produced by mistake. Never contact the other side yourself.',
      'A 502(d) order protects against waiver. Without one, 502(b) covers only a mistake made despite reasonable care and fixed promptly.',
      'A clawback notice names the document, cites Rule 26(b)(5)(B), asks for return, sequestration or destruction and confirmation, and says no more.',
      'Close a matter with the lawyer’s written release of the hold, the logs filed, client data returned or destroyed as agreed, and a handoff memo.',
    ],
    words: [
      { term: 'inadvertent disclosure', means: 'handing over a privileged document by mistake' },
      { term: 'clawback', means: 'a written request that the other side return a privileged document that was produced by mistake' },
      { term: 'sequester', means: 'to set aside and not use or share until a dispute is settled' },
      { term: 'handoff memo', means: 'a short summary of what was done on a matter, where everything is and what is open' },
      { term: 'retention policy', means: 'a firm’s rules for how long files are kept and when they are destroyed' },
    ],
    homework: {
      deed: 'Write a clawback letter and a close-out checklist for a mock matter',
      how: '1. Invent a mock case and a document that was sent by mistake. 2. Write a clawback letter of under 120 words that names the document, cites Rule 26(b)(5)(B), asks for return or destruction and for confirmation, and says nothing about the content. 3. Write a ten-line close-out checklist for the matter. 4. Add one line explaining why the lawyer, not you, signs and sends the letter.',
      link: 'https://www.law.cornell.edu/rules/frcp/rule_26',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'para202-13',
    title: 'Project: plan your mock e-discovery binder',
    minutes: 12,
    goals: [
      'Choose a safe, small mock dispute and write the requests for production',
      'Set the scope: dates, custodians, sources and a naming scheme',
      'Lay out the four sittings and what “done” looks like',
    ],
    steps: [
      {
        say: 'Now the project. Over four lessons you will build a mock e-discovery binder from start to finish. It is practice, and it is yours to keep.',
        board: {
          title: 'PARA 202 · Lesson 13: Plan the Binder',
          lines: [
            'The project: a mock e-discovery binder',
            'A pretend dispute, a real process',
            'Scope: requests, dates, sources, names',
            'Four sittings, and what done looks like',
          ],
        },
      },
      { say: 'The idea is simple. You invent a small dispute, treat about twenty of your own harmless files as the collection, and do every step a firm would.' },
      {
        say: 'Here is the finished binder. Keep this list where you can see it, because every lesson of this unit builds one piece.',
        board: {
          title: 'The finished binder holds',
          lines: [
            '1. A data-source list and a plain hold notice',
            '2. A collection of about 20 items, copied and hashed',
            '3. A coded review sheet, one row a document',
            '4. A privilege log and a redaction log',
            '5. A Bates-numbered production, index and cover letter',
          ],
        },
      },
      { say: 'First, a safety rule. This is a mock matter. Use your own harmless files, never a real client’s, and never anyone else’s private information.' },
      { say: 'If an item shows a friend’s phone number or address, redact it. That is itself good practice, and it keeps your binder safe to show.' },
      { say: 'Choose a topic you can write about without worry: a trip, a group project, a small online purchase, a club event. Name the dispute anything you like.' },
      { say: 'Invent pretend parties and a one-sentence dispute, such as “Lee v. Corner Bike Shop, over a repair never finished.” Mark it PRACTICE – NOT REAL.' },
      { say: 'You will also write two or three short pretend emails to a pretend lawyer. They are there so you have something to withhold and log.' },
      {
        say: 'The requests for production define what counts as responsive. A good request is specific. “Everything” is how requests get objected to.',
        board: {
          title: 'Writing a request for production',
          lines: [
            'Name the kind of document: emails, receipts, photos',
            'Name the people or the subject',
            'Give a date range',
            'Avoid “all documents” and “everything”',
            'Number the requests: Request 1, 2, 3',
          ],
        },
      },
      {
        check: {
          ask: 'Which request is best drafted for the Lee v. Corner Bike Shop mock case?',
          replies: [
            'All documents that relate in any way to Lee',
            'Emails and texts between Lee and the shop about the repair, January 1 to June 30, 2025',
            'Everything on Lee’s phone',
            'Any document Lee wrote this year',
          ],
          right: 1,
          why: 'It names the kind of document, the people, the subject and the dates. The others are so broad they would be objected to and would drown the review.',
        },
      },
      {
        code: {
          kind: 'write',
          title: 'Write the matter and three requests',
          prompt: 'Describe your mock matter in one sentence, then write three numbered requests for production, each with a kind of document and a subject or date range.',
          starter: 'Give me everything.',
          tests: [
            { name: 'Three numbered requests', count: 'Request [123]', min: 3, max: 3 },
            { name: 'Gives a year or date', uses: '\\b20\\d\\d\\b' },
            { name: 'Names a kind of document', uses: 'email|text|receipt|photo|note|message', flags: 'i' },
            { name: 'Avoids sweeping words', lacks: '\\b(everything|all documents)\\b', flags: 'i' },
            { name: '40 to 150 words', words: [40, 150] },
          ],
          hints: [
            'Start with one sentence naming the pretend parties and the dispute.',
            'Write Request 1, Request 2 and Request 3, each on its own line.',
            'Give each request a kind of document and a date range or subject.',
          ],
          solution: 'Matter: Lee v. Corner Bike Shop, a practice dispute about a repair never finished.\nRequest 1: All emails and texts between Lee and the shop about the repair, January 1 to June 30, 2025.\nRequest 2: Receipts and photos of the bicycle from 2025.\nRequest 3: Notes Lee wrote about the repair or the shop in 2025.',
          review: 'A good set names the pretend parties, then gives three numbered requests that each name a kind of document and a subject or date range. It avoids sweeping words like everything.',
          after: 'Specific requests are the foundation. Everything you review next will be judged against them.',
        },
      },
      {
        say: 'Scope has four settings. Write them at the top of your binder, so your later choices have a reason behind them.',
        board: {
          title: 'Scope: set it now',
          lines: [
            'Date range: start and end',
            'Custodians: you, and any pretend others',
            'Sources: email, phone, a cloud drive, a notebook',
            'Naming: 2025-03-14 Lee Email re Repair v1',
            'Folders: Hold, Collection, Review, Production',
          ],
        },
      },
      { say: 'Plan your time too. Four sittings of 15 to 45 minutes: plan, collect and code, check and fix, finish and show. Put each on your calendar now.' },
      {
        check: {
          ask: 'Why does the project use harmless files and a pretend dispute?',
          replies: [
            'Because real files are not allowed in any discovery work',
            'So you can practice every step safely without exposing anyone’s private information',
            'Because pretend disputes are legally easier',
            'So you never have to redact anything',
          ],
          right: 1,
          why: 'Real client or personal data would risk privacy. A mock matter lets you do every step, including redacting, with nothing at stake.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you write the requests and the scope before collecting any files?',
          look: ['scope', 'responsive', 'requests', 'dates', 'decide'],
          model: 'The requests and scope decide what counts as responsive and what to collect. Without them, every later choice is a guess, and the review has no standard to judge against.',
        },
      },
      { pause: PAUSE },
      { say: 'Next sitting: build it. You will write the hold, collect your items, fingerprint them, and code every one.' },
    ],
    recap: [
      'The project is a mock e-discovery binder: hold, collection, coded review, privilege log and a Bates-numbered production.',
      'Use only your own harmless files and a pretend dispute, mark it PRACTICE – NOT REAL, and redact anyone else’s details.',
      'Write specific, numbered requests with a kind of document and a date range or subject. Avoid “everything.”',
      'Set the scope first: dates, custodians, sources, a naming scheme and folders. Then plan four sittings.',
    ],
    words: [
      { term: 'request for production', means: 'a written request asking the other side to hand over certain documents' },
      { term: 'scope', means: 'the dates, people and sources a search or review covers' },
      { term: 'mock matter', means: 'a pretend case set up for practice, with no real client or secrets' },
      { term: 'collection', means: 'the set of documents gathered for review' },
    ],
    homework: {
      deed: 'Plan your binder: matter, three requests, scope and folders',
      how: '1. Choose a harmless topic and invent a pretend dispute. 2. Write the matter in one sentence, marked PRACTICE – NOT REAL. 3. Write three numbered requests. 4. Write the scope: dates, custodians, sources and a naming scheme. 5. Create four folders: Hold, Collection, Review, Production. 6. Put your three later sittings on your calendar.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'para202-14',
    title: 'Project: hold, collect, fingerprint and code',
    minutes: 14,
    goals: [
      'Write the hold and collect your items without changing them',
      'Fingerprint each file and find duplicates',
      'Code every unique document on a review sheet',
    ],
    steps: [
      {
        say: 'Today you build the middle of the binder. It is a lot, so we go in order: hold, collect, fingerprint, code.',
        board: {
          title: 'PARA 202 · Lesson 14: Build It',
          lines: [
            'Hold notice and data-source list',
            'Collect by copying, never by moving',
            'Hash every file; find duplicates',
            'Code each unique document on a sheet',
          ],
        },
      },
      { say: 'Start with the hold. Write it to yourself in plain words, from your lesson 6 practice, and list your sources. Save both in the Hold folder.' },
      { say: 'Now collect. Choose about twenty items that fit your requests: emails saved as PDFs, photos, receipts, notes. Copy them. Never drag the originals.' },
      {
        say: 'Copying keeps the originals untouched. Write down where each item came from, because that note is your chain of custody.',
        board: {
          title: 'Collecting safely',
          lines: [
            'Copy, never move; leave the originals alone',
            'Put copies in the Collection folder',
            'Name each: date, what it is, version',
            'Log: where from, when collected, by whom',
            'Redact other people’s details in a copy',
          ],
        },
      },
      { say: 'Keep a collection log: item, source, date collected, hash. One row each. Matching hashes on original and copy prove nothing changed.' },
      { say: 'If something is an email, save it as a PDF from the mail program rather than taking a screenshot. A PDF has searchable text, which a review needs.' },
      {
        say: 'Now fingerprint. Every operating system can make a hash with a short command, and the hash tells you two files are exactly alike.',
        board: {
          title: 'Making a hash (SHA-256)',
          lines: [
            'Windows: certutil -hashfile name.pdf SHA256',
            'Mac: shasum -a 256 name.pdf (Linux: sha256sum name.pdf)',
            'PowerShell: Get-FileHash name.pdf',
            'Same hash means identical files',
            'Record each hash on your sheet',
          ],
        },
      },
      {
        lab: {
          title: 'Hash and de-duplicate a set',
          at: 0,
          intro: 'Come to the demonstration table. I have copied a small set of files. We will fingerprint them and see what the hashes tell us.',
          steps: [
            {
              do: 'Run the hash tool on every file',
              see: 'Each file prints a 64-character code. Two files with different names, receipt.pdf and receipt copy.pdf, print exactly the same code.',
            },
            {
              do: 'Compare the two matching hashes',
              ask: 'What does a matching hash tell you about the two files?',
              replies: [
                'They are exact duplicates, byte for byte',
                'They were made on the same day',
                'They are probably about the same topic',
              ],
              right: 0,
              why: 'A matching hash means the files are identical, whatever they are named. Reviewing one of them is enough, and you note the other as a duplicate.',
            },
            {
              do: 'Open the file whose hash differs from its near-twin’s',
              see: 'It looks the same, but someone fixed a typo in it. The hash is completely different, because even one changed letter changes the whole fingerprint.',
            },
            {
              do: 'Decide what to do about near-duplicates',
              ask: 'Two files look alike but have different hashes. How should you treat them?',
              replies: [
                'As two separate documents, to be reviewed on their own',
                'As duplicates, since they look alike',
                'Delete the older one',
              ],
              right: 0,
              why: 'Only an identical hash proves identical content. A file with even a small change is a different document, and a reviewer should see it.',
            },
          ],
          record: 'In your own words: why do we de-duplicate with a hash and not by file name or by eye?',
          after: 'Hash first, then review. It saves time and it keeps you honest.',
        },
      },
      {
        solve: {
          title: 'Unique documents to review',
          prompt: 'You collected 24 files. The hashes show one group of 3 files that are identical and one group of 2 that are identical. The rest are different. How many unique documents must you review?',
          answer: 21,
          unit: 'documents',
          hints: [
            'In each group of identical files, you review only one.',
            'The group of 3 removes 2 extras. The group of 2 removes 1 extra.',
            '24 minus 3 extras.',
          ],
          solution: 'The group of 3 has 2 extra copies and the group of 2 has 1 extra copy. 24 − 2 − 1 = 21 unique documents to review.',
          after: 'Twenty-one. Note the duplicates in your log, and review one of each.',
        },
      },
      {
        say: 'Now the review sheet: a spreadsheet with one row for each unique document. It is the heart of your binder.',
        board: {
          title: 'The review sheet (columns)',
          lines: [
            'Control number, date, author, recipient, type',
            'Responsive to which request: 1, 2, 3 or none',
            'Privilege: no, yes or needs lawyer',
            'Confidential: yes or no; Hot: yes or no',
            'Notes: one line for each hard call',
          ],
        },
      },
      { say: 'Code every document against your own requests, reading the whole item. Code only what you read. If a call is hard, write why in the notes column.' },
      { say: 'Next write one line in the notes column for any item you could not decide. A note now saves ten minutes of puzzling later.' },
      { say: 'Do not forget your pretend lawyer emails. They should be privileged, and they are the ones you will log and withhold next time.' },
      {
        check: {
          ask: 'You code an item “responsive” because it is interesting, though it fits none of your three requests. What is wrong?',
          replies: [
            'Nothing; interesting means responsive',
            'Responsiveness is judged against the requests, not against interest',
            'Responsive items must always be privileged',
            'You should have deleted it',
          ],
          right: 1,
          why: 'A document is responsive only if it falls within a request. Interest, or how it feels, has nothing to do with it. Check each document against the numbered requests.',
        },
      },
      {
        check: {
          ask: 'Why copy your files into the Collection folder instead of moving them?',
          replies: [
            'Copies are smaller',
            'Moving takes the original out of its place, while copying leaves the source as it was',
            'Moving is not possible on a computer',
            'It makes no difference',
          ],
          right: 1,
          why: 'A move empties the original’s place and can disturb its details. Copying leaves the source as it was, which is how real collections preserve evidence.',
        },
      },
      {
        note: {
          prompt: 'Write the three hardest calls you expect to face coding your own files, and why each is hard.',
          example: 'A photo of a receipt: is it a document about the repair or only a receipt? Which request does it fit?',
        },
      },
      { pause: PAUSE },
      { say: 'Next sitting: check your own work, find your mistakes and fix them before anyone else sees it.' },
    ],
    recap: [
      'Write the hold and a data-source list first. Collect by copying, keep the originals, and log where each item came from.',
      'A SHA-256 hash tells you two files are identical. Review one of each group, and treat a file with any difference as its own document.',
      'The review sheet has one row per unique document: control number, request, privilege, confidentiality, hot and a note.',
      'Judge responsiveness against your numbered requests, and write a note for each hard call.',
    ],
    words: [
      { term: 'hash value', means: 'a code computed from a file’s every byte; identical files always have the same hash' },
      { term: 'de-duplication', means: 'removing exact copies so each document is reviewed once' },
      { term: 'chain of custody', means: 'a record of who collected a file, when and from where' },
      { term: 'control number', means: 'the unique number you give each document in your review' },
      { term: 'SHA-256', means: 'a common method of computing a hash, giving a 64-character code' },
    ],
    homework: {
      deed: 'Build your hold, collection, hash list and coded review sheet',
      how: '1. Write your plain hold and data-source list, and save them in Hold. 2. Copy about twenty harmless items into Collection and log where each came from. 3. Run a hash on each file and record it. 4. Mark duplicates and keep one of each. 5. Make the review sheet and code every unique document against your three requests. 6. Add your two or three pretend lawyer emails, marked PRACTICE.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'para202-15',
    title: 'Project: check your own work and fix it',
    minutes: 13,
    goals: [
      'Re-code a blind sample and measure how well you agree with yourself',
      'Test your logs, redactions, numbers and hashes for errors',
      'Fix what you find and record the fix',
    ],
    steps: [
      {
        say: 'Your binder is built. Before anyone sees it, you check it, the way a firm does. Finding your own mistakes is the skill that earns trust.',
        board: {
          title: 'PARA 202 · Lesson 15: Check and Fix',
          lines: [
            'A blind re-code, and an agreement rate',
            'Privilege log and redaction checks',
            'Numbers, hashes and gaps',
            'Fix it, and write down the fix',
          ],
        },
      },
      { say: 'Firms check review work by sampling. A second reviewer recodes a sample without seeing the first reviewer’s calls, and the two sets are compared.' },
      { say: 'You are both reviewers. Wait a day, then recode a sample of your own documents without looking at your first codes. Cover that column.' },
      {
        say: 'Then compare. The rate of agreement tells you how clear your own rules were.',
        board: {
          title: 'Checking agreement',
          lines: [
            'Pick a random sample, about a third of the set',
            'Recode it with your first codes hidden',
            'Agreement = matches ÷ documents recoded',
            'Read each difference and ask why',
            'Fix the rule, then fix the documents',
          ],
        },
      },
      {
        solve: {
          title: 'Your agreement rate',
          prompt: 'You recode 8 documents without looking at your first codes. On 6 of them your new code matches the old one. What is the agreement rate, as a percent?',
          answer: 75,
          unit: 'percent',
          hints: [
            'Agreement = matches ÷ documents recoded.',
            'You matched 6 out of 8.',
            '6 ÷ 8 = 0.75.',
          ],
          solution: 'Agreement = 6 ÷ 8 = 0.75, or 75 percent. The 2 differences are the ones to read closely.',
          after: 'Seventy-five percent. The two that differ are where your rules were unclear.',
        },
      },
      { say: 'The point is not the percent. It is the differences. Each one is either a mistake or a rule that was never clear, and you fix both.' },
      {
        check: {
          ask: 'You and your blind re-code disagree on a photo of a receipt. What should you do?',
          replies: [
            'Pick whichever answer you like better and say nothing',
            'Reread it against the request, decide, and write a rule so it is coded alike',
            'Delete the photo',
            'Ask a friend to choose',
          ],
          right: 1,
          why: 'A difference means a mistake or an unclear rule. Decide against the request, and write the rule down so the same kind of document is always coded alike.',
        },
      },
      {
        say: 'Now the logs. A privilege log entry names the document type, date, author and lawyer, and the purpose, and reveals none of the advice.',
        board: {
          title: 'Check your logs',
          lines: [
            'Every withheld document is on the privilege log',
            'No description gives away the advice',
            'Every redaction is in the redaction log',
            'Every logged document is missing from the production',
            'Names, dates and numbers match the sheet',
          ],
        },
      },
      { say: 'Test every redaction the hard way. Copy the redacted area, paste it in a blank file, and search for the words. If they appear, it is not redacted.' },
      {
        say: 'Then check the rest of the binder against your own list. Tick each line as you confirm it.',
        board: {
          title: 'Binder checklist',
          lines: [
            'Hold, source list and collection log present',
            'Every document has one row and one control number',
            'Logs match the sheet; redactions tested',
            'Bates numbers run on; page count matches the letter',
            'Hashes re-run and unchanged',
          ],
        },
      },
      { say: 'Fix errors in the sheet itself and keep a short change log: what you changed, when and why. The log is evidence that you checked.' },
      { say: 'Check the numbers. Does the Bates index run on without a gap or a repeat? Does the page count in the cover letter match the actual number of pages?' },
      { say: 'Run the hashes again on the Collection folder. If one changed, a file was edited by accident. That is exactly what hashing is for.' },
      {
        code: {
          kind: 'write',
          title: 'Write your quality-check note',
          prompt: 'Write two or three sentences for your binder: how many documents you recoded, how many matched, one mistake you found, and how you fixed it.',
          starter: 'I checked it and it was fine.',
          tests: [
            { name: 'Gives a number', uses: '\\d' },
            { name: 'Says how many matched or agreed', uses: 'match|agree', flags: 'i' },
            { name: 'Names a mistake or difference', uses: 'mistake|error|difference|differ|wrong|missed', flags: 'i' },
            { name: 'Says how it was fixed', uses: 'fix|corrected|changed|updated|revised', flags: 'i' },
            { name: '30 to 100 words', words: [30, 100] },
          ],
          hints: [
            'Say how many documents you recoded and how many matched your first codes.',
            'Describe one difference or mistake you found.',
            'End with what you changed to fix it.',
          ],
          solution: 'I recoded 8 of my 21 documents without looking at my first codes, and 6 matched, an agreement rate of 75 percent. One difference was a photo of a receipt that I had coded two ways. I corrected the sheet and added a rule to my protocol saying receipts fit Request 2.',
          review: 'A good note gives the sample size and the number that matched, names a real difference or mistake, and says how it was fixed, in a few plain sentences.',
          after: 'That note is what an employer wants to see: you checked, you found something, and you fixed it.',
        },
      },
      {
        check: {
          ask: 'The privilege log says: “Email from Lee to counsel asking whether to sue the shop.” What is wrong?',
          replies: [
            'Nothing; it is detailed and helpful',
            'It gives away what the client asked, so the description must be more general',
            'It should name the shop’s owner',
            'It should be longer',
          ],
          right: 1,
          why: 'A log entry should show the kind of document, the people and the privileged purpose, without revealing the advice sought. “Requesting legal advice regarding a dispute” would do.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is it useful to recode without looking at your first answers?',
          look: ['blind', 'bias', 'differences', 'rule', 'agree'],
          model: 'If you can see your first answers you tend to repeat them. A blind recode shows whether your rules are clear enough to give the same answer twice, and the differences show where to fix them.',
        },
      },
      { pause: PAUSE },
      { say: 'Last sitting: finish it, show it, and learn how to talk about it truthfully to an employer.' },
    ],
    recap: [
      'Recode a random sample with your first codes hidden. Agreement = matches ÷ documents recoded. Read every difference.',
      'A difference is a mistake or an unclear rule. Fix the documents and write down the rule.',
      'Check the logs: every withheld document logged, no descriptions that reveal advice, every redaction logged and tested.',
      'Check the numbers and hashes: no gaps or repeats in Bates numbers, matching counts, and unchanged hashes. Write a short quality-check note.',
    ],
    words: [
      { term: 'blind recode', means: 'coding a sample again without seeing the earlier codes' },
      { term: 'agreement rate', means: 'the share of recoded documents whose new code matches the old one' },
      { term: 'quality control', means: 'checking work by sampling and comparing before it goes out' },
      { term: 'log check', means: 'confirming each log entry matches the documents and reveals nothing protected' },
    ],
    homework: {
      deed: 'Check your binder: blind recode, log tests and number checks',
      how: '1. Wait a day. 2. Cover your codes and recode about a third of your documents. 3. Count matches and work out the agreement percent. 4. Read each difference, decide, and write one new rule. 5. Test each redaction by copying and pasting, and check the privilege log wording. 6. Check the Bates index for gaps and re-run the hashes. 7. Write your quality-check note.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'para202-16',
    title: 'Project: finish the binder, show it and what is next',
    minutes: 13,
    goals: [
      'Assemble the production, cover letter and binder, ready to show',
      'Describe the project honestly on a résumé and in an interview',
      'Choose a next step to keep learning',
    ],
    steps: [
      {
        say: 'This is the finish line. You assemble the binder, turn it into something you can show, and learn to talk about it without overstating a thing.',
        board: {
          title: 'PARA 202 · Lesson 16: Finish and Show',
          lines: [
            'Assemble: production, index, letter, logs',
            'The résumé line, and what not to claim',
            'The interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'First assemble. Your binder is a folder and one PDF, both of which a stranger could open and follow without you.',
        board: {
          title: 'The finished binder',
          lines: [
            'README: the matter, scope and what each folder holds',
            'Hold notice and data-source list',
            'Review sheet, with the sample check and its note',
            'Privilege log and redaction log',
            'Production set, Bates index and cover letter',
          ],
        },
      },
      { say: 'The cover letter is short. It names the requests answered, the Bates range, the form, anything withheld or redacted, and the page count.' },
      { say: 'Then put your best work first. A reader may look for ten seconds, so make the README open on the matter, the numbers and one line on what you checked.' },
      { say: 'Make a copy to show, and check it for private details one more time. Remove anything about other people, and mark it PRACTICE – NOT REAL.' },
      {
        say: 'Now the résumé. An honest line says what you made, with a few real numbers, and that it was a course project.',
        board: {
          title: 'A résumé line',
          lines: [
            'Start with a verb: Built, Coded, Checked',
            'Say what: a practice e-discovery binder',
            'Add real numbers: 21 documents, 75% agreement',
            'Name tools: Excel or Sheets, PDF, hashing',
            'Say plainly that it was practice',
          ],
        },
      },
      { say: 'Never write that you “managed discovery” or “reviewed client documents.” You did not, and people who hire paralegals know what real work looks like.' },
      {
        check: {
          ask: 'Which résumé line is honest and strong for this project?',
          replies: [
            'Managed e-discovery for a litigation matter',
            'Built a practice e-discovery binder: hold, 21 coded documents, logs, numbered production',
            'Expert in all e-discovery software',
            'Reviewed confidential client files',
          ],
          right: 1,
          why: 'It says what you made, gives real numbers and tools, and is clear that it was practice. The others claim experience, expertise or confidentiality you did not have.',
        },
      },
      {
        code: {
          kind: 'write',
          title: 'Write your résumé line',
          prompt: 'Write one résumé line, 15 to 40 words, describing your binder. Include a real number and a tool, and make clear that it was a practice or course project.',
          starter: 'Good at computers.',
          tests: [
            { name: 'Says it was a practice or course project', uses: 'practice|mock|course|project', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Names a tool', uses: 'Excel|Sheets|spreadsheet|PDF|hash', flags: 'i' },
            { name: 'No false claims', lacks: '\\b(expert|managed|responsible for|duties included)\\b', flags: 'i' },
            { name: '15 to 40 words', words: [15, 40] },
          ],
          hints: [
            'Begin with a verb like Built or Coded and say what you made.',
            'Add a real number from your own binder and a tool you used.',
            'Say it was a practice matter so no one is misled.',
          ],
          solution: 'Built a practice e-discovery binder for a mock dispute: litigation hold, 21 coded documents, privilege log and Bates-numbered production, using Excel and PDF tools.',
          review: 'A good line starts with a verb, says what was built, gives a real number and a tool, and says plainly that it was a practice matter. It makes no claim of real client work or expertise.',
          after: 'Short, true and specific. That is the kind of line a hiring manager believes.',
        },
      },
      {
        say: 'In an interview, tell it as a short story: the problem, what you did, a mistake you found, and what you would do next. Mistakes make it believable.',
        board: {
          title: 'The 60-second story',
          lines: [
            'The goal: practice every step of e-discovery',
            'What I did: hold, collect, hash, review, produce',
            'A mistake I caught: a receipt coded two ways',
            'What I would improve: write the protocol first',
            'What I learned about checking AI and machines',
          ],
        },
      },
      { say: 'Be ready for the AI question. Say you would use only approved tools, never paste confidential data into a public one, and check every fact.' },
      {
        say: 'Where next? There are real credentials in this field. Each body sets its own requirements, so check them before you plan.',
        board: {
          title: 'Next steps',
          lines: [
            'ACEDS: the CEDS e-discovery certification',
            'Relativity and other platform certifications',
            'Paralegal credentials from NALA or NFPA',
            'Local paralegal association, student membership',
            'Read The Sedona Conference’s free guidance',
          ],
        },
      },
      { say: 'Many platforms offer free training or demo accounts, and some firms hire entry-level people for document review and teach the rest on the job.' },
      {
        check: {
          ask: 'An interviewer asks what you would do if an AI tool summarized a client’s medical records. Which answer is best?',
          replies: [
            'Use the free chatbot, since it is faster',
            'Use only a firm-approved tool, never paste records into a public one, and verify',
            'Let the tool decide what matters',
            'Skip checking if the summary sounds right',
          ],
          right: 1,
          why: 'It protects confidentiality, uses an approved tool and verifies the output, which is exactly what firms and the bar guidance expect.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is it important to say plainly on a résumé that the binder was a practice project?',
          look: ['honest', 'practice', 'trust', 'experience', 'claim'],
          model: 'Employers hire on trust. A practice project is real evidence of skill, but pretending it was client work would be dishonest, and it would be quickly discovered. Saying what it was makes the skill believable.',
        },
      },
      { pause: PAUSE },
      { say: 'That is PARA 202. You can run the software, save the evidence, review it fairly, produce it right and check the machine. Now show it to someone.' },
    ],
    recap: [
      'Assemble a binder that a stranger can follow: README, hold, review sheet with its check, logs, and a numbered production with a cover letter.',
      'Write the résumé line with a verb, what you built, real numbers and tools, and say plainly that it was a practice project.',
      'Tell the project as a short story with the mistake you caught, and say how you would handle AI: approved tools and checking.',
      'Next steps include ACEDS’s CEDS, platform certifications, NALA or NFPA credentials, and student paralegal groups. Check each one’s current rules.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your work you can show to an employer' },
      { term: 'README', means: 'a short page at the front of a folder that explains what is in it' },
      { term: 'CEDS', means: 'the Certified E-Discovery Specialist credential from ACEDS' },
      { term: 'cover letter', means: 'a short letter sent with a production that describes what is enclosed' },
    ],
    homework: {
      deed: 'Finish your binder and show it to one real person',
      how: '1. Assemble the folder: README, hold, review sheet and check note, logs, production, index and cover letter. 2. Combine the key pages into one PDF. 3. Remove any private detail about other people. 4. Write your résumé line and a 60-second story. 5. Show the binder to a teacher, a mentor or a paralegal, and ask for one suggestion. 6. Write down the suggestion and one next step you will take.',
      link: 'https://www.aceds.org',
    },
  },
];

export const EXAM = [
  {
    ask: 'A firm saves its important files as “final,” “final2” and “FINAL-use-this.” What is the main problem?',
    replies: [
      'Nobody can tell which is the newest, or what any version said on a given day',
      'File names cannot contain the word final',
      'The files take up too much space',
      'A court will not accept them',
    ],
    right: 0,
    why: 'Names should show a date, what it is and a version, so the latest draft is findable and earlier ones are kept. “Final2” tells nobody anything.',
  },
  {
    ask: 'You are about to file an exhibit that shows a person’s full Social Security number in a federal case. What does Rule 5.2 require?',
    replies: [
      'Nothing, because exhibits are exempt',
      'File it unredacted but under seal later',
      'Remove the exhibit entirely',
      'Redact it down to the last four digits before filing',
    ],
    right: 3,
    why: 'Rule 5.2 requires only the last four digits of a Social Security number, the year of a birth date, a minor’s initials and the last four digits of an account number.',
  },
  {
    ask: 'A customer sends the firm’s client a letter threatening a lawsuit over a faulty product. When should the client start preserving its related email?',
    replies: [
      'When the complaint is filed',
      'When it receives the threat, because it can reasonably expect a lawsuit',
      'When the other side serves a request for documents',
      'Only after a judge orders it',
    ],
    right: 1,
    why: 'The duty to preserve begins when litigation is reasonably anticipated. A written threat usually meets that test.',
  },
  {
    ask: 'Which of these is the key part of an effective litigation hold?',
    replies: [
      'A letter that says only “save everything”',
      'A notice that gives the lawyer’s opinion of the case',
      'A plain, specific notice, with steps to stop auto-delete and a request for written confirmation',
      'A verbal reminder at a staff meeting',
    ],
    right: 2,
    why: 'A hold names the matter, what to keep and the dates, tells people to stop deleting, and asks for a reply. It does not describe strategy, and spoken reminders leave no record.',
  },
  {
    ask: 'Two files have identical SHA-256 hash values. What can you conclude?',
    replies: [
      'They probably look alike',
      'They were saved on the same day',
      'They have the same file name',
      'They are identical, byte for byte',
    ],
    right: 3,
    why: 'A matching hash value shows the files are identical. That is how a collector proves a copy faithfully matches the original.',
  },
  {
    ask: 'A company’s lawyer is copied on an email announcing a new price list. The email gives no legal advice. Is it privileged?',
    replies: [
      'Yes, because a lawyer received it',
      'No; copying a lawyer does not make a business communication privileged',
      'Yes, if it is marked confidential',
      'Only if the lawyer replies',
    ],
    right: 1,
    why: 'Privilege covers confidential communications made to get or give legal advice. A lawyer on the cc line, or a “confidential” label, does not change what the email is.',
  },
  {
    ask: 'A lawyer prepares a memo analyzing the weaknesses of the case after a demand letter arrives. Which protection most likely applies?',
    replies: [
      'None; the memo is a business record',
      'The hash value',
      'Work product',
      'Rule 5.2',
    ],
    right: 2,
    why: 'Material prepared in anticipation of litigation by a party’s representative is protected work product under Rule 26(b)(3), especially a lawyer’s mental impressions.',
  },
  {
    ask: 'Which privilege log description lets the other side test the claim without giving away the secret?',
    replies: [
      'Privileged',
      'Email from client to lawyer asking legal advice about her lease, dated May 2, 2025',
      'Email in which the client asks if she can skip two months’ rent',
      'Confidential strategy',
    ],
    right: 1,
    why: 'It names the type, date, people and purpose, so the claim can be tested. “Privileged” says nothing, and the third reveals what the client asked.',
  },
  {
    ask: 'A production of 90 pages begins at ABC000501. What is the Bates number of the last page?',
    replies: [
      'ABC000590',
      'ABC000591',
      'ABC000501',
      'ABC000600',
    ],
    right: 0,
    why: 'Start at 501 and count 90 pages: 501 is page 1, so page 90 is 501 + 89 = 590. Counting 90 from 501 gives 591, which is a page too many.',
  },
  {
    ask: 'An AI tool gives you a case citation for a brief. You cannot find the case in any database. What should you do?',
    replies: [
      'Cite it anyway, since the tool is usually right',
      'Adjust the volume number until a case appears',
      'Cite it with the phrase “as reported by AI”',
      'Do not use it; tell the lawyer and find real authority',
    ],
    right: 3,
    why: 'A citation that cannot be found may be a fabrication. In 2023 lawyers in a New York federal case were sanctioned for filing such cases. Verify every cite, and tell the lawyer.',
  },
  {
    ask: 'A search for the word deposit returns thousands of emails about bank deposits in a tenant case. Which revision best fixes it?',
    replies: [
      'deposit OR bank',
      'Remove the search and read everything',
      'deposit AND (tenant OR lease OR move-out)',
      'NOT deposit',
    ],
    right: 2,
    why: 'Adding context words with AND keeps emails that mention the deposit along with the tenancy. OR widens the search, and the other two throw away the point.',
  },
  {
    ask: 'A reviewer reads a random sample of 200 from 10,000 documents and finds 30 responsive. About how many responsive documents are in the whole set?',
    replies: [
      '300',
      '1,500',
      '3,000',
      '150',
    ],
    right: 1,
    why: 'The share in the sample is 30 ÷ 200 = 15 percent, and 15 percent of 10,000 is 1,500. Say “about,” and give the sample size.',
  },
  {
    ask: 'Ten days after a hold went out, one custodian has not replied. What is the best next step?',
    replies: [
      'Send a reminder, and tell the lawyer if he stays silent',
      'Assume he got it and move on',
      'Remove him from the tracker',
      'Delete his email to be safe',
    ],
    right: 0,
    why: 'Silence is not confirmation. Remind him, and if it continues the lawyer decides the next step. The tracker must show the truth.',
  },
  {
    ask: 'A review tool has 90 percent precision and 40 percent recall. What is the best description?',
    replies: [
      'It finds almost everything but flags a lot of junk',
      'It is accurate enough to replace review',
      'Both numbers measure the same thing',
      'Most of what it flags is right, but it misses most of the responsive documents',
    ],
    right: 3,
    why: 'High precision means few wrong flags. Low recall means it found only part of what exists. It looks tidy yet leaves evidence unread.',
  },
  {
    ask: 'A two-page email is a business update except for one paragraph repeating a lawyer’s legal advice. What is the usual handling?',
    replies: [
      'Withhold the whole email and log nothing',
      'Produce it with that paragraph redacted, and log the redaction',
      'Produce it untouched',
      'Delete the paragraph quietly',
    ],
    right: 1,
    why: 'Privilege protects the advice, not the whole email. Redact it, produce the rest, and log the redaction so the claim can be tested.',
  },
  {
    ask: 'A 37-page document begins at Bates number HARB000412. What is its last page’s number?',
    replies: [
      'HARB000448',
      'HARB000449',
      'HARB000450',
      'HARB000412',
    ],
    right: 0,
    why: 'The last page is the first number plus the pages minus one: 412 + 36 = 448. Adding all 37 gives 449, the classic off-by-one mistake.',
  },
  {
    ask: 'You copy a black-boxed redaction on a PDF and paste it into a blank file, and the hidden words appear. What does that show?',
    replies: [
      'The redaction is fine; pasting always shows text',
      'The document must be produced in color',
      'A box was drawn over the text, so it was never truly redacted',
      'The hash value has changed',
    ],
    right: 2,
    why: 'A shape drawn over text hides nothing. A real redaction removes the text from the file, and the copy and paste test is how you find out.',
  },
  {
    ask: 'A demand letter arrives and IT mentions a former employee’s laptop is to be wiped on Friday. What do you do first?',
    replies: [
      'Let it be wiped to protect privacy',
      'Look through the laptop yourself tonight',
      'Wait until a complaint is filed',
      'Ask IT to stop the wipe and set the laptop aside, and tell the lawyer',
    ],
    right: 3,
    why: 'The duty to preserve began when suit was threatened. Stop the wipe, set the laptop aside untouched, and tell the lawyer so she can decide about a specialist’s copy.',
  },
  {
    ask: 'You find that a privileged email was produced in volume 2. Which is the right sequence?',
    replies: [
      'Email the other side and ask them to ignore it',
      'Tell the lawyer at once with the Bates number, so a clawback notice can be sent promptly',
      'Wait until the privilege log is finished',
      'Say nothing unless the other side mentions it',
    ],
    right: 1,
    why: 'Prompt action is the heart of a clawback. The lawyer signs a notice under Rule 26(b)(5)(B). You never contact the other side or sit on a mistake.',
  },
  {
    ask: 'Which résumé line honestly describes the mock e-discovery binder?',
    replies: [
      'Managed e-discovery for a litigation matter',
      'Expert in e-discovery software',
      'Built a practice e-discovery binder for a mock dispute: 21 coded documents, logs, numbered production',
      'Reviewed confidential client documents',
    ],
    right: 2,
    why: 'It says what was built, gives real numbers and tools, and is plain that it was practice. The other lines claim experience, expertise or client work you did not have.',
  },
];
