// Gavelrock, the Law Campus — the College of Law: Legal Studies (Pre-Law),
// Paralegal Studies, and the law's own doctorate, the J.D. Two halls stand on
// the rock. The Gavelrock Courthouse holds the Moot Court — a whole courtroom,
// where a student's first law class and his last are both taught — and, up its
// stair, the Judge's Chambers. The Chancery beside it is the law library: the
// Reading Room among the books, and the Deed Room over it. Four rooms, four
// professors, seventeen classes.
//
// What is taught is the law of the United States in general terms — the
// federal rules, the ABA's model rules, what most states do — and wherever the
// states differ a lesson says "check your state". (PATHS, at the foot, is the
// road as it stood at the end of 2026: the bar exam is changing state by state
// until 2028.)
//
// LAW 101, 102 and 201–204 are shared classes (scripts/catalogue-check.mjs
// REGISTRY): other peaks' degrees name them by id, so an id, a code or a title
// is not changed.
//
// The shape of a data file, and the rules every one keeps to, are written at
// the top of ../catalogue.js; `node scripts/catalogue-check.mjs law` checks
// this one against them. Three things here are newer than that description:
//   a class   outline: the titles of its four lessons, in teaching order (each ≤ 60 letters)
//   a room    exhibits: [{ name, text }] — what is displayed there, to walk up to and read
//                       (name ≤ 28 letters, lower-case, beginning "the "; text ≤ 260)
//             people: [{ name, title, woman, at, lines }] — who else is in the room, at which
//                       station (`at`: an index into its `stations`), and the two or three
//                       things they say when spoken to (each ≤ 140 letters)

export const CAMPUS = 'law';

export const HALLS = {
  courthouse: {
    name: 'the Gavelrock Courthouse',
    short: 'the Courthouse',
    subject: 'Trial Practice & Public Law',
    look: 'A gray granite courthouse at the top of the rock: broad steps, six plain columns, bronze doors, a figure of Justice on the roof’s peak, and a small bell tower over the great courtroom.',
  },
  chancery: {
    name: 'the Chancery',
    also: 'the Law Library',
    short: 'the Chancery',
    subject: 'Paralegal Studies & Private Law',
    look: 'A long hall of warm brick and stone beside the courthouse: tall windows crowded with law books, a green-shaded lamp in each, a covered walk along the front, and ivy up to the eaves.',
  },
};

// The classrooms and who teaches in each. `subject` is what the professor
// teaches (the AI professor's charge follows it: src/ai/teacher.js).
//
// The Moot Court is the one room with no demonstration table: its first
// station is the bench, and that is where a lesson's plain demonstration goes.
// Its clerk, its witness and its bailiff (at the jury box) speak.
export const ROOMS = {
  zamudio: {
    name: 'the Moot Court',
    hall: 'courthouse',
    floor: 0,
    lab: 'court',
    labNote: 'A full courtroom in dark oak: the judge’s bench under a carved seal, a witness stand, a jury box of twelve chairs, two counsel tables and the bar; a clerk, a witness and a bailiff.',
    stations: ['the bench', 'the witness stand', 'the jury box'],
    exhibits: [
      { name: 'the bar', text: 'The low railing between the public seats and the front of the courtroom. For centuries only lawyers and the parties could pass it — which is why joining the profession is still called being admitted to the bar.' },
      { name: 'the stenotype', text: 'The court reporter’s machine has only 22 keys. Pressed several at once, like a piano chord, they write whole syllables — which is how a certified reporter keeps up with testimony at 225 words a minute.' },
      { name: 'the statue of justice', text: 'She holds scales to weigh each side’s evidence and a sword for the power to enforce the result. The blindfold, added by artists about five hundred years ago, means the court judges the case, not the person.' },
    ],
    people: [
      { name: 'Odessa', title: 'the clerk of court', woman: true, at: 0, lines: [
        'Every paper filed in this court gets my stamp: the date and the time. Miss a deadline by one day and a good case can be over.',
        'I swear in each witness and look after the exhibits. Once one is marked and admitted, it stays with me until the trial ends.',
        'I can’t give legal advice — no clerk can. But be kind to the clerk’s office: we know how everything in a courthouse really works.',
      ] },
      { name: 'Dutch', title: 'the bailiff', woman: false, at: 2, lines: [
        'When the judge comes in, I call “All rise.” Keeping the room orderly and everyone in it safe is my whole job.',
        'I walk the jury in and out, and nobody speaks to them in between. Jurors decide on what they hear in this room — nothing else.',
        'Phones off, please, and no talking while court is in session. The judge is the only one who gets to say when the day is over.',
      ] },
      { name: 'Walt', title: 'the witness', woman: false, at: 1, lines: [
        'I’m the witness in today’s practice trial. I saw a delivery van run a red light on Mill Street, and I’ll swear to it.',
        'My own side asks me open questions: “What did you see?” The other side asks ones I can only answer yes or no. Watch how that feels.',
        'I can only tell what I saw myself. If I repeat what my neighbor told me, somebody will stand up and say, “Objection — hearsay.”',
      ] },
    ],
    teacher: { name: 'Professor Araceli Zamudio', short: 'Professor Zamudio', woman: true, subject: 'Trial Practice & Procedure',
      about: 'Teaches the first law class and the courtroom ones: civil procedure, evidence and trial advocacy. Was a public defender for twenty years, lost her first six trials, and says she learned more from them than from any win since.',
      hello: 'I teach your first law class and the courtroom ones. I lost my first six trials as a public defender — and learned more from them than from any win.' },
  },
  benally: {
    name: 'the Judge’s Chambers',
    hall: 'courthouse',
    floor: 1,
    stations: ['the demonstration table', 'the judge’s desk'],
    exhibits: [
      { name: 'the constitution', text: 'About 4,500 words as first written, and changed only 27 times since. The latest amendment, on pay raises for Congress, was proposed in 1789 and not approved by enough states until 1992 — 202 years later.' },
      { name: 'the gavel', text: 'A small wooden mallet that stands for the court’s authority. American judges keep one on the bench but seldom strike it; a firm word usually does. Judges in England do not use gavels at all.' },
      { name: 'the miranda card', text: 'Police read a card like this to a suspect in custody before questioning: you may stay silent, what you say can be used against you, and you may have a lawyer, free if you cannot pay. It comes from Miranda v. Arizona, 1966.' },
    ],
    people: [
      { name: 'Noor', title: 'the third-year student', woman: true, at: 0, lines: [
        'I take the bar exam in July. My plan: fifty practice questions a day, and I read the explanation for every one — right or wrong.',
        'I passed the MPRE last spring: sixty questions on lawyers’ ethics in two hours. It tests the written rules, not your gut feeling.',
        'Professor Benally says nobody passes the bar by rereading notes. You pass by doing questions on the clock. So here I am.',
      ] },
    ],
    teacher: { name: 'Professor Harlan Benally', short: 'Professor Benally', woman: false, subject: 'Constitutional & Criminal Law',
      about: 'Teaches constitutional law, criminal law, professional responsibility and the bar course. Sat as a trial judge for eighteen years, and wrote every ruling so that the side that lost could understand why.',
      hello: 'I teach constitutional and criminal law, a lawyer’s ethics and the bar course. I was a trial judge for eighteen years. I carry a pocket Constitution.' },
  },
  szeto: {
    name: 'the Reading Room',
    hall: 'chancery',
    floor: 0,
    lab: 'library',
    labNote: 'A two-story law library: walls of tan case reporters, a rolling ladder, long tables under green lamps, and a row of research slates; a librarian at the shelves and a paralegal working at a slate.',
    stations: ['the demonstration table', 'the case reporters', 'the research slates'],
    exhibits: [
      { name: 'the united states reports', text: 'The official books of the Supreme Court’s decisions, more than 600 volumes so far. A citation is an address: 347 U.S. 483 means volume 347, page 483 — the first page of Brown v. Board of Education.' },
      { name: 'the bluebook', text: 'The citation manual American law students love to hate, first printed in 1926 and now edited by students at four law reviews. Its rules make each citation an exact address, so any reader can find the very page a writer relied on.' },
      { name: 'the bates stamp', text: 'A hand stamp that adds one to its number at every press, patented by Edwin Bates in the 1890s. Lawyers still “Bates number” every page they hand over in a lawsuit — by software now — so each page can be cited exactly.' },
    ],
    people: [
      { name: 'Ezekiel', title: 'the law librarian', woman: false, at: 1, lines: [
        'Give me a citation and I’ll find you the case. First number, the volume; the letters, the set of books; last number, the page.',
        'Before you rely on a case, check it is still good law. A later court may have overruled it, and citing it then is a disaster.',
        'Read the notes printed after a statute. Someone has already gathered the cases that explain it, and that saves you hours.',
      ] },
      { name: 'Marisol', title: 'the paralegal', woman: true, at: 2, lines: [
        'I’m reviewing four thousand emails for a lawsuit. The software sorts them; I decide which ones the other side has a right to see.',
        'This one is our client asking her lawyer for advice. That is privileged. Hand it over by mistake and we have a real problem.',
        'I can’t give legal advice or sign a court filing — a lawyer checks my work. But most of this case passes through my hands first.',
      ] },
    ],
    teacher: { name: 'Professor Mei-Ling Szeto', short: 'Professor Szeto', woman: true, subject: 'Legal Research & Paralegal Studies',
      about: 'Teaches legal research and writing and the three paralegal classes. Worked as a paralegal for eleven years before law school, and still says the best lawyers are not the ones who know the answer but the ones who look it up.',
      hello: 'I teach legal research, writing and the paralegal classes. I was a paralegal for eleven years first. My one rule: never guess what you can look up.' },
  },
  vanterpool: {
    name: 'the Deed Room',
    hall: 'chancery',
    floor: 1,
    stations: ['the demonstration table', 'the signing table'],
    exhibits: [
      { name: 'the peppercorn', text: 'One peppercorn under glass. A contract needs each side to give something of value, but courts rarely ask whether the trade was a fair one — an old saying holds that a single peppercorn is enough.' },
      { name: 'the platform scale', text: 'A scale like the one that fell on Helen Palsgraf at a New York train station in 1924, after fireworks went off far down the platform. Her lawsuit is one of the most famous in tort law: to whom do you owe a duty of care?' },
      { name: 'the bundle of sticks', text: 'How law students picture ownership. Each stick is one right: to use the land, to keep others off, to rent it, to sell it, to leave it in a will. An owner can hand over a single stick — a lease, say — and keep the rest.' },
    ],
    people: [
      { name: 'Rosalind', title: 'the notary public', woman: true, at: 1, lines: [
        'I’m a notary public. I check your ID, watch you sign, and stamp the page. I vouch that you are you — not that the deal is a good one.',
        'I can’t tell you what a paper means or whether to sign it. In most of the United States a notary is a witness, not a lawyer.',
        'In most states a will needs two witnesses who watch you sign. Skip that step and a court may refuse the whole will. Check your state.',
      ] },
    ],
    teacher: { name: 'Professor Gideon Vanterpool', short: 'Professor Vanterpool', woman: false, subject: 'Contracts, Property & Business Law',
      about: 'Teaches contracts, torts, property, business associations, and family law, wills and estates. Kept a two-lawyer office on a small-town main street for twenty-five years, and says most of law is helping ordinary people on important days.',
      hello: 'I teach contracts, torts, property, business and family law. Twenty-five years in a small-town practice taught me law is mostly helping people.' },
  },
};

// Fourteen LAW classes and three PARA ones. A class's `outline` is its four
// lessons; no two classes go over the same ground — where two touch (a
// lawsuit's steps in LAW 101 and its rules in LAW 301; IRAC in LAW 102 and the
// timed essay in LAW 404; discovery's rules, its machines and its paperwork in
// LAW 301, PARA 202 and PARA 301) the later one builds on the earlier.
export const CLASSES = [
  {
    id: 'law101', code: 'LAW 101', title: 'Intro to Law & the Legal System', level: 'basic', room: 'zamudio', needs: [],
    blurb: 'Your first law class, taught in a real courtroom. Where law comes from, how state and federal courts fit together, how a case moves from complaint to verdict, and how to read what a court wrote.',
    learn: ['Tell a constitution, a statute, a regulation and a court decision apart', 'Say which court hears a case, and where an appeal goes', 'Follow a civil lawsuit and a criminal case step by step', 'Read a court opinion and brief it: facts, issue, holding, reasoning'],
    world: 'Leases, jobs, tickets, taxes and businesses all run on this system. Knowing how it works makes you harder to fool, and it is the base every other law class builds on.',
    outline: ['Where law comes from: constitutions, statutes, cases', 'State and federal courts, from trial to appeal', 'A lawsuit and a prosecution, step by step', 'Reading a court opinion and writing a case brief'],
  },
  {
    id: 'law102', code: 'LAW 102', title: 'Legal Research & Writing', level: 'basic', room: 'szeto', needs: ['law101'],
    blurb: 'How lawyers find the law and write it down. Read a citation, find the cases and statutes that answer a question, make sure they are still good law, and write a short office memo in plain English.',
    learn: ['Read a legal citation and find the source it points to', 'Find a statute and the cases that interpret it', 'Check that a case is still good law before relying on it', 'Write an office memo using IRAC: issue, rule, application, conclusion'],
    world: 'Looking the law up instead of guessing is most of the job. And IRAC will organize any argument you ever make — in a memo, an email or a meeting.',
    outline: ['Reading a citation and finding the case', 'Statutes, regulations and the notes around them', 'Is it still good law? Updating your research', 'IRAC and the office memo'],
  },
  {
    id: 'law201', code: 'LAW 201', title: 'Constitutional Law', level: 'intermediate', room: 'benally', needs: ['law101'],
    blurb: 'The Constitution as courts apply it: judicial review, the powers of Congress, the President and the states, due process and equal protection, and the freedoms of speech and religion.',
    learn: ['Explain judicial review and why Marbury v. Madison matters', 'Sort a power: Congress, the President, or the states', 'Apply strict, intermediate and rational-basis review to a law', 'Work through a free-speech problem step by step'],
    world: 'Every fight over what government may do — to your speech, your school, your business — is a constitutional argument. This is how to tell a strong one from a loud one.',
    outline: ['Judicial review: Marbury v. Madison and who decides', 'Dividing power: Congress, the President, the states', 'Due process and equal protection: levels of review', 'The First Amendment: speech, press and religion'],
  },
  {
    id: 'law202', code: 'LAW 202', title: 'Criminal Law', level: 'intermediate', room: 'benally', needs: ['law101'],
    blurb: 'What makes an act a crime: a guilty act and a guilty mind. The major crimes from homicide to theft, attempt and conspiracy, the defenses, and the rights of a person accused.',
    learn: ['Break a crime into its elements and test each against the facts', 'Tell purpose, knowledge, recklessness and negligence apart', 'Distinguish murder from manslaughter, and theft from robbery and burglary', 'Apply self-defense, and explain Miranda and the right to a lawyer'],
    world: 'Crime stories and real cases make sense once you know the elements. And everyone should know their rights in a police stop before they need them.',
    outline: ['Guilty act, guilty mind: the elements of a crime', 'Homicide, theft, robbery and burglary', 'Attempt, conspiracy and helping a crime', 'Defenses and the rights of the accused'],
  },
  {
    id: 'law203', code: 'LAW 203', title: 'Contracts', level: 'intermediate', room: 'vanterpool', needs: ['law101'],
    blurb: 'When a promise becomes one the law will enforce: offer, acceptance and consideration, the defenses, when a deal must be in writing, what a contract’s words mean, and what you can recover when one is broken.',
    learn: ['Decide whether a contract was formed: offer, acceptance, consideration', 'Spot a defense: fraud, mistake, duress, a minor, no writing', 'Read a contract’s key clauses and say what each one does', 'Work out the damages for a breach'],
    world: 'A lease, a job offer, a phone plan, a client deal: you sign contracts all your life. This is how to read one before you sign, and what to do when the other side breaks it.',
    outline: ['Offer, acceptance and consideration', 'Defenses, and when a contract must be in writing', 'What the contract says: terms, conditions and the UCC', 'Breach and remedies: the damages you can prove'],
  },
  {
    id: 'law204', code: 'LAW 204', title: 'Torts', level: 'intermediate', room: 'vanterpool', needs: ['law101'],
    blurb: 'Civil wrongs, and who pays when someone is hurt: negligence step by step, intentional wrongs like battery and defamation, strict liability for dangerous products, and how damages are counted.',
    learn: ['Prove negligence: duty, breach, causation and damages', 'Tell battery, assault, trespass and defamation apart', 'Explain when a maker is liable for a defective product', 'Apply comparative fault and add up the damages'],
    world: 'Car crashes, falls, bad products, things said online: tort law decides who pays. It is also why insurance exists, and why businesses think about safety at all.',
    outline: ['Negligence: duty, breach, causation, damages', 'Intentional torts: battery, trespass and defamation', 'Strict liability and defective products', 'Defenses, shared fault and counting damages'],
  },
  {
    id: 'law301', code: 'LAW 301', title: 'Civil Procedure', level: 'advanced', room: 'zamudio', needs: ['law102'],
    blurb: 'The rules of a civil lawsuit, mostly the Federal Rules: which court may hear a case, the complaint and the answer, discovery, the motions that end cases early, trial, and appeal.',
    learn: ['Decide whether a case belongs in state or federal court', 'Explain personal jurisdiction, venue and service of process', 'Outline a complaint and an answer that meet the rules', 'Say what a motion to dismiss and summary judgment each test'],
    world: 'Many cases are won or lost on procedure: the wrong court, a missed deadline, a fact nobody asked for. Lawyers and paralegals work by these rules every day.',
    outline: ['The right court: jurisdiction and venue', 'Pleadings: the complaint, service and the answer', 'Discovery: getting the facts from the other side', 'Ending the case: motions, trial and appeal'],
  },
  {
    id: 'law302', code: 'LAW 302', title: 'Property', level: 'advanced', room: 'vanterpool', needs: ['law203'],
    blurb: 'Who owns what, and how ownership is shared, rented, sold and limited: estates in land, co-owners, landlord and tenant, a sale from contract to recorded deed, and easements, covenants and zoning.',
    learn: ['Explain ownership as a bundle of rights that can be split up', 'Tell joint tenancy from tenancy in common, and what a lease gives', 'Follow a home sale from contract to deed to recording', 'Say how an easement, a covenant or zoning limits an owner'],
    world: 'Renting an apartment, buying a house, sharing land with family, a neighbor’s driveway across your lot: it is all property law, and the legal core of real estate.',
    outline: ['What ownership is: the bundle of rights and estates', 'Sharing land: co-owners, landlords and tenants', 'Selling land: contract, deed, title and recording', 'Limits on land: easements, covenants and zoning'],
  },
  {
    id: 'law303', code: 'LAW 303', title: 'Evidence', level: 'advanced', room: 'zamudio', needs: ['law301'],
    blurb: 'What a jury is allowed to hear, under the Federal Rules of Evidence: relevance, witnesses and their credibility, hearsay and its exceptions, privileges, and getting exhibits and experts admitted.',
    learn: ['Test any piece of evidence for relevance and unfair prejudice', 'Spot hearsay and name the common exceptions', 'Make an objection, and answer one, in a single sentence', 'Lay the foundation to admit a document, a photo or an expert'],
    world: 'Evidence is how facts get proved, in court and out. After this class you will ask of every news story and every argument: how do they know that?',
    outline: ['Relevance, and when relevant evidence stays out', 'Witnesses: who may testify, and attacking credibility', 'Hearsay and its main exceptions', 'Exhibits, experts and privileges'],
  },
  {
    id: 'law304', code: 'LAW 304', title: 'Professional Responsibility', level: 'advanced', room: 'benally', needs: ['law101'],
    blurb: 'The rules lawyers live by, from the ABA Model Rules that every state adapts: competence, confidentiality, conflicts of interest, candor to the court, client money, and who may practice law.',
    learn: ['Tell the duty of confidentiality from attorney–client privilege', 'Spot a conflict of interest and say whether consent can cure it', 'Explain what a lawyer owes the court, even against a client’s wishes', 'Keep client money apart from your own in a trust account'],
    world: 'These rules are tested on the MPRE and enforced by every state bar; breaking them ends careers. They are also a sound guide for anyone trusted with other people’s secrets and money.',
    outline: ['Lawyer and client: who decides what, and fees', 'Confidentiality and the attorney–client privilege', 'Conflicts of interest: current and former clients', 'Candor to the court, client money and discipline'],
  },
  {
    id: 'law401', code: 'LAW 401', title: 'Business Associations', level: 'advanced', room: 'vanterpool', needs: ['law203'],
    blurb: 'How the law organizes a business: agency, partnerships, LLCs and corporations. Who can bind the firm, who owes what to whom, when owners are personally liable, and what directors owe shareholders.',
    learn: ['Say when an agent’s act binds the business', 'Choose among a sole proprietorship, partnership, LLC and corporation', 'Explain limited liability, and when a court pierces the veil', 'Apply the duties of care and loyalty and the business judgment rule'],
    world: 'Start a company, join one, invest in one or sue one: these rules decide who is in charge and who pays. Picking the entity is a founder’s first legal decision.',
    outline: ['Agency: when one person’s act binds another', 'Partnerships and LLCs: sharing control, profit and risk', 'Corporations: shareholders, directors and officers', 'Fiduciary duties and piercing the corporate veil'],
  },
  {
    id: 'law402', code: 'LAW 402', title: 'Trial Advocacy', level: 'advanced', room: 'zamudio', needs: ['law303'],
    blurb: 'Try a case from start to finish in the moot court: a theory of the case, picking a jury, the opening statement, direct and cross-examination, exhibits and objections, and the closing argument.',
    learn: ['Build a theory of the case and a theme a jury will remember', 'Give an opening statement that tells the story without arguing', 'Question your own witness, then cross-examine the other side’s', 'Deliver a closing argument that ties the evidence to the law'],
    world: 'Standing up, telling a clear story, asking sharp questions and thinking on your feet: skills for a courtroom, and for every meeting, pitch and negotiation after it.',
    outline: ['Case theory, jury selection and the opening statement', 'Direct examination: let the witness tell the story', 'Cross-examination: short, leading, one fact at a time', 'Exhibits, objections and the closing argument'],
  },
  {
    id: 'law403', code: 'LAW 403', title: 'Family, Wills & Estates', level: 'advanced', room: 'vanterpool', needs: ['law302'],
    blurb: 'The law of the family and of what we leave behind: marriage and divorce, dividing property, custody and child support, then wills, dying without one, trusts and probate.',
    learn: ['Explain how a divorce court divides property and sets support', 'Apply the best-interests-of-the-child standard to custody', 'Say what makes a will valid, and who inherits without one', 'Tell a will from a trust, and explain what probate does'],
    world: 'Nearly every family meets this law at a wedding, a divorce, a birth or a funeral. Know it and you can plan ahead; it is also steady work for lawyers and paralegals.',
    outline: ['Marriage, divorce and dividing property', 'Children: custody, support and best interests', 'Wills, and what happens without one', 'Trusts, probate and planning ahead'],
  },
  {
    id: 'law404', code: 'LAW 404', title: 'Bar Exam Preparation', level: 'advanced', room: 'benally', needs: ['law303', 'law304'],
    blurb: 'How to pass. What the bar exam and the MPRE test and how they are scored, a study plan that holds, and timed practice at multiple-choice questions, essays and a performance task.',
    learn: ['Explain what the UBE, the NextGen bar exam and the MPRE each test', 'Work a multiple-choice question: the call, the facts, the rule', 'Write a timed essay in IRAC that a grader can score fast', 'Finish a performance task from a file and a library on the clock'],
    world: 'The bar exam is the last gate before a law license. Its method — hard practice on the clock, then honest review of every miss — works for any big exam.',
    outline: ['How the bar exam is built, and a study plan that holds', 'Multiple choice: the call, the facts, the rule', 'The timed essay: IRAC a grader can follow', 'The performance test: a file, a library, a deadline'],
  },

  // Paralegal Studies' own three: the office, its machines, and a lawsuit's file
  // carried from the first interview to the trial notebook.
  {
    id: 'para201', code: 'PARA 201', title: 'Law Office Practice', level: 'intermediate', room: 'szeto', needs: ['law101'],
    blurb: 'How a law office runs and where a paralegal fits: what you may and may not do, interviewing a client, opening a file, keeping time and billing, and a calendar that never misses a deadline.',
    learn: ['Say what a paralegal may do, and what is the practice of law', 'Interview a new client and open a file, with a conflict check', 'Record time in tenths of an hour and read a client’s bill', 'Count a deadline under court rules and calendar it with reminders'],
    world: 'Missed deadlines are a leading cause of malpractice claims. The paralegal who keeps the file, the time and the calendar in order is the one a firm cannot do without.',
    outline: ['What a paralegal may and may not do', 'The client interview and opening a file', 'Timekeeping and billing: the tenth of an hour', 'The calendar: counting days and never missing one'],
  },
  {
    id: 'para202', code: 'PARA 202', title: 'Legal Technology & E-Discovery', level: 'intermediate', room: 'szeto', needs: ['para201'],
    blurb: 'The software a law office runs on, and the electronic evidence in every modern lawsuit: document systems and e-filing, preserving email and phone data, reviewing it for privilege, and producing it.',
    learn: ['Manage documents, templates and electronic court filing', 'Send a litigation hold before electronic evidence is lost', 'Review documents for relevance and privilege, and keep a privilege log', 'Number and produce documents, and check any AI tool’s work'],
    world: 'Most evidence today is email, texts and files. Firms pay well for people who can handle it, and courts punish those who lose it or trust a machine without checking.',
    outline: ['The office’s software: documents, forms and e-filing', 'Electronic evidence: saving it before it is lost', 'Document review: relevance, privilege and the log', 'Producing documents, security, and checking AI'],
  },
  {
    id: 'para301', code: 'PARA 301', title: 'Civil Litigation & Trial Preparation', level: 'advanced', room: 'szeto', needs: ['law301', 'para202'],
    blurb: 'Run a lawsuit’s file the way a litigation paralegal does: investigate the facts, draft pleadings and discovery from forms, manage what comes back, summarize depositions, and build the trial notebook.',
    learn: ['Gather records and build a fact chronology of a case', 'Draft a complaint, a summons and discovery requests from forms', 'Organize discovery answers and summarize a deposition', 'Assemble exhibits, a witness list and a trial notebook'],
    world: 'In a litigation firm the paralegal knows the file best: the facts, the documents, the dates. This class is the job, start to finish, on one case carried all the way to trial.',
    outline: ['Investigating the case: facts, records, the chronology', 'Drafting pleadings and discovery from forms', 'Managing discovery and summarizing depositions', 'Trial preparation: exhibits, witnesses, the notebook'],
  },
];

// All three begin with LAW 101 in the Moot Court, so the courthouse is the
// hall each is sent to. Legal Studies is the ten LAW classes of a pre-law
// bachelor's. Paralegal Studies is its own three on the law's foundations,
// with Evidence (LAW 303) for the courtroom and the three fields a paralegal
// most often works in besides lawsuits: real estate (LAW 302), companies
// (LAW 401), and families and estates (LAW 403). The J.D. is held to thirteen: the ten, then Business
// Associations, Trial Advocacy and the bar course — LAW 403, the elective most
// law students add, is the one left out. A minor is five classes that can be
// taken on their own: each one's classes-to-take-first are in the minor too.
// The J.D.'s is its courtroom road, from the first class to a trial.
export const MAJORS = [
  { id: 'legalstudies', name: 'Legal Studies (Pre-Law)', hallId: 'courthouse', open: true,
    about: 'How the law works and how lawyers think — research, writing and the core subjects of American law — the classic preparation for law school.',
    likes: ['justice', 'why', 'words'],
    degree: ['law101', 'law102', 'law201', 'law202', 'law203', 'law204', 'law301', 'law302', 'law303', 'law304'],
    minor: ['law101', 'law102', 'law201', 'law203', 'law204'],
    careers: ['Compliance analyst', 'Contract administrator', 'Court clerk', 'Legislative aide', 'Claims adjuster'] },
  { id: 'paralegal', name: 'Paralegal Studies', hallId: 'courthouse', open: true,
    about: 'The skilled work behind every lawyer — research, drafting, deadlines, e-discovery and running a case file — and a legal career with no law school needed.',
    likes: ['justice', 'words', 'people'],
    degree: ['law101', 'law102', 'para201', 'law203', 'law204', 'law301', 'para202', 'law302', 'law304', 'law303', 'para301', 'law401', 'law403'],
    minor: ['law101', 'law102', 'para201', 'para202', 'law301'],
    careers: ['Litigation paralegal', 'Corporate paralegal', 'Probate & family law paralegal', 'E-discovery specialist', 'Legal assistant'] },
  { id: 'jd', name: 'Law — Juris Doctor (J.D.)', hallId: 'courthouse', open: true, kind: 'professional',
    about: 'The lawyer’s own degree, earned after a bachelor’s in the real world — the bar exam’s core subjects, legal ethics, and trying a case in the moot court.',
    likes: ['justice', 'words', 'perform', 'lead'],
    degree: ['law101', 'law102', 'law201', 'law202', 'law203', 'law204', 'law301', 'law302', 'law303', 'law304', 'law401', 'law402', 'law404'],
    minor: ['law101', 'law102', 'law301', 'law303', 'law402'],
    careers: ['Attorney', 'Prosecutor', 'Public defender', 'In-house counsel', 'Judicial law clerk'] },
];

// The roads to the law's licensed work, as they are in the United States: the
// counselor shows them to anyone who asks. Each state admits its own lawyers
// and picks its own judges, so every road says where to check your state.
export const PATHS = [
  { id: 'lawyer', title: 'How to become a lawyer', steps: [
    'Earn a bachelor’s degree. Any major will do: law schools ask for no particular one, and they weigh your grades heavily.',
    'Take the LSAT, scored 120 to 180 (many schools also accept the GRE), and apply through LSAC with transcripts, letters and a personal statement.',
    'Earn a Juris Doctor (J.D.) at a law school accredited by the American Bar Association: three years full time, about four part time.',
    'Pass the MPRE, a two-hour, 60-question exam on legal ethics, usually taken during law school. Nearly every state requires it and sets its own passing score.',
    'Pass the bar exam where you will practice. Most states use the Uniform Bar Exam (UBE), now moving to NextGen; some write their own. Check your state.',
    'Pass the character and fitness review: examiners check your record, debts and honesty. Disclose everything; hiding a problem is worse than having one.',
    'Take the lawyer’s oath and be admitted to that state’s bar. Your license covers that state; practicing in another takes a further admission.',
    'Keep the license: pay bar dues and, in most states, complete continuing legal education (CLE) every one to three years, with ethics hours.',
  ] },
  { id: 'paralegal', title: 'How to become a paralegal', steps: [
    'Study paralegal work after high school: a two-year associate degree, a bachelor’s, or, if you already hold a degree, a certificate of a year or less.',
    'Choose a program approved by the American Bar Association if you can. Approval is not required, but many employers look for it.',
    'Learn the core skills: legal research and writing, civil litigation, contracts, torts, ethics, and the software a law office runs on.',
    'Complete an internship in a law firm, a court or a legal aid office. It turns coursework into experience, and it is how many first jobs are found.',
    'Know the limits: you work under a lawyer’s supervision and may not give legal advice, set fees or represent a client in court.',
    'Consider a national credential such as NALA’s Certified Paralegal (CP) exam or NFPA’s PCCE or PACE. They are voluntary: no state requires a license for the job.',
    'Check your state: California sets education and continuing-education rules for paralegals, and a few states license paraprofessionals for limited work.',
    'Pick a specialty as you gain experience (litigation, real estate, probate, corporate, immigration), and keep learning: a certified paralegal must, to renew.',
  ] },
  { id: 'judge', title: 'How to become a judge', steps: [
    'Become a lawyer first: nearly every judgeship above the smallest local courts requires a law license.',
    'Practice for years and earn a name for skill and fairness. Many states require five to ten years as a lawyer before you may sit on a trial court.',
    'Learn how your state picks its judges: election by the voters, appointment by the governor, or a merit commission followed by a retention vote.',
    'Many judges start lower — as a magistrate, an administrative law judge or a part-time municipal judge — and move up from there.',
    'Federal judges are nominated by the President and confirmed by the Senate. District, appeals and Supreme Court judges then serve for life.',
    'New judges go to judicial school: the National Judicial College teaches state judges, and the Federal Judicial Center federal ones.',
    'On the bench you follow a code of judicial conduct: stay impartial, step aside from any case you have a stake in, and give up practicing law.',
  ] },
];
