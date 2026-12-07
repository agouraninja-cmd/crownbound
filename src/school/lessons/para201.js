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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'para201-5',
    title: 'Hard calls at the line: fact, information or advice?',
    minutes: 13,
    goals: [
      'Sort a tricky request into fact, general information or legal advice',
      'Relay a lawyer’s message without adding to it or explaining it',
      'Say no kindly, and say what happens next',
    ],
    steps: [
      {
        say: 'In Unit 1 you learned where the line is. Now we practice on the cases that sit right on it, because real days are full of them.',
        board: {
          title: 'PARA 201 · Lesson 5: Hard Calls',
          lines: [
            'Fact: a date, an address, a status the lawyer approved',
            'Information: how a process works, in general',
            'Advice: what THIS person should do',
            'You may give the first two. The third is the lawyer’s.',
          ],
        },
      },
      { say: 'Here is the test I use. If the answer would change if the client’s facts changed, I am probably applying law to her facts. That is advice.' },
      {
        say: 'Case one. A caller asks: “Do I need a lawyer to go to small claims court?” I may tell her many states let people appear without one.',
        board: {
          title: 'Case one: small claims',
          lines: [
            'OK: “Many states let people appear without a lawyer.”',
            'Not OK: “You don’t need one for your case.”',
            'The first is general information',
            'The second applies law to her facts',
          ],
        },
      },
      { say: 'I may not say “you don’t need one for your case.” Whether she needs one depends on her facts, and the answer is the lawyer’s.' },
      {
        say: 'Case two. Attorney Hale tells you to pass a message: “Do not post about the accident online.” May you relay it? Yes, as a messenger.',
        board: {
          title: 'Relay the message, do not improve it',
          lines: [
            'Say whose message it is: “Attorney Hale asked me to tell you…”',
            'Use her words, or words she approved',
            'Do not explain, soften or add to it',
            'If the client asks why, take the question back to her',
          ],
        },
      },
      { say: 'Staying quiet about the why is not rude. It is how you keep the lawyer’s judgment hers, and the client’s trust in the firm intact.' },
      { say: 'The danger is the helpful extra. “Hale says don’t post. I guess it could hurt your case.” That second sentence is your opinion, and it is advice.' },
      {
        check: {
          ask: 'A client asks why Attorney Hale told her not to post online. You were not told. What is the best reply?',
          replies: [
            '“Posts can be used against you. Delete the old ones too.”',
            '“It’s probably so the other side can’t use your words. I’d just follow it.”',
            '“That’s a good question for Attorney Hale. I’ll ask her to call you today.”',
            '“Don’t worry about it. Lawyers say that to everyone.”',
          ],
          right: 2,
          why: 'Why she gave the instruction is the lawyer’s judgment. Guessing is advice, and “delete the old ones” could even destroy evidence. Take the question back and get her an answer.',
        },
      },
      { say: 'The test also works in reverse. If the answer is the same for everyone, like an office’s hours, it is a fact or plain information. You may say it.' },
      { say: 'Hold that thought for case three. Not every request comes from a client, and that changes what you may do.' },
      {
        check: {
          ask: 'A caller asks for the office’s hours and whether the lawyer handles landlord disputes. What kind of request is this?',
          replies: [
            'Legal advice about her landlord',
            'Facts and general information you may give',
            'Unauthorized practice of law',
            'A conflict check',
          ],
          right: 1,
          why: 'Hours and whether the firm handles a kind of case are plain facts about the office. No law is applied to her situation, and she is not asking what to do.',
        },
      },
      { say: 'Case three. A woman who is not a client wants help with a court form. A firm’s paralegal cannot help her: that is advice, and she is no client.' },
      { say: 'A few states license limited roles for non-lawyers who help the public with forms. Check your state. In a firm, you work for a lawyer.' },
      { say: 'Case four. An adjuster calls with an offer on a client’s claim. Take the message and number. Do not accept, counter or say what is fair.' },
      { say: 'Some states let a paralegal pass along a lawyer’s settled position. Deciding what to ask or accept is the lawyer’s. When unsure, take a message.' },
      {
        say: 'Last, say no kindly. A flat refusal feels cold, and a client who feels brushed off may not tell the lawyer something important.',
        board: {
          title: 'A kind no, in three parts',
          lines: [
            '1. Say who you are: “I’m the paralegal.”',
            '2. Say what you cannot do, in plain words',
            '3. Say what happens next, and when',
            'Example: “I can’t advise on that. Attorney Hale will call you.”',
          ],
        },
      },
      {
        lab: {
          title: 'Sort the hard cards',
          at: 0,
          intro: 'Come to the demonstration table. Four harder cards from this week. For each one, decide what you may say.',
          steps: [
            {
              do: 'Read the first card',
              ask: 'A client asks: “What’s the court’s phone number?” What kind of request is this?',
              replies: ['A fact you may give', 'Legal advice', 'Unauthorized practice of law'],
              right: 0,
              why: 'A phone number is a plain fact. No law is applied to her situation, so you may say it.',
            },
            {
              do: 'Read the second card',
              ask: 'A client asks: “How long does a lawsuit usually take?” What is the safest answer?',
              replies: [
                '“Yours will take about six months.”',
                '“It varies a lot. Attorney Hale can tell you what to expect in your case.”',
                '“Don’t worry, it will be quick.”',
              ],
              right: 1,
              why: 'A guess about her case is a prediction, which is advice. Pointing her to the lawyer is honest and safe. A general answer is allowed only if the lawyer has approved it.',
            },
            {
              do: 'Read the third card',
              see: 'The client’s brother pushes: “You work for her. Just tell me what she told you.” You say you cannot discuss clients and take a message. The client’s secrets are hers, not yours, and his asking does not change that.',
            },
            {
              do: 'Read the fourth card',
              ask: 'The client says: “Just tell me quickly, off the record: do I have a case?” What do you do?',
              replies: [
                'Give your honest opinion, since it is off the record',
                'Say you can’t answer, and ask the attorney to speak with her',
                'Say yes, to keep her calm',
              ],
              right: 1,
              why: 'There is no “off the record” for legal advice. Your opinion on whether she has a case is still practicing law. Be warm, say no, and hand it to the lawyer.',
            },
          ],
          record: 'In your own words: what is the difference between information and advice?',
          after: 'Good. The pattern is always the same: would the answer change with her facts? If yes, it goes to the lawyer.',
        },
      },
      {
        note: {
          prompt: 'Write one sentence you could say to a client when she asks for advice, in your own voice.',
          example: 'I can’t advise you on that, but I’ll ask Attorney Hale to call you this afternoon.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          kind: 'write',
          title: 'Relay the lawyer’s message',
          prompt: 'Attorney Hale asked you to tell client Ms. Lee: “Do not talk to the other driver’s insurance company. Send any calls to me.” Write your message to Ms. Lee in two to four sentences, relaying it without adding advice of your own.',
          starter: 'Hi Ms. Lee, you should probably ignore their calls and delete anything you posted.',
          tests: [
            { name: 'Says the message is Attorney Hale’s', uses: 'Hale', flags: 'i' },
            { name: 'Says you are the paralegal', uses: 'paralegal', flags: 'i' },
            { name: 'Passes on the instruction: do not talk to the insurer', uses: '(not|n.?t|never) (to )?(talk|speak|discuss|communicate|respond)|no (calls|contact)|refer .{0,20}(calls|them)', flags: 'i' },
            { name: 'Says to send calls to the attorney', uses: '(send|refer|forward|direct|pass|route|give).{0,40}(Attorney|Hale|her|me)', flags: 'i' },
            { name: 'Adds no advice of your own', lacks: 'I (think|recommend|suggest|advise|would)|you should|you.?d better|delete|probably|I guess|in my opinion', flags: 'i' },
            { name: 'Two to four sentences', sentences: [2, 4] },
          ],
          hints: [
            'Begin with who you are and whose message it is: “I’m the paralegal. Attorney Hale asked me to tell you…”',
            'Then give her words: do not talk to the other driver’s insurance company, and send any calls to Attorney Hale.',
            'Stop there. Do not explain why and do not add any “you should.”',
          ],
          solution: 'Ms. Lee, this is the paralegal at Hale’s office. Attorney Hale asked me to tell you not to talk to the other driver’s insurance company. If they call you, please send the call to Attorney Hale.',
          review: 'A good answer says who is writing, credits the instruction to Attorney Hale, states the two parts of it (do not talk to the insurer, send calls to her) and stops. It must not guess at reasons, add steps like deleting posts, or predict the case.',
          after: 'That is a clean relay: her words, your name, nothing extra.',
        },
      },
    ],
    recap: [
      'Ask: would the answer change if her facts changed? If so, it is advice and belongs to the lawyer.',
      'You may give plain facts and approved general information. You may relay a lawyer’s message without adding to it.',
      'Never guess a reason, an outcome or a fair price. Take the question back to the lawyer.',
      'A good no has three parts: who you are, what you cannot do, and what happens next.',
    ],
    words: [
      { term: 'legal information', means: 'general facts about how the law or a process works, not tied to one person’s situation' },
      { term: 'relay', means: 'to pass a message along in the sender’s own words, adding and explaining nothing' },
      { term: 'adjuster', means: 'the insurance company’s employee who investigates a claim and makes settlement offers' },
      { term: 'prospective client', means: 'a person who has asked the firm for help but is not yet taken on' },
    ],
    homework: {
      deed: 'Write and sort ten requests a paralegal might hear',
      how: '1. Invent ten things a caller might ask a law office (use made-up people, no real cases).\n2. Label each: fact, general information, or advice.\n3. For each one you labeled advice, write the one-sentence reply you would give: who you are, what you cannot do, what happens next.\n4. Ask a friend to guess the label for three without seeing yours, and note where you disagreed.\nSave it as a one-page list.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'para201-6',
    title: 'Interviews that gather the facts',
    minutes: 13,
    goals: [
      'Handle a hard interview: a rambling client, a third person, a language barrier',
      'Turn a messy story into a short, dated, fact-only note',
      'Run a conflict check with every name variant',
    ],
    steps: [
      {
        say: 'Last time you learned the interview funnel. Real clients do not follow it. They ramble, cry, jump back, and bring a friend. This lesson is for that.',
        board: {
          title: 'PARA 201 · Lesson 6: Hard Interviews',
          lines: [
            'Let her talk, then steer',
            'Who is in the room matters',
            'Write facts, dated, with her words in quotes',
            'Run every name variant',
          ],
        },
      },
      { say: 'A client who rambles is usually anxious. Let her finish the first telling. Interrupt too soon and she skips what she thinks is unimportant.' },
      { say: 'Then steer back, kindly. “I want to make sure I have this right. Let’s go back to the day you moved in. What was the date?” Dates anchor everything.' },
      { say: 'A client who cries needs a pause, not a speech. Offer water, wait, and ask whether she wants to continue. Do not say it will be fine.' },
      {
        say: 'Who is in the room matters. A friend or relative sitting in can put the privilege at risk. Ask the lawyer about the rule where you work.',
        board: {
          title: 'Third persons and language',
          lines: [
            'A friend in the room may put privilege at risk',
            'Ask her kindly to wait outside, or ask the lawyer',
            'Do not use a child or a relative to interpret',
            'Ask the lawyer to arrange a qualified interpreter',
          ],
        },
      },
      { say: 'If the client speaks little English, do not guess what she means. A wrong word can change a fact. Ask the lawyer for a qualified interpreter.' },
      {
        check: {
          ask: 'A client brings her sister to the interview. The sister wants to stay and help. What is the safest step?',
          replies: [
            'Let her stay: family is always fine',
            'Politely ask the sister to wait outside, or check with the lawyer first',
            'Let her stay, and ask her to sign a form',
            'Cancel the interview',
          ],
          right: 1,
          why: 'A third person can put the privilege at risk, and the rule varies. Asking her to step out, or checking with the lawyer, protects the client at no cost.',
        },
      },
      {
        say: 'Now the note. A good note says what happened, in order, with dates. Where you can, put her exact words in quotes and mark what she saw herself.',
        board: {
          title: 'A fact-only note',
          lines: [
            'Date every page, and every event in it',
            'Who, what, when, where, how much',
            'Her exact words in quotes where they matter',
            'Saw / was told / thinks: keep them apart',
          ],
        },
      },
      { say: 'Keep three things apart: what she saw, what she was told, and what she thinks. “The landlord said repairs were done” is what she was told.' },
      {
        solve: {
          title: 'The gap in days',
          prompt: 'A client says she gave her landlord written notice of mold on February 3, 2026, and he first answered on March 5, 2026. How many days passed between the two dates?',
          answer: 30,
          unit: 'days',
          hints: [
            'February 2026 has 28 days. How many days from February 3 to March 3?',
            'February 3 to March 3 is 28 days. Then add the days from March 3 to March 5.',
          ],
          solution: 'Feb 3 to Mar 3 is 28 days (February has 28 days in 2026). Then 2 more days to Mar 5. 28 + 2 = 30 days.',
          after: 'Thirty days. A gap like that goes in the chronology so the lawyer sees it.',
        },
      },
      { say: 'Always ask about dates that could matter later: the event, the last contact, any paper she received. A running deadline may already be ticking.' },
      { say: 'You never tell her how long she has. You flag it to the lawyer the same day, in writing, with the dates she gave you.' },
      {
        say: 'Last, the conflict check. A name is not one spelling. People change names, use nicknames, and run businesses under other names.',
        board: {
          title: 'Search every variant',
          lines: [
            'Maiden and married names, nicknames, initials',
            'The business’s trade name and its legal name',
            'Owners, parent companies and affiliates',
            'The other side’s lawyer, and any known witnesses',
          ],
        },
      },
      { say: 'Say a client mentions “Ridgeview.” The lease may name Ridgeview Apartments LLC, owned by a person, run by a manager. Search all of those.' },
      { say: 'If the check finds a hit, you do not decide what it means. You stop and show it to the lawyer, who decides whether the firm can take the matter.' },
      {
        check: {
          ask: 'A client says her landlord is “Mr. Dale Orr, of Orr Properties.” Which names should you run in the conflict check?',
          replies: [
            'Only “Orr Properties”',
            'Only “Dale Orr”',
            'Dale Orr, Orr Properties, and any other name on the lease or its legal name',
            'Neither: check after the interview',
          ],
          right: 2,
          why: 'A conflict can hide behind any version of a name: the person, the trade name, the legal entity. Run each variant and any owner you can find before the full interview.',
        },
      },
      {
        note: {
          prompt: 'Write two open questions you could use to get a rambling client back to the dates.',
          example: 'Let’s go back to the day you moved in. What happened next, and when?',
        },
      },
      { pause: PAUSE },
      {
        code: {
          kind: 'write',
          title: 'Turn a story into a note',
          prompt: 'A client says: “My landlord is a crook. I moved in June 1, paid a $1,800 deposit, and moved out May 31 of the next year. He still hasn’t sent it back, and I bet he never will.” Write a short fact-only note, dated by the events, in three to five sentences.',
          starter: 'My landlord is a crook and he will never send the deposit back.',
          tests: [
            { name: 'Names the amount: $1,800', uses: '1,?800' },
            { name: 'Gives the move-in date: June 1', uses: 'June 1|6/1', flags: 'i' },
            { name: 'Gives the move-out date: May 31', uses: 'May 31|5/31', flags: 'i' },
            { name: 'Says what the client reports or states', uses: 'client (reports|states|says|told|stated)|she (reports|states|says|told|stated)|reports? that|states? that', flags: 'i' },
            { name: 'Leaves out insults and guesses', lacks: 'crook|never will|I bet|probably|obviously|liar|thief|scam', flags: 'i' },
            { name: 'Three to five sentences', sentences: [3, 5] },
          ],
          hints: [
            'Use the client’s reports: “The client states that she moved in June 1…”',
            'Give each fact its date and amount: moved in June 1, deposit $1,800, moved out May 31.',
            'Say the deposit has not been returned, but leave out “crook” and the guess about the future.',
          ],
          solution: 'The client states that she moved in on June 1 and paid an $1,800 deposit. She reports that she moved out on May 31 of the next year. She states that the landlord has not returned the deposit.',
          review: 'A good note gives who, what, when and how much (move-in June 1, deposit $1,800, move-out May 31, not returned), attributes each to the client, and leaves out the insult and the prediction. It should read as facts a lawyer could use.',
          after: 'Clean and usable. The lawyer can see what is known and what still needs asking.',
        },
      },
    ],
    recap: [
      'Let a rambling client finish, then steer back with dates. Pause for a client who is upset, and do not promise anything.',
      'A third person in the room may put the privilege at risk, and an interpreter should be arranged through the lawyer.',
      'Notes keep apart what she saw, what she was told and what she thinks, with every date.',
      'Run every name variant in the conflict check, and bring any hit to the lawyer. Never judge it yourself.',
    ],
    words: [
      { term: 'chronology', means: 'a list of events in the order they happened, each with its date' },
      { term: 'name variant', means: 'another form of a name: a nickname, a former name, a trade name or a legal name' },
      { term: 'affiliate', means: 'a company owned by, owning or under common ownership with another' },
      { term: 'secondhand fact', means: 'something the client was told by someone else, noted apart from what she saw herself' },
    ],
    homework: {
      deed: 'Turn a real story into a dated fact-only note',
      how: '1. Ask a friend or family member to tell you about a past problem (a dispute over a refund, a lease, a repair). No names of real third parties in what you save.\n2. Listen first without interrupting, then ask only open questions to fill the gaps.\n3. Write a note of five to eight sentences in date order, with amounts, and her exact words in quotes where they matter.\n4. Mark each fact: saw, was told, or thinks.\n5. List the name variants you would run in a conflict check.\nSave the note and the list.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'para201-7',
    title: 'Time entries and bills that survive a client’s questions',
    minutes: 13,
    goals: [
      'Round each entry to tenths and total a day without drifting',
      'Rewrite a vague or lumped entry so a client can follow it',
      'Draw fees and costs against a retainer and state the balance',
    ],
    steps: [
      {
        say: 'You can already convert minutes to tenths. Now we use it on a full day, where small mistakes pile up and the bill is read by the person paying it.',
        board: {
          title: 'PARA 201 · Lesson 7: Entries That Hold Up',
          lines: [
            'Round each entry, then add',
            'One task, one entry',
            'Say what, to what, and why',
            'Retainer: start, fees, costs, balance',
          ],
        },
      },
      { say: 'Time records are evidence. If a client disputes a bill, the firm shows the entries it wrote at the time. Good records win those arguments.' },
      { say: 'The first habit is order. Round each entry on its own, then add the rounded tenths. Do not add the minutes and round once.' },
      {
        say: 'Here is why it matters. Four entries: 14, 33, 7 and 58 minutes. Rounded one by one, they come to 0.3, 0.6, 0.2 and 1.0.',
        board: {
          title: 'Each entry, then add',
          lines: [
            '14 min → 0.3    33 min → 0.6',
            '7 min → 0.2     58 min → 1.0',
            'Total: 2.1 hours',
            'Wrong way: 112 min ÷ 6 = 18.7 → 1.9 hours',
          ],
        },
      },
      { say: 'The two answers differ by two tenths. The client sees each line, so the lines must add up to the total. Follow the firm’s policy, and be consistent.' },
      {
        solve: {
          title: 'A morning’s entries',
          prompt: 'A paralegal has entries of 14, 33, 7 and 58 minutes. Round each up to the next tenth, add them, and price the total at $150 an hour. What is the charge?',
          answer: 315,
          unit: 'dollars',
          accept: ['$315', '315.00'],
          hints: [
            'Round each entry first: 0.3, 0.6, 0.2 and 1.0.',
            'The rounded entries total 2.1 hours. Then multiply by $150.',
          ],
          solution: '14→0.3, 33→0.6, 7→0.2, 58→1.0. Total 2.1 hours. 2.1 × $150 = $315.',
          after: 'Three hundred fifteen. Notice it is $30 more than rounding the total once would give.',
        },
      },
      { say: 'The second habit: one task, one entry. Lumping several tasks into one block hides the time of each. Clients and courts push back on block billing.' },
      {
        check: {
          ask: 'Which entry is the best?',
          replies: [
            'Worked on file — 3.2',
            'Research, calls, drafting and filing for Obi matter — 3.2',
            'Drafted subpoena to Clinic A for medical records for Atty. Hale — 0.8',
            'Phone — 0.8',
          ],
          right: 2,
          why: 'It names one task, the document, who it was for and the person asking, with its own time. The others are vague or lumped and invite a client’s question.',
        },
      },
      {
        say: 'A good entry is short. It uses a strong verb, names what it was done to, and says why, without giving away private facts the client may see.',
        board: {
          title: 'Verbs that explain',
          lines: [
            'Drafted, reviewed, summarized, filed, called',
            'Then the object: the letter, the lease, the records',
            'Then the why: for Atty. Hale, to confirm the hearing',
            'Avoid: worked on, handled, attended to, misc.',
          ],
        },
      },
      {
        check: {
          ask: 'A paralegal spends 4 minutes forwarding a file to the lawyer and bills it at her paralegal rate. What is the right thought?',
          replies: [
            'Bill it: every minute is billable',
            'Record it, but the firm may treat it as clerical and not charge for it',
            'Never record anything under 6 minutes',
            'Add it to another entry without saying so',
          ],
          right: 1,
          why: 'Record it. Many firms treat purely clerical work as overhead, and courts have said clerical tasks are not billed at paralegal rates. The lawyer decides what to write off.',
        },
      },
      { say: 'Travel time, waiting time and clerical work have their own rules. Some firms bill travel at a reduced rate, and many do not bill clerical work at all.' },
      { say: 'If you spent time and the firm will not bill it, still record it, marked no charge. The lawyer decides what to write off, but she needs to see it.' },
      {
        code: {
          kind: 'write',
          title: 'Split a lumped entry',
          prompt: 'A paralegal wrote one entry: “Worked on Tran file: called clerk, drafted letter to landlord, filed notice — 2.0.” Rewrite it as three separate entries, one line each, with tenths that add up to 2.0. Give each a verb and an object.',
          starter: 'Worked on Tran file — 2.0',
          tests: [
            { name: 'Has an entry about the clerk', uses: 'clerk', flags: 'i' },
            { name: 'Has an entry about the letter to the landlord', uses: 'letter|landlord', flags: 'i' },
            { name: 'Has an entry about filing the notice', uses: 'notice|fil', flags: 'i' },
            { name: 'Shows tenths for each entry', count: '\\b\\d\\.\\d\\b', min: 3 },
            { name: 'Three lines', uses: '^[^\\n]+\\n[^\\n]+\\n[^\\n]+$' },
          ],
          hints: [
            'Write three lines, one per task. Start each with a verb: “Called,” “Drafted,” “Filed.”',
            'Give each its own tenths so they add up to 2.0, for example 0.3, 1.1 and 0.6.',
            'Example: “Called clerk to confirm hearing date — 0.3”',
          ],
          solution: 'Called clerk to confirm filing requirements for Tran notice — 0.3\nDrafted letter to landlord requesting repairs for Atty. Hale — 1.1\nFiled notice with court and confirmed receipt — 0.6',
          review: 'A good answer has three separate lines, each with a verb, an object and its own tenths, and the tenths total 2.0. It no longer lumps the work, and each line names what and why.',
          after: 'Three lines, three times, and every tenth explained.',
        },
      },
      { say: 'Watch for double entries. If a call runs across two matters, split the time between them. Never bill the same minutes to two clients.' },
      { say: 'Now the money. A retainer is an advance. The firm draws on it as fees and costs are earned, and the client should always know what is left.' },
      {
        say: 'The client’s statement shows the start, the fees, the costs and the balance. The balance is what the retainer still holds.',
        board: {
          title: 'Retainer statement',
          lines: [
            'Retainer held at start:   $3,000.00',
            'Fees this month:           $1,845.00',
            'Costs this month:             $62.00',
            'Balance held for client:   $1,093.00',
          ],
        },
      },
      {
        solve: {
          title: 'What is left in the retainer',
          prompt: 'A client’s retainer is $3,000. This month the firm earned $1,845 in fees and paid $62 in costs for her. How much of the retainer is still held for her?',
          answer: 1093,
          unit: 'dollars',
          accept: ['$1,093', '1093.00'],
          hints: [
            'Subtract the fees from the retainer.',
            'Then subtract the costs too. $3,000 − $1,845 = $1,155.',
          ],
          solution: '$3,000 − $1,845 = $1,155. Then $1,155 − $62 = $1,093.',
          after: 'Right. And if the balance runs low, the lawyer decides when to ask for more.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do firms round each entry and keep one task to an entry?',
          look: ['client', 'add up', 'each', 'clear', 'trust'],
          model: 'Rounding each entry keeps the lines on a bill adding up to the total, so the client can check it. One task to an entry lets the client and the lawyer see how long each thing took. Bills that are clear and honest are paid, and they hold up if a fee is questioned.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Round each entry to the next tenth, then add. Rounding the total once gives a different number.',
      'One task, one entry: a verb, an object and a reason, with its own time.',
      'Record every bit of time, even what the firm will not bill. The lawyer decides what to write off.',
      'A retainer statement runs: start, minus fees, minus costs, equals balance held for the client.',
    ],
    words: [
      { term: 'block billing', means: 'lumping several tasks into one time entry so the time of each cannot be seen' },
      { term: 'write-off', means: 'time the firm records but chooses not to charge' },
      { term: 'costs', means: 'out-of-pocket expenses paid for the client, such as filing fees and copies, billed apart from fees' },
      { term: 'retainer balance', means: 'the part of the client’s advance still held for her after fees and costs are drawn' },
    ],
    homework: {
      deed: 'Log one working day in tenths, one task per entry',
      how: '1. Pick a day and keep a timer or notepad for everything you do for school, work or a project.\n2. At the end, write each task as its own entry: date, verb + object + reason, minutes.\n3. Convert each entry to tenths, rounding each one up, then add the tenths.\n4. Compare with rounding the total minutes once, and write down the difference.\n5. Rewrite your vaguest entry so a stranger could understand it.\nSave the log as a one-page sheet.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'para201-8',
    title: 'Counting deadlines on harder dates',
    minutes: 14,
    goals: [
      'Count a deadline over a weekend or holiday, forward and backward',
      'Add the three days for service by mail in the right order',
      'Check your own count a second way',
    ],
    steps: [
      {
        say: 'You know the counting rule. Now we run it on the cases that cause misses: holidays, mail, and counting backward from a hearing.',
        board: {
          title: 'PARA 201 · Lesson 8: Harder Counts',
          lines: [
            'Forward: skip the trigger day, count every day',
            'Land on a weekend or holiday: go to the next open day',
            'Backward: go to the PREVIOUS open day',
            'Mail: finish 6(a), then add three days',
          ],
        },
      },
      { say: 'Quick refresher on Rule 6(a). Leave out the day of the trigger. Count every day, weekends too. Include the last day. Then check where it landed.' },
      { say: 'If the last day is a Saturday, Sunday or legal holiday, the period runs to the next day that is none of those. That is counting forward.' },
      {
        say: 'Worked case one. A complaint is served Friday, December 4, 2026. An answer is due in 21 days. Day one is Saturday, December 5.',
        board: {
          title: 'Served Fri Dec 4, 2026 · answer in 21 days',
          lines: [
            'Dec 4 + 21 days = Fri Dec 25 (Christmas)',
            'Legal holiday: move on',
            'Sat Dec 26, Sun Dec 27: not open',
            'Due Monday, Dec 28, 2026',
          ],
        },
      },
      { say: 'Count it a second way to be sure. Three weeks is exactly 21 days, so the deadline falls on the same weekday as service: a Friday.' },
      {
        solve: {
          title: 'Mailed discovery',
          prompt: 'Interrogatories are served by mail on Monday, March 2, 2026. Answers are due 30 days after service. Counting 30 days, then adding the 3 days for mail, and skipping a weekend if needed, which day of April is the deadline?',
          answer: 6,
          unit: 'April, day number',
          hints: [
            'Mar 2 + 30 days: March has 31 days, so Mar 2 + 29 is Mar 31, and +30 is April 1. Then add 3 days for mail.',
            'April 1 + 3 days is April 4. What day of the week is that in 2026? Move forward if it is a weekend.',
          ],
          solution: 'Mar 2 + 30 days = Wed Apr 1. Rule 6(d) adds 3 days: Sat Apr 4. A Saturday, so the period runs to Monday, April 6.',
          after: 'Monday, April 6. Always count first, add the mail days, then check the weekend.',
        },
      },
      {
        say: 'Here is the whole method in one place. Learn the order, because the order is where the errors hide.',
        board: {
          title: 'The order of a count',
          lines: [
            '1. Find the trigger date and the rule',
            '2. Count the days, leaving out the trigger day',
            '3. Add mail days, if the rule allows them',
            '4. Check weekend and holidays, forward or backward',
            '5. Count a second way, then calendar it',
          ],
        },
      },
      { say: 'Why that order? Rule 6(d) says the three days are added after the period would otherwise expire. Count, then add, then check for weekend or holiday.' },
      { say: 'The three days apply to service by mail, leaving the paper with the clerk, or another means the person agreed to. E-filing service gets no extra days.' },
      {
        check: {
          ask: 'A paper is served by email through the court’s e-filing system, and a response is due in 14 days. Do you add three days?',
          replies: [
            'Yes: all service adds three days',
            'No: electronic service no longer adds days, so count 14',
            'Yes, but only if it is a weekend',
            'Only if the court is closed',
          ],
          right: 1,
          why: 'Since 2016 Rule 6(d) no longer adds days for electronic service. The three days are for mail, leaving the paper with the clerk, and other agreed means.',
        },
      },
      { say: 'Now backward. Some rules count back from a hearing. A written motion must be served at least 14 days before the hearing under Rule 6(c)(1).' },
      {
        say: 'Count back, and if you land on a weekend or holiday, keep going backward to the previous open day. Never forward: that would be late.',
        board: {
          title: 'Backward: never forward',
          lines: [
            'Hearing Mon Sep 21, 2026. Motion due 14 days before.',
            'Sep 21 − 14 days = Mon Sep 7 (Labor Day)',
            'Holiday: go back. Sun Sep 6, Sat Sep 5: not open',
            'Due Friday, Sep 4, 2026',
          ],
        },
      },
      {
        solve: {
          title: 'Backward over a holiday',
          prompt: 'A hearing is on Monday, September 21, 2026. A motion must be served 14 days before. September 7 is Labor Day. Counting backward, which day of September is the last day to serve it?',
          answer: 4,
          unit: 'September, day number',
          hints: [
            '14 days before Sep 21 is Sep 7. Is it a day the court is open?',
            'Sep 7 is Labor Day, so go back. Sep 6 is a Sunday and Sep 5 is a Saturday. What is the next day back?',
          ],
          solution: 'Sep 21 − 14 days = Mon Sep 7, Labor Day. Counting backward past Sunday Sep 6 and Saturday Sep 5 lands on Friday, September 4.',
          after: 'Friday, September 4. Counting forward there would be a missed deadline.',
        },
      },
      {
        check: {
          ask: 'A rule gives 14 days from service on Tuesday, June 2, 2026. Which date do you reach before checking weekends or holidays?',
          replies: ['June 15', 'June 16', 'June 17', 'June 14'],
          right: 1,
          why: 'Leave out June 2 and count 14 days: day one is June 3 and day 14 is June 16. Two weeks from a Tuesday is a Tuesday.',
        },
      },
      { say: 'Common mistakes: counting the trigger day, skipping weekends mid-count, and forgetting that a holiday pushes the end to the next open day.' },
      { say: 'Another is trusting a date a program gave you without reading the rule. Software helps, but the rule and the trigger date are yours to check.' },
      {
        solve: {
          title: 'The last day to answer',
          prompt: 'A summons and complaint are served on Wednesday, October 21, 2026. The answer is due 21 days later. November 11 is Veterans Day, a federal holiday. Which day of November is the last day?',
          answer: 12,
          unit: 'November, day number',
          hints: [
            'Three weeks after a Wednesday is a Wednesday. Which date is that?',
            'Oct 21 + 21 days is Nov 11. That is Veterans Day, so the period runs on. What is the next open day?',
          ],
          solution: 'Oct 21 + 21 days = Wed Nov 11, Veterans Day, a legal holiday. The period runs to the next day that is not a weekend or holiday: Thursday, November 12.',
          after: 'Thursday, November 12. Counting twice, forward and by weeks, caught the holiday.',
        },
      },
      {
        note: {
          prompt: 'Write your own three-step check for a deadline: how you would count it, and how you would count it a second way.',
          example: 'Count forward by days, count again by weeks, check the weekday, then ask the lawyer to confirm.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Forward counts that end on a weekend or holiday run to the next open day. Backward counts go to the previous open day.',
      'Count first, add three days for mail second, then check for a weekend or holiday.',
      'Check every count a second way, such as by weeks, and never take a program’s date without the rule.',
      'Electronic service adds no days. Mail, leaving with the clerk and agreed means do.',
    ],
    words: [
      { term: 'trigger date', means: 'the event that starts a deadline running, such as the day of service' },
      { term: 'counting backward', means: 'counting days before an event, such as a hearing, so a weekend moves the date earlier' },
      { term: 'legal holiday', means: 'a day, under the rule, on which a period cannot end: federal holidays and some others' },
      { term: 'second check', means: 'counting a date by another method, or having another person count it, to catch a mistake' },
    ],
    homework: {
      deed: 'Count five deadlines two ways and write them on a calendar',
      how: '1. Open the free text of Federal Rule of Civil Procedure 6 and read section (a).\n2. Invent five made-up trigger dates in the coming year (for example, service on March 9 with a 21-day answer).\n3. Count each forward by days, then check by weeks. Note any weekend or legal holiday.\n4. Add one made-up mail service and one backward count from a hearing.\n5. Put the five dates on a calendar with the rule beside each. Have someone else check one.',
      link: 'https://www.law.cornell.edu/rules/frcp/rule_6',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'para201-9',
    title: 'On the job: opening a new matter, start to finish',
    minutes: 14,
    goals: [
      'Work through a firm’s new-matter checklist in its proper order',
      'Handle a conflict-check hit by stopping and escalating it',
      'Hand a ready file to the lawyer with a short, clear email',
    ],
    steps: [
      {
        say: 'Now we leave practice and go to work. It is Monday morning. A woman named Dana Ruiz called on Friday, and her file lands on your desk.',
        board: {
          title: 'PARA 201 · Lesson 9: A New Matter',
          lines: [
            'Case: Dana Ruiz, a held security deposit',
            'The other side: Ridgeview Apartments LLC',
            'Your job: the new-matter checklist',
            'Your result: a handoff email to Attorney Hale',
          ],
        },
      },
      { say: 'Most firms keep records in practice-management software, like Clio or MyCase. It holds contacts, matters, time, bills and the calendar together.' },
      { say: 'Software will not do your thinking, but it keeps you from forgetting a step. A good firm also has a paper or digital checklist for every new matter.' },
      {
        say: 'Here is the usual order. It is the order for a reason: each step protects the one after it.',
        board: {
          title: 'The new-matter checklist',
          lines: [
            '1. Prospective-client intake: names and a short summary',
            '2. Conflict check, and a lawyer’s clearance',
            '3. Engagement letter, signed; retainer to trust',
            '4. New-matter form, number, folders; 5. Calendar',
          ],
        },
      },
      { say: 'Step one is short: her name, phone, the landlord’s name and a one-line summary. The full story waits until the conflict check clears.' },
      {
        say: 'Step two. You search the firm’s database for Ruiz, Ridgeview Apartments LLC, and the names of its owner and manager. Suppose one name hits.',
        board: {
          title: 'The check finds a hit',
          lines: [
            '“Ridgeview Apartments LLC” appears in the database',
            'It was a client in a 2023 matter, now closed',
            'You do NOT decide what this means',
            'You stop, and show it to Attorney Hale',
          ],
        },
      },
      { say: 'A former client’s secrets cannot be used against that client. Whether this is a conflict is a legal question, so the lawyer decides, in writing.' },
      {
        check: {
          ask: 'The conflict check shows Ridgeview was a firm client two years ago. What do you do?',
          replies: [
            'Open the file anyway and mention it later',
            'Tell Ms. Ruiz the firm cannot take her case',
            'Stop, and bring the hit to Attorney Hale with the details',
            'Delete the hit from the database',
          ],
          right: 2,
          why: 'Only the lawyer decides whether a former client creates a conflict. You report the hit with the matter, dates and names. Telling the client no is also the lawyer’s decision.',
        },
      },
      { say: 'If the lawyer clears it, she notes why in the file. If she declines, a letter goes out the same day. Nothing opens until she says yes.' },
      {
        check: {
          ask: 'When may the firm begin substantive work for Ms. Ruiz?',
          replies: [
            'Once she has called the firm',
            'After the conflict check is cleared by the lawyer and the engagement letter is signed',
            'As soon as the retainer check clears the bank',
            'After the first letter is drafted',
          ],
          right: 1,
          why: 'Work begins after the lawyer clears the conflict and the client signs the engagement letter, which sets the scope and fee. A call alone makes her a prospective client, not yet a client.',
        },
      },
      { say: 'Step three. The engagement letter names the client, the scope, the fee and the retainer. The client signs before the firm does substantive work.' },
      { say: 'Any retainer goes straight to the firm’s trust account and is posted to a ledger for Ruiz alone. It is her money until it is earned.' },
      {
        lab: {
          title: 'Open the Ruiz matter',
          at: 2,
          intro: 'Come to the research slates. The Ruiz packet is open on one. Work through it, one step at a time.',
          steps: [
            {
              do: 'Check the intake sheet',
              ask: 'The sheet has Ruiz’s name, phone, and “landlord kept my deposit.” What is still missing before the conflict check?',
              replies: [
                'The date of the lease',
                'The landlord’s full name and its owner or manager',
                'What she hopes to win',
              ],
              right: 1,
              why: 'The conflict check searches names. You need the other side’s legal name, owner and manager. Dates and goals can wait for the full interview.',
            },
            {
              do: 'Run the conflict search',
              see: 'You search three names. Two return nothing. One matches a closed matter. You print the result and write down the matter number and its dates.',
            },
            {
              do: 'Take the hit to the lawyer',
              see: 'Attorney Hale reads it. She says Ridgeview’s parent company was the client, and that this matter is unrelated, so she clears it in writing. You file her note.',
            },
            {
              do: 'Open the matter',
              ask: 'The retainer check is $1,500. Where does it go?',
              replies: [
                'The firm’s operating account',
                'The trust account, and a ledger in Ruiz’s name',
                'The lawyer’s desk drawer',
              ],
              right: 1,
              why: 'An advance fee is the client’s money until earned. It belongs in the trust account with its own ledger. Putting it in the operating account is a serious violation.',
            },
            {
              do: 'Set up the file',
              see: 'You create the matter number, the folders (correspondence, pleadings, discovery, research, billing) and a file index. You add the intake date to the calendar.',
            },
          ],
          record: 'In your own words: why does the conflict check come before the full interview?',
          after: 'That is a file ready for work, and every step has its paper.',
        },
      },
      { say: 'Step five. Before you hand off, list the dates you have heard: the lease, a notice, the move-out. Give that list to the lawyer.' },
      {
        say: 'The handoff email is short. The lawyer should be able to read it in a minute and know what is done and what needs her.',
        board: {
          title: 'A handoff email',
          lines: [
            'Subject: Ruiz / Ridgeview — file open, needs your review',
            'Done: conflict cleared, engagement signed, retainer posted',
            'Dates to watch: lease end May 31; notice sent June 4',
            'Needs you: scope of first letter; call with client',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you stop and escalate a conflict hit instead of deciding what it means?',
          look: ['lawyer', 'conflict', 'client', 'former', 'confidential', 'decide'],
          model: 'Whether a hit is a conflict depends on how the matters relate and on the rules for former clients, which is a legal judgment. I report what I found, with names and dates, and the lawyer decides and writes it down. Guessing wrong could harm a client or the firm.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          kind: 'write',
          title: 'Write the handoff email',
          prompt: 'You have opened the Ruiz matter: the conflict was cleared by Attorney Hale, the engagement letter is signed and a $1,500 retainer is in trust. The lease ended May 31. Write a handoff email to Attorney Hale in three to five sentences. Say what is done, give the date to watch, and say what you need from her.',
          starter: 'File is open.',
          tests: [
            { name: 'Says the conflict check is cleared', uses: 'conflict', flags: 'i' },
            { name: 'Says the engagement letter is signed', uses: 'engagement|signed', flags: 'i' },
            { name: 'Mentions the $1,500 retainer in trust', uses: '1,?500|retainer|trust', flags: 'i' },
            { name: 'Gives the date to watch: May 31', uses: 'May 31|5/31', flags: 'i' },
            { name: 'Says what you need from her', uses: 'need|please|review|call|confirm|decide|let me know|next step', flags: 'i' },
            { name: 'Three to five sentences', sentences: [3, 5] },
          ],
          hints: [
            'Lead with what is done: conflict cleared, engagement letter signed, retainer in trust.',
            'Then the date to watch: the lease ended May 31.',
            'End with the ask: “Please review the file and tell me what first letter to draft.”',
          ],
          solution: 'The Ruiz matter is open: your conflict clearance is in the file, the engagement letter is signed, and her $1,500 retainer is posted to trust. The lease ended May 31, so please note that date when you review. Please tell me what first letter to draft and when you want to call her.',
          review: 'A good handoff says what is done (conflict cleared, engagement signed, retainer in trust), names the date to watch (lease ended May 31) and asks for something specific. It is brief and has no legal opinion.',
          after: 'The lawyer can act on that in a minute. That is a good handoff.',
        },
      },
    ],
    recap: [
      'A new matter follows an order: intake, conflict check and clearance, engagement and retainer, file setup, calendar.',
      'A conflict hit is never yours to judge. Stop, document it and take it to the lawyer, who decides in writing.',
      'A retainer goes into the trust account with a ledger of its own, never into the firm’s operating account.',
      'Hand off with a short email: what is done, the dates to watch, and what you need from the lawyer.',
    ],
    words: [
      { term: 'practice-management software', means: 'a program that holds a firm’s contacts, matters, time, bills and calendar, such as Clio or MyCase' },
      { term: 'new-matter form', means: 'the sheet that opens a file: client, other side, matter number, lawyer and fee terms' },
      { term: 'file index', means: 'a list of what is in a file and where, kept up to date as papers come in' },
      { term: 'handoff', means: 'a short message that tells the lawyer what is done and what needs her' },
    ],
    homework: {
      deed: 'Build a new-matter checklist and fill it in for a made-up client',
      how: '1. Invent a client and a dispute (no real people or cases).\n2. Write a one-page new-matter checklist: intake, conflict check, clearance, engagement, retainer, folders, calendar.\n3. Fill it in for your made-up matter, including the names you would run in a conflict check.\n4. Write a four-sentence handoff email to a pretend lawyer.\nSave the checklist and the email as one document.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'para201-10',
    title: 'On the job: the pre-bill review and the trust ledger',
    minutes: 14,
    goals: [
      'Review a draft bill and catch the entries that would draw questions',
      'Explain why the trust account must match the client ledgers',
      'Report a problem to the billing attorney in writing, right away',
    ],
    steps: [
      {
        say: 'Month end. The software drafts each client’s bill, called a pre-bill. Before it goes out, a person reads every line. Often that is you.',
        board: {
          title: 'PARA 201 · Lesson 10: Pre-Bill and Trust',
          lines: [
            'Case: the month’s pre-bill for Tran',
            'Your job: read it, flag it, report it',
            'And: check that trust matches the ledgers',
            'Result: an email to the billing attorney',
          ],
        },
      },
      { say: 'You are looking for what a client would question, or a court would cut. Reading a bill as the client reads it is the whole skill.' },
      {
        say: 'Here are the entries I flag first. Each one is a real kind of mistake, and each costs the firm money or trust.',
        board: {
          title: 'Flag these entries',
          lines: [
            'Vague: “worked on file,” “misc.”',
            'Lumped: several tasks, one time',
            'Duplicate: the same call entered twice',
            'Clerical work at a paralegal’s rate',
            'Time after the retainer or budget ran out',
          ],
        },
      },
      { say: 'Most firms bill by timekeeper: the lawyer at her rate, the paralegal at hers. Billing a task at the wrong person’s rate is another thing to flag.' },
      { say: 'You do not delete an entry to fix it. You flag it and send it to the billing attorney, who decides to correct it, reduce it or write it off.' },
      { say: 'Why not just fix it yourself? Billing is the lawyer’s decision, and the record must show who changed what. A quiet edit looks like hiding something.' },
      {
        check: {
          ask: 'You see two identical entries: “Call with client, 0.5,” same date, same timekeeper. What do you do?',
          replies: [
            'Delete one without telling anyone',
            'Flag both as a possible duplicate and ask the billing attorney',
            'Leave both: the client will not notice',
            'Add them together as one entry',
          ],
          right: 1,
          why: 'It may be a true duplicate or two real calls. You cannot know, so you flag it. The billing attorney decides, and the flag leaves a clear record.',
        },
      },
      { say: 'Now the other side of the money: the client trust account. It holds clients’ advances. The firm may not mix it with its own money.' },
      {
        say: 'The firm keeps a ledger for each client. Money in, money out, balance. The ledgers must always add up to what the bank holds.',
        board: {
          title: 'Three-way reconciliation',
          lines: [
            '1. Bank balance, less checks out, plus deposits in transit',
            '2. The firm’s trust journal (all clients together)',
            '3. The sum of the individual client ledgers',
            'All three must match. Many states require it monthly.',
          ],
        },
      },
      {
        say: 'Why is the trust account so strict? Because the money is the client’s. Using it for the firm, even briefly, is called commingling or conversion.',
        board: {
          title: 'Never with trust money',
          lines: [
            'Never pay the firm’s own bills from it',
            'Never deposit the firm’s own money into it',
            'Never take fees before they are earned',
            'Lawyers have lost licenses over all three',
          ],
        },
      },
      { say: 'Check your state’s rule for how often to reconcile and who must review it. Most expect a lawyer to oversee the account, even if you do the math.' },
      {
        solve: {
          title: 'Does trust match?',
          prompt: 'The bank statement shows $18,200 in the trust account. Checks of $1,150 have been written but not yet cashed. The client ledgers are Ruiz $3,000, Tran $8,500 and Okafor $5,550. What is the bank balance after subtracting outstanding checks?',
          answer: 17050,
          unit: 'dollars',
          accept: ['$17,050', '17050.00'],
          hints: [
            'Outstanding checks have been written, so the money is already committed. Subtract them from the bank balance.',
            '$18,200 − $1,150 = ?',
          ],
          solution: '$18,200 − $1,150 = $17,050. The ledgers total $3,000 + $8,500 + $5,550 = $17,050, so the account matches.',
          after: 'Seventeen thousand fifty on both sides. That is a clean month.',
        },
      },
      { say: 'Now suppose the ledgers added to $17,350. You are $300 off. Never plug the difference or move money to make it match. You stop and tell the lawyer.' },
      {
        check: {
          ask: 'The ledgers total $300 more than the adjusted bank balance. What do you do?',
          replies: [
            'Move $300 from the firm’s account to cover it',
            'Adjust a ledger by $300 so the numbers match',
            'Stop, write down what you found, and report it to the responsible lawyer today',
            'Wait until next month to see if it fixes itself',
          ],
          right: 2,
          why: 'A shortage in trust may mean a client’s money is missing, which is a serious ethics matter. Do not cover it or hide it. Report the exact figures to the lawyer in writing right away.',
        },
      },
      { say: 'Your report is facts: which accounts, dates and exact amounts, and what you already checked. No guesses about blame or who erred.' },
      {
        note: {
          prompt: 'Write two sentences you could use at the top of an email reporting a billing or trust problem.',
          example: 'Attorney Chen, while reviewing the Tran pre-bill I found two entries that look like duplicates. Details are below, and I have changed nothing.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          kind: 'write',
          title: 'Report the pre-bill problems',
          prompt: 'In the Tran pre-bill you found two identical entries (“Call with client, 0.5,” on June 3) and a vague entry (“Worked on file, 2.0,” on June 9). Write an email to the billing attorney, Attorney Chen, in three to five sentences. Describe each issue, say you changed nothing, and ask what she wants done.',
          starter: 'There are mistakes in the bill.',
          tests: [
            { name: 'Addresses the billing attorney', uses: 'Chen|attorney', flags: 'i' },
            { name: 'Describes the possible duplicate: June 3', uses: 'June 3|6/3|duplicate|twice|identical', flags: 'i' },
            { name: 'Describes the vague entry: June 9', uses: 'June 9|6/9|vague|worked on file', flags: 'i' },
            { name: 'Says you changed nothing', uses: 'not changed|haven.?t changed|have not changed|changed nothing|did not (change|edit|delete)|didn.?t (change|edit|delete)|(no|nothing).{0,15}(changed|edited|deleted)|left (them|it|both).{0,15}(as|unchanged)', flags: 'i' },
            { name: 'Asks what she wants done', uses: 'please|how would you like|what would you like|would you like|let me know|advise me|tell me|your decision|instruct', flags: 'i' },
            { name: 'Three to five sentences', sentences: [3, 5] },
          ],
          hints: [
            'Name the two problems with their dates: the identical calls on June 3, and the vague 2.0 on June 9.',
            'Say plainly that you have changed nothing.',
            'End by asking what she wants done: correct, reduce or write off.',
          ],
          solution: 'Attorney Chen, while reading the Tran pre-bill I found two identical entries on June 3, “Call with client, 0.5,” which may be a duplicate. I also found a vague entry on June 9, “Worked on file, 2.0.” I have not changed either one. Please let me know how you would like to handle them.',
          review: 'A good email names both issues with dates and exact wording, says nothing was changed, avoids blame or guesses and ends with a clear question. It reads as facts a busy lawyer can act on.',
          after: 'Clear, factual and complete. That is a message a billing attorney is glad to get.',
        },
      },
    ],
    recap: [
      'Read a pre-bill the way the client will: flag vague, lumped, duplicate and misplaced entries, and send them to the billing attorney.',
      'Do not quietly edit a bill. Flag it so the record shows who decided what.',
      'The bank balance less outstanding checks, the trust journal and the client ledgers must all match, and many states require a monthly check.',
      'A shortage is reported to the lawyer in writing at once, with exact figures. Never cover it.',
    ],
    words: [
      { term: 'pre-bill', means: 'the draft bill a firm reviews line by line before it is sent to the client' },
      { term: 'client trust account', means: 'a bank account that holds clients’ money apart from the firm’s own' },
      { term: 'outstanding check', means: 'a check written but not yet cashed, so the bank has not yet paid it' },
      { term: 'three-way reconciliation', means: 'matching the bank balance, the trust journal and the client ledgers against each other' },
    ],
    homework: {
      deed: 'Review a made-up pre-bill and write up what you find',
      how: '1. Write a made-up pre-bill with eight time entries (use invented people).\n2. Put in at least four problems: a vague entry, a lumped one, a duplicate and a clerical task at a paralegal rate.\n3. Swap with a friend, or leave it a day, then review it cold.\n4. Write a short email to a pretend billing attorney that lists each issue and says what you changed (nothing).\nSave the bill and the email.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'para201-11',
    title: 'On the job: docketing a case from the summons',
    minutes: 14,
    goals: [
      'Read a summons and find the trigger date and the response time',
      'Enter a deadline with the rule, a reminder trail and a second check',
      'Tell the lawyer, in writing, what you calendared and what you assumed',
    ],
    steps: [
      {
        say: 'It is Friday. Our client, Mr. Ames, has brought in a summons and complaint a process server handed him. You are the docketing paralegal.',
        board: {
          title: 'PARA 201 · Lesson 11: Docketing',
          lines: [
            'Case: Ames is served with a lawsuit',
            'Served: Thursday, October 1, 2026',
            'Your job: calendar every date it sets running',
            'Result: a docket memo to Attorney Hale',
          ],
        },
      },
      { say: 'Docketing means entering dates in the firm’s official calendar. A date missed there is a date the whole firm has missed.' },
      {
        say: 'First, read the summons. It tells the defendant how long to answer and where. You are hunting for three facts.',
        board: {
          title: 'Read the summons',
          lines: [
            '1. When was it served? (the trigger date)',
            '2. How long to respond? (the rule, usually in the summons)',
            '3. Served how, and on whom?',
            'Write each down with the page it came from',
          ],
        },
      },
      { say: 'Do not wait for the lawyer to ask. Docketing is the one job where doing it the same day, even a Friday evening, is part of the work.' },
      { say: 'Put the lawyer on the loop early. A clock that started on Thursday should be on her desk Friday, not found on the last day.' },
      { say: 'In federal court, a defendant has 21 days after being served to answer, unless the rule says otherwise. If service was waived, the time is longer.' },
      { say: 'State courts set their own times, often 20 or 30 days. You never guess. You read the summons and that court’s rules.' },
      {
        say: 'Service has to be made properly. A summons may be handed to the defendant, left at his home with an adult, or given to a company’s registered agent.',
        board: {
          title: 'Who may be served',
          lines: [
            'The defendant, in person',
            'An adult at his home (rules differ by state)',
            'A company’s registered agent',
            'The proof of service tells you which one it was',
          ],
        },
      },
      { say: 'The date of service is not the day it reached the lawyer. A paper handed to the client starts the clock then, not when the firm sees it.' },
      {
        check: {
          ask: 'A summons is served on the client on Thursday, October 1, but the client brings it to the firm on Monday, October 5. What is the trigger date?',
          replies: [
            'October 5, when the firm got it',
            'October 1, the date of service on the client',
            'The date the complaint was filed',
            'Whenever the lawyer decides',
          ],
          right: 1,
          why: 'The time runs from service on the defendant, not from when the firm sees the paper. Reading the proof of service for the true date protects the client.',
        },
      },
      {
        lab: {
          title: 'Docket the Ames summons',
          at: 0,
          intro: 'Come to the demonstration table. The Ames summons is laid out with the firm’s calendar beside it. Work through it step by step.',
          steps: [
            {
              do: 'Find the trigger date',
              see: 'The proof of service says the summons was handed to Mr. Ames on Thursday, October 1, 2026. That is the trigger date, so you write it down with its page.',
            },
            {
              do: 'Count the deadline',
              ask: 'The answer is due 21 days after service. Counting from October 1, what is the date?',
              replies: ['October 21', 'October 22', 'October 23'],
              right: 1,
              why: 'Leave out October 1 and count 21 days: day one is October 2, and day 21 is October 22. Three weeks after a Thursday is a Thursday, and it is not a holiday.',
            },
            {
              do: 'Set the reminders',
              see: 'You enter the due date, then reminders at 14, 7 and 3 days before, and a draft date a week before for the lawyer to see a first draft. Each entry carries the rule and your initials.',
            },
            {
              do: 'Get a second check',
              ask: 'Who should check your count before it is final?',
              replies: [
                'No one: you counted it',
                'A second person, or the lawyer, counting independently',
                'The process server',
              ],
              right: 1,
              why: 'A second set of eyes catches a miscounted holiday or a wrong trigger date. Many firms require a second check on every deadline, and malpractice insurers like it.',
            },
          ],
          record: 'In your own words: what goes into one calendar entry besides the date?',
          after: 'That is a docketed deadline. Anyone opening the calendar can see what it is, why and who owns it.',
        },
      },
      {
        check: {
          ask: 'A summons says to answer in 21 days. Which entry on the firm calendar is best?',
          replies: [
            'Ames — answer due soon',
            'Ames — answer due Oct 22 (21 days from Oct 1 service); remind 14, 7, 3',
            'Oct 22',
            'Ames lawsuit — call client',
          ],
          right: 1,
          why: 'It gives the date, the rule, the trigger, the reminders and the owner, so anyone can recount it. The other entries could not be checked and one has no date at all.',
        },
      },
      { say: 'A calendar entry holds more than the date. Put in the matter, the rule or the court’s order, the trigger date, who is responsible and the reminders.' },
      { say: 'The complaint may start other clocks, like a date to move the case to another court. Those are the lawyer’s calls, so ask her to name them.' },
      {
        solve: {
          title: 'The answer date',
          prompt: 'The Ames summons was served on Thursday, October 1, 2026. The answer is due 21 days after service. October 22 is not a weekend or a legal holiday. Which day of October is the answer due?',
          answer: 22,
          unit: 'October, day number',
          hints: [
            'Three weeks after a Thursday lands on a Thursday.',
            'October 1 + 21 days = October 22. Check that it is not a weekend or holiday.',
          ],
          solution: 'Leave out the trigger day, October 1. Day 21 is October 22, a Thursday, and not a legal holiday. The answer is due October 22.',
          after: 'October 22. Counted by days and by weeks, and the two agree.',
        },
      },
      {
        say: 'Now the docket memo. It is the written record of what you did and what you assumed. If the date is ever questioned, this memo is your proof.',
        board: {
          title: 'The docket memo',
          lines: [
            'Matter, court, date and manner of service',
            'The rule or order, and the date you counted',
            'The reminders you set, and who checked',
            'Your assumptions, and what you need confirmed',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a docket entry need the rule, the trigger date and a second check, not just the due date?',
          look: ['rule', 'trigger', 'check', 'miss', 'proof', 'lawyer'],
          model: 'The due date alone cannot be checked. With the rule and the trigger date, anyone can recount it and catch a mistake. A second person checking is how firms keep a miscount from becoming a missed deadline, and the entry is proof of what was done.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          kind: 'write',
          title: 'Write the docket memo',
          prompt: 'Write a docket memo to Attorney Hale in three to five sentences. Mr. Ames was served Thursday, October 1, 2026. The answer is due 21 days later, on October 22. You set reminders at 14, 7 and 3 days. Say what you counted, what you set, and ask her to confirm.',
          starter: 'Ames has a deadline.',
          tests: [
            { name: 'Gives the service date: October 1', uses: 'October 1|Oct\\.? 1|10/1', flags: 'i' },
            { name: 'Gives the due date: October 22', uses: 'October 22|Oct\\.? 22|10/22', flags: 'i' },
            { name: 'Names the 21-day rule', uses: '21', flags: 'i' },
            { name: 'Says the reminders were set', uses: 'remind', flags: 'i' },
            { name: 'Asks her to confirm', uses: 'confirm|please (check|verify|review)|let me know|verify', flags: 'i' },
            { name: 'Three to five sentences', sentences: [3, 5] },
          ],
          hints: [
            'Begin with the facts: served October 1, answer due 21 days later, October 22.',
            'Say what you set: reminders at 14, 7 and 3 days before.',
            'Ask her to confirm the count, and the answer date, and whether any other dates apply.',
          ],
          solution: 'Mr. Ames was served on Thursday, October 1, 2026, and I counted 21 days to an answer date of October 22. I set reminders at 14, 7 and 3 days before. Please confirm the count and tell me whether any other dates apply.',
          review: 'A good memo gives the service date, the rule and the due date, says which reminders were set and asks the lawyer to confirm the count and name any other dates. It is brief and has no legal opinions.',
          after: 'The lawyer now has the date, the proof and a question to answer. That is docketing done right.',
        },
      },
    ],
    recap: [
      'Read the summons for the service date, the response time and how it was served. The clock runs from service on the defendant.',
      'A calendar entry holds the matter, the rule, the trigger date, the owner and reminders, not only the due date.',
      'Count it two ways, get a second check, and ask the lawyer to name any other dates the case sets running.',
      'Send a short docket memo: what you counted, what you set, and what you need confirmed.',
    ],
    words: [
      { term: 'docket', means: 'to enter a date and its details in the firm’s or the court’s official calendar' },
      { term: 'proof of service', means: 'the paper in which the server swears when, where and on whom a summons was served' },
      { term: 'tickler', means: 'a reminder trail of dates set ahead of a deadline so it is never a surprise' },
      { term: 'docket memo', means: 'a short note recording what was counted, what was calendared and what was assumed' },
    ],
    homework: {
      deed: 'Docket three made-up deadlines with a full entry and a memo',
      how: '1. Invent three papers served on three days (for example a summons on October 1, discovery by mail on November 9, a motion with a hearing on January 12).\n2. For each, write a calendar entry: matter, rule, trigger date, due date, owner, reminders at 14, 7 and 3 days.\n3. Count each two ways and have someone else check one.\n4. Write a four-sentence docket memo for all three.\nPut the entries in a free calendar or spreadsheet and save the memo.',
      link: 'https://www.law.cornell.edu/rules/frcp/rule_12',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'para201-12',
    title: 'On the job: when something goes wrong',
    minutes: 14,
    goals: [
      'Say what to do first when you find a mistake, yours or another’s',
      'Handle a misdirected or privileged document correctly',
      'Write an incident note that is honest, factual and fast',
    ],
    steps: [
      {
        say: 'Everyone in an office makes mistakes. A good paralegal is not one who never does. She is the one who acts well in the first hour.',
        board: {
          title: 'PARA 201 · Lesson 12: When It Goes Wrong',
          lines: [
            'Stop. Do not make it worse.',
            'Tell the lawyer at once, in person or by phone',
            'Write the facts down the same day',
            'Never hide it, never blame, never guess',
          ],
        },
      },
      { say: 'Why tell at once? Many mistakes can be repaired if the lawyer knows early. A missed date may be fixed with a motion, but not if found late.' },
      {
        say: 'Case one. You email a client’s draft settlement letter to the wrong Ms. Lee, the firm’s other client. You see it a minute after you press send.',
        board: {
          title: 'A misdirected email',
          lines: [
            '1. Do not send anything more about it',
            '2. Tell the lawyer at once',
            '3. Write what, to whom, when, and what it said',
            '4. Let the lawyer decide the next move',
          ],
        },
      },
      { say: 'Write it down while it is fresh: the time, the address, the file name and what it said. Memory fades fast, and the lawyer needs facts.' },
      { say: 'The lawyer may ask the wrong recipient to delete it, ask for confirmation, and tell the client. Telling the client is a lawyer’s decision and a duty.' },
      { say: 'Lawyers must make reasonable efforts to prevent accidental disclosure, and staff are supervised to the same standard. So the steps you take count.' },
      {
        check: {
          ask: 'You sent a client’s privileged letter to the wrong person. What is your first step?',
          replies: [
            'Say nothing and hope it is unread',
            'Email the wrong person yourself and demand they delete it',
            'Tell the supervising lawyer immediately and write down the facts',
            'Recall the email and tell no one if it works',
          ],
          right: 2,
          why: 'The lawyer must decide how to respond and whether the client must be told. Hiding the mistake takes away her options. Recalling alone may fail, and telling no one is never right.',
        },
      },
      {
        say: 'Case two is the reverse. A package arrives from opposing counsel with an email in it that was clearly meant for their client. It is marked privileged.',
        board: {
          title: 'Received by mistake',
          lines: [
            'Stop reading as soon as you see it is privileged',
            'Do not copy, forward or use it',
            'Tell your lawyer: she must notify the sender',
            'The rules and court orders decide the rest',
          ],
        },
      },
      { say: 'ABA Model Rule 4.4(b): a lawyer who gets a document she knows was sent by mistake must promptly tell the sender. Many states have a version.' },
      { say: 'In a lawsuit, Federal Rule 26(b)(5)(B) lets a party claw back privileged material it produced by accident. Once told, you set it aside.' },
      {
        check: {
          ask: 'You open a file from the other side and the first lines show it is their lawyer’s advice to their client. What do you do?',
          replies: [
            'Read it all: it may help the case',
            'Stop reading, set it aside and tell your lawyer right away',
            'Copy it to the file and say nothing',
            'Forward it to the client',
          ],
          right: 1,
          why: 'Using a document sent by mistake can get the firm thrown off the case and the lawyer disciplined. Stop, set it aside, and let your lawyer follow her duty to notify the sender.',
        },
      },
      {
        say: 'Case three is quieter. A client says, “Everyone’s using an AI chat tool for work. Just paste my whole file in.” Your firm has no rule about it.',
        board: {
          title: 'New tools, old duties',
          lines: [
            'Client facts are confidential, in any tool',
            'Ask the lawyer BEFORE using any outside service',
            'Never paste client names or facts into a public tool',
            'Check every AI answer; you are responsible for it',
          ],
        },
      },
      { say: 'Many states expect lawyers to be competent with technology. A firm-approved tool has terms that protect client data. A free public one may not.' },
      { say: 'The old duty stands: you cannot send out anything unchecked because a machine wrote it. Review it as you would a new hire’s work.' },
      {
        note: {
          prompt: 'Write the first two things you would do if you found you had made a mistake on a client’s file.',
          example: 'Stop and tell Attorney Hale right away. Then write down exactly what happened and when, with no guesses.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          kind: 'write',
          title: 'Write the incident note',
          prompt: 'This morning at 9:10 you emailed a draft settlement letter for client Ms. Lee to a different client, Ms. Lee Park, by mistake. Write a short note to Attorney Hale in three to five sentences. Say what happened, when, what was in it, what you have not done, and ask how she wants to proceed.',
          starter: 'I made a mistake.',
          tests: [
            { name: 'Says what happened: sent to the wrong person', uses: 'wrong|mistake|by mistake|error|misdirected|should not have|shouldn.?t have', flags: 'i' },
            { name: 'Gives the time: 9:10', uses: '9:10', flags: 'i' },
            { name: 'Says what the email held: the settlement letter', uses: 'settlement|letter|draft', flags: 'i' },
            { name: 'Says what you have not done yet', uses: 'not (yet )?(contacted|replied|responded|asked|told|sent|done)|haven.?t (contacted|replied|responded|asked|told|sent|done)|have not|no (further|other) (email|contact)|nothing (else|further|more)', flags: 'i' },
            { name: 'Asks how she wants to proceed', uses: 'how (would|do) you|what (would|do) you|please (advise|tell|let)|let me know|how you.?d like|direct|instruct|proceed', flags: 'i' },
            { name: 'Three to five sentences', sentences: [3, 5] },
          ],
          hints: [
            'State it plainly: at 9:10 you emailed the draft settlement letter to the wrong Ms. Lee.',
            'Say what you have not done: you have not contacted the recipient or anyone else.',
            'End with the question: how would she like to proceed?',
          ],
          solution: 'Attorney Hale, at 9:10 this morning I emailed the draft settlement letter for Ms. Lee to the wrong person, Ms. Lee Park, by mistake. I have not contacted her or anyone else about it. Please tell me how you would like to proceed.',
          review: 'A good note states what happened, when, what the email held, what the writer has and has not done, and asks the lawyer how to proceed. It is honest and short, with no excuses, blame or guesses about the damage.',
          after: 'That is the note every lawyer wants: fast, plain, honest. It gives her everything she needs to act.',
        },
      },
    ],
    recap: [
      'When something goes wrong: stop, tell the lawyer at once, write the facts down, and never hide it or guess at the damage.',
      'A misdirected email goes to the lawyer immediately. She decides how to respond and whether the client must be told.',
      'A privileged document sent to you by mistake is set aside unread, and your lawyer follows her duty to tell the sender.',
      'Ask before using any outside tool, never put client facts into a public one, and check every AI answer yourself.',
    ],
    words: [
      { term: 'inadvertent disclosure', means: 'letting private or privileged information reach someone by accident' },
      { term: 'clawback', means: 'a rule letting a party take back privileged material it produced by mistake' },
      { term: 'incident note', means: 'a short written account of what went wrong, when, and what has and has not been done' },
      { term: 'technological competence', means: 'a lawyer’s duty to understand the tools she uses well enough to protect client information' },
    ],
    homework: {
      deed: 'Write a one-page "if I make a mistake" plan and a practice incident note',
      how: '1. Write a one-page plan for what you would do if you found a mistake on a client’s file: first step, who you tell, what you write.\n2. Invent a small mistake (a wrong date, an email to the wrong person) with made-up names.\n3. Write the incident note: what, when, what it held, what you have not done, and what you ask.\n4. Read it as the lawyer would and cut every excuse and guess.\nSave the plan and the note.',
      link: 'https://www.americanbar.org/groups/professional_responsibility/publications/model_rules_of_professional_conduct/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'para201-13',
    title: 'Your project: plan a law-office starter kit',
    minutes: 13,
    goals: [
      'Name the five parts of a starter kit and what each must hold',
      'Choose a made-up practice matter that uses every part',
      'Write a plan with four sittings and a way to know it is done',
    ],
    steps: [
      {
        say: 'For four lessons you build one thing and keep it: a law-office starter kit. You can show it, and it uses everything from this class.',
        board: {
          title: 'PARA 201 · Lesson 13: Plan the Kit',
          lines: [
            'The project: a starter kit for opening and running a matter',
            'Five parts, all on one made-up case',
            'Lesson 13 plan · 14 build · 15 test · 16 show',
            'Homework each lesson: that step, done in real life',
          ],
        },
      },
      { say: 'Real firms do the same thing. A new paralegal is often handed a checklist, a template folder and a calendar, and told to learn them cold.' },
      { say: 'Why a kit? A paralegal who walks in with her own tidy forms, a working time sheet and a deadline method looks like someone who has done the job.' },
      {
        say: 'Here are the five parts. Each comes from a lesson you have had, so none is new. The work is to make them good and make them fit together.',
        board: {
          title: 'The five parts of the kit',
          lines: [
            '1. Intake sheet and conflict-check sheet',
            '2. Engagement-letter outline (a sample, not for real use)',
            '3. Time-and-billing spreadsheet, in tenths',
            '4. Deadline calendar, each date counted and checked',
            '5. File index and a handoff email',
          ],
        },
      },
      { say: 'One rule matters most. Use a made-up matter with made-up people. Never use a real client, a real case or real facts about a real person.' },
      { say: 'It keeps your kit safe to show, with no one’s secrets in it. It also keeps you honest: you are practicing a skill, not practicing law.' },
      {
        say: 'Choose a matter that makes every part work. It needs a client, an other side, some fees, and at least two dates that start deadlines running.',
        board: {
          title: 'Pick a matter that works',
          lines: [
            'A client and an other side, both invented',
            'A dispute small enough to explain in a sentence',
            'Some work to bill: calls, a letter, a filing',
            'Two or more dates that set a deadline running',
          ],
        },
      },
      {
        check: {
          ask: 'Which date is best to build a deadline row around in your made-up matter?',
          replies: [
            'The day you made up the story',
            'A service or filing date written into the matter, with a rule that counts from it',
            'Any date that falls on a weekend',
            'No date: deadlines are the lawyer’s job alone',
          ],
          right: 1,
          why: 'A deadline needs a trigger date and a rule that counts from it. Writing one into your matter lets you practice the count and the check. The lawyer owns the judgment, not the arithmetic.',
        },
      },
      { say: 'A good example: a deposit dispute, a car-repair dispute or a small contract dispute. Keep it ordinary and civil, with an invented client.' },
      {
        check: {
          ask: 'Which choice best fits the rule for the project’s matter?',
          replies: [
            'Your cousin’s real landlord dispute, with her permission',
            'A dispute you read about in the news, with real names',
            'A made-up deposit dispute between invented people',
            'A real case from court records',
          ],
          right: 2,
          why: 'An invented matter has no one’s secrets in it, so you can show the kit freely. Even with permission, a real person’s facts do not belong in a portfolio.',
        },
      },
      {
        lab: {
          title: 'Lay out the kit',
          at: 0,
          intro: 'Come to the demonstration table. The five parts are laid out as folders. Let us decide what goes in each one.',
          steps: [
            {
              do: 'Open the intake folder',
              ask: 'What must the intake sheet hold, and what must it leave out?',
              replies: [
                'Names, contact details and a one-line summary; no legal opinions',
                'The whole story and a prediction of the outcome',
                'Only the client’s phone number',
              ],
              right: 0,
              why: 'Intake is names, contact and a one-line description, so the conflict check can run. The full story waits, and opinions never belong on it.',
            },
            {
              do: 'Open the time folder',
              see: 'A blank sheet has columns for date, task, minutes, tenths, rate and charge. A note says: tenths rounded up, one task a row, never block-billed.',
            },
            {
              do: 'Open the calendar folder',
              ask: 'Which columns does a deadline row need?',
              replies: [
                'Date only',
                'Matter, rule, trigger date, due date, owner and who checked',
                'The lawyer’s opinion of the case',
              ],
              right: 1,
              why: 'A row with the rule, the trigger and a second check can be recounted by anyone. A bare date cannot be verified.',
            },
            {
              do: 'Look at the engagement outline',
              see: 'A card is stamped “SAMPLE — a lawyer must write and review a real one.” You may outline the usual parts, but a real engagement letter is a lawyer’s document.',
            },
          ],
          record: 'In your own words: what goes in each of the five parts of your kit?',
          after: 'Five folders, each with a clear job. That is your table of contents.',
        },
      },
      { say: 'Keep it small. A finished plain kit beats an unfinished grand one. You can always add a part later, but you cannot show a half-built one.' },
      { say: 'Now plan your sittings. Four of them, about 15 to 45 minutes each: this plan, the build, the test, and the finish. Put them on a calendar today.' },
      { say: 'Also decide how you will know it is done. Write three finished-when sentences, like “every deadline counted two ways.”' },
      {
        say: 'Write the plan down on one page. It is your own project charter, and it is the first thing a reviewer will want to see.',
        board: {
          title: 'The one-page plan',
          lines: [
            'The matter, in one sentence (client and other side invented)',
            'The five parts, each with one sentence of what it holds',
            'The four sittings, with their dates',
            'Three “done when” sentences',
          ],
        },
      },
      {
        note: {
          prompt: 'Write your made-up matter in one sentence, and the first date in it that sets a deadline running.',
          example: 'Invented client Maya Brooks says landlord Hart Rentals kept her $1,200 deposit; served Oct 1.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          kind: 'write',
          title: 'Write the project plan',
          prompt: 'Write your project plan in four to seven sentences. Say the made-up matter, name the five parts (intake and conflict check, engagement outline, time sheet, deadline calendar, file index), and give one finished-when test.',
          starter: 'I will make a kit.',
          tests: [
            { name: 'Says the matter is made up', uses: 'made.?up|invented|fictional|fake|pretend|imaginary', flags: 'i' },
            { name: 'Names the intake and conflict part', uses: 'intake|conflict', flags: 'i' },
            { name: 'Names the time sheet or billing part', uses: 'time|billing|tenth', flags: 'i' },
            { name: 'Names the deadline calendar', uses: 'deadline|calendar', flags: 'i' },
            { name: 'Gives a finished-when test', uses: 'done when|finished when|complete when|ready when|it is done|will be done|counted|checked', flags: 'i' },
            { name: 'Four to seven sentences', sentences: [4, 7] },
          ],
          hints: [
            'Open with the matter: “My kit follows an invented deposit dispute between…”',
            'Then name the parts: intake and conflict sheet, engagement outline, time sheet, deadline calendar, file index.',
            'Finish with how you will know it is done: for example, every deadline counted two ways.',
          ],
          solution: 'My kit follows an invented deposit dispute between a made-up tenant, Maya Brooks, and a made-up landlord. It has five parts: an intake and conflict-check sheet, an engagement-letter outline, a time sheet in tenths, a deadline calendar, and a file index. I will build it in four sittings over two weeks. It is done when every deadline is counted two ways and every time entry is one task.',
          review: 'A good plan says the matter is invented, names the five parts, gives a schedule and at least one clear done-when test. It should be short and specific, and no real person should appear in it.',
          after: 'That is a plan. Next time you build it.',
        },
      },
    ],
    recap: [
      'The project is a law-office starter kit on a made-up matter: five parts that use what this class taught.',
      'Use invented people and facts only. Never use a real client, case or person in a kit you will show.',
      'Choose a matter with an other side, work to bill and at least two dates that start deadlines.',
      'Plan four sittings and write three “done when” tests so you know when it is finished.',
    ],
    words: [
      { term: 'starter kit', means: 'a small set of ready forms and methods for opening and running a matter' },
      { term: 'made-up matter', means: 'an invented case with invented people, used so no real person’s secrets are in the work' },
      { term: 'done-when test', means: 'a plain sentence that says how you will know a piece of work is finished' },
      { term: 'project charter', means: 'a one-page plan: what you will make, in what parts, by when, and how you will know it is done' },
    ],
    homework: {
      deed: 'Choose your made-up matter and write the one-page plan',
      how: '1. Invent a client, an other side and a small civil dispute. Write it in one sentence.\n2. Write one sentence on what each of the five parts will hold.\n3. Pick four dates for your four sittings and put them on a calendar.\n4. Write three finished-when sentences.\n5. Put it all on one page and save it as the first page of your project folder.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'para201-14',
    title: 'Your project: build the kit',
    minutes: 13,
    goals: [
      'Build the intake sheet, conflict sheet and file index for your matter',
      'Build a time sheet that rounds each entry to tenths with a formula',
      'Outline an engagement letter and mark it as a sample for a lawyer',
    ],
    steps: [
      {
        say: 'Today is the build sitting. You have a plan and a made-up matter. By the end of the homework, all five parts should exist, even if they are plain.',
        board: {
          title: 'PARA 201 · Lesson 14: Build the Kit',
          lines: [
            'Build in this order: intake, conflict, time, calendar, index',
            'Plain beats pretty. Usable beats long.',
            'Use a word processor and a spreadsheet',
            'Sample, never real: nothing here is legal advice',
          ],
        },
      },
      { say: 'Start with the intake sheet. One page: the date, who took it, the client’s contact, the other side’s names, a one-line summary, and dates heard.' },
      { say: 'Keep the intake sheet to facts. Leave out opinions, adjectives and predictions, which you practiced leaving out in the interview lessons.' },
      { say: 'Add a line at the top: “Privileged and confidential.” Even your practice sheet should look like the real thing. It builds the habit.' },
      {
        say: 'Next, the conflict sheet. It lists every name you would search, each with its variants, and a place to write the result and who cleared it.',
        board: {
          title: 'The conflict sheet',
          lines: [
            'Name searched, and every variant of it',
            'Role: client, other side, owner, witness',
            'Result: no hit / hit, with matter number',
            'Cleared by: the lawyer’s name and date',
          ],
        },
      },
      { say: 'Your conflict sheet should never say “cleared” on its own. The lawyer’s clearance is a box for her, even if she is only pretend.' },
      {
        check: {
          ask: 'On your conflict sheet, who fills in the “cleared by” box?',
          replies: [
            'You, once you have searched the names',
            'The client',
            'The lawyer, after she reviews the results',
            'Nobody: the software does it',
          ],
          right: 2,
          why: 'You run the search and report the result, but clearing a conflict is a legal judgment. The lawyer signs it. Your sheet should make that visible.',
        },
      },
      {
        say: 'Now the time sheet. Use a spreadsheet, with one task per row. The columns are date, task, minutes, tenths, rate and charge.',
        board: {
          title: 'The time sheet, in a spreadsheet',
          lines: [
            'A: date   B: task (verb + object + why)   C: minutes',
            'D, tenths:  =ROUNDUP(C2/6,0)/10',
            'E: rate (one cell, such as $150)',
            'F, charge:  =D2*$E$1     Total: =SUM(F2:F20)',
          ],
        },
      },
      { say: 'The formula in D divides minutes by six and rounds up with ROUNDUP, then divides by ten to turn tenths into hours. For 47 minutes it shows 0.8.' },
      {
        solve: {
          title: 'Test your formula',
          prompt: 'In your time sheet, a row has 47 minutes. Using =ROUNDUP(C2/6,0)/10, what does the tenths column show?',
          answer: 0.8,
          unit: 'hours',
          accept: ['0.8', '.8'],
          hints: [
            '47 ÷ 6 is about 7.83. What does ROUNDUP do to that?',
            'ROUNDUP gives 8. Then 8 ÷ 10 = ?',
          ],
          solution: '47 ÷ 6 = 7.83. ROUNDUP(7.83, 0) = 8. 8 ÷ 10 = 0.8 hours.',
          after: 'Zero point eight. Check a few rows by hand before you trust the sheet.',
        },
      },
      {
        check: {
          ask: 'Which cell holds the rate in a well-built time sheet?',
          replies: [
            'It is typed again inside every row’s formula',
            'One cell, referred to by every row, so one change updates them all',
            'A different cell for every row',
            'The rate is not stored anywhere',
          ],
          right: 1,
          why: 'A single rate cell, referred to as $E$1, means one change fixes every row. Typing the number into each formula invites mistakes when the rate changes.',
        },
      },
      { say: 'Fill in at least eight rows for your matter: calls, a letter, research, a filing. Use a made-up rate, then look at the total.' },
      {
        say: 'Now the engagement outline. It lists the parts a real letter holds, and it carries a stamp: SAMPLE. A real letter is written and reviewed by a lawyer.',
        board: {
          title: 'The engagement outline (sample only)',
          lines: [
            'Who the client is, and who the firm is',
            'What the firm will do, and what it will not',
            'The fee, the retainer and how the bill works',
            'The client’s duties and how either may end it',
            'Stamp at the top: SAMPLE — a lawyer must write the real one',
          ],
        },
      },
      { say: 'You may outline the parts, but you do not write the scope, the fee terms or advice on the client’s rights. That is the lawyer’s work.' },
      {
        explain: {
          ask: 'In your own words: why does the engagement outline carry a SAMPLE stamp and leave the scope and fee to a lawyer?',
          look: ['lawyer', 'sample', 'scope', 'fee', 'practice of law', 'review'],
          model: 'An engagement letter sets the terms of a legal relationship and the scope of a lawyer’s duty, so a lawyer must write and review it. As a paralegal in training I can show the usual parts, but I mark it a sample so no one mistakes it for real legal work or advice.',
        },
      },
      { say: 'Last, the file index: folders and what goes in each, like correspondence, pleadings, research and billing. Add columns for date and who added.' },
      { pause: PAUSE },
      {
        code: {
          kind: 'write',
          title: 'Write a time-sheet row and a conflict row',
          prompt: 'For your made-up matter, write one good time entry (verb, object, reason, minutes and tenths) and one conflict-sheet row (a name, a variant of it, and the result). Write them as two short lines of text.',
          starter: 'Worked on the file.',
          tests: [
            { name: 'The time entry begins with a verb: Called, Drafted, Reviewed, Filed or similar', uses: '(Called|Drafted|Reviewed|Filed|Summarized|Prepared|Wrote|Emailed|Researched|Organized|Copied|Sent)', flags: 'i' },
            { name: 'The time entry gives minutes or tenths', uses: '\\b\\d+\\s*(min|minutes)\\b|\\b\\d\\.\\d\\b', flags: 'i' },
            { name: 'The time entry says why or for whom', uses: 'for |to (confirm|request|ask|check|respond)|so that|because|to ', flags: 'i' },
            { name: 'The conflict row has a variant of a name', uses: 'variant|aka|a\\.k\\.a|also|formerly|doing business as|d/b/a|nickname|maiden|trade name|\\(', flags: 'i' },
            { name: 'The conflict row has a result', uses: 'no hit|hit|result|cleared|not cleared|pending|no match|match', flags: 'i' },
            { name: 'Two to four sentences or lines', sentences: [2, 4] },
          ],
          hints: [
            'A time entry: “Drafted letter to landlord asking for the deposit’s return, 0.6 (31 min).”',
            'A conflict row: “Hart Rentals LLC (variant: Hart Rental Properties). Result: no hit.”',
            'Put each on its own line. Keep the made-up names.',
          ],
          solution: 'Drafted letter to landlord asking for return of the deposit, for Atty. Hale to review — 31 min, 0.6.\nHart Rentals LLC (variant: Hart Rental Properties) — conflict search result: no hit, pending lawyer clearance.',
          review: 'A good answer has a time entry that begins with a strong verb, names an object and a reason and gives the time, and a conflict row that lists a name with a variant and a result. Names should be invented.',
          after: 'Those two rows are the heart of your kit. The rest is putting them in order.',
        },
      },
    ],
    recap: [
      'Build in order: intake sheet, conflict sheet, time sheet, calendar, file index. Plain and usable beats long.',
      'The conflict sheet leaves the clearance to the lawyer. You search and report; she decides.',
      'A time sheet with =ROUNDUP(minutes/6,0)/10 rounds each entry to tenths, one task a row.',
      'The engagement outline is stamped SAMPLE. The scope and fee terms of a real letter are a lawyer’s to write.',
    ],
    words: [
      { term: 'ROUNDUP', means: 'a spreadsheet function that rounds a number up, away from zero, to a set number of places' },
      { term: 'template', means: 'a ready-made form you copy and fill in for each new matter' },
      { term: 'sample stamp', means: 'a mark on a document showing it is an example and not a real legal paper' },
      { term: 'file index', means: 'a list of what is in a file and where, with the date and who added each item' },
    ],
    homework: {
      deed: 'Build the intake sheet, conflict sheet, time sheet and file index',
      how: '1. Make a one-page intake sheet for your made-up matter, marked privileged and confidential.\n2. Make a conflict sheet with at least four names, each with variants, and a “cleared by” box left blank.\n3. In a spreadsheet, build the time sheet with the ROUNDUP formula and at least eight rows of made-up work. Check three rows by hand.\n4. Outline an engagement letter and stamp it SAMPLE.\n5. Make a file index with folders and columns for date and who added.\nSave all of it in one project folder.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'para201-15',
    title: 'Your project: test it and fix what breaks',
    minutes: 14,
    goals: [
      'Run your made-up matter through the kit and note what breaks',
      'Count every deadline in the calendar two ways and have it checked',
      'Fix the weak spots and record what you changed',
    ],
    steps: [
      {
        say: 'A kit that looks good but fails when used is worse than none. Today you test yours the way a firm tests a new system: by running a case through it.',
        board: {
          title: 'PARA 201 · Lesson 15: Test and Fix',
          lines: [
            'Run the made-up matter from intake to calendar',
            'Count each deadline two ways',
            'Ask someone else to find a mistake',
            'Fix it, and write down what you changed',
          ],
        },
      },
      { say: 'The test is simple. Pretend the matter is real. Fill in the intake sheet, run the names, and log a week of work as if it happened.' },
      { say: 'Then put a trigger date in the calendar and count the deadline. Work as a docket clerk would, with the rule, the trigger and the reminders.' },
      {
        say: 'Here is what testers look for. Every one of these is a mistake someone really makes in the first week of a new job.',
        board: {
          title: 'What to look for',
          lines: [
            'A blank box a user could skip',
            'A formula that rounds the wrong way',
            'A deadline counted from the wrong date',
            'A weekend or holiday not checked',
            'A place where advice or an opinion crept in',
          ],
        },
      },
      { say: 'Do the test in one sitting if you can. A fresh eye on the whole kit finds problems that each part, built on its own, would hide.' },
      {
        say: 'Do not only look for errors in the numbers. Look for places where a new user would be unsure what to do. Confusion is a bug too.',
        board: {
          title: 'A user’s first questions',
          lines: [
            'What do I fill in first?',
            'What does this column mean?',
            'Who clears the conflict, and where do I write it?',
            'What do I do when a date is a holiday?',
          ],
        },
      },
      { say: 'Test the formula with edge cases: exactly six minutes, one minute, and zero. Six should be 0.1, one should be 0.1, and zero should be zero.' },
      {
        check: {
          ask: 'Your formula is =ROUNDUP(C2/6,0)/10. What does it show for exactly 12 minutes?',
          replies: ['0.1', '0.2', '0.3', '2'],
          right: 1,
          why: '12 ÷ 6 = 2 with no remainder, so ROUNDUP gives 2, and 2 ÷ 10 = 0.2 hour. Exact multiples of six should not be rounded up to the next tenth.',
        },
      },
      {
        lab: {
          title: 'Test the kit on the matter',
          at: 2,
          intro: 'Come to the research slates. A sample kit is open on one. Test it as you would test your own.',
          steps: [
            {
              do: 'Fill in the intake sheet',
              see: 'You enter the invented client, the other side and a one-line summary. You notice the sheet has no place for the date the problem began, and you add one.',
            },
            {
              do: 'Run the conflict sheet',
              ask: 'The other side is “Hart Rentals LLC.” Which names does the sheet need to search?',
              replies: [
                'Only “Hart Rentals”',
                'The legal name, the short name, its owner and its manager',
                'Only the client’s name',
              ],
              right: 1,
              why: 'A conflict can hide behind any version of a name. The sheet needs a row for the legal name, the short name, the owner and the manager.',
            },
            {
              do: 'Log a week of time',
              see: 'You enter six rows. One reads “worked on file, 90 min.” You rewrite it as two entries, each with a verb, an object and its own minutes.',
            },
            {
              do: 'Count a deadline',
              ask: 'A paper is served Monday, March 2 and answers are due 30 days later, by mail. How do you check your count?',
              replies: [
                'Count once and trust it',
                'Count again by weeks, check the weekend, and ask someone to confirm',
                'Let the software decide',
              ],
              right: 1,
              why: 'Counting by days, then by weeks, catches slips. Checking weekends and having a second person confirm is how firms keep deadlines from being missed.',
            },
          ],
          record: 'In your own words: what did the test show you about your own kit?',
          after: 'Every kit has holes before it is tested. Finding them is the point.',
        },
      },
      {
        solve: {
          title: 'Check a calendar row',
          prompt: 'In your test calendar a paper was served on Wednesday, October 21, 2026, with 21 days to answer. November 11 is Veterans Day. Which day of November is the correct due date?',
          answer: 12,
          unit: 'November, day number',
          hints: [
            'Three weeks after a Wednesday is a Wednesday. Which date?',
            'Oct 21 + 21 days is Nov 11, a legal holiday, so the period runs on to the next open day.',
          ],
          solution: 'Oct 21 + 21 days = Wed Nov 11, Veterans Day, a legal holiday. The period runs to Thursday, November 12.',
          after: 'November 12. If your sheet said November 11, you found a bug.',
        },
      },
      {
        check: {
          ask: 'You find a mistake in a deadline row after a friend counts it a different way. What do you do?',
          replies: [
            'Change the date quietly and move on',
            'Recount, fix it, note it in the change log and test again',
            'Ignore it: the first count was probably right',
            'Delete the row',
          ],
          right: 1,
          why: 'A difference between two counts is exactly what the second check is for. Recount, fix it, record what changed and test again. A quiet fix hides what you learned.',
        },
      },
      { say: 'Now get a second pair of eyes. Hand your kit to someone and ask just one question: where would you get stuck? Do not defend. Write down what they say.' },
      { say: 'When your friend finds a mistake, thank them. A team that punishes the finder soon stops finding errors, and then it misses deadlines.' },
      { say: 'Not every fix is a formula. Sometimes it is a label, a missing box or a sentence that was unclear. Small fixes count as much as big ones.' },
      { say: 'Fix the worst thing first. Then change one thing at a time, and test again. A change that breaks another part is a mistake you only find by testing.' },
      {
        say: 'Keep a change log. It is a short list of what you found and what you did about it. Reviewers love it, and it shows how you think.',
        board: {
          title: 'A change log',
          lines: [
            'Date and part of the kit',
            'What broke or confused',
            'What you changed',
            'How you tested it again',
          ],
        },
      },
      {
        note: {
          prompt: 'Write two things you expect to find wrong in your kit, and how you will check each.',
          example: 'The time formula may round exact multiples up; I will test it with 6, 12 and 18 minutes.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          kind: 'write',
          title: 'Write a change-log entry',
          prompt: 'Write a short change-log entry for something you found and fixed in a kit, in three to five sentences. Say what part, what was wrong, what you changed and how you tested it again.',
          starter: 'I fixed a thing.',
          tests: [
            { name: 'Names the part of the kit', uses: 'intake|conflict|time|calendar|index|engagement|formula|sheet', flags: 'i' },
            { name: 'Says what was wrong', uses: 'wrong|broke|error|mistake|missed|missing|failed|confus|bug|problem|did not|didn.?t', flags: 'i' },
            { name: 'Says what you changed', uses: 'changed|fixed|added|replaced|rewrote|corrected|updated|removed', flags: 'i' },
            { name: 'Says how you tested again', uses: 'test|check|recount|counted|tried|ran|verified|again', flags: 'i' },
            { name: 'Three to five sentences', sentences: [3, 5] },
          ],
          hints: [
            'Name the part: “In the time sheet…” or “In the calendar…”',
            'Say what was wrong and what you changed: “The formula rounded 12 minutes up to 0.3, so I…”',
            'End with how you tested it: you tried 6, 12 and 18 minutes again.',
          ],
          solution: 'In the time sheet, the tenths column showed 0.3 for exactly 12 minutes. The formula was wrong because it added one before rounding, so I replaced it with ROUNDUP(C2/6,0)/10. I tested it again with 6, 12, 18 and 7 minutes and all four rows were right.',
          review: 'A good entry names the part of the kit, states what failed, says what was changed and how it was re-tested. It should be specific enough that a reader could repeat the test.',
          after: 'That is a real change-log entry. Keep one for the whole kit.',
        },
      },
    ],
    recap: [
      'Test the kit by running a made-up matter through it from intake to calendar, as if it were real.',
      'Check formulas with edge cases, and count every deadline two ways, then have someone else confirm it.',
      'Ask a second person where they would get stuck, and fix the worst thing first, one change at a time.',
      'Keep a change log: the part, what broke, what you changed and how you tested it again.',
    ],
    words: [
      { term: 'edge case', means: 'an unusual input, like zero or an exact multiple, that shows whether a method really works' },
      { term: 'change log', means: 'a short list of what was found, what was changed and how it was tested again' },
      { term: 'second pair of eyes', means: 'another person who reviews your work to catch mistakes you cannot see' },
      { term: 'test run', means: 'a trial of a system on a made-up case before real work depends on it' },
    ],
    homework: {
      deed: 'Test your kit on your made-up matter and write a change log',
      how: '1. Run your made-up matter through every part: intake, conflict sheet, a week of time entries, at least three deadlines.\n2. Test the time formula on 1, 6, 12, 47 and 0 minutes.\n3. Count each deadline by days and by weeks, and check weekends and holidays.\n4. Give the kit to a friend and ask where they would get stuck. Write down what they say.\n5. Fix at least three things and write a change log of what you changed and how you re-tested.\nSave the log in your project folder.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'para201-16',
    title: 'Your project: finish it, show it, say it',
    minutes: 13,
    goals: [
      'Package the kit so a stranger can open it and understand it',
      'Describe the project truthfully on a résumé and in an interview',
      'Name your next steps toward paralegal work',
    ],
    steps: [
      {
        say: 'The last sitting. You have built and tested it. Now package it and learn to say, truthfully, what it is to someone who could hire you.',
        board: {
          title: 'PARA 201 · Lesson 16: Finish and Show',
          lines: [
            'Package it so a stranger understands it',
            'Name it on a résumé, honestly',
            'Say it in thirty seconds',
            'Choose what to learn next',
          ],
        },
      },
      { say: 'Before you package, read the whole kit once as a stranger would. Fix typos and a confusing label now, because this is what people will judge.' },
      { say: 'Package first. Put everything in one folder, with a cover page listing the five parts and a sentence about each. Name the files so they sort in order.' },
      { say: 'Add a one-paragraph note at the front. Say the matter is invented, that the engagement outline is a sample, and that nothing in it is legal advice.' },
      {
        say: 'That note protects you. Anyone who opens your kit should know at once what it is, and what it is not.',
        board: {
          title: 'The cover note',
          lines: [
            'This is a training kit on an invented matter',
            'Names, facts and dates are made up',
            'The engagement outline is a sample, not legal advice',
            'Built for PARA 201, Law Office Practice',
          ],
        },
      },
      { say: 'Save it as a PDF, plus the spreadsheet. Check that it opens on another device. A portfolio no one can open is no portfolio at all.' },
      {
        check: {
          ask: 'You want to show your kit to an employer. Which step comes first?',
          replies: [
            'Replace the invented names with a real case, to look realistic',
            'Add the cover note saying the matter is invented and nothing is legal advice',
            'Remove the change log so it looks flawless',
            'Hide the engagement outline',
          ],
          right: 1,
          why: 'The cover note makes clear what the kit is and is not. Real names would put someone’s secrets in a portfolio, and the change log shows how you think, so it stays.',
        },
      },
      {
        say: 'Now the résumé. One or two bullets, each starting with a strong verb and saying what you did, how and what came of it. Honest, specific and brief.',
        board: {
          title: 'Résumé bullets that are true',
          lines: [
            'Built a five-part law-office starter kit on an invented matter',
            'Created a time sheet that rounds each entry to tenths',
            'Counted 6 deadlines two ways under Federal Rule 6(a)',
            'Wrote a change log after testing; fixed 3 errors',
          ],
        },
      },
      { say: 'Never say you “worked on a case” or “assisted clients.” You did not. Say “built,” “created,” “tested.” Honesty matters a great deal in law.' },
      {
        check: {
          ask: 'Which résumé bullet is true and best for someone who did only this project?',
          replies: [
            'Managed client matters and prepared pleadings',
            'Assisted attorneys with client cases',
            'Built a law-office starter kit on an invented matter: time sheet and calendar',
            'Practiced as a paralegal',
          ],
          right: 2,
          why: 'It says exactly what you built and nothing more. The others claim clients, cases or a job you have not had, and in a profession built on honesty that can end a career.',
        },
      },
      { say: 'In an interview, say it in thirty seconds: what it is, what you learned, and one thing you found and fixed. Practice it aloud.' },
      {
        explain: {
          ask: 'In your own words: say your project to an employer in three or four sentences, truthfully.',
          look: ['built', 'kit', 'invented', 'tested', 'deadline', 'tenth', 'fixed'],
          model: 'I built a law-office starter kit on an invented matter: an intake and conflict sheet, a time sheet in tenths, a deadline calendar and a file index. I counted each deadline two ways and tested the time formula, and I found and fixed a rounding mistake. I marked the engagement outline as a sample, because that is a lawyer’s work.',
        },
      },
      {
        say: 'Last, what next. Paralegal work is open to many paths. Look at the options and pick one small step you can take this month.',
        board: {
          title: 'Next steps',
          lines: [
            'Take PARA 202 and 301 here, for tools and litigation',
            'Look at ABA-approved paralegal programs',
            'Read about NALA and NFPA credentials',
            'Ask a working paralegal for a 15-minute talk',
          ],
        },
      },
      { say: 'A short talk with a working paralegal teaches more than an hour of reading. Ask what a day looks like and what she wishes she had learned first.' },
      { say: 'And keep your kit alive. Every time you learn something new, fix a row, add a template or update a rule. A working kit grows with you.' },
      { pause: PAUSE },
      {
        code: {
          kind: 'write',
          title: 'Write your résumé bullets',
          prompt: 'Write two résumé bullets about your starter-kit project, each on its own line and starting with a strong verb. Be specific and truthful: say what you built or did and give one number or detail. Do not claim clients or a job.',
          starter: 'Worked on law office stuff.',
          tests: [
            { name: 'The first bullet starts with a strong verb', uses: '^\\s*[-•*]?\\s*(Built|Created|Designed|Developed|Tested|Counted|Calculated|Organized|Wrote|Drafted|Prepared|Made)', flags: 'im' },
            { name: 'Names the kit, sheet or calendar', uses: 'kit|time sheet|spreadsheet|calendar|intake|conflict|index', flags: 'i' },
            { name: 'Gives a number or detail', uses: '\\d', flags: 'i' },
            { name: 'Does not claim clients or a job', lacks: 'managed (client|case)|assisted (client|attorney)|represented|practiced as|worked for (a )?(law|firm)|handled (client|case)', flags: 'i' },
            { name: 'Two lines', uses: '^[^\\n]+\\n+[^\\n]+$' },
          ],
          hints: [
            'Start each with a verb: “Built…” or “Tested…”',
            'Add a detail: “…rounds each entry to tenths” or “…six deadlines counted two ways.”',
            'Say what you built, not what a paralegal does for clients.',
          ],
          solution: 'Built a five-part law-office starter kit on an invented matter, with a time sheet that rounds each entry to tenths.\nTested six deadlines two ways under Federal Rule 6(a) and fixed three errors found in review.',
          review: 'Good bullets begin with a strong verb, say precisely what was built or done and include a number or detail. They are true, brief and do not claim clients, cases or a job.',
          after: 'True, specific and brief. An employer can picture exactly what you did.',
        },
      },
    ],
    recap: [
      'Package the kit in one folder with a cover page and a note saying the matter is invented and nothing is legal advice.',
      'Write résumé bullets with strong verbs that say exactly what you built. Never claim clients, cases or a job you have not had.',
      'Practice a thirty-second spoken version: what it is, what you learned, one thing you found and fixed.',
      'Pick one next step this month, such as a talk with a working paralegal, and keep the kit growing.',
    ],
    words: [
      { term: 'portfolio', means: 'a set of your own work, kept in a form you can show to someone who might hire or teach you' },
      { term: 'résumé bullet', means: 'one short line on a résumé that starts with a verb and says what you did' },
      { term: 'cover note', means: 'a short paragraph at the front of a project that says what it is and what it is not' },
      { term: 'informational interview', means: 'a short talk with someone who does a job, to learn about it, not to ask for work' },
    ],
    homework: {
      deed: 'Package your kit, write two résumé bullets and ask for a 15-minute talk',
      how: '1. Put the whole kit in one folder with a cover page and a note: invented matter, sample outline, no legal advice.\n2. Save a PDF and the spreadsheet, and check they open on a second device.\n3. Write two résumé bullets: strong verb, what you built, one number.\n4. Practice a thirty-second spoken version out loud and record it on your phone.\n5. Send a short message to a working paralegal, a program advisor or a school career office asking for fifteen minutes.\nSave the folder, the bullets and a copy of your message.',
      link: 'https://www.americanbar.org/groups/paralegals/',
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
  {
    ask: 'A client asks why Attorney Hale told her to stop posting online. You do not know. What is the best reply?',
    replies: [
      'It is probably because posts can be used against you.',
      'That is a question for Attorney Hale. I will ask her to call you today.',
      'Delete the old posts to be safe.',
      'Lawyers say that to everyone.',
    ],
    right: 1,
    why: 'Why she gave the instruction is the lawyer’s judgment. Guessing is advice, and telling her to delete posts could destroy evidence. Take the question back to the lawyer.',
  },
  {
    ask: 'Three entries take 8, 20 and 31 minutes. Rounding each up to the next tenth of an hour, how many hours are recorded in all?',
    replies: ['1.0', '1.1', '1.2', '1.3'],
    right: 2,
    why: '8 min is 0.2, 20 min is 0.4 and 31 min is 0.6. The total is 1.2. Rounding the 59 minutes once would give 1.0, which does not match the lines on the bill.',
  },
  {
    ask: 'A client’s retainer is $2,000. This month the firm earned $1,250 in fees and paid $45 in costs for her. How much is still held for her?',
    replies: ['$705', '$750', '$795', '$1,205'],
    right: 0,
    why: '$2,000 minus $1,250 is $750, and $750 minus $45 is $705. A retainer statement runs: start, less fees, less costs, equals the balance held for the client.',
  },
  {
    ask: 'A hearing is Monday, October 26, 2026. A motion must be served 14 days before. October 12 is a federal holiday. What is the last day to serve it?',
    replies: ['Monday, October 12', 'Tuesday, October 13', 'Sunday, October 11', 'Friday, October 9'],
    right: 3,
    why: 'Counting back 14 days lands on October 12, a holiday. Counting backward, you move to the previous open day, past Sunday and Saturday, to Friday, October 9. Moving forward would be late.',
  },
  {
    ask: 'Interrogatories are served by mail on Monday, June 1, 2026. A response is due 14 days after service. What is the last day, counting the mail days?',
    replies: ['Monday, June 15', 'Tuesday, June 16', 'Thursday, June 18', 'Friday, June 19'],
    right: 2,
    why: 'June 1 plus 14 days is June 15. Rule 6(d) then adds three days for mail, which is Thursday, June 18, an ordinary weekday. Count first, add the mail days, then check the weekend.',
  },
  {
    ask: 'Your conflict search finds that the other side was a firm client two years ago. What do you do?',
    replies: [
      'Open the file and mention it later',
      'Stop, and take the hit and its details to the lawyer, who decides in writing',
      'Tell the new client the firm cannot take the case',
      'Delete the hit and run the search again',
    ],
    right: 1,
    why: 'Whether a former client creates a conflict is a legal judgment. You report the hit with the matter and dates, and the lawyer decides and writes it down.',
  },
  {
    ask: 'The trust ledgers total $300 more than the bank balance after subtracting outstanding checks. What do you do?',
    replies: [
      'Report it in writing to the responsible lawyer right away, with the exact figures',
      'Move $300 from the firm’s account to cover it',
      'Adjust one ledger so the numbers match',
      'Wait for next month’s statement',
    ],
    right: 0,
    why: 'A mismatch may mean a client’s money is missing. Never cover it or hide it. Report the exact figures to the lawyer in writing at once.',
  },
  {
    ask: 'A package from the other side includes an email that is plainly their lawyer’s advice to their client. What do you do?',
    replies: [
      'Read it to see whether it helps',
      'Copy it to the file',
      'Forward it to your client',
      'Stop reading, set it aside and tell your lawyer immediately',
    ],
    right: 3,
    why: 'A document sent by mistake must not be used. The lawyer has a duty to notify the sender, and a court may sanction the firm that reads on and uses it.',
  },
  {
    ask: 'A summons is handed to the defendant on Monday. He mails it to the firm and it arrives Friday. When does the answer time start to run?',
    replies: [
      'Friday, when the firm receives it',
      'Monday, the date of service on the defendant',
      'The day the lawyer first reads it',
      'The day the answer is drafted',
    ],
    right: 1,
    why: 'The time runs from service on the defendant, which the proof of service shows. When the firm receives the paper does not matter, which is why you read it and calendar it at once.',
  },
  {
    ask: 'Why should the starter-kit project use an invented matter with made-up people?',
    replies: [
      'Real cases are too easy',
      'Courts forbid practice files',
      'No real person’s secrets are in it, so it can be shown freely',
      'Spreadsheets cannot hold real names',
    ],
    right: 2,
    why: 'A made-up matter puts no one’s confidential facts in a portfolio. It also keeps you honest: the kit shows how you work, not work you did for real clients.',
  },
];
