// PARA 201 — Law Office Practice. Professor Mei-Ling Szeto, the Reading Room
// (the Chancery, Gavelrock). How a law office runs and where a paralegal fits:
// what a paralegal may and may not do, the client interview and opening a file,
// timekeeping in tenths of an hour and billing, and a calendar that never
// misses a deadline. American practice, as it is today. Its stations: 0 the
// demonstration table, 1 the case reporters (Ezekiel — here, the rule books),
// 2 the research slates (Marisol the paralegal). The shape of a lesson is in
// ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'para201-1',
    title: 'What a paralegal may and may not do',
    minutes: 13,
    goals: [
      'Say what a paralegal is and name the work a paralegal may do',
      'Name what only a lawyer may do, and why the line exists',
      'Handle a client’s question without giving legal advice',
    ],
    steps: [
      {
        say: 'Welcome to PARA 201. I was a paralegal for eleven years. I loved the work, and I never once forgot who signs.',
        board: {
          title: 'PARA 201 · Lesson 1: The Paralegal’s Line',
          lines: [
            'What a paralegal is',
            'What a paralegal may do',
            'What only a lawyer may do, and why',
            'Four habits that keep you safe',
          ],
        },
      },
      { say: 'A paralegal does real legal work, delegated by a lawyer, and the lawyer answers for it. Those two facts explain almost every rule today.' },
      {
        say: 'The American Bar Association’s definition is a good one to know. I will give it in plain words.',
        board: {
          title: 'What is a paralegal?',
          lines: [
            'Qualified by education, training or work experience',
            'Employed or hired by a lawyer, firm, company or agency',
            'Does substantive legal work the lawyer delegates',
            'The lawyer stays responsible for that work',
          ],
        },
      },
      { say: 'In practice that means: interviewing clients and witnesses, gathering and organizing documents, doing research, and drafting letters and discovery.' },
      { say: 'It also means summarizing depositions, preparing exhibits, filing, and keeping the calendar. At most firms a case passes through a paralegal first.' },
      { say: 'Now the limit. Practicing law is regulated in every state, to protect the public from advice from people not trained or accountable for it.' },
      {
        say: 'Doing what only a lawyer may do is the unauthorized practice of law, UPL. In many states it is a crime, and a paralegal can lose a career over it.',
        board: {
          title: 'Only a lawyer may…',
          lines: [
            '1. Give legal advice',
            '2. Accept a client and set the fee',
            '3. Sign court papers and (usually) appear in court',
            '4. Take responsibility for the legal judgment',
          ],
        },
      },
      { say: 'A few agencies, like Social Security, let non-lawyers represent people at hearings. That comes from the agency’s own rules, not from you.' },
      { say: 'What counts as advice? Applying the law to this person’s facts and telling her what to do. Schedule facts are fine. Opinions about the law are not.' },
      {
        check: {
          ask: 'A caller asks you: “Should I accept the insurance company’s $5,000 offer?” What is the best reply?',
          replies: [
            '“Take it. That is a typical offer.”',
            '“I can’t advise you on that. I’ll tell Attorney Hale your question and she will call you.”',
            '“Hold out. They always offer low.”',
            '“Ask a friend who has had a claim.”',
          ],
          right: 1,
          why: 'Whether to settle is legal advice, and only the lawyer may give it. You are honest about your role, you do not guess, and you make sure the question reaches the lawyer.',
        },
      },
      {
        check: {
          ask: 'Which of these may a paralegal do on her own initiative, with no lawyer involved?',
          replies: [
            'Tell a client the address of the courthouse for her hearing',
            'Decide which claims to include in the complaint',
            'Tell a client whether a contract clause is valid',
            'Agree to take on a new client',
          ],
          right: 0,
          why: 'The courthouse address is a plain fact. Choosing claims, judging a clause and taking a client all apply the law or exercise a lawyer’s judgment.',
        },
      },
      { say: 'The lawyer must supervise you. Under ABA Model Rule 5.3, she must take reasonable steps to keep staff within the rules, and the work stays hers.' },
      { say: 'Paralegals have their own codes too. Groups like NALA and the National Federation of Paralegal Associations publish ethics rules you should know.' },
      {
        say: 'Confidentiality is the other pillar. What a client tells the firm stays in the firm. The privilege that protects lawyer and client reaches you too.',
        board: {
          title: 'Four habits',
          lines: [
            'Say you are a paralegal, every time',
            'Never give advice or predict an outcome',
            'Keep every client matter confidential',
            'When unsure, ask the lawyer, in writing',
          ],
        },
      },
      { say: 'Identify yourself. On calls, letters and email, say “paralegal.” A client who thinks you are a lawyer may rely on advice you cannot give.' },
      { say: 'No fee splitting. A lawyer may not share legal fees with a non-lawyer or pay you for bringing in clients. A salary or bonus, yes; a cut of a fee, no.' },
      {
        lab: {
          title: 'Sort the task cards',
          at: 0,
          intro: 'Come to the demonstration table. I have laid out cards from a real week at a firm. For each, decide whether it is yours to do.',
          steps: [
            {
              do: 'Read the first card',
              see: '“Draft a letter asking Ms. Lee’s clinic for her records, for Attorney Hale to review and send.” This is delegated work. You draft, the lawyer reviews and signs.',
            },
            {
              do: 'Read the second card',
              ask: '“Tell Mr. Obi whether the clause in his lease can be enforced.” Who may do this?',
              replies: [
                'A paralegal, if she has read the lease',
                'Only a lawyer: it applies the law to his facts',
                'Anyone in the office',
              ],
              right: 1,
              why: 'Telling someone whether a clause can be enforced applies law to facts, which is legal advice. Reading the lease is fine. Giving the opinion is not yours.',
            },
            {
              do: 'Read the third card',
              see: '“Tell Mr. Obi his meeting with the lawyer is Thursday at 2:00.” That is a fact about the schedule. No law is applied, and you may say it.',
            },
            {
              do: 'Read the fourth card',
              ask: '“Attorney Hale is in trial. Sign the complaint for her.” What do you do?',
              replies: [
                'Sign it: she asked you to',
                'Refuse: only the lawyer may sign, so ask her to sign before or after trial hours',
                'Sign it, and write “paralegal” under it',
              ],
              right: 1,
              why: 'A pleading must be signed by an attorney. Under the federal rules a paper is signed by at least one attorney of record. A paralegal’s signature does not count.',
            },
            {
              do: 'Read the fifth card',
              ask: 'A man calls and says he is the client’s brother and wants to know how her case is going. What do you say?',
              replies: [
                'Give him the status: he is family',
                'Tell him details, but say it is off the record',
                'Say you cannot discuss clients, and take a message for the lawyer',
              ],
              right: 2,
              why: 'What a client tells the firm is confidential, even whether she is a client. A caller’s word is not her permission. Take a message and let the lawyer decide.',
            },
          ],
          record: 'In your own words: how do you tell a fact about the case from legal advice about it?',
          after: 'You will have cards like that every day. The line is clear once you ask: am I applying law to a person’s facts?',
        },
      },
      {
        explain: {
          ask: 'In your own words: why can’t a paralegal say “I think you will win” to a client, even if she is sure?',
          look: ['advice', 'lawyer', 'responsible', 'practice of law'],
          model: 'Predicting the outcome applies the law to the client’s facts, which is legal advice, and only a lawyer may give it. The lawyer is responsible for the judgment, and the client may rely on what she hears. A paralegal who says it risks practicing law without a license.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          kind: 'write',
          title: 'Answer the caller without giving advice',
          prompt: 'A caller asks whether she should sign a lease with an arbitration clause. Write what you, a paralegal, say, in two to five sentences. Say who you are, say what you cannot do, and say what happens next.',
          starter: 'Call me back.',
          tests: [
            { name: 'Says you are a paralegal', uses: 'paralegal', flags: 'i' },
            { name: 'Says what you cannot do', uses: 'can.?t|cannot|not able|unable|not allowed|not permitted|not authorized|not qualified|may not|(don.?t|do not) (give|offer|provide)|isn.?t (something|my place)', flags: 'i' },
            { name: 'Mentions the lawyer: attorney or lawyer', uses: 'attorney|lawyer', flags: 'i' },
            { name: 'Says what happens next: a call back or the lawyer will review', uses: 'call (you )?back|get back|will (call|review|ask|let|contact|follow|reach|respond|be in touch)|pass (it|this|that|your question)|forward|relay|(ask|tell|let) (the |her )?(attorney|lawyer)|(ask|tell|let) Attorney|give (it|this|your question) to', flags: 'i' },
            { name: 'Does not tell her what to do', lacks: 'you should (sign|not|avoid|negotiate|walk|accept|decline)|you shouldn.?t|you need to (sign|not sign|avoid|decide|negotiate)|I (recommend|advise|suggest)|I.d (recommend|advise|suggest)|I would (not |never )?(sign|advise|recommend|suggest|avoid)|(don.?t|do not) sign|go ahead and sign', flags: 'i' },
            { name: 'Two to five sentences', sentences: [2, 5] },
          ],
          hints: [
            'Start with who you are: “I’m a paralegal, so I can’t…”',
            'Then say where the question goes: “I’ll write down your question and ask the attorney to call you back.”',
            'You may ask her to send the lease so the lawyer can review it. That is fact gathering, not advice.',
          ],
          solution: 'I’m a paralegal, so I can’t give legal advice about whether to sign. I’ll write down your question and ask the attorney to call you back. In the meantime, please send me a copy of the lease so she can review it.',
          review: 'A good answer says plainly that she is a paralegal, says she cannot advise on signing, promises a specific next step (the attorney will call or review), and asks only for facts or documents. It never says whether to sign, and never predicts.',
          after: 'Kind, honest and out of the advice business. The caller got help and the lawyer kept her job.',
        },
      },
      { say: 'Next time: what happens when a new client walks in. Marisol will show you how a file is opened.' },
    ],
    recap: [
      'A paralegal does delegated, substantive legal work under a lawyer, who remains responsible for it.',
      'Only a lawyer may give legal advice, accept clients and set fees, sign court papers and usually appear in court. Doing so unlicensed is UPL.',
      'Facts and scheduling you may say. Applying law to a person’s facts is advice, and it is the lawyer’s.',
      'Say “paralegal,” keep every matter confidential, never predict, and ask the lawyer when unsure.',
    ],
    words: [
      { term: 'paralegal', means: 'a trained professional who does delegated legal work under a lawyer’s supervision' },
      { term: 'unauthorized practice of law', means: 'doing what only a licensed lawyer may do, such as giving legal advice or signing court papers (UPL)' },
      { term: 'legal advice', means: 'applying the law to a person’s facts and telling her what to do' },
      { term: 'delegated work', means: 'legal tasks a lawyer assigns to staff while staying responsible for the result' },
      { term: 'privilege', means: 'the legal protection of private lawyer-client communications from being forced into the open' },
      { term: 'confidentiality', means: 'the duty to keep everything about a client’s matter inside the firm' },
    ],
    homework: {
      deed: 'Read your state’s rules on paralegals and the practice of law',
      how: 'Search “[your state] bar paralegal guidelines” and open your state bar’s page. Write down how your state defines a paralegal or the practice of law, and two things it says a paralegal may not do. Then find out whether your state regulates the title “paralegal.” Check the ABA’s paralegal page too.',
      link: 'https://www.americanbar.org/groups/paralegals/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'para201-2',
    title: 'The client interview and opening a file',
    minutes: 13,
    goals: [
      'Run a conflict check and say why it comes before the full interview',
      'Interview a client with open questions and write fact-only notes',
      'Open a file with an engagement letter, handling client money correctly',
    ],
    steps: [
      {
        say: 'Someone is at the front desk with a folder and a worried face. This lesson is what you do next.',
        board: {
          title: 'PARA 201 · Lesson 2: The New Client',
          lines: [
            'Conflict check first',
            'The interview: open questions, then closed',
            'Notes: facts, not opinions',
            'The engagement letter and opening the file',
          ],
        },
      },
      { say: 'Many clients are scared. Your calm, careful questions are often the first help they get. They will remember how you treated them.' },
      { say: 'Before you hear the whole story, there is a check. A lawyer cannot act against a current client, or use a former client’s secrets against them.' },
      {
        say: 'So you run a conflict check: the new client, the other side, and others involved, searched against every client the firm has ever had.',
        board: {
          title: 'The conflict check',
          lines: [
            'Names to search: the new client, the other side, key others',
            'Search spellings, nicknames, old and shortened names',
            'Against the firm’s list of current and former clients',
            'Any hit: stop and tell the lawyer. She decides.',
          ],
        },
      },
      { say: 'The intake at this stage is short: names, a one-line description, and contact details. The full story waits until the conflict check clears.' },
      {
        say: 'Then the interview. You want what happened, in the client’s order, and then precise facts. Start wide and narrow down.',
        board: {
          title: 'The interview funnel',
          lines: [
            'Open: “Tell me what happened.” Then listen.',
            'Probe: “What happened next?” “Who else was there?”',
            'Closed: “What was the date?” “Was it written down?”',
            'Close: “What haven’t I asked that matters?”',
          ],
        },
      },
      { say: 'An open question cannot be answered yes or no. It lets the client tell you things you did not know to ask about. Save closed questions for details.' },
      {
        check: {
          ask: 'Which of these is an open question?',
          replies: [
            'Did the landlord keep your deposit?',
            'Was it in March?',
            'Tell me what happened when you moved out.',
            'Do you have the lease?',
          ],
          right: 2,
          why: 'It invites the client to tell the story in her own words. The others can be answered with one word, which is what closed questions are for.',
        },
      },
      { say: 'What you do not do: give advice, predict, or comfort with promises. Never say “you have a great case.” Say “the attorney will review everything.”' },
      { say: 'Take notes in the client’s facts and, where useful, her words. Keep what she said apart from what you saw, and date every page.' },
      { say: 'Mark the notes “Privileged and Confidential.” Do not record a client without asking. States differ on who must agree to a recording.' },
      { say: 'Ask about dates early. A legal deadline may already be running. Do not tell the client how long she has. Flag it to the lawyer the same day.' },
      {
        say: 'The lawyer then decides whether to take the case. If yes, an engagement letter. If no, a letter saying so, in writing.',
        board: {
          title: 'The engagement letter says',
          lines: [
            'Who the client is, and who the firm is not working for',
            'What the firm will do, and what it will not',
            'The fee, how it is billed, and the costs',
            'The retainer, if any, and how the relationship ends',
          ],
        },
      },
      { say: 'A decline letter matters just as much. It says the firm does not represent her, and that time limits may run, so she should see another lawyer soon.' },
      {
        say: 'A retainer is usually money paid in advance against fees. Until it is earned it goes in a client trust account, often an IOLTA, not the firm’s own.',
        board: {
          title: 'Client money',
          lines: [
            'Client funds go in the trust account, not the firm’s own',
            'Mixing the two is “commingling”: a serious ethics breach',
            'IOLTA: interest on pooled small deposits funds legal aid',
            'A lawyer controls trust money. Staff never move it alone.',
          ],
        },
      },
      {
        lab: {
          title: 'Run a conflict check',
          at: 2,
          intro: 'Come to the research slates. Marisol has a new prospective client, and the conflict check comes first. Watch the screen.',
          steps: [
            {
              do: 'Search the new client: Rosa Delgado',
              see: 'No hits. The firm has never had a client by that name. Marisol notes the date, the name searched, and who ran the search.',
            },
            {
              do: 'Search the other side: Harlan Freight Co.',
              see: 'One hit: a closed matter from 2021, “Harlan Freight LLC,” contract work, handled by attorney T. Whitfield. The names differ slightly: “Co.” and “LLC.”',
            },
            {
              do: 'Decide what the hit means',
              ask: 'What do you do with a hit like that?',
              replies: [
                'Ignore it: the names are not identical',
                'Tell the lawyer now and let her decide',
                'Decline Rosa yourself, to be safe',
              ],
              right: 1,
              why: 'Whether it is the same company, and whether it is a conflict, is for the lawyer to judge. Your job is to find it and report it. Do not ignore it and do not decide it.',
            },
            {
              do: 'Search the variants: “Harlan” and “Harland”',
              see: '“Harland” returns an unrelated shoe store. “Harlan Freight” returns the 2021 matter again. People type names many ways, so variants turn up what one spelling misses.',
            },
            {
              do: 'Ask why variants matter',
              ask: 'Why search misspellings and shortened names?',
              replies: [
                'Names get misspelled, shortened or changed when typed into databases',
                'It makes the search take longer',
                'The law requires every spelling',
              ],
              right: 0,
              why: 'A conflict missed because of a typo is still a missed conflict. Real databases are full of variants, so you search them.',
            },
            {
              do: 'Record it in the new file',
              see: 'Marisol saves the result: the date, the names searched, who ran it and the hit sent to the lawyer. The conflict check is part of the file.',
            },
          ],
          record: 'In your own words: why does the firm run the conflict check before it hears the full story?',
          after: 'Careful, boring and essential. A missed conflict can cost a firm a client, a case, even a license.',
        },
      },
      {
        check: {
          ask: 'A client says, “I was robbed, that contractor is a thief.” What goes in your intake note?',
          replies: [
            'Those words exactly, as the finding of the case',
            'What she reports happened, in neutral words, with the date and amount',
            'Your own opinion of whether she is right',
            'Nothing, until the lawyer has met her',
          ],
          right: 1,
          why: 'A note records facts and what the client reports, in neutral words. Her label for the contractor is her opinion, and so would yours be. The lawyer needs the facts.',
        },
      },
      { say: 'The client is in. The conflict check is clear. The engagement letter is signed. Now you open the file.' },
      { say: 'A new matter gets a number, a folder and a place on the calendar. Folders keep it in order: correspondence, pleadings, discovery, research, billing.' },
      { say: 'Return the client’s original documents once you have copied them, and keep a list of what you took. They are hers, not the firm’s.' },
      {
        code: {
          kind: 'write',
          title: 'Facts only: write the intake note',
          prompt: 'A client says: “That crook Beck took my $4,000 for a kitchen on May 10 and did no work, and I’ll probably have to sue him.” Write a short intake note with facts only: who, what, when, how much. Leave out insults and predictions.',
          starter: 'That crook Beck took my $4,000 for a kitchen on May 10 and did no work, and I will probably have to sue him.',
          tests: [
            { name: 'Names who: Beck', uses: 'Beck' },
            { name: 'Names the date: May 10', uses: 'May 10' },
            { name: 'Names the amount: $4,000', uses: '4,?000' },
            { name: 'Names the work: a kitchen', uses: 'kitchen', flags: 'i' },
            { name: 'No insults', lacks: 'crook|thief|liar|scam', flags: 'i' },
            { name: 'No predictions about suing', lacks: '\\bsue\\b|probably', flags: 'i' },
            { name: '12 to 70 words', words: [12, 70] },
          ],
          hints: [
            'Say who, what, when and how much: Beck, a kitchen, May 10, $4,000.',
            'Say what the client reports, in neutral words: “The client reports that Beck did no work.”',
            'Cut anything that is an insult or a guess about the future. Her opinions are not facts about the case.',
          ],
          solution: 'The client reports that she paid Beck $4,000 on May 10 for work on her kitchen. She states that Beck did no work after receiving the payment. She has not yet reported any written contract.',
          review: 'A good note states who (Beck), what (a kitchen job), when (May 10) and how much ($4,000), says what the client reports, and leaves out the insult and the guess about suing. It notes what is not yet known, such as whether there was a contract.',
          after: 'The lawyer can read that cold and know what happened. Opinions can come later, from the right person.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does the conflict check come before the full interview?',
          look: ['conflict', 'former client', 'secrets', 'lawyer'],
          model: 'If the firm already represents or once represented the other side, taking the case could harm that client or use its secrets. Running the check on a few names first means the firm learns of a conflict before the new client tells a full story she may not be able to share.',
        },
      },
      { pause: PAUSE },
      { say: 'One more thing. What a prospective client tells you is confidential, even if the firm never takes her case. Treat every visitor’s story as secret.' },
    ],
    recap: [
      'Run the conflict check first: search the client, the other side and others, with spelling variants. Any hit goes to the lawyer to decide.',
      'Interview from open questions down to closed ones. Never advise, predict or promise.',
      'Take fact-only notes, mark them privileged, and flag any dates to the lawyer the same day.',
      'The lawyer decides whether to take the case. An engagement letter or a decline letter goes out in writing, and retainers go in the trust account.',
    ],
    words: [
      { term: 'conflict of interest', means: 'a situation where a lawyer’s duties to one client would harm another client or the lawyer’s own judgment' },
      { term: 'conflict check', means: 'a search of the firm’s client records for the people in a new matter before the firm accepts it' },
      { term: 'intake', means: 'the first gathering of a new client’s information and the facts of the matter' },
      { term: 'engagement letter', means: 'a signed letter setting out who the client is, the work, the fee and the terms' },
      { term: 'retainer', means: 'money paid in advance for legal services, held until earned' },
      { term: 'trust account', means: 'a separate bank account that holds client money until it is earned or owed (IOLTA)' },
      { term: 'commingling', means: 'mixing a client’s money with the firm’s own, which is an ethics violation' },
    ],
    homework: {
      deed: 'Practice a fact interview with a friend, then write the note',
      how: 'Ask a friend to tell you about a real past problem, such as a refund or a lease. Spend 10 minutes: start with “Tell me what happened,” then use who, what, when and how much, then close with “What haven’t I asked?” Write a fact-only note, with no opinions or predictions, and mark it “Confidential.”',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'para201-3',
    title: 'Timekeeping and billing: the tenth of an hour',
    minutes: 13,
    goals: [
      'Convert minutes to tenths of an hour and round the way most firms do',
      'Write a time entry that a client could read and understand',
      'Work out a bill from hours and rates, and know what may not be billed',
    ],
    steps: [
      {
        say: 'At many firms, time is the product. Hourly billing means the only way the firm gets paid is if someone wrote the time down. That someone is often you.',
        board: {
          title: 'PARA 201 · Lesson 3: Time and Billing',
          lines: [
            'The tenth of an hour: 6 minutes',
            'The time entry: what, for whom, how long',
            'From hours to a bill',
            'What you may and may not bill',
          ],
        },
      },
      {
        say: 'Law firms record time in tenths of an hour. A tenth is six minutes. The table is short enough to memorize.',
        board: {
          title: 'Minutes to tenths',
          lines: [
            '6 minutes = 0.1 hour · 12 = 0.2 · 18 = 0.3',
            '30 minutes = 0.5 hour · 60 minutes = 1.0 hour',
            'Minutes ÷ 6 = tenths',
            '42 min ÷ 6 = 7 tenths = 0.7 hour',
          ],
        },
      },
      { say: 'Most firms round up to the next tenth. A one-minute call is 0.1. A seven-minute call is 0.2. Some round to the nearest. Follow your firm’s policy.' },
      { say: 'The method: divide minutes by six; if anything is left over, go up. So 47 ÷ 6 = 7.83 tenths, which becomes 8 tenths: 0.8 hour.' },
      {
        check: {
          ask: 'You spend 20 minutes on a client call. Rounded up to the next tenth, how much do you record?',
          replies: ['0.3', '0.4', '0.5', '0.2'],
          right: 1,
          why: '20 ÷ 6 = 3.33 tenths. There is a remainder, so round up to 4 tenths: 0.4 hour. Dropping the remainder would record 0.3 and undercount your own time.',
        },
      },
      {
        solve: {
          title: 'Round up to the next tenth',
          prompt: 'A paralegal spends 51 minutes summarizing a deposition. Rounding up to the next tenth of an hour, how many hours does she record?',
          answer: 0.9,
          tolerance: 0.001,
          unit: 'hours',
          accept: ['0.9 hr', '0.9 hrs', '0.9 hour', '9 tenths'],
          hints: [
            'Divide the minutes by 6: 51 ÷ 6.',
            '51 ÷ 6 = 8.5 tenths. Round up to 9 tenths.',
          ],
          solution: '51 ÷ 6 = 8.5 tenths. Rounding up gives 9 tenths, which is 0.9 hour. (Rounding to the nearest tenth also gives 0.9, because 8.5 rounds up.)',
          after: 'Fifty-one minutes, recorded as 0.9. Those six-minute steps add up across a week.',
        },
      },
      {
        say: 'Now the entry itself. A time entry has a date, a name, a task and a time. The task is where people go wrong.',
        board: {
          title: 'A good time entry',
          lines: [
            'Bad: “Worked on case” — 2.0',
            'Better: “Reviewed and summarized Pruitt deposition',
            '(48 pp.) for Atty. Hale” — 2.4',
            'Formula: verb + what + for whom or why',
            'Write it the same day, not from memory on Friday',
          ],
        },
      },
      { say: 'The client may read every line of the bill. Vague entries invite questions, and a bill the client cannot understand is one she may not pay.' },
      { say: 'Record it at the time, with a timer or a notepad. Time rebuilt from memory is usually too low, and a fee dispute can turn on those records.' },
      {
        check: {
          ask: 'Which is a proper time entry?',
          replies: [
            'Misc. work on the Tran matter — 2.0',
            'Reviewed Tran lease and drafted summary of key terms for Atty. Hale — 1.3',
            'Client stuff — 1.0',
            'Case — 3.0',
          ],
          right: 1,
          why: 'It says what you did, to what, and for whom, and gives the time in tenths. The others could mean anything, and none would survive a client’s question.',
        },
      },
      {
        lab: {
          title: 'Fill in a day’s time sheet',
          at: 0,
          intro: 'Come to the demonstration table. A brass timer and a time sheet are laid out. We are going to log a paralegal’s morning, tenth by tenth.',
          steps: [
            {
              do: 'Time a client call',
              ask: 'The timer stops at 17 minutes. How many tenths do you record, rounding up?',
              replies: ['0.2', '0.3', '0.4'],
              right: 1,
              why: '17 ÷ 6 = 2.83. There is a remainder, so round up to 3 tenths: 0.3 hour.',
            },
            {
              do: 'Write the entry for the call',
              see: 'You write: “Telephone conference with client re: records request” — 0.3. It says what, with whom, and why, without revealing what was said.',
            },
            {
              do: 'Add the other entries from the morning',
              see: 'The sheet now shows four entries for the day: 0.3, 1.2, 0.8 and 0.1. Marisol checks that each has a description before she totals.',
            },
            {
              do: 'Total the sheet',
              ask: 'What is the total for the morning?',
              replies: ['2.4', '2.2', '2.6'],
              right: 0,
              why: '0.3 + 1.2 + 0.8 + 0.1 = 2.4 hours. Adding tenths is ordinary decimal addition.',
            },
            {
              do: 'Price it at $150 an hour',
              ask: 'At a paralegal rate of $150, what is the charge for 2.4 hours?',
              replies: ['$340', '$375', '$360'],
              right: 2,
              why: '2.4 × $150 = $360. A tenth of an hour at $150 is $15, so 24 tenths is 24 × $15 = $360.',
            },
          ],
          record: 'In your own words: what makes a time entry good, and what makes it a problem?',
          after: 'Tenths, descriptions and a total. Do that every day and the bill almost writes itself.',
        },
      },
      {
        say: 'A bill is each timekeeper’s hours times that person’s rate, plus costs. Costs are things like filing fees and copies, listed separately.',
        board: {
          title: 'Reading a bill (made-up rates)',
          lines: [
            'Atty. Hale: call with client · 0.3 × $400 = $120.00',
            'Paralegal: summarize deposition · 2.4 × $150 = $360.00',
            'Fees: $480.00',
            'Cost: court filing fee $100.00',
            'Total due: $580.00',
          ],
        },
      },
      { say: 'Hourly billing is not the only way. A flat fee is one price for the job. A contingent fee is a share of what is won, and must usually be in writing.' },
      { say: 'A retainer is an advance against hourly fees. The firm draws from it as time is earned. Even on flat or contingent cases, firms often track time.' },
      { say: 'Honesty is the whole system. Never pad time. Never bill two clients for the same hour: ABA Formal Opinion 93-379 says a lawyer may not double-bill.' },
      { say: 'Clerical work is overhead. In Missouri v. Jenkins, 491 U.S. 274 (1989), the Court said purely clerical tasks are not billed at paralegal rates.' },
      {
        check: {
          ask: 'Which task may be billed at a paralegal’s hourly rate?',
          replies: [
            'Photocopying exhibits',
            'Drafting a summary of a deposition for the lawyer to review',
            'Filing papers in the cabinet',
            'Making coffee for a client',
          ],
          right: 1,
          why: 'Summarizing a deposition is substantive work that a lawyer would otherwise do. Copying, filing and coffee are clerical or overhead work, not billed at a paralegal’s rate.',
        },
      },
      {
        solve: {
          title: 'The week’s bill',
          prompt: 'A paralegal bills $175 an hour. Her entries this week, in hours: 0.3, 1.2, 0.5, 2.0 and 0.8. What is the total fee for the week?',
          answer: 840,
          tolerance: 0.5,
          unit: 'dollars',
          accept: ['$840', '840.00'],
          hints: [
            'First add the hours: 0.3 + 1.2 + 0.5 + 2.0 + 0.8.',
            'The hours total 4.8. Now multiply by $175.',
          ],
          solution: '0.3 + 1.2 + 0.5 + 2.0 + 0.8 = 4.8 hours. 4.8 × $175 = $840.',
          after: 'Eight hundred forty dollars from five entries. Every one of those entries had to be written down for it to count.',
        },
      },
      {
        note: {
          prompt: 'Write one time entry, in tenths, for something you did this morning, using verb + what + why.',
          example: 'Read chapter 4 of the textbook and made notes for Friday’s quiz — 1.5',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: dates. A bill is only money. A missed deadline can lose a case.' },
    ],
    recap: [
      'A tenth of an hour is six minutes. Divide minutes by six, and most firms round up to the next tenth.',
      'A good entry says what, to what, and for whom or why, written the same day.',
      'A bill is each person’s hours times that person’s rate, plus costs listed separately.',
      'Never pad or double-bill, and do not bill purely clerical tasks at a paralegal’s rate.',
    ],
    words: [
      { term: 'tenth of an hour', means: 'six minutes: the unit most firms record time in' },
      { term: 'billable hours', means: 'time spent on a client’s matter that the firm may charge for' },
      { term: 'time entry', means: 'one dated line recording who did what task for how long' },
      { term: 'retainer', means: 'an advance payment held in trust and drawn against as fees are earned' },
      { term: 'flat fee', means: 'one set price for a defined piece of legal work' },
      { term: 'contingent fee', means: 'a fee that is a share of the money recovered, paid only if the client wins' },
      { term: 'costs', means: 'out-of-pocket expenses on a matter, such as filing fees and copies, billed separately from fees' },
    ],
    homework: {
      deed: 'Keep a time diary for one study day, in tenths',
      how: 'For one day, write down every task you do for school or work, with a start and stop time. Convert each to tenths of an hour, rounding up. Give each entry a description in the form verb + what + why. Add the total, then multiply by $50 an hour to see what that day would bill.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'para201-4',
    title: 'The calendar: counting days and never missing one',
    minutes: 14,
    goals: [
      'Count a deadline under the federal rule: skip the trigger day, roll off weekends',
      'Say when extra days are added, and why local rules must be checked',
      'Set up a calendar entry with reminders that someone else checks',
    ],
    steps: [
      {
        say: 'Missed deadlines are one of the leading causes of malpractice claims. A deadline does not care how busy you were.',
        board: {
          title: 'PARA 201 · Lesson 4: The Calendar',
          lines: [
            'Why a missed date costs so much',
            'Counting days under Rule 6(a)',
            'Extra days, local rules and holidays',
            'Calendar habits: reminders and a second pair of eyes',
          ],
        },
      },
      { say: 'Miss the date to answer a complaint and you can lose by default. Miss the appeal date and the case is over. Miss a limitations date and it dies.' },
      {
        say: 'Know the kinds of date you keep. Each comes from a different place, and each needs its own care.',
        board: {
          title: 'Kinds of deadlines',
          lines: [
            'Statute of limitations: the time to file a claim at all',
            'Rule deadlines: answer, discovery responses, appeals',
            'Court-ordered dates: hearings and trial, set by a judge',
            'Office dates: drafts due, client calls promised',
          ],
        },
      },
      { say: 'Limitations periods differ by state and by kind of claim, so you never guess one. You look it up and the lawyer confirms it.' },
      {
        say: 'Now counting. Federal Rule of Civil Procedure 6(a) is the model, and most states count much the same way. Learn it cold.',
        board: {
          title: 'Counting, Rule 6(a)',
          lines: [
            '1. Do not count the day that triggers the period',
            '2. Count every day after it, weekends and holidays too',
            '3. Count the last day',
            '4. If the last day is a Saturday, Sunday or holiday,',
            '    the deadline moves to the next day that is not',
          ],
        },
      },
      { say: 'An example. A defendant is served Monday, March 3. The answer is due 21 days later. Day one is Tuesday, March 4, and day 21 is Monday, March 24.' },
      { say: 'Federal court’s legal holidays are all eleven federal holidays, from New Year’s Day and Martin Luther King Jr. Day through Thanksgiving and Christmas.' },
      { say: 'The rule also counts a day the President or Congress declares a holiday, and a state holiday where the court sits. Check the court’s calendar.' },
      {
        check: {
          ask: 'A defendant is served Friday, May 2, 2025, and has 21 days to answer. Memorial Day is May 26. What is the last day?',
          replies: ['May 22', 'May 24', 'May 26', 'May 23'],
          right: 3,
          why: 'Skip May 2. Day one is Saturday, May 3, and day 21 is Friday, May 23. That is a weekday and not a holiday, so it stands. May 22 counts the service day; May 24 is a Saturday.',
        },
      },
      { say: 'Careful: if a rule counts BACKWARD from a hearing, like a motion due 14 days before, a weekend moves the date earlier, not later.' },
      { say: 'Extra days: when a paper is served by mail, Rule 6(d) adds three days. Email and e-filing service do not add any, since 2016.' },
      { say: 'Electronic filing is due by midnight in the court’s time zone. Never plan to file at 11:59. A balky upload is your problem, not the court’s.' },
      {
        lab: {
          title: 'Look up the counting rule',
          at: 1,
          intro: 'Come to the case reporters. Ezekiel keeps the court rules on this shelf too. Let us find the answer period and the counting rule.',
          steps: [
            {
              do: 'Pull the Federal Rules of Civil Procedure',
              see: 'A slim, annually updated book. Rule 12(a) says a defendant must serve an answer within 21 days after being served with the summons and complaint.',
            },
            {
              do: 'Find where the rules say how to count',
              ask: 'Which rule tells you how to count that 21 days?',
              replies: ['Rule 1', 'Rule 6(a)', 'Rule 12(b)'],
              right: 1,
              why: 'Rule 6 is the computing-time rule. It governs periods in the rules, in a court order, and in any statute that does not say how to count.',
            },
            {
              do: 'Read how Rule 6(a) treats the last day',
              ask: 'A period ends on a Saturday. When is the last day to act?',
              replies: ['That Saturday', 'The Friday before', 'The next day that is not a weekend or holiday'],
              right: 2,
              why: 'Rule 6(a) says the period runs until the end of the next day that is not a Saturday, Sunday or legal holiday.',
            },
            {
              do: 'Read how backward counting works',
              ask: 'A motion is due 14 days before a hearing, and the date falls on a Sunday. The deadline moves…',
              replies: [
                'Later, to Monday',
                'Earlier, to Friday',
                'It stays on Sunday',
              ],
              right: 1,
              why: 'Rule 6(a) says the next day is found by counting forward for a period measured after an event, and backward for one measured before it. So Sunday becomes Friday.',
            },
            {
              do: 'Open the court’s local rules',
              see: 'Ezekiel pulls out the court’s local rules and a judge’s standing orders. Each can set its own deadlines. “The national rules are only the start,” he says.',
            },
          ],
          record: 'In your own words: what are the four steps of counting a period under Rule 6(a)?',
          after: 'Always check the rule yourself, in this court, this year. Never count from memory.',
        },
      },
      {
        solve: {
          title: 'A deadline over the holiday',
          prompt: 'A defendant is served in federal court on Monday, August 11, 2025. The answer is due 21 days after service. Labor Day is Monday, September 1, 2025. By Rule 6(a), what is the last day to answer?',
          answer: 'September 2, 2025',
          accept: ['september 2', 'sep 2', 'sept 2', 'sept. 2', 'sep. 2', 'sep 2 2025', 'sept 2 2025', 'sept. 2 2025', 'sep. 2 2025', '9/2/2025', '9/2/25', '09/02/2025', '9/2', '2025-09-02', 'tuesday september 2', 'tuesday september 2 2025', 'tues sept 2', 'tue sep 2', 'september 2nd', 'september 2nd 2025', 'sept 2nd', 'sep 2nd'],
          hints: [
            'Skip August 11. Day one is August 12. Day 21 is 20 days after August 12.',
            'August 12 plus 20 days is September 1, Labor Day, a legal holiday. The deadline moves to the next day that is not a weekend or holiday.',
          ],
          solution: 'Skip August 11. Day 21 is Monday, September 1, Labor Day, a legal holiday. The deadline moves to the next day that is not a Saturday, Sunday or holiday: Tuesday, September 2, 2025.',
          after: 'Plain counting says September 1. The holiday rule says September 2. Always check the last day against the holidays.',
        },
      },
      {
        solve: {
          title: 'Served by mail',
          prompt: 'A discovery response is due 30 days after service. The requests were served by mail on Monday, June 2, 2025. Rule 6(d) adds 3 days for mail. By Rule 6(a) and 6(d), when is the response due?',
          answer: 'July 7, 2025',
          accept: ['july 7', 'jul 7', 'jul. 7', 'jul 7 2025', 'jul. 7 2025', '7/7/2025', '7/7/25', '07/07/2025', '7/7', '2025-07-07', 'monday july 7', 'monday july 7 2025', 'mon july 7', 'july 7th', 'july 7th 2025', 'jul 7th'],
          hints: [
            'Skip June 2. Thirty days later is July 2, a Wednesday.',
            'Add three days for mail: July 5. What day of the week is that?',
          ],
          solution: 'Skip June 2. Thirty days after is July 2 (Wednesday), a court day. Rule 6(d) adds its 3 days after the period ends: July 5, a Saturday, so the deadline moves to the next day that is not a weekend or holiday: Monday, July 7, 2025. Always confirm the rules for your own court.',
          after: 'A hard one, and you got it. Mail deadlines are where many people slip, and now you know the steps.',
        },
      },
      { say: 'Counting is half. The other half is the system around it. A date in your head, or only on your phone, is a date waiting to be missed.' },
      {
        say: 'Enter every deadline in the firm’s shared calendar, with the rule, the trigger date and who is responsible. Then reminders and a second check.',
        board: {
          title: 'Calendar habits',
          lines: [
            'Enter: date, rule, trigger date, who is responsible',
            'Reminders at, say, 14, 7, 3 and 1 days out',
            'Set an internal date two days earlier for review',
            'A second person checks every new entry',
            'Never delete a deadline. Mark it done, with initials.',
          ],
        },
      },
      {
        check: {
          ask: 'A paralegal puts a deadline only on her own phone. What is wrong with that?',
          replies: [
            'Nothing, if the reminder is loud',
            'Phones cannot count days',
            'Deadlines must be on paper',
            'No one else sees it, so if she is out sick the date can be missed',
          ],
          right: 3,
          why: 'A deadline belongs to the firm’s shared system, where the lawyer and a second person can see it. One person’s phone is a single point of failure.',
        },
      },
      { say: 'If you miss one, tell the lawyer right away. Hiding it makes it worse. Courts sometimes allow relief, but that is the lawyer’s call, never a promise.' },
      {
        note: {
          prompt: 'Write your own calendar routine for a new deadline: what you enter, when you remind, and who checks it.',
          example: 'Enter the date, rule and trigger in the shared calendar, set reminders at 14, 7, 3 and 1 days, set an internal date two days earlier, and ask a coworker to verify.',
        },
      },
      { pause: PAUSE },
      { say: 'That is PARA 201: know your line, open the file right, record your time, and never miss a date. A firm cannot do without a person who does all four.' },
    ],
    recap: [
      'Under Rule 6(a): skip the trigger day, count every day after it, count the last day, and roll a weekend or holiday to the next court day.',
      'Counting backward from a hearing moves a weekend date earlier. Mail service adds three days under Rule 6(d), and email does not.',
      'Statutes of limitations and local rules vary: look them up, never guess, and have the lawyer confirm.',
      'Enter every deadline in the shared calendar with the rule and the trigger, remind early, and have a second person check.',
    ],
    words: [
      { term: 'statute of limitations', means: 'the time limit set by law for filing a claim; after it runs the claim is usually barred' },
      { term: 'trigger date', means: 'the date of the event, such as service or entry of judgment, that starts a deadline running' },
      { term: 'docket', means: 'the firm’s or court’s calendar and record of deadlines and events in each case' },
      { term: 'default judgment', means: 'a judgment against a party who failed to respond in time' },
      { term: 'legal holiday', means: 'a day, such as Christmas, that does not count as a last day under the counting rules' },
      { term: 'service', means: 'the formal delivery of court papers to a party, which often starts a deadline' },
    ],
    homework: {
      deed: 'Build a deadline calendar and count three dates with Rule 6(a)',
      how: 'Put every due date from your classes this term in a calendar, with reminders 7 days and 2 days before. Then read Rule 6(a) and pick three start dates. For each, count 21 days the Rule 6(a) way (skip the trigger day), checking whether the last day is a weekend or a holiday. Compare each with a calendar app.',
      link: 'https://www.law.cornell.edu/rules/frcp/rule_6',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which of these may a paralegal NOT do, because it is the practice of law?',
    replies: [
      'Tell a client which settlement offer to accept',
      'Tell a client the time of her meeting with the lawyer',
      'Summarize a deposition for the lawyer',
      'Draft a letter for the lawyer to review and sign',
    ],
    right: 0,
    why: 'Telling a client what to do about a settlement is legal advice, which only a lawyer may give. The other tasks are delegated work or plain facts about the schedule.',
  },
  {
    ask: 'Why does a firm run a conflict check before it takes a new client?',
    replies: [
      'To learn how much the client can pay',
      'To set the hourly rate',
      'To see whether the firm acts for, or once acted for, the other side or others involved',
      'To decide who will sign the complaint',
    ],
    right: 2,
    why: 'A lawyer may not act against a current client or use a former client’s secrets. The check finds those problems before the firm commits.',
  },
  {
    ask: 'Under the federal rules, who must sign a pleading filed for a client?',
    replies: [
      'The paralegal who drafted it',
      'At least one attorney of record',
      'The client alone',
      'Whoever filed it with the clerk',
    ],
    right: 1,
    why: 'A pleading is signed by an attorney of record. A paralegal may draft it, but her signature does not meet the rule.',
  },
  {
    ask: 'A new client hands you a $2,500 check as an advance against future hourly fees. Where does it go?',
    replies: [
      'The firm’s operating account',
      'The lawyer’s personal account',
      'The client’s file, as a paper record',
      'The firm’s client trust account, until it is earned',
    ],
    right: 3,
    why: 'Advance client money belongs in the trust account until it is earned. Putting it in the firm’s own account is commingling, a serious ethics violation.',
  },
  {
    ask: 'A call with a client lasts 33 minutes. Rounded up to the next tenth of an hour, what do you record?',
    replies: ['0.6', '0.5', '0.3', '3.3'],
    right: 0,
    why: '33 ÷ 6 = 5.5 tenths, which rounds up to 6 tenths: 0.6 hour. Tenths are six minutes each, not ten.',
  },
  {
    ask: 'A paralegal bills $120 an hour and records 2.5 hours on a matter. What is the fee?',
    replies: ['$250', '$275', '$300', '$360'],
    right: 2,
    why: '2.5 × $120 = $300. A tenth of an hour at $120 is $12, so 25 tenths is 25 × $12 = $300.',
  },
  {
    ask: 'Which opening line best begins a client interview?',
    replies: [
      'Did the other side break the contract?',
      'Tell me what happened, starting wherever you like.',
      'Do you think you have a good case?',
      'Is this about money or about something else?',
    ],
    right: 1,
    why: 'An open question lets the client tell the story in her own order and may surface facts you did not know to ask about. The others are closed or invite a legal opinion.',
  },
  {
    ask: 'A defendant is served Thursday, October 2, 2025 and has 21 days to answer in federal court. What is the due date?',
    replies: ['October 22', 'October 24', 'October 25', 'October 23'],
    right: 3,
    why: 'Skip October 2. Day one is October 3, and day 21 is Thursday, October 23. Counting the service day gives October 22. October 23 is a weekday, not a holiday.',
  },
  {
    ask: 'Why do paralegals say they are paralegals when they speak to clients and the public?',
    replies: [
      'So no one believes she is a lawyer and relies on advice she cannot give',
      'Because the court requires it on every filing',
      'To raise the firm’s hourly rate',
      'To avoid being billed for her time',
    ],
    right: 0,
    why: 'A client who thinks she is speaking to a lawyer may rely on advice a paralegal cannot give. Saying so every time protects the client, the lawyer and the paralegal.',
  },
  {
    ask: 'What is the best practice when a new deadline comes in?',
    replies: [
      'Memorize it and remind the lawyer once',
      'Put it on your own phone calendar',
      'Enter it in the shared calendar with the rule, reminders and a second person to check',
      'Wait until the week it is due to add it',
    ],
    right: 2,
    why: 'A deadline needs a shared record, early reminders and a second pair of eyes. Memory and a single phone are single points of failure.',
  },
];
