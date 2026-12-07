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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'it103-5',
    title: 'Narrowing Down the Fault: One Change at a Time',
    minutes: 13,
    goals: [
      'Find where a fault lives by comparing a working case with a broken one',
      'Split a chain of parts in half to find the bad one in a few tests',
      'Change one thing at a time and keep a note so you can undo it',
    ],
    steps: [
      {
        say: 'Welcome back. Unit 1 gave you the usual suspects. Today is for the problems that are not usual, where you have to find the fault yourself.',
        board: {
          title: 'IT 103 · Lesson 5: Narrowing Down the Fault',
          lines: [
            'Scope: who, what, where, when',
            'Compare a working case with the broken one',
            'Split the chain in half',
            'One change at a time, written down',
          ],
        },
      },
      { say: 'The skill is the same one from IT 101’s troubleshooting method, with more discipline. Make the problem smaller until only one thing is left to blame.' },
      {
        say: 'Start with scope. Four questions shrink the search before you touch anything.',
        board: {
          title: 'Scope the problem',
          lines: [
            'Who: one person, a team, everyone?',
            'What: one app, one site, the whole machine?',
            'Where: one room, one network, one device?',
            'When: since what time? What changed just before?',
          ],
        },
      },
      { say: 'Compare. If Omar can open the shared drive and Dana cannot, you have a gift: a working case beside a broken one. List every difference between them.' },
      { say: 'Different laptop, account, desk or software. Each test removes one difference, and the fault is in the last one standing.' },
      { say: 'Know your baseline too. It is what normal looks like: how fast a page usually loads, which lights usually blink. Without it you cannot see “wrong”.' },
      {
        check: {
          ask: 'Two users on one floor have the same laptop model. Only one cannot reach the shared drive. What is most useful to do first?',
          replies: [
            'Reinstall her operating system',
            'List what is different between the two machines and accounts',
            'Replace her laptop',
          ],
          right: 1,
          why: 'Same model, so the difference is elsewhere: account, software, settings or location. A working twin tells you where to look. Big fixes come last.',
        },
      },
      {
        say: 'Now the split. If the problem sits somewhere along a chain of parts, test the middle. Each test throws away half the chain.',
        board: {
          title: 'Half-split a chain',
          lines: [
            'Laptop → Wi-Fi → router → internet → website',
            'Test the middle: can you reach the router?',
            'Yes: the fault is further along. No: it is nearer.',
            'Test the middle of what is left. Repeat.',
          ],
        },
      },
      { say: 'Guessing the likeliest part first is fine when you have experience. But when your guesses run out, splitting never fails, and it is fast.' },
      {
        say: 'Next rule: change one thing at a time. Change three and it works, and you never learn which one fixed it. You may have broken something else.',
        board: {
          title: 'Change one thing',
          lines: [
            '1. Write down what it is now (a screenshot works)',
            '2. Make one change',
            '3. Test it with the user',
            '4. No help? Undo it, then try the next',
          ],
        },
      },
      { say: 'Undoing matters. Leave a failed experiment in place and, a week later, nobody knows why that setting is odd. Put things back, and note what you tried.' },
      {
        check: {
          ask: 'You turned off an antivirus tool, cleared the cache and updated a driver. The problem is gone. What did you do wrong?',
          replies: [
            'Nothing; it works now',
            'You changed three things, so you do not know the cause, and the antivirus may be off',
            'You should have updated the driver first',
          ],
          right: 1,
          why: 'With three changes you cannot tell what mattered, and the antivirus may still be off. One change, test, then the next, would have shown the cause.',
        },
      },
      { say: 'If you cannot find the root cause quickly, give a workaround, like webmail for a broken mail app. Keep the ticket open for the real fix.' },
      { say: 'Common mistakes: fixing the symptom and moving on, assuming the user is wrong, and forgetting to ask the user to test. Always have them try it.' },
      {
        lab: {
          title: 'The drive that will not open',
          at: 0,
          intro: 'Come to the demonstration table. Dana’s laptop is here, and Omar’s next to it. She cannot open the shared drive. He can.',
          steps: [
            {
              do: 'Scope it',
              see: 'Dana’s laptop cannot open the shared drive. Omar’s opens it fine. Both are on the same Wi-Fi, so the network and the file server are working for someone.',
            },
            {
              do: 'Choose the next test',
              ask: 'What do you test next?',
              replies: [
                'Sign in on Omar’s laptop as Dana and open the drive',
                'Reinstall Windows on Dana’s laptop',
                'Replace the router',
              ],
              right: 0,
              why: 'Dana on Omar’s laptop swaps one difference, the account, and keeps the machine the same. It tells you whether the fault is her account or her laptop.',
            },
            {
              do: 'Run that test',
              see: 'Dana’s account opens the drive on Omar’s laptop with no trouble. Her account and permissions are fine, so the fault is on her laptop.',
            },
            {
              do: 'Ask what changed',
              ask: 'Dana says she installed a VPN app yesterday. What is the sensible next step?',
              replies: [
                'Turn the VPN off, and only that, then test the drive',
                'Uninstall the VPN, reset her password and reboot, all together',
                'Tell her it will probably fix itself',
              ],
              right: 0,
              why: 'One change, then a test. If it works you know the VPN was the cause. If it does not, turn it back on and move to the next idea.',
            },
            {
              do: 'Test and write it down',
              see: 'With the VPN off, the drive opens. You note it in the ticket: cause, what you changed, and a request to the network team about the VPN’s settings.',
            },
          ],
          record: 'In your own words: why did you swap only one difference at a time?',
          after: 'Scope, compare, one change, test. The VPN was the last difference standing, and the ticket says so for the next person.',
        },
      },
      {
        solve: {
          title: 'How many tests to find it?',
          prompt: 'A fault is somewhere in a chain of 16 parts and you can test any one of them. Testing the middle of what is left each time, what is the most tests you need to find the bad part?',
          answer: 4,
          unit: 'tests',
          hints: [
            'One test throws away half the chain. 16 becomes how many?',
            '16 → 8 → 4 → 2 → 1. Count the arrows.',
          ],
          solution: 'Each test halves the parts that could be at fault: 16, 8, 4, 2, 1. That is 4 tests at most. Testing from one end could take up to 15.',
          after: 'Four tests, not fifteen. That is why splitting beats going down the line.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do a working case and a broken case help you find a fault?',
          look: ['difference', 'compare', 'one', 'change'],
          model: 'If one thing works and a similar one does not, the fault must be in something that differs. I list the differences and remove them one at a time.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: the hardest part of the job. Callers who are angry, rushed or lost, and what to say to them.' },
    ],
    recap: [
      'Scope first: who, what, where and when. Then compare a working case with the broken one.',
      'Splitting a chain in half finds a fault in a few tests; 16 parts take at most 4.',
      'Change one thing at a time, write down what it was, and undo what did not help.',
      'Give a workaround when the fix will take a while, and keep the ticket open.',
    ],
    words: [
      { term: 'scope', means: 'how far a problem reaches: who, what, where and when' },
      { term: 'baseline', means: 'what normal looks like, so you can spot what is wrong' },
      { term: 'half-split', means: 'testing the middle of a chain to rule out half of it' },
      { term: 'workaround', means: 'a temporary way to keep working while the real fix waits' },
      { term: 'root cause', means: 'the real reason a problem happens, not just its symptom' },
    ],
    homework: {
      deed: 'Find a real fault by comparing a working case with a broken one',
      how: '1. Pick a small problem at home: a device that will not join Wi-Fi, an app that fails on one phone, a page that loads on one computer only. 2. Write the scope: who, what, where, when. 3. Find a working case and list every difference. 4. Change one difference at a time, writing each change and the result. 5. Keep the list as your ticket note.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'it103-6',
    title: 'Hard Calls: Angry, Rushed and Lost Callers',
    minutes: 12,
    goals: [
      'Calm an upset caller without arguing or giving in',
      'Say no to a request and still offer a way forward',
      'Set honest expectations about what happens next and when',
    ],
    steps: [
      {
        say: 'Some calls are not about the computer at all. The person is angry, rushed or afraid. Today we practice those calls.',
        board: {
          title: 'IT 103 · Lesson 6: Hard Calls',
          lines: [
            'Let them vent, then acknowledge',
            'Own what you can do next',
            'Say no, and offer something',
            'Be honest about time',
          ],
        },
      },
      { say: 'Remember what is going on. A person with a broken computer has lost time and feels helpless. The anger is rarely about you, so do not take it home.' },
      {
        say: 'A simple pattern works: listen, acknowledge, own, act. Each part takes one sentence.',
        board: {
          title: 'Listen · Acknowledge · Own · Act',
          lines: [
            'Listen: let the person finish',
            'Acknowledge: "That would frustrate me too."',
            'Own: "Here is what I am going to do."',
            'Act: do it, and report back',
          ],
        },
      },
      { say: 'Acknowledge the feeling, not the blame. “I’m sorry this has cost you the morning” is true and kind. “Our system is terrible” is neither.' },
      { say: 'Never say “calm down”, “as I already said”, or “that’s not my job”. And do not argue about who is at fault. It does not get the printer working.' },
      {
        check: {
          ask: 'A caller shouts: “This is the third time this week! Your department is useless!” What is the best first reply?',
          replies: [
            '“Calm down, sir.”',
            '“Three times is frustrating. Let me look at all three tickets and fix this properly.”',
            '“Other people don’t have this problem.”',
          ],
          right: 1,
          why: 'It acknowledges the repeat, shows you are taking ownership and promises an action. “Calm down” and comparing him to others both raise the temperature.',
        },
      },
      {
        say: 'Callers also ask for things you cannot do: install unapproved software, skip a security step, fix a personal phone. You still owe them a way forward.',
        board: {
          title: 'How to say no',
          lines: [
            'Say what you can do first',
            'Say what you cannot do, and why in one sentence',
            'Give the next step: the form, the person, the date',
            'Never leave them with just "no"',
          ],
        },
      },
      { say: 'For example: “I can’t install that, as it is not on our approved list. I can send the request to security today. They usually answer in two days.”' },
      { say: 'That answer is honest, short and useful. Notice it names a real next step and does not blame a policy-maker you will never meet.' },
      {
        say: 'Honest time matters most. Never promise “five minutes” unless you are sure. A late fix after a firm promise hurts more than a fair estimate.',
        board: {
          title: 'Promising time',
          lines: [
            'Give a range: "by this afternoon"',
            'Promise only what you control',
            'Say when you will next update them, even if nothing changed',
            'Then do exactly that',
          ],
        },
      },
      {
        check: {
          ask: 'You are not sure a fix will take under an hour. What do you tell the user?',
          replies: [
            '“It will be done in 10 minutes.”',
            '“I expect it by early afternoon. I will update you at noon either way.”',
            '“It will be done when it is done.”',
          ],
          right: 1,
          why: 'A range plus a promised update is honest and keeps the user informed. A short promise you cannot keep breaks trust, and a shrug leaves them guessing.',
        },
      },
      { say: 'Some behavior is not acceptable. If a caller swears at you, say once, calmly, that you will end the call if it continues. Then follow your policy.' },
      { say: 'Ask your lead for help when you are stuck, when a caller asks for a manager, or when you are upset yourself. Handing off kindly is a skill.' },
      { say: 'Afterward, take a minute. Breathe, stretch, write the ticket notes. You cannot be kind to the next caller if you carry the last one.' },
      {
        code: {
          title: 'Reply to an angry ticket',
          kind: 'write',
          prompt: 'A user wrote: “Third time my laptop froze this week. I lost my report. Fix it NOW!” Reply in 3 to 6 sentences: acknowledge, say what you will do, and give a time with an update.',
          starter: 'Calm down. We are busy. It will be fixed when we get to it.',
          tests: [
            { name: '35 to 110 words', words: [35, 110] },
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: 'Acknowledges the frustration or the loss', uses: 'sorry|frustrat|understand|lost' },
            { name: 'Says what you will do', uses: 'I will|I’ll|I am going to|I’m going to' },
            { name: 'Gives a time', uses: 'today|tomorrow|this afternoon|this morning|by [0-9]|hour|noon' },
            { name: 'Does not say calm down', lacks: 'calm down', flags: 'i' },
          ],
          hints: [
            'Start by naming what happened to them, such as the lost report.',
            'Then one sentence that starts “I will” and says what you will check: the three freezes, the logs, the laptop.',
            'End with a time and a promised update, such as “by 3 PM, and I will write again either way.”',
          ],
          solution: 'I’m sorry your laptop froze three times this week and that you lost your report. That is frustrating. I will look at all three freezes today and check the laptop’s memory and disk. I will write to you by 3 PM with what I find, even if I am not done. If you can, tell me what you were working in when it froze.',
          review: 'The professor looks for a real acknowledgement of the loss, a concrete action owned by the writer, an honest time with an update promised, and no blame or “calm down”.',
          after: 'Short, warm and specific. The user knows who is acting and when to expect word.',
        },
      },
      {
        note: {
          prompt: 'Write your own “say no” sentence for a request you could not grant, using: what I can do, what I cannot, and the next step.',
          example: 'I can’t reset that without verifying you. I can do it right now if you answer two questions, or you can come to the desk with your badge.',
        },
      },
      { pause: PAUSE },
      { say: 'Next: how the desk measures itself with numbers, and how to read them without being fooled.' },
    ],
    recap: [
      'Listen, acknowledge the feeling, own the next step, and then act.',
      'When you say no, say what you can do and give a real next step.',
      'Promise a range, not a hope, and say when you will update them next.',
      'Never argue about blame. Ask your lead for help when the call is beyond you.',
    ],
    words: [
      { term: 'acknowledge', means: 'say aloud that you understand how the person feels' },
      { term: 'ownership', means: 'making it clear that you are the one acting on the problem' },
      { term: 'de-escalate', means: 'lower the tension of a conversation rather than raise it' },
      { term: 'expectations', means: 'what the user believes will happen, and when' },
    ],
    homework: {
      deed: 'Write three calm replies to tense messages and test them on someone',
      how: '1. Write three short, tense messages a user might send (a lost file, a repeat fault, a refused request). 2. Answer each with acknowledge, own, act and a time. 3. Read your answers aloud to a friend or family member. 4. Ask which one would calm them most and why. 5. Keep the six messages as your practice file.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'it103-7',
    title: 'Reading the Desk’s Numbers Without Being Fooled',
    minutes: 12,
    goals: [
      'Work out SLA compliance, first-contact resolution and backlog',
      'Choose the median over the average when one case is extreme',
      'Spot a number that is being gamed and ask what it hides',
    ],
    steps: [
      {
        say: 'Every help desk is judged by numbers. Today you will learn to read them, and to notice when a number is not telling the truth.',
        board: {
          title: 'IT 103 · Lesson 7: The Desk’s Numbers',
          lines: [
            'SLA compliance and first-contact resolution',
            'Backlog: is the queue growing?',
            'Median or average?',
            'Numbers that can be gamed',
          ],
        },
      },
      { say: 'A number is only a summary. It is a tool for asking better questions, not a verdict. Always ask what is behind it.' },
      {
        say: 'Four numbers show up on almost every desk’s dashboard. Learn what each one counts.',
        board: {
          title: 'Four common numbers',
          lines: [
            'SLA compliance: tickets on time ÷ all tickets',
            'First-contact resolution: fixed on first contact ÷ all',
            'Backlog: tickets still open at the end of the period',
            'Reopen rate: tickets reopened ÷ tickets closed',
          ],
        },
      },
      { say: 'SLA compliance asks: how often did we keep our promise? If 68 of 80 tickets met their deadline, that is 68 ÷ 80, or 85 percent.' },
      { say: 'First-contact resolution, FCR, asks: how often did the first call or chat solve it? A high FCR means people do not have to call twice.' },
      { say: 'Backlog is simple arithmetic. Start with 20 open tickets. 50 arrive this week and 42 are closed. 20 plus 50 minus 42 leaves 28. The queue grew by 8.' },
      {
        check: {
          ask: 'The desk starts the week with 30 open tickets. 45 arrive and 50 are closed. How many are open at week’s end?',
          replies: ['25', '35', '125'],
          right: 0,
          why: '30 + 45 − 50 = 25. The backlog shrank by 5 because more were closed than arrived.',
        },
      },
      { say: 'Now averages. Five tickets took 1, 2, 2, 3 and 40 hours. The average is 9.6 hours, which describes none of them. One awful ticket dragged it up.' },
      {
        say: 'The median is the middle value when you line them up. Here it is 2 hours, and it fits what most people experienced.',
        board: {
          title: 'Average vs median',
          lines: [
            'Times: 1, 2, 2, 3, 40 hours',
            'Average (mean): 48 ÷ 5 = 9.6 hours',
            'Median (middle one): 2 hours',
            'Show both when one case is extreme',
          ],
        },
      },
      { say: 'With an even count, the median is halfway between the two middle values. Four tickets of 1, 2, 4 and 9 hours have a median of 3 hours.' },
      {
        solve: {
          title: 'SLA compliance',
          prompt: 'Last month the desk closed 80 tickets. 68 were closed inside their SLA deadline. What was the SLA compliance, in percent?',
          answer: 85,
          unit: '%',
          accept: ['85%', '85 percent'],
          hints: [
            'Divide the tickets on time by all tickets.',
            '68 ÷ 80 = 0.85. Turn it into a percent.',
          ],
          solution: '68 ÷ 80 = 0.85, which is 85 percent. Always divide by all the tickets closed, not just the ones that were late.',
          after: '85 percent. Some desks aim for 90 or 95, but yours depends on your agreement.',
        },
      },
      {
        solve: {
          title: 'The middle ticket',
          prompt: 'Resolution times in hours for five tickets: 4, 1, 3, 40, 2. What is the median, in hours?',
          answer: 3,
          unit: 'hours',
          hints: [
            'Put the numbers in order first, smallest to largest.',
            '1, 2, 3, 4, 40. Which one is in the middle?',
          ],
          solution: 'In order: 1, 2, 3, 4, 40. With five numbers the middle one is the third: 3 hours. The average would be 10 hours, which is misleading.',
          after: 'Three hours. The 40-hour ticket is worth a closer look, but it should not define everyone’s experience.',
        },
      },
      { say: 'Now the warning. Any number people are rewarded for can be gamed. Close tickets without fixing them and the resolution time looks great.' },
      {
        say: 'That is why we pair numbers. Fast closing with a high reopen rate, or high FCR with unhappy users, signals trouble.',
        board: {
          title: 'Pair the numbers',
          lines: [
            'Fast closing + high reopen rate: closing too soon',
            'High FCR + low satisfaction: rushed fixes',
            'Fast average + very old open tickets: hard ones skipped',
            'Numbers raise questions. People answer them.',
          ],
        },
      },
      {
        check: {
          ask: 'A technician closes 40 tickets a day, twice the team average, but 30 percent get reopened. What is the most likely story?',
          replies: [
            'The technician is simply the best on the team',
            'Tickets are being closed before they are fixed',
            'The users are lying',
          ],
          right: 1,
          why: 'A high reopen rate beside a high closing rate suggests tickets are closed too early. Coach the habit; do not just praise the volume.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do we usually look at the median as well as the average?',
          look: ['extreme', 'one', 'middle', 'typical'],
          model: 'One very long ticket can pull the average way up. The median is the middle value, so it shows what most people really experienced.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, a way to help people without being in the room: remote support, and how to change things safely.' },
    ],
    recap: [
      'SLA compliance is tickets on time divided by all tickets; backlog is open at the start plus new minus closed.',
      'The median is the middle value and fits typical experience when one case is extreme.',
      'First-contact resolution and reopen rate show whether fixes really hold.',
      'Pair every number with another so it cannot be gamed, then ask what is behind it.',
    ],
    words: [
      { term: 'SLA compliance', means: 'the share of tickets handled within their promised time' },
      { term: 'first-contact resolution', means: 'the share of issues solved the first time the user reached out' },
      { term: 'backlog', means: 'tickets still open at a given moment' },
      { term: 'median', means: 'the middle value when numbers are put in order' },
      { term: 'reopen rate', means: 'the share of closed tickets that come back open' },
    ],
    homework: {
      deed: 'Compute SLA, FCR and a median from ten practice tickets',
      how: '1. Open a spreadsheet and make ten made-up tickets with columns: opened, closed, hours, on time (yes or no), solved on first contact (yes or no). 2. Use COUNTIF to count the yes answers. 3. Compute SLA compliance and FCR as percents. 4. Compute the average and the median with AVERAGE and MEDIAN. 5. Write two sentences saying what the numbers show.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'it103-8',
    title: 'Remote Support and Making Changes Safely',
    minutes: 13,
    goals: [
      'Run a remote support session with the user’s permission and respect',
      'Record the way things were before you change them, so you can undo',
      'Close a session and write up exactly what you did',
    ],
    steps: [
      {
        say: 'Much support happens without being in the room. You see the user’s screen and, with permission, take the mouse. That is power, and it needs rules.',
        board: {
          title: 'IT 103 · Lesson 8: Remote Support',
          lines: [
            'Permission first, every time',
            'Respect what is on their screen',
            'Note the starting state, then change',
            'Test, end the session, write it up',
          ],
        },
      },
      { say: 'Remote tools take many forms, like Windows Quick Assist or your company’s chosen tool. Use only the one your policy names.' },
      {
        say: 'Start a session the same way each time. The user starts it, you confirm who they are, and you say what you intend to do.',
        board: {
          title: 'Starting a session',
          lines: [
            'The user opens the session or accepts it',
            'Verify who they are, as on a phone call',
            'Say: "I will look at the printer settings"',
            'Ask them to close private documents or windows',
          ],
        },
      },
      { say: 'A warning: scammers phone people pretending to be “tech support” and ask for a remote session. A real desk does not cold-call and ask for access.' },
      { say: 'So teach your users: you only start a remote session when they have contacted you, with a ticket they know about. Say that out loud to them.' },
      { say: 'Once in, you may see things not meant for you: an email, a bank page, a medical note. Do not read it, comment on it or copy it.' },
      {
        check: {
          ask: 'During a remote session, an HR spreadsheet with salaries is open on the user’s screen. What do you do?',
          replies: [
            'Look at it quickly; you might learn something useful',
            'Ask the user to close it before you continue, and do not read it',
            'Take a screenshot for your ticket',
          ],
          right: 1,
          why: 'Private data is not part of the job. Ask the user to close it, and keep screenshots to the problem itself, never the person’s private information.',
        },
      },
      {
        say: 'Before you change anything, write down how it is now. A screenshot of the setting, the old value, the date. That note is your undo button.',
        board: {
          title: 'Before you change anything',
          lines: [
            'Note the old setting or take a screenshot',
            'Make sure there is a backup if data is at risk',
            'Know how you will undo it',
            'Make one change, then test with the user',
          ],
        },
      },
      { say: 'A change that touches many people goes through your change process: a request, an approval, and a time when few people are working.' },
      { say: 'Test with the user before you leave. Ask them to repeat the thing that was broken. “It looks fixed to me” is not the same as “you printed the page”.' },
      {
        say: 'Then end the session cleanly. Close the tool, make sure no remote access stays on, and tell the user it has ended.',
        board: {
          title: 'Ending the session',
          lines: [
            'Ask the user to confirm the fix works',
            'Close the tool; no access left running',
            'Tell the user the session is over',
          ],
        },
      },
      {
        say: 'Write the note while it is fresh. Anyone reading the ticket should be able to repeat your fix, or undo it.',
        board: {
          title: 'The session note',
          lines: [
            'Problem, in the user’s words',
            'Starting state (screenshot, old value)',
            'The one change you made',
            'How it was tested, and who confirmed',
          ],
        },
      },
      {
        check: {
          ask: 'You fixed the printer remotely. The user is busy and says she will test it later. What is best?',
          replies: [
            'Close the ticket; she will call if there is a problem',
            'Ask for thirty seconds to print one page now, then close, and tell her the ticket number',
            'Leave the session open so you can check later',
          ],
          right: 1,
          why: 'A fix is not done until the user confirms it. Thirty seconds now avoids a repeat call. A session left open is a security risk.',
        },
      },
      {
        lab: {
          title: 'A remote session, start to finish',
          at: 0,
          intro: 'Come to the demonstration table. Sam’s laptop is on the screen. His email app keeps asking for a password. You are connected remotely.',
          steps: [
            {
              do: 'Ask permission and verify',
              see: 'Sam accepts the session after you confirm his name and ticket number. You tell him: “I will look at your mail settings. Please close anything private.” He closes a banking tab.',
            },
            {
              do: 'Record the starting state',
              ask: 'What do you do before you touch the mail settings?',
              replies: [
                'Take a screenshot of the current settings and note the date',
                'Delete the account at once',
                'Change them first, then write it up from memory',
              ],
              right: 0,
              why: 'The screenshot is your undo. If your change does not help, you can put things back exactly as they were.',
            },
            {
              do: 'Make one change',
              see: 'The saved password is old. You remove it and have Sam type the new one himself. You never see or type his password. The app connects.',
            },
            {
              do: 'Test with Sam',
              ask: 'How do you confirm it is really fixed?',
              replies: [
                'Ask Sam to send himself a test email and open it',
                'Assume so because the error went away',
                'Wait a day and see',
              ],
              right: 0,
              why: 'A real send and receive proves the whole path works. Seeing the error disappear only proves part of it.',
            },
            {
              do: 'End and document',
              see: 'You close the session, confirm it is closed, and write: cause, change, tested by Sam, screenshot attached with nothing private in it.',
            },
          ],
          record: 'In your own words: why do you ask the user to type their own password?',
          after: 'Permission, record, one change, test, close, document. Your notes would let anyone repeat or undo what you did.',
        },
      },
      {
        note: {
          prompt: 'Write the sentence you would say to a user to start a remote session, including what you will do and a request about private windows.',
          example: 'Thanks for accepting. I will only look at your mail settings. Please close anything private, like banking or HR pages.',
        },
      },
      { pause: PAUSE },
      { say: 'You have now practiced the core skills. Next unit: how the job is done at a real workplace, starting with a new hire’s first morning.' },
    ],
    recap: [
      'Start a remote session only when the user contacted you, and say what you will do.',
      'Do not read, comment on or copy private information you happen to see.',
      'Note the old setting before any change, make one change, and test with the user.',
      'End the session cleanly and write up the cause, the change and the test.',
    ],
    words: [
      { term: 'remote session', means: 'a connection that lets you see or control a user’s screen from elsewhere' },
      { term: 'consent', means: 'the user’s clear permission before you act' },
      { term: 'change process', means: 'the steps for requesting, approving and scheduling a change' },
      { term: 'rollback', means: 'undoing a change to return to the earlier state' },
    ],
    homework: {
      deed: 'Do a consented fix for a friend and write the full session note',
      how: '1. Ask a friend or family member for a small problem on their own device, on a video call or in person. 2. Ask permission and say what you will do. 3. Note the starting settings with a screenshot or written note. 4. Make one change and have them test it. 5. Write the session note: problem, starting state, change, test, result. Leave out anything private.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'it103-9',
    title: 'A New Hire’s First Morning: Accounts and Access',
    minutes: 13,
    goals: [
      'Work through a new-hire checklist from request to welcome note',
      'Give a new person the access their role needs and no more',
      'Hand over a first sign-in safely, without sending a password in plain view',
    ],
    steps: [
      {
        say: 'Welcome to Unit 3. Now we look at work as it is really done. Today’s case: a new bookkeeper named Priya starts on Monday.',
        board: {
          title: 'IT 103 · Lesson 9: A New Hire’s First Morning',
          lines: [
            'The request: who, what role, which manager, start date',
            'Accounts, laptop, access by role',
            'A safe first sign-in',
            'The welcome note',
          ],
        },
      },
      { say: 'It begins with a request, filed by HR or her manager in the ticketing system, such as ServiceNow, Zendesk or Jira Service Management.' },
      {
        say: 'A good request says who she is, her role, her manager and her start date. If something is missing, ask now, not on Monday morning.',
        board: {
          title: 'The onboarding request',
          lines: [
            'Name, role, department, manager',
            'Start date and location',
            'Equipment: laptop, phone, headset',
            'Software and shared folders she needs',
          ],
        },
      },
      { say: 'Most onboarding is a checklist. The checklist is the real tool: it is why the tenth new hire gets the same good first day as the first.' },
      {
        say: 'Here is a typical order. Each step has an owner, and each one is ticked off in the ticket.',
        board: {
          title: 'Onboarding checklist',
          lines: [
            '1. Create her account in the directory',
            '2. Assign licenses: email, office apps',
            '3. Prepare the laptop and record its asset tag',
            '4. Add her to groups for her role',
            '5. Set up multi-factor sign-in, then the welcome note',
          ],
        },
      },
      { say: 'The directory lists everyone and everything on the network. Active Directory, Entra ID and Google Workspace are common. Her account goes there.' },
      { say: 'Access follows her role. A bookkeeper joins the Accounting group and gets its folders, not a copy of a coworker’s access because that is easier.' },
      { say: 'That is least privilege: only the access the job needs. Anything beyond her role needs her manager’s approval, written in the ticket.' },
      {
        check: {
          ask: 'The manager says: “Just give Priya the same access as Dan, he is the other bookkeeper.” What do you do?',
          replies: [
            'Copy Dan’s access exactly, because it is faster',
            'Give her the role’s groups; extras need the manager’s approval',
            'Give her admin access so you do not get more requests',
          ],
          right: 1,
          why: 'Dan may have access from old projects that Priya does not need. Grant by role, and record approvals for extras. Admin rights for convenience break least privilege.',
        },
      },
      { say: 'Next, the laptop. It gets the standard image, updates and disk encryption, and its asset tag and serial number go into the inventory.' },
      {
        say: 'Now the first sign-in. Never email a password in plain view. Use your company’s method, like a temporary password handed over in person.',
        board: {
          title: 'A safe first sign-in',
          lines: [
            'Temporary password, changed at first sign-in',
            'Give it in person or by a separate channel',
            'Set up multi-factor sign-in with her, step by step',
            'Never write her password in the ticket',
          ],
        },
      },
      { say: 'Multi-factor sign-in, MFA, adds a second step like a phone prompt. It blocks most stolen-password attacks. Set it up with her, phone in hand.' },
      {
        check: {
          ask: 'You finished Priya’s account on Friday. Which is the safest way to give her the temporary password?',
          replies: [
            'Put it in the ticket so everyone can find it',
            'Give it to her in person on Monday, and require a change at first sign-in',
            'Text it to her manager’s personal phone',
          ],
          right: 1,
          why: 'Tickets are read by many people. A temporary password handed over in person, and changed at first use, keeps it from being reused or seen.',
        },
      },
      {
        lab: {
          title: 'Priya’s first morning',
          at: 2,
          intro: 'Come to the help desk. Priya’s onboarding ticket is open on Marisol’s screen. Monday, 8 AM. You have the checklist.',
          steps: [
            {
              do: 'Check the request',
              see: 'The ticket has her name, role, manager and start date, but no mention of which shared folders she needs. The manager is in a meeting until noon.',
            },
            {
              do: 'Decide what to do',
              ask: 'What is the best move?',
              replies: [
                'Give the standard bookkeeper groups now; email the manager about extras',
                'Give her access to every folder to be safe',
                'Make her wait until the manager is free',
              ],
              right: 0,
              why: 'The role’s standard access gets her started safely. The extra folders wait for the manager’s approval, with the question sitting in the ticket.',
            },
            {
              do: 'Hand over the laptop',
              see: 'You give Priya her laptop and a temporary password on a card. At first sign-in she is forced to choose her own password. You help her set up her phone for the second step.',
            },
            {
              do: 'Record the asset',
              ask: 'What do you record in the inventory?',
              replies: [
                'The asset tag, serial number, who has it, and the date',
                'Only her name',
                'Nothing; the laptop is new',
              ],
              right: 0,
              why: 'The tag and serial identify the laptop, the name says who has it, and the date starts its life. You will need all of it when it is repaired or retired.',
            },
            {
              do: 'Close the checklist',
              see: 'Every item is ticked. You send Priya a short note with the help desk number and the ticket reference, and set the ticket to resolved.',
            },
          ],
          record: 'In your own words: why does access follow the role and not the person?',
          after: 'Least privilege, a safe handover and a recorded laptop: that is a good first day, and it is repeatable.',
        },
      },
      {
        code: {
          title: 'The welcome note',
          kind: 'write',
          prompt: 'Write Priya’s welcome note in 4 to 8 sentences: what she has been given, how to sign in the first time, the second step, and how to reach the help desk.',
          starter: 'Hi Priya. Here is your password: Welcome123. Good luck.',
          tests: [
            { name: '50 to 140 words', words: [50, 140] },
            { name: '4 to 8 sentences', sentences: [4, 8] },
            { name: 'Mentions the laptop or accounts', uses: 'laptop|account|email' },
            { name: 'Mentions the second sign-in step', uses: 'multi-factor|MFA|second step|phone' },
            { name: 'Says how to reach the help desk', uses: 'help desk|ticket|extension|call|email us' },
            { name: 'Does not write out a password', lacks: 'password is|password:|Welcome123', flags: 'i' },
          ],
          hints: [
            'Say what she has: laptop, email, the folders for her role.',
            'Tell her how first sign-in works: a temporary password you give her, and she will choose her own.',
            'End with how to reach the help desk, and mention the second sign-in step on her phone.',
          ],
          solution: 'Welcome, Priya. Your laptop, email account and the accounting folders are ready for you. At your first sign-in, use the temporary password I gave you in person and you will be asked to choose your own. Please set up the second sign-in step on your phone before you leave today. If anything goes wrong, call the help desk or open a ticket from the portal, and mention ticket 4821.',
          review: 'The professor looks for what she has, how first sign-in works, the second step, a way to reach the desk, and no password written in the note.',
          after: 'Clear, welcoming and safe. Nothing in the note could help a stranger break in.',
        },
      },
      {
        note: {
          prompt: 'List the five steps of an onboarding checklist, in your own words, and say which one you think is easiest to forget.',
          example: 'Account, licenses, laptop and tag, groups by role, MFA. The asset tag is easy to forget, then the laptop is lost to the inventory.',
        },
      },
      { pause: PAUSE },
      { say: 'People also leave, and the checklist runs backwards: accounts off on the last day, devices back. Next: a suspicious email and a lost laptop.' },
    ],
    recap: [
      'Onboarding runs on a checklist: account, licenses, laptop and tag, groups, and a second sign-in step.',
      'Give access by role and no more. Extra access needs the manager’s approval in the ticket.',
      'Never send a password in plain view; use a temporary one that must be changed at first sign-in.',
      'Record the laptop’s asset tag and serial number the day it is handed over.',
    ],
    words: [
      { term: 'onboarding', means: 'getting a new person set up with the accounts and equipment they need' },
      { term: 'directory', means: 'the central list of people and devices on a network, used to sign in' },
      { term: 'least privilege', means: 'giving only the access a job needs, and no more' },
      { term: 'multi-factor sign-in', means: 'proving who you are with a second step as well as a password' },
      { term: 'asset tag', means: 'a number on a piece of equipment so it can be tracked' },
    ],
    homework: {
      deed: 'Write an onboarding checklist for an imaginary new hire',
      how: '1. Pick a small business or club you know. 2. Make a one-page checklist for a new person: accounts, tools, equipment, access by role, a safe first sign-in and a welcome note. 3. Note who owns each step. 4. Add a line about what is turned off when someone leaves. 5. Ask someone from that place to read it and say what is missing.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'it103-10',
    title: 'Phishing Reports and Lost Devices: Your First Move',
    minutes: 13,
    goals: [
      'Tell a user what to do with a suspicious email, and what to do if they already clicked',
      'Handle a lost or stolen laptop quickly and calmly',
      'Write a short, factual incident note for the security team',
    ],
    steps: [
      {
        say: 'Today’s two cases are the ones where speed counts: someone reports a strange email, and someone loses a laptop. You are the first person they tell.',
        board: {
          title: 'IT 103 · Lesson 10: Phishing and Lost Devices',
          lines: [
            'You are the first responder, not the investigator',
            'Phishing: do not click, report, and what if they did',
            'Lost laptop: report fast, lock, wipe, change',
            'A factual incident note',
          ],
        },
      },
      { say: 'Your job is to calm the person, stop further harm, keep the facts and hand off to security. You are not expected to solve it alone.' },
      { say: 'Case one. A user forwards you an email about a “payroll update”, with a link. Phishing means fake messages that try to steal passwords or money.' },
      {
        say: 'Teach people these warning signs. A single one is a reason to stop and check.',
        board: {
          title: 'Signs of phishing',
          lines: [
            'A sender address that is almost right (payr0ll, an odd domain)',
            'Urgency or threats: "act in 1 hour"',
            'A link whose real address differs when you hover',
            'A request for a password, a code or gift cards',
            'An attachment nobody expected',
          ],
        },
      },
      { say: 'Tell the user: do not click, do not open the attachment, do not forward it. Use the report button, or send it to security as your policy says.' },
      { say: 'Thank them. People who report should be praised, never blamed, or next time they will stay quiet. A fast report can protect the whole company.' },
      {
        check: {
          ask: 'A user got an email saying her mailbox is full and she must sign in at a link within one hour. What do you tell her?',
          replies: [
            'Click the link and check; it might be real',
            'Do not click. Report it, and type the real address yourself to check',
            'Forward it to the whole team as a warning',
          ],
          right: 1,
          why: 'The urgency is a classic sign. Reporting helps security block it, and checking by typing the real address avoids the fake link. Forwarding spreads it.',
        },
      },
      {
        say: 'Now suppose she did click and typed her password. Speed matters. Do these things in this order, and tell security at once.',
        board: {
          title: 'If they clicked and signed in',
          lines: [
            '1. Tell security now; this is an incident',
            '2. Change the password from a different, trusted device',
            '3. Sign out all sessions, if your tools allow it',
            '4. Deny any second-step prompt she did not start',
          ],
        },
      },
      { say: 'No lecture, no blame. Say: “Thank you for telling me, we will deal with it together.” Then write down what she clicked and when.' },
      { say: 'Case two. A salesman left his laptop on a train. He calls you, worried. The first questions are what, when and whether the disk is encrypted.' },
      {
        say: 'Encryption scrambles the disk so a thief cannot read it. Windows calls it BitLocker, Macs call it FileVault. It separates a lost laptop from a leak.',
        board: {
          title: 'Lost laptop: first questions',
          lines: [
            'Which device? (asset tag or serial)',
            'When and where was it last seen?',
            'Was the disk encrypted? Was it signed in or locked?',
            'What data and accounts were on it?',
          ],
        },
      },
      { say: 'Then act. If devices are managed with a tool like Intune or Jamf, it can be locked or wiped remotely. Change his passwords and sign out his sessions.' },
      { say: 'Report it the way your policy says: security first, and the police if it was stolen. Your job is the quick report, the safe steps and clear notes.' },
      {
        check: {
          ask: 'A laptop is lost. You find it was encrypted, locked and managed. Which sentence is right?',
          replies: [
            'The risk is lower, but you still lock or wipe it, change his passwords and report it',
            'Nothing needs doing because it was encrypted',
            'Only the laptop’s price is lost',
          ],
          right: 0,
          why: 'Encryption greatly lowers the risk, but you still protect the accounts and report it. Policy and the security team decide how far the response goes.',
        },
      },
      {
        lab: {
          title: 'Reading a suspicious email',
          at: 2,
          intro: 'Come to the help desk. Marisol has a forwarded email on her screen. A user is nervous. Let’s read it together.',
          steps: [
            {
              do: 'Read the sender',
              see: 'It says it is from “Payroll Team”, but the address is payroll-help@acme-payr0ll.example. Your real company domain is acme.example.',
            },
            {
              do: 'Judge the clue',
              ask: 'What does the sender address tell you?',
              replies: [
                'It is not our domain, and the “0” in payr0ll is a lookalike trick',
                'It is fine, because it says Payroll',
                'Nothing; addresses can be anything',
              ],
              right: 0,
              why: 'Attackers register domains that look close to the real one. The display name can say anything; the real domain is what counts.',
            },
            {
              do: 'Hover over the link',
              see: 'The text says “View your pay slip”, but the address that appears is a long, unfamiliar web address that ends in .example. It does not match your company’s site.',
            },
            {
              do: 'Tell the user',
              ask: 'What do you say to the user?',
              replies: [
                'Do not click. Thank you for reporting it. I am passing it to security.',
                'Click it once to see where it goes.',
                'Delete it and say nothing.',
              ],
              right: 0,
              why: 'Not clicking and passing it on is right. Clicking to test is dangerous, and silently deleting means security never learns about the campaign.',
            },
            {
              do: 'File the report',
              see: 'You forward the original as an attachment, as your policy says, and note the user’s name, the time and that nothing was clicked. Security blocks the sender within the hour.',
            },
          ],
          record: 'In your own words: which clue in this email made you most suspicious?',
          after: 'A lookalike domain, a mismatched link and urgency: three clues, one calm report, and the company is safer.',
        },
      },
      {
        code: {
          title: 'The incident note',
          kind: 'write',
          prompt: 'Write a note to security in 4 to 8 sentences about a lost laptop: who, which device, when and where it was lost, whether it was encrypted, and what you have already done.',
          starter: 'Somebody lost a laptop. Please deal with it.',
          tests: [
            { name: '45 to 130 words', words: [45, 130] },
            { name: '4 to 8 sentences', sentences: [4, 8] },
            { name: 'Names the device by tag or serial', uses: 'asset tag|tag|serial' },
            { name: 'Gives a time or place', uses: 'train|office|yesterday|today|[0-9]:[0-9]|AM|PM' },
            { name: 'Says whether it was encrypted', uses: 'encrypt|BitLocker|FileVault' },
            { name: 'Says what was done', uses: 'locked|wiped|changed|signed out|reset' },
            { name: 'Does not blame the user', lacks: 'careless|stupid|fault|negligent', flags: 'i' },
          ],
          hints: [
            'Give the facts a stranger needs: who, which device and its asset tag, and when and where.',
            'Say whether the disk was encrypted, and with what.',
            'End with what you have done already, such as locking it and changing his password.',
          ],
          solution: 'Sam Okoye, a salesman, lost his work laptop on the 5:40 PM train yesterday. The asset tag is A-0412. The disk was encrypted with BitLocker and the laptop was locked. I have locked it remotely and changed his password, and I have signed out his sessions. He had client emails on it, but no files stored locally. Please advise whether to wipe it.',
          review: 'The professor looks for plain facts a stranger could act on, whether it was encrypted, the steps already taken, and no blame.',
          after: 'Facts, not feelings. Security can act on that note without calling anyone back.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do we thank a person who reports a phishing email, even one who clicked?',
          look: ['report', 'blame', 'quiet', 'fast'],
          model: 'If people fear blame they stay quiet, and a quick report is the best defense. Thanking them means the next person speaks up early.',
        },
      },
      { pause: PAUSE },
      { say: 'Next: the hardware itself. Where laptops come from, how they are tracked, and how they leave safely.' },
    ],
    recap: [
      'For phishing: do not click, report it, and thank the user. If they did click, tell security at once and change the password from a trusted device.',
      'Never blame. A fast, honest report protects everyone.',
      'For a lost laptop, ask what, when, and whether it was encrypted; then lock or wipe it, change passwords and report.',
      'Write the incident note with facts a stranger could act on.',
    ],
    words: [
      { term: 'phishing', means: 'fake messages that try to trick people into giving passwords or money' },
      { term: 'encryption', means: 'scrambling data so it cannot be read without the key' },
      { term: 'BitLocker', means: 'the disk encryption built into Windows' },
      { term: 'FileVault', means: 'the disk encryption built into macOS' },
      { term: 'remote wipe', means: 'erasing a lost device’s data from afar' },
      { term: 'incident', means: 'an event that harms or could harm security or service' },
    ],
    homework: {
      deed: 'Check your own phone and laptop for encryption and find-my-device',
      how: '1. On your own laptop, find whether disk encryption is on (if you turn it on, save the recovery key somewhere safe first, not on that laptop) (BitLocker or Device Encryption in Windows settings, FileVault in macOS settings). 2. On your phone, check that a screen lock is set. 3. Find out whether Find My Device or Find My is turned on. 4. Write down what you found and anything you turned on. 5. Take a screenshot of the settings pages, hiding any private details.',
      link: 'https://www.cisa.gov/secure-our-world',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'it103-11',
    title: 'Hardware Life Cycle: Inventory, Refresh and Safe Disposal',
    minutes: 13,
    goals: [
      'Keep an inventory in a spreadsheet and count things with a formula',
      'Plan a yearly refresh budget from a fleet and a life span',
      'Retire a device so its data is gone and its parts are recycled properly',
    ],
    steps: [
      {
        say: 'Every laptop, phone and monitor has a life: bought, deployed, maintained and retired. The help desk sees all four, so you keep the record.',
        board: {
          title: 'IT 103 · Lesson 11: Hardware Life Cycle',
          lines: [
            'The inventory spreadsheet',
            'Counting with COUNTIF',
            'Refresh planning',
            'Retiring a device safely',
          ],
        },
      },
      { say: 'An inventory answers questions fast: who has this laptop, is it under warranty, how many are we about to replace. Without one, you are guessing.' },
      {
        say: 'A simple spreadsheet is enough to start, in Excel or Google Sheets. One row for each device, and the same columns every time.',
        board: {
          title: 'An inventory sheet',
          lines: [
            'Asset tag · Serial · Model',
            'Assigned to · Location',
            'Purchase date · Warranty end',
            'Status: In use, In stock, In repair, Retired',
          ],
        },
      },
      { say: 'Two habits keep it true. One person owns it, and every handover or return is written down that day. A stale inventory is worse than none.' },
      {
        say: 'Spreadsheets can count for you. COUNTIF counts the rows in a range that match something. Here it counts devices whose status says In stock.',
        board: {
          title: 'Counting with COUNTIF',
          lines: [
            '=COUNTIF(G2:G49, "In stock")',
            'Counts how many cells in G2 to G49 say In stock',
            'Filters and sorting find one person’s devices fast',
            'Check the total against a real count now and then',
          ],
        },
      },
      {
        check: {
          ask: 'Column G of the inventory holds each laptop’s status. Which formula counts the laptops in repair?',
          replies: [
            '=COUNTIF(G2:G49, "In repair")',
            '=SUM(G2:G49)',
            '=COUNTIF("In repair")',
          ],
          right: 0,
          why: 'COUNTIF needs a range and what to look for. SUM adds numbers, and cannot count words. The last one is missing the range to look in.',
        },
      },
      { say: 'Refresh means replacing devices on a schedule. Many organizations plan three to five years for laptops, as old ones fail more and lose updates.' },
      { say: 'With an even spread, refresh is simple arithmetic. A fleet of 48 laptops with a 4-year life means 12 replaced a year. Then multiply by the price.' },
      {
        solve: {
          title: 'A year’s refresh budget',
          prompt: 'The office has 48 laptops, each replaced every 4 years, spread evenly. A new laptop costs $900. How much should be budgeted for laptops each year, in dollars?',
          answer: 10800,
          unit: 'dollars',
          accept: ['$10,800', '10,800', '10800.00'],
          hints: [
            'First work out how many laptops are replaced in one year: 48 ÷ 4.',
            '12 laptops a year. Multiply by $900.',
          ],
          solution: '48 laptops ÷ 4 years = 12 laptops a year. 12 × $900 = $10,800 a year.',
          after: '$10,800 a year. A steady yearly budget is much easier on a company than replacing every laptop in one shock.',
        },
      },
      { say: 'Retiring a device is the risky part. A laptop that goes out the door with the data still on it is a data leak, even if it looks wiped.' },
      {
        say: 'A normal delete, or a quick reset, is not enough on its own. Follow your company’s standard: a verified wipe, or destroying the drive.',
        board: {
          title: 'Retiring a device',
          lines: [
            'Back up what the company still needs',
            'Remove it from accounts and device management',
            'Wipe by the approved method, or destroy the drive',
            'Record the date, the method and who did it',
            'Recycle electronics through an approved recycler',
          ],
        },
      },
      { say: 'Old electronics must not go into ordinary trash, and in many places the law requires recycling. A certified recycler can give a disposal record.' },
      { say: 'Keep a chain of custody: a written trail of who held the device and when. If anyone asks later where a laptop went, the record answers.' },
      {
        check: {
          ask: 'A laptop is being donated to a school. The user already deleted her files and emptied the recycle bin. What is the right next step?',
          replies: [
            'Donate it now; the files are gone',
            'Wipe the drive by the approved method, record it, and then donate',
            'Remove the keyboard and donate the rest',
          ],
          right: 1,
          why: 'Deleted files can often be recovered. An approved wipe removes the data properly, and the record shows it was done before the laptop left.',
        },
      },
      {
        lab: {
          title: 'The rack audit',
          at: 1,
          intro: 'Come to the slate-racks. Dev is checking the machines against the inventory sheet. You are reading the tags with him.',
          steps: [
            {
              do: 'Compare tag and sheet',
              see: 'Tag A-0301 is on a machine in the rack. The sheet says A-0301 is assigned to Bella in Accounting and is in use. It is clearly a rack machine.',
            },
            {
              do: 'Spot the mismatch',
              ask: 'What does this mismatch most likely mean?',
              replies: [
                'The record is wrong or the tag was moved; it needs checking and fixing',
                'Nothing; the sheet is always right',
                'The machine is broken',
              ],
              right: 0,
              why: 'A mismatch means the paper and the real world disagree. Check the serial number on the machine, then correct whichever is wrong.',
            },
            {
              do: 'Check the serial',
              see: 'The serial on the machine matches a rack server in your records. The tag was swapped with a laptop’s by mistake. Bella’s laptop is the one with the wrong tag.',
            },
            {
              do: 'Fix the record',
              ask: 'What is the right fix?',
              replies: [
                'Swap the tags back, correct the sheet, and note the date and who did it',
                'Change the sheet only, and leave the tags',
                'Ignore it; nobody will notice',
              ],
              right: 0,
              why: 'Fix the real world and the record together, and write the change down. Otherwise the next audit finds the same mess.',
            },
            {
              do: 'Count what is in stock',
              see: 'You use =COUNTIF on the status column: 6 laptops In stock. You count the shelf by hand and find 6. Sheet and shelf agree.',
            },
          ],
          record: 'In your own words: why does the inventory need checking against real machines?',
          after: 'The sheet and the shelf now agree. A good audit is boring, and boring is what you want.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is deleting files not enough before a laptop leaves the company?',
          look: ['recover', 'wipe', 'data', 'record'],
          model: 'Deleted files can often be recovered. The drive has to be wiped by an approved method or destroyed, and the date and method recorded.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, the last case of this unit: telling your manager how the desk is doing, in one page.' },
    ],
    recap: [
      'An inventory has one row per device, the same columns every time, and one owner who updates it the same day.',
      'COUNTIF counts matching rows; a fleet divided by its life span gives devices replaced a year.',
      'Before a device leaves, back up, remove it from accounts, wipe it by the approved method and record it.',
      'Recycle electronics properly and keep a chain of custody.',
    ],
    words: [
      { term: 'inventory', means: 'the record of what equipment exists and who has it' },
      { term: 'COUNTIF', means: 'a spreadsheet function that counts the cells that match a condition' },
      { term: 'refresh cycle', means: 'the planned time after which equipment is replaced' },
      { term: 'data wipe', means: 'erasing a drive so its data cannot be recovered' },
      { term: 'chain of custody', means: 'a written record of who held a device and when' },
    ],
    homework: {
      deed: 'Build a ten-item inventory of your own electronics',
      how: '1. Open a spreadsheet and make columns: item, model, serial, where it is, purchase date, warranty end, status. 2. List ten of your own devices or accessories. 3. Use COUNTIF to count how many are in use. 4. Add a note column for anything that should be wiped before it goes. 5. Sort by warranty end to see what runs out first.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'it103-12',
    title: 'The Monthly Report: Telling Your Manager How the Desk Did',
    minutes: 13,
    goals: [
      'Choose the few numbers a manager needs and say what they mean',
      'Find the biggest category of tickets and the action it points to',
      'Write a one-page report that ends with a clear recommendation',
    ],
    steps: [
      {
        say: 'Your manager asks: “How is the desk doing?” You could hand over a spreadsheet. A better answer fits on one page and ends with something to decide.',
        board: {
          title: 'IT 103 · Lesson 12: The Monthly Report',
          lines: [
            'A few numbers, not all of them',
            'What changed since last month',
            'The biggest category, and what it suggests',
            'One recommendation',
          ],
        },
      },
      { say: 'Managers are busy. They want to know: are we keeping our promises, are things getting better or worse, and what do you need from them?' },
      { say: 'Your ticket system can export to a spreadsheet. The work is choosing, not collecting. Pick four or five numbers; keep the rest for anyone who asks.' },
      {
        say: 'A good set for a month, using what you learned in Unit 2. Always show last month beside this one.',
        board: {
          title: 'Numbers worth reporting',
          lines: [
            'Tickets opened and closed',
            'SLA compliance, this month and last',
            'Median time to resolve',
            'Backlog at month end',
            'The top three categories',
          ],
        },
      },
      { say: 'A number alone means little. “SLA 85 percent” is a fact. “SLA 85 percent, up from 78, after we added the printer guide” is a story a manager can use.' },
      {
        say: 'Group tickets by category. A pivot table, or a simple COUNTIF for each category, does it in minutes.',
        board: {
          title: 'Count by category',
          lines: [
            'Password resets: 50',
            'Printers: 10',
            'Email and calendar: 40',
            'New equipment: 30',
            'Everything else: 70',
          ],
        },
      },
      { say: 'The biggest category points to action. If a quarter of tickets are password resets, a self-service reset tool would give time back.' },
      {
        solve: {
          title: 'The biggest category',
          prompt: 'The desk handled 200 tickets this month. 50 were password resets. What percent of the month’s tickets were password resets?',
          answer: 25,
          unit: '%',
          accept: ['25%', '25 percent'],
          hints: [
            'Divide the resets by all the tickets.',
            '50 ÷ 200 = 0.25. Turn it into a percent.',
          ],
          solution: '50 ÷ 200 = 0.25, which is 25 percent. One ticket in four was a password reset, so a self-service reset is worth proposing.',
          after: '25 percent. One ticket in four is a strong reason to make that fix easier or automatic.',
        },
      },
      {
        check: {
          ask: 'Resets are 25 percent of tickets, and printer problems are 5 percent. Where is a new help article or tool likely to save the most time?',
          replies: [
            'Password resets',
            'Printer problems',
            'Both equally',
          ],
          right: 0,
          why: 'A bigger share of tickets means more repeated work to remove. Fixing the biggest category first gives back the most time.',
        },
      },
      {
        say: 'Write the report as a short email. Put the answer first, then the support for it. Busy readers may stop after three lines.',
        board: {
          title: 'The shape of the report',
          lines: [
            'Subject: Help desk report, month and year',
            'Line one: the headline in plain words',
            'Three or four numbers, with last month beside',
            'One thing that went well, one that did not',
            'One recommendation, and what you need',
          ],
        },
      },
      { say: 'Be honest about the bad. If SLA slipped, say so, say why, and say what you will try. Managers trust people who bring problems early.' },
      { say: 'Keep the tone plain and steady. A report is a working document, not a defense and not a sales pitch. Let the numbers and the reasons carry it.' },
      { say: 'Stay out of blame. “Two technicians were out sick for a week” explains a delay. Naming and shaming a person does not help anyone.' },
      {
        check: {
          ask: 'SLA compliance fell from 90 to 80 percent because the desk had two weeks of heavy tickets after a software update. How should the report put it?',
          replies: [
            'Leave it out so the manager is not upset',
            'Say it fell, give the reason with the numbers, and say what you will try next',
            'Blame the new software and the people who chose it',
          ],
          right: 1,
          why: 'A report that shows the bad numbers with a reason and a plan earns trust. Hiding it is risky, and blaming people starts a fight instead of a fix.',
        },
      },
      {
        code: {
          title: 'Write the monthly report',
          kind: 'write',
          prompt: 'Write a monthly report email in 5 to 9 sentences. Use these facts: 200 tickets, SLA 85% (up from 78%), 25% were password resets, and you recommend a self-service reset tool.',
          starter: 'Here is the report. There were a lot of tickets this month. Thanks.',
          tests: [
            { name: '70 to 170 words', words: [70, 170] },
            { name: '5 to 9 sentences', sentences: [5, 9] },
            { name: 'Gives the ticket count', uses: '200' },
            { name: 'Gives the SLA figure and last month’s', uses: '85' },
            { name: 'Says last month’s SLA', uses: '78' },
            { name: 'Mentions password resets', uses: 'password' },
            { name: 'Makes a recommendation', uses: 'recommend|suggest|propose' },
          ],
          hints: [
            'Start with the headline: the desk did better this month, and by how much.',
            'Give the numbers: 200 tickets, SLA 85 percent against 78 last month, and that 25 percent were password resets.',
            'End with a recommendation: a self-service reset tool, and what you need to try it.',
          ],
          solution: 'Subject: Help desk report for this month. The desk kept its promises more often this month. We handled 200 tickets, and SLA compliance rose to 85 percent from 78 percent last month. I have not yet worked out why it rose, and I will look at that next month. The biggest category was password resets, at 25 percent of all tickets. That is one in four, and each one takes a technician’s time that a tool could give back. I recommend we set up a self-service password reset tool. I would need approval from security to try it next month.',
          review: 'The professor looks for a clear headline, the facts with last month beside them, the biggest category, an honest note and a recommendation with what is needed.',
          after: 'Headline, numbers, a reason and a request. A manager could act on that in two minutes.',
        },
      },
      {
        note: {
          prompt: 'Name the one number from your own life or work that you would put first in a report, and say what story it tells.',
          example: 'Hours slept: 6.5 average, up from 5.9. It tells me my new bedtime is working.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends the working cases. In Unit 4 you will build one project of your own, plan it, do it, check it and show it. Next lesson: the plan.' },
    ],
    recap: [
      'A good report picks four or five numbers and shows last month beside this one.',
      'Group tickets by category; the biggest one points to the best improvement.',
      'Put the answer first, be honest about the bad, and avoid blame.',
      'End with one clear recommendation and what you need from the reader.',
    ],
    words: [
      { term: 'report', means: 'a short account of results, ending in what to do next' },
      { term: 'category', means: 'the kind of problem a ticket is about' },
      { term: 'trend', means: 'how a number changes from one period to the next' },
      { term: 'recommendation', means: 'a clear suggestion of what to do, with a reason' },
      { term: 'self-service', means: 'letting users fix a common problem themselves with a tool or guide' },
    ],
    homework: {
      deed: 'Write a one-page report on something you track in your own life',
      how: '1. Pick something you can count for a month, such as sleep, study hours, spending or workouts. 2. Collect a few days of numbers in a spreadsheet. 3. Compare this week with last. 4. Write a short report: a headline, three numbers, one good thing, one bad thing and one recommendation. 5. Save it as a document you could show someone.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'it103-13',
    title: 'Your Project, Step 1: Plan Your Own Help Desk',
    minutes: 12,
    goals: [
      'Choose real people to help and set the limits of what you will do',
      'Set up a ticket log and a place for how-to articles',
      'Write a one-page plan with a way to tell whether it worked',
    ],
    steps: [
      {
        say: 'Welcome to Unit 4. For four lessons you will run a real project: a small help desk of your own, for people you know. Today, the plan.',
        board: {
          title: 'IT 103 · Lesson 13: Plan Your Help Desk',
          lines: [
            'Who you will help, and what you will not do',
            'A ticket log and an article folder',
            'The rules: permission, privacy, limits',
            'How you will know it worked',
          ],
        },
      },
      { say: 'The project is the Neighbor Tech Help Kit. You help three people with their own devices, log each request as a ticket, and write how-to articles.' },
      { say: 'By the end you will have a ticket log, a few tested articles, simple numbers, and a story to tell at an interview. That is real evidence of the job.' },
      {
        say: 'Start with the people. Choose three who agree to be your customers: family, a neighbor, a club or a small business that you already know.',
        board: {
          title: 'Choose your three',
          lines: [
            'They agree, and know it is practice',
            'They have real, everyday tech problems',
            'The devices are theirs, not yours or a stranger’s',
            'You can reach them within a day',
          ],
        },
      },
      { say: 'Be clear about what this is. You are a learner helping friends, not a paid professional, and you say so. Nobody should expect a guarantee.' },
      {
        say: 'Now set limits. Some jobs are not yours: electrical repairs, cracked screens, data recovery from a dead drive, or anything costly to get wrong.',
        board: {
          title: 'The rules of your desk',
          lines: [
            'Only their own devices, only with their permission',
            'Never ask for or keep their passwords',
            'No remote access unless they start it and are present',
            'Out of your depth? Say so, and point to a professional',
          ],
        },
      },
      { say: 'That last rule is a sign of skill. A good technician knows when to escalate. Sending a laptop to a repair shop beats breaking it.' },
      {
        check: {
          ask: 'A neighbor’s laptop will not turn on, and she thinks the battery swelled. What do you do?',
          replies: [
            'Open it up and look; you can handle it',
            'Tell her to stop using it and take it to a repair shop, and log the ticket as referred',
            'Charge it overnight and hope',
          ],
          right: 1,
          why: 'A swollen battery can be dangerous. Referring her to a professional is the right fix, and logging it as referred keeps your records honest.',
        },
      },
      {
        say: 'Next, the tools. They are free and simple. A spreadsheet is your ticket log, and a document folder holds your articles.',
        board: {
          title: 'Your kit',
          lines: [
            'Sheet columns: ID, date, who (initials), problem',
            'Opened, first reply, solved, fixed first time? (Y/N)',
            'Notes: cause, what you changed, how it was tested',
            'A folder of articles, one document for each fix',
          ],
        },
      },
      { say: 'Use initials and no private details in your log. If you later show it to an employer, you want to share it without exposing anyone.' },
      { say: 'Then the measures. Pick numbers you can really collect: tickets handled, first reply time, solved on first contact, and a follow-up question.' },
      { say: 'Set a target before you start: handle at least five tickets, write three articles, and have each tested by someone who has not seen it.' },
      {
        check: {
          ask: 'Which target for your project is best?',
          replies: [
            'Be the best help desk ever',
            'Handle at least five real tickets, write three articles, and test each with a real reader',
            'Help as many people as possible',
          ],
          right: 1,
          why: 'A good target is specific and measurable, so you can say at the end whether you hit it. “Best ever” and “as many as possible” cannot be checked.',
        },
      },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write your plan in 5 to 9 sentences: who you will help, what you will track, your rules, and the target you will measure.',
          starter: 'I will help people with their computers and see what happens.',
          tests: [
            { name: '70 to 190 words', words: [70, 190] },
            { name: '5 to 9 sentences', sentences: [5, 9] },
            { name: 'Says who you will help', uses: 'family|friend|neighbor|neighbour|club|three|people' },
            { name: 'Mentions the ticket log', uses: 'ticket|log|spreadsheet' },
            { name: 'Mentions a rule on permission or privacy', uses: 'permission|privacy|password|initials' },
            { name: 'Sets a numeric target', uses: '[0-9]|three|five|four' },
          ],
          hints: [
            'Name your three people, or the kind of people, and say they agreed to be your practice customers.',
            'Say what you will log, and add two rules, such as permission first and no passwords kept.',
            'End with your target, with numbers, and how you will check it.',
          ],
          solution: 'I will help three people I know, two family members and one neighbor, who agreed to be my practice customers. I will log every request as a ticket in a spreadsheet, using their initials only. My rules are permission first, no passwords kept, and no remote access unless they start it. If a job is beyond me, I will say so and suggest a professional. My target is at least five tickets handled and three how-to articles written. I will have each article tested by someone who has not seen it, and I will ask each person one question afterwards.',
          review: 'The professor looks for named customers who agreed, a log, clear rules on permission and privacy, and a target with numbers.',
          after: 'Specific people, clear rules and a target you can check. That is a plan, not a wish.',
        },
      },
      {
        note: {
          prompt: 'Write the names or initials of your three people, and the first problem you expect each one to have.',
          example: 'M. (mom): phone storage full. R. (neighbor): slow laptop. J. (uncle): printer will not connect.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson you will start taking real tickets. Contact your three people this week and tell them what you plan to do.' },
    ],
    recap: [
      'Choose three people who agree, with their own devices, and tell them this is practice.',
      'Set rules: permission first, no passwords, no remote access unless they start it, and refer what is beyond you.',
      'Keep a ticket log with initials only, and a folder of articles.',
      'Set a numeric target before you start, so you can check whether you hit it.',
    ],
    words: [
      { term: 'scope', means: 'what a project covers and what it does not' },
      { term: 'ticket log', means: 'a record of every request, with times and what was done' },
      { term: 'target', means: 'a specific number you aim for and can check later' },
      { term: 'referral', means: 'sending a problem to a professional who should handle it' },
    ],
    homework: {
      deed: 'Write your help desk plan and ask three people to take part',
      how: '1. Choose three people who have everyday tech problems and agree to be your practice customers. 2. Make a spreadsheet ticket log with columns: ID, date, who (initials), problem, opened, first reply, solved, fixed first time, notes. 3. Write your one-page plan: who, rules, limits and a numeric target. 4. Send each person a short message explaining what you will do and your rules. 5. Save the plan, the log and the messages.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'it103-14',
    title: 'Your Project, Step 2: Take Real Tickets',
    minutes: 13,
    goals: [
      'Run real requests from first message to confirmed fix and log each one',
      'Take the safe step first and change one thing at a time',
      'Know when to stop and refer, and draft an article as you go',
    ],
    steps: [
      {
        say: 'This is the doing lesson. Your plan is ready, so now real people send real problems. The skills from Units 1 and 2 are your toolbox.',
        board: {
          title: 'IT 103 · Lesson 14: Take Real Tickets',
          lines: [
            'Log it at once, with the time',
            'Ask, read back, then act',
            'Safe step first, one change at a time',
            'Test with them, then write it down',
          ],
        },
      },
      { say: 'When a request comes in, log it first. Date, time, initials, the problem in their words. The time you open it starts your first-reply clock.' },
      { say: 'Reply soon, even just to say you got it. “Thanks, I will look tonight and come back with questions” is a fine first reply.' },
      {
        say: 'Then ask, as in Lesson 1. Use open questions, find out what changed, and read the problem back before you start.',
        board: {
          title: 'The ticket loop',
          lines: [
            'Open it: log, time, first reply',
            'Ask: what happens, what changed, since when?',
            'Read it back and get a yes',
            'Fix, test with them, confirm, close',
          ],
        },
      },
      { say: 'Before any change that could lose something, take the safe step: a backup of photos and files, or at least a check that one exists.' },
      { say: 'Then change one thing, test, and write down what you changed. You learned this in Lesson 5, and it will keep you out of trouble.' },
      {
        check: {
          ask: 'A friend’s phone says storage is full. He suggests you delete a pile of old photos. What comes first?',
          replies: [
            'Delete the photos at once',
            'Check that the photos are backed up, or back them up, and only then clear space',
            'Reset the phone to factory settings',
          ],
          right: 1,
          why: 'Photos can be irreplaceable. Make sure they are safely copied before you delete anything. A factory reset would lose even more.',
        },
      },
      { say: 'Sometimes you hit a wall: a hardware fault, an account locked by a company, a problem you do not understand. Stop, say so, and point on.' },
      { say: 'Referring is part of the job. Note in the ticket who you suggested, a repair shop or the account’s own support, and what to tell them.' },
      {
        say: 'Keep notes while you work, not afterwards. A line on each step becomes the first draft of an article for your project.',
        board: {
          title: 'Notes as you go',
          lines: [
            'What they said, in their words',
            'What you checked, and what you saw',
            'The one change you made',
            'What they saw after it',
          ],
        },
      },
      { say: 'Remember these are people you know. A friendly tone is fine, but keep the same care: ask first, explain what you are doing, and never judge.' },
      {
        say: 'Close each ticket properly: confirm it works with the person, record the times, and note whether it was fixed on the first contact.',
        board: {
          title: 'Closing the ticket',
          lines: [
            'Asked them to test it themselves',
            'Wrote down cause, change and test',
            'Times: opened, first reply, solved',
            'Fixed first time? Yes or no, honestly',
          ],
        },
      },
      {
        check: {
          ask: 'You fixed a family member’s printer and left. Later she says it is still not printing. How should the log read?',
          replies: [
            'Solved on first contact: yes',
            'Not fixed on first contact; reopened, and the log shows the real times',
            'Delete the ticket and start a clean one',
          ],
          right: 1,
          why: 'Honest records are the point of the project. Marking it solved when it was not would make your numbers useless to you and to anyone you show them to.',
        },
      },
      {
        lab: {
          title: 'A real-style ticket',
          at: 2,
          intro: 'Come to the help desk. Marisol has an example ticket from a home user, much like the ones you will get. Work it with her.',
          steps: [
            {
              do: 'Read the message',
              see: 'Mr. Alvarez writes: “My phone says storage full and I cannot take pictures of my grandson.” It arrived at 6:10 PM. You log it, and send a first reply at 6:20.',
            },
            {
              do: 'Choose a question',
              ask: 'Which question helps most?',
              replies: [
                'What takes the most space when you look in the storage settings?',
                'Why did you let it fill up?',
                'Is your phone old?',
              ],
              right: 0,
              why: 'It asks him to look at facts and leads you to the cause. “Why” sounds like blame, and the phone’s age does not point to a fix.',
            },
            {
              do: 'Find the cause',
              see: 'Storage settings show 40 GB of videos and a messaging app’s saved files. His photos are already backed up to his online account, and he confirms it.',
            },
            {
              do: 'Pick the first change',
              ask: 'What do you do first?',
              replies: [
                'Have him clear the messaging app’s old saved files, then check free space',
                'Delete the videos without asking',
                'Reset the phone',
              ],
              right: 0,
              why: 'Old saved files are the safest thing to clear, and one change plus a check shows whether it was enough. The videos are his to decide.',
            },
            {
              do: 'Test and close',
              see: 'Free space goes from 0.2 GB to 6 GB. He takes a photo, and it saves. You log: solved at 6:50 PM, fixed on first contact, and a note for an article.',
            },
          ],
          record: 'In your own words: which step of this ticket would you most likely skip, and why should you not?',
          after: 'Logged, asked, one change, tested and closed. That is the loop you will run in real life.',
        },
      },
      {
        code: {
          title: 'Write the ticket note',
          kind: 'write',
          prompt: 'Write the ticket note for Mr. Alvarez’s fix in 4 to 7 sentences: the problem, the cause, the one change you made, and how it was tested.',
          starter: 'Phone full. Fixed it.',
          tests: [
            { name: '40 to 120 words', words: [40, 120] },
            { name: '4 to 7 sentences', sentences: [4, 7] },
            { name: 'Says the problem', uses: 'storage|full|space' },
            { name: 'Says the cause', uses: 'cause|because|videos|saved files|messaging' },
            { name: 'Says what was changed', uses: 'clear|delet|remov|chang' },
            { name: 'Says how it was tested', uses: 'test|photo|confirmed|checked' },
          ],
          hints: [
            'Start with the problem in his words and the time you got it.',
            'Give the cause you found in the storage settings.',
            'Name the one change, and end with how he tested it.',
          ],
          solution: 'Mr. Alvarez reported at 6:10 PM that his phone said storage was full and he could not take photos. The cause was a messaging app’s old saved files and some large videos. His photos were already backed up, which he confirmed. I had him clear the messaging app’s saved files, and free space went from 0.2 GB to 6 GB. He took a test photo and it saved. Solved at 6:50 PM, fixed on first contact.',
          review: 'The professor looks for the problem, a cause found by looking, one change, a real test and the times.',
          after: 'Anyone could repeat that fix from your note. That is what a good ticket gives the next person.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you take a safe step, like a backup, before you change anything?',
          look: ['lose', 'undo', 'backup', 'data'],
          model: 'A change can go wrong and lose something that cannot be replaced, like photos. A backup means I can always undo it.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework is the real thing: take at least three tickets this week and log them honestly. Next lesson, we check how well it went.' },
    ],
    recap: [
      'Log each request at once with the time, reply soon, then ask, read back and act.',
      'Take the safe step, such as a backup, before any change that could lose something.',
      'Change one thing at a time, test with the person, and refer what is beyond you.',
      'Close each ticket honestly: cause, change, test, times, and fixed first time or not.',
    ],
    words: [
      { term: 'first reply', means: 'the first answer a person gets after they ask for help' },
      { term: 'safe step', means: 'a protective action, like a backup, taken before a risky change' },
      { term: 'referral', means: 'pointing a problem to a professional or the right support channel' },
      { term: 'fixed first time', means: 'solved in the first contact, with no second visit or call' },
    ],
    homework: {
      deed: 'Handle at least three real tech requests and log them honestly',
      how: '1. Take three real requests from your people, with their permission. 2. Log each when it arrives, with the time, and reply soon. 3. Ask, read the problem back, take the safe step, and change one thing at a time. 4. Have the person test the fix. 5. Fill in your log: cause, change, test, times, and fixed first time or not. Refer anything beyond you. 6. From your notes, draft a how-to article for at least two of the fixes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'it103-15',
    title: 'Your Project, Step 3: Check It and Make It Better',
    minutes: 13,
    goals: [
      'Test a how-to article with a reader who has never seen it',
      'Work out your own response and first-contact numbers from the log',
      'Choose three improvements and write them down',
    ],
    steps: [
      {
        say: 'You have tickets, notes and drafts. Now be your own skeptical manager. Does it work, and what would make it better?',
        board: {
          title: 'IT 103 · Lesson 15: Check and Improve',
          lines: [
            'Test the articles on a fresh reader',
            'Read your own numbers',
            'Ask the people you helped',
            'Choose three improvements',
          ],
        },
      },
      { say: 'Start with articles. An article you wrote feels clear because you already know the answer. The only real test is a reader who does not.' },
      {
        say: 'Run a cold test. Give the article to someone who has not seen it, and watch them follow it without help.',
        board: {
          title: 'A cold test',
          lines: [
            'Choose a reader who has not seen the fix',
            'Hand over the article. Say nothing more.',
            'Watch where they pause, frown or ask',
            'Mark each place. Those are your edits.',
          ],
        },
      },
      { say: 'Do not explain, and do not rescue them. If you speak, you hide the very problems you are looking for. Take notes quietly.' },
      { say: 'Do not be hurt by what you find. Every stall is a gift: it shows a gap while it is cheap to fix, before an employer or a stranger finds it.' },
      {
        say: 'Common faults: a step that assumes a menu is open, a word they do not know, a missing “what you should see”, or two actions in one step.',
        board: {
          title: 'What cold tests usually find',
          lines: [
            'A menu assumed open',
            'Jargon the reader does not know',
            'No "what you should see now"',
            'Two actions crammed in one step',
          ],
        },
      },
      {
        check: {
          ask: 'During a cold test the reader stalls at step 3 and asks, “Which button?” What is the right response?',
          replies: [
            'Tell her which button and carry on',
            'Say nothing, note the spot, and later rewrite step 3 to name the button and where it is',
            'Tell her she should read more carefully',
          ],
          right: 1,
          why: 'Her question is the finding. If you answer it, you lose the evidence. Note it, then fix the step so the next reader does not need to ask.',
        },
      },
      { say: 'Now your numbers. From your log, work out how many tickets you handled, your median first-reply time, and how many were fixed on first contact.' },
      {
        solve: {
          title: 'Your first-contact rate',
          prompt: 'Your log shows 8 tickets. 6 were fixed on first contact and 2 needed a second visit. What is your first-contact resolution, in percent?',
          answer: 75,
          unit: '%',
          accept: ['75%', '75 percent'],
          hints: [
            'Divide the tickets fixed first time by all the tickets.',
            '6 ÷ 8 = 0.75. Turn it into a percent.',
          ],
          solution: '6 ÷ 8 = 0.75, which is 75 percent. Count all 8 tickets, not just the ones that went well.',
          after: '75 percent. Now ask what the two second visits had in common, because that is where the lesson is.',
        },
      },
      {
        solve: {
          title: 'Your first-reply time',
          prompt: 'Your first replies took 5, 10, 10, 20 and 60 minutes. What is the median first-reply time, in minutes?',
          answer: 10,
          unit: 'minutes',
          hints: [
            'The five numbers are already in order. Which one is in the middle?',
            'The third of five is the median.',
          ],
          solution: 'In order: 5, 10, 10, 20, 60. The middle, third value is 10 minutes. The average would be 21, pulled up by the one 60-minute reply.',
          after: 'Ten minutes. That one 60-minute reply is worth asking about, and the median tells the typical story.',
        },
      },
      { say: 'Numbers tell you what, not why. Ask the people you helped. Keep it to two questions: did it stay fixed, and was it clear what I did?' },
      { say: 'Ask kindly and take the answer as it comes. If someone says a fix did not last, that is a ticket to reopen, not a criticism to defend against.' },
      {
        say: 'Look for patterns across tickets. Did two of them involve the same cause? If so, that is your next article, or a tip you should share.',
        board: {
          title: 'Find the patterns',
          lines: [
            'Same cause twice? Write one article for both',
            'Slow first replies? Set a daily check time',
            'Second visits? What did you skip at first?',
            'Unclear fixes? Add screenshots or exact steps',
          ],
        },
      },
      { say: 'Then choose three improvements, no more. Small and doable this week: rewrite a step, add a screenshot, change how you reply.' },
      {
        check: {
          ask: 'After your review you have a list of ten things you could improve. What is the best next move?',
          replies: [
            'Try to do all ten this week',
            'Pick the three that would help the most and do those',
            'Throw the list away',
          ],
          right: 1,
          why: 'Three well-chosen changes get done and make a difference. A list of ten tends to stall, and discarding it wastes what you learned.',
        },
      },
      {
        code: {
          title: 'Three improvements',
          kind: 'write',
          prompt: 'Write 4 to 7 sentences naming three improvements you will make, what you saw that led to each, and how you will check each worked.',
          starter: 'I will do better next time.',
          tests: [
            { name: '60 to 160 words', words: [60, 160] },
            { name: '4 to 7 sentences', sentences: [4, 7] },
            { name: 'Names improvements', uses: 'improve|change|rewrite|add|will' },
            { name: 'Says what was seen', uses: 'noticed|saw|found|because|stalled|reader' },
            { name: 'Says how it will be checked', uses: 'check|test|measure|ask|again' },
            { name: 'Uses a number', uses: '[0-9]|three|two|first' },
          ],
          hints: [
            'For each change, say what you saw that led to it, such as where the reader stalled.',
            'Say what the change is: a rewritten step, a screenshot, a faster first reply.',
            'End each with how you will check it, such as another cold test.',
          ],
          solution: 'I made three changes after reviewing my work. First, my reader stalled at step 3 because it did not name the button, so I rewrote it and will test it with someone new. Second, two tickets had the same cause, so I added one article for both and will see if the next person needs it. Third, my slowest first reply took 60 minutes, so I will check my messages at 6 PM each day and measure the next five replies.',
          review: 'The professor looks for three specific changes, each tied to something observed, and a way to check that each one worked.',
          after: 'Each change has a reason and a test. That is how professionals improve a process.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a cold test better than reading your own article over?',
          look: ['know', 'fresh', 'reader', 'gap'],
          model: 'I already know the answer, so I cannot see the gaps. A fresh reader stalls exactly where the steps are unclear.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson is the finish: a short portfolio page, a résumé line, and your interview story.' },
    ],
    recap: [
      'Test an article with a reader who has not seen it; say nothing and note where they stall.',
      'Compute your first-contact rate and median first-reply time from your own log.',
      'Ask each person two questions: did it stay fixed, and was it clear?',
      'Choose three specific improvements and say how you will check each.',
    ],
    words: [
      { term: 'cold test', means: 'testing instructions on someone who has never seen them' },
      { term: 'median', means: 'the middle value when numbers are put in order' },
      { term: 'pattern', means: 'the same cause or problem showing up more than once' },
      { term: 'follow-up', means: 'a later check that the fix held and the person was satisfied' },
    ],
    homework: {
      deed: 'Cold-test your articles and work out your numbers from your log',
      how: '1. Make sure your log holds at least five tickets (take more if not) and that you have three how-to articles drafted. 2. Give one article to someone who has not seen it, and watch silently as they follow it. 3. Note every pause or question, then rewrite those steps. 4. Test the improved article with a second person if you can. 5. From your log, compute your first-contact percent and median first reply. 6. Ask each person you helped two questions, and list three improvements.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'it103-16',
    title: 'Your Project, Step 4: Finish It and Show It',
    minutes: 13,
    goals: [
      'Assemble a one-page portfolio of your project with no private details',
      'Write a résumé line and a short interview story from your real results',
      'Choose what to learn next on the road to a help desk job',
    ],
    steps: [
      {
        say: 'You did the work. Now make it easy for someone else to see. A project nobody can find or understand does not help your career.',
        board: {
          title: 'IT 103 · Lesson 16: Finish and Show It',
          lines: [
            'A one-page portfolio',
            'A résumé line with a number',
            'An interview story',
            'What to learn next',
          ],
        },
      },
      { say: 'Start with the portfolio: one page, in a document or a simple web page. In two minutes it shows what you did, how well, and what you learned.' },
      {
        say: 'A simple layout works. Anyone reading should find the evidence quickly.',
        board: {
          title: 'The one-page portfolio',
          lines: [
            'Title and one sentence: what the project was',
            'Your numbers: tickets, first-contact rate, median reply',
            'Two short case studies',
            'Two or three articles, linked or attached',
            'What you would do next',
          ],
        },
      },
      { say: 'A case study is four short parts: the problem, what you did, the result, and what you learned. Three or four sentences each is plenty.' },
      { say: 'Protect people. Use initials or “a family member”, never full names, addresses or passwords, and show screenshots only after hiding private details.' },
      { say: 'Be honest about what it was. Call it a personal project, a volunteer help desk for friends and family. Never imply it was a paid job.' },
      {
        check: {
          ask: 'Your best case study includes a screenshot showing a friend’s full name and email address. What do you do?',
          replies: [
            'Leave it; it makes the case study look real',
            'Hide or crop the private details, and use initials in the text',
            'Remove the whole case study',
          ],
          right: 1,
          why: 'Privacy matters more than realism. Covering the details keeps the evidence and protects your friend, and employers notice that care.',
        },
      },
      {
        say: 'Now the résumé line. A strong line starts with a verb, says what you did, and includes a number from your own results.',
        board: {
          title: 'A résumé line',
          lines: [
            'Verb + what you did + a number or result',
            '"Resolved 8 support tickets for 3 households,',
            'with 75% fixed on first contact"',
            '"Wrote 4 how-to guides, each tested by a new reader"',
          ],
        },
      },
      { say: 'Only use numbers you can show. If an interviewer asks, you should be able to open your log and point to the row.' },
      { say: 'Then the interview story. Interviewers like a clear shape: the situation, the task, what you did, and the result. Many people call it STAR.' },
      {
        say: 'Pick a real moment from your log. A rushed or worried person, a fix that took two tries, or an article that failed a cold test is good material.',
        board: {
          title: 'The STAR story',
          lines: [
            'Situation: who and what was wrong',
            'Task: what you had to do',
            'Action: the steps you took, in order',
            'Result: what happened, and what you learned',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks, “Tell me about a time you solved a problem for someone.” Which is the strongest start?',
          replies: [
            '“I am very good with computers.”',
            '“A neighbor’s laptop was slow. I compared it with a working one and fixed it.”',
            '“I do not really have any experience.”',
          ],
          right: 1,
          why: 'It begins with a real situation, then shows your method and a result. Claims about yourself prove little, and underselling hides real work.',
        },
      },
      { say: 'Now plan what is next. Entry jobs go by names like help desk technician, IT support specialist and desktop support. Your project is evidence for them.' },
      {
        say: 'Certifications can help: CompTIA A+ is a known entry credential, and the Google IT Support Professional Certificate is another. Check their sites.',
        board: {
          title: 'What to learn next',
          lines: [
            'IT 102 Networking: how the data crosses the network',
            'IT 201 Systems Administration: users, servers, backups',
            'An entry credential: CompTIA A+ or Google IT Support',
            'Keep the Help Kit going, and add to it',
          ],
        },
      },
      {
        code: {
          title: 'Résumé line and interview answer',
          kind: 'write',
          prompt: 'Write one résumé line, then a 2 to 4 sentence interview answer about your project. Use real-looking numbers from your log.',
          starter: 'I did some computer help for people.',
          tests: [
            { name: '45 to 130 words', words: [45, 130] },
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: 'Uses at least two numbers', count: '[0-9]+', min: 2 },
            { name: 'Says what was done, with a verb', uses: 'resolved|fixed|wrote|logged|handled|tested|built|helped' },
            { name: 'Mentions tickets, articles or requests', uses: 'ticket|article|guide|request' },
            { name: 'Does not oversell', lacks: 'expert|guru|ninja|best ever', flags: 'i' },
          ],
          hints: [
            'Start the résumé line with a verb, then give your counts, such as tickets and articles.',
            'For the answer, say the situation, what you did and the result.',
            'Use numbers you could point to in your log.',
          ],
          solution: 'Resolved 8 support tickets for 3 households, with 75% fixed on first contact, and wrote 4 how-to articles tested by new readers. When a neighbor’s laptop was too slow to use, I compared it with a working one and changed one setting at a time. Startup programs were the cause, and after I turned off two, it ran normally. I wrote it up as an article, and a second neighbor fixed the same problem alone.',
          review: 'The professor looks for a résumé line that starts with a verb and carries numbers, an interview answer with a situation, action and result, and honest claims.',
          after: 'A real verb, real numbers and an honest story. That is what a hiring manager remembers.',
        },
      },
      {
        note: {
          prompt: 'In your notebook, name the one thing from your project you are proudest of, and the one thing you would do differently.',
          example: 'Proud: the printer article that a neighbor used alone. Different: I would reply to messages faster the first day.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the end of IT 103 and your Help Kit. Take the final test when you are ready, and keep the project going. It is the start of a career.' },
    ],
    recap: [
      'A one-page portfolio shows your numbers, two short case studies and your articles, with no private details.',
      'A résumé line is a verb, what you did and a number you can point to in your log.',
      'Tell the story in STAR order: situation, task, action, result.',
      'Next steps: IT 102 and IT 201, an entry credential, and keeping the project alive.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of work that shows what you can do' },
      { term: 'case study', means: 'a short story of a problem, your actions and the result' },
      { term: 'STAR', means: 'a way to tell a story: situation, task, action, result' },
      { term: 'credential', means: 'a certificate showing you passed a recognized test of skill' },
    ],
    homework: {
      deed: 'Finish your Help Kit portfolio page, résumé line and interview story',
      how: '1. Make a one-page document: a title, your numbers, two case studies, and your best articles. 2. Hide or replace anything private, using initials only. 3. Write one résumé line with a verb and a number from your log. 4. Write a STAR story from a real ticket. 5. Say it aloud to someone, and ask what was unclear. Save everything in one folder.',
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
  {
    ask: 'Dana cannot open the shared drive, but Omar, on the same Wi-Fi, can. What is the best first test?',
    replies: [
      'Sign in as Dana on Omar’s laptop and open the drive',
      'Reinstall Dana’s operating system',
      'Replace the router',
      'Restart the file server',
    ],
    right: 0,
    why: 'It changes one difference, the account, and keeps the machine the same, so you learn whether the fault is her account or her laptop. The other moves are big and untargeted.',
  },
  {
    ask: 'A fault is somewhere in a chain of 8 parts. Testing the middle of what is left each time, what is the most tests you need?',
    replies: ['2', '4', '3', '7'],
    right: 2,
    why: 'Each test halves the suspects: 8, 4, 2, 1. That is three tests at most. Going down the line from one end could take seven.',
  },
  {
    ask: 'A caller shouts that this is the second outage this week and that the desk is useless. What is the best first reply?',
    replies: [
      '“Calm down, please.”',
      '“Other people have not had this problem.”',
      '“That is not my department.”',
      '“Two in a week is frustrating. Let me look at both tickets and fix this properly.”',
    ],
    right: 3,
    why: 'It acknowledges the repeat, takes ownership and promises an action. “Calm down”, comparison and deflection all make the caller angrier.',
  },
  {
    ask: 'A monthly report to your manager should begin with which of these?',
    replies: [
      'A full list of every ticket',
      'The headline in plain words, with the key number',
      'An apology for any delays',
      'The whole spreadsheet export',
    ],
    right: 1,
    why: 'Busy readers want the answer first. Details support the headline, and the raw data can be offered for anyone who asks.',
  },
  {
    ask: 'During a remote session, the user’s screen shows a private medical letter. What do you do?',
    replies: [
      'Ask her to close it, and do not read or copy it',
      'Read it quickly in case it helps',
      'Take a screenshot for the ticket',
      'Mention it to a coworker',
    ],
    right: 0,
    why: 'Private information is not part of the job. Ask the user to close it and keep screenshots to the problem alone.',
  },
  {
    ask: 'Resolution times in hours for five tickets are 2, 3, 3, 5 and 47. Which number best shows what most users experienced?',
    replies: ['The average, 12', 'The longest, 47', 'The median, 3', 'The total, 60'],
    right: 2,
    why: 'The median is the middle value, 3. One long ticket pulls the average far up, so the median fits the typical case better.',
  },
  {
    ask: 'A manager asks you to give a new bookkeeper full administrator rights “so there are no more requests.” What do you do?',
    replies: [
      'Give admin rights, since the manager decides',
      'Give admin rights, but only for a week',
      'Give the same access as the oldest employee',
      'Give the role’s standard access, and ask for approval in the ticket for anything extra',
    ],
    right: 3,
    why: 'Least privilege gives only the access a job needs. Extras are granted with the manager’s written approval for a specific need, not for convenience.',
  },
  {
    ask: 'A user clicked a phishing link and typed her password. What is the right first move?',
    replies: [
      'Wait and see whether anything strange happens',
      'Tell security now, and have her change the password from a different trusted device',
      'Wipe her laptop immediately without telling anyone',
      'Ask her to find out who sent it',
    ],
    right: 1,
    why: 'Speed matters. Security must know at once, and the password must be changed from a device the attacker does not control. Do not blame her.',
  },
  {
    ask: 'An office has 60 laptops, each replaced every 5 years, spread evenly. A laptop costs $1,000. What is the yearly refresh budget?',
    replies: ['$6,000', '$10,000', '$12,000', '$60,000'],
    right: 2,
    why: '60 laptops ÷ 5 years = 12 a year, and 12 × $1,000 = $12,000. The $60,000 figure would replace everything in a single year.',
  },
  {
    ask: 'You wrote a how-to article for your help desk project. What is the best way to check that it works?',
    replies: [
      'Give it to someone who has not seen it, watch silently, and note where they stall',
      'Read it aloud to yourself twice',
      'Ask a friend if it looks neat',
      'Count how many steps it has',
    ],
    right: 0,
    why: 'You already know the answer, so you cannot see the gaps. A fresh reader’s pauses show exactly where to rewrite.',
  },
];
