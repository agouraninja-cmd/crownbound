// IT 103 — Help Desk & User Support. Professor Desta Gebremariam, the Rack
// Room (the Slate Vault, Coppercrown). The support call, tickets and service
// levels, the usual suspects, and writing it down. Stations: 0 the
// demonstration table (a printer and a laptop), 1 the slate-racks, 2 the help
// desk (Marisol's counter, where the tickets are). The shape of a lesson is in
// ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'it103-1',
    title: 'The Support Call: Listen, Ask, Confirm',
    minutes: 13,
    goals: [
      'Open a call, listen and show the caller you understand',
      'Ask questions that find the real problem quickly',
      'Confirm the problem and close the call so the user knows what happens next',
    ],
    steps: [
      {
        say: 'Welcome back to the Rack Room. Most of IT starts at a help desk, and a help desk starts with a conversation.',
        board: {
          title: 'IT 103 · Lesson 1: The Support Call',
          lines: [
            'Open: greet, name, who and where',
            'Listen: let them finish',
            'Ask: find what changed',
            'Confirm: say it back, then close the loop',
          ],
        },
      },
      { say: 'People call us when something is broken and they are stressed. The tool they need first is not a fix. It is somebody calm who is listening.' },
      {
        say: 'Open the call the same way every time. Say your name, ask theirs, and get a way to reach them and which machine they mean.',
        board: {
          title: 'Opening the call',
          lines: [
            '"IT help desk, this is Sam. How can I help?"',
            'Get their name and a number or email to reach them',
            'Which computer, which location? (the asset tag)',
            'Start the ticket right away',
          ],
        },
      },
      { say: 'Then listen. Let them finish, even if you think you know the answer. Interrupting teaches the caller that you are not listening.' },
      { say: 'Show them you heard. One sentence: “That sounds frustrating. Let’s get it working.” It is not weakness. It makes people willing to help you.' },
      { say: 'Avoid “calm down”, “you should have…” and “that is not my department”. They end trust faster than any broken computer.' },
      {
        say: 'Now ask. Open questions let them tell their story. Closed ones get a fast fact. Use both, in that order.',
        board: {
          title: 'Questions that work',
          lines: [
            'Open: "What happens when you try?"',
            'Closed: "Is the printer’s light on?"',
            'What changed? New software, a move, an update?',
            'When did it last work? Does it happen every time?',
            'Read me the error message exactly.',
          ],
        },
      },
      {
        check: {
          ask: 'A caller says: “My computer is acting weird.” Which question moves you forward best?',
          replies: [
            'Did you try turning it off and on?',
            'What exactly does it do when it acts weird?',
            'Why is it weird?',
          ],
          right: 1,
          why: 'An open question that asks what she sees gets facts. A suggestion too early guesses, and “why” asks her to diagnose it for you.',
        },
      },
      { say: 'Speak at their level. Say “the little arrow in the corner by the clock,” not “the system tray.” Give one step at a time and wait for them.' },
      { say: 'Ask them to read the screen to you. What you see in your head and what is really there often differ.' },
      { say: 'Find the scope. Is it only you, or a whole floor? Every time, or only sometimes? A fault that hits everyone is a different job.' },
      { say: 'One danger. Before you reset a password or grant access, make sure the caller is who they say. Follow your policy, every time.' },
      {
        check: {
          ask: 'A caller says he is the CFO, in a hurry, and wants his password reset right now with no checks. What do you do?',
          replies: [
            'Reset it; he is the boss',
            'Politely follow the verification steps, however senior he is',
            'Tell him to email it',
          ],
          right: 1,
          why: 'Social engineers play a hurried executive on purpose. The verification policy protects everyone, including the CFO, so you follow it politely.',
        },
      },
      {
        say: 'Before you fix, confirm. Say the problem back in your own words and ask if you have it right. It takes ten seconds and saves an hour.',
        board: {
          title: 'The read-back',
          lines: [
            '"So, since this morning, the shared drive says Access',
            'denied, and only on your laptop. Is that right?"',
            'Wait for a yes. Fix what they confirmed.',
          ],
        },
      },
      {
        say: 'End the call well. Check it is really fixed, say what to do if it returns, give the ticket number, and thank them.',
        board: {
          title: 'Closing the call',
          lines: [
            'Ask them to try it again while you are on the line',
            'Tell them what to do if it comes back',
            'Give the ticket number',
            'Thank them for waiting',
          ],
        },
      },
      {
        lab: {
          title: 'Taking a call',
          at: 2,
          intro: 'Come to the help desk. Marisol is handing you a headset. A caller from Accounting is on the line. You are the technician.',
          steps: [
            {
              do: 'Pick up and greet',
              see: 'You say your name, ask hers. “Gwen, from Accounting.” You get her extension and start a ticket. She sounds rushed.',
            },
            {
              do: 'Answer her tone',
              ask: 'Gwen says: “The printer is broken and payroll is due!” What do you say first?',
              replies: [
                '“That sounds stressful. Let’s get you printing. What happens when you try?”',
                '“Calm down, I can’t help if you’re upset.”',
                '“Did you read the manual?”',
              ],
              right: 0,
              why: 'Name the feeling in a sentence, then ask an open question about what she sees. “Calm down” and blame both make it worse.',
            },
            {
              do: 'Gather the facts',
              see: 'Gwen reads the screen: “Printer offline.” Only she has the trouble; Rob next to her prints fine. It worked yesterday. Her laptop was moved to the new desk this morning.',
            },
            {
              do: 'Say it back',
              ask: 'Which is the best read-back?',
              replies: [
                '“Your laptop shows the printer offline since the desk move; Rob’s works. Right?”',
                '“So the printer is broken.”',
                '“So you want a new printer.”',
              ],
              right: 0,
              why: 'A good read-back repeats the facts the caller gave and asks for a yes. It catches misunderstandings before you act on them.',
            },
            {
              do: 'Close the call',
              see: 'Her page prints. You ask her to print one more, give her the ticket number, and tell her to call back with it if it stops. She thanks you.',
            },
          ],
          record: 'In your own words: what are the four parts of a good support call?',
          after: 'Open, listen, ask, confirm. Gwen got her payroll out because you were calm and clear.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you repeat the problem back to the caller before you start to fix it?',
          look: ['confirm', 'right', 'misunderstand', 'time'],
          model: 'Repeating it back checks that I understood, so I do not spend an hour fixing the wrong thing. It also shows the caller I listened.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson: when ten calls come in at once, how do you decide who goes first? Tickets and priorities.' },
    ],
    recap: [
      'Open every call the same way: greet, name, who and where, and start a ticket.',
      'Listen without interrupting and show you heard. Then ask open questions and ask what changed.',
      'Verify who the caller is before a password reset or access change, however urgent it sounds.',
      'Say the problem back before you fix it, and close by checking it works and giving the ticket number.',
    ],
    words: [
      { term: 'help desk', means: 'the first point of contact for users who need technical help' },
      { term: 'open question', means: 'a question that invites the person to tell their story' },
      { term: 'read-back', means: 'repeating the problem in your own words to confirm you understood' },
      { term: 'verification', means: 'checking that the caller is who they claim to be' },
      { term: 'social engineering', means: 'tricking a person, not a machine, to get access' },
    ],
    homework: {
      deed: 'Practice a mock support call with a friend or family member',
      how: 'Ask a friend to describe a real computer problem in vague words. Open as if on a call: name, their name, which device. Ask three open questions, read the problem back, and note how it went. Then do it again, closing with the ticket number you make up.',
      link: 'https://www.comptia.org/certifications/a',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'it103-2',
    title: 'Tickets, Priorities and Service Levels',
    minutes: 13,
    goals: [
      'Write a ticket that someone else can understand and act on',
      'Set priority from impact and urgency',
      'Work out a service level deadline in business hours',
    ],
    steps: [
      {
        say: 'Last time, the call. Today, what you write down during and after it: the ticket, and how the whole queue is managed.',
        board: {
          title: 'IT 103 · Lesson 2: Tickets and Priorities',
          lines: [
            'What a ticket holds',
            'Impact and urgency make the priority',
            'Service levels: the promises about time',
            'Working a queue in the right order',
          ],
        },
      },
      { say: 'A ticket is one record for one problem. Nothing is lost between shifts, anyone can pick it up, and the team can measure how it is doing.' },
      {
        say: 'Each ticket has the same parts. The better you fill them, the faster the next person works.',
        board: {
          title: 'Parts of a ticket',
          lines: [
            'Who: the requester and how to reach them',
            'Summary: one specific line',
            'Description: what, when, what changed, what was tried',
            'Category, priority, status, owner, timestamps',
          ],
        },
      },
      { say: 'The summary line is the part everyone reads. “Printer offline, Accounting 2nd floor” is useful. “HELP” and “computer problem” are not.' },
      {
        say: 'A ticket moves through statuses. Watch “pending”: it means the ball is in the user’s court, not yours, and it pauses the clock.',
        board: {
          title: 'The life of a ticket',
          lines: [
            'New  →  In progress',
            'Pending: waiting on the user or a vendor',
            'Resolved: fixed, waiting for the user to confirm',
            'Closed: confirmed, or no reply after a set time',
          ],
        },
      },
      { say: 'Kinds of ticket: an incident is something broken. A service request is a normal ask, like a new mouse. A problem is the root cause of many incidents.' },
      { say: 'Now priority. It comes from two questions. Impact: how many people, or how much damage? Urgency: how soon does it need fixing?' },
      {
        say: 'Both high means top priority. One person with a small issue is low on both. Every organization draws its own chart, so learn yours.',
        board: {
          title: 'Priority from impact and urgency',
          lines: [
            'P1 Critical: many people, work stopped (email down)',
            'P2 High: big impact or a hard deadline',
            'P3 Medium: one person, workaround exists',
            'P4 Low: a request, nothing waiting on it',
          ],
        },
      },
      { say: 'What does not set priority: who shouts loudest, or a title. A deadline does count, because it raises urgency.' },
      {
        check: {
          ask: 'Ticket A: one user’s mouse is slow, no deadline. Ticket B: the file server is down for a whole department. Which first?',
          replies: ['A, it is quicker to fix', 'B, because many people are stopped', 'Whoever called first'],
          right: 1,
          why: 'B has high impact and high urgency. Small and quick is tempting, but the order follows impact and urgency, not how easy it is.',
        },
      },
      { say: 'A service level agreement, an SLA, is a written promise about time. Two clocks matter: response, the first reply, and resolution, the fix.' },
      {
        say: 'Here is a sample SLA. Yours will differ. Notice that the lower the priority, the longer the clock.',
        board: {
          title: 'A sample SLA',
          lines: [
            'P1: respond in 15 min · resolve in 4 hours',
            'P2: respond in 1 hour · resolve in 8 business hours',
            'P3: respond in 4 business hours · resolve in 3 business days',
            'P4: respond in 1 business day · resolve in 5 business days',
          ],
        },
      },
      { say: 'Business hours matter. If support runs 8 to 5 on weekdays, a ticket opened at 5:05 PM Friday starts its clock Monday at 8. Weekends never count.' },
      { say: 'The clock pauses when the ticket waits on the user. And you warn people early: if a deadline is slipping, say so before it passes.' },
      {
        check: {
          ask: 'A P1 ticket was opened at 9:00 AM with a 4-hour resolve time. At 12:15 PM it is still open. What do you do?',
          replies: [
            'Wait; four hours is a rough target',
            'Tell the user and your lead now that it may breach, and escalate for help',
            'Close it and open a new one',
          ],
          right: 1,
          why: 'There are 45 minutes left on a P1. Warn people early and call for help while it can still be saved. A breach should never be a surprise.',
        },
      },
      {
        solve: {
          title: 'When is the ticket due?',
          prompt: 'A P2 ticket opens Tuesday at 2:00 PM. The SLA is 8 business hours. Support hours are 8 AM to 5 PM, Monday to Friday. It is due on Wednesday at what hour, PM? Type just the number.',
          answer: 1,
          unit: 'PM',
          accept: ['1 PM', '1:00 PM', '1pm', '13:00', '1:00', '1:00 PM Wednesday', '1 PM Wednesday'],
          hints: [
            'Count the business hours left on Tuesday: from 2 PM to 5 PM is how many?',
            'That is 3 hours, so 5 more are owed. Wednesday starts at 8 AM. Add 5 hours.',
          ],
          solution: 'Tuesday 2 PM to 5 PM is 3 business hours. That leaves 8 − 3 = 5. Wednesday starts at 8 AM, so 5 hours later is 1 PM. The deadline is Wednesday at 1:00 PM.',
          after: 'Wednesday at 1 PM. Overnight does not count, because the clock runs only in support hours.',
        },
      },
      {
        lab: {
          title: 'Working the queue',
          at: 2,
          intro: 'Marisol’s queue just filled. Come to the help desk. Four tickets, one technician. The order is your call.',
          steps: [
            {
              do: 'Read the queue',
              see: 'A: email is down for the whole company. B: one user’s mouse double-clicks. C: the CEO’s laptop won’t print, board meeting in one hour. D: a new hire needs software by Friday.',
            },
            {
              do: 'Pick the first ticket',
              ask: 'Which goes first?',
              replies: [
                'A: email is down for everyone',
                'C: the CEO, because of the title',
                'B: the mouse, because it is quick',
              ],
              right: 0,
              why: 'A has the biggest impact and is urgent. A title does not set priority. A quick fix is tempting, but it does not outweigh a company-wide outage.',
            },
            {
              do: 'Order the rest',
              ask: 'After A, which is next?',
              replies: [
                'C: one person, but the deadline is an hour away',
                'D: the new hire',
                'B: the mouse',
              ],
              right: 0,
              why: 'C is a single user, but a meeting in an hour makes it urgent. D has days to spare and B has a workaround.',
            },
            {
              do: 'Tell the waiting users',
              see: 'You send B and D a short note each: ticket received, where they stand in line, and when to expect an update. Neither is fixed, but neither is wondering.',
            },
            {
              do: 'Check the clock',
              ask: 'B has been waiting two days for the user to reply. Does the SLA clock keep running?',
              replies: [
                'No; “pending” pauses the clock',
                'Yes, always',
                'Only on weekends',
              ],
              right: 0,
              why: 'Most SLAs pause while a ticket waits on the user. It is not the help desk’s delay. Check your own SLA’s wording.',
            },
          ],
          record: 'In your own words: how do impact and urgency decide priority?',
          after: 'Impact and urgency, not noise. That is how a good queue stays fair, and fast where it counts.',
        },
      },
      {
        code: {
          title: 'Gwen’s call becomes a ticket',
          kind: 'write',
          prompt: 'Write the ticket description for Gwen’s call in 2 to 5 sentences: the printer problem, since when, what was already checked and how urgent it is.',
          starter: 'Printer broken.',
          tests: [
            { name: '25 to 90 words', words: [25, 90] },
            { name: '2 to 5 sentences', sentences: [2, 5] },
            { name: 'Names the printer problem', uses: 'printer|print' },
            { name: 'Says since when', uses: 'since|yesterday|this morning|today' },
            { name: 'Says what was checked or tried', uses: 'tried|checked|restart|rebooted|tested' },
            { name: 'Says how urgent it is', uses: 'urgent|due|deadline|payroll|by ' },
          ],
          hints: [
            'Start with who and what: “Gwen in Accounting reports…”',
            'Say since when, and what was checked: another user prints fine.',
            'End with the deadline: payroll is due today.',
          ],
          solution: 'Gwen in Accounting reports that her laptop shows the printer as offline since this morning, after her desk was moved. A colleague at the next desk prints fine, so it is only her laptop. She restarted the laptop and checked the paper. Payroll is due today, so this is urgent.',
          review: 'A good ticket description says who, what, since when, what was already tried, and the urgency, in plain words anyone could act on.',
          after: 'Anyone could pick that ticket up and start at the right place. That is the point of a ticket.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is the difference between impact and urgency, with one example?',
          look: ['impact', 'urgency', 'people', 'soon'],
          model: 'Impact is how many people or how much is affected. Urgency is how soon it must be fixed. A one-person problem with a meeting in an hour has low impact but high urgency.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: the problems that make up most of those tickets, and the quick ways to fix them.' },
    ],
    recap: [
      'A ticket is one record per problem: who, a specific summary, a description, a category, a priority and a status.',
      'Priority comes from impact (how many, how bad) and urgency (how soon), never from volume or titles.',
      'An SLA promises a response time and a resolution time, counted in business hours, paused while waiting on the user.',
      'Tell waiting users where they stand. Warn people early if a deadline is slipping.',
    ],
    words: [
      { term: 'ticket', means: 'the written record of one problem, from report to fix' },
      { term: 'incident', means: 'something that was working and is now broken' },
      { term: 'service request', means: 'a normal, expected ask, such as a new mouse or software' },
      { term: 'impact', means: 'how many people or how much work a problem affects' },
      { term: 'urgency', means: 'how soon a problem has to be fixed' },
      { term: 'SLA', means: 'service level agreement: a written promise about response and fix times' },
    ],
    homework: {
      deed: 'Write three practice tickets and put them in priority order',
      how: 'Take three small computer problems you know of (yours, a friend’s or made up). Write each as a ticket: a one-line summary, then a description with what, since when, what was tried. Give each a priority, with one sentence on its impact and urgency. Put them in the order you would work them.',
      link: 'https://www.atlassian.com/software/jira/service-management',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'it103-3',
    title: 'The Usual Suspects: Passwords, Printers, Email, Wi-Fi',
    minutes: 13,
    goals: [
      'Reset an account safely and spot why it keeps locking',
      'Clear a stuck print queue and find a printer problem',
      'Decide whether an email or Wi-Fi problem is the device, the account or the network',
    ],
    steps: [
      {
        say: 'At any help desk a handful of problems fill most of the queue. Learn the usual suspects and you can solve a lot of tickets in minutes.',
        board: {
          title: 'IT 103 · Lesson 3: The Usual Suspects',
          lines: [
            'Passwords and locked accounts',
            'Printers and the print queue',
            'Email: the account or the app?',
            'Wi-Fi: this device, or the network?',
          ],
        },
      },
      { say: 'Passwords first. People forget them, lock themselves out, or find that they have expired. All three are normal, so make them easy to fix.' },
      {
        say: 'Rule one: never ask for a user’s password and never send one in plain email. You reset it; you do not need to know it.',
        board: {
          title: 'A safe password reset',
          lines: [
            '1. Verify who is asking, by your policy',
            '2. Reset it, or send them to self-service reset',
            '3. Set “must change at next sign-in”',
            '4. Check their second sign-in step (MFA) works',
            '5. Confirm they can sign in, then note the ticket',
          ],
        },
      },
      { say: 'MFA, multi-factor sign-in, asks for a second proof: a code, a phone prompt, a key. If the phone is lost, verify first, then set up a new method.' },
      { say: 'A classic: the user changes her password, then her account locks again and again every few minutes. Why?' },
      { say: 'Her old password is still saved somewhere, usually the phone’s mail app. It keeps trying and trips the lockout rule. Update it there.' },
      {
        check: {
          ask: 'After a password change, an account keeps locking every ten minutes. What is the most likely cause?',
          replies: [
            'The new password is too short',
            'An old saved password on another device keeps trying',
            'Her keyboard is broken',
          ],
          right: 1,
          why: 'A phone, a second laptop or a mapped drive with the old password retries in the background and trips the lockout. Update or remove it there.',
        },
      },
      {
        say: 'Printers next. A print job travels from the app through the driver to a queue, and from the queue to the printer. Break anywhere and nothing prints.',
        board: {
          title: 'Print problem checklist',
          lines: [
            'Printer on, paper in, no error light?',
            'Is the right printer chosen?',
            'Look at the queue: a stuck job blocks the rest',
            'Connected? (network or USB cable)',
            'Last: reinstall the driver',
          ],
        },
      },
      { say: 'The stuck job is the most common cause. One bad document jams the queue, and everything behind it waits. Cancel it, and the rest flow.' },
      {
        say: 'Email. The question is always: is it the account, or the app on this device? Webmail in a browser tells you.',
        board: {
          title: 'Email: account or app?',
          lines: [
            'Try webmail in a browser with the same login',
            'Works there, not in the app: fix the app or its profile',
            'Fails there too: account, password or mailbox',
            'Mailbox full or account locked are common causes',
          ],
        },
      },
      { say: 'One more in email: phishing. If a user clicked a suspicious link or typed her password into it, report it at once as a security incident.' },
      {
        say: 'Wi-Fi. First find the scope: only one device, or everyone? That decides whether the problem is in the device or in the network.',
        board: {
          title: 'The Wi-Fi ladder',
          lines: [
            'Do other devices work here?',
            'Is Airplane mode off, and Wi-Fi on?',
            'Forget the network and join again',
            'Restart the device, then the router',
            'Try a cable, or a different network',
          ],
        },
      },
      {
        check: {
          ask: 'A laptop shows “connected” to Wi-Fi with no internet. A phone on the same Wi-Fi has no internet either. Where do you look?',
          replies: ['At the laptop’s software', 'At the router or internet connection', 'At the laptop’s keyboard'],
          right: 1,
          why: 'Two different devices fail alike, so the fault is the shared part: the router or the internet service. The laptop is fine.',
        },
      },
      {
        lab: {
          title: 'Two quick fixes',
          at: 0,
          intro: 'Back to the demonstration table. A printer and a laptop sit here with two tickets. Let’s fix both.',
          steps: [
            {
              do: 'Open the print queue',
              see: 'One job called Payroll.xlsx says Error, and ten more wait behind it. Nothing prints, though the printer’s light is green and it has paper.',
            },
            {
              do: 'Choose the fix',
              ask: 'The printer is fine. What clears this jam?',
              replies: [
                'Cancel the stuck job, then test print',
                'Buy a new printer',
                'Reinstall the operating system',
              ],
              right: 0,
              why: 'One bad job blocks the line. Cancel it and the queue moves. If it did not, restart the print service before a new driver.',
            },
            {
              do: 'Cancel it and print a test page',
              see: 'The ten waiting pages print at once. A test page confirms it. You tell the user, and note the stuck job in the ticket.',
            },
            {
              do: 'Open the email ticket',
              see: 'A user says mail will not open on her laptop and shows “Disconnected.” You sign in to webmail with her login. Her inbox loads, and new mail is there.',
            },
            {
              do: 'Narrow it down',
              ask: 'Webmail works, but the mail app does not. Where is the problem?',
              replies: [
                'In the mail app or its profile on that laptop',
                'In her account or password',
                'In the mail server',
              ],
              right: 0,
              why: 'Webmail uses the same account and server and works, so both are fine. The fault is in the app or profile on that laptop.',
            },
            {
              do: 'Re-add the account',
              see: 'You remove her account from the mail app and add it again. It syncs, and everything shows up. Her mail was safe on the server all along.',
            },
          ],
          record: 'In your own words: how did you decide where each problem was?',
          after: 'Narrow it down first: queue or printer, app or account. It is the fastest fix there is.',
        },
      },
      {
        note: {
          prompt: 'Write your own “first three things I check” for passwords, printers, email and Wi-Fi, in your own words.',
          example: 'Passwords: verify, reset, check MFA. Printers: queue, power, connection. Email: webmail test. Wi-Fi: other devices, forget and rejoin, router.',
        },
      },
      { pause: PAUSE },
      { say: 'Last lesson: how to write the fix down so that nobody has to solve it twice, and when to hand a problem on.' },
    ],
    recap: [
      'Never ask for a password or send one in email. Verify the user, reset, and force a change at next sign-in.',
      'A user who keeps locking out after a password change usually has the old password saved on another device.',
      'A stuck print job blocks the queue: cancel it first. Webmail separates an account problem from an app problem.',
      'For Wi-Fi, find the scope first: if other devices fail too, the fault is the router or internet, not the device.',
    ],
    words: [
      { term: 'MFA', means: 'multi-factor authentication: a second proof of identity after the password' },
      { term: 'lockout', means: 'an account blocked after too many wrong password tries' },
      { term: 'print queue', means: 'the list of jobs waiting to print' },
      { term: 'webmail', means: 'email read in a browser instead of in an app' },
      { term: 'phishing', means: 'a fake message that tries to steal a password or get a click' },
      { term: 'scope', means: 'how many people or devices a problem affects' },
    ],
    homework: {
      deed: 'Check the Wi-Fi ladder and your own account security',
      how: 'On your own computer, work through the Wi-Fi ladder in order and note what each step does. Then check your main email account: turn on a second sign-in step (MFA) if it is off, and look for any old devices still signed in that you no longer use.',
      link: 'https://www.cisa.gov/secure-our-world/more-than-a-password',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'it103-4',
    title: 'Writing It Down: Knowledge Bases and Escalation',
    minutes: 13,
    goals: [
      'Write a knowledge-base article someone else can follow',
      'Tell when to hand a ticket to the next tier',
      'Write a hand-off note that saves the next person time',
    ],
    steps: [
      {
        say: 'Marisol says it best: the next person with this problem will be glad you wrote it down. Often it is you.',
        board: {
          title: 'IT 103 · Lesson 4: Writing It Down',
          lines: [
            'Knowledge-base articles',
            'Steps anyone can follow',
            'When to escalate',
            'A hand-off note that works',
          ],
        },
      },
      { say: 'A knowledge base is a library of fixes. Solve something once and write it down, and you have solved it for everyone, even at midnight.' },
      {
        say: 'A good article has the same shape every time, so people can find the part they need.',
        board: {
          title: 'Parts of an article',
          lines: [
            'Title in the user’s own words: “My print job is stuck”',
            'Symptom: what the person sees',
            'Steps: numbered, one action each',
            'Expected result, and what to do if it does not work',
            'Owner and the date last checked',
          ],
        },
      },
      { say: 'Write the title the way a user would search for it. “Spooler service restart” is how we think. “Printing is stuck” is how they type.' },
      {
        say: 'Steps: one action each, in order, naming exact buttons. Say what the reader should see after the step. Write for the newest person on the team.',
        board: {
          title: 'Writing good steps',
          lines: [
            'One action per step',
            'Name the exact button or menu',
            'Say what they should see next',
            'Never write “simply”, “just” or “obviously”',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the better step in a knowledge-base article?',
          replies: [
            'Just fix the settings.',
            'Open Settings, then Printers. You should see your printer in the list.',
            'Do what you did last time.',
          ],
          right: 1,
          why: 'It names the exact menus and says what to expect. “Just” sounds like a put-down and says nothing about what to click.',
        },
      },
      { say: 'Test every article. Hand it to someone who has never seen it, and watch where they stumble. Fix those spots.' },
      { say: 'And keep it fresh. A wrong or old article is worse than none. Put a date and an owner on it, and review it now and then.' },
      { say: 'Never put passwords or private details in an article or a ticket. Anyone with access to the tool can read them.' },
      {
        code: {
          title: 'Write a knowledge-base article',
          kind: 'write',
          prompt: 'Write an article called “My print job is stuck” for users: a title line, a line starting “Symptom”, at least three numbered steps, and when to call the help desk.',
          starter: 'Print stuff broke. Just restart it, obviously.',
          tests: [
            { name: '60 to 220 words', words: [60, 220] },
            { name: 'Has a line starting with “Symptom”', uses: '(^|\\n)\\s*Symptom' },
            { name: 'At least three numbered steps', count: '(^|\\n)\\s*[1-9][.)]\\s', min: 3 },
            { name: 'Mentions the print queue or cancelling', uses: 'queue|cancel' },
            { name: 'Says when to call the help desk', uses: 'help desk' },
            { name: 'Avoids “simply”, “just” and “obviously”', lacks: '\\b(obviously|simply|just)\\b' },
          ],
          hints: [
            'Start with the title, then “Symptom:” and what the user sees: pages do not print and the printer shows Error.',
            'Steps: 1. Open the print queue. 2. Right-click the stuck job. 3. Choose Cancel. 4. Print a test page.',
            'Finish with: if it still does not print, contact the help desk with the ticket number.',
          ],
          solution: 'My print job is stuck\n\nSymptom: You press Print, nothing comes out, and the job shows Error or waits in the list.\n\nSteps:\n1. Open Settings, choose Printers, and select your printer.\n2. Click Open print queue.\n3. Right-click the job marked Error and choose Cancel.\n4. Print a test page. You should see it come out within a minute.\n\nIf it still does not print, call the help desk and give your name and the printer’s name.',
          review: 'A good article has a user-worded title, a symptom, short numbered steps that name exact buttons and say what to expect, and a clear point to ask for help.',
          after: 'Anyone can follow that, even at midnight. That is what a good article does.',
        },
      },
      {
        say: 'Now escalation. A help desk is the first tier. Tier 2 are deeper specialists, and tier 3 are engineers or the vendor. Handing on is part of the job.',
      },
      {
        say: 'Escalate when the fix needs access you do not have, when the article did not work, when many people are hit, or when the deadline is close.',
        board: {
          title: 'When to escalate',
          lines: [
            'The fix needs access or authority you do not have',
            'You followed the article and it did not work',
            'Many people are affected, or work has stopped',
            'The SLA is about to be missed',
            'Anything that looks like a security incident',
          ],
        },
      },
      {
        check: {
          ask: 'A user says a strange message demands payment to unlock all her files. What do you do?',
          replies: [
            'Tell her to restart and see if it goes away',
            'Escalate right away as a security incident, following your company’s procedure',
            'Close the ticket as a software bug',
          ],
          right: 1,
          why: 'It looks like ransomware. Speed matters, and the security team has to be told at once. Follow your company’s procedure.',
        },
      },
      {
        say: 'A hand-off note has four parts. Whoever gets it should never have to ask the user again, or ask you.',
        board: {
          title: 'A hand-off note',
          lines: [
            'The problem, with who and where',
            'What you tried and what happened',
            'What you need from them',
            'How urgent, and what the user was told',
          ],
        },
      },
      {
        lab: {
          title: 'Handing a ticket on',
          at: 2,
          intro: 'Marisol has one for you at the help desk. You have done what you can. Now let’s hand it on well.',
          steps: [
            {
              do: 'Read the ticket',
              see: 'A user cannot open the shared Finance drive. You confirmed her account works and the network is fine, and a colleague with her job opens it. The article says re-add her to the Finance group, but you cannot change groups.',
            },
            {
              do: 'Decide',
              ask: 'Why escalate this ticket?',
              replies: [
                'The fix needs access you do not have',
                'The user is impatient',
                'You dislike the ticket',
              ],
              right: 0,
              why: 'Escalation is right when the fix is outside your access or authority. Impatience alone is not a reason, and a dislike never is.',
            },
            {
              do: 'Draft the note to tier 2',
              ask: 'Which note will save tier 2 the most time?',
              replies: [
                'jsmith denied on Finance drive. Account, network OK; peer fine. Needs group add (KB-112).',
                'Finance drive broken. Please fix.',
                'User upset about drive. Please call her.',
              ],
              right: 0,
              why: 'It names who, what you checked, and exactly what is needed, with the article reference. The others make tier 2 start again.',
            },
            {
              do: 'Tell the user',
              see: 'You call her: “I’ve passed this to our senior team with everything I found. You’ll hear from us by 2 PM.” She knows exactly what happens next.',
            },
            {
              do: 'Update the ticket',
              see: 'You assign it to tier 2, leave it In progress (not Pending: the user is not the one we wait on), paste the note in, and add the promised time.',
            },
          ],
          record: 'In your own words: the four parts of a good hand-off note.',
          after: 'The best escalation is one nobody has to ask a question about. You have just written one.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what makes a hand-off note good, and why does it matter?',
          look: ['tried', 'need', 'urgent', 'ask'],
          model: 'A good note says the problem, what I tried, what I need from them and how urgent it is, so the next person never has to ask the user or me again. It saves time and shows the user the ticket is moving.',
        },
      },
      { pause: PAUSE },
      { say: 'That is IT 103. Listen, write it down, fix the usual suspects, and pass on what you cannot fix. That is how people get promoted out of the help desk.' },
    ],
    recap: [
      'A knowledge-base article has a title in the user’s words, a symptom, numbered steps, an expected result and a way to get help.',
      'Write one action per step, name the exact buttons, say what to expect, and never write “just” or “obviously”.',
      'Test every article on a newcomer, keep a date and owner on it, and never put passwords in tickets.',
      'Escalate when the fix is beyond your access, the article failed, many are hit, the deadline is near, or it is security.',
    ],
    words: [
      { term: 'knowledge base', means: 'a library of written fixes and how-tos that people can search' },
      { term: 'symptom', means: 'what the user sees going wrong' },
      { term: 'escalate', means: 'hand a ticket to someone with more skill or authority' },
      { term: 'tier', means: 'a level of support: tier 1 is the help desk, higher tiers are specialists' },
      { term: 'hand-off note', means: 'the summary that travels with an escalated ticket' },
      { term: 'ransomware', means: 'malware that locks files and demands payment to release them' },
    ],
    homework: {
      deed: 'Write a real how-to article for something you fixed',
      how: 'Pick a problem you have fixed for yourself or someone else. Write the article: a title in plain words, the symptom, numbered steps, what should happen, and when to ask for help. Then give it to someone who has not seen it, watch them follow it, and fix the spots where they stumble.',
      link: 'https://www.atlassian.com/itsm/knowledge-management',
    },
  },
];

export const EXAM = [
  {
    ask: 'A caller says, “Nothing works!” What is the best next thing to say?',
    replies: [
      'That is not enough to go on; call back later',
      'Reboot it and call again',
      'That sounds frustrating. What exactly happens when you try to open something?',
      'Which version of Windows are you running?',
    ],
    right: 2,
    why: 'Name the feeling in one sentence, then ask an open question about what she sees. Jargon questions and brush-offs do not move the call forward.',
  },
  {
    ask: 'You repeat a caller’s problem back to him in your own words. What is the main reason?',
    replies: [
      'It fills the time while the ticket loads',
      'It makes the call shorter',
      'It proves the caller is who he says he is',
      'It confirms you understood before you spend time fixing the wrong thing',
    ],
    right: 3,
    why: 'A read-back catches misunderstandings early. It is not identity verification and rarely makes a call shorter, but it saves an hour of wrong work.',
  },
  {
    ask: 'A caller says she is the new VP, has lost her phone and needs MFA turned off “right now.” What do you do?',
    replies: [
      'Turn it off; she sounds senior',
      'Verify her identity by your policy first, then set up a new method',
      'Ask her to email her password',
      'Tell her to wait a week',
    ],
    right: 1,
    why: 'A hurried, senior caller is the classic cover for a social engineer. Verify first, then set up a new second step. Never remove MFA on a voice alone.',
  },
  {
    ask: 'Ticket 1: a single user’s monitor flickers, no deadline. Ticket 2: sign-in is down for all 300 staff. Which has the higher priority, and why?',
    replies: [
      'Ticket 1; it is the quicker fix',
      'Ticket 1; it was reported first',
      'Ticket 2; its impact and urgency are both high',
      'Ticket 2; the caller was louder',
    ],
    right: 2,
    why: 'Priority comes from impact and urgency. Three hundred people stopped is both. Speed of fix, order of arrival and volume do not set priority.',
  },
  {
    ask: 'A P3 ticket must be resolved in 3 business days. Support hours are Monday to Friday, 8 to 5. It opens at 3:00 PM on a Thursday. When is it due?',
    replies: [
      'Sunday at 3:00 PM',
      'Monday at 3:00 PM',
      'Tuesday at 3:00 PM',
      'Wednesday at 3:00 PM',
    ],
    right: 2,
    why: 'Weekends do not count as business days. Friday is day one, Monday day two and Tuesday day three, so it falls due Tuesday at 3:00 PM.',
  },
  {
    ask: 'A ticket has waited on the user’s reply for three days. What usually happens to the SLA clock?',
    replies: [
      'It keeps running, and the help desk is at fault',
      'It pauses while the ticket waits on the user',
      'It restarts from zero each day',
      'It runs only at night',
    ],
    right: 1,
    why: 'Most SLAs pause for the user’s time, because the delay is not the help desk’s. Check your own SLA for its exact wording.',
  },
  {
    ask: 'A user’s account locks again every few minutes after she changed her password. She also reads mail on her phone. What do you try first?',
    replies: [
      'Update the saved password in her phone’s mail app',
      'Replace her laptop',
      'Make the password shorter',
      'Reinstall the mail server',
    ],
    right: 0,
    why: 'An old password saved on the phone retries in the background and trips the lockout. Updating it there stops the loop.',
  },
  {
    ask: 'Webmail works in the browser, but the mail app on the same laptop shows “Disconnected.” Where is the fault most likely to be?',
    replies: [
      'The mail server is down',
      'Her account is disabled',
      'The router',
      'The mail app or its profile on that laptop',
    ],
    right: 3,
    why: 'Webmail uses the same account and server and works, so those are fine. Only the app is left, so remove and re-add the account.',
  },
  {
    ask: 'A printer’s queue is jammed: ten jobs wait behind one document marked Error. What is the quickest correct fix?',
    replies: [
      'Cancel the stuck job so the others print',
      'Reinstall the operating system',
      'Buy a new printer',
      'Print everything again',
    ],
    right: 0,
    why: 'One bad job blocks the ones behind it. Cancel it and the queue flows. Restart the print service next, and a new driver last.',
  },
  {
    ask: 'You wrote a fix as: “Just fix the proxy setting.” What is wrong with it as a knowledge-base step?',
    replies: [
      'It is too long',
      'It names no exact menus, says what to expect, and the word “just” sounds dismissive',
      'It uses the word proxy',
      'Nothing; it is concise',
    ],
    right: 1,
    why: 'A good step says which menu and button, and what the reader will see. “Just” belittles the reader and says nothing about how to do it.',
  },
];
