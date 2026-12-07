// LAW 304 — Professional Responsibility. Professor Harlan Benally, the Judge’s
// Chambers in the Gavelrock Courthouse (stations: 0 the demonstration table,
// 1 the judge’s desk; Noor the third-year student). The rules lawyers live by,
// as the ABA Model Rules write them and most states adapt them: who decides
// what and how fees work, confidentiality against the attorney–client
// privilege, conflicts of interest (current and former clients), and candor to
// the court, client money, discipline and who may practice law. Where a state
// differs the lesson says to check. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'law304-1',
    title: 'Lawyer and client: who decides what, and fees',
    minutes: 13,
    goals: [
      'Say which choices belong to the client and which to the lawyer',
      'Name the three basic duties a lawyer owes every client',
      'Check a fee agreement and work out what a client takes home',
    ],
    steps: [
      {
        say: 'Welcome to my chambers, and to LAW 304. I’m Professor Benally. I sat on the bench for eighteen years, and I watched lawyers do this well and badly.',
        board: {
          title: 'LAW 304 · Lesson 1: Lawyer and Client',
          lines: [
            'Who decides: the client sets the goal, the lawyer the means',
            'Three duties: competence, diligence, communication',
            'Fees: reasonable, explained, and sometimes in writing',
          ],
        },
      },
      { say: 'Every state licenses its own lawyers and writes its own rules of conduct. Nearly all start from the Model Rules of the American Bar Association.' },
      { say: 'The Model Rules are a model, not law. A state’s highest court adopts its own version, with changes. A lawyer who breaks it can be disciplined.' },
      {
        say: 'Start with what every client is owed. Three rules do most of the work.',
        board: {
          title: 'Three basic duties',
          lines: [
            'Rule 1.1 Competence: knowledge, skill, preparation',
            'Rule 1.3 Diligence: act with reasonable promptness',
            'Rule 1.4 Communication: keep the client informed',
            'Explain enough that the client can make real decisions',
            'Answer the client’s reasonable requests for information',
          ],
        },
      },
      { say: 'Competence does not mean knowing everything. A lawyer may learn a new area, or bring in a lawyer who already knows it. What she may not do is guess.' },
      {
        check: {
          ask: 'A lawyer who writes wills takes on an immigration case. What does Rule 1.1 say?',
          replies: [
            'Never: lawyers may work only in their specialty',
            'She may, if she gets up to speed or brings in a lawyer who knows the field',
            'She may, because a license covers every area of law',
            'She may, if she tells the client she is no expert and charges less',
          ],
          right: 1,
          why: 'Competence is about the work actually done. A new field is fine if she studies it or associates with someone who knows it. A license, or a lower fee, is not a substitute.',
        },
      },
      {
        say: 'Now the big question of the relationship: who decides what? Rule 1.2 draws the line.',
        board: {
          title: 'Who decides? (Rule 1.2)',
          lines: [
            'CLIENT: the goals of the case',
            'CLIENT: whether to settle',
            'CLIENT, in a criminal case: plea, jury, testifying',
            'LAWYER: the means and tactics, after consulting',
            'Neither may aim at a crime or fraud',
          ],
        },
      },
      { say: 'The case is the client’s life, so the client sets the goal. But the lawyer is the expert in tactics: which motion, which witness, which argument.' },
      {
        lab: {
          title: 'Sorting the cards: client or lawyer?',
          at: 0,
          intro: 'Come to the demonstration table. Noor has dealt out four cards, each a decision in a case. Sort them: who decides?',
          steps: [
            {
              do: 'Turn the first card',
              ask: 'A civil client is offered $40,000 to settle. Her lawyer thinks it is low. Who decides?',
              replies: ['The client', 'The lawyer', 'The judge'],
              right: 0,
              why: 'Settlement is the client’s call. The lawyer must give honest advice, including that she thinks it is low, then do what the client decides.',
            },
            {
              do: 'Turn the second card',
              ask: 'Which of two witnesses to call first at trial. Who decides, after talking it over?',
              replies: ['The lawyer', 'The client, alone', 'The opposing lawyer'],
              right: 0,
              why: 'The order of witnesses is tactics. The lawyer decides, after consulting the client where reasonable.',
            },
            {
              do: 'Turn the third card',
              ask: 'In a criminal case, whether the defendant takes the stand. Who decides?',
              replies: ['The client', 'The lawyer', 'The prosecutor'],
              right: 0,
              why: 'The decision to testify belongs to the defendant, as do the plea and whether to have a jury. The lawyer advises, strongly if need be, and then follows.',
            },
            {
              do: 'Turn the fourth card',
              see: 'It reads: “Just file anything. I don’t care about the law, make them suffer.” She may not. Claims need a basis in law and fact, and she may not help a crime or fraud. The client picks the goal, within the law.',
            },
          ],
          record: 'In your own words: why does the client set the goal while the lawyer picks the tactics?',
          after: 'A good lawyer holds both lines: she gives her real opinion, then respects the client’s choice.',
        },
      },
      { say: 'Communication matters most at one moment. A lawyer must promptly tell the client about any settlement offer, even one she thinks is hopeless.' },
      {
        say: 'Now fees, in Rule 1.5.',
        board: {
          title: 'Fees (Rule 1.5)',
          lines: [
            'Never unreasonable: time, difficulty, skill, local rates',
            'Tell the client the basis, preferably in writing',
            'Contingent fee: in writing, signed by the client',
            'Never contingent in a criminal defense',
            'Nor on winning a divorce or on alimony or support',
          ],
        },
      },
      { say: 'Fees come three ways. Hourly: a rate times the time. Flat: one price for the job. Contingent: a percentage of what is won, and nothing if she loses.' },
      { say: 'A contingent fee is common in injury cases, often around a third. The agreement must say the percentage and whether expenses come out before or after.' },
      {
        check: {
          ask: 'A divorce lawyer says: “I’ll take 20% of whatever alimony you win.” Under the Model Rules, is that allowed?',
          replies: [
            'Yes, if the client signs it',
            'Yes, if the percentage is reasonable',
            'No, a fee contingent on alimony or support is banned',
            'Yes, but only for the first year',
          ],
          right: 2,
          why: 'Rule 1.5(d) bars a fee contingent on getting a divorce or on the amount of alimony or support. Signing does not cure it.',
        },
      },
      {
        solve: {
          title: 'What does the client take home?',
          prompt: 'A signed agreement gives the lawyer one-third of the recovery, calculated first, with expenses deducted from the client’s share after. A case settles for $90,000. Expenses were $3,000. How much does the client receive?',
          answer: 57000,
          tolerance: 0.5,
          unit: 'dollars',
          accept: ['$57,000', '57000.00'],
          hints: [
            'The fee comes off the whole $90,000 first. One-third of $90,000 is the fee.',
            'Fee $30,000. Subtract the fee, then the expenses, from $90,000.',
          ],
          solution: 'Fee: one-third of $90,000 = $30,000. Client’s share before expenses: $60,000. Subtract expenses of $3,000: $57,000. Had the agreement taken expenses out first, the fee would be $29,000 and the client would get $58,000. That is why the agreement must say which.',
          after: 'The same words in the agreement, a $1,000 difference. Lawyers owe the client that choice in writing.',
        },
      },
      { say: 'Last, the end. A client may fire a lawyer at any time, for any reason. The lawyer must hand back the file and refund any fee not yet earned.' },
      { say: 'She may have to withdraw if staying would break the rules, and in court she usually needs the judge’s leave. She can’t split fees with nonlawyers.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A friend’s lawyer accepted a settlement offer without asking her. In your own words, what went wrong?',
          look: ['client', 'decides', 'settle', 'communicate'],
          model: 'Whether to settle is the client’s decision. The lawyer has to tell the client about the offer, explain it and let her choose. Accepting without asking takes her decision away.',
        },
      },
      { say: 'Next time, the lawyer’s most famous duty: keeping the client’s secrets, and why that is not the same as privilege.' },
    ],
    recap: [
      'The client decides the goals: whether to settle, and in a criminal case the plea, a jury and testifying. The lawyer decides tactics, after consulting.',
      'Every lawyer owes competence, diligence and communication, and must pass on every settlement offer promptly.',
      'Fees must be reasonable and explained. A contingent fee is written and signed, and banned in criminal defense and on divorce or alimony results.',
      'A client may fire a lawyer any time; the lawyer returns the file and any unearned fee.',
    ],
    words: [
      { term: 'competence', means: 'the legal knowledge, skill and preparation a client’s matter needs (Rule 1.1)' },
      { term: 'diligence', means: 'acting on a client’s matter with reasonable promptness (Rule 1.3)' },
      { term: 'contingent fee', means: 'a fee that is a percentage of what the client wins, and nothing if the client loses' },
      { term: 'retainer', means: 'money paid up front to hire a lawyer; whether it is refundable depends on how it is written' },
      { term: 'informed decision', means: 'a choice the client makes after the lawyer has explained the options and risks' },
      { term: 'withdrawal', means: 'a lawyer’s ending of her work on a matter, sometimes allowed only with the court’s permission' },
    ],
    homework: {
      deed: 'Read your state’s Rule 1.5 and note its contingent-fee rule',
      how: 'Search “[your state] Rules of Professional Conduct 1.5”. Find the version on your state bar or court site. Write three lines: must a contingent fee be in writing, must the client sign, and are there any cases where it is banned.',
      link: 'https://www.americanbar.org/groups/professional_responsibility/publications/model_rules_of_professional_conduct/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'law304-2',
    title: 'Confidentiality and the attorney–client privilege',
    minutes: 13,
    goals: [
      'Tell the duty of confidentiality from the attorney–client privilege',
      'Say when a lawyer may reveal a client’s information',
      'Explain how a privilege is lost, and when it never applies',
    ],
    steps: [
      {
        say: 'Last time: who decides. Today, the thing clients fear most: that their lawyer will talk. Two rules guard it, and students mix them up.',
        board: {
          title: 'Lesson 2: Two Shields',
          lines: [
            'Confidentiality: the lawyer’s duty (Rule 1.6)',
            'Privilege: the client’s right in court',
            'They overlap, but they are not the same',
          ],
        },
      },
      { say: 'Picture a lawyer at lunch with a friend. She says, “I’m helping Dalton Bakery. It’s about to be sued.” She meant no harm. Did she break a rule?' },
      { say: 'She did. That is Rule 1.6, the duty of confidentiality. Learn it first.' },
      {
        say: 'Here is how far the duty reaches.',
        board: {
          title: 'Rule 1.6: the duty',
          lines: [
            'No revealing information relating to the representation',
            'Whatever its source: client, witness, a file',
            'Even if it is public record',
            'It lasts after the case ends, and after the client dies',
            'Unless: client consent, implied need, or an exception',
          ],
        },
      },
      { say: 'Implied need means ordinary work. She may share facts with staff, an expert she hires, or a court. Staff carry the same duty; she supervises them.' },
      { say: 'She must also guard against leaks: no talking about a case in an elevator, care with email, locked files and strong passwords.' },
      {
        check: {
          ask: 'A lawyer blogs about a win in a case fully public in court filings, naming the client without asking. Under the ABA’s reading, is that allowed?',
          replies: [
            'Yes, it is public record, so it is not confidential',
            'No, the duty covers it even when public; she needs consent',
            'Yes, once the case is over',
            'Yes, if the post praises the client',
          ],
          right: 1,
          why: 'Rule 1.6 covers all information relating to the representation, public or not. The way out is the client’s informed consent. Check your state’s version.',
        },
      },
      {
        say: 'The privilege is a different animal. It is a rule of evidence, and it works when someone tries to force testimony.',
        board: {
          title: 'Attorney–client privilege',
          lines: [
            'A communication between client and lawyer',
            'Made in confidence, to get legal advice',
            'The client holds it and decides whether to waive it',
            'It protects the talk, not the underlying facts',
            'Lost if the talk is shared with an outsider',
          ],
        },
      },
      { say: 'If you have taken Evidence, you know this outline already. Here is how it sits beside the duty.' },
      {
        say: 'Put them side by side. Copy this down.',
        board: {
          title: 'Duty versus privilege',
          lines: [
            'DUTY: an ethics rule, binds the lawyer',
            '  covers almost everything about the case',
            '  applies everywhere: lunch, court, the street',
            'PRIVILEGE: an evidence rule, held by the client',
            '  covers only confidential talk for legal advice',
          ],
        },
      },
      {
        check: {
          ask: 'A lawyer is subpoenaed to testify to what her client said in a private meeting about legal advice. What should she do?',
          replies: [
            'Answer, because a subpoena overrides every duty',
            'Answer if the client’s friend asks nicely',
            'Assert the privilege for the client, and answer only if the court orders it',
            'Refuse and say nothing more, whatever the court says',
          ],
          right: 2,
          why: 'She must assert the privilege for the client and let the court rule. If the court orders her to answer, she may obey. She doesn’t volunteer, and she doesn’t defy.',
        },
      },
      {
        lab: {
          title: 'Rule on the questions at the bench',
          at: 1,
          intro: 'Come to my desk. A subpoena has landed, and a lawyer is being asked four questions in court. Rule on each one with me.',
          steps: [
            {
              do: 'Read the first question',
              ask: 'Asked: “What did your client privately tell you about how the crash happened?” Privileged?',
              replies: ['Yes: a confidential talk for legal advice', 'No: crashes are public events', 'No: she is under oath'],
              right: 0,
              why: 'A private communication between client and lawyer, made to get legal advice. The privilege fits, and the client can block the answer.',
            },
            {
              do: 'Read the second question',
              ask: 'Asked: “Did your client’s car have a dent when you saw it?” Privileged?',
              replies: ['Yes, she learned it through the work', 'No: a fact she saw, not a client communication', 'Yes, Rule 1.6 makes it so'],
              right: 1,
              why: 'The privilege protects what the client said, not facts the lawyer saw herself. Rule 1.6 still covers it, but a court can order her to answer.',
            },
            {
              do: 'Read the third question',
              ask: 'The client brought a neighbor, only curious, to the meeting. Asked what was said. Privileged?',
              replies: ['Yes, the neighbor does not matter', 'Probably not: an outsider’s presence broke the confidence', 'Yes, but only half of it'],
              right: 1,
              why: 'The talk must be confidential. Someone who is not needed for the advice, and not part of the client’s side, usually destroys the privilege. Meet alone when you can.',
            },
            {
              do: 'Read the fourth question',
              see: 'The client asked how to hide his money so a court’s judgment can’t be collected. No privilege: advice sought to further a fraud is outside it, the crime-fraud exception. She must refuse.',
            },
          ],
          record: 'Write the three things a talk must have to be privileged.',
          after: 'Notice the rhythm: first the rule, then who holds it, then who else was in the room. Judges rule that way every day.',
        },
      },
      {
        say: 'Back to the duty. It has exceptions. A lawyer may reveal what she reasonably believes necessary to prevent harm.',
        board: {
          title: 'Rule 1.6(b): harm exceptions',
          lines: [
            'To prevent death or substantial bodily harm',
            'To stop a crime or fraud using her services',
            'To mitigate or fix such harm already done',
            'Only what is reasonably necessary',
          ],
        },
      },
      {
        say: 'And a few exceptions that protect the lawyer, or follow the law.',
        board: {
          title: 'Rule 1.6(b): other exceptions',
          lines: [
            'To get advice on following the ethics rules',
            'To defend herself if a client sues or the bar charges her',
            'To collect her fee',
            'To obey the law or a court order',
            'To check for conflicts when changing firms',
          ],
        },
      },
      { say: 'Note the word may. Under the ABA rule she may reveal, she isn’t forced. Some states require it to prevent a death. Check your state.' },
      {
        check: {
          ask: 'A client says he will disable the brakes on his ex’s car tonight. Under the ABA Model Rule, what may the lawyer do?',
          replies: [
            'Nothing: confidentiality is absolute',
            'Wait until the client agrees',
            'Reveal what is reasonably needed to prevent the death or substantial harm',
            'Tell reporters, so more people know',
          ],
          right: 2,
          why: 'Rule 1.6(b)(1) lets her reveal what she reasonably believes necessary to prevent reasonably certain death or substantial bodily harm. Only what is needed; urge the client first.',
        },
      },
      { say: 'One limit. A client who tells her about a crime he already committed is still protected. The exceptions look forward, or to fraud using her work.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Answer a client who asks about secrecy',
          kind: 'write',
          prompt: 'Your client’s brother is paying the fees and has asked you what the client told you. Write a short, plain-English reply to the client explaining that you will not share it with the brother unless the client agrees.',
          starter: 'Dear client,\n\n',
          tests: [
            { name: 'Mentions the brother', uses: 'brother', flags: 'i' },
            { name: 'Says it is confidential', uses: 'confiden', flags: 'i' },
            { name: 'Says the client must agree first', uses: 'consent|permission|agree|your (ok|okay|approval)|you (say|allow|tell me|want)', flags: 'i' },
            { name: 'Plain words, no “hereinafter”', lacks: 'hereinafter|aforesaid|wherein', flags: 'i' },
            { name: '40 to 110 words', words: [40, 110] },
          ],
          hints: [
            'Say plainly that what the client tells you stays with you, even from someone paying the bill.',
            'Add that the brother can only learn it if the client agrees. Then say what you will tell him, for example only that the case is moving.',
          ],
          solution: 'Dear client,\n\nYour brother is paying my fees, and he has asked what you told me. I won’t tell him. What you share with me is confidential, and that stays true even for the person who pays the bill. If you want him to know something, tell me and I will share exactly that. Until then, I will only say that your case is moving along.\n\nSincerely,\nYour lawyer',
          review: 'A good reply is warm and plain. It says the information is confidential, that paying the bill does not change that, and that sharing needs the client’s consent. It tells the client what the lawyer will say to the brother.',
          after: 'That letter protects the client from his own family. A lawyer also owes the payer no say in how she works.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how is the duty of confidentiality different from the attorney–client privilege?',
          look: ['duty', 'privilege', 'evidence', 'court', 'client'],
          model: 'Confidentiality is an ethics duty on the lawyer: she may not reveal almost anything about a case, anywhere. Privilege is an evidence rule that lets the client keep confidential legal advice talks out of court. The duty is broader; the privilege is stronger.',
        },
      },
      { say: 'Next, the question of loyalty: when a lawyer’s duties to two people, or to herself, collide.' },
    ],
    recap: [
      'Rule 1.6: a lawyer may not reveal information about the representation, from any source, even if public, without consent or an exception.',
      'The privilege is an evidence rule: a confidential talk for legal advice, held by the client, lost if an outsider is present or a fraud is planned.',
      'Facts are not privileged. What the lawyer saw is still confidential, but a court can order it disclosed.',
      'A lawyer may reveal to prevent death or substantial harm, to stop a fraud using her services, to defend herself or collect a fee, or to obey a court.',
    ],
    words: [
      { term: 'confidentiality', means: 'a lawyer’s duty not to reveal information about a client’s case (Rule 1.6)' },
      { term: 'privilege', means: 'the client’s right to keep confidential talks with a lawyer for legal advice out of evidence' },
      { term: 'waiver', means: 'giving up a privilege, on purpose or by sharing the talk with an outsider' },
      { term: 'informed consent', means: 'a client’s agreement after the lawyer explains the risks and alternatives' },
      { term: 'crime-fraud exception', means: 'no privilege for advice sought to carry out a crime or fraud' },
      { term: 'subpoena', means: 'a court order to testify or to hand over documents' },
    ],
    homework: {
      deed: 'Read your state’s Rule 1.6(b) and list its exceptions',
      how: 'Find your state’s Rule 1.6 on its bar or court site. Write down every exception it lists and note one place it differs from the ABA’s version, for example whether revealing to prevent a death is required or only allowed.',
      link: 'https://www.americanbar.org/groups/professional_responsibility/publications/model_rules_of_professional_conduct/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'law304-3',
    title: 'Conflicts of interest: current and former clients',
    minutes: 13,
    goals: [
      'Spot a conflict of interest between current clients',
      'Say whether informed consent can cure it',
      'Explain what a lawyer still owes a former client',
    ],
    steps: [
      {
        say: 'Last time: what a lawyer keeps secret. Today: whom she may serve at all. A client hires a lawyer for loyalty, and loyalty can’t be split.',
        board: {
          title: 'Lesson 3: Conflicts of Interest',
          lines: [
            'Current clients: Rule 1.7',
            'Former clients: Rule 1.9',
            'The whole firm: Rule 1.10',
            'A few special traps: Rule 1.8',
          ],
        },
      },
      { say: 'Here is a case. You work at Hale & Reyes. Mia hires the firm to sue Greg’s Diner over a lease. Next week, Greg asks the firm to do his tax return.' },
      { say: 'Would you take it? It feels harmless. Let’s see what the rule says.' },
      {
        say: 'Rule 1.7 says a conflict exists in two cases. Either one is enough.',
        board: {
          title: 'A current-client conflict',
          lines: [
            '1. Directly adverse: you act against a current client',
            '2. Or a significant risk your work will be materially',
            '   limited by duties to another client, a former client,',
            '   a third person, or your own interests',
          ],
        },
      },
      { say: 'Own interests means things like owning stock in the opponent, or a paycheck that rides on one client. Anything that tempts her to pull her punches.' },
      { say: 'So Greg is a current client the firm would be suing for Mia. That is directly adverse, even though the tax work is unrelated. It is a conflict.' },
      {
        say: 'A conflict isn’t always the end. Some can be cured, but only if all four of these are true.',
        board: {
          title: 'The cure: consent (Rule 1.7(b))',
          lines: [
            '1. She reasonably believes she can serve each client well',
            '2. The law does not forbid it',
            '3. Not one client against another in the same case',
            '4. Each client gives informed consent, confirmed in writing',
          ],
        },
      },
      { say: 'Informed consent means she explained the real risks and the alternatives. Confirmed in writing: a signed form, or her letter sent right after.' },
      {
        check: {
          ask: 'One firm represents the plaintiff and the defendant in the same lawsuit, and both clients agree. Is that allowed?',
          replies: [
            'Yes, with both clients’ informed consent in writing',
            'No, a lawyer cannot represent opposite sides of the same case',
            'Yes, if the fees are equal',
            'Yes, if the judge is told',
          ],
          right: 1,
          why: 'Rule 1.7(b)(3): consent cannot cure a claim by one client against another in the same case. No one lawyer can fight both sides.',
        },
      },
      {
        check: {
          ask: 'Mia signs a form that says only: “I consent to any conflict the firm may have.” Is that informed consent?',
          replies: [
            'Yes, she signed it',
            'Yes, because it covers everything',
            'No: she wasn’t told the actual risks and alternatives',
            'No, because consent can’t be written',
          ],
          right: 2,
          why: 'Informed means she knows what the conflict is and what could go wrong. A blanket form told her nothing. Some blanket consents may work for sophisticated clients, but this one would not.',
        },
      },
      {
        lab: {
          title: 'The new-matter sheet',
          at: 1,
          intro: 'Come to my desk. Noor has the firm’s new-matter sheet. Every firm runs a conflict check before it takes a case. Let’s run four.',
          steps: [
            {
              do: 'Check matter one',
              ask: 'The firm will sue Hartley Co. for Mia. Hartley Co. is a current client; the firm does its contracts. Conflict?',
              replies: ['Yes: directly adverse to a current client', 'No: the matters are unrelated', 'No: Hartley is not suing anyone'],
              right: 0,
              why: 'A lawyer may not act against a current client, even in an unrelated matter, without consent. Both clients would have to agree.',
            },
            {
              do: 'Check matter two',
              ask: 'Two friends want one lawyer to set up their partnership. Their interests mostly match. May she act for both?',
              replies: ['Never: two clients always conflict', 'Possibly, with informed consent from both in writing', 'Yes, with no warning needed'],
              right: 1,
              why: 'Joint work is common and often fine. But each friend must understand what happens if they later disagree, and what she can’t keep from the other.',
            },
            {
              do: 'Check matter three',
              ask: 'For Mia, she will argue a lease clause means X. For another client, in another court, she will argue it means not-X. Conflict?',
              replies: ['Always', 'Usually not: arguing both positions in different cases is not direct adversity', 'Yes, and it can’t be cured'],
              right: 1,
              why: 'The ABA says that is ordinarily not a conflict. It becomes one only if a win in one case would set a precedent that badly weakens the other client’s position.',
            },
            {
              do: 'Check matter four',
              see: 'A client offers 10% of his startup instead of a fee. Flag it under Rule 1.8(a), a business deal with a client: fair terms in writing, a warning to get independent advice, and the client’s signed consent.',
            },
          ],
          record: 'In your own words: why is suing a current client a conflict even in an unrelated case?',
          after: 'That check takes a firm minutes, and skipping it can cost a firm its client, its fee and sometimes its license.',
        },
      },
      {
        say: 'Now the people who used to be clients. Rule 1.9 keeps a lawyer loyal after the case is over.',
        board: {
          title: 'Former clients (Rule 1.9)',
          lines: [
            'No acting against a former client in the same matter',
            'Or a substantially related one, without written consent',
            'No using their secrets against them',
            'No revealing them either (Rule 1.6 lasts)',
          ],
        },
      },
      { say: 'Substantially related means the same deal or dispute, or old work that gave her secrets that would help against the old client now.' },
      {
        check: {
          ask: 'Years ago you defended Pat on a burglary charge. Now another client wants you to sue Pat over a car crash. May you?',
          replies: [
            'No, never act against a former client',
            'Only with Pat’s written consent',
            'Only in a different state',
            'Yes: the matters are unrelated, and you may not use Pat’s secrets',
          ],
          right: 3,
          why: 'The matters aren’t substantially related, so Rule 1.9(a) doesn’t bar it. You still can’t reveal or use what Pat told you in the burglary case.',
        },
      },
      { say: 'Two more ideas. Rule 1.10 imputes a conflict across the firm: one lawyer’s is usually every lawyer’s. Moving the work down the hall won’t fix it.' },
      { say: 'The Model Rule lets a firm screen a new hire’s old-client conflict in some cases. States differ on this, so check yours.' },
      { say: 'A firm also can’t cure a conflict by dropping the client it would sue, like a hot potato. Courts still treat him as a current client.' },
      {
        say: 'And Rule 1.8 lists traps that look small. Here are four.',
        board: {
          title: 'Rule 1.8: four traps',
          lines: [
            'Business deal with a client: fair, in writing, other counsel',
            'Substantial gifts from a client: never ask for one',
            'Sex with a client: banned, unless it began before the case',
            'Someone else pays: client consents, payer gets no control',
          ],
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Ask for consent, in plain words',
          kind: 'write',
          prompt: 'Your firm is suing Greg’s Diner for Mia and has been asked to do Greg’s taxes. Write the key paragraph of a note to Greg: name the conflict, one real risk, and say he may refuse and use another lawyer.',
          starter: 'Dear Greg,\n\n',
          tests: [
            { name: 'Names the conflict', uses: 'conflict', flags: 'i' },
            { name: 'Names a risk', uses: 'risk|might|could|may', flags: 'i' },
            { name: 'Asks for consent or agreement', uses: 'consent|agree|permission', flags: 'i' },
            { name: 'Says he may say no or go elsewhere', uses: 'another (lawyer|firm)|other (lawyer|firm)|different (lawyer|firm)|say no|decline|refuse|independent', flags: 'i' },
            { name: '50 to 140 words', words: [50, 140] },
          ],
          hints: [
            'Start with the plain fact: the firm is on the other side of Greg in Mia’s lease dispute.',
            'The risk: the firm might hold back for one of them, and cannot use what one client told it for the other. Then say he is free to say no.',
          ],
          solution: 'Dear Greg,\n\nOur firm already represents Mia in her lease dispute with your diner. If we also prepared your tax return, we would have a conflict of interest. The risk is that we might go easier on one of you, and we could not use what either of you told us for the other. You are free to say no and hire another lawyer, and it will not change how we treat you. If you agree, please sign below.\n\nSincerely,\nHale & Reyes',
          review: 'A good note says the conflict out loud, names an honest risk, offers the alternative and makes clear that no is fine. It is informed consent, not a form.',
          after: 'Plain words and a real choice. Some clients will say no, and the lawyer is better off for asking.',
        },
      },
      {
        explain: {
          ask: 'A friend says: “Once a case ends, a lawyer can do whatever she likes against that client.” What is wrong with that?',
          look: ['former', 'substantially related', 'secrets', 'consent'],
          model: 'A lawyer still owes a former client two things: she may not act against the client in the same or a substantially related matter without written consent, and she may never use or reveal the client’s secrets against them.',
        },
      },
      { say: 'Next time, the last lesson: what a lawyer owes the court, how a trust account works, and what the discipline process looks like.' },
    ],
    recap: [
      'A current-client conflict is direct adversity to another current client, or a significant risk that other duties or her own interests limit her work.',
      'Most conflicts can be cured by each affected client’s informed consent, confirmed in writing, but not when one client sues another in the same case.',
      'A former client is protected: no acting in the same or a substantially related matter without consent, and no use or revealing of their secrets.',
      'A conflict of one lawyer usually extends to the whole firm. Rule 1.8 adds traps: business deals, gifts, sex with clients and outside payers.',
    ],
    words: [
      { term: 'conflict of interest', means: 'a situation where a lawyer’s loyalty to one person is at risk because of another person or her own stake' },
      { term: 'directly adverse', means: 'acting against a client, such as suing them' },
      { term: 'informed consent', means: 'agreement after the lawyer has explained the risks and the alternatives' },
      { term: 'substantially related', means: 'the same transaction or dispute, or one where old confidences would help against the former client' },
      { term: 'imputation', means: 'treating one lawyer’s conflict as the whole firm’s (Rule 1.10)' },
      { term: 'screen', means: 'walling a lawyer off from a matter so she shares nothing and gets no part of the fee' },
    ],
    homework: {
      deed: 'Run a conflict check on three made-up matters',
      how: 'Invent three cases a small firm might get, one with a current client on the other side, one with a former client, one with the lawyer’s own money at stake. For each, write: is there a conflict, which rule, and can consent cure it. Half a page.',
      link: 'https://www.americanbar.org/groups/professional_responsibility/publications/model_rules_of_professional_conduct/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'law304-4',
    title: 'Candor to the court, client money and discipline',
    minutes: 14,
    goals: [
      'Say what a lawyer owes the court even against a client’s wishes',
      'Keep client money apart from her own and check a trust account',
      'Describe how lawyers are disciplined and who may practice law',
    ],
    steps: [
      {
        say: 'We finish with three things that end careers: lying to a court, mishandling client money, and practicing without a license.',
        board: {
          title: 'Lesson 4: Honesty, Money, Discipline',
          lines: [
            'Candor: what a lawyer owes the court (Rule 3.3)',
            'Client money: the trust account (Rule 1.15)',
            'Discipline: what happens when rules break',
            'Who may practice law (Rule 5.5)',
          ],
        },
      },
      { say: 'A lawyer fights for her client, but she is also an officer of the court. When those pull apart, the court wins. Even over confidentiality.' },
      {
        say: 'Here is the core of Rule 3.3. These duties bind her in every case.',
        board: {
          title: 'Rule 3.3: candor to the tribunal',
          lines: [
            'Never knowingly state a false fact or law',
            'Correct a false statement she made earlier',
            'Disclose binding adverse authority the other side missed',
            'Never offer evidence she knows is false',
            'If a witness lied, take reasonable remedial steps',
          ],
        },
      },
      { say: 'Adverse authority is a controlling case: binding there and directly against her. She must disclose it, then argue why it doesn’t decide this one.' },
      {
        check: {
          ask: 'While writing a brief, you find a decision from your state’s supreme court, squarely against you. The other side missed it. What do you do?',
          replies: [
            'Say nothing; the other side must find it',
            'Tell the court, and argue why it does not control or should be limited',
            'Cite only decisions from other states',
            'Drop the argument without telling the client',
          ],
          right: 1,
          why: 'A binding decision directly against you must be disclosed. Then you do your job: distinguish it, or argue for a narrow reading. Hiding it is misconduct.',
        },
      },
      { say: 'Perjury is the hard case. If a client lies on the stand and she knows it, she first urges him to correct it. If he won’t, she must act.' },
      { say: 'Remedial steps can include telling the court, even though that reveals confidential information. Rule 3.3 overrides Rule 1.6 until the case is over.' },
      { say: '“Knows” means actual knowledge, not suspicion. She may refuse evidence she reasonably believes false, but not a criminal defendant’s own testimony.' },
      { say: 'The Supreme Court agreed in Nix v. Whiteside in 1986: a lawyer who refuses to help a client lie on the stand does not violate his right to counsel.' },
      {
        check: {
          ask: 'At trial your client testifies to a date you know is false. It matters to the case, and he refuses to fix it. What do you do?',
          replies: [
            'Nothing, since the duty of confidentiality controls',
            'Quietly drop the case and say nothing',
            'Avoid mentioning the date again in closing',
            'Take reasonable remedial steps, telling the court if necessary',
          ],
          right: 3,
          why: 'Rule 3.3(a)(3) and (c): once she knows material evidence is false she must take reasonable remedial measures, which may mean disclosure. Quietly leaving does not fix what the court already heard.',
        },
      },
      {
        say: 'Now money. Rule 1.15 is the one that most often costs lawyers their licenses.',
        board: {
          title: 'Client funds (Rule 1.15)',
          lines: [
            'Hold them in a trust account, apart from her own money',
            'Never mix them (commingling) or use them (conversion)',
            'Advance fees stay in trust until they are earned',
            'Earned fees come out promptly',
            'Keep records five years (ABA); give a prompt accounting',
          ],
        },
      },
      { say: 'Small or short-term sums go in a pooled account called IOLTA, whose interest funds legal aid. Every state has one. A large sum gets its own account.' },
      { say: 'Monthly she does a three-way reconciliation. Three numbers must match: the bank’s balance, her trust checkbook, and the sum of the client ledgers.' },
      {
        lab: {
          title: 'The firm’s trust ledger',
          at: 0,
          intro: 'Come to the demonstration table. Noor has a firm’s trust ledger laid out. Let’s see what is allowed.',
          steps: [
            {
              do: 'Deposit a settlement',
              ask: 'A $20,000 settlement check arrives for client Ames. Where does it go?',
              replies: [
                'The trust account, all of it; fees come out once earned',
                'The firm’s operating account; pay Ames after',
                'Half to each, to save time',
              ],
              right: 0,
              why: 'The whole check goes into trust. Ames’s share is his money; the firm’s fee comes out once it is earned and not in dispute.',
            },
            {
              do: 'Cover the rent',
              ask: 'The firm’s rent is due and the operating account is short. May it borrow $2,000 from trust for a week and put it back?',
              replies: ['Yes, if it is repaid in a week', 'No: using client money is conversion, even if repaid', 'Yes, if no client notices'],
              right: 1,
              why: 'Client money is never a loan. Using it, even briefly and with every intention to repay, is the offense lawyers lose licenses for.',
            },
            {
              do: 'Meet a fee dispute',
              see: 'Ames says the fee is too high. The firm keeps the disputed part in the trust account and pays him the undisputed part at once. It stays there until the dispute is settled.',
            },
          ],
          record: 'In your own words: what is the difference between commingling and conversion?',
          after: 'Commingling is mixing; conversion is using. Both are violations, and the second is the one that ends careers.',
        },
      },
      {
        solve: {
          title: 'Reconcile the trust account',
          prompt: 'A trust account’s bank balance is $14,300. The client ledgers: Ames $8,000, Brook $4,500, Cole $1,200. How many dollars are in the account that no client’s ledger accounts for?',
          answer: 600,
          tolerance: 0.5,
          unit: 'dollars',
          accept: ['$600', '600.00'],
          hints: [
            'Add the three client ledgers first.',
            'The ledgers total $13,700. Subtract that from the bank’s balance.',
          ],
          solution: 'Ledgers: 8,000 + 4,500 + 1,200 = $13,700. Bank: $14,300. The extra $600 belongs to no client. If it is the firm’s earned fee, it was left in by mistake and must come out. If not, find the error.',
          after: 'Three numbers that should match, and a gap of $600 to explain. That is a reconciliation.',
        },
      },
      {
        say: 'Last piece: what happens when rules break. Each state’s highest court regulates its lawyers.',
        board: {
          title: 'Discipline',
          lines: [
            'A complaint, an investigation, a hearing',
            'Sanctions: admonition, reprimand, suspension, disbarment',
            'Rule 8.3: report another lawyer’s serious violation',
            'Separate from malpractice, a civil suit for damages',
          ],
        },
      },
      { say: 'Taking client money is the classic offense that ends a license. Dishonesty to a court and crimes of dishonesty come close behind it.' },
      {
        say: 'And who may practice law at all?',
        board: {
          title: 'Who may practice law (Rule 5.5)',
          lines: [
            'A license in each state where she practices',
            'Nonlawyers may not give legal advice or appear for others',
            'Paralegals work under a lawyer’s supervision (Rule 5.3)',
            'The lawyer answers for her staff',
            'Anyone may speak for himself in court',
          ],
        },
      },
      {
        check: {
          ask: 'A paralegal tells a friend exactly what to say to the judge and files her papers for $200, with no lawyer involved. What is that?',
          replies: [
            'Fine, because she has ten years’ experience',
            'Fine, because the friend agreed to pay',
            'Unauthorized practice of law; paralegals work under a lawyer',
            'Fine, if the friend signs the papers',
          ],
          right: 2,
          why: 'Giving legal advice and appearing for another person is practicing law. A paralegal may do real legal work only under a lawyer’s supervision, and the lawyer is responsible for it.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: why must a lawyer tell the court about her client’s lie, even though confidentiality is a duty?',
          look: ['officer of the court', 'candor', 'remedial', 'fraud'],
          model: 'A lawyer is an officer of the court as well as an advocate. A court can’t do justice on false evidence, so candor to the court overrides confidentiality when she knows material evidence is false and the client will not fix it.',
        },
      },
      { say: 'That is professional responsibility. The rules are plain, and the hard part is living by them when it costs you. Well done.' },
    ],
    recap: [
      'A lawyer may never knowingly offer false evidence, must disclose binding adverse authority, and must act if a client lies, even if it tells secrets.',
      'Client money goes in a trust account, apart from the lawyer’s own. Mixing it is commingling and using it is conversion. Reconcile monthly.',
      'Each state’s highest court disciplines lawyers, from admonition to disbarment, and a lawyer must report another’s serious violation.',
      'Only licensed lawyers may practice law. Paralegals work under a lawyer’s supervision, and she answers for them.',
    ],
    words: [
      { term: 'candor', means: 'the duty of honesty a lawyer owes a court (Rule 3.3)' },
      { term: 'adverse authority', means: 'a controlling decision or statute directly against the lawyer’s position' },
      { term: 'remedial measures', means: 'steps a lawyer takes to correct false evidence the court has heard' },
      { term: 'trust account', means: 'a bank account that holds client money, kept apart from the lawyer’s own' },
      { term: 'commingling', means: 'mixing a client’s money with the lawyer’s own' },
      { term: 'conversion', means: 'using a client’s money as if it were the lawyer’s own' },
      { term: 'IOLTA', means: 'a pooled trust account for small or short-term sums; its interest funds legal aid' },
      { term: 'disbarment', means: 'the loss of a lawyer’s license to practice' },
    ],
    homework: {
      deed: 'Read one real public lawyer-discipline order from your state',
      how: 'Search “[your state] attorney discipline orders”. Open one short public order and write four lines: what rule was broken, what the lawyer did, the sanction, and whether client money or candor to a court was involved.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'law304-5',
    title: 'Practice: reading a messy fact pattern for the rule',
    minutes: 13,
    goals: [
      'Run a four-question method on a messy set of facts',
      'Tell the client from the person who pays or calls',
      'Work out a refund of an advance fee, and relay an offer in writing',
    ],
    steps: [
      {
        say: 'Unit one taught you the rules. Unit two is practice. Real facts arrive messy, and your job is to find the rule inside them. I use four questions.',
        board: {
          title: 'LAW 304 · Lesson 5: The four questions',
          lines: [
            '1. Who is the client?',
            '2. Whose decision is it?',
            '3. Which duty is in play? Name the rule.',
            '4. What is the safest honest next step?',
          ],
        },
      },
      { say: 'Question one: who is the client? Not who is talking, and not who is paying. It is the person the lawyer agreed to represent.' },
      { say: 'Question two: whose decision? Goals, settling, a plea, testifying belong to the client. Tactics belong to the lawyer, after consulting.' },
      { say: 'Question three: which duty? Competence, diligence, communication, fees or secrets. If you cannot name the rule, you are guessing.' },
      { say: 'Question four: the safest honest next step. Usually it is small: a phone call to the client, or one clear sentence in a letter.' },
      {
        say: 'Here is a case. Run the questions with me.',
        board: {
          title: 'The Ortiz case',
          lines: [
            'Ortiz hires a lawyer to fight an eviction',
            'The landlord offers: drop the case if he moves in 60 days',
            'The lawyer thinks he can win outright',
            'She says nothing for two weeks, “waiting for a better time”',
          ],
        },
      },
      { say: 'Client: Ortiz. Decision: whether to accept is his. Duty: communication, Rule 1.4, and promptness, Rule 1.3. Next step: call him today.' },
      { say: 'Her view that he can win is advice to give him. It is not a reason to hold the offer back. Telling him the offer and her opinion is the job.' },
      {
        check: {
          ask: 'In the Ortiz case, what is the lawyer’s first mistake?',
          replies: [
            'She thought the case was winnable',
            'She did not promptly tell Ortiz about the offer',
            'She did not accept the offer for him',
            'She negotiated at all',
          ],
          right: 1,
          why: 'An offer must be passed on promptly, whatever the lawyer thinks of it. Thinking the case strong is fine. Deciding for him, or sitting on it, is not.',
        },
      },
      {
        say: 'Now the slips people make most often. Learn to catch them in your own work.',
        board: {
          title: 'Four common slips',
          lines: [
            'Treating the one who pays as the client',
            'Letting your opinion replace the client’s choice',
            'Leaving a client’s call or letter unanswered',
            'Fee terms in vague words: “about,” “usual,” “we’ll see”',
          ],
        },
      },
      { say: 'The first slip needs a closer look. A parent pays the bill for a grown son’s defense. The son is the client. Rule 1.8(f) sets the terms.' },
      { say: 'The son must agree to the arrangement. The payer may not direct the lawyer’s judgment. And the lawyer keeps the son’s secrets from the parent.' },
      {
        check: {
          ask: 'A mother pays her son’s lawyer and asks what he told her. May the lawyer tell her?',
          replies: [
            'Yes, she is paying the bill',
            'Yes, but only the bad news',
            'No, the son is the client and his secrets stay his unless he agrees',
            'No, but she may tell the lawyer how to run the case',
          ],
          right: 2,
          why: 'The client owns the confidences, not the person who pays. Rule 1.8(f) lets a third party pay only if the client consents, the lawyer’s judgment stays free and the secrets stay protected.',
        },
      },
      {
        say: 'One more practice point: money. An advance fee belongs to the client until it is earned. If the client fires the lawyer, the unearned part comes back.',
        board: {
          title: 'Advance fees, in a line each',
          lines: [
            'Paid in advance: held in trust until earned',
            'Earned = hours worked × the agreed rate',
            'Fired or finished: refund what is not earned',
            'Keep time records, so you can prove the number',
          ],
        },
      },
      {
        solve: {
          title: 'The refund after a firing',
          prompt: 'A client paid a $3,000 advance fee against $250 an hour, then fired the lawyer. The lawyer had worked 8.5 hours. How many dollars must she refund?',
          answer: 875,
          tolerance: 0.5,
          unit: 'dollars',
          accept: ['$875', '875.00'],
          hints: [
            'First work out what she earned: hours times the hourly rate.',
            '8.5 hours at $250 is $2,125. Subtract that from the $3,000 she holds.',
          ],
          solution: 'Earned: 8.5 × $250 = $2,125. Held: $3,000. Refund: $3,000 − $2,125 = $875. The agreement may allow reasonable charges for work in progress, but unearned money is always returned.',
          after: 'Notice she had to keep time records to prove that number. A lawyer without records cannot show what she earned.',
        },
      },
      {
        code: {
          title: 'Pass on the offer, in writing',
          kind: 'write',
          prompt: 'You are Ortiz’s lawyer. Write a short message to him: say an offer arrived, what it is, that the decision is his, and when you can talk it over.',
          starter: '',
          tests: [
            { name: 'Between 35 and 110 words', words: [35, 110] },
            { name: 'Says an offer arrived', uses: 'offer' },
            { name: 'Says it is his decision', uses: 'your (decision|choice)|up to you|you decide|you choose' },
            { name: 'Proposes a time or a call', uses: '(call|talk|meet|discuss)' },
            { name: 'Does not claim to have accepted for him', lacks: '\\bI (have )?(accepted|agreed)\\b' },
          ],
          hints: [
            'Open with the news: “The landlord has made an offer.” Then say plainly what it is.',
            'Say it is your decision, give your honest view in a sentence, and name a time to talk.',
          ],
          solution: 'Mr. Ortiz, the landlord’s lawyer sent an offer today. If you move out within 60 days, the landlord will drop the eviction case. This is your decision, not mine. I think we have a strong defense, and I will explain why. Can we talk by phone tomorrow at 10? Please call me sooner if you have questions.',
          review: 'Does it pass on the offer, state it plainly, leave the decision to the client, and set a time to talk?',
          after: 'Short, clear, his choice. That is a message no bar counsel would object to.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the four questions in your own words, then run them on a case from the news or your own life.',
          example: '1. Who is the client? 2. Whose decision? 3. Which rule? 4. Safest next step.',
        },
      },
      { say: 'Next time, the same drill for secrets: confidentiality, privilege and the exceptions, on harder facts.' },
    ],
    recap: [
      'Four questions open any fact pattern: who is the client, whose decision, which rule, and the safest honest next step.',
      'The client is the person the lawyer agreed to represent, not whoever pays or phones. A payer may not direct the lawyer’s judgment (Rule 1.8(f)).',
      'Every settlement offer goes to the client promptly, with the lawyer’s honest view, and the choice stays his.',
      'An advance fee is the client’s money until earned. Time records prove what was earned; the rest is refunded.',
    ],
    words: [
      { term: 'fact pattern', means: 'a short story of events, used to spot which rules apply' },
      { term: 'advance fee', means: 'money paid before the work is done; it stays the client’s until earned' },
      { term: 'third-party payer', means: 'someone other than the client who pays the lawyer’s bill' },
      { term: 'time records', means: 'the lawyer’s log of hours worked, kept to bill fairly and prove what was earned' },
      { term: 'remonstrate', means: 'to argue with a client against a course of action, as a lawyer sometimes must' },
    ],
    homework: {
      deed: 'Run the four questions on two real news stories about lawyers',
      how: '1. Find two news stories where a lawyer’s conduct is questioned. 2. For each, write the four questions and your answer in two lines apiece. 3. Mark where you needed a fact the story did not give. 4. Save both as one page of notes.',
      link: 'https://www.americanbar.org/groups/professional_responsibility/publications/model_rules_of_professional_conduct/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'law304-6',
    title: 'Practice: secrets, privilege and the exceptions',
    minutes: 13,
    goals: [
      'Test a fact against both shields: the duty and the privilege',
      'Pick out the facts that are privileged and the ones that are not',
      'Answer a caller without giving away a client’s secret',
    ],
    steps: [
      {
        say: 'Last lesson: the four questions. Today, secrets. Three tests, in order: the duty, then the exceptions, then privilege on its own track.',
        board: {
          title: 'LAW 304 · Lesson 6: Three tests, in order',
          lines: [
            'Test 1: duty (Rule 1.6). Almost always yes.',
            'Test 2: exception? Only a short list.',
            'Test 3: privilege? Only in court, only a private talk',
            'No exception? Silence, or consent from the client',
          ],
        },
      },
      { say: 'Start with the duty. If a fact relates to the work, assume it is covered. The question is never “is it secret?” but “is there a reason to speak?”' },
      {
        say: 'A client tells you that last year he padded his expense reports. The case is about something else. Run it with me.',
        board: {
          title: 'Case one: a past wrong',
          lines: [
            'Client confesses past padding of expense reports',
            'Duty: yes, it relates to the work',
            'Exception? No threat of future harm, no use of your services',
            'Answer: keep it. Advise him. Do not report him.',
          ],
        },
      },
      { say: 'A confession of a past wrong is exactly what the lawyer’s silence is for. Clients speak freely because they know it stays put.' },
      { say: 'The lawyer’s job with that confession is to advise: how to fix it, what the risks are. She does not report him, and she does not help hide it.' },
      {
        say: 'Case two changes one fact. The client says he will set fire to the building where his former partner lives, tonight.',
        board: {
          title: 'Case two: a threat',
          lines: [
            'Duty: yes',
            'Exception: to prevent death or serious bodily harm',
            'The Model Rule says “may” reveal, not “must”',
            'Reveal only what is reasonably necessary',
            'Some states say “must.” Check yours.',
          ],
        },
      },
      {
        check: {
          ask: 'A client says he will burn his ex-partner’s building tonight. People live there. Under the ABA Model Rule, what may the lawyer do?',
          replies: [
            'Nothing: the duty always wins',
            'Reveal only what is reasonably necessary to stop the harm',
            'Tell the whole story to the newspapers',
            'Wait until after the fire, then report',
          ],
          right: 1,
          why: 'Rule 1.6(b)(1) lets a lawyer reveal what she reasonably believes necessary to prevent death or serious bodily harm. Only that much. Many states make it mandatory.',
        },
      },
      { say: 'Now the privilege test, in court only. Three things must be true: a communication, between client and lawyer, in confidence, for legal advice.' },
      { say: 'The privilege protects the talk, not the facts under it. What your client knows is not hidden. What he told you about it can be.' },
      { say: 'A fact does not become secret because it was said to a lawyer. Ask a witness “what happened?” and she must answer, even if she also told her lawyer.' },
      {
        solve: {
          title: 'Count the privileged items',
          prompt: 'A. A client tells his lawyer privately about a contract problem to get advice. B. The signed contract, which the other side also holds. C. The client tells his lawyer the plan while his business partner, not a client, sits in. D. The lawyer’s private advice letter to the client. E. The date the client signed the contract. How many of A to E are privileged?',
          answer: 2,
          hints: [
            'Ask of each: is it a private talk between client and lawyer, for legal advice?',
            'B and E are facts and documents that existed anyway. C has an outsider in the room. That leaves A and D.',
          ],
          solution: 'A and D are confidential communications for legal advice, so two are privileged. B is a document that existed before and is held by the other side. E is a fact. C was shared with an outsider, so the confidence is likely lost.',
          after: 'Facts and old documents are not hidden by a lawyer’s touch. Only the private talk about them is.',
        },
      },
      {
        check: {
          ask: 'A client gives her lawyer a bank statement she already had. Is the statement privileged because the lawyer now holds it?',
          replies: [
            'Yes, anything a lawyer holds is privileged',
            'Yes, but only until trial',
            'No, handing over a pre-existing document does not make it privileged',
            'No, and the lawyer must return it at once',
          ],
          right: 2,
          why: 'A document that existed before is not privileged just because it moved to the lawyer. The duty of confidentiality still covers it, but a court can order it produced.',
        },
      },
      {
        say: 'One more exception to know cold. A lawyer may reveal what she needs to collect a fee or defend herself against a claim, and only that much.',
        board: {
          title: 'Other exceptions, in a line',
          lines: [
            'To get legal advice about her own duties',
            'To collect a fee or defend a claim against her',
            'To follow a court order or other law',
            'Always: only what is reasonably necessary',
          ],
        },
      },
      { say: 'Practice the quiet skill: saying nothing politely. A stranger calls. Your answer must neither confirm nor deny that a client has been in.' },
      {
        code: {
          title: 'Answer the caller',
          kind: 'write',
          prompt: 'A caller says she is a client’s sister and asks whether he came to see you. Write a two or three sentence reply that gives away nothing and offers to pass on a message.',
          starter: '',
          tests: [
            { name: 'Between 20 and 70 words', words: [20, 70] },
            { name: 'Between 2 and 3 sentences', sentences: [2, 3] },
            { name: 'Says you cannot discuss it', uses: '(cannot|can’t|can not|am not able|unable|not able)' },
            { name: 'Offers to pass on a message', uses: '(message|pass|leave)' },
            { name: 'Does not confirm a visit', lacks: '\\b(he came|he was here|he has been|yes)\\b' },
          ],
          hints: [
            'Say you cannot discuss who is or is not a client, without saying whether he is one.',
            'Then offer to take a name and number, in case he wants to call her back.',
          ],
          solution: 'I’m sorry, but I can’t discuss whether anyone is or isn’t a client of this office. If you’d like to leave your name and number, I’m happy to pass along a message. I can’t promise a reply.',
          review: 'Does it avoid confirming or denying, stay polite, and offer a message?',
          after: 'Neither yes nor no. Even “he was here” gives away something the client may not want known.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Why did the lawyer keep the confession of past padded expenses, but may reveal a plan to set a fire?',
          look: ['past', 'future', 'harm', 'exception'],
          model: 'Past wrongs are protected so clients can speak freely. A threat of death or serious harm is a narrow exception, and the lawyer may reveal only what is needed to prevent it.',
        },
      },
      { say: 'Next, conflicts. We will run a firm’s check on harder cases, including the one where a lawyer changes firms.' },
    ],
    recap: [
      'Test 1 is the duty: it covers nearly everything about the work. Test 2 asks whether a short list of exceptions applies.',
      'The privilege is a separate test, in court: a private talk between client and lawyer for legal advice. It protects the talk, not the facts.',
      'A past wrong stays secret. A threat of death or serious bodily harm lets a lawyer reveal only what is necessary, and some states require it.',
      'To a caller, say you cannot discuss clients, and do not even confirm one exists.',
    ],
    words: [
      { term: 'pre-existing document', means: 'a paper that existed before the lawyer saw it; handing it over does not make it privileged' },
      { term: 'waiver', means: 'giving up a privilege, for example by sharing the talk with an outsider' },
      { term: 'reasonably necessary', means: 'no more than needed to do the job the exception allows' },
      { term: 'neither confirm nor deny', means: 'a reply that does not even reveal whether someone is a client' },
      { term: 'ethics hotline', means: 'a bar-run line where a lawyer can ask about a duty without naming a client' },
    ],
    homework: {
      deed: 'Write a script for answering a stranger who asks about a client',
      how: '1. Write a three-line phone script that neither confirms nor denies. 2. Write a second version for an email. 3. Say the phone one aloud twice and time it. 4. Record it on your phone or save the text, to show.',
      link: 'https://www.americanbar.org/groups/professional_responsibility/publications/model_rules_of_professional_conduct/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'law304-7',
    title: 'Practice: running a conflict check, and curing it',
    minutes: 13,
    goals: [
      'Run a firm-wide conflict check on a new matter',
      'Decide whether a conflict is cured by consent, screening or neither',
      'Explain why dropping a client to sue her does not work',
    ],
    steps: [
      {
        say: 'In unit one you learned current and former clients. Today you run checks. A conflict check is a habit, and it has steps.',
        board: {
          title: 'LAW 304 · Lesson 7: The conflict check',
          lines: [
            '1. Names: client, other side, key people',
            '2. Search: current clients, former clients',
            '3. Name the conflict: direct, limited, former client',
            '4. Cure it? Consent, screen, or decline',
          ],
        },
      },
      { say: 'Firms keep a database of every client and every other side they have ever faced. Small offices keep a spreadsheet. Either way it must be kept current.' },
      { say: 'Step one is names. A check is only as good as the names put in. Add the other side, their owners, and anyone closely involved.' },
      { say: 'Step three uses what you know. Direct adversity is suing a client. Limited representation is a lawyer held back by another duty or her own interest.' },
      {
        say: 'Here is a harder case. It involves a lawyer who changes firms.',
        board: {
          title: 'The lateral lawyer',
          lines: [
            'Lena worked at Firm A for client Gray Foods, on a related matter',
            'She moves to Firm B, which sues Gray Foods for Mia',
            'Lena has Gray’s confidences in her head',
            'Rule 1.9 binds her. Rule 1.10 reaches all of Firm B.',
          ],
        },
      },
      { say: 'Rule 1.10 imputes one lawyer’s conflict to the whole firm. If Lena cannot take the case, nobody at Firm B can, unless a rule lifts it.' },
      { say: 'The lift is a screen. Under the Model Rules, a lateral lawyer’s conflict from her old firm may be cured by a screen. Other conflicts need consent.' },
      {
        say: 'A proper screen has parts. Miss one and it fails.',
        board: {
          title: 'A screen, Model Rule 1.10(a)(2)',
          lines: [
            'Lena is walled off from the matter, in time',
            'She gets no part of the fee from it',
            'Written notice goes to Gray Foods',
            'The files are locked, and the team is told in writing',
          ],
        },
      },
      {
        check: {
          ask: 'Under the Model Rules, what may cure a lateral lawyer’s former-client conflict for her new firm?',
          replies: [
            'A promise from Lena not to talk',
            'A timely screen, no fee share, and written notice to the former client',
            'Waiting six months',
            'Nothing: the firm must always decline',
          ],
          right: 1,
          why: 'Rule 1.10(a)(2) allows a screen with timely isolation, no share of the fee and written notice. A promise alone is not a screen. Some states do not allow screening, so check yours.',
        },
      },
      {
        lab: {
          title: 'Run four more matters through the check',
          at: 1,
          intro: 'Come to my desk. Noor has four new-matter sheets with a flag on each. Decide whether it is a conflict and what cures it.',
          steps: [
            {
              do: 'Read sheet one',
              ask: 'A firm’s lawyer is married to the opposing lawyer in the case. Conflict? What cures it?',
              replies: [
                'No conflict: marriage is private',
                'A personal-interest risk; the client may consent after full disclosure',
                'Always barred, with no cure',
              ],
              right: 1,
              why: 'A close family tie is a personal interest that may limit the work. The client must be told and may consent in writing if the lawyer reasonably believes she can still do the job.',
            },
            {
              do: 'Read sheet two',
              ask: 'A firm drops a small client, hoping to sue her for a bigger client. Allowed?',
              replies: [
                'Yes: she is now a former client',
                'No: dropping her “like a hot potato” does not erase the current-client conflict',
                'Yes, if the firm sends a letter first',
              ],
              right: 1,
              why: 'Courts treat the dropped client as still current, so suing her is directly adverse. The firm cannot change the rule by changing the label.',
            },
            {
              do: 'Read sheet three',
              ask: 'Two clients in one lawsuit want the same lawyer, but one plans to blame the other. Can consent cure it?',
              replies: [
                'Yes: both just sign a form',
                'No: one client claiming against another in the same case cannot be cured',
                'Yes, if the fee is cut',
              ],
              right: 1,
              why: 'Rule 1.7(b)(3) bars consent when the representation involves one client asserting a claim against another in the same proceeding.',
            },
            {
              do: 'Read sheet four',
              see: 'Two siblings want one lawyer for their parents’ estate plan. Each is told in writing that what one says is shared with the other. Joint clients keep no secrets from each other.',
            },
          ],
          record: 'In your own words: when does consent cure a conflict, and when can nothing cure it?',
          after: 'Four sheets, four different answers. Run the check every time, and the habit will catch the one that matters.',
        },
      },
      {
        say: 'Informed consent is not a signature on a form. The lawyer explains risks and options in plain words, and the client agrees in writing.',
        board: {
          title: 'Informed consent means',
          lines: [
            'The facts of the conflict, in plain words',
            'What could go wrong for this client',
            'What the alternatives are, including another lawyer',
            'Time to think, and a written “yes”',
          ],
        },
      },
      {
        check: {
          ask: 'A client signs a one-line form saying “I consent to any conflict.” Is that informed consent?',
          replies: [
            'Yes, a signature is all the rule needs',
            'No: it does not explain the actual conflict or its risks',
            'Yes, if a witness signs too',
            'No, because consent can never be given',
          ],
          right: 1,
          why: 'Informed consent needs the specific conflict and its risks explained. A blanket line signed in advance is rarely enough, and it can fail when the real conflict shows up.',
        },
      },
      { say: 'Get consent before the work starts. A conflict found halfway through is far harder to cure, and the client may already have been hurt.' },
      { say: 'Consent can be taken back. If a client withdraws it later, the lawyer may have to stop. Tell the client that at the start.' },
      {
        solve: {
          title: 'How many matters need consent?',
          prompt: 'A firm reviews five new matters. 1. Suing a current client in an unrelated case. 2. Two partners as joint clients. 3. Arguing one lease reading in two different courts. 4. A business deal with a client. 5. Suing a former client over the same lease the firm drafted for her. How many of the five need the affected client’s consent, or are barred without it?',
          answer: 4,
          hints: [
            'Go one at a time. Which are ordinarily not a conflict at all?',
            'Matter 3 is ordinarily not a conflict. The other four each need consent or are barred without it.',
          ],
          solution: '1 is directly adverse to a current client: consent needed. 2 is joint representation: consent needed. 3 is ordinarily no conflict. 4 is a Rule 1.8(a) business deal: written terms and consent. 5 is a former-client conflict under Rule 1.9 in the same matter: consent needed. Four.',
          after: 'One of five was fine. Knowing which one saves a firm from turning away good work.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: why does a firm that drops a client to sue her still have a conflict?',
          look: ['current', 'former', 'adverse', 'loyalty'],
          model: 'Dropping a client in order to sue her does not turn her into a former client. The law treats her as still current, so suing her is directly adverse, and the firm needs her consent, which she will not give.',
        },
      },
      { say: 'Unit three leaves the classroom. You will see how a firm handles intake, trust money and technology day to day.' },
    ],
    recap: [
      'A conflict check runs in steps: collect names, search clients past and present, name the conflict, then cure it or decline.',
      'Rule 1.10 spreads one lawyer’s conflict to the whole firm. A lateral’s former-client conflict may be cured by a proper screen where allowed.',
      'Consent must be informed and confirmed in writing. It cannot cure one client claiming against another in the same case.',
      'A “hot potato” drop does not turn a current client into a former one.',
    ],
    words: [
      { term: 'imputation', means: 'treating one lawyer’s conflict as every lawyer in the firm’s conflict (Rule 1.10)' },
      { term: 'screen', means: 'walling a lawyer off from a matter so her conflict does not spread' },
      { term: 'lateral lawyer', means: 'a lawyer who moves from one firm to another' },
      { term: 'joint representation', means: 'one lawyer acting for two clients in the same matter' },
      { term: 'hot potato', means: 'dropping a client to turn her into a former client, which courts do not allow' },
    ],
    homework: {
      deed: 'Build a conflict-check sheet and run three made-up matters',
      how: '1. Make a one-page sheet with spaces for client, other side, key people and result. 2. Invent a list of ten past clients. 3. Run three made-up new matters through it. 4. Mark each clear, consent, screen or decline, and keep the sheet.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'law304-8',
    title: 'Practice: trust-account math and candor under pressure',
    minutes: 14,
    goals: [
      'Reconcile a trust account with an outstanding check',
      'Find a shortfall and say what must happen next',
      'Choose the right response when a witness lies or authority cuts against you',
    ],
    steps: [
      {
        say: 'Two skills today, one with numbers and one with nerve. First the numbers, because a trust account is arithmetic that must always come out.',
        board: {
          title: 'LAW 304 · Lesson 8: Reconcile, then be candid',
          lines: [
            'Adjusted bank = bank balance − outstanding checks',
            'Check book must equal adjusted bank',
            'Client ledgers must add up to the same number',
            'Any difference is a problem to run down today',
          ],
        },
      },
      { say: 'The Model Rules want trust money kept apart from the lawyer’s own and carefully recorded. Every state adds its own rules; check yours.' },
      { say: 'First, an outstanding check is one the firm wrote and recorded that the bank has not yet paid. The bank’s balance is higher than the firm’s truth.' },
      { say: 'The opposite case is a deposit in transit: money the firm recorded that the bank has not yet credited. That one is added to the bank balance.' },
      {
        solve: {
          title: 'Find the adjusted bank balance',
          prompt: 'The bank statement shows $22,450. Two trust checks written this month, $1,200 and $700, have not cleared. There are no deposits in transit. What is the adjusted bank balance?',
          answer: 20550,
          tolerance: 0.5,
          unit: 'dollars',
          accept: ['$20,550', '20550.00'],
          hints: [
            'Add up the checks the bank has not yet paid.',
            '$1,200 + $700 = $1,900. Subtract that from the bank balance.',
          ],
          solution: 'Outstanding checks: $1,200 + $700 = $1,900. Adjusted bank balance: $22,450 − $1,900 = $20,550.',
          after: 'That is the number the other two must match. Now check the ledgers.',
        },
      },
      {
        say: 'Now the third leg. The client ledgers should add up to the adjusted bank balance.',
        board: {
          title: 'The ledgers this month',
          lines: [
            'Ames $9,000',
            'Brook $6,550',
            'Cole $5,800',
            'Adjusted bank balance: $20,550',
          ],
        },
      },
      {
        solve: {
          title: 'How far short is the account?',
          prompt: 'The ledgers are Ames $9,000, Brook $6,550 and Cole $5,800. The adjusted bank balance is $20,550. By how many dollars is the account short of what the firm owes its clients?',
          answer: 800,
          tolerance: 0.5,
          unit: 'dollars',
          accept: ['$800', '800.00'],
          hints: [
            'Add the three ledgers. That is what the firm says it owes.',
            'The ledgers total $21,350. Subtract the $20,550 actually in the account.',
          ],
          solution: 'Ledgers: 9,000 + 6,550 + 5,800 = $21,350. Account: $20,550. Short: $21,350 − $20,550 = $800. The firm owes clients $800 it does not have in trust.',
          after: 'An $800 shortfall is a serious finding. The next step is not to hope it fixes itself.',
        },
      },
      { say: 'Reconcile every month, in writing, and sign it (the ABA model says quarterly at least). Found in thirty days, a problem is a mistake.' },
      {
        say: 'Run it down today: a bad entry, a check posted to the wrong client, a fee taken too soon. If client money was used, the firm replaces it at once.',
        board: {
          title: 'Finding a shortfall',
          lines: [
            'Re-add each ledger. Typing slips are common.',
            'Match each deposit and payment to the bank record',
            'Look for a check posted to the wrong client',
            'Look for a fee taken before it was earned',
          ],
        },
      },
      { say: 'Say the cause is a fee taken a week early. Taking money that is not yet earned is a violation even when the client would have owed it anyway.' },
      {
        check: {
          ask: 'A reconciliation shows the account is $800 short. What should the lawyer do?',
          replies: [
            'Wait until next month to see if it corrects',
            'Run it down now, and restore any missing client money from the firm’s own funds',
            'Adjust the ledgers down to match the bank',
            'Tell the clients nothing and move on',
          ],
          right: 1,
          why: 'A shortfall is investigated at once. If client money was misused or misposted, the lawyer puts back what is missing right away. Changing the ledgers just to match hides the problem.',
        },
      },
      {
        say: 'Now the nerve. Rule 3.3 says what a lawyer owes a court, even against a client’s wishes. Run each case with the four questions.',
        board: {
          title: 'Rule 3.3 at a glance',
          lines: [
            'Never state a falsehood of fact or law to the court',
            'Correct a false statement you made earlier',
            'Disclose controlling adverse law the other side missed',
            'Never offer evidence you know is false',
            'Take remedial steps if false evidence went in',
          ],
        },
      },
      {
        check: {
          ask: 'A lawyer tells the judge a deadline was met, then learns it was missed by a day. What does Rule 3.3 require?',
          replies: [
            'Nothing, the judge did not notice',
            'Correct the statement to the court',
            'Blame the clerk',
            'Wait for the other side to raise it',
          ],
          right: 1,
          why: 'Rule 3.3(a)(1): a lawyer must correct a false statement of fact she has made to the court. Silence after learning the truth lets the falsehood stand.',
        },
      },
      {
        lab: {
          title: 'Three moments of candor',
          at: 0,
          intro: 'Come to the demonstration table. Noor has set three moments from a trial. Decide what the lawyer must do in each.',
          steps: [
            {
              do: 'Take the first moment',
              ask: 'Your own witness testifies to a date you know is false. Testimony is over. What now?',
              replies: [
                'Do nothing: the other side did not object',
                'Take reasonable remedial steps, starting with urging the witness to correct it',
                'Reveal the witness’s past crimes',
              ],
              right: 1,
              why: 'Rule 3.3(a)(3): the lawyer must take reasonable remedial measures. First she asks the witness to correct it; if that fails, telling the court may be necessary.',
            },
            {
              do: 'Take the second moment',
              ask: 'A controlling case from your own state’s highest court hurts you. The other side missed it. What now?',
              replies: [
                'Stay quiet: it is their job to find it',
                'Disclose it to the court, then argue why it does not control',
                'Mention it only if the judge asks',
              ],
              right: 1,
              why: 'Rule 3.3(a)(2): disclose directly adverse controlling authority in your jurisdiction that the other side has not cited. Then argue it away if you can.',
            },
            {
              do: 'Take the third moment',
              see: 'Your criminal client plans to testify to a story you know is false. You must urge him not to. If he insists, you may not present it. Many states differ on how.',
            },
          ],
          record: 'In your own words: what are the first steps when a lawyer’s own witness lies?',
          after: 'Candor to the court is a duty that outranks the client’s wishes. That is what keeps courts able to trust lawyers.',
        },
      },
      { say: 'Duty to the court is not disloyalty to the client. A lawyer who lets a lie stand ruins the client’s credibility, and her own, for good.' },
      { say: 'The duty lasts until the case is over, including appeals. The lawyer cannot say “the trial ended, so I am off the hook.”' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the three steps of a three-way reconciliation, and what you do if they do not match.',
          example: 'Bank minus outstanding checks, check book, ledgers; all three the same, or run it down.',
        },
      },
      { say: 'Unit three takes all this on the job: intake, month-end books, email and technology, and what to do when a lawyer slips.' },
    ],
    recap: [
      'Adjusted bank balance is the bank balance minus outstanding checks. The check book and the client ledgers must match it.',
      'A shortfall is run down the same day, and any missing client money is restored at once from the firm’s own funds.',
      'If a lawyer’s own witness lies, she takes reasonable remedial steps, starting with urging a correction. Adverse controlling authority is disclosed.',
      'The duty of candor lasts to the end of the proceeding.',
    ],
    words: [
      { term: 'adjusted bank balance', means: 'the bank’s balance less checks written but not yet paid' },
      { term: 'outstanding check', means: 'a check the firm recorded that the bank has not yet paid' },
      { term: 'shortfall', means: 'the amount by which the account holds less than the clients are owed' },
      { term: 'remedial measures', means: 'steps a lawyer takes to fix false evidence she offered' },
      { term: 'controlling authority', means: 'a law or ruling the court must follow in the case' },
    ],
    homework: {
      deed: 'Build and check a one-month trust ledger for three made-up clients',
      how: '1. In a spreadsheet, make a ledger page for three made-up clients with deposits and payments. 2. Add a bank balance and two outstanding checks. 3. Compute adjusted bank balance and the ledger total. 4. Check they match, and save it.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'law304-9',
    title: 'On the job: intake, the engagement letter, saying no',
    minutes: 14,
    goals: [
      'Say what a firm collects at intake and what it owes a person it turns away',
      'List what a good engagement letter holds',
      'Write a letter that declines a case without leaving the person stranded',
    ],
    steps: [
      {
        say: 'Unit three is the work as it is done today. Every case a firm takes starts the same way: a stranger with a problem. Here is one.',
        board: {
          title: 'LAW 304 · Lesson 9: A stranger walks in',
          lines: [
            'Ms. Park’s landlord kept her deposit',
            'She calls a small firm for help',
            'The firm must: listen, check, decide, then write',
            'Hired or not, she gets a letter',
          ],
        },
      },
      { say: 'The tools are plain. An intake form, the conflict database from last unit, a calendar for deadlines, and a template for letters.' },
      {
        say: 'The intake form gathers only what the firm needs to decide. Not the whole story, just enough.',
        board: {
          title: 'The intake form',
          lines: [
            'Her name, contact details, how she prefers to be reached',
            'The other side’s name, and anyone else involved',
            'What she wants, in one sentence',
            'Any date that matters: a deadline, a hearing',
            'How she found the firm',
          ],
        },
      },
      { say: 'Why only a little? The firm has not checked for conflicts yet. If it hears too much and then cannot act, it may be stuck holding her secrets.' },
      { say: 'Even then, a person who consults a lawyer about hiring her is a prospective client. Rule 1.18 protects what she says, hired or not.' },
      {
        check: {
          ask: 'A firm hears Ms. Park’s story, then declines her case. May a lawyer there use what she said against her later?',
          replies: [
            'Yes: she never became a client',
            'Yes, after thirty days',
            'No: a prospective client’s information is protected too',
            'No, but only for the first year',
          ],
          right: 2,
          why: 'Rule 1.18: a lawyer owes a prospective client confidentiality, and protection like a former client’s. Declining the case does not end that.',
        },
      },
      { say: 'Now saying no. A firm may decline for most lawful reasons, never for who the person is. How it says no matters most.' },
      {
        say: 'A good declining letter, called a non-engagement letter, does five things. Copy them down.',
        board: {
          title: 'The non-engagement letter',
          lines: [
            'Says plainly: we are not your lawyers in this matter',
            'Gives no legal advice on the merits',
            'Warns that deadlines may run, and to act quickly',
            'Suggests the bar’s referral service',
            'Thanks her, and keeps her secrets',
          ],
        },
      },
      { say: 'The deadline warning is the one that saves people. Every claim has a time limit, and someone unsure the firm is “handling it” can lose her case.' },
      { say: 'When the firm says yes, the next paper is the engagement letter. It is the contract, and it prevents most disputes before they start.' },
      {
        say: 'Here is what a good engagement letter holds.',
        board: {
          title: 'The engagement letter',
          lines: [
            'Who the client is, and who the firm is not acting for',
            'The scope: what the firm will and will not do',
            'The fee, the expenses, and how bills are sent',
            'Handling of money paid in advance',
            'How either side can end the work, and the file',
          ],
        },
      },
      { say: 'Scope matters most. A lawyer may take a limited job, such as one demand letter, if it is reasonable and the client agrees knowing what is left out.' },
      {
        check: {
          ask: 'Ms. Park wants help with a single demand letter, not a lawsuit. May the firm limit its job to that?',
          replies: [
            'No: a lawyer must take the whole matter',
            'Yes, if the limit is reasonable and she agrees after being told what is not covered',
            'Yes, with no need to tell her what is left out',
            'No, unless the court allows it',
          ],
          right: 1,
          why: 'Rule 1.2(c) allows limited scope if it is reasonable and the client gives informed consent. The letter should say what is outside the job, so she is not surprised.',
        },
      },
      {
        lab: {
          title: 'Read the clauses before the client signs',
          at: 1,
          intro: 'Come to my desk. Noor has four clauses from draft engagement letters. Mark each one: keep, fix or throw out.',
          steps: [
            {
              do: 'Read clause one',
              ask: 'The letter says “the firm is never liable for any mistake.” What should you do?',
              replies: ['Keep it: it protects the firm', 'Throw it out: a lawyer may not limit malpractice liability this way', 'Keep it, in smaller print'],
              right: 1,
              why: 'Rule 1.8(h) bars an agreement that prospectively limits a lawyer’s malpractice liability unless the client has independent counsel for it. A clause like this is a red flag.',
            },
            {
              do: 'Read clause two',
              ask: 'The letter says the advance payment is “non-refundable no matter what.” What now?',
              replies: ['Fix it: unearned money must be refundable, and many states ban the label', 'Keep it: the client signed', 'Keep it, if the sum is small'],
              right: 0,
              why: 'An advance fee is the client’s until earned. A flat fee must be reasonable, and many states treat “non-refundable” language with suspicion. Say what is earned when.',
            },
            {
              do: 'Read clause three',
              ask: 'The letter says: “You will get a monthly bill, and may ask to see your file at any time.” Keep it?',
              replies: ['Keep it: it is clear and fair', 'Throw it out: clients may not see files', 'Fix it: bills should be yearly'],
              right: 0,
              why: 'Clear billing and open access to the file serve the client and the rules on communication. This clause is a model.',
            },
            {
              do: 'Read clause four',
              see: 'The letter says: “The firm may share any client information with anyone it likes.” Throw it out. It guts Rule 1.6. A fair clause names who may see information, such as staff and vendors, and only to do the work.',
            },
          ],
          record: 'In your own words: which clause was the most dangerous and why?',
          after: 'Reading a contract with the rules in your head is half of professional responsibility.',
        },
      },
      {
        code: {
          title: 'Decline a case without leaving her stranded',
          kind: 'write',
          prompt: 'Write a short non-engagement letter to Ms. Park. Say the firm will not take her case, give no advice on the merits, warn about deadlines, and point to the bar’s referral service.',
          starter: '',
          tests: [
            { name: 'Between 55 and 140 words', words: [55, 140] },
            { name: 'Says the firm is not her lawyer in this matter', uses: '(not (be )?(your|representing)|will not (take|represent)|cannot (take|represent)|are not your)' },
            { name: 'Warns about deadlines', uses: '(deadline|time limit|statute of limitations|time to act)' },
            { name: 'Points to a referral service', uses: '(referral|bar association|bar’s)' },
            { name: 'Gives no merits advice', lacks: '(you will win|you should sue|you have a strong case|you will lose)' },
          ],
          hints: [
            'Start plainly: “We are not able to take your case.” Do not leave her unsure.',
            'Add a sentence on deadlines, then one on the bar’s lawyer-referral service, then thank her.',
          ],
          solution: 'Dear Ms. Park, thank you for contacting our office. We are not able to take your case, and we are not your lawyers in this matter. We cannot give you an opinion on the merits. Claims have strict deadlines, so please act quickly to speak with another lawyer. The state bar’s lawyer referral service can help you find one. We will keep what you told us confidential. Sincerely, the firm.',
          review: 'Is it plain that the firm is not representing her, free of merits advice, clear on deadlines, and does it point her to help?',
          after: 'Her deposit problem may still have a good answer. Your letter makes sure she goes looking for it.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: why does a firm send a letter even to a person it does not take as a client?',
          look: ['deadline', 'clear', 'not your lawyer', 'confidential'],
          model: 'A letter makes it plain she is not a client, so she does not wait on a firm that is not acting. It warns about deadlines and points her to help, and the firm still keeps what she shared private.',
        },
      },
      { say: 'Next, the other half of a firm’s paperwork: client money, month after month.' },
    ],
    recap: [
      'Intake gathers only what the firm needs to decide. The conflict check comes before the details.',
      'A prospective client is protected by Rule 1.18, even if she is never hired.',
      'A non-engagement letter says plainly the firm is not her lawyer, gives no merits advice, warns of deadlines and points to the bar’s referral service.',
      'An engagement letter names the client, the scope, the fee, the money handling and how the work ends. A limit on malpractice liability is a red flag.',
    ],
    words: [
      { term: 'intake', means: 'the first step in taking a new matter: facts gathered, then a conflict check' },
      { term: 'prospective client', means: 'someone who consults a lawyer about hiring her; Rule 1.18 protects her information' },
      { term: 'engagement letter', means: 'the written agreement that starts a client relationship: scope, fee and terms' },
      { term: 'non-engagement letter', means: 'a letter telling a person the firm will not take her matter' },
      { term: 'limited scope', means: 'a job that covers only part of a problem, agreed with the client in advance' },
      { term: 'statute of limitations', means: 'the time limit for filing a type of claim' },
    ],
    homework: {
      deed: 'Write a non-engagement letter and an engagement letter outline',
      how: '1. Invent a person with a problem. 2. Write a 100-word letter declining her case, with the deadline warning. 3. Outline an engagement letter with the five parts from the board. 4. Save both pages.',
      link: 'https://www.americanbar.org/groups/professional_responsibility/publications/model_rules_of_professional_conduct/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'law304-10',
    title: 'On the job: the trust account at month-end',
    minutes: 14,
    goals: [
      'Name the documents a trust-account month-end needs',
      'Keep a client ledger and total it correctly',
      'Tell a lawyer in a short memo whether the books match',
    ],
    steps: [
      {
        say: 'Meet Priya, the office manager of a two-lawyer firm. It is the last day of the month, and trust accounting is on her list. This is real work.',
        board: {
          title: 'LAW 304 · Lesson 10: Month-end trust books',
          lines: [
            'Priya keeps the books; the lawyers answer for them',
            'Four papers: bank statement, trust journal, ledgers, memo',
            'Three numbers must agree',
            'A lawyer reviews and signs',
          ],
        },
      },
      { say: 'Rule 5.3 makes the lawyers responsible for staff work. A firm can hand the bookkeeping to Priya, but it cannot hand over the responsibility.' },
      {
        say: 'Know each paper by name and job.',
        board: {
          title: 'The four papers',
          lines: [
            'Bank statement: what the bank says happened',
            'Trust journal: the firm’s own record of every deposit and check',
            'Client ledgers: one page a client, with a running balance',
            'Reconciliation memo: the three numbers, and the answer',
          ],
        },
      },
      { say: 'Most small sums sit in an IOLTA account, short for interest on lawyers’ trust accounts. Its interest goes to legal aid, not to the firm or the client.' },
      {
        say: 'Money moves in strict ways. Priya follows rules that look fussy, because each one stops a real mistake.',
        board: {
          title: 'Rules of the road',
          lines: [
            'Deposit client money in trust, on its own slip',
            'Pay out only against funds the bank has collected',
            'No cash withdrawals, no checks to “cash”',
            'Take the fee out only when earned, and tell the client',
            'Keep records five years after the matter ends (check yours)',
          ],
        },
      },
      { say: 'Why so strict? Because a trust account holds many clients’ money in one pool. A mistake on one client’s page can quietly use another’s.' },
      { say: 'The collected-funds rule bites. A check deposited today is not yet money. If the firm pays the client from it, it is paying with other clients’ money.' },
      {
        check: {
          ask: 'A settlement check is deposited Monday. The client wants her share Tuesday. The check has not cleared. What should the firm do?',
          replies: [
            'Pay her from the trust account anyway, and hope it clears',
            'Wait until the bank confirms the funds are collected',
            'Pay her from the firm’s operating account',
            'Pay half now and half later',
          ],
          right: 1,
          why: 'Until funds are collected, a payout may use other clients’ money. The firm waits for the bank to confirm. Asking the bank how long clearing takes is a good habit.',
        },
      },
      { say: 'The fee comes out last. Once it is earned and not disputed, the firm bills the client, moves the fee to its own account and notes it on the ledger.' },
      { say: 'Many states have the bank tell the state bar when a trust account is overdrawn. That is the bank’s duty, the firm’s problem. Know your state’s rule.' },
      {
        solve: {
          title: 'Keep a client’s ledger',
          prompt: 'Ames starts the month with $5,000 in trust. A $12,000 settlement is deposited. The firm takes a $4,000 fee. A $7,000 check is paid to Ames. What is Ames’s ledger balance?',
          answer: 6000,
          tolerance: 0.5,
          unit: 'dollars',
          accept: ['$6,000', '6000.00'],
          hints: [
            'A ledger is a running total. Add deposits, subtract everything paid out.',
            '$5,000 + $12,000 = $17,000. Then subtract $4,000 and $7,000.',
          ],
          solution: 'Start $5,000. Deposit +$12,000 = $17,000. Fee −$4,000 = $13,000. Check to Ames −$7,000 = $6,000. Ames still has $6,000 in trust.',
          after: 'Each client’s page works the same. The firm’s trust balance is only the sum of those pages.',
        },
      },
      {
        solve: {
          title: 'A second ledger with a court cost',
          prompt: 'Brook starts with $3,000. A $10,000 deposit comes in. The firm takes a $3,500 fee, pays Brook $5,000 and pays a $150 court filing fee for Brook. What is Brook’s balance?',
          answer: 4350,
          tolerance: 0.5,
          unit: 'dollars',
          accept: ['$4,350', '4350.00'],
          hints: [
            'Same method: start, add deposits, subtract every payment out.',
            '$3,000 + $10,000 = $13,000. Subtract $3,500, $5,000 and $150.',
          ],
          solution: '$3,000 + $10,000 = $13,000. Less fee $3,500 = $9,500. Less $5,000 to Brook = $4,500. Less $150 court fee = $4,350.',
          after: 'Small items like a filing fee belong on the ledger too. A ledger with gaps is a ledger that will not reconcile.',
        },
      },
      { say: 'Once the ledgers are right, Priya totals them and compares: bank, journal, ledgers. If they match, the books are in order.' },
      {
        say: 'Last step: tell the lawyer. Priya writes a short memo that a busy partner can read in thirty seconds.',
        board: {
          title: 'The reconciliation memo',
          lines: [
            'Date, and the period covered',
            'Adjusted bank balance, journal balance, ledger total',
            'Do they agree? If not, by how much',
            'Anything to run down, and who will do it',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence belongs in the month-end memo?',
          replies: [
            'Everything looks fine, I think.',
            'Bank, journal and ledgers agree at $20,550. No open items.',
            'The numbers are close enough.',
            'The partner can look it over when there is time.',
          ],
          right: 1,
          why: 'A memo gives the three figures and says plainly whether they agree. “Close enough” and “I think” are exactly the language a trust problem hides in.',
        },
      },
      {
        code: {
          title: 'Write the month-end memo',
          kind: 'write',
          prompt: 'Write Priya’s memo to the partner. Three sentences or more: the date, the bank, journal and ledger figures, whether they agree, and what is left to run down.',
          starter: '',
          tests: [
            { name: 'Between 30 and 100 words', words: [30, 100] },
            { name: 'At least 3 sentences', sentences: [3, 8] },
            { name: 'Names the bank and the ledgers', uses: 'bank' },
            { name: 'Mentions the ledgers', uses: 'ledger' },
            { name: 'Says whether they agree', uses: '(agree|match|differ|short|over)' },
          ],
          hints: [
            'Open with the date and the three figures, so the partner sees them at once.',
            'Then one sentence: “They agree,” or “they differ by $800.” End with who will run it down.',
          ],
          solution: 'June 30 trust reconciliation. The adjusted bank balance is $20,550, the trust journal shows $20,550, and the three client ledgers also total $20,550. All three agree. There are no open items. Next month’s review is set for July 31.',
          review: 'Does it give all three figures, say plainly whether they agree, and name anything left to do?',
          after: 'Thirty seconds to read, and the partner knows the money is safe.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'List the four trust papers and the one rule you think a new bookkeeper is most likely to break.',
          example: 'Statement, journal, ledgers, memo; paying out before the check clears.',
        },
      },
      { say: 'Next, a different risk: email and technology, where the most common ethics mistake today is a message sent to the wrong person.' },
    ],
    recap: [
      'A trust month-end uses four papers: the bank statement, the trust journal, each client’s ledger and a reconciliation memo.',
      'Pay out only against collected funds, never cash, and take fees only when earned. Keep records five years after a matter ends, or as your state says.',
      'A client ledger is a running total: deposits added, fees and payments subtracted.',
      'Lawyers answer for staff work (Rule 5.3). The memo tells the partner, in a few lines, whether the three numbers agree.',
    ],
    words: [
      { term: 'trust journal', means: 'the firm’s own chronological record of every deposit and payment in the trust account' },
      { term: 'client ledger', means: 'a page for one client showing money in, money out and the running balance' },
      { term: 'IOLTA', means: 'interest on lawyers’ trust accounts; the interest pays for legal aid' },
      { term: 'collected funds', means: 'money the bank has actually received, not just a deposited check' },
      { term: 'reconciliation memo', means: 'a short note saying whether bank, journal and ledgers agree' },
    ],
    homework: {
      deed: 'Do a mock month-end for a made-up firm and write the memo',
      how: '1. Invent three clients, with deposits, fees and payments. 2. Build the three ledgers in a spreadsheet. 3. Add a made-up bank balance and one outstanding check. 4. Write the three-sentence memo and save the sheet and memo.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'law304-11',
    title: 'On the job: email, devices and the wrong recipient',
    minutes: 14,
    goals: [
      'Name the three duties that apply to a lawyer’s technology',
      'Say what to do when a document arrives by mistake',
      'Check a tool before client information goes into it',
    ],
    steps: [
      {
        say: 'The commonest ethics error today is not dramatic. It is an email to the wrong person. Here is one.',
        board: {
          title: 'LAW 304 · Lesson 11: The wrong recipient',
          lines: [
            'An associate emails a draft strategy memo',
            'Autocomplete picks the other side’s lawyer',
            'Hours later, the other side has read it',
            'What now? And how to stop it happening',
          ],
        },
      },
      {
        say: 'Three duties cover a lawyer’s technology. You have met each in another setting.',
        board: {
          title: 'Three duties and technology',
          lines: [
            'Competence (1.1, comment 8): know the tools you use',
            'Confidence (1.6(c)): reasonable efforts to prevent leaks',
            'Supervision (5.3): staff and vendors, too',
          ],
        },
      },
      { say: 'Reasonable efforts is not perfection. She is judged on the steps she took, given how sensitive the facts were and what safeguards were within reach.' },
      {
        say: 'Now the safeguards. Most are free and cost seconds.',
        board: {
          title: 'Safeguards that work',
          lines: [
            'Read the “To” line before sending, every time',
            'Turn on a delay before sending, so a mistake can be undone',
            'Use a secure portal or encryption for sensitive files',
            'Two-factor sign-in, locked devices, screens kept private',
            'Be careful with public Wi-Fi',
          ],
        },
      },
      {
        check: {
          ask: 'Which safeguard would have stopped the associate’s wrong-recipient email?',
          replies: [
            'A longer password',
            'A send delay and a habit of reading the To line',
            'A bigger hard drive',
            'A locked screen saver',
          ],
          right: 1,
          why: 'A mistaken recipient is stopped by checking the address and by a short delay that lets you recall it. Passwords and locks protect against other risks.',
        },
      },
      { say: 'Now the other side of the same mistake. Suppose you are the lawyer who receives a privileged memo that was plainly not meant for you.' },
      {
        say: 'Rule 4.4(b) says what to do. It is short, and states differ on the details.',
        board: {
          title: 'Rule 4.4(b)',
          lines: [
            'You know, or should know, it was sent by mistake',
            'You must promptly tell the sender',
            'Model Rule says nothing more: it does not order you to return it',
            'Many states and courts add duties. Check yours.',
          ],
        },
      },
      { say: 'The safe practice is to stop reading as soon as you see it is not meant for you, tell the sender and wait for instructions.' },
      { say: 'In a court case there is a backstop. A party can ask for privileged material back, and a judge can order that sharing it waives nothing.' },
      {
        check: {
          ask: 'A lawyer opens an email and sees a memo marked “privileged, for our client only,” plainly meant for someone else. What is the best first step?',
          replies: [
            'Read it all, to be sure',
            'Forward it to her client',
            'Stop reading and tell the sender promptly',
            'Delete it and say nothing',
          ],
          right: 2,
          why: 'Rule 4.4(b) requires prompt notice to the sender. Stopping early limits harm and protects the lawyer’s own position. Deleting silently leaves the sender unaware.',
        },
      },
      { say: 'One new tool deserves its own rule. Before client information goes into an AI chatbot or any online service, ask what happens to it.' },
      {
        say: 'The ABA issued guidance on generative AI in 2024, Formal Opinion 512. Its message is practical.',
        board: {
          title: 'Before using an AI or cloud tool',
          lines: [
            'Where does the text go, and who can read it?',
            'Is it kept, or used to train the tool?',
            'Does the client need to agree first?',
            'Check every answer: tools invent cases that do not exist',
          ],
        },
      },
      { say: 'In 2023 a federal court in New York fined lawyers who filed a brief with cases a chatbot had made up. The lawyer, not the tool, signs the filing.' },
      {
        lab: {
          title: 'Four tools, four questions',
          at: 0,
          intro: 'Come to the demonstration table. Noor has four tool requests from a firm. Say whether to approve, and on what terms.',
          steps: [
            {
              do: 'Read request one',
              ask: 'A client wants to text case details to her lawyer’s personal phone. What is the best response?',
              replies: ['Never allow it', 'Allow it if she understands the risks, and move key documents to a secure channel', 'Allow it for everything, without comment'],
              right: 1,
              why: 'Clients choose how they communicate, but the lawyer must tell her the risks of an insecure channel and keep sensitive documents in a safer one.',
            },
            {
              do: 'Read request two',
              ask: 'The firm wants to move all files to a cloud storage vendor. What should it ask first?',
              replies: ['How cheap it is', 'Who can access the files, how they are protected and what the contract says', 'Whether it has a mobile app'],
              right: 1,
              why: 'Supervising a vendor means checking access, security and terms before client files move. The lawyer stays responsible for what the vendor does with them.',
            },
            {
              do: 'Read request three',
              ask: 'A lawyer wants to paste a client’s full contract and name into a free chatbot to summarize it. What is the right step?',
              replies: ['Go ahead: it is faster', 'Check the terms, strip identifying details or get consent first', 'Paste it, then delete the chat'],
              right: 1,
              why: 'Free tools may keep and reuse what is entered. A lawyer checks the terms, strips identifying detail where she can and gets consent where it is needed.',
            },
            {
              do: 'Read request four',
              see: 'A lawyer plans to review a client’s file at a café on public Wi-Fi. She can use her phone’s hotspot or a VPN, shield the screen and never leave the laptop. Small habits.',
            },
          ],
          record: 'In your own words: what question would you ask before trusting any new tool with client information?',
          after: 'The same four questions work for any new tool: who sees it, where does it go, what do the terms say, and has the client been told.',
        },
      },
      {
        code: {
          title: 'Tell the sender about the mistake',
          kind: 'write',
          prompt: 'A misdirected memo reached you. Write a short note to the sender: say it appears sent by mistake, that you stopped reading, and ask how they want you to handle it.',
          starter: '',
          tests: [
            { name: 'Between 30 and 90 words', words: [30, 90] },
            { name: 'Says it was sent by mistake', uses: '(mistake|in error|inadvertent|misdirected|not meant|wrong)' },
            { name: 'Says reading stopped', uses: '(stopped|did not read|have not read|haven’t read|no further|not read)' },
            { name: 'Asks how to proceed', uses: '(how you|please (advise|let me know|tell)|instruct|how would you like)' },
            { name: 'Does not quote the contents', lacks: '(strategy is|the memo says|according to the memo)' },
          ],
          hints: [
            'Open by telling them what happened, without describing what was in it.',
            'Say you stopped reading, and ask what they would like you to do with it.',
          ],
          solution: 'Hello Ms. Reyes, an email from your office arrived in my inbox this morning. It appears to have been sent to me by mistake, because it is marked privileged and addressed to your client. I stopped reading when I saw that, and I have not shared it. Please let me know how you would like me to handle it.',
          review: 'Is it prompt, free of any description of the contents, clear that reading stopped, and does it ask for instructions?',
          after: 'Four sentences, and you have done everything Rule 4.4(b) asks. Prompt and polite beats clever.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: what are the three duties that cover a lawyer’s technology?',
          look: ['competence', 'confidential', 'supervise', 'reasonable'],
          model: 'Competence means knowing the tools well enough to use them safely. Confidentiality means reasonable efforts to keep client information from leaking. Supervision means the lawyer answers for staff and vendors who handle it.',
        },
      },
      { say: 'One more on-the-job lesson remains: what a lawyer does when she herself is the one who made the mistake.' },
    ],
    recap: [
      'Three duties cover technology: competence with tools, reasonable efforts to prevent leaks (Rule 1.6(c)) and supervising staff and vendors (Rule 5.3).',
      'Cheap safeguards stop most errors: read the To line, delay sending, use secure channels, use two-factor sign-in.',
      'A lawyer who receives a document sent by mistake must promptly tell the sender (Rule 4.4(b)). Stop reading, and check your state for more.',
      'Before client facts go into any online or AI tool, ask who sees it, whether it is kept and whether the client should agree. Check every output.',
    ],
    words: [
      { term: 'inadvertent disclosure', means: 'sharing information by accident, such as emailing it to the wrong person' },
      { term: 'clawback', means: 'a request, often backed by a court order, to get back privileged material sent by mistake' },
      { term: 'two-factor sign-in', means: 'logging in with a password plus a second check, such as a code sent to a phone' },
      { term: 'vendor', means: 'an outside company that handles the firm’s data, such as cloud storage' },
      { term: 'technological competence', means: 'knowing enough about a tool’s benefits and risks to use it safely' },
    ],
    homework: {
      deed: 'Audit your own email and file habits against the safeguards board',
      how: '1. List the five safeguards from the board. 2. Check each against your own phone, laptop and email. 3. Turn on any that are off, such as a send delay or two-factor sign-in. 4. Write two lines on what you changed and keep a screenshot of one setting.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'law304-12',
    title: 'On the job: a lawyer’s own mistake, and a bar complaint',
    minutes: 14,
    goals: [
      'Put the steps after a lawyer’s own mistake in order',
      'Say why a lawyer must tell the client, and what else to do',
      'Write a plain letter that tells a client what went wrong',
    ],
    steps: [
      {
        say: 'Every lawyer makes mistakes. The law does not demand perfection. It demands what you do next. Here is a case.',
        board: {
          title: 'LAW 304 · Lesson 12: Your own mistake',
          lines: [
            'Dana, a lawyer, misses a filing deadline',
            'Her client’s case is dismissed',
            'She is the only one who knows why',
            'What does she owe the client, and what should she do?',
          ],
        },
      },
      { say: 'Dana is not a bad lawyer. Good lawyers miss deadlines. What most often turns a mistake into a disciplinary matter is covering it up.' },
      { say: 'The pull is to hide it, to fix it quietly or to hope the client never asks. Each of those makes the harm worse.' },
      {
        say: 'The steps after a mistake run in a clear order.',
        board: {
          title: 'After your own mistake',
          lines: [
            '1. Stop and assess what happened and what it cost',
            '2. Fix it if you can: ask the court to reopen or extend',
            '3. Tell the client promptly and plainly',
            '4. Tell your malpractice insurer, as the policy requires',
            '5. Consider whether the client needs other advice',
          ],
        },
      },
      {
        say: 'Step three matters most. Rule 1.4 means telling a client of a material mistake; the ABA says so directly (Formal Opinion 481).',
        board: {
          title: 'What the letter to the client holds',
          lines: [
            'What happened, in plain words',
            'What it means for her case',
            'What you are doing to fix it',
            'That she may want another lawyer’s advice',
            'An offer to talk, and an apology',
          ],
        },
      },
      { say: 'Do not blame the clerk, the calendar or the court. Excuses read as dodging, and they sound worse in a bar file than the mistake itself.' },
      { say: 'The client cannot make good choices about her case without knowing what happened to it. Silence takes the decision away from her.' },
      {
        check: {
          ask: 'Dana can ask the court to reopen the dismissed case. Does she still have to tell the client about the missed deadline?',
          replies: [
            'No, if she fixes it first',
            'No, if the client never asks',
            'Yes: a material mistake must be promptly disclosed, fixed or not',
            'Yes, but only after the court rules',
          ],
          right: 2,
          why: 'Rule 1.4 requires telling the client of a material error, and the client may want to weigh in on how to respond. A hoped-for fix does not remove that duty.',
        },
      },
      { say: 'Step four is practical. Many malpractice policies cover only claims reported promptly. Late notice can cost the lawyer her coverage.' },
      { say: 'Step five is the conflict. Dana now has a personal interest: protecting herself. That can limit how she advises the client, under Rule 1.7.' },
      { say: 'So she should tell the client that she may want to talk to another lawyer about the mistake. An honest lawyer says that out loud.' },
      {
        say: 'The same honesty applies when others are involved. Here is a line of cases you will meet.',
        board: {
          title: 'Rules that reach the whole firm',
          lines: [
            '5.1: partners must set up systems that follow the rules',
            '5.2: a junior lawyer is bound, even when told otherwise',
            '8.3: report another lawyer’s serious violation',
            '8.4(c): no dishonesty, fraud or deceit, ever',
          ],
        },
      },
      {
        lab: {
          title: 'Four office moments',
          at: 1,
          intro: 'Come to my desk. Noor has four moments from a law office. Decide what each lawyer should do.',
          steps: [
            {
              do: 'Read moment one',
              ask: 'A partner tells a junior lawyer to backdate a document that missed a deadline. What should she do?',
              replies: ['Do it: the partner is in charge', 'Refuse: backdating is dishonest, and she is bound by the rules herself', 'Do it, then tell the client'],
              right: 1,
              why: 'Rule 5.2: following a boss does not excuse a clear violation. Backdating is deceit under Rule 8.4(c), and each lawyer answers for her own conduct.',
            },
            {
              do: 'Read moment two',
              ask: 'A lawyer pads a bill with three hours she did not work. Which rule is the main problem?',
              replies: ['Rule 1.5: fees must be reasonable, and Rule 8.4(c): dishonesty', 'Rule 5.5', 'Rule 1.18'],
              right: 0,
              why: 'Billing for time not worked is an unreasonable fee and a deceit. Bar discipline for padded bills is common.',
            },
            {
              do: 'Read moment three',
              ask: 'Dana gets a letter from the state bar about a complaint, due in 30 days. What is the right move?',
              replies: ['Ignore it: the client is unhappy, not the bar', 'Answer on time, truthfully, and reveal only what is needed to respond', 'Ask the client to withdraw it'],
              right: 1,
              why: 'Rule 8.1(b) makes ignoring the bar’s request a violation of its own. A lawyer may reveal only what is reasonably necessary to defend herself, and often hires her own counsel.',
            },
            {
              do: 'Read moment four',
              see: 'A lawyer sees a colleague taking from a trust account. Rule 8.3 expects a report to the bar, unless the knowledge is protected by confidentiality. It is how the profession polices itself.',
            },
          ],
          record: 'In your own words: which of the four moments tempts people most, and why?',
          after: 'In every case the path that keeps a license is the plain one. Tell the truth, and do it promptly.',
        },
      },
      {
        check: {
          ask: 'The bar writes to Dana about a client’s complaint. Her best first step is to',
          replies: [
            'Wait to see if it goes away',
            'Note the deadline, read it with care, and consider talking to her own lawyer',
            'Call the client and ask her to drop it',
            'Send a long angry letter at once',
          ],
          right: 1,
          why: 'A bar complaint has a deadline, and a careful, truthful, timely reply is part of keeping a license. Many lawyers consult their own counsel. Pressuring a client to withdraw makes it worse.',
        },
      },
      {
        code: {
          title: 'Tell the client what went wrong',
          kind: 'write',
          prompt: 'You are Dana. Write a short letter to your client: say you missed a filing deadline, what happened to her case, that you are sorry, and that she may want to talk to another lawyer.',
          starter: '',
          tests: [
            { name: 'Between 60 and 160 words', words: [60, 160] },
            { name: 'Says the deadline was missed', uses: '(missed|did not file|failed to file|filed late|late)' },
            { name: 'Apologizes', uses: '(sorry|apolog)' },
            { name: 'Suggests independent advice', uses: '(another lawyer|other lawyer|independent|second opinion|different lawyer)' },
            { name: 'Offers to talk', uses: '(call|meet|talk|discuss)' },
            { name: 'Does not blame others', lacks: '(not my fault|the clerk|the court’s fault|your fault)' },
          ],
          hints: [
            'Say what happened in plain words in the first two sentences, with no excuses.',
            'Say what you are doing about it, offer to talk, and say she may want another lawyer’s view.',
          ],
          solution: 'Dear Mr. Lee, I am writing to tell you that I missed the deadline to file your response, and as a result the court dismissed your case on May 4. I am very sorry. I am asking the court to reopen the case, and I will tell you what it decides. You may want to talk to another lawyer about this, and I understand if you do. Please call me any time so I can explain everything and answer your questions.',
          review: 'Is it direct about the mistake, free of excuses and blame, does it say what she is doing, and does it point her to independent advice?',
          after: 'A hard letter to write. It is also the letter that keeps both her case and your license alive.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the five steps after your own mistake in your own words, and mark the one you think is hardest.',
          example: 'Assess, fix, tell the client, tell the insurer, consider other advice. The hardest: telling.',
        },
      },
      { say: 'That closes the work-day lessons. In unit four you build something of your own from all of this and keep it.' },
    ],
    recap: [
      'After a mistake: assess, fix if possible, tell the client promptly, notify the insurer, and consider whether the client needs other advice.',
      'A material error must be disclosed to the client (Rule 1.4). A fix does not remove the duty, and a lawyer’s own interest may create a conflict.',
      'A junior lawyer is bound by the rules even when a superior says otherwise (Rule 5.2). Dishonesty is a violation however small (Rule 8.4(c)).',
      'A bar letter must be answered on time and truthfully, revealing only what is necessary, and often with the lawyer’s own counsel.',
    ],
    words: [
      { term: 'material error', means: 'a mistake important enough that the client would want to know' },
      { term: 'malpractice insurance', means: 'coverage for claims that a lawyer’s mistake harmed a client' },
      { term: 'claims-made policy', means: 'insurance that covers claims reported while the policy is in force' },
      { term: 'backdating', means: 'putting an earlier date on a document than the date it was made' },
      { term: 'bar complaint', means: 'a client’s or other person’s written report of a lawyer to the state’s disciplinary office' },
      { term: 'independent counsel', means: 'a lawyer with no stake, hired for advice about the first lawyer’s mistake' },
    ],
    homework: {
      deed: 'Read one public bar discipline order and write the lesson it teaches',
      how: '1. Find a public discipline order for a lawyer on your state bar’s website. 2. Note the rule broken and what the lawyer did. 3. Write what she could have done at the first moment to avoid it. 4. Save two paragraphs.',
      link: 'https://www.americanbar.org/groups/professional_responsibility/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'law304-13',
    title: 'Your project, part 1: plan a small-office ethics kit',
    minutes: 13,
    goals: [
      'Choose a setting and name its biggest ethics risks',
      'Match each risk to the rule and the document that handles it',
      'Write a one-paragraph brief for your kit',
    ],
    steps: [
      {
        say: 'Now you build something and keep it. The project is an ethics kit for a small law office: the few documents that keep it out of trouble.',
        board: {
          title: 'LAW 304 · Lesson 13: The project',
          lines: [
            'An ethics kit for a small office, in four parts',
            '13 plan it · 14 build it · 15 test it · 16 show it',
            'Done at home, in four sittings',
            'A training piece, not legal advice for anyone',
          ],
        },
      },
      { say: 'Why this? Most discipline does not come from villains. It comes from offices with no system: a missed conflict, a messy trust account, a vague letter.' },
      { say: 'Anyone can use this: a pre-law student, a paralegal, a legal-clinic volunteer, or someone who handles other people’s secrets and money at work.' },
      {
        say: 'The kit has four documents. Each one answers a risk you have studied.',
        board: {
          title: 'The four documents',
          lines: [
            '1. A conflict-check sheet (Rules 1.7, 1.9, 1.10)',
            '2. An engagement letter and a decline letter (1.2, 1.5, 1.18)',
            '3. A confidentiality and technology page (1.6, 5.3)',
            '4. A trust ledger with a month-end memo (1.15)',
          ],
        },
      },
      { say: 'First choose a setting. Make one up: say, a two-lawyer office, Alvarez and Chen, doing wills, leases and small-business work, with one paralegal.' },
      {
        say: 'Before you build, decide what “done” looks like. A kit is done when it passes tests you set in advance.',
        board: {
          title: 'Your kit is done when',
          lines: [
            'Each document fits on one page',
            'A new hire could follow it on day one',
            'Three scenarios run through it without a gap',
            'It says honestly what it is, and is not',
          ],
        },
      },
      { say: 'Keep it small and concrete. A kit for “a law firm” is vague. A kit for an office with three people and one shared inbox is something you can test.' },
      {
        check: {
          ask: 'Which setting will make the best project?',
          replies: [
            'A giant firm with 500 lawyers in six countries',
            'A two-lawyer office doing wills and leases, with one paralegal',
            'A setting too vague to describe',
            'A real office you have not asked permission to use',
          ],
          right: 1,
          why: 'A small, invented, concrete office gives you real problems you can test. A giant or vague one cannot be tested, and a real office’s details are not yours to use.',
        },
      },
      {
        say: 'Next, list the office’s biggest risks. Think about what could go wrong in a normal week, one risk for each document.',
        board: {
          title: 'Example risks for Alvarez and Chen',
          lines: [
            'A new client is the other side of an old client',
            'A letter that does not say what the firm will not do',
            'An email to the wrong person, a laptop left in a car',
            'A check paid out before it clears',
          ],
        },
      },
      {
        check: {
          ask: 'For the risk “an email goes to the wrong person,” which rule and document fit best?',
          replies: [
            'Rule 1.15 and the trust ledger',
            'Rule 1.6 and the confidentiality and technology page',
            'Rule 1.8 and the conflict sheet',
            'Rule 1.5 and the decline letter',
          ],
          right: 1,
          why: 'A leaked email is a confidentiality problem (Rule 1.6, with 5.3 for staff), so the technology page handles it. The trust ledger, conflict sheet and fee rules answer other risks.',
        },
      },
      { say: 'Every risk gets three answers: the rule behind it, the document that handles it and the habit that makes the document work.' },
      {
        lab: {
          title: 'Match each risk to its document',
          at: 0,
          intro: 'Come to the demonstration table. Noor has four risk cards from a small office. Match each to the document that answers it.',
          steps: [
            {
              do: 'Turn the first card',
              ask: 'A new client is suing a company the office once advised. Which document catches this?',
              replies: ['The conflict-check sheet', 'The trust ledger', 'The decline letter'],
              right: 0,
              why: 'A conflict check run before the case is taken, against a list of past and present clients, is what catches it.',
            },
            {
              do: 'Turn the second card',
              ask: 'A client thinks the office will handle his entire dispute. It agreed to write one letter. Which document fixes this?',
              replies: ['The engagement letter, stating the scope', 'The conflict sheet', 'The month-end memo'],
              right: 0,
              why: 'The engagement letter says what the job is and what it is not, so nobody assumes more than was agreed.',
            },
            {
              do: 'Turn the third card',
              ask: 'A paralegal pastes a client’s story into a free online tool. Which document should have covered it?',
              replies: ['The trust ledger', 'The confidentiality and technology page', 'The conflict sheet'],
              right: 1,
              why: 'That page sets the office’s rules for tools, email and devices, and tells staff what they may and may not do with client information.',
            },
            {
              do: 'Turn the fourth card',
              see: 'A settlement check is deposited and a client wants her share the next day. The trust ledger, with its collected-funds rule and a monthly memo, is the document that stops a payout from uncleared funds.',
            },
          ],
          record: 'In your own words: which risk do you think your office is most likely to face?',
          after: 'Four risks, four documents. Your kit makes that match for your own office.',
        },
      },
      { say: 'Last, decide how you will know the kit works. Pick a test now: three scenarios you can run through it in lesson fifteen.' },
      { say: 'Scope it so you can finish. Each document gets one page, and the kit stays under six pages in all. Done beats grand.' },
      {
        code: {
          title: 'Write your project brief',
          kind: 'write',
          prompt: 'Write one paragraph: your made-up office, its three people, the practice areas, and the four documents your kit will hold.',
          starter: '',
          tests: [
            { name: 'Between 45 and 130 words', words: [45, 130] },
            { name: 'Names the practice', uses: '(will|lease|business|family|immigration|real estate|criminal|injury|clinic|practice)' },
            { name: 'Mentions the conflict check', uses: 'conflict' },
            { name: 'Mentions the trust ledger', uses: '(trust|ledger)' },
            { name: 'Mentions the engagement letter', uses: '(engagement|decline|letter)' },
            { name: 'Mentions confidentiality', uses: '(confidential|technology|email)' },
          ],
          hints: [
            'Open with the office: its name, who works there, what it handles.',
            'Then list the four documents, using the names on the board.',
          ],
          solution: 'Alvarez and Chen is a two-lawyer office with one paralegal, handling wills, residential leases and small-business formation. My kit has four documents: a conflict-check sheet for new matters, an engagement letter with a matching decline letter, a one-page confidentiality and technology policy for email and devices, and a trust ledger with a month-end reconciliation memo. Each is one page, and I will test the kit with three scenarios.',
          review: 'Does it name a concrete office, three people, its work, and all four documents?',
          after: 'That paragraph is your plan. Keep it open, because lesson sixteen turns it into the first page of your portfolio.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: why build a kit for a small, invented office instead of a general one?',
          look: ['small', 'specific', 'test', 'risk'],
          model: 'A small, concrete office has real risks I can name and scenarios I can test. A general kit would be vague, and I could not tell whether it works.',
        },
      },
      { say: 'Homework is the next step of the project: pick the office, list the risks and write the brief. Next time, we build.' },
    ],
    recap: [
      'The project is a small-office ethics kit: a conflict sheet, letters, a confidentiality page and a trust ledger with a month-end memo.',
      'Choose a small, invented, concrete setting you can test. List its risks, and match each to a rule, a document and a habit.',
      'Decide how you will test the kit before you build it: three scenarios to run through it.',
      'It is a training piece, not legal advice. A real office needs its own state’s rules and a licensed lawyer’s review.',
    ],
    words: [
      { term: 'ethics kit', means: 'a small set of documents that keeps an office within its professional duties' },
      { term: 'risk map', means: 'a list of what could go wrong, matched to the rule and document that handle it' },
      { term: 'scope', means: 'what a piece of work does and does not cover' },
      { term: 'scenario', means: 'a short made-up case used to test whether a system works' },
      { term: 'policy', means: 'a written rule an office follows every time' },
    ],
    homework: {
      deed: 'Plan your ethics kit: office, four risks and a one-paragraph brief',
      how: '1. Invent a small office with three people and two practice areas. 2. List four ordinary risks, one for each document. 3. For each, note the rule and the habit. 4. Write the brief paragraph and save the page.',
      link: 'https://www.americanbar.org/groups/professional_responsibility/publications/model_rules_of_professional_conduct/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'law304-14',
    title: 'Your project, part 2: draft the four documents',
    minutes: 14,
    goals: [
      'Draft each of the four documents in plain language',
      'Build a trust ledger whose balance column works',
      'Write a confidentiality rule a new hire could follow',
    ],
    steps: [
      {
        say: 'Today you build. Four documents, one page each. The test of each is the same: could a new hire follow it on her first day?',
        board: {
          title: 'LAW 304 · Lesson 14: Build the kit',
          lines: [
            'One page each, plain words, short sentences',
            'Write rules a new hire could follow on day one',
            'Use real names of the rules, such as Rule 1.6',
            'Leave blanks for what changes: names and dates',
          ],
        },
      },
      { say: 'Plain language is a duty of care. A rule nobody understands will not be followed. Prefer “we will” and “you may not” to long legal phrases.' },
      {
        say: 'Document one: the conflict-check sheet. Build it as a form, not an essay.',
        board: {
          title: 'The conflict-check sheet',
          lines: [
            'Matter, date and who ran the check',
            'Names: client, other side, key people, related companies',
            'Searched: current clients, former clients, past opponents',
            'Result: clear, consent, screen or decline',
            'Lawyer’s initials',
          ],
        },
      },
      {
        say: 'Document two is the engagement letter and its twin, the decline letter. You met the five parts. Fill them in for your office.',
        board: {
          title: 'The engagement letter, for your office',
          lines: [
            'Client and scope, and what is not covered',
            'Fee, expenses and billing',
            'How advance money is held in trust',
            'How the work can end, and the file',
            'A line for the client’s signature',
          ],
        },
      },
      { say: 'Keep the decline letter short: not our client, no advice on the merits, watch your deadlines, try the bar’s referral service.' },
      {
        check: {
          ask: 'Which sentence is best for your engagement letter’s scope?',
          replies: [
            'We will help with whatever you need.',
            'One demand letter about your deposit. No lawsuit unless we agree in writing.',
            'We will try our best.',
            'Scope to be decided later.',
          ],
          right: 1,
          why: 'A good scope sentence says exactly what is covered and what is not. Vague scope leads to the disputes the letter is meant to prevent.',
        },
      },
      {
        say: 'Document three is the confidentiality and technology page. It is a short list of rules for every person in the office.',
        board: {
          title: 'Confidentiality and technology, one page',
          lines: [
            'Never discuss clients where others can hear',
            'Check the To line, and send sensitive files by portal',
            'Two-factor sign-in on every account',
            'No client facts in an online tool without approval',
            'A mistaken email: tell the lawyer at once',
          ],
        },
      },
      {
        check: {
          ask: 'Which version of a confidentiality rule will a new hire actually follow?',
          replies: [
            'Staff shall exercise diligence at all times.',
            'Check the To line twice before you send any email.',
            'Confidentiality is of paramount importance.',
            'Refer to the relevant authorities where applicable.',
          ],
          right: 1,
          why: 'A rule that names a concrete action is one a person can follow. Abstract promises of diligence tell her nothing to do on Monday morning.',
        },
      },
      { say: 'Write it as commands to a person, in the second person. “Check the To line twice” is a habit. “Staff shall exercise diligence” is a sleeping pill.' },
      {
        code: {
          title: 'Write a confidentiality rule for a new hire',
          kind: 'write',
          prompt: 'Write the confidentiality section of your policy: three to five short rules a new paralegal could follow on her first day, in the second person.',
          starter: '',
          tests: [
            { name: 'Between 40 and 130 words', words: [40, 130] },
            { name: 'At least 3 sentences', sentences: [3, 10] },
            { name: 'Speaks to the reader as you', uses: '\\byou(r)?\\b' },
            { name: 'Mentions email or devices', uses: '(email|password|laptop|phone|portal|device)' },
            { name: 'Says what to do about a mistake', uses: '(mistake|tell|report|let .* know)' },
          ],
          hints: [
            'Start each rule with a verb: “Never,” “Check,” “Tell.” Keep each to one sentence.',
            'Include one rule about email or devices, and one about what to do if you make a mistake.',
          ],
          solution: 'Never discuss a client’s matter where others can hear you, including in the hall or in an elevator. Check the To line twice before you send any email, and use the portal for sensitive files. Lock your screen and your phone whenever you step away. If you send something to the wrong person, tell a lawyer at once. We will fix it together.',
          review: 'Is it in plain second person, short, concrete, and does it cover a mistake?',
          after: 'Any new hire can follow that. Compare it with the policies you have seen: most are three times as long and half as clear.',
        },
      },
      { say: 'Date every document and keep a version number. When a rule changes, you want to know which page is the current one.' },
      { say: 'Document four is the trust ledger, built in a spreadsheet. Two tabs: one ledger page for each client, and a monthly summary.' },
      {
        say: 'Build the balance column with a formula, so it cannot drift. Each row’s balance is the row above, plus a deposit, minus a payment.',
        board: {
          title: 'The client ledger page',
          lines: [
            'Columns: date, note, deposit, payment, balance',
            'Balance in row 3: = balance above + deposit − payment',
            'Copy the formula down; never type a balance by hand',
            'One tab a client, with the client’s name',
          ],
        },
      },
      {
        solve: {
          title: 'Check your balance formula by hand',
          prompt: 'A client’s ledger shows a balance of $6,000. A $2,500 deposit comes in, then a payment of $1,750 goes out. What should the balance cell show?',
          answer: 6750,
          tolerance: 0.5,
          unit: 'dollars',
          accept: ['$6,750', '6750.00'],
          hints: [
            'Use your formula: balance above, plus the deposit, minus the payment.',
            '$6,000 + $2,500 = $8,500. Then subtract $1,750.',
          ],
          solution: '$6,000 + $2,500 = $8,500. $8,500 − $1,750 = $6,750. If your sheet shows anything else, the formula or an entry is wrong.',
          after: 'Always test a spreadsheet with numbers you can check in your head. That is how you catch a formula that is wrong.',
        },
      },
      { say: 'The summary tab adds each client’s final balance, and has a box for the bank balance and outstanding checks. Then your memo says whether they match.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'List the four documents and the one rule inside each that you most want a new hire to remember.',
          example: 'Conflict sheet: check before details. Letter: scope. Policy: the To line. Ledger: collected funds.',
        },
      },
      { say: 'Homework is the build. Next time, you break it on purpose, and then mend it.' },
    ],
    recap: [
      'One page each, in plain words. A new hire should be able to follow every document on her first day.',
      'The conflict sheet is a form with names, searches and a result. The engagement letter states scope, fee, advance money, ending and a signature line.',
      'Write the confidentiality page as short commands in the second person, with a rule for mistakes.',
      'Build the trust ledger with a formula for the balance, never typed by hand, and test it with numbers you can check.',
    ],
    words: [
      { term: 'plain language', means: 'writing in short, common words so a reader can follow it at once' },
      { term: 'template', means: 'a document with blanks to fill in for each new use' },
      { term: 'formula', means: 'a spreadsheet instruction that calculates a cell from other cells' },
      { term: 'second person', means: 'writing that speaks directly to “you”' },
      { term: 'summary tab', means: 'a spreadsheet page that totals the other pages' },
    ],
    homework: {
      deed: 'Draft all four documents of your ethics kit, one page each',
      how: '1. Write the conflict sheet as a form. 2. Write the engagement letter and the short decline letter, with blanks. 3. Write the confidentiality and technology page. 4. Build a ledger spreadsheet with a balance formula, using made-up clients and numbers, and test it. Save all four.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'law304-15',
    title: 'Your project, part 3: break it, then mend it',
    minutes: 14,
    goals: [
      'Test a kit by running scenarios through it',
      'Get a plain-reader check from a person who is not a lawyer',
      'Turn what you found into a short list of fixes',
    ],
    steps: [
      {
        say: 'A document nobody has tested is a guess. Today you try to break your kit, because it is better that you find the holes than a bar investigator.',
        board: {
          title: 'LAW 304 · Lesson 15: Test the kit',
          lines: [
            'Run three scenarios through every document',
            'Ask a non-lawyer to read it and explain it back',
            'Check each rule against the Model Rules or your state’s',
            'Fix, and test again',
          ],
        },
      },
      { say: 'Good scenarios are small and nasty. Aim each at one document: a conflict, a vague scope, a leaked email, a check that has not cleared.' },
      {
        check: {
          ask: 'Your friend reads your policy and says, “It’s great!” but cannot say what it asks her to do. What does that tell you?',
          replies: [
            'The policy works',
            'The policy is unclear, because she could not explain it back',
            'Your friend is the problem',
            'Nothing',
          ],
          right: 1,
          why: 'The test is whether she can explain it back, not whether she is polite. Failing to explain it means the writing needs work.',
        },
      },
      { say: 'Method one is the scenario test. Write three short made-up cases, each aimed at a weak spot. Then walk each one through your kit, step by step.' },
      {
        say: 'Here is one worked scenario. Run it with me.',
        board: {
          title: 'Scenario: the second call',
          lines: [
            'A woman calls wanting to sue Brightway Supply',
            'Chen’s old client Brightway is in the conflict database',
            'She has already told the paralegal the whole story',
            'Does the kit catch it, and what does it say to do?',
          ],
        },
      },
      { say: 'Walk it through. Intake takes only names first. The conflict sheet flags Brightway. The decline letter goes out, with the deadline warning.' },
      { say: 'But the paralegal heard the whole story. Did your kit tell her to collect only what she needs before the check? If not, that is a hole to mend.' },
      {
        check: {
          ask: 'The kit caught the conflict but the paralegal had already heard the whole story. What is the best fix?',
          replies: [
            'None: she should forget it',
            'Add to the intake page: collect names only until the conflict check is done',
            'Fire the paralegal',
            'Delete the decline letter',
          ],
          right: 1,
          why: 'The hole was in the process, not in the person. A rule on the intake page, names first and facts after the check, prevents the problem for everyone.',
        },
      },
      {
        say: 'Method two is the plain-reader test. Hand one document to a friend who is not a lawyer, and ask three things.',
        board: {
          title: 'The plain-reader test',
          lines: [
            'Ask them to read it once, without your help',
            '“What is this telling you to do?” in their words',
            '“What word or sentence lost you?”',
            'Mark each stumble, and rewrite that part',
          ],
        },
      },
      { say: 'Choose your reader well: someone kind but honest, who will say “I got lost here.” A friend who says “it’s great” gives you nothing.' },
      { say: 'Fix each stumble in the smallest way. Often one word, a shorter sentence or an example is all it takes.' },
      { say: 'Do not defend your wording. If your friend stumbles, the document is wrong, not the friend. Fixing a stumble takes a minute.' },
      {
        say: 'Method three is the rules check. Open the Model Rules, or your state’s version, beside each document.',
        board: {
          title: 'The rules check',
          lines: [
            'For each rule you cite, read the actual text',
            'Check what your state changed (look for its own version)',
            'Check the numbers: fee rules, record-keeping years',
            'Note anything that needs a licensed lawyer’s review',
          ],
        },
      },
      {
        lab: {
          title: 'Find the hole in Noor’s sample kit',
          at: 1,
          intro: 'Come to my desk. Noor’s kit has four holes, one in each document. Read each page and name what is missing or wrong.',
          steps: [
            {
              do: 'Read the conflict sheet',
              ask: 'The sheet asks only for the client’s name, not the other side’s. What is wrong?',
              replies: ['Nothing: the client is what matters', 'It will miss a conflict with the other side, who may be a current client', 'The date is missing'],
              right: 1,
              why: 'A conflict often sits on the other side of the case. A check must search the opposing party, their owners and key people as well.',
            },
            {
              do: 'Read the engagement letter',
              ask: 'The letter says the fee is “reasonable” and nothing more. What should be added?',
              replies: ['Nothing: reasonable is the rule', 'The rate or amount, the expenses, and how bills and advance money are handled', 'A longer legal disclaimer'],
              right: 1,
              why: 'Rule 1.5(b) wants the basis of the fee communicated, preferably in writing. “Reasonable” is a standard, not a statement of what the client will pay.',
            },
            {
              do: 'Read the policy page',
              ask: 'The policy bans sensitive email but gives staff no other way to send files. What is wrong?',
              replies: ['It is fine as it is', 'A rule with no workable alternative will be broken: name a portal or encrypted option', 'It should ban phones too'],
              right: 1,
              why: 'A rule people cannot follow gets ignored. A good policy names the approved way to do the job.',
            },
            {
              do: 'Read the ledger summary',
              see: 'The summary adds the client balances but has no box for the bank balance or outstanding checks, so it cannot show whether the three numbers agree. Add both, plus a line for the difference.',
            },
          ],
          record: 'In your own words: which hole would a new hire most likely fall into?',
          after: 'Four documents, four holes. Yours will have some too. Finding them is the point of the day.',
        },
      },
      {
        code: {
          title: 'Write your fix list',
          kind: 'write',
          prompt: 'Write three fixes your own kit needs after testing. For each, say which document, what was wrong and what you changed.',
          starter: '',
          tests: [
            { name: 'Between 45 and 150 words', words: [45, 150] },
            { name: 'At least 3 sentences', sentences: [3, 12] },
            { name: 'Names at least two documents', count: '(conflict|engagement|decline|letter|policy|ledger|sheet|page)', min: 2 },
            { name: 'Says what was wrong', uses: '(wrong|missing|unclear|hole|stumbl|confus|forgot|missed)' },
            { name: 'Says what changed', uses: '(add|change|rewrote|fix|replace|remove)' },
          ],
          hints: [
            'Use a plain pattern for each fix: the document, the problem, the change.',
            'Draw at least one fix from the plain-reader test and one from a scenario.',
          ],
          solution: 'Conflict sheet: it only asked for the client’s name, so I added fields for the other side and key people. Engagement letter: my friend stumbled over “prospective”, so I rewrote it as “someone who asks us about a case.” Trust ledger: the summary had no bank balance box, so I added one with outstanding checks and a difference line.',
          review: 'Does it name three fixes with the document, the problem and the change in each?',
          after: 'Three fixes, in three sentences. A list like this is also what you can show in an interview.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: why test a policy with made-up scenarios and a plain reader before using it?',
          look: ['hole', 'test', 'plain', 'follow'],
          model: 'A policy can look fine and still have holes or confusing parts. Scenarios show what it misses, and a plain reader shows what people cannot follow, so I find the problems before they cost anyone.',
        },
      },
      { say: 'Homework is the real test: three scenarios, one plain reader, and your fix list. Next time you finish and show the kit.' },
    ],
    recap: [
      'Test a kit three ways: run three scenarios through it, ask a non-lawyer to explain it back, and check each rule against the actual text.',
      'Holes are usually in the process, not the person. Fix the document so everyone is protected.',
      'If your friend stumbles, rewrite. Do not defend your wording.',
      'Keep a short fix list: the document, what was wrong, what you changed. It shows your thinking.',
    ],
    words: [
      { term: 'scenario test', means: 'walking a made-up case through a system to see where it fails' },
      { term: 'plain-reader test', means: 'asking someone outside the field to read a document and explain it back' },
      { term: 'hole', means: 'a gap in a process that lets a mistake through' },
      { term: 'fix list', means: 'a short record of problems found and the changes made' },
      { term: 'licensed review', means: 'a check by a practicing lawyer before a document is used in real life' },
    ],
    homework: {
      deed: 'Test your kit: three scenarios, one plain reader, a fix list',
      how: '1. Write three short scenarios aimed at weak spots. 2. Walk each through your kit and note what it misses. 3. Ask a friend to read one document and explain it back. 4. Make the fixes and save your three-fix list.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'law304-16',
    title: 'Your project, part 4: finish, show it and look ahead',
    minutes: 13,
    goals: [
      'Assemble the kit into one clean file with an honest cover note',
      'Describe the project on a résumé and in an interview',
      'Name your next steps toward the work or the exam',
    ],
    steps: [
      {
        say: 'You have a kit, tested and fixed. Now finish it so someone else can open it and see what you did, in thirty seconds.',
        board: {
          title: 'LAW 304 · Lesson 16: Finish and show',
          lines: [
            'One file: cover page, four documents, fix list',
            'An honest note on what it is, and is not',
            'A résumé line and a thirty-second story',
            'Next steps',
          ],
        },
      },
      {
        say: 'Assemble it as one PDF of four to six pages. The order helps the reader.',
        board: {
          title: 'The portfolio file',
          lines: [
            'Cover: title, your name, the office, the date',
            'One paragraph: what the kit is and how it was tested',
            'The four documents, in order',
            'The fix list, last',
          ],
        },
      },
      { say: 'Your cover needs one honest line. Say that the kit is a training exercise, not legal advice, and has not been reviewed by a licensed lawyer.' },
      { say: 'That line is not weakness. It shows you understand the limits of your own role, which is the whole subject of this class.' },
      {
        check: {
          ask: 'Which cover note is the best?',
          replies: [
            'Ready to use in any law firm, guaranteed compliant.',
            'A training exercise for a made-up office. Not legal advice; no lawyer has reviewed it.',
            'No note needed.',
            'Approved by the state bar.',
          ],
          right: 1,
          why: 'An honest label protects you and builds trust. Claiming compliance or approval you do not have is a misrepresentation, and the kind of thing this class warns against.',
        },
      },
      { say: 'Name the file clearly: “Your Name – Small Office Ethics Kit.pdf.” Keep a second copy, and date the cover so versions are easy to tell apart.' },
      {
        say: 'Now put it on a résumé. A good line starts with a strong verb, says what you made and gives one concrete detail.',
        board: {
          title: 'A résumé line',
          lines: [
            'Verb + what you made + a concrete detail',
            'Designed a four-part ethics kit for a small law office',
            'Tested it with three scenarios and a plain-reader review',
            'Keep it to one or two lines',
          ],
        },
      },
      { say: 'Do not claim more than you did. “Built a training ethics kit” is true. “Managed a firm’s compliance” is not, and an interviewer will ask.' },
      {
        say: 'An interviewer may say: tell me about a time you handled confidential information. Your project is a good answer, in four beats.',
        board: {
          title: 'A thirty-second answer',
          lines: [
            'Situation: what I set out to do, and why',
            'Action: what I built and how I tested it',
            'Result: what I found and fixed',
            'Lesson: what I would do next',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks about your project. Which opening is best?',
          replies: [
            'It was easy, really.',
            'I built a four-part kit for an imagined office, tested it and fixed three holes.',
            'I did not learn anything.',
            'I would rather not talk about it.',
          ],
          right: 1,
          why: 'A strong answer states what you made, how you tested it and what you found, in one breath, with numbers.',
        },
      },
      {
        code: {
          title: 'Write your résumé line and your thirty-second answer',
          kind: 'write',
          prompt: 'Write two parts: a one-line résumé entry for the kit, then a short spoken answer to “Tell me about a project you are proud of.”',
          starter: '',
          tests: [
            { name: 'Between 55 and 150 words', words: [55, 150] },
            { name: 'Says what was made', uses: '(ethics kit|kit|policy|ledger|engagement)' },
            { name: 'Says how it was tested', uses: '(test|scenario|reviewed|plain)' },
            { name: 'Says what was found or fixed', uses: '(found|fixed|improved|changed|hole|rewrote)' },
            { name: 'Does not claim a real firm’s approval', lacks: '(approved by|guaranteed|certified)' },
          ],
          hints: [
            'First the résumé line: a verb, what you made, one detail. Then a blank line.',
            'Then the story in four beats: why, what you built, what you found, what you learned.',
          ],
          solution: 'Designed and tested a four-part ethics kit for a small law office: conflict sheet, engagement and decline letters, a confidentiality policy and a trust ledger.\n\nI wanted to understand how a small office stays within the lawyers’ rules. I built a kit for an imagined two-lawyer office and tested it with three scenarios and a plain-reader review. That found three holes, which I fixed. Next I want to check it against my state’s rules.',
          review: 'Is there a résumé line with a verb and a detail, and a short story covering what was made, how it was tested, and what was fixed? Does it avoid overclaiming?',
          after: 'You can say that out loud in thirty seconds, and every word of it is true.',
        },
      },
      {
        say: 'Last, where next. Three roads from here: the exam, the work and more learning.',
        board: {
          title: 'What to learn next',
          lines: [
            'MPRE: the 60-question ethics exam most states require',
            'Your state’s rules and its character-and-fitness review',
            'A legal clinic, a paralegal course or a volunteer role',
            'LAW 404 here: the bar exam itself',
          ],
        },
      },
      { say: 'The MPRE is sixty multiple-choice questions in two hours on the rules you have studied. Most states require a passing score. Check yours.' },
      { say: 'Everything you built is a head start. A kit like this, tested and honestly labeled, is worth showing a professor or a supervisor.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the two lines you will say about this project in an interview, and one next step with a date.',
          example: 'I built and tested an ethics kit. Next: read my state’s Rule 1.15 by Friday.',
        },
      },
      { say: 'That is the whole of professional responsibility: honesty, loyalty, care with other people’s secrets and money, and the courage to say so plainly.' },
    ],
    recap: [
      'Assemble one file of four to six pages: a cover and honest note, a one-paragraph summary, the four documents and the fix list.',
      'Label it a training exercise, not legal advice, and not reviewed by a licensed lawyer. Never claim approval you do not have.',
      'A résumé line is a verb, what you made and a concrete detail. A thirty-second answer has four beats: situation, action, result and lesson.',
      'Next steps: the MPRE, your state’s rules and character-and-fitness review, a clinic or paralegal role, and LAW 404.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your work, shown to others to prove what you can do' },
      { term: 'MPRE', means: 'the Multistate Professional Responsibility Exam, 60 questions on lawyers’ ethics, required by most states' },
      { term: 'character and fitness', means: 'a state bar’s review of an applicant’s honesty and conduct before licensing' },
      { term: 'résumé line', means: 'one or two lines naming what you did, how and with what result' },
      { term: 'cover note', means: 'a short statement at the front of a file saying what it is and is not' },
    ],
    homework: {
      deed: 'Finish your kit as one PDF and write your résumé line and answer',
      how: '1. Put the cover, summary, four documents and fix list in one file and save it as a PDF. 2. Add the honest cover note. 3. Write a one-line résumé entry and a 30-second spoken answer. 4. Say the answer aloud once and record it on your phone.',
      link: 'https://www.ncbex.org/exams/mpre',
    },
  },
];

export const EXAM = [
  {
    ask: 'A client is offered $60,000 to settle an employment case. Her lawyer thinks it is too low and recommends refusing. The client wants to accept. Who decides?',
    replies: ['The lawyer, who knows the law', 'The judge', 'The client, after the lawyer’s advice', 'Both must agree'],
    right: 2,
    why: 'Whether to settle is the client’s decision under Rule 1.2. The lawyer advises and then follows the client’s choice.',
  },
  {
    ask: 'A lawyer takes a personal injury case for a percentage of the recovery. Under the Model Rules, what must the fee agreement be?',
    replies: [
      'In writing, signed by the client, stating the percentage and how expenses are handled',
      'Oral is fine if the lawyer keeps a note',
      'In writing, but only the lawyer must sign',
      'Filed with the court before work starts',
    ],
    right: 0,
    why: 'Rule 1.5(c): a contingent fee agreement must be in writing, signed by the client, and state the percentage and how expenses are deducted.',
  },
  {
    ask: 'A lawyer mentions at a dinner, by name, a client’s lawsuit that is on public file. Under Rule 1.6, what is the problem?',
    replies: [
      'None: public record is not confidential',
      'The duty covers all information about the representation, public or not',
      'Only a problem if the client is a business',
      'Only a problem after the case ends',
    ],
    right: 1,
    why: 'Rule 1.6 reaches all information relating to the representation, whatever its source. The way around it is the client’s informed consent.',
  },
  {
    ask: 'A client forwards her lawyer’s privileged advice email to a friend, who is not part of the case. What happens to the privilege over that email?',
    replies: [
      'Nothing; the privilege lasts forever',
      'Only the lawyer can lose it',
      'It is lost only if the friend testifies',
      'It is likely waived, because the client shared it outside the confidence',
    ],
    right: 3,
    why: 'The client holds the privilege and can waive it. Sharing the advice with an outsider usually does, so the other side may be able to use it.',
  },
  {
    ask: 'A client says he will poison his business partner tomorrow. Under the ABA Model Rule, what may his lawyer do?',
    replies: [
      'Nothing: confidentiality has no exceptions',
      'Wait until the crime is done, then report it',
      'Reveal what is reasonably necessary to prevent the death',
      'Tell anyone who asks',
    ],
    right: 2,
    why: 'Rule 1.6(b)(1) lets a lawyer reveal what she reasonably believes necessary to prevent reasonably certain death or substantial bodily harm, and only as much as needed.',
  },
  {
    ask: 'A firm does payroll for Hartley Co. A new client wants the firm to sue Hartley over a lease. Can the firm take the case?',
    replies: [
      'Only if Hartley and the new client both give informed consent in writing',
      'Yes: the matters are unrelated',
      'Yes, if the firm drops Hartley first',
      'No, a conflict can never be cured',
    ],
    right: 0,
    why: 'Suing a current client is directly adverse, even in an unrelated matter. Consent from both, confirmed in writing, can cure it. Dropping Hartley to take the case does not.',
  },
  {
    ask: 'A lawyer negotiated Dalton Bakery’s lease. Now another client wants her to sue Dalton over that same lease. What controls?',
    replies: [
      'Nothing: the old case is over',
      'She may do it if she uses only public facts',
      'The firm may do it if a different lawyer handles it',
      'Rule 1.9: barred without Dalton’s written consent, as a substantially related matter',
    ],
    right: 3,
    why: 'Same lease, same dispute: substantially related. She may not act against her former client without its written informed consent, and a different lawyer in the same firm does not fix it.',
  },
  {
    ask: 'Which of these must a lawyer disclose to a court even if the opposing lawyer never cites it?',
    replies: [
      'A trial-court ruling from another state',
      'A decision of her own state’s supreme court that squarely goes against her',
      'A law review article that criticizes her argument',
      'A case from a court that is not binding and is unhelpful',
    ],
    right: 1,
    why: 'Rule 3.3 requires disclosing directly adverse controlling authority in the jurisdiction. Non-binding material does not have to be disclosed.',
  },
  {
    ask: 'A client gives a lawyer $5,000 in advance for hourly work not yet done. Where must the lawyer put it?',
    replies: [
      'In her operating account, since she will earn it',
      'In her personal account',
      'In a client trust account, withdrawing it only as it is earned',
      'In cash in her office, to keep it separate',
    ],
    right: 2,
    why: 'Advance fees belong to the client until earned, so they go into trust and come out as the work is done.',
  },
  {
    ask: 'A lawyer learns that a colleague has been taking money from clients’ trust accounts. What does Rule 8.3 expect?',
    replies: [
      'Nothing: it is the firm’s business',
      'Wait until a client complains',
      'Warn the colleague, and keep the matter quiet',
      'Report the violation to the disciplinary authority',
    ],
    right: 3,
    why: 'Rule 8.3(a): a lawyer who knows of a violation raising a substantial question about another lawyer’s honesty or fitness must report it, unless the knowledge is confidential under Rule 1.6.',
  },
  {
    ask: 'A father pays for his adult daughter’s lawyer and tells the lawyer to reject a settlement she wants to accept. Who decides whether to settle?',
    replies: ['The father, because he pays', 'The lawyer, who knows best', 'The daughter, after the lawyer’s advice', 'The judge'],
    right: 2,
    why: 'The client decides to settle, and the client is the daughter. A payer may not direct the lawyer’s judgment (Rule 1.8(f)), and her secrets are hers.',
  },
  {
    ask: 'A client paid a $2,000 advance against $150 an hour, then fired the lawyer after 6.5 hours of work. How much must the lawyer refund?',
    replies: ['$975', '$1,025', '$2,000', '$0, because the client fired her'],
    right: 1,
    why: '6.5 × $150 = $975 earned. $2,000 − $975 = $1,025 is unearned and goes back. Time records prove the number.',
  },
  {
    ask: 'Which of these is most clearly covered by the attorney–client privilege?',
    replies: [
      'The signed lease the other side also holds',
      'The date the client signed the lease',
      'A lease the client shows the lawyer, which the landlord already has',
      'The client’s private email to her lawyer asking for advice about the lease',
    ],
    right: 3,
    why: 'Privilege protects a confidential communication made to get legal advice. Documents that already existed, and plain facts like a date, are not privileged because a lawyer saw them.',
  },
  {
    ask: 'A firm drops a small client so it can sue her for a bigger client. Can it now take the bigger client’s case?',
    replies: [
      'No: dropping her this way does not erase the current-client conflict',
      'Yes: she is now a former client',
      'Yes, if the firm sends her a letter',
      'Yes, if the matters are unrelated',
    ],
    right: 0,
    why: 'Courts treat a client dropped to turn a conflict into a lesser one as still current. Suing her is directly adverse unless she gives informed consent.',
  },
  {
    ask: 'A trust account’s bank balance is $15,000. Checks for $2,250 are outstanding. The client ledgers total $12,950. By how much is the account short of the ledgers?',
    replies: ['$0, they match', '$100', '$200', '$2,250'],
    right: 2,
    why: 'Adjusted bank balance: $15,000 − $2,250 = $12,750. Ledgers: $12,950. Short by $200. The firm must run it down and restore any client money at once.',
  },
  {
    ask: 'A $30,000 settlement check is deposited Monday and has not cleared. The client asks for her share Tuesday. What is the right course?',
    replies: [
      'Pay her from the trust account right away',
      'Wait until the bank confirms collected funds, then pay',
      'Pay her from the firm’s own money and take the fee',
      'Hold it until the end of the month',
    ],
    right: 1,
    why: 'Paying from uncollected funds risks using other clients’ money. The firm waits for collection, then pays promptly.',
  },
  {
    ask: 'A lawyer receives an email plainly meant for someone else, marked privileged. What does Model Rule 4.4(b) require at a minimum?',
    replies: [
      'Forward it to her own client',
      'Read it fully, then decide',
      'Delete it quietly',
      'Promptly notify the sender',
    ],
    right: 3,
    why: 'Rule 4.4(b) requires prompt notice to the sender of a document the lawyer knows or should know was sent by mistake. Many states add more, so check yours.',
  },
  {
    ask: 'A lawyer misses a deadline and the court dismisses her client’s case. Besides trying to fix it, what must she do?',
    replies: [
      'Tell the client promptly and plainly',
      'Wait to see if the client asks',
      'Backdate the filing',
      'Blame the court clerk',
    ],
    right: 0,
    why: 'Rule 1.4 and the ABA’s guidance require telling a client of a material error. Hiding it or backdating turns a mistake into a deceit.',
  },
  {
    ask: 'A draft engagement letter says the firm is “never liable for any mistake it makes.” What is the problem?',
    replies: [
      'None: clients may sign anything',
      'Only the word “never” is a problem',
      'A lawyer may not prospectively limit malpractice liability this way (Rule 1.8(h))',
      'It must be in a larger font',
    ],
    right: 2,
    why: 'Rule 1.8(h) bars a lawyer from making an agreement that prospectively limits her malpractice liability, unless the client has independent counsel. It is a red flag.',
  },
  {
    ask: 'You test your own ethics kit and a friend who is not a lawyer cannot say what one page asks her to do. What is the best response?',
    replies: [
      'Tell her she is wrong',
      'Rewrite the confusing part in plainer words, then test again',
      'Add more legal terms',
      'Remove the page',
    ],
    right: 1,
    why: 'A policy people cannot follow will not be followed. The plain-reader test exists to show what is unclear, so the fix is to rewrite and re-test.',
  },
];
