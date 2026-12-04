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
];
