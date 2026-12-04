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
];
